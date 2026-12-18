"""Cut the white background out of the Skyborne mage art and save a transparent portrait.
Usage: python cutout.py <in> <out.png>"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from collections import deque

src = Image.open(sys.argv[1]).convert('RGB')
a = np.asarray(src).astype(np.int16)
h, w, _ = a.shape
mn = a.min(axis=2)
cand = mn >= 232  # near-white

# flood fill from the border through near-white pixels
bg = np.zeros((h, w), bool)
q = deque()
for x in range(w):
    for y in (0, h - 1):
        if cand[y, x] and not bg[y, x]:
            bg[y, x] = True; q.append((y, x))
for y in range(h):
    for x in (0, w - 1):
        if cand[y, x] and not bg[y, x]:
            bg[y, x] = True; q.append((y, x))
while q:
    y, x = q.popleft()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and cand[ny, nx] and not bg[ny, nx]:
            bg[ny, nx] = True; q.append((ny, nx))

alpha = np.where(bg, 0, 255).astype(np.uint8)
# soften the edge: pixels next to the background lose alpha by how white they are
mask = Image.fromarray(np.where(bg, 255, 0).astype(np.uint8))
near = np.asarray(mask.filter(ImageFilter.MaxFilter(5))) > 0
edge = near & ~bg
whiteness = np.clip((mn - 170) / 85.0, 0, 1)
alpha[edge] = (255 * (1 - whiteness[edge])).astype(np.uint8)
# un-premultiply white from edge pixels so no light halo shows on dark cards
rgb = a.astype(np.float32)
af = alpha.astype(np.float32)[..., None] / 255.0
fix = edge[..., None] & (af > 0.05)
rgb = np.where(fix, np.clip((rgb - 255 * (1 - af)) / np.maximum(af, 0.05), 0, 255), rgb)
out = np.dstack([rgb.astype(np.uint8), alpha])
im = Image.fromarray(out, 'RGBA')
im = im.crop(im.getbbox())
im.save(sys.argv[2])
print('saved', im.size)
