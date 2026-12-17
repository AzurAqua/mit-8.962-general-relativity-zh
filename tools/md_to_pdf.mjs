#!/usr/bin/env node
// Convert MIT 8.962 Markdown notes to publication-quality PDF using bundled KaTeX + local Chrome/Edge.
// Usage: node tools/md_to_pdf.mjs <input.md> [output.pdf]

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const katex = require("./katex/node_modules/katex");

const SCRIPT_DIR = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const KATEX_CSS_URL = pathToFileURL(
  path.join(SCRIPT_DIR, "katex", "node_modules", "katex", "dist", "katex.min.css")
).href;

function findBrowser() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error("Could not find Chrome or Edge for headless PDF printing.");
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderKatex(expr, displayMode) {
  return katex.renderToString(expr.trim(), {
    displayMode,
    throwOnError: true,
    strict: "warn",
    trust: false,
  });
}

function renderInline(text, baseDir) {
  const tokens = [];
  const hold = (html) => {
    const idx = tokens.length;
    tokens.push(html);
    return `\uE000${idx}\uE001`;
  };

  // Inline code
  text = text.replace(/`([^`\n]+)`/g, (_, code) => hold(`<code>${escapeHtml(code)}</code>`));

  // Inline math $...$ (bind immediately following CJK punctuation to prevent orphan punctuation on line wrap)
  text = text.replace(/(?<!\$)\$(?!\$)([^$\n]+?)(?<!\$)\$(?!\$)([。，、；：！？）】》」』]?)/g, (_, expr, punct) => {
    const k = renderKatex(expr, false);
    return hold(punct ? `<span class="math-punct">${k}${punct}</span>` : k);
  });

  // Escape remaining HTML
  text = escapeHtml(text);

  // Links [label](href)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const safeHref = href.startsWith("http://") || href.startsWith("https://")
      ? href
      : pathToFileURL(path.resolve(baseDir, href)).href;
    return `<a href="${safeHref}">${label}</a>`;
  });

  // Bold & italic
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "<em>$1</em>");

  // Restore tokens
  return text.replace(/\uE000(\d+)\uE001/g, (_, idx) => tokens[Number(idx)]);
}

function parseMarkdown(md, baseDir) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  let docTitle = "";
  let sourcePdf = "";
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip empty lines
    if (line.trim() === "") {
      i++;
      continue;
    }

    // H1 title
    if (i === 0 && line.startsWith("# ")) {
      docTitle = line.slice(2).trim();
      i++;
      continue;
    }

    // Top nav line: extract original PDF filename and render as clean print metadata
    if (blocks.length === 0 && line.startsWith("[课程目录](README.md)")) {
      const m = line.match(/\[原文[^\]]*\]\(([^)]+)\)/);
      if (m) sourcePdf = path.basename(m[1]);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+\s*$/.test(line)) {
      blocks.push("<hr>");
      i++;
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      blocks.push(`<h${level}>${renderInline(hMatch[2].trim(), baseDir)}</h${level}>`);
      i++;
      continue;
    }

    // Display math block $$ ... $$
    if (line.trim() === "$$") {
      i++;
      const mathLines = [];
      while (i < lines.length && lines[i].trim() !== "$$") {
        mathLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim() === "$$") i++;
      blocks.push(`<div class="math-display">${renderKatex(mathLines.join("\n"), true)}</div>`);
      continue;
    }

    // Standalone image ![alt](src)
    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const alt = imgMatch[1].trim();
      const absImg = path.resolve(baseDir, imgMatch[2].trim());
      const imgUrl = pathToFileURL(absImg).href;
      blocks.push(
        `<figure class="doc-figure"><img src="${imgUrl}" alt="${escapeHtml(alt)}">${
          alt ? `<figcaption>图：${renderInline(alt, baseDir)}</figcaption>` : ""
        }</figure>`
      );
      i++;
      continue;
    }

    // Blockquote (may contain display math!)
    if (line.startsWith(">")) {
      const bqLines = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        bqLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      const bqText = bqLines.join("\n");
      const isNote = bqText.trimStart().startsWith("译校注");
      const innerHtml = parseBlockquoteInner(bqLines, baseDir);
      blocks.push(
        `<blockquote class="${isNote ? "translator-note" : "doc-quote"}">${innerHtml}</blockquote>`
      );
      continue;
    }

    // Table
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
      const parseRow = (r) =>
        r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
        rows.push(parseRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h, baseDir)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c, baseDir)}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      blocks.push(`<table>${thead}${tbody}</table>`);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(`<li>${renderInline(lines[i].replace(/^[-*]\s+/, ""), baseDir)}</li>`);
        i++;
      }
      blocks.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(`<li>${renderInline(lines[i].replace(/^\d+\.\s+/, ""), baseDir)}</li>`);
        i++;
      }
      blocks.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    // Paragraph
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith(">") &&
      lines[i].trim() !== "$$" &&
      !/^---+\s*$/.test(lines[i]) &&
      !/^!\[[^\]]*\]\([^)]+\)$/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i])
    ) {
      pLines.push(lines[i]);
      i++;
    }
    const pText = pLines.join(" ");
    // Peek ahead: if next non-empty line is display math and this short paragraph introduces it, keep together
    let k = i;
    while (k < lines.length && lines[k].trim() === "") k++;
    const nextIsDisplayMath = k < lines.length && lines[k].trim() === "$$";
    const isLeadIn = nextIsDisplayMath && /[：:,，]$/.test(pText.trim()) && pText.length <= 60;
    blocks.push(`<p${isLeadIn ? ' class="lead-in"' : ""}>${renderInline(pText, baseDir)}</p>`);
  }

  return { docTitle, sourcePdf, bodyHtml: blocks.join("\n") };
}

function parseBlockquoteInner(bqLines, baseDir) {
  const parts = [];
  let i = 0;
  while (i < bqLines.length) {
    if (bqLines[i].trim() === "") {
      i++;
      continue;
    }
    if (bqLines[i].trim() === "$$") {
      i++;
      const mathLines = [];
      while (i < bqLines.length && bqLines[i].trim() !== "$$") {
        mathLines.push(bqLines[i]);
        i++;
      }
      if (i < bqLines.length && bqLines[i].trim() === "$$") i++;
      parts.push(`<div class="math-display">${renderKatex(mathLines.join("\n"), true)}</div>`);
      continue;
    }
    const pLines = [];
    while (i < bqLines.length && bqLines[i].trim() !== "" && bqLines[i].trim() !== "$$") {
      pLines.push(bqLines[i]);
      i++;
    }
    // Preserve explicit 2-space line breaks inside footnote blockquotes
    const html = pLines
      .map((l) => (l.endsWith("  ") ? `${renderInline(l.trimEnd(), baseDir)}<br>` : renderInline(l, baseDir)))
      .join(" ");
    parts.push(`<p>${html}</p>`);
  }
  return parts.join("\n");
}

function buildHtml({ docTitle, sourcePdf, bodyHtml }) {
  const cleanHeaderTitle = docTitle.replace(/｜/g, " · ");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>${escapeHtml(docTitle || "MIT 8.962 Notes")}</title>
<link rel="stylesheet" href="${KATEX_CSS_URL}">
<style>
  @page {
    size: A4;
    margin: 22mm 19mm 22mm 19mm;
    @top-left {
      content: "MIT 8.962 General Relativity (Spring 2020)";
      font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
      font-size: 8.5pt;
      color: #6b7280;
    }
    @top-right {
      content: "${cleanHeaderTitle.replace(/"/g, '\\"')}";
      font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
      font-size: 8.5pt;
      color: #6b7280;
    }
    @bottom-center {
      content: counter(page) " / " counter(pages);
      font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
      font-size: 8.5pt;
      color: #6b7280;
    }
  }
  @page :first {
    @top-left { content: none; }
    @top-right { content: none; }
  }

  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #ffffff;
    color: #1f2937;
    font-family: "Noto Serif SC", "Songti SC", "SimSun", Georgia, serif;
    font-size: 10.6pt;
    line-height: 1.75;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  header.doc-header {
    border-bottom: 1.6pt solid #1e293b;
    padding-bottom: 10pt;
    margin-bottom: 18pt;
  }
  header.doc-header .course-tag {
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 9pt;
    letter-spacing: 0.04em;
    color: #475569;
    margin-bottom: 4pt;
  }
  header.doc-header h1 {
    margin: 0;
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 19pt;
    font-weight: 700;
    color: #0f172a;
    line-height: 1.3;
  }
  header.doc-header .meta-line {
    margin-top: 6pt;
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 8.8pt;
    color: #64748b;
  }

  h2 {
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 12.6pt;
    font-weight: 700;
    color: #0f172a;
    margin: 18pt 0 8pt 0;
    padding-bottom: 3pt;
    border-bottom: 0.6pt solid #cbd5e1;
    break-after: avoid;
    page-break-after: avoid;
  }
  h3 {
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 11.2pt;
    font-weight: 700;
    color: #1e293b;
    margin: 14pt 0 6pt 0;
    break-after: avoid;
    page-break-after: avoid;
  }

  p {
    margin: 0 0 8.5pt 0;
    text-align: justify;
    orphans: 3;
    widows: 3;
  }
  p.lead-in {
    break-after: avoid;
    page-break-after: avoid;
  }
  .math-punct {
    white-space: nowrap;
  }

  ul, ol {
    margin: 4pt 0 10pt 0;
    padding-left: 18pt;
  }
  li {
    margin-bottom: 4pt;
  }

  strong { color: #0f172a; font-weight: 700; }
  a { color: #1d4ed8; text-decoration: none; }
  code {
    font-family: "Cascadia Mono", Consolas, monospace;
    font-size: 9.2pt;
    background: #f1f5f9;
    padding: 1pt 3.5pt;
    border-radius: 2.5pt;
  }

  .math-display {
    margin: 10pt 0 12pt 0;
    text-align: center;
    break-inside: avoid;
    page-break-inside: avoid;
    overflow-x: visible;
  }
  .katex-display {
    margin: 0 !important;
  }
  .katex {
    font-size: 1.04em;
  }

  figure.doc-figure {
    margin: 12pt auto 14pt auto;
    text-align: center;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  figure.doc-figure img {
    max-width: 82%;
    max-height: 75mm;
    width: auto;
    height: auto;
    border: 0.6pt solid #e2e8f0;
    border-radius: 3pt;
    padding: 4pt;
    background: #ffffff;
  }
  figure.doc-figure figcaption {
    margin-top: 4pt;
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 8.8pt;
    color: #475569;
  }

  blockquote.translator-note,
  blockquote.doc-quote {
    margin: 10pt 0 12pt 0;
    padding: 7pt 11pt;
    border-left: 2.8pt solid #3b82f6;
    background: #f8fafc;
    color: #334155;
    font-size: 9.6pt;
    line-height: 1.65;
    border-radius: 0 3pt 3pt 0;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  blockquote.translator-note {
    border-left-color: #0284c7;
    background: #f0f9ff;
  }
  blockquote p:last-child { margin-bottom: 0; }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 10pt 0 12pt 0;
    font-size: 9.4pt;
    break-inside: avoid;
  }
  th, td {
    border: 0.6pt solid #cbd5e1;
    padding: 5pt 7pt;
    text-align: left;
  }
  th {
    background: #f1f5f9;
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-weight: 700;
  }

  hr {
    border: none;
    border-top: 0.6pt solid #cbd5e1;
    margin: 14pt 0;
  }
</style>
</head>
<body>
  <header class="doc-header">
    <div class="course-tag">MIT 8.962 General Relativity · Spring 2020 · Prof. Scott A. Hughes</div>
    <h1>${escapeHtml(docTitle || "MIT 8.962 中文讲义")}</h1>
    ${sourcePdf ? `<div class="meta-line">对照原稿：${escapeHtml(sourcePdf)}　｜　中文整理与公式核验版</div>` : ""}
  </header>
  <main>
    ${bodyHtml}
  </main>
</body>
</html>`;
}

function main() {
  const inputArg = process.argv[2];
  if (!inputArg) {
    console.error("Usage: node tools/md_to_pdf.mjs <input.md> [output.pdf]");
    process.exit(2);
  }
  const inputPath = path.resolve(inputArg);
  const baseDir = path.dirname(inputPath);
  const stem = path.basename(inputPath, path.extname(inputPath));
  const outputPath = process.argv[3]
    ? path.resolve(process.argv[3])
    : path.join(baseDir, "pdf", `${stem}.pdf`);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const md = fs.readFileSync(inputPath, "utf8");
  const parsed = parseMarkdown(md, baseDir);
  const html = buildHtml(parsed);

  const tmpHtml = path.join(os.tmpdir(), `mit8962-pdf-${stem}-${Date.now()}.html`);
  fs.writeFileSync(tmpHtml, html, "utf8");

  const browser = findBrowser();
  try {
    execFileSync(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--allow-file-access-from-files",
        `--print-to-pdf=${outputPath}`,
        pathToFileURL(tmpHtml).href,
      ],
      { stdio: "pipe" }
    );
  } finally {
    if (fs.existsSync(tmpHtml)) fs.unlinkSync(tmpHtml);
  }

  const sizeKB = (fs.statSync(outputPath).size / 1024).toFixed(1);
  console.log(`Generated PDF: ${outputPath} (${sizeKB} KB)`);
}

main();
