#!/usr/bin/env python3
"""Render PDF pages to PNG images using the bundled PyMuPDF library in tools/pylib."""
import argparse
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PYLIB_DIR = os.path.join(SCRIPT_DIR, "pylib")
if PYLIB_DIR not in sys.path:
    sys.path.insert(0, PYLIB_DIR)

import fitz  # noqa: E402


def main():
    parser = argparse.ArgumentParser(description="Render PDF pages to PNG.")
    parser.add_argument("pdf", help="Path to input PDF")
    parser.add_argument("outdir", help="Directory to save rendered PNGs")
    parser.add_argument("--dpi", type=int, default=180, help="Render DPI (default: 180)")
    parser.add_argument("--start", type=int, default=1, help="1-based start page")
    parser.add_argument("--end", type=int, default=0, help="1-based end page (0 = last)")
    args = parser.parse_args()

    os.makedirs(args.outdir, exist_ok=True)
    doc = fitz.open(args.pdf)
    total = len(doc)
    start = max(1, args.start)
    end = total if args.end <= 0 else min(total, args.end)
    stem = os.path.splitext(os.path.basename(args.pdf))[0]

    for p in range(start, end + 1):
        pix = doc[p - 1].get_pixmap(dpi=args.dpi)
        out_path = os.path.join(args.outdir, f"{stem}-p{p:02d}.png")
        pix.save(out_path)
    print(f"Rendered {end - start + 1}/{total} pages of {args.pdf} -> {args.outdir}")


if __name__ == "__main__":
    main()
