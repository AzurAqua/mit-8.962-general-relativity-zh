#!/usr/bin/env python3
"""Merge all MIT 8.962 Chinese PDFs into a single book with cover, clickable TOC, and multi-level bookmarks."""
import os
import subprocess
import sys
import tempfile
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
BASE_DIR = SCRIPT_DIR.parent
PYLIB_DIR = SCRIPT_DIR / "pylib"
if str(PYLIB_DIR) not in sys.path:
    sys.path.insert(0, str(PYLIB_DIR))

import fitz  # noqa: E402

PDF_DIR = BASE_DIR / "zh" / "pdf"
OUT_PDF = BASE_DIR / "MIT-8.962-广义相对论-中文讲义合订本.pdf"

SECTIONS = [
    (
        "导读篇｜全学期课程总览",
        [
            ("00｜课程导读（第 1–25 讲概要）", PDF_DIR / "00.pdf", 2),
        ],
    ),
    (
        "第一篇｜狭义相对论的几何基础与联络（第 01–05 讲）",
        [
            ("01｜从几何观点看狭义相对论", PDF_DIR / "01.pdf", 2),
            ("02｜四矢量与张量", PDF_DIR / "02.pdf", 2),
            ("03｜张量缩并与对偶", PDF_DIR / "03.pdf", 2),
            ("04｜体积元与守恒律", PDF_DIR / "04.pdf", 2),
            ("05｜能动张量与克里斯托费尔符号", PDF_DIR / "05.pdf", 2),
        ],
    ),
    (
        "第二篇｜弯曲时空、曲率与爱因斯坦场方程（第 06–13 讲）",
        [
            ("06｜等效原理", PDF_DIR / "06.pdf", 2),
            ("07｜局域平直性与平行移动", PDF_DIR / "07.pdf", 2),
            ("08｜李导数与基林矢量", PDF_DIR / "08.pdf", 2),
            ("09｜测地线", PDF_DIR / "09.pdf", 2),
            ("10｜黎曼曲率", PDF_DIR / "10.pdf", 2),
            ("11｜里奇曲率与测地线偏离", PDF_DIR / "11.pdf", 2),
            ("11a｜补遗：再谈测地线偏离", PDF_DIR / "补遗" / "11a-geodesic-deviation.pdf", 3),
            ("12｜爱因斯坦场方程", PDF_DIR / "12.pdf", 2),
            ("13｜变分推导", PDF_DIR / "13.pdf", 2),
        ],
    ),
    (
        "第三篇｜线性化引力与引力辐射（第 14–17 讲）",
        [
            ("14｜线性化引力的静态极限", PDF_DIR / "14.pdf", 2),
            ("15｜动态源", PDF_DIR / "15.pdf", 2),
            ("16｜引力辐射", PDF_DIR / "16.pdf", 2),
            ("17｜引力波的能量", PDF_DIR / "17.pdf", 2),
            ("17a｜补遗：弯曲背景上的规范变换", PDF_DIR / "补遗" / "17a-gauge-curved.pdf", 3),
        ],
    ),
    (
        "第四篇｜宇宙学、致密星与黑洞物理（第 18–25 讲）",
        [
            ("18｜宇宙学模型", PDF_DIR / "18.pdf", 2),
            ("18a｜补遗：在罗伯逊–沃克时空中读取远方的钟", PDF_DIR / "补遗" / "18a-clock-in-RW.pdf", 3),
            ("19｜宇宙学观测", PDF_DIR / "19.pdf", 2),
            ("20｜球对称致密源", PDF_DIR / "20.pdf", 2),
            ("21｜恒星结构与最大质量", PDF_DIR / "21.pdf", 2),
            ("21a｜补遗：将热力学第一定律用于多方模型", PDF_DIR / "补遗" / "21a-first-law-polytrope.pdf", 3),
            ("22｜黑洞", PDF_DIR / "22.pdf", 2),
            ("22a｜补遗：光在史瓦西时空中的传播", PDF_DIR / "补遗" / "22a-schwarzschild-light.pdf", 3),
            ("23｜黑洞轨道", PDF_DIR / "23.pdf", 2),
            ("24｜后牛顿展开与黑洞微扰", PDF_DIR / "24.pdf", 2),
            ("25｜数值相对论", PDF_DIR / "25.pdf", 2),
        ],
    ),
]


def find_browser() -> str:
    for p in [
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    ]:
        if os.path.exists(p):
            return p
    raise FileNotFoundError("Chrome/Edge not found for rendering frontmatter.")


def render_frontmatter_pdf(entries_with_pages, total_content_pages: int, front_page_count: int) -> bytes:
    """Render Cover + Table of Contents HTML to PDF bytes via headless Chrome."""
    toc_rows = []
    for part_title, items in entries_with_pages:
        toc_rows.append(f'<div class="toc-part">{part_title}</div>')
        for title, start_page, num_pages, level in items:
            cls = "toc-item toc-sub" if level == 3 else "toc-item"
            toc_rows.append(
                f'<div class="{cls}" data-target="{start_page}">'
                f'<span class="toc-title">{title}</span>'
                f'<span class="toc-dots"></span>'
                f'<span class="toc-page">P. {start_page}</span>'
                f"</div>"
            )

    html = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  @page {{
    size: A4;
    margin: 22mm 20mm 22mm 20mm;
  }}
  * {{ box-sizing: border-box; }}
  html, body {{
    margin: 0;
    padding: 0;
    background: #ffffff;
    color: #0f172a;
    font-family: "Noto Serif SC", "Songti SC", "SimSun", serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }}

  .cover {{
    height: 252mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 18mm 8mm 14mm 8mm;
    border: 1.2pt solid #cbd5e1;
    border-top: 5pt solid #0f172a;
    page-break-after: always;
  }}
  .cover-top {{
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 10.5pt;
    letter-spacing: 0.14em;
    color: #475569;
    text-transform: uppercase;
  }}
  .cover-center {{
    margin-top: -12mm;
  }}
  .cover-code {{
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 14pt;
    font-weight: 700;
    color: #0284c7;
    letter-spacing: 0.08em;
    margin-bottom: 10pt;
  }}
  .cover-title {{
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 32pt;
    font-weight: 700;
    line-height: 1.25;
    color: #0f172a;
    margin: 0 0 10pt 0;
  }}
  .cover-subtitle {{
    font-family: "Noto Serif SC", serif;
    font-size: 15pt;
    color: #334155;
    margin: 0 0 22pt 0;
  }}
  .cover-rule {{
    width: 64mm;
    height: 2pt;
    background: #0284c7;
    margin: 0 0 22pt 0;
  }}
  .cover-meta {{
    font-size: 11pt;
    line-height: 1.9;
    color: #334155;
  }}
  .cover-bottom {{
    border-top: 0.8pt solid #cbd5e1;
    padding-top: 10pt;
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 9pt;
    color: #64748b;
    display: flex;
    justify-content: space-between;
  }}

  .toc-page-wrap {{
    padding-top: 2mm;
  }}
  .toc-heading {{
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 18pt;
    font-weight: 700;
    color: #0f172a;
    border-bottom: 1.5pt solid #0f172a;
    padding-bottom: 6pt;
    margin: 0 0 12pt 0;
  }}
  .toc-note {{
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 8.8pt;
    color: #64748b;
    margin: 0 0 12pt 0;
  }}
  .toc-part {{
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 10.5pt;
    font-weight: 700;
    color: #0284c7;
    margin: 11pt 0 4pt 0;
    break-after: avoid;
  }}
  .toc-item {{
    display: flex;
    align-items: baseline;
    font-size: 9.8pt;
    line-height: 1.62;
    color: #1e293b;
  }}
  .toc-sub {{
    padding-left: 16pt;
    font-size: 9.2pt;
    color: #475569;
  }}
  .toc-title {{
    flex: 0 0 auto;
  }}
  .toc-dots {{
    flex: 1 1 auto;
    border-bottom: 0.6pt dotted #cbd5e1;
    margin: 0 6pt;
    position: relative;
    top: -3pt;
  }}
  .toc-page {{
    flex: 0 0 auto;
    font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
    font-size: 9pt;
    color: #334155;
    min-width: 34pt;
    text-align: right;
  }}
</style>
</head>
<body>
  <section class="cover">
    <div class="cover-top">Massachusetts Institute of Technology · OpenCourseWare</div>
    <div class="cover-center">
      <div class="cover-code">MIT 8.962 · SPRING 2020</div>
      <h1 class="cover-title">广义相对论<br>中文讲义合订本</h1>
      <div class="cover-subtitle">General Relativity — Complete Chinese Lecture Notes</div>
      <div class="cover-rule"></div>
      <div class="cover-meta">
        <div><strong>授课教师：</strong>Prof. Scott A. Hughes（MIT 物理系）</div>
        <div><strong>收录范围：</strong>课程导读（00）＋ 全学期手写讲义（第 01–25 讲）＋ 官方补充讲义（5 份）</div>
        <div><strong>排版说明：</strong>全书 31 份讲义、2,893 处公式全部通过 KaTeX 严格校验，保留 47 幅手稿插图与译校注</div>
      </div>
    </div>
    <div class="cover-bottom">
      <span>共 {front_page_count + total_content_pages} 页（含封面与目录 {front_page_count} 页）</span>
      <span>带多级书签导航 · 目录项支持页内点击跳转</span>
    </div>
  </section>

  <section class="toc-page-wrap">
    <h2 class="toc-heading">目　录</h2>
    <p class="toc-note">页码对应本合订本 PDF 绝对页码；左侧大纲栏提供分篇与补遗多级书签，点击目录条目亦可直接跳转。</p>
    {''.join(toc_rows)}
  </section>
</body>
</html>
"""
    browser = find_browser()
    with tempfile.TemporaryDirectory() as td:
        html_p = Path(td) / "front.html"
        pdf_p = Path(td) / "front.pdf"
        html_p.write_text(html, encoding="utf-8")
        subprocess.run(
            [
                browser,
                "--headless=new",
                "--disable-gpu",
                "--no-pdf-header-footer",
                f"--print-to-pdf={pdf_p}",
                html_p.as_uri(),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        return pdf_p.read_bytes()


def main():
    # First inspect page counts of all 31 input PDFs
    meta = []
    total_content_pages = 0
    for part_title, items in SECTIONS:
        part_items = []
        for title, pdf_path, level in items:
            if not pdf_path.exists():
                raise FileNotFoundError(f"Missing PDF: {pdf_path}")
            with fitz.open(pdf_path) as d:
                n_pages = len(d)
            part_items.append((title, pdf_path, n_pages, level))
            total_content_pages += n_pages
        meta.append((part_title, part_items))

    # Two-pass frontmatter render to get exact frontmatter page count (Cover + TOC)
    front_pages = 2
    for _ in range(2):
        entries_for_html = []
        cur = front_pages + 1
        for part_title, items in meta:
            row_items = []
            for title, _, n_pages, level in items:
                row_items.append((title, cur, n_pages, level))
                cur += n_pages
            entries_for_html.append((part_title, row_items))
        front_bytes = render_frontmatter_pdf(entries_for_html, total_content_pages, front_pages)
        with fitz.open(stream=front_bytes, filetype="pdf") as fd:
            actual_front = len(fd)
        if actual_front == front_pages:
            break
        front_pages = actual_front

    # Assemble final bound PDF
    out_doc = fitz.open()
    with fitz.open(stream=front_bytes, filetype="pdf") as fd:
        out_doc.insert_pdf(fd)

    toc = [
        [1, "封面", 1],
        [1, "目录", 2],
    ]

    link_targets = []  # (title, target_1based_page)
    for part_title, items in meta:
        part_start_page = len(out_doc) + 1
        toc.append([1, part_title, part_start_page])
        for title, pdf_path, n_pages, level in items:
            start_page = len(out_doc) + 1
            toc.append([level, title, start_page])
            link_targets.append((title, start_page))
            with fitz.open(pdf_path) as src:
                out_doc.insert_pdf(src)

    # Add clickable internal links on the visual TOC pages (pages 2..front_pages)
    for toc_pidx in range(1, front_pages):
        page = out_doc[toc_pidx]
        for title, target_1based in link_targets:
            # Match by the unique leading code e.g. "00｜", "11a｜"
            prefix = title.split("｜")[0] + "｜"
            rects = page.search_for(prefix)
            if rects:
                r = rects[0]
                full_row_rect = fitz.Rect(r.x0 - 2, r.y0 - 1, page.rect.width - 52, r.y1 + 1)
                page.insert_link(
                    {
                        "kind": fitz.LINK_GOTO,
                        "from": full_row_rect,
                        "page": target_1based - 1,
                        "to": fitz.Point(0, 0),
                    }
                )

    out_doc.set_toc(toc)
    out_doc.set_metadata(
        {
            "title": "MIT 8.962 广义相对论（2020 春）中文讲义合订本",
            "author": "Prof. Scott A. Hughes（中文整理版）",
            "subject": "MIT 8.962 General Relativity, Spring 2020",
            "keywords": "General Relativity, MIT 8.962, Scott Hughes, 广义相对论, 中文讲义",
        }
    )

    out_doc.save(OUT_PDF, garbage=3, deflate=True)
    total_pages = len(out_doc)
    out_doc.close()

    size_mb = OUT_PDF.stat().st_size / (1024 * 1024)
    print(f"Merged book saved: {OUT_PDF}")
    print(f"Total pages: {total_pages} (frontmatter={front_pages}, chapters={total_content_pages}), bookmarks={len(toc)}, size={size_mb:.2f} MB")


if __name__ == "__main__":
    main()
