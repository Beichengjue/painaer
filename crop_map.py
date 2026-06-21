#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
裁剪地图图片：去掉顶部「国色入山河」文字区域
原图：1080 × 1432
裁剪：去掉顶部约 390px（文字+留白），保留地图主体
输出：china_map_cropped.png
"""
from PIL import Image
import os

SRC = "/Users/huangyiqin02/Library/Application Support/catpaw-desk/attachments/clipboard/clipboard-1781533531924.png"
DST = "/Users/huangyiqin02/Desktop/Desk\uff5e/painaer/china_map.png"

img = Image.open(SRC)
w, h = img.size
print(f"原图尺寸: {w} × {h}")

# 裁剪：去掉顶部文字区域
# 「国色入山河」文字底部约在 y=415px
# 地图顶部（黑龙江最北）约在 y=430px
# 保留从 y=390 开始（留一点山水背景过渡）
CROP_TOP = 390

cropped = img.crop((0, CROP_TOP, w, h))
cw, ch = cropped.size
print(f"裁剪后尺寸: {cw} × {ch}")
print(f"裁剪比例: {cw/ch:.4f} (宽/高)")

cropped.save(DST, "PNG", optimize=True)
print(f"已保存到: {DST}")

# 计算裁剪后地图区域的百分比坐标
# 裁剪后图片: 1080 × 1042
# 地图主体区域（目测原图坐标，减去CROP_TOP）:
#   x: 30~980px  →  2.8%~90.7%
#   y(地图顶部北方): 430-390=40px  →  3.8%
#   y(地图底部南方): 1180-390=790px → 75.8%

print("\n--- 城市坐标计算 ---")
print(f"裁剪后图片高度: {ch}px")

# 原图中各城市的像素坐标（基于1080×1432原图目测）
# 格式: (原图x, 原图y)
cities_orig = {
    'beijing':      (680, 490),
    'shanghai':     (790, 660),
    'chengdu':      (510, 660),
    'xian':         (570, 600),
    'guilin':       (600, 760),
    'hangzhou':     (770, 670),
    'chongqing':    (545, 680),
    'lijiang':      (455, 730),
    'zhangjiajie':  (610, 695),
    'dunhuang':     (365, 500),
}

print("\n城市百分比坐标（裁剪后图片）:")
for city, (ox, oy) in cities_orig.items():
    # 减去裁剪偏移
    ny = oy - CROP_TOP
    pct_x = round(ox / w * 100, 1)
    pct_y = round(ny / ch * 100, 1)
    print(f"  {city:15s}: left={pct_x}%, top={pct_y}%  (原图px: {ox},{oy} → 裁剪后y:{ny})")
