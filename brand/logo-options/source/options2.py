"""Round two: ten more logo options (11-20) for Clayton Plastering & Tuckpointing.
Same rules as options.py: the guy and the name lettering are the traced originals, unchanged.
Usage: python options2.py [outdir] [slug ...]
"""
import math, os, sys
from lib import *

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..", "svg")
os.makedirs(OUT, exist_ok=True)
NAME1, NAME2 = seq("CLAYTON", "PLASTERING"), seq("&", "TUCKPOINTING")
PHONE = seq("PHONE")
BLUE = "#1F4E79"; BLUE2 = "#2A5F92"; WOOD = "#8A5A33"; STONE = "#E9E3D6"; STONE2 = "#D8CFBD"
opts = {}

def opt(slug, title, note):
    def deco(fn):
        opts[slug] = (title, note, fn); return fn
    return deco

def band_arc(cx, cy, r_in, r_out, half_deg):
    """Annular band under a center far above (a gentle smile), spanning +/- half_deg from straight down."""
    a = math.radians(half_deg)
    p = lambda r, s: (cx + s * r * math.sin(a), cy + r * math.cos(a))
    (ilx, ily), (irx, iry) = p(r_in, -1), p(r_in, 1)
    (olx, oly), (orx, ory) = p(r_out, -1), p(r_out, 1)
    return (f"M{ilx:.1f} {ily:.1f} A{r_in} {r_in} 0 0 0 {irx:.1f} {iry:.1f} L{orx:.1f} {ory:.1f} "
            f"A{r_out} {r_out} 0 0 1 {olx:.1f} {oly:.1f} Z"), (ilx, ily, olx, oly, irx, iry, orx, ory)

# ------------------------------------------------------------------ 11
@opt("11-breakout", "The Breakout", "The guy steps out of a brick-red disc and stands on a green ground line. Bold, simple, and easy to spot on a truck.")
def breakout():
    W, H = 1000, 930
    b = [f'<circle cx="520" cy="400" r="300" fill="{BRICK}"/>',
         f'<circle cx="520" cy="400" r="282" fill="none" stroke="{CREAM}" stroke-width="3" opacity=".55"/>']
    b.append(guy_c(500, 420, 530))
    b.append(f'<rect x="120" y="684" width="760" height="16" fill="{DEEP}"/>')
    b.append(text_fit(NAME1, 500, 790, 820)[0])
    b.append(text_fit(NAME2, 500, 868, 638)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 12
@opt("12-gothic", "The Gothic Arch", "A pointed church-window arch with a quatrefoil, for the churches and older buildings they restore.")
def gothic():
    W, H = 1000, 1120; cx = 500
    def arch(x0, x1, spring, bottom):
        R = x1 - x0; apex = spring - math.sqrt(R * R - (R / 2) ** 2)
        return f"M{x0} {bottom} V{spring} A{R} {R} 0 0 1 {cx} {apex:.1f} A{R} {R} 0 0 1 {x1} {spring} V{bottom} Z", apex
    outer, apex = arch(200, 800, 560, 790)
    inner, _ = arch(226, 774, 560, 790)
    b = [f'<path d="{outer}" fill="{CREAM}" stroke="{DEEP}" stroke-width="16"/>',
         f'<path d="{inner}" fill="none" stroke="{GREEN}" stroke-width="3"/>']
    qy = apex + 120
    for dx, dy in ((0, -20), (20, 0), (0, 20), (-20, 0)):
        b.append(f'<circle cx="{cx + dx}" cy="{qy + dy:.1f}" r="19" fill="none" stroke="{DEEP}" stroke-width="5"/>')
    b.append(f'<defs><clipPath id="ga"><path d="{inner}"/></clipPath></defs>')
    b.append(f'<g clip-path="url(#ga)">{guy_c(cx + 6, 572, 430)}</g>')
    b.append(f'<rect x="170" y="790" width="660" height="30" fill="{DEEP}"/><rect x="190" y="820" width="620" height="10" fill="{GREEN}"/>')
    b.append(text_fit(NAME1, cx, 920, 760)[0])
    b.append(text_fit(NAME2, cx, 996, 592)[0])
    t, w = small("PLASTER  ·  STUCCO  ·  BRICK", cx, 1068, 24, fill=GREEN, track=0.26)
    b.append(t)
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 13
@opt("13-hardware", "The Hardware Sign", "Stacked like an old hardware-store sign: CLAYTON across the top, the guy, then the trade, between heavy rules.")
def hardware():
    W, H = 1000, 1180; cx = 500
    b = [f'<rect x="60" y="40" width="880" height="14" fill="{DEEP}"/><rect x="60" y="62" width="880" height="4" fill="{DEEP}"/>']
    b.append(text_fit(seq("CLAYTON"), cx, 230, 880)[0])
    b.append(f'<rect x="60" y="262" width="880" height="4" fill="{GREEN}"/>')
    b.append(guy_c(cx, 515, 470))
    b.append(f'<rect x="60" y="760" width="880" height="4" fill="{GREEN}"/>')
    b.append(text_fit(seq("PLASTERING"), cx, 900, 880)[0])
    b.append(text_fit(NAME2, cx, 1000, 880)[0])
    b.append(f'<rect x="60" y="1030" width="880" height="4" fill="{DEEP}"/><rect x="60" y="1042" width="880" height="14" fill="{DEEP}"/>')
    t, w = small("ST. LOUIS, MO  ·  SIXTH GENERATION", cx, 1120, 26, fill=GREEN, track=0.24)
    b.append(t)
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 14
@opt("14-trowel-blade", "The Trowel Blade", "The badge is a pointed mason's trowel, blade up, with the name on a band across the heel and a wooden handle below.")
def trowel_blade():
    W, H = 1000, 1150; cx = 500
    blade = f"M{cx} 30 C720 150 960 420 920 660 Q{cx} 615 80 660 C40 420 280 150 {cx} 30 Z"
    inner = f"M{cx} 74 C700 190 912 430 878 640 Q{cx} 602 122 640 C88 430 300 190 {cx} 74 Z"
    b = [f'<path d="{blade}" fill="{DEEP}" stroke="{DEEP}" stroke-width="10" stroke-linejoin="round"/>',
         f'<path d="{inner}" fill="{CREAM}"/>',
         f'<path d="M{cx} 110 V600" stroke="{SAGE}" stroke-width="4" opacity=".7"/>',
         guy_c(cx + 8, 436, 400)]
    b.append(f'<rect x="{cx-14}" y="760" width="28" height="80" fill="#5B5B5B"/>')
    b.append(f'<rect x="{cx-26}" y="830" width="52" height="34" rx="6" fill="{GOLD}"/>')
    b.append(f'<rect x="{cx-40}" y="860" width="80" height="250" rx="40" fill="{WOOD}"/>')
    b.append(f'<rect x="{cx-14}" y="880" width="9" height="200" rx="4" fill="#A97448" opacity=".7"/>')
    b.append(f'<rect x="60" y="640" width="880" height="160" fill="{CREAM}" stroke="{DEEP}" stroke-width="7"/>')
    b.append(text_fit(NAME1, cx, 712, 780)[0])
    b.append(text_fit(NAME2, cx, 778, 608)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 15
@opt("15-ribbons", "The Double Ribbon", "Two curved ribbons wrap in front of the guy, like an old sign painter or barbershop banner.")
def ribbons():
    W, H = 1100, 960; cx = 550; cyc = -1100
    b = [guy_c(cx + 10, 300, 500)]
    def ribbon(r_in, r_out, half, text_run, cap, face=CREAM, tails=True):
        d, (ilx, ily, olx, oly, irx, iry, orx, ory) = band_arc(cx, cyc, r_in, r_out, half)
        out = []
        if tails:
            a = math.radians(half); w = r_out - r_in
            for side in (-1, 1):
                t = (side * math.cos(a), -math.sin(a))            # along the band, outward
                n = (-side * math.sin(a) * -1, math.cos(a))       # away from the circle's center
                n = (side * math.sin(a), math.cos(a))
                inn = (ilx, ily) if side < 0 else (irx, iry)
                outp = (olx, oly) if side < 0 else (orx, ory)
                off = 30
                A = (inn[0] + n[0] * off - t[0] * 40, inn[1] + n[1] * off - t[1] * 40)
                B = (outp[0] + n[0] * off - t[0] * 40, outp[1] + n[1] * off - t[1] * 40)
                C = (B[0] + t[0] * 150, B[1] + t[1] * 150); D = (A[0] + t[0] * 150, A[1] + t[1] * 150)
                E = ((C[0] + D[0]) / 2 - t[0] * 44, (C[1] + D[1]) / 2 - t[1] * 44)
                out.append('<polygon points="' + " ".join(f"{x:.1f},{y:.1f}" for x, y in (A, B, C, E, D)) + f'" fill="{BRICK}"/>')
                F = (outp[0] + n[0] * off, outp[1] + n[1] * off); G = (outp[0] - t[0] * 40 + n[0] * off, outp[1] - t[1] * 40 + n[1] * off)
                out.append(f'<polygon points="{outp[0]:.1f},{outp[1]:.1f} {F[0]:.1f},{F[1]:.1f} {G[0]:.1f},{G[1]:.1f}" fill="{BRICK2}"/>')
        out.append(f'<path d="{d}" fill="{face}" stroke="{DEEP}" stroke-width="6"/>')
        out.append(arc(text_run, cx, cyc, r_in + (r_out - r_in - cap) / 2, cap, where="bottom")[0])
        return "".join(out)
    b.append(ribbon(1612, 1712, 16.6, NAME1, 54))
    b.append(ribbon(1796, 1872, 10.2, NAME2, 42, tails=False))
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 16
@opt("16-stamp", "The Postage Stamp", "A perforated stamp with the guy as the picture. Playful, and a natural fit for mailers, stickers and social posts.")
def stamp():
    W, H = 900, 1120; x0, y0, x1, y1, r, step = 60, 40, 840, 1080, 15, 40
    holes = []
    nx = int((x1 - x0) / step); ny = int((y1 - y0) / step)
    for i in range(nx + 1):
        x = x0 + i * (x1 - x0) / nx; holes += [(x, y0), (x, y1)]
    for j in range(1, ny):
        y = y0 + j * (y1 - y0) / ny; holes += [(x0, y), (x1, y)]
    mask = "".join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#000"/>' for x, y in holes)
    b = [f'<defs><mask id="perf"><rect width="{W}" height="{H}" fill="#fff"/>{mask}</mask></defs>',
         f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="{CREAM}" mask="url(#perf)"/>',
         f'<rect x="100" y="80" width="700" height="1000" fill="none"/>',
         f'<rect x="110" y="90" width="680" height="600" fill="{WHITE}" stroke="{DEEP}" stroke-width="8"/>']
    b.append(f'<defs><clipPath id="pic"><rect x="114" y="94" width="672" height="592"/></clipPath></defs>')
    b.append(f'<g clip-path="url(#pic)">{guy_c(455, 420, 470)}</g>')
    b.append(small("6", 708, 178, 78, fill=DEEP, anchor="middle", track=0, font="serif-bold")[0])
    b.append(small("TH", 748, 132, 22, fill=DEEP, anchor="middle", track=0, font="serif-bold")[0])
    b.append(small("GENERATION", 716, 208, 12, fill=DEEP, anchor="middle", track=0.18)[0])
    b.append(text_fit(NAME1, 450, 790, 640)[0])
    b.append(text_fit(NAME2, 450, 862, 500)[0])
    b.append(f'<rect x="110" y="905" width="680" height="3" fill="{DEEP}"/>')
    t, w = small("ST. LOUIS  ·  MISSOURI", 450, 965, 22, fill=GREEN, track=0.3)
    b.append(t)
    b.append(text_fit(PHONE, 450, 1035, 300, fill=DEEP, ref=PHONE_CAP)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 17
@opt("17-blueprint", "The Blueprint", "The guy on a blueprint sheet, with the name in a drawing's title block. Sheet 6: the sixth generation.")
def blueprint():
    W, H = 1000, 1140; px0, py0, px1, py1 = 70, 50, 930, 680
    b = [f'<rect x="{px0}" y="{py0}" width="{px1-px0}" height="{py1-py0}" fill="{BLUE}"/>']
    for x in range(px0 + 40, px1, 40): b.append(f'<rect x="{x}" y="{py0}" width="1" height="{py1-py0}" fill="#FFFFFF" opacity=".13"/>')
    for y in range(py0 + 40, py1, 40): b.append(f'<rect x="{px0}" y="{y}" width="{px1-px0}" height="1" fill="#FFFFFF" opacity=".13"/>')
    b.append(f'<rect x="{px0+14}" y="{py0+14}" width="{px1-px0-28}" height="{py1-py0-28}" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".8"/>')
    # dimension line under the guy
    b.append(f'<rect x="220" y="640" width="560" height="2" fill="#FFFFFF"/>')
    for x in (220, 778): b.append(f'<rect x="{x}" y="628" width="2" height="26" fill="#FFFFFF"/>')
    b.append(f'<polygon points="222,641 240,634 240,648" fill="#FFFFFF"/><polygon points="778,641 760,634 760,648" fill="#FFFFFF"/>')
    b.append(guy_c(500, 370, 500))
    # title block
    tx0, ty0, tx1, ty1 = 70, 700, 930, 1100
    b.append(f'<rect x="{tx0}" y="{ty0}" width="{tx1-tx0}" height="{ty1-ty0}" fill="{WHITE}" stroke="{BLUE}" stroke-width="6"/>')
    b.append(f'<rect x="{tx0}" y="960" width="{tx1-tx0}" height="3" fill="{BLUE}"/><rect x="640" y="963" width="3" height="137" fill="{BLUE}"/><rect x="360" y="963" width="3" height="137" fill="{BLUE}"/>')
    b.append(text_fit(NAME1, 500, 818, 780)[0])
    b.append(text_fit(NAME2, 500, 906, 606)[0])
    for x, label, val in ((215, "LOCATION", "ST. LOUIS, MO"), (500, "TRADES", "PLASTER · BRICK"), (786, "SHEET", "6 OF 6")):
        b.append(small(label, x, 1000, 15, fill=BLUE, track=0.24)[0])
        b.append(small(val, x, 1058, 26, fill=INK, track=0.08)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 18
@opt("18-keystone", "The Keystone", "The guy sits in the keystone of a stone arch, with the name carved on the lintel below. Pure masonry.")
def keystone():
    W, H = 1000, 1080; cx, cy = 500, 800
    b = []
    r_in, r_out, n = 350, 482, 9
    for i in range(n):
        if i == n // 2: continue
        a0 = math.pi * i / n; a1 = math.pi * (i + 1) / n
        pts = [(cx - r_in * math.cos(a0), cy - r_in * math.sin(a0)), (cx - r_out * math.cos(a0), cy - r_out * math.sin(a0)),
               (cx - r_out * math.cos(a1), cy - r_out * math.sin(a1)), (cx - r_in * math.cos(a1), cy - r_in * math.sin(a1))]
        b.append('<polygon points="' + " ".join(f"{x:.1f},{y:.1f}" for x, y in pts) + f'" fill="{STONE if i % 2 else STONE2}" stroke="{DEEP}" stroke-width="6" stroke-linejoin="round"/>')
    kt, kb, tw, bw = 40, cy - r_in + 34, 290, 214
    b.append(f'<polygon points="{cx-tw},{kt} {cx+tw},{kt} {cx+bw},{kb} {cx-bw},{kb}" fill="{CREAM}" stroke="{DEEP}" stroke-width="10" stroke-linejoin="round"/>')
    b.append(f'<polygon points="{cx-tw+24},{kt+18} {cx+tw-24},{kt+18} {cx+bw-18},{kb-16} {cx-bw+18},{kb-16}" fill="none" stroke="{GREEN}" stroke-width="3"/>')
    b.append(guy_c(cx + 6, 290, 350))
    b.append(small("Est. six generations ago", cx, 712, 34, fill=GREEN, track=0.02, font="serif-italic")[0])
    b.append(f'<rect x="40" y="{cy}" width="920" height="230" fill="{CREAM}" stroke="{DEEP}" stroke-width="10"/>')
    b.append(f'<rect x="60" y="{cy+18}" width="880" height="194" fill="none" stroke="{GREEN}" stroke-width="3"/>')
    b.append(text_fit(NAME1, cx, cy + 102, 800)[0])
    b.append(text_fit(NAME2, cx, cy + 180, 624)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 19
@opt("19-split", "The Split", "Two-tone and modern: the guy on deep green, the name stacked on cream, a gold line between them.")
def split():
    W, H = 1240, 760; sx = 590
    b = [f'<rect x="0" y="0" width="{sx}" height="{H}" fill="{DEEP}"/>',
         f'<rect x="{sx}" y="0" width="{W-sx}" height="{H}" fill="{CREAM}"/>',
         f'<rect x="{sx-3}" y="0" width="6" height="{H}" fill="{GOLD}"/>']
    b.append(guy_c(sx / 2 + 8, 400, 560))
    x0, w = sx + 70, W - sx - 140
    b.append(text_fit(seq("CLAYTON"), x0, 258, w, anchor="start")[0])
    b.append(text_fit(seq("PLASTERING"), x0, 368, w, anchor="start")[0])
    b.append(text_fit(NAME2, x0, 446, w, anchor="start")[0])
    b.append(f'<rect x="{x0}" y="490" width="{w}" height="4" fill="{GREEN}"/>')
    b.append(text_fit(PHONE, x0, 592, 330, fill=DEEP, ref=PHONE_CAP, anchor="start")[0])
    b.append(small("ST. LOUIS, MO  ·  SIXTH GENERATION", x0, 650, 20, fill=GREEN, anchor="start", track=0.24)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 20
@opt("20-minimal", "The Minimal", "Lots of air: the guy, one thin line, and the name on a single spaced-out line. Quiet and modern.")
def minimal():
    W, H = 1000, 820; cx = 500
    b = [guy_c(cx + 6, 300, 480)]
    b.append(f'<rect x="200" y="590" width="600" height="2" fill="{GREEN}"/>')
    b.append(text_fit(seq("CLAYTON", "PLASTERING", "&", "TUCKPOINTING"), cx, 676, 860, track=14)[0])
    b.append(small("ST. LOUIS  ·  SIXTH GENERATION", cx, 744, 20, fill=GREEN, track=0.36)[0])
    return svg(W, H, "".join(b))

if __name__ == "__main__":
    only = sys.argv[2:] or list(opts)
    for slug in only:
        title, note, fn = opts[slug]
        open(os.path.join(OUT, f"{slug}.svg"), "w").write(fn())
        print("wrote", slug)
