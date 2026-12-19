"""Ten logo options for Clayton Plastering & Tuckpointing.
Unchanged in every option: the guy (shape and colors) and the name lettering (letter shapes, words).
Usage: python options.py <outdir>
"""
import math, os, sys
from lib import *

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..", "svg")
os.makedirs(OUT, exist_ok=True)
NAME1, NAME2 = seq("CLAYTON", "PLASTERING"), seq("&", "TUCKPOINTING")
PHONE = seq("PHONE")
opts = {}

def opt(slug, title, note):
    def deco(fn):
        opts[slug] = (title, note, fn); return fn
    return deco

# ------------------------------------------------------------------ 01
@opt("01-seal", "The Seal", "A round badge for trucks, shirts and the website header. The name runs around the ring; the guy sits in the middle.")
def seal():
    W = H = 1000; cx = cy = 500
    b = [f'<circle cx="{cx}" cy="{cy}" r="492" fill="{DEEP}"/>',
         f'<circle cx="{cx}" cy="{cy}" r="478" fill="none" stroke="{CREAM}" stroke-width="3"/>',
         f'<circle cx="{cx}" cy="{cy}" r="466" fill="{CREAM}"/>',
         f'<circle cx="{cx}" cy="{cy}" r="320" fill="{DEEP}"/>',
         f'<circle cx="{cx}" cy="{cy}" r="308" fill="{WHITE}"/>',
         f'<circle cx="{cx}" cy="{cy}" r="296" fill="none" stroke="{GREEN}" stroke-width="2.5"/>']
    band_mid = (320 + 466) / 2; cap = 60
    r = band_mid - cap / 2
    b.append(arc(NAME1, cx, cy, r, cap, where="top")[0])
    b.append(arc(NAME2, cx, cy, r, cap, where="bottom")[0])
    for sx in (-1, 1): b.append(star(cx + sx * band_mid, cy, 17, GREEN))
    b.append(f'<defs><clipPath id="in1"><circle cx="{cx}" cy="{cy}" r="296"/></clipPath></defs>')
    b.append(f'<g clip-path="url(#in1)">{guy_c(cx + 8, cy + 22, 452)}</g>')
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 02
@opt("02-marquee", "The Marquee", "The name arches over the guy like an old storefront sign, with the number on a pill below.")
def marquee():
    W, H = 1000, 1060; cx = 500
    b = []
    cap = 62; acx, acy, R = cx, 600, 430
    t, span = arc(NAME1, acx, acy, R, cap, where="top")
    b.append(t)
    for sgn in (-1, 1):
        a = math.radians(sgn * (span / 2 + 5)); b.append(star(acx + (R + cap / 2) * math.sin(a), acy - (R + cap / 2) * math.cos(a), 15, GREEN))
    b.append(guy_c(cx, 545, 410))
    # ribbon
    y0, hgt = 770, 92
    b.append(f'<polygon points="70,{y0+22} 170,{y0+22} 170,{y0+hgt+22} 70,{y0+hgt+22} 104,{y0+22+hgt/2}" fill="{BRICK}"/>')
    b.append(f'<polygon points="930,{y0+22} 830,{y0+22} 830,{y0+hgt+22} 930,{y0+hgt+22} 896,{y0+22+hgt/2}" fill="{BRICK}"/>')
    b.append(f'<polygon points="170,{y0+hgt} 170,{y0+hgt+22} 200,{y0+hgt}" fill="{BRICK2}"/><polygon points="830,{y0+hgt} 830,{y0+hgt+22} 800,{y0+hgt}" fill="{BRICK2}"/>')
    b.append(f'<rect x="150" y="{y0}" width="700" height="{hgt}" fill="{CREAM}" stroke="{DEEP}" stroke-width="5"/>')
    b.append(text_fit(NAME2, cx, y0 + hgt / 2 + 25, 560)[0])
    # phone pill
    b.append(f'<rect x="250" y="918" width="500" height="92" rx="46" fill="{DEEP}"/>')
    b.append(text_fit(PHONE, cx, 918 + 46 + 24, 400, fill=CREAM, ref=PHONE_CAP)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 03
@opt("03-niche", "The Niche", "The guy stands in a plaster niche on a cornice, the kind of work they actually do. Classic and architectural.")
def niche():
    W, H = 1000, 1030; cx = 500
    x0, x1, top, bottom = 225, 775, 60, 640; rr = (x1 - x0) / 2; spring = top + rr
    b = [f'<path d="M{x0} {bottom} V{spring} A{rr} {rr} 0 0 1 {x1} {spring} V{bottom} Z" fill="{CREAM}" stroke="{DEEP}" stroke-width="14"/>']
    i = 24; ri = rr - i
    b.append(f'<path d="M{x0+i} {bottom} V{spring} A{ri} {ri} 0 0 1 {x1-i} {spring} V{bottom}" fill="none" stroke="{GREEN}" stroke-width="3"/>')
    b.append(f'<polygon points="{cx-34},{top-12} {cx+34},{top-12} {cx+24},{top+62} {cx-24},{top+62}" fill="{DEEP}"/>')
    b.append(f'<rect x="{x0-14}" y="{spring-8}" width="34" height="16" fill="{DEEP}"/><rect x="{x1-20}" y="{spring-8}" width="34" height="16" fill="{DEEP}"/>')
    b.append(guy_c(cx + 4, bottom - 218, 436))
    b.append(f'<rect x="{x0-40}" y="{bottom}" width="{x1-x0+80}" height="26" fill="{DEEP}"/>')
    b.append(cornice(150, bottom + 26, 700, 1.0, uid="n"))
    b.append(text_fit(NAME1, cx, 812, 760)[0])
    b.append(text_fit(NAME2, cx, 890, 590)[0])
    t, w = small("EST. SIX GENERATIONS AGO", cx, 962, 24, fill=GREEN, track=0.22)
    b.append(t)
    b.append(f'<rect x="{cx - w/2 - 110}" y="952" width="80" height="3" fill="{GREEN}"/><rect x="{cx + w/2 + 30}" y="952" width="80" height="3" fill="{GREEN}"/>')
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 04
@opt("04-shield", "The Crest", "A shield and ribbon. Reads as established and trustworthy, and works well embroidered.")
def shield():
    W, H = 1000, 1080; cx = 500
    def sh(i):
        return (f'M{180+i} {70} Q{180+i} {40+i} {212+i} {40+i} H{788-i} Q{820-i} {40+i} {820-i} {70} V{430} '
                f'C{820-i} {640-i*0.4} {650-i*0.6} {745-i} {500} {800-i*1.2} C{350+i*0.6} {745-i} {180+i} {640-i*0.4} {180+i} {430} Z')
    b = [f'<path d="{sh(0)}" fill="{DEEP}"/>', f'<path d="{sh(16)}" fill="{CREAM}"/>',
         f'<path d="{sh(30)}" fill="none" stroke="{GREEN}" stroke-width="3"/>']
    b.append(guy_c(cx + 4, 352, 470))
    y0, hgt = 600, 100
    b.append(f'<polygon points="40,{y0+28} 150,{y0+28} 150,{y0+hgt+28} 40,{y0+hgt+28} 78,{y0+28+hgt/2}" fill="{BRICK}"/>')
    b.append(f'<polygon points="960,{y0+28} 850,{y0+28} 850,{y0+hgt+28} 960,{y0+hgt+28} 922,{y0+28+hgt/2}" fill="{BRICK}"/>')
    b.append(f'<polygon points="150,{y0+hgt} 150,{y0+hgt+28} 120,{y0+hgt}" fill="{BRICK2}"/><polygon points="850,{y0+hgt} 850,{y0+hgt+28} 880,{y0+hgt}" fill="{BRICK2}"/>')
    b.append(f'<rect x="120" y="{y0}" width="760" height="{hgt}" fill="{CREAM}" stroke="{DEEP}" stroke-width="5"/>')
    b.append(text_fit(NAME1, cx, y0 + hgt / 2 + 22, 680)[0])
    b.append(star(cx, 752, 16, GREEN))
    b.append(text_fit(NAME2, cx, 905, 640)[0])
    b.append(text_fit(PHONE, cx, 1020, 420, fill=GREEN, ref=PHONE_CAP)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 05
@opt("05-brick", "Brick & Mortar", "The guy breaks out of a brick wall, a nod to the tuckpointing half of the business, with the name on a painted band.")
def brick():
    W, H = 1000, 1000; x0, x1, y0, y1 = 100, 900, 300, 800
    b = [f'<defs><clipPath id="wall"><rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}"/></clipPath></defs>',
         f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="{MORTAR}"/>', '<g clip-path="url(#wall)">']
    bw, bh, m = 84, 32, 6; row = 0; y = y0
    shades = [BRICK, BRICK2, "#A3442F", BRICK, "#8F3522"]
    while y < y1:
        off = -bw / 2 if row % 2 else 0; x = x0 + off; k = row * 3
        while x < x1:
            b.append(f'<rect x="{x + m/2:.1f}" y="{y + m/2:.1f}" width="{bw - m}" height="{bh - m}" fill="{shades[k % 5]}"/>')
            x += bw; k += 2
        y += bh; row += 1
    b.append('</g>')
    b.append(f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="none" stroke="{DEEP}" stroke-width="12"/>')
    b.append(guy_c(500, 395, 510))
    b.append(f'<rect x="{x0}" y="640" width="{x1-x0}" height="160" fill="{CREAM}"/>')
    b.append(f'<rect x="{x0}" y="640" width="{x1-x0}" height="8" fill="{DEEP}"/><rect x="{x0}" y="654" width="{x1-x0}" height="2" fill="{DEEP}"/>')
    b.append(f'<rect x="{x0}" y="{y1-6}" width="{x1-x0}" height="6" fill="{DEEP}"/>')
    b.append(text_fit(NAME1, 500, 720, 700)[0])
    b.append(text_fit(NAME2, 500, 778, 546)[0])
    b.append(text_fit(PHONE, 500, 930, 440, fill=DEEP, ref=PHONE_CAP)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 06
@opt("06-lockup", "The Lockup", "A wide layout for the website header, letterhead and the side of a truck. CLAYTON leads; the trade sits under it.")
def lockup():
    W, H = 1760, 600
    b = [guy(30, 70, 470)[0]]
    b.append(f'<rect x="580" y="80" width="7" height="450" fill="{GREEN}"/>')
    t, cap = text_fit(seq("CLAYTON"), 640, 262, 1060, anchor="start")
    b.append(t)
    b.append(text_fit(seq("PLASTERING", "&", "TUCKPOINTING"), 640, 352, 1060, anchor="start")[0])
    b.append(f'<rect x="640" y="388" width="1060" height="5" fill="{DEEP}"/>')
    b.append(text_fit(PHONE, 640, 488, 400, fill=GREEN, ref=PHONE_CAP, anchor="start")[0])
    t, w = small("ST. LOUIS, MO  ·  SIXTH GENERATION", 1700, 462, 24, fill=DEEP, anchor="end", track=0.24)
    b.append(t)
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 07
@opt("07-sign", "The Truck Door", "A sign-painter panel with a gold pinstripe. The guy steps out over the top edge; the number gets its own bar.")
def sign():
    W, H = 1500, 900
    b = [f'<rect x="30" y="160" width="1440" height="710" rx="64" fill="{DEEP}"/>',
         f'<rect x="50" y="180" width="1400" height="670" rx="48" fill="none" stroke="{GOLD}" stroke-width="5"/>',
         f'<rect x="66" y="196" width="1368" height="638" rx="36" fill="{CREAM}"/>']
    b.append(f'<rect x="66" y="680" width="1368" height="154" fill="{DEEP}"/>')
    b.append(f'<path d="M66 680 H1434 V798 A36 36 0 0 1 1398 834 H102 A36 36 0 0 1 66 798 Z" fill="{DEEP}"/>')
    b.append(guy(90, 40, 640)[0])
    b.append(text_fit(seq("CLAYTON"), 1110, 360, 600)[0])
    b.append(text_fit(seq("PLASTERING"), 1110, 470, 600)[0])
    b.append(text_fit(NAME2, 1110, 570, 600)[0])
    b.append(text_fit(PHONE, 750, 790, 520, fill=CREAM, ref=PHONE_CAP)[0])
    for x in (395, 1105): b.append(star(x, 757, 20, GOLD))
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 08
@opt("08-trowel", "The Trowel Stroke", "A sweep of fresh plaster behind the guy and a trowel-blade underline. The most modern of the ten.")
def trowel():
    W, H = 1000, 960
    sw = "M150 560 C300 330 560 235 880 250"
    b = [f'<path d="{sw}" fill="none" stroke="{SAGE}" stroke-width="210" stroke-linecap="round"/>',
         f'<path d="M150 560 C300 330 560 235 880 250" fill="none" stroke="#B9C8B6" stroke-width="210" stroke-linecap="round" stroke-dasharray="0 1600 2000" opacity="0"/>',
         f'<path d="M95 520 C250 300 520 175 870 168" fill="none" stroke="{CREAM}" stroke-width="9" stroke-linecap="round" opacity=".9"/>',
         f'<path d="M120 600 C290 380 560 280 905 300" fill="none" stroke="{CREAM}" stroke-width="5" stroke-linecap="round" opacity=".85"/>',
         f'<path d="M190 650 C350 450 580 345 900 345" fill="none" stroke="#B3C2B0" stroke-width="6" stroke-linecap="round"/>',
         f'<path d="M80 470 C230 255 500 140 820 128" fill="none" stroke="#B3C2B0" stroke-width="4" stroke-linecap="round"/>']
    b.append(guy_c(520, 430, 480))
    b.append(text_fit(NAME1, 500, 772, 840)[0])
    b.append(text_fit(NAME2, 500, 852, 654)[0])
    b.append(f'<polygon points="173,884 760,876 846,890 760,904 173,896" fill="{GREEN}"/>')
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 09
@opt("09-cameo", "The Cameo", "An oval frame trimmed in bead-and-reel molding, borrowed from the ornamental plaster they restore. Elegant.")
def cameo():
    W, H = 1000, 1130; cx, cy = 500, 410
    b = [f'<ellipse cx="{cx}" cy="{cy}" rx="336" ry="376" fill="{DEEP}"/>']
    for x, y, ang in ellipse_points(cx, cy, 316, 356, 27):
        b.append(f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang:.1f})"><circle cx="-6" cy="0" r="7.5" fill="{CREAM}"/><rect x="5" y="-2.6" width="11" height="5.2" rx="2.6" fill="{CREAM}"/></g>')
    b.append(f'<ellipse cx="{cx}" cy="{cy}" rx="296" ry="336" fill="{CREAM}"/>')
    b.append(f'<ellipse cx="{cx}" cy="{cy}" rx="284" ry="324" fill="{WHITE}" stroke="{GREEN}" stroke-width="3"/>')
    b.append(f'<defs><clipPath id="ov"><ellipse cx="{cx}" cy="{cy}" rx="282" ry="322"/></clipPath></defs>')
    b.append(f'<g clip-path="url(#ov)">{guy_c(cx + 10, cy + 40, 470)}</g>')
    px0, px1, py0, py1, n = 130, 870, 800, 990, 26
    b.append(f'<path d="M{px0+n} {py0} H{px1-n} A{n} {n} 0 0 0 {px1} {py0+n} V{py1-n} A{n} {n} 0 0 0 {px1-n} {py1} H{px0+n} A{n} {n} 0 0 0 {px0} {py1-n} V{py0+n} A{n} {n} 0 0 0 {px0+n} {py0} Z" fill="{CREAM}" stroke="{DEEP}" stroke-width="7"/>')
    b.append(diamond(cx, py0, 20, GREEN))
    b.append(text_fit(NAME1, cx, 878, 650)[0])
    b.append(text_fit(NAME2, cx, 950, 506)[0])
    b.append(text_fit(PHONE, cx, 1088, 380, fill=GREEN, ref=PHONE_CAP)[0])
    return svg(W, H, "".join(b))

# ------------------------------------------------------------------ 10
@opt("10-tile", "The Tile", "A square stamp with notched corners. Tidy on social media, invoices and yard signs.")
def tile():
    W = H = 1000
    def notched(i, n):
        a, z = 40 + i, 960 - i
        return (f'M{a+n} {a} H{z-n} A{n} {n} 0 0 0 {z} {a+n} V{z-n} A{n} {n} 0 0 0 {z-n} {z} '
                f'H{a+n} A{n} {n} 0 0 0 {a} {z-n} V{a+n} A{n} {n} 0 0 0 {a+n} {a} Z')
    b = [f'<path d="{notched(0, 70)}" fill="{CREAM}" stroke="{DEEP}" stroke-width="14"/>',
         f'<path d="{notched(26, 52)}" fill="none" stroke="{DEEP}" stroke-width="3"/>']
    t, w = small("ST. LOUIS  ·  MISSOURI", 500, 148, 26, fill=GREEN, track=0.3)
    b.append(t)
    for sx in (-1, 1): b.append(diamond(500 + sx * (w / 2 + 34), 139, 10, GREEN))
    b.append(guy_c(505, 400, 390))
    b.append(text_fit(NAME1, 500, 692, 720)[0])
    b.append(text_fit(NAME2, 500, 762, 560)[0])
    b.append(f'<rect x="78" y="808" width="844" height="96" fill="{DEEP}"/>')
    b.append(text_fit(PHONE, 500, 808 + 48 + 22, 360, fill=CREAM, ref=PHONE_CAP)[0])
    for sx in (-1, 1): b.append(star(500 + sx * 250, 856, 15, GOLD))
    return svg(W, H, "".join(b))

if __name__ == "__main__":
    only = sys.argv[2:] or list(opts)
    for slug in only:
        title, note, fn = opts[slug]
        open(os.path.join(OUT, f"{slug}.svg"), "w").write(fn())
        print("wrote", slug)
