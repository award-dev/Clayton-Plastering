"""Option 06 (The Lockup) with the guy mirrored so he holds the trowel in his left hand.
06b: the full lockup. 06c: a compact version for the website header (no phone line or small text,
since the header already has a call button and that text would be too small to read).
Usage: python lockup_left.py [outdir]
"""
import os, sys
from lib import *

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..", "svg")
os.makedirs(OUT, exist_ok=True)

def full():
    W, H = 1760, 600
    # mirrored, he faces right, toward the name
    b = [guy_left_c(30 + FW * 470 / FH / 2, 70 + 235, 470)]
    b.append(f'<rect x="580" y="80" width="7" height="450" fill="{GREEN}"/>')
    b.append(text_fit(seq("CLAYTON"), 640, 262, 1060, anchor="start")[0])
    b.append(text_fit(seq("PLASTERING", "&", "TUCKPOINTING"), 640, 352, 1060, anchor="start")[0])
    b.append(f'<rect x="640" y="388" width="1060" height="5" fill="{DEEP}"/>')
    b.append(text_fit(seq("PHONE"), 640, 488, 400, fill=GREEN, ref=PHONE_CAP, anchor="start")[0])
    b.append(small("ST. LOUIS, MO  ·  SIXTH GENERATION", 1700, 462, 24, fill=DEEP, anchor="end", track=0.24)[0])
    return svg(W, H, "".join(b))

def header(name_fill=INK, sub_fill=INK, rule=GREEN, keyline=None):
    W, H = 1500, 420
    h = 400
    b = [guy_left_c(10 + FW * h / FH / 2, 10 + h / 2, h, keyline=keyline)]
    gw = FW * h / FH
    x = 10 + gw + 40
    b.append(f'<rect x="{x:.0f}" y="40" width="7" height="340" fill="{rule}"/>')
    x += 50
    b.append(text_fit(seq("CLAYTON"), x, 228, W - x - 10, fill=name_fill, anchor="start")[0])
    b.append(text_fit(seq("PLASTERING", "&", "TUCKPOINTING"), x, 330, W - x - 10, fill=sub_fill, anchor="start")[0])
    return svg(W, H, "".join(b))

if __name__ == "__main__":
    # 06d: 06c for dark backgrounds (deep green, truck doors, shirts): cream lettering and rule, and a
    # cream keyline around the guy (as in the 01C seal) so his dark outline doesn't sink into the background.
    reversed_ = header(name_fill=CREAM, sub_fill=CREAM, rule=SAGE, keyline=(CREAM, 9))
    for slug, s in (("06b-lockup-left-handed", full()), ("06c-lockup-header", header()), ("06d-lockup-reversed", reversed_)):
        open(os.path.join(OUT, f"{slug}.svg"), "w").write(s); print("wrote", slug, len(s))
