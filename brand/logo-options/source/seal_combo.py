"""Option 01 (The Seal) combined with a plaster-and-exposed-brick circle, and the guy mirrored
so he holds the trowel in his left hand. The guy and the name lettering are the traced originals.
Usage: python seal_combo.py [outdir]
"""
import math, os, random, sys
from lib import *

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..", "svg")
os.makedirs(OUT, exist_ok=True)
NAME1, NAME2 = seq("CLAYTON", "PLASTERING"), seq("&", "TUCKPOINTING")

PLASTER = "#D1C9BA"; PLASTER_HI = "#E2DBCE"; PLASTER_LO = "#BDB4A4"; PLASTER_EDGE = "#8F8677"
BRICKS = ["#9C3A27", "#8A3221", "#A5462F", "#93361F", "#7E2D1D"]
MORTAR_D = "#CFC4B1"

def blob(rng, x, y, r, fill, opacity=1.0):
    n = rng.randint(5, 7)
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n + rng.uniform(-0.3, 0.3)
        rr = r * rng.uniform(0.55, 1.0)
        pts.append(f"{x + rr * math.cos(a):.1f},{y + rr * math.sin(a) * 0.7:.1f}")
    op = f' opacity="{opacity}"' if opacity < 1 else ""
    return f'<polygon points="{" ".join(pts)}" fill="{fill}"{op}/>'

def backdrop(cx, cy, R, edge_x, plaster_side, seed=7):
    """Brick wall across the whole disc, rough plaster over one side, a broken edge between them."""
    rng = random.Random(seed)
    x0, y0, x1, y1 = cx - R, cy - R, cx + R, cy + R
    out = [f'<rect x="{x0}" y="{y0}" width="{2*R}" height="{2*R}" fill="{MORTAR_D}"/>']
    bw, bh, m = 70, 28, 5; row = 0; y = y0
    while y < y1:
        x = x0 - (bw / 2 if row % 2 else 0)
        while x < x1:
            out.append(f'<rect x="{x + m/2:.1f}" y="{y + m/2:.1f}" width="{bw - m}" height="{bh - m}" fill="{rng.choice(BRICKS)}"/>')
            x += bw
        y += bh; row += 1
    # jagged broken edge from top to bottom
    pts = []; yy = y0 - 10; chunk = 0; left = 0
    while yy <= y1 + 10:
        if left == 0 and rng.random() < 0.12:            # a bigger piece broken out, spread over a few points
            chunk = rng.choice((-1, 1)) * rng.uniform(18, 32); left = rng.randint(2, 4)
        jitter = rng.uniform(-13, 13) + (chunk if left else 0)
        if left: left -= 1
        pts.append((edge_x + jitter, yy)); yy += rng.uniform(13, 24)
    far = x1 + 10 if plaster_side == "right" else x0 - 10
    poly = pts + [(far, y1 + 10), (far, y0 - 10)]
    poly_d = "M" + " L".join(f"{px:.1f} {py:.1f}" for px, py in poly) + " Z"
    edge_d = "M" + " L".join(f"{px:.1f} {py:.1f}" for px, py in pts)
    out.append(f'<defs><clipPath id="pl{seed}"><path d="{poly_d}"/></clipPath></defs>')
    out.append(f'<path d="{poly_d}" fill="{PLASTER}"/>')
    tex = []
    px0 = edge_x - 60 if plaster_side == "right" else x0
    px1 = x1 if plaster_side == "right" else edge_x + 60
    for _ in range(140):   # broad mottling first, then finer grain on top
        x = rng.uniform(px0, px1); y = rng.uniform(y0, y1)
        tex.append(blob(rng, x, y, rng.uniform(22, 46), PLASTER_LO if rng.random() < 0.5 else PLASTER_HI, rng.uniform(0.25, 0.5)))
    for _ in range(620):
        x = rng.uniform(px0, px1); y = rng.uniform(y0, y1)
        tex.append(blob(rng, x, y, rng.uniform(3, 10), PLASTER_LO if rng.random() < 0.5 else PLASTER_HI, rng.uniform(0.35, 0.75)))
    for _ in range(60):   # trowel drag marks
        x = rng.uniform(px0, px1); y = rng.uniform(y0, y1); L = rng.uniform(26, 60); a = rng.uniform(-0.5, 0.5)
        tex.append(f'<path d="M{x:.1f} {y:.1f} q{L/2:.1f} {-L*0.25 + a*10:.1f} {L:.1f} {a*L*0.4:.1f}" fill="none" stroke="{PLASTER_HI}" stroke-width="{rng.uniform(1.5, 3.5):.1f}" stroke-linecap="round" opacity=".8"/>')
    out.append(f'<g clip-path="url(#pl{seed})">{"".join(tex)}</g>')
    # plaster thickness at the break: a shadow on the brick side, a light lip on the plaster side
    sh = 6 if plaster_side == "right" else -6
    out.append(f'<path d="{edge_d}" fill="none" stroke="#000" stroke-width="10" opacity=".22" transform="translate({-sh} 2)" stroke-linejoin="round"/>')
    out.append(f'<path d="{edge_d}" fill="none" stroke="{PLASTER_EDGE}" stroke-width="5" stroke-linejoin="round"/>')
    out.append(f'<path d="{edge_d}" fill="none" stroke="{PLASTER_HI}" stroke-width="2.5" stroke-linejoin="round" transform="translate({sh * 0.8:.1f} 0)"/>')
    # a few loose crumbs on the brick side
    for _ in range(14):
        px, py = rng.choice(pts)
        dx = (-1 if plaster_side == "right" else 1) * rng.uniform(10, 46)
        out.append(blob(rng, px + dx, py + rng.uniform(-10, 10), rng.uniform(3, 7), PLASTER))
    return "".join(out)

def combo(plaster_side, seed):
    W = H = 1000; cx = cy = 500; R_in = 308
    b = [f'<circle cx="{cx}" cy="{cy}" r="492" fill="{DEEP}"/>',
         f'<circle cx="{cx}" cy="{cy}" r="478" fill="none" stroke="{CREAM}" stroke-width="3"/>',
         f'<circle cx="{cx}" cy="{cy}" r="466" fill="{CREAM}"/>',
         f'<circle cx="{cx}" cy="{cy}" r="320" fill="{DEEP}"/>']
    band_mid = (320 + 466) / 2; cap = 60; r = band_mid - cap / 2
    b.append(arc(NAME1, cx, cy, r, cap, where="top")[0])
    b.append(arc(NAME2, cx, cy, r, cap, where="bottom")[0])
    for sx in (-1, 1): b.append(star(cx + sx * band_mid, cy, 17, GREEN))
    b.append(f'<defs><clipPath id="disc{seed}"><circle cx="{cx}" cy="{cy}" r="{R_in}"/></clipPath></defs>')
    edge_x = cx - 30 if plaster_side == "right" else cx + 20
    inner = backdrop(cx, cy, R_in, edge_x, plaster_side, seed)
    inner += guy_left_c(cx - 4, cy + 62, 486, keyline=(CREAM, 9))   # low enough that his torso runs off the bottom of the circle
    b.append(f'<g clip-path="url(#disc{seed})">{inner}</g>')
    b.append(f'<circle cx="{cx}" cy="{cy}" r="{R_in - 1}" fill="none" stroke="{CREAM}" stroke-width="3" opacity=".9"/>')
    return svg(W, H, "".join(b))

VERSIONS = {
    "01b-seal-brick-plaster": ("right", 7),       # fresh plaster on the side he's working, brick behind him
    "01c-seal-brick-plaster-ref": ("left", 11),   # plaster left, brick right, like the reference
}

if __name__ == "__main__":
    for slug, (side, seed) in VERSIONS.items():
        open(os.path.join(OUT, f"{slug}.svg"), "w").write(combo(side, seed))
        print("wrote", slug)
