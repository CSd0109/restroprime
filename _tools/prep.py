#!/usr/bin/env python3
"""
VOLTA Asset Prep Tool (_tools/prep.py)
Converts overhead PNG/JPG stoneware plate & olive-wood board photos on light
backgrounds into crisp, circular alpha-matted transparent WebP files.

Usage:
  python3 _tools/prep.py input_plate.png assets/img/plate-custom.webp --size 640
"""

import argparse
import math
import os
from PIL import Image, ImageDraw, ImageFilter


def cutout_circle(src_path: str, out_path: str, size: int = 640, inset_px: float = 3.0, threshold: int = 232):
    im = Image.open(src_path).convert("RGBA")
    w, h = im.size
    px = im.load()

    xs, ys = [], []
    step = max(1, w // 256)
    for y in range(0, h, step):
        for x in range(0, w, step):
            r, g, b, _ = px[x, y]
            if r < 225 or g < 225 or b < 225:
                xs.append(x)
                ys.append(y)

    if not xs:
        raise ValueError("No foreground object detected in image.")

    min_x, max_x = min(xs), max(xs)
    min_y = min(ys)
    cx = (min_x + max_x) / 2.0
    radius = ((cx - min_x) + (max_x - cx)) / 2.0
    cy = min_y + radius

    pts = []
    for deg in range(-200, 21, 5):
        rad = math.radians(deg)
        dx, dy = math.cos(rad), math.sin(rad)
        for dist in range(int(radius * 1.12), int(radius * 0.75), -1):
            x = int(round(cx + dx * dist))
            y = int(round(cy + dy * dist))
            if 0 <= x < w and 0 <= y < h:
                rr, gg, bb, _ = px[x, y]
                lum = 0.299 * rr + 0.587 * gg + 0.114 * bb
                if lum < threshold:
                    pts.append((x, y, dist))
                    break

    if len(pts) > 10:
        for _ in range(5):
            dists = [math.hypot(x - cx, y - cy) for x, y, _ in pts]
            med_r = sorted(dists)[len(dists) // 2]
            inliers = [(x, y) for (x, y, _), d in zip(pts, dists) if abs(d - med_r) < radius * 0.04]
            if len(inliers) < 8:
                break
            new_r = sum(math.hypot(x - cx, y - cy) for x, y in inliers) / len(inliers)
            gx = sum(
                (math.hypot(x - cx, y - cy) - new_r) * (cx - x) / max(1e-5, math.hypot(x - cx, y - cy))
                for x, y in inliers
            ) / len(inliers)
            gy = sum(
                (math.hypot(x - cx, y - cy) - new_r) * (cy - y) / max(1e-5, math.hypot(x - cx, y - cy))
                for x, y in inliers
            ) / len(inliers)
            cx -= gx
            cy -= gy
            radius = new_r

    radius = max(10, radius - inset_px)
    half = int(round(radius * 1.03))
    box = (int(round(cx - half)), int(round(cy - half)), int(round(cx + half)), int(round(cy + half)))
    cropped = im.crop(box)
    cw, ch = cropped.size

    ss = 4
    mask_hi = Image.new("L", (cw * ss, ch * ss), 0)
    draw = ImageDraw.Draw(mask_hi)
    mcx = (cx - box[0]) * ss
    mcy = (cy - box[1]) * ss
    mr = radius * ss
    draw.ellipse((mcx - mr, mcy - mr, mcx + mr, mcy + mr), fill=255)
    mask = mask_hi.resize((cw, ch), Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(0.6))
    cropped.putalpha(mask)

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    cropped.resize((size, size), Image.Resampling.LANCZOS).save(out_path, "WEBP", quality=86, method=6)
    print(f"Saved transparent WebP -> {out_path}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Prepare transparent circular WebP assets for VOLTA.")
    parser.add_argument("src", help="Input PNG/JPG path")
    parser.add_argument("dst", help="Output WebP path")
    parser.add_argument("--size", type=int, default=640, help="Square output dimension in pixels")
    args = parser.parse_args()
    cutout_circle(args.src, args.dst, size=args.size)
