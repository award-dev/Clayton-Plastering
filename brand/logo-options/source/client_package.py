"""Build the logo package handed to the client: the 01C seal and the 06c header lockup (plus 06d, the
same lockup for dark backgrounds), in vector (SVG, PDF, EPS) and raster (transparent PNG, JPG on white),
with a README and a one-page logo guide (PDF).

Needs: cairosvg, pillow (pip), Node with Playwright (for the guide PDF).
Usage: python client_package.py <outdir>     -> <outdir>/Clayton-Plastering-Logos/ and a .zip next to it
"""
import io, os, shutil, subprocess, sys, zipfile

import cairosvg
from cairosvg.parser import Tree
from cairosvg.surface import EPSSurface
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SVG = os.path.join(HERE, "..", "svg")
FONTS = os.path.abspath(os.path.join(HERE, "..", "..", "..", "src", "fonts"))
NAME = "Clayton-Plastering-Logos"
DEEP = (14, 59, 28)

LOGOS = [
    # folder, file stem, source svg, PNG widths, JPG background (None = skip)
    ("1-Seal (main logo)", "clayton-seal", "01c-seal-brick-plaster-ref.svg", (4000, 2000, 1000, 500), (255, 255, 255)),
    ("2-Lockup (header logo)", "clayton-lockup", "06c-lockup-header.svg", (4500, 3000, 1500, 600), (255, 255, 255)),
    ("3-Lockup for dark backgrounds", "clayton-lockup-light", "06d-lockup-reversed.svg", (4500, 3000, 1500, 600), DEEP),
]

README = """CLAYTON PLASTERING & TUCKPOINTING: LOGO FILES
Prepared by Elward Digital Co. LLC, December 2026

The two logos on the new website, in every format you're likely to need.
Logo-Guide.pdf shows them all on one page, with the colors.

1-Seal (main logo)
  The round seal: the left-handed plasterer in front of plaster and brick.
  Use it for social profile pictures, invoices, stickers, the truck door
  and anywhere there's a square space.

2-Lockup (header logo)
  The plasterer next to CLAYTON / PLASTERING & TUCKPOINTING.
  Use it where the space is wide and short: the website header,
  letterhead, email signatures, yard signs.

3-Lockup for dark backgrounds
  The same lockup with light lettering, for dark green or black:
  dark shirts, a dark truck, the dark sections of a web page.

WHICH FILE TO SEND
  .pdf  Printers and sign shops. Full quality at any size.
  .eps  Older sign, vinyl-cutting and embroidery software that asks for EPS.
        For the seal, send the PDF when you can: EPS can't hold the seal's
        see-through plaster and brick texture, so in the EPS that part is
        stored as a 600 dpi image (fine up to about 3 feet wide).
  .svg  Web designers and the website. Full quality at any size.
  .png  Word, Canva, Facebook, email. Clear (see-through) background.
        The number is the width in pixels: use the biggest for print,
        500-1000 for screens.
  .jpg  Anywhere a plain background is fine. The seal and lockup are on
        white; the light lockup is on dark green.

COLORS
  Logo green    #006A10   RGB 0 106 16
  Deep green    #0E3B1C   RGB 14 59 28
  Plaster cream #F4EFE3   RGB 244 239 227
  Brick red     #9C3A27   RGB 156 58 39
  Lettering     #111111   RGB 17 17 17
  For print, ask the printer to match the colors in the PDF.

PLEASE DON'T
  - Stretch or squash a logo. Resize from a corner so it keeps its shape.
  - Change its colors or add shadows, glows or outlines.
  - Flip the plasterer. He holds the trowel in his left hand, like the owner.
  - Set the seal smaller than 1 inch (about 100 pixels) or the lockup
    narrower than 1.5 inches (about 180 pixels); the lettering gets hard to read.
  - Crowd it. Leave clear space around it, at least the height of the "C"
    in CLAYTON.
"""

GUIDE = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Caslon;src:url(file://{fonts}/libre-caslon-text-latin-700-normal.sub.woff2);font-weight:700}}
@font-face{{font-family:Caslon;src:url(file://{fonts}/libre-caslon-text-latin-400-italic.sub.woff2);font-style:italic}}
@font-face{{font-family:Sans;src:url(file://{fonts}/instrument-sans-latin-wght-normal.sub.woff2);font-weight:100 900}}
@page{{size:Letter;margin:0}}
*{{box-sizing:border-box;margin:0}}
body{{font:10pt/1.45 Sans,sans-serif;color:#111;background:#fff;width:8.5in;height:11in;padding:.55in .6in}}
.k{{font-size:7.5pt;font-weight:650;letter-spacing:.16em;text-transform:uppercase;color:#006A10}}
h1{{font:700 23pt/1.1 Caslon,serif;margin:.06in 0 .04in}}
h1 i{{font-weight:400;color:#006A10}}
.lead{{color:#444;max-width:5.6in}}
.row{{display:grid;grid-template-columns:2.9in 1fr;gap:.3in;align-items:center;margin-top:.15in}}
.panel{{display:flex;align-items:center;justify-content:center;height:1.22in;border:1px solid #ddd5c4}}
.panel img{{max-width:86%;max-height:84%}}
h2{{font:700 12.5pt/1.2 Caslon,serif;margin-bottom:.04in}}
p+p{{margin-top:.05in}}
.files{{color:#444;font-size:8.5pt}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:.3in;margin-top:.2in;padding-top:.16in;border-top:1px solid #ddd5c4}}
.chips{{display:grid;grid-template-columns:repeat(5,1fr);gap:.12in;margin-top:.08in;font-size:8pt;line-height:1.35}}
.chip i{{display:block;height:.38in;border:1px solid rgba(0,0,0,.12);margin-bottom:.05in}}
.chip b{{display:block;font-weight:650}}
.colors{{margin-top:.2in;padding-top:.16in;border-top:1px solid #ddd5c4}}
table{{border-collapse:collapse;width:100%;font-size:8.5pt;margin-top:.06in}}
td{{padding:.035in 0;vertical-align:top;border-bottom:1px solid #eee8db}}
td:first-child{{font-weight:650;width:.55in}}
ul{{padding-left:.16in;font-size:8.5pt;margin-top:.06in}} li+li{{margin-top:.03in}}
.foot{{position:absolute;bottom:.38in;left:.6in;right:.6in;font-size:7.5pt;color:#777;display:flex;justify-content:space-between}}
</style></head><body>
<div class="k">Logo files</div>
<h1>Clayton Plastering <i>&amp;</i> Tuckpointing</h1>
<p class="lead">The two logos on the new website, plus a light version for dark backgrounds. Every file is in the folder next to this guide.</p>

<div class="row"><div class="panel" style="background:#F4EFE3"><img src="{seal}"></div><div>
<div class="k">Main logo</div><h2>The seal</h2>
<p>The left-handed plasterer in front of plaster and brick. Use it for social profile pictures, invoices, stickers, the truck door and any square space.</p>
<p class="files">Folder: 1-Seal (main logo)</p></div></div>

<div class="row"><div class="panel"><img src="{lockup}"></div><div>
<div class="k">Header logo</div><h2>The lockup</h2>
<p>For wide, short spaces: the website header, letterhead, email signatures, yard signs.</p>
<p class="files">Folder: 2-Lockup (header logo)</p></div></div>

<div class="row"><div class="panel" style="background:#0E3B1C;border-color:#0E3B1C"><img src="{light}"></div><div>
<div class="k">Dark backgrounds</div><h2>The lockup, light</h2>
<p>The same lockup with cream lettering, for dark green or black: dark shirts, a dark truck, dark sections of a web page.</p>
<p class="files">Folder: 3-Lockup for dark backgrounds</p></div></div>

<div class="grid"><div>
<h2>Which file to send</h2>
<table>
<tr><td>PDF</td><td>Printers and sign shops. Sharp at any size.</td></tr>
<tr><td>EPS</td><td>Older sign, vinyl and embroidery software that asks for EPS. For the seal, send the PDF when you can (EPS stores its texture as a 600 dpi image).</td></tr>
<tr><td>SVG</td><td>Web designers and the website. Sharp at any size.</td></tr>
<tr><td>PNG</td><td>Word, Canva, Facebook, email. See-through background. The number is the width in pixels.</td></tr>
<tr><td>JPG</td><td>Anywhere a plain background is fine.</td></tr>
</table>
</div><div>
<h2>Keep it looking right</h2>
<ul>
<li>Resize from a corner so it never stretches or squashes.</li>
<li>Keep the colors as they are. No shadows, glows or added outlines.</li>
<li>Never flip the plasterer. He holds the trowel in his left hand, like the owner.</li>
<li>Leave clear space around it, at least the height of the “C” in CLAYTON.</li>
<li>Smallest sizes: the seal 1 inch (about 100 pixels) wide, the lockup 1.5 inches (about 180 pixels) wide.</li>
<li>On a dark background, use the light lockup or the seal.</li>
<li>For print, ask the printer to match the colors in the PDF.</li>
</ul>
</div></div>
<div class="colors"><h2>Colors</h2><div class="chips">
<div class="chip"><i style="background:#006A10"></i><b>Logo green</b>#006A10<br>RGB 0 106 16</div>
<div class="chip"><i style="background:#0E3B1C"></i><b>Deep green</b>#0E3B1C<br>RGB 14 59 28</div>
<div class="chip"><i style="background:#F4EFE3"></i><b>Plaster cream</b>#F4EFE3<br>RGB 244 239 227</div>
<div class="chip"><i style="background:#9C3A27"></i><b>Brick red</b>#9C3A27<br>RGB 156 58 39</div>
<div class="chip"><i style="background:#111111"></i><b>Lettering</b>#111111<br>RGB 17 17 17</div>
</div></div>
<div class="foot"><span>Prepared by Elward Digital Co. LLC</span><span>December 2026</span></div>
</body></html>"""


def eps(svg_bytes, path, ppi=600):
    # PostScript has no transparency, so cairo turns see-through areas (the seal's texture) into an image.
    # Draw that image at 600 ppi instead of cairo's default 300.
    s = EPSSurface(Tree(bytestring=svg_bytes), path, 96)
    s.cairo.set_fallback_resolution(ppi, ppi)
    s.finish()


def png(svg_bytes, width):
    return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svg_bytes, output_width=width))).convert("RGBA")


def main(out):
    root = os.path.join(out, NAME)
    shutil.rmtree(root, ignore_errors=True)
    os.makedirs(root)
    for folder, stem, src, widths, bg in LOGOS:
        d = os.path.join(root, folder)
        os.makedirs(d)
        data = open(os.path.join(SVG, src), "rb").read()
        shutil.copy(os.path.join(SVG, src), os.path.join(d, f"{stem}.svg"))
        cairosvg.svg2pdf(bytestring=data, write_to=os.path.join(d, f"{stem}.pdf"))
        eps(data, os.path.join(d, f"{stem}.eps"))
        for w in widths:
            png(data, w).save(os.path.join(d, f"{stem}-{w}px.png"), optimize=True)
        jw = widths[1]
        im = png(data, jw)
        pad = round(jw * 0.06)
        flat = Image.new("RGB", (im.width + 2 * pad, im.height + 2 * pad), bg)
        flat.paste(im, (pad, pad), im)
        flat.save(os.path.join(d, f"{stem}-{jw}px.jpg"), quality=92)
    open(os.path.join(root, "README.txt"), "w").write(README)

    html = os.path.join(out, "guide.html")
    open(html, "w").write(GUIDE.format(
        fonts=FONTS,
        seal="file://" + os.path.abspath(os.path.join(SVG, LOGOS[0][2])),
        lockup="file://" + os.path.abspath(os.path.join(SVG, LOGOS[1][2])),
        light="file://" + os.path.abspath(os.path.join(SVG, LOGOS[2][2])),
    ))
    js = ("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();"
          "await p.goto('file://'+process.argv[1]);await p.evaluate(()=>document.fonts.ready);"
          "await p.pdf({path:process.argv[2],format:'Letter',printBackground:true});await b.close()})()")
    subprocess.run(["node", "-e", js, os.path.abspath(html), os.path.join(root, "Logo-Guide.pdf")], check=True)
    os.remove(html)

    z = os.path.join(out, f"{NAME}.zip")
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
        for dp, _, fs in sorted(os.walk(root)):
            for f in sorted(fs):
                p = os.path.join(dp, f)
                zf.write(p, os.path.relpath(p, out))
    print("wrote", root, "and", z, os.path.getsize(z) // 1024, "KB")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
