"""切り抜き画像からハンガーで挟む位置（ナットの中心とネック幅）を測り、instruments.ts の hanger の値を出力する。

使い方: uv run --with pillow --with numpy python scripts/measure-hanger.py public/instruments/<slug>/cutout.webp ...
"""

import sys

import numpy as np
from PIL import Image


def measure(path: str) -> dict[str, float]:
    alpha = np.array(Image.open(path).convert("RGBA"))[:, :, 3] > 128
    height, width = alpha.shape
    spans = [np.flatnonzero(row) for row in alpha]
    widths = np.array([s[-1] - s[0] + 1 if len(s) else 0 for s in spans])
    # ボディが始まる前の区間はネックだけが写っているので、その中央値をネック幅とみなす
    neck = np.median(widths[int(height * 0.25) : int(height * 0.33)])
    top = int(np.flatnonzero(widths)[0])
    widest = top + int(np.argmax(widths[top : int(height * 0.2)]))
    # ヘッドの最も広い行より下で、ネック幅程度の行が続き始めた所をナットとする
    nut = next(
        y
        for y in range(widest, int(height * 0.3))
        if all(0 < widths[y + k] <= neck * 1.3 for k in range(12))
    )
    span = spans[nut + 4]
    return {
        "x": round((span[0] + span[-1]) / 2 / width, 3),
        "y": round(nut / height, 3),
        "width": round((span[-1] - span[0] + 1) / width, 3),
    }


for path in sys.argv[1:]:
    value = measure(path)
    print(f"{path}: hanger: {{ x: {value['x']}, y: {value['y']}, width: {value['width']} }},")
