# Build masks for the figure: outside background, silhouette, green, black line.
import sys
from PIL import Image
import numpy as np
from collections import deque
src, out = sys.argv[1], sys.argv[2]
im = np.array(Image.open(src).convert("RGB")).astype(int)
x0, y0, x1, y1 = 262, 232, 765, 690          # figure crop with margin
c = im[y0:y1, x0:x1]
r, g, b = c[..., 0], c[..., 1], c[..., 2]
lum = 0.299 * r + 0.587 * g + 0.114 * b
green = (g > r + 35) & (g > b + 25)
light = (lum > 200) & ~green
h, w = lum.shape
# flood fill "outside" through light pixels from the crop border
outside = np.zeros((h, w), bool)
dq = deque()
for x in range(w):
    for y in (0, h - 1):
        if light[y, x] and not outside[y, x]: outside[y, x] = True; dq.append((y, x))
for y in range(h):
    for x in (0, w - 1):
        if light[y, x] and not outside[y, x]: outside[y, x] = True; dq.append((y, x))
while dq:
    y, x = dq.popleft()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and light[ny, nx] and not outside[ny, nx]:
            outside[ny, nx] = True; dq.append((ny, nx))
sil = ~outside
# enclosed light pockets (candidates for being background holes)
lab = np.zeros((h, w), int); n = 0; pockets = []
pocket = light & sil
seen = np.zeros((h, w), bool)
for yy in range(h):
    for xx in range(w):
        if pocket[yy, xx] and not seen[yy, xx]:
            n += 1; q = deque([(yy, xx)]); seen[yy, xx] = True; pts = []
            while q:
                y, x = q.popleft(); pts.append((y, x))
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < h and 0 <= nx < w and pocket[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True; q.append((ny, nx))
            ys = [p[0] for p in pts]; xs = [p[1] for p in pts]
            if len(pts) > 30:
                pockets.append((len(pts), min(xs), min(ys), max(xs), max(ys), int(np.mean(xs)), int(np.mean(ys))))
pockets.sort(reverse=True)
for p in pockets: print("pocket area %d bbox x%d-%d y%d-%d center (%d,%d)" % (p[0], p[1], p[3], p[2], p[4], p[5], p[6]))
np.save(out + "_lum.npy", lum); np.save(out + "_green.npy", green); np.save(out + "_sil.npy", sil)
# preview: silhouette white on brick red, with green + dark drawn over
prev = np.zeros((h, w, 3), np.uint8); prev[:] = (168, 60, 40)
prev[sil] = (255, 255, 255)
prev[green] = (0, 106, 16)
dark = lum < 110
prev[dark & ~green] = (0, 0, 0)
# label pockets
Image.fromarray(prev).save(out + "_preview.png")
print("crop", x0, y0, x1, y1, "size", w, h)
