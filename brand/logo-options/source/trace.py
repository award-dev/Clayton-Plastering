# Trace the original logo into vector parts with potrace.
# Output: assets.json with the figure (3 layers) and every letter of the name + phone,
# each as {transform, d} in ORIGINAL logo pixel coordinates.
import sys, json, re, subprocess, tempfile, os
from PIL import Image, ImageFilter
import numpy as np
from collections import deque
SRC, OUT = sys.argv[1], sys.argv[2]
UP = 4
im = Image.open(SRC).convert("RGB")
A = np.array(im).astype(float)
lum = 0.299 * A[..., 0] + 0.587 * A[..., 1] + 0.114 * A[..., 2]
greenness = A[..., 1] - np.maximum(A[..., 0], A[..., 2])
tmp = tempfile.mkdtemp()

def upf(arr):  # float array -> upscaled float array (bicubic)
    return np.array(Image.fromarray(arr.astype(np.float32), mode="F").resize((arr.shape[1] * UP, arr.shape[0] * UP), Image.BICUBIC))

def potrace(mask, ox, oy, opt="-t 3 -a 1.0 -O 0.25"):
    """mask: bool array at UP scale, whose top-left sits at original px (ox, oy). Returns (transform, d)."""
    h, w = mask.shape
    p = os.path.join(tmp, "m.pbm"); s = os.path.join(tmp, "m.svg")
    Image.fromarray(np.where(mask, 0, 255).astype(np.uint8)).convert("1").save(p)
    subprocess.check_call(["potrace", "-b", "svg", "--flat"] + opt.split() + ["-o", s, p])
    svg = open(s).read()
    tr = re.search(r'<g transform="([^"]+)"', svg).group(1)
    ds = re.findall(r'<path d="([^"]+)"', svg, re.S)
    d = " ".join(x.replace("\n", " ") for x in ds)
    return {"transform": f"translate({ox} {oy}) scale({1/UP}) {tr}", "d": d}

assets = {"source": os.path.basename(SRC), "size": [im.width, im.height]}

# ---------- figure ----------
fx0, fy0, fx1, fy1 = 262, 232, 765, 690
sil = np.load(sys.argv[3])               # silhouette mask from masks.py (crop coords)
L = lum[fy0:fy1, fx0:fx1]; G = greenness[fy0:fy1, fx0:fx1]
dark = L < 128
green = G > 30
# grow green geodesically into adjacent dark outline pixels (sits under the black line, prevents seams)
gfill = green.copy()
for _ in range(3):
    n = gfill.copy()
    n[1:] |= gfill[:-1]; n[:-1] |= gfill[1:]; n[:, 1:] |= gfill[:, :-1]; n[:, :-1] |= gfill[:, 1:]
    gfill = gfill | (n & dark)
gfill &= sil
def up_mask(m, blur=0.0, thr=0.5):
    f = np.clip(upf(m.astype(float) * 255), 0, 255).astype(np.uint8)
    img = Image.fromarray(f, "L")
    if blur:
        img = img.filter(ImageFilter.GaussianBlur(blur * UP / 2))
    return np.array(img) > thr * 255
white_m = up_mask(sil, 1.0)
green_m = up_mask(gfill, 0.8)
black_m = (upf(L) < 120) & (upf(G) < 28)
assets["figure"] = {
    "bbox": [fx0, fy0, fx1, fy1],
    "white": potrace(white_m, fx0, fy0),
    "green": potrace(green_m, fx0, fy0),
    "black": potrace(black_m, fx0, fy0, "-t 2 -a 0.9 -O 0.2"),
}

# ---------- lettering ----------
bands = {"line1": (70, 131), "line2": (166, 227), "phone": (712, 793)}
def components(mask):
    h, w = mask.shape; seen = np.zeros_like(mask); comps = []
    for y in range(h):
        for x in range(w):
            if mask[y, x] and not seen[y, x]:
                q = deque([(y, x)]); seen[y, x] = True; ys = []; xs = []
                while q:
                    cy, cx = q.popleft(); ys.append(cy); xs.append(cx)
                    for dy in (-1, 0, 1):
                        for dx in (-1, 0, 1):
                            ny, nx = cy + dy, cx + dx
                            if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                                seen[ny, nx] = True; q.append((ny, nx))
                if len(ys) > 25: comps.append((min(xs), min(ys), max(xs), max(ys), len(ys), (np.array(ys), np.array(xs))))
    return sorted(comps, key=lambda c: c[0])
assets["letters"] = {}
for name, (a, z) in bands.items():
    pad = 4
    y0, y1 = a - pad, z + pad + 1
    band = lum[y0:y1]
    comps = components(band < 140)
    out = []
    for (cx0, cy0, cx1, cy1, area, (pys, pxs)) in comps:
        X0, X1 = max(cx0 - pad, 0), cx1 + pad + 1
        sub = upf(band[:, X0:X1]) < 128
        # keep only this glyph's own pixels (dilated 1px), so kerned neighbours don't leak in
        own = np.zeros((band.shape[0], X1 - X0), bool); own[pys, pxs - X0] = True
        d = own.copy(); d[1:] |= own[:-1]; d[:-1] |= own[1:]; d[:, 1:] |= own[:, :-1]; d[:, :-1] |= own[:, 1:]
        sub &= upf(d.astype(float)) > 0.5
        t = potrace(sub, X0, y0, "-t 2 -a 1.0 -O 0.2")
        out.append({"bbox": [int(cx0), int(cy0 + y0), int(cx1 + 1), int(cy1 + y0 + 1)], **t})
    assets["letters"][name] = out
    print(name, len(out), "glyphs, x-spans:", [(o["bbox"][0], o["bbox"][2]) for o in out])
json.dump(assets, open(OUT, "w"))
print("figure path lengths", {k: len(v["d"]) for k, v in assets["figure"].items() if isinstance(v, dict)})
