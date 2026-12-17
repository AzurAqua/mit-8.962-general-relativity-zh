#!/usr/bin/env node
// Validate LaTeX math expressions in Markdown files using bundled KaTeX (strict mode).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const katex = require("./katex/node_modules/katex");

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Usage: node tools/check_katex.mjs <file1.md> [file2.md ...]");
  process.exit(2);
}

const MATH_RE = /\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)|\$\$([\s\S]*?)\$\$|\$([^$\n]+?)\$/g;

let totalExpr = 0;
let totalErr = 0;

for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  let count = 0;
  let errs = 0;
  for (const m of text.matchAll(MATH_RE)) {
    const isDisplay = m[1] !== undefined || m[3] !== undefined;
    const expr = (m[1] ?? m[2] ?? m[3] ?? m[4] ?? "").trim();
    if (!expr) continue;
    count++;
    totalExpr++;
    try {
      katex.renderToString(expr, { displayMode: isDisplay, throwOnError: true, strict: "error" });
    } catch (e) {
      errs++;
      totalErr++;
      const line = text.slice(0, m.index).split("\n").length;
      console.error(`[FAIL] ${path.basename(file)}:${line} -> ${e.message}`);
    }
  }
  console.log(`${path.basename(file)}: ${count} expressions, ${errs} errors`);
}

if (totalErr > 0) {
  console.error(`Total failed: ${totalErr}/${totalExpr}`);
  process.exit(1);
}
console.log(`ALL PASSED: ${totalExpr} expressions (KaTeX strict mode).`);
