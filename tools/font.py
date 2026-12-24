#!/usr/bin/env python3
"""產生標題楷體的子集（只在新增大量房名、人名之後需要重跑）。

    pip install fonttools brotli
    python3 tools/font.py LXGWWenKaiTC-Bold.ttf

原始字型：霞鶩文楷 TC（SIL OFL 1.1，授權見 web/fonts/OFL.txt），
https://github.com/google/fonts/tree/main/ofl/lxgwwenkaitc
輸出 web/fonts/wuxia-kai.woff2 與字表 wuxia-kai.txt；tests/v111.test.js 會檢查缺字。
"""
import subprocess
import sys
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'web' / 'fonts'


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    chars = subprocess.run(['node', str(ROOT / 'tools' / 'font-chars.mjs'), 'wuxia'], check=True, capture_output=True, encoding='utf-8').stdout
    opt = subset.Options(flavor='woff2', layout_features=[], notdef_outline=True, hinting=False)
    font = subset.load_font(sys.argv[1], opt)
    have = set(font.getBestCmap())
    sub = subset.Subsetter(opt)
    sub.populate(text=chars)
    sub.subset(font)
    subset.save_font(font, str(OUT / 'wuxia-kai.woff2'), opt)
    (OUT / 'wuxia-kai.txt').write_text(''.join(c for c in chars if ord(c) in have), encoding='utf-8')
    missing = ''.join(c for c in chars if ord(c) not in have)
    print(f'{len(chars)} 字，{(OUT / "wuxia-kai.woff2").stat().st_size // 1024} KB', f'；原始字型沒有：{missing}' if missing else '')


main()
