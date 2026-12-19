"""Logo composition helpers.

The guy and every letter of the name/phone come from assets.json, traced from the client's original
logo, so they are reproduced exactly. Everything else (frames, colors, layout) is new.
"""
import json, math, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.varLib import instancer

HERE = os.path.dirname(__file__)
A = json.load(open(os.path.join(HERE, "assets.json")))

# ---- palette ----
GREEN = "#006A10"      # their exact logo green (the guy's shirt and cap)
DEEP = "#0E3B1C"       # deep trowel green for frames
CREAM = "#F4EFE3"      # lime plaster
WHITE = "#FFFFFF"
INK = "#111111"
BRICK = "#9C3A27"
BRICK2 = "#86301F"
MORTAR = "#E6DCCB"
SAGE = "#C9D5C7"
GOLD = "#C59A3E"

# ---- the guy ----
FIG = (273, 238, 754, 683)            # visible extent of the illustration in original px
FW, FH = FIG[2] - FIG[0], FIG[3] - FIG[1]

def guy(x, y, h):
    """Place the original illustration with its top-left at (x, y), height h. Returns (svg, w, h)."""
    s = h / FH
    f = A["figure"]
    body = "".join(f'<path transform="{f[k]["transform"]}" d="{f[k]["d"]}" fill="{c}"/>'
                   for k, c in (("white", WHITE), ("green", GREEN), ("black", "#000")))
    return f'<g transform="translate({x:.2f} {y:.2f}) scale({s:.5f}) translate({-FIG[0]} {-FIG[1]})">{body}</g>', FW * s, h

def guy_c(cx, cy, h):
    s = h / FH
    return guy(cx - FW * s / 2, cy - h / 2, h)[0]

def guy_left_c(cx, cy, h, keyline=None):
    """The same illustration mirrored, so he holds the trowel in his LEFT hand (the owner is left-handed).
    Centered on (cx, cy), height h. keyline=(color, px) adds an outline around his silhouette to lift him off a busy background."""
    s = h / FH
    f = A["figure"]
    x = cx + FW * s / 2; y = cy - h / 2
    key = ""
    if keyline:
        col, px = keyline
        key = f'<path transform="{f["white"]["transform"]}" d="{f["white"]["d"]}" fill="{col}" stroke="{col}" stroke-width="{px / s:.2f}" stroke-linejoin="round"/>'
    body = "".join(f'<path transform="{f[k]["transform"]}" d="{f[k]["d"]}" fill="{c}"/>'
                   for k, c in (("white", WHITE), ("green", GREEN), ("black", "#000")))
    return f'<g transform="translate({x:.2f} {y:.2f}) scale({-s:.5f} {s:.5f}) translate({-FIG[0]} {-FIG[1]})">{key}{body}</g>'

# ---- original lettering ----
L1, L2, PH = A["letters"]["line1"], A["letters"]["line2"], A["letters"]["phone"]
WORDS = {
    "CLAYTON": L1[0:7], "PLASTERING": L1[7:17],
    "&": L2[0:1], "TUCKPOINTING": L2[1:13], "PHONE": PH,
}
def _metrics(gl):
    bottoms = sorted(g["bbox"][3] for g in gl); tops = sorted(g["bbox"][1] for g in gl)
    base = bottoms[len(bottoms) // 2]; top = tops[len(tops) // 2]
    return base, base - top
BASE = {k: _metrics(v) for k, v in WORDS.items()}
CAP = BASE["PLASTERING"][1]            # cap height of the name lettering in original px (same size on both lines)
WORD_GAP = L1[7]["bbox"][0] - L1[6]["bbox"][2]   # original space between CLAYTON and PLASTERING

def _glyph(g, fill):
    return f'<path transform="{g["transform"]}" d="{g["d"]}" fill="{fill}"/>'

def seq(*words, gap=None):
    """Join words into one run of glyphs with original letter spacing and the original word gap."""
    gap = WORD_GAP if gap is None else gap
    out, cursor = [], 0.0
    for w in words:
        gl = WORDS[w]; base, _ = BASE[w]; x0 = gl[0]["bbox"][0]
        for g in gl:
            out.append((g, cursor + g["bbox"][0] - x0, base))
        cursor += gl[-1]["bbox"][2] - x0 + gap
    return out

def run_width(r, track=0.0):
    g, off, _ = r[-1]
    return off + (g["bbox"][2] - g["bbox"][0]) + track * (len(r) - 1)

PHONE_CAP = BASE["PHONE"][1]

def text(r, x, baseline, cap, fill=INK, anchor="start", track=0.0, ref=None):
    """Lay a run straight. cap = rendered cap height in px. track = extra space between glyphs (orig px)."""
    s = cap / (ref or CAP)
    w = run_width(r, track) * s
    if anchor == "middle": x -= w / 2
    elif anchor == "end": x -= w
    parts = []
    for i, (g, off, base) in enumerate(r):
        gx = x + (off + track * i) * s
        parts.append(f'<g transform="translate({gx:.2f} {baseline:.2f}) scale({s:.5f}) translate({-g["bbox"][0]} {-base})">{_glyph(g, fill)}</g>')
    return "".join(parts), w

def text_fit(r, cx, baseline, width, fill=INK, track=0.0, ref=None, anchor="middle"):
    """Straight run scaled to an exact width (centered on cx, or starting at cx with anchor='start')."""
    ref = ref or CAP
    cap = width / run_width(r, track) * ref
    return text(r, cx, baseline, cap, fill, anchor, track, ref)[0], cap

def arc(r, cx, cy, radius, cap, fill=INK, where="top", track=0.0, center_deg=0.0):
    """Lay a run on a circle. top: baseline on the circle, reading clockwise over the top.
    bottom: letter tops on the circle, reading left-to-right under the bottom."""
    s = cap / CAP
    L = run_width(r, track)
    parts = []
    for i, (g, off, base) in enumerate(r):
        gw = g["bbox"][2] - g["bbox"][0]
        mid = (off + track * i + gw / 2)          # glyph center along the run (orig px)
        theta = (mid - L / 2) * s / radius        # radians
        if where == "top":
            rot = math.degrees(theta) + center_deg
            place = f'translate({cx:.2f} {cy:.2f}) rotate({rot:.3f}) translate(0 {-radius:.2f}) scale({s:.5f}) translate({-(g["bbox"][0] + gw / 2)} {-base})'
        else:
            rot = -math.degrees(theta) + center_deg
            top = base - CAP
            place = f'translate({cx:.2f} {cy:.2f}) rotate({rot:.3f}) translate(0 {radius:.2f}) scale({s:.5f}) translate({-(g["bbox"][0] + gw / 2)} {-top})'
        parts.append(f'<g transform="{place}">{_glyph(g, fill)}</g>')
    return "".join(parts), math.degrees(L * s / radius)

# ---- supporting type (new, set in the website's fonts) ----
FONTDIR = os.path.join(HERE, "..", "..", "..", "src", "fonts")  # the site's self-hosted fonts
_fonts = {}
def _font(key):
    if key in _fonts: return _fonts[key]
    if key == "sans":
        f = TTFont(os.path.join(FONTDIR, "instrument-sans-latin-wght-normal.sub.woff2"))
        f = instancer.instantiateVariableFont(f, {"wght": 650})
    elif key == "serif-bold":
        f = TTFont(os.path.join(FONTDIR, "libre-caslon-text-latin-700-normal.sub.woff2"))
    elif key == "serif-italic":
        f = TTFont(os.path.join(FONTDIR, "libre-caslon-text-latin-400-italic.sub.woff2"))
    _fonts[key] = f
    return f

def small(s, x, baseline, size, fill=GREEN, anchor="middle", track=0.18, font="sans"):
    """Supporting text as outlined paths (no font needed to open the file). track in em."""
    f = _font(font); gs = f.getGlyphSet(); cmap = f.getBestCmap(); upem = f["head"].unitsPerEm
    sc = size / upem
    names = [cmap.get(ord(ch)) for ch in s]
    adv = [f["hmtx"][n][0] if n else 0 for n in names]
    total = sum(adv) * sc + track * size * (len(s) - 1)
    if anchor == "middle": x -= total / 2
    elif anchor == "end": x -= total
    out, cur = [], x
    for n, a in zip(names, adv):
        if n:
            pen = SVGPathPen(gs)
            gs[n].draw(TransformPen(pen, (sc, 0, 0, -sc, cur, baseline)))
            d = pen.getCommands()
            if d: out.append(f'<path d="{d}" fill="{fill}"/>')
        cur += a * sc + track * size
    return "".join(out), total

# ---- ornaments ----
def star(cx, cy, r, fill, points=5, inner=0.45, rot=-90):
    pts = []
    for i in range(points * 2):
        rr = r if i % 2 == 0 else r * inner
        a = math.radians(rot + i * 180 / points)
        pts.append(f"{cx + rr * math.cos(a):.2f},{cy + rr * math.sin(a):.2f}")
    return f'<polygon points="{" ".join(pts)}" fill="{fill}"/>'

def diamond(cx, cy, r, fill):
    return f'<polygon points="{cx},{cy - r} {cx + r * .7},{cy} {cx},{cy + r} {cx - r * .7},{cy}" fill="{fill}"/>'

def cornice(x, y, w, s=1.0, dark=DEEP, mid="#7F978C", light=CREAM, uid="c"):
    """The dentil-and-bead cornice band from the website, drawn at scale s (36px tall at s=1)."""
    return f'''<g transform="translate({x} {y}) scale({s})">
<defs><linearGradient id="cy{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{light}"/><stop offset="1" stop-color="#9fb1a8"/></linearGradient>
<pattern id="de{uid}" y="15" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#d3dbd4"/><rect x="1" width="9" height="10" fill="{mid}"/></pattern>
<pattern id="be{uid}" y="28" width="14" height="6" patternUnits="userSpaceOnUse"><rect width="14" height="6" fill="{light}"/><circle cx="4" cy="3" r="2.6" fill="{dark}"/><rect x="9" y="2" width="4" height="2" rx="1" fill="{dark}"/></pattern></defs>
<rect width="{w / s:.2f}" height="3" fill="{dark}"/><rect y="3" width="{w / s:.2f}" height="10" fill="url(#cy{uid})"/>
<rect y="13" width="{w / s:.2f}" height="2" fill="{dark}"/><rect y="15" width="{w / s:.2f}" height="10" fill="url(#de{uid})"/>
<rect y="25" width="{w / s:.2f}" height="2" fill="{dark}"/><rect y="27" width="{w / s:.2f}" height="1" fill="{light}"/>
<rect y="28" width="{w / s:.2f}" height="6" fill="url(#be{uid})"/><rect y="34" width="{w / s:.2f}" height="2" fill="{dark}"/></g>'''

def ellipse_points(cx, cy, rx, ry, step):
    """Points spaced ~step apart along an ellipse, with the tangent angle at each."""
    N = 4000; pts = [(cx + rx * math.cos(2 * math.pi * i / N), cy + ry * math.sin(2 * math.pi * i / N)) for i in range(N + 1)]
    seg = [math.dist(pts[i], pts[i + 1]) for i in range(N)]
    per = sum(seg); n = max(8, round(per / step)); d = per / n
    out, acc, k = [], 0.0, 0
    for i in range(N):
        while k < n and acc + seg[i] >= k * d:
            t = (k * d - acc) / seg[i]
            x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t; y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t
            ang = math.degrees(math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]))
            out.append((x, y, ang)); k += 1
        acc += seg[i]
    return out

def svg(w, h, body, bg=None):
    b = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{b}{body}</svg>'
