"""Clayton Plastering & Tuckpointing: media kit.

Builds, into <out>/Clayton-Plastering-Media-Kit/:
  Clayton-Plastering-Media-Kit.pdf   the designed kit (11 x 8.5 in, landscape)
  Logos/                             the two site logos in every format (client_package.py)
  Photos/                            the intake photos, renamed by subject, grouped by service
  Social/                            ready-to-post graphics (profile, Facebook cover, posts)
  Brand-Colors.txt, About-Us-Copy.txt
and a .zip next to it.

Photos come only from the client's intake (src/assets/intake) plus the family's own crew photo.
Facts come from src/data (business, family, reviews, servicePages). Nothing is invented.
Needs: pillow, cairosvg (for client_package.py), Node with Playwright.
Usage: python build_kit.py <outdir>
"""
import html, json, os, shutil, subprocess, sys, zipfile

from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
A = os.path.join(ROOT, "src", "assets")
SVG = os.path.join(ROOT, "brand", "logo-options", "svg")
FS = os.path.join(ROOT, "node_modules", "@fontsource", "libre-caslon-text", "files")
FI = os.path.join(ROOT, "node_modules", "@fontsource-variable", "instrument-sans", "files")
NAME = "Clayton-Plastering-Media-Kit"

# ---------------------------------------------------------------- facts (from src/data, Jan 2027)
PHONE, EMAIL, WEB = "(314) 726-6359", "plasteringandtuckpointing@gmail.com", "claytonplasteringandtuckpointing.com"
LEGAL = "Clayton Plastering & Tuckpointing, LLC"
TOWNS = ["Clayton", "Richmond Heights", "Kirkwood", "Webster Groves & Rock Hill", "University City", "Lindell & the Forest Park area", "Ladue",
         "Chesterfield", "Sappington", "Affton", "South City & Tower Grove", "Eureka", "Washington", "Union"]
SERVICES = [
    ("Plaster repair", "Cracks, holes, water damage and sagging ceilings, repaired in plaster and matched to the wall around them.", "plaster/fireplace-surround-finished.jpg"),
    ("Ornamental plaster", "Cornices, medallions, moldings, niches and arches, run and cast by hand to match what's there.", "plaster/cornice-corner-damaged.jpg"),
    ("Historic plaster restoration", "Original plaster in older homes, saved where it's sound and rebuilt the traditional way where it isn't.", "plaster/ceiling-lath-exposed.jpg"),
    ("Tuckpointing", "Worn mortar ground out and repointed on brick homes, chimneys, porches, foundations and storefronts.", "tuckpointing/pointing-chimney-roof.jpg"),
    ("Masonry & brick repair", "Brick repair and brick laying, hearths, stone work and glass block, done to look like part of the original build.", "masonry/stone-arch-entry.jpg"),
    ("Stucco repair", "Traditional stucco repaired and matched to the old, or new stucco from scratch, on homes and storefronts.", "stucco/webster-groves-stucco-turret.jpg"),
    ("EIFS", "Exterior insulation and finish systems repaired and installed on homes and commercial buildings.", "stucco/commercial-facade-lift.jpg"),
    ("Waterproofing & caulking", "Brick, stone and stucco sealed, and the joints and openings where water gets in caulked.", None),
]
TIMELINE = [
    ("The start", 'Maurice J. "Moe" Dalton worked for Adams & Williamson Tuckpointing & Plastering, then started Clayton. His children, Dennis, Maurice "Patrick", Brian and Tina, all worked in the business.'),
    ("1988", "Moe passed away. His son Dennis Dalton took the lead and carried the business through the 1990s and 2000s."),
    ("2004", "The company was formed as Clayton Plastering & Tuckpointing, LLC."),
    ("2012", "Dennis worked alongside his son Adam and his nephew Jesse until he passed away in 2012. Jesse took the lead."),
    ("2024", "Clayton is run by Jesse Dalton Mohan and his son, Michael Maurice Mohan."),
    ("2026", "Michael joined full time after graduating from high school."),
]
REASONS = [
    ("Craftsmanship", "Quality work and the know-how that comes from doing one trade for six generations."),
    ("Relationships", "Long-standing customers, built up over decades in the neighborhoods we work in."),
    ("Old houses", "Historic preservation and work made to fit the house, not one-size-fits-all."),
    ("Family", "Family owned and operated. Not a franchise, not a big commercial outfit."),
]
REVIEWS = [  # word for word (src/data/reviews.ts)
    ("Shelley Welsch", "Facebook review, July 29, 2019",
     "Jesse and Matt did those, but also did additional needed work that their experienced eyes could see, and kept to the original bid."),
    ("Leslie E. Weinberg", "Facebook review, October 28, 2016",
     "They did a superior job on blending the old stucco with the new. Not only were they timely, they were courteous, but they also cleaned up spotless after the job was completed."),
    ("Thomas Gilliland", "Facebook review, January 18, 2020", "They do amazing work. Highly recommend"),
]

# ---------------------------------------------------------------- brand
COLORS = [  # name, hex, role
    ("Clayton Green", "#1f4a34", "Primary. Headlines, buttons, the lockup lettering."),
    ("Deep Green", "#163828", "Dark backgrounds, footers, the back of the card."),
    ("Limewash", "#eef0ea", "Page background. Warm off-white, like fresh lime plaster."),
    ("Plaster White", "#f8f9f5", "Cards and panels on Limewash."),
    ("Mortar Ink", "#2b2620", "Body text. Softer than black."),
    ("Sepia", "#8a6a48", "Heritage: the family story and old photos."),
    ("Sepia Wash", "#e9e2d6", "Background for heritage panels."),
    ("Brass", "#e9c77b", "Small labels on dark green only. Never for body text."),
    ("Sage", "#7f978c", "Quiet accents, rules and icons."),
]

def cmyk(hx):
    r, g, b = (int(hx[i:i + 2], 16) / 255 for i in (1, 3, 5))
    k = 1 - max(r, g, b)
    if k >= 1: return (0, 0, 0, 100)
    return tuple(round(v * 100) for v in ((1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k))

def rgb(hx): return tuple(int(hx[i:i + 2], 16) for i in (1, 3, 5))

# ---------------------------------------------------------------- photos
# Kit photo library: intake photo -> (folder, new name). Names describe the work, never a street or town.
LIBRARY = {
    "Plaster": [
        ("plaster/fireplace-surround-before.jpg", "fireplace-surround-1-base-coat"),
        ("plaster/fireplace-surround-after.jpg", "fireplace-surround-2-finish-coat"),
        ("plaster/fireplace-surround-finished.jpg", "fireplace-surround-3-finished"),
        ("plaster/troweled-fireplace-column.jpg", "hand-troweled-fireplace-column"),
        ("plaster/cornice-corner-damaged.jpg", "ornamental-cornice-before-repair"),
        ("plaster/cornice-and-wall-to-rebuild.jpg", "cornice-and-wall-before-repair"),
        ("plaster/ceiling-lath-exposed.jpg", "historic-ceiling-lath-exposed"),
        ("plaster/ceiling-down-to-lath.jpg", "water-damaged-ceiling-opened"),
        ("plaster/plaster-opened-to-brick.jpg", "plaster-wall-opened-to-brick"),
        ("plaster/plaster-under-window.jpg", "water-damaged-plaster-under-window"),
    ],
    "Stucco and EIFS": [
        ("stucco/spanish-stucco-scaffold.jpg", "spanish-revival-stucco-1-scaffold"),
        ("stucco/spanish-stucco-finished.jpg", "spanish-revival-stucco-2-finished"),
        ("stucco/webster-groves-stucco-turret.jpg", "stucco-home-with-turret"),
        ("stucco/webster-groves-stucco-rear.jpg", "stucco-home-rear-elevation"),
        ("stucco/laurel-arch-during.jpg", "entry-arch-1-during"),
        ("stucco/laurel-arch-finished.jpg", "entry-arch-2-finished"),
        ("stucco/matching-old-texture.jpg", "stucco-matched-to-old-texture"),
        ("stucco/fresh-coat-over-old.jpg", "fresh-stucco-coat-over-old"),
        ("stucco/scored-exterior-wall.jpg", "scored-stucco-wall"),
        ("stucco/modern-stucco-house.jpg", "modern-stucco-home"),
        ("stucco/new-exterior-mid-job.jpg", "new-exterior-mid-job"),
        ("stucco/habitat-foam-board.jpg", "eifs-foam-board-going-up"),
        ("stucco/habitat-base-coat.jpg", "eifs-base-coat"),
        ("stucco/eifs-over-block-wall.jpg", "eifs-over-block-wall"),
        ("stucco/commercial-facade-lift.jpg", "commercial-facade-on-lift"),
        ("stucco/commercial-entry-canopy.jpg", "commercial-entry-canopy"),
        ("stucco/storefront-facade.jpg", "storefront-facade"),
    ],
    "Tuckpointing and Masonry": [
        ("tuckpointing/pointing-chimney-roof.jpg", "tuckpointing-a-chimney"),
        ("tuckpointing/chimney-finished.jpg", "chimney-finished"),
        ("tuckpointing/pointing-brick-porch.jpg", "tuckpointing-a-brick-porch"),
        ("masonry/stone-arch-entry.jpg", "stone-arch-entry"),
        ("masonry/brick-fireplace-hood.jpg", "brick-fireplace-hood"),
        ("masonry/storefront-brick-repair.jpg", "storefront-brick-repair"),
        ("masonry/brick-window-opening.jpg", "brick-window-opening"),
        ("masonry/pavilion-stone-fireplace.jpg", "pavilion-with-stone-fireplace"),
        ("masonry/brick-gate-pillars.jpg", "brick-gate-pillars"),
        ("masonry/brick-pillar-and-wall.jpg", "brick-pillar-and-wall"),
    ],
    "Family History": [
        ("../heritage/old-plastering-crew.jpg", "family-plastering-crew-vintage"),
        ("heritage/adams-williamson-ad-1973.jpg", "adams-and-williamson-ad-1973"),
    ],
}

def prep(src, dst, maxpx):
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    im.thumbnail((maxpx, maxpx), Image.LANCZOS)
    im.save(dst, "JPEG", quality=88, optimize=True, progressive=True)
    return im.size

# ---------------------------------------------------------------- page html
e = html.escape

def ph(rel, cls="", style="", pos="center"):
    return f'<div class="ph {cls}" style="background-image:url(img/{rel.replace("/", "__").replace("..__", "")});background-position:{pos};{style}"></div>'

def folio(n, label, dark=False):
    return f'<div class="folio{" on-dark" if dark else ""}"><span>{e(label)}</span><span>Clayton Plastering &amp; Tuckpointing · Media kit 2027</span><span>{n:02d}</span></div>'

def build_html():
    P = []
    # 1 Cover
    P.append(f'''<section class="page cover">
  <div class="cover-left">
    <img class="cover-seal" src="logo/seal.svg" alt="">
    <div class="kicker brass">Media kit · 2027</div>
    <h1>Six generations<br>of St.&nbsp;Louis plaster.</h1>
    <p class="cover-sub">Brand, story, photography and logos for {e(LEGAL)}. Everything you need to tell people who we are, in one place.</p>
    <div class="cover-foot"><span>{PHONE}</span><span>{WEB}</span></div>
  </div>
  {ph("stucco/spanish-stucco-finished.jpg", "cover-photo", pos="50% 40%")}
  <div class="cover-plate">Plate I · A Spanish Revival home, restuccoed</div>
</section>''')
    # 2 Contents + welcome
    toc = ["At a glance", "Our story", "Why people call us", "What we do", "Before & after", "Photo library: outside", "Photo library: inside & at work",
           "Logo suite", "Using the logo", "Color & type", "Voice & messaging", "In their words", "Contact"]
    P.append(f'''<section class="page contents">
  <div class="c-left">
    <div class="kicker">Inside</div>
    <ol class="toc">{"".join(f"<li><span>{e(t)}</span><span>{i + 3:02d}</span></li>" for i, t in enumerate(toc))}</ol>
  </div>
  <div class="c-right">
    <div class="kicker">How to use this kit</div>
    <h2>One story, told the same way everywhere.</h2>
    <p class="lede">This kit keeps the truck door, the yard sign, the Facebook page and the newspaper ad saying the same thing, in the same voice, with the same look as the website.</p>
    <div class="use-grid">
      <div><h4>Handing it to a printer or sign shop</h4><p>Send the Logos folder and pages 10 to 12. The PDF and EPS logo files scale to any size.</p></div>
      <div><h4>Posting on social media</h4><p>The Social folder has a profile picture, a Facebook cover and three ready posts. The Photos folder is sorted by service.</p></div>
      <div><h4>Talking to a reporter or partner</h4><p>About-Us-Copy.txt has our story in three lengths, ready to paste. Page 13 has the key facts.</p></div>
      <div><h4>Something not covered here</h4><p>Keep it simple: Clayton Green, Limewash, the seal, a real photo of our work. When in doubt, ask Elward Digital.</p></div>
    </div>
    <div class="strip">{ph("plaster/troweled-fireplace-column.jpg", pos="50% 40%")}{ph("plaster/cornice-corner-damaged.jpg")}{ph("stucco/webster-groves-stucco-turret.jpg", pos="50% 30%")}</div>
  </div>
  {folio(2, "Contents")}
</section>''')
    # 3 At a glance
    stats = [("6th", "generation of the family in the trade"), ("2004", "the year Clayton became an LLC"), ("14", "communities we serve around St. Louis"),
             ("1 yr", "guarantee on our workmanship"), ("A+", "BBB rating"), ("4.4★", "on Google")]
    P.append(f'''<section class="page glance">
  <div class="g-head"><div class="kicker">At a glance</div><h2>A family trade since before the LLC.</h2></div>
  <div class="stats">{"".join(f'<div class="stat"><b>{e(n)}</b><span>{e(t)}</span></div>' for n, t in stats)}</div>
  <div class="g-cols">
    <div><h4>Who we are</h4><p>{e(LEGAL)}. Family owned and operated, run today by Jesse Dalton Mohan and his son Michael Maurice Mohan. Fully insured, with workers' compensation and liability insurance.</p></div>
    <div><h4>What we do</h4><p>Plaster repair, ornamental plaster, historic plaster restoration, tuckpointing, masonry and brick repair, stucco, EIFS, waterproofing and caulking. For homeowners and businesses.</p></div>
    <div><h4>How we work</h4><p>Free estimates, no prices online: every job is priced after we see it. Monday to Friday, 9 am to 3 pm. Missouri only. Cash, check, Venmo, Cash App, Zelle and major cards.</p></div>
  </div>
  <div class="g-band">{ph("stucco/spanish-stucco-scaffold.jpg", pos="50% 35%")}{ph("plaster/fireplace-surround-finished.jpg", pos="50% 55%")}{ph("tuckpointing/pointing-chimney-roof.jpg", pos="50% 45%")}{ph("masonry/stone-arch-entry.jpg", pos="50% 40%")}{ph("stucco/storefront-facade.jpg")}</div>
  <p class="fine g-note">Ratings as of November 2026.</p>
  {folio(3, "At a glance")}
</section>''')
    # 4 Our story
    P.append(f'''<section class="page story">
  <div class="s-left">
    <div class="kicker sepia">Our story</div>
    <h2>It started with Moe.</h2>
    <ol class="timeline">{"".join(f'<li><b>{e(w)}</b><p>{e(t)}</p></li>' for w, t in TIMELINE)}</ol>
  </div>
  <figure class="s-right">{ph("../heritage/old-plastering-crew.jpg", "crew", pos="50% 45%")}
    <figcaption><span class="plate">Plate II</span> Our family's plastering crew, white clothes and all.</figcaption></figure>
  {folio(4, "Our story")}
</section>''')
    # 5 Why people call us
    P.append(f'''<section class="page why">
  <figure class="w-ad">{ph("heritage/adams-williamson-ad-1973.jpg", "ad", pos="50% 35%")}
    <figcaption><span class="plate">Plate III</span> Before Clayton: Moe worked for Adams &amp; Williamson Tuckpointing &amp; Plastering. This ad ran in the St. Louis Review on April 20, 1973.</figcaption></figure>
  <div class="w-right">
    <div class="kicker">Why people call us</div>
    <h2>In the family's own words.</h2>
    <div class="reasons">{"".join(f'<div><span class="num">{i + 1:02d}</span><h4>{e(t)}</h4><p>{e(b)}</p></div>' for i, (t, b) in enumerate(REASONS))}</div>
    <figure class="w-photo">{ph("plaster/cornice-and-wall-to-rebuild.jpg", pos="50% 35%")}<figcaption><span class="plate">Plate IV</span> An ornamental cornice, opened up and ready to be rebuilt by hand.</figcaption></figure>
  </div>
  {folio(5, "Why people call us")}
</section>''')
    # 6 Services
    tiles = []
    for i, (n, s, img) in enumerate(SERVICES):
        art = ph(img, "svc-img") if img else '<div class="svc-img svc-blank"><img src="logo/seal.svg" alt=""></div>'
        tiles.append(f'<div class="svc">{art}<div class="svc-t"><span class="num">{i + 1:02d}</span><h4>{e(n)}</h4><p>{e(s)}</p></div></div>')
    P.append(f'''<section class="page services">
  <div class="sv-head"><div class="kicker">What we do</div><h2>Eight trades, one family.</h2><p>For homeowners and businesses across St. Louis, in old houses and new buildings alike.</p></div>
  <div class="svc-grid">{"".join(tiles)}</div>
  {folio(6, "What we do")}
</section>''')
    # 7 Before & after
    P.append(f'''<section class="page ba">
  <div class="ba-head"><div class="kicker">Before &amp; after</div><h2>The best ad we have is the wall itself.</h2>
    <p>Sequences like these are the strongest posts we can make. Always show the before, the work, and the finish, in that order.</p></div>
  <div class="ba-row three">
    <figure>{ph("plaster/fireplace-surround-before.jpg", pos="50% 45%")}<figcaption>Base coat</figcaption></figure>
    <figure>{ph("plaster/fireplace-surround-after.jpg", pos="50% 45%")}<figcaption>Finish coat</figcaption></figure>
    <figure>{ph("plaster/fireplace-surround-finished.jpg", pos="50% 50%")}<figcaption>Finished</figcaption></figure>
  </div>
  <div class="ba-row two">
    <figure>{ph("stucco/laurel-arch-during.jpg")}<figcaption>Entry arch, during</figcaption></figure>
    <figure>{ph("stucco/laurel-arch-finished.jpg")}<figcaption>Entry arch, finished</figcaption></figure>
  </div>
  <div class="plate-note">Plate V · A fireplace surround, start to finish &nbsp;&nbsp; Plate VI · An entry arch, restuccoed</div>
  {folio(7, "Before & after")}
</section>''')
    # 8 Library outside
    P.append(f'''<section class="page lib">
  <div class="lib-head"><div class="kicker">Photo library</div><h2>Outside.</h2><p>Every photo here is in the Photos folder, full size.</p></div>
  <div class="mosaic m1">
    {ph("stucco/webster-groves-stucco-rear.jpg", "a")}
    {ph("stucco/spanish-stucco-scaffold.jpg", "b")}
    {ph("tuckpointing/chimney-finished.jpg", "c")}
    {ph("stucco/storefront-facade.jpg", "d")}
    {ph("stucco/modern-stucco-house.jpg", "e", pos="50% 40%")}
    {ph("stucco/commercial-entry-canopy.jpg", "f")}
    {ph("masonry/stone-arch-entry.jpg", "g", pos="50% 45%")}
  </div>
  {folio(8, "Photo library: outside")}
</section>''')
    # 9 Library inside & at work
    P.append(f'''<section class="page lib">
  <div class="lib-head"><div class="kicker">Photo library</div><h2>Inside, and at work.</h2><p>Photos of the crew working are real and ours. Keep faces and house numbers out of anything new you shoot.</p></div>
  <div class="mosaic m2">
    {ph("plaster/troweled-fireplace-column.jpg", "a")}
    {ph("plaster/ceiling-lath-exposed.jpg", "b", pos="50% 30%")}
    {ph("tuckpointing/pointing-chimney-roof.jpg", "c", pos="50% 60%")}
    {ph("masonry/storefront-brick-repair.jpg", "d", pos="50% 45%")}
    {ph("plaster/plaster-opened-to-brick.jpg", "e")}
    {ph("masonry/brick-fireplace-hood.jpg", "f")}
    {ph("plaster/plaster-under-window.jpg", "g", pos="50% 60%")}
  </div>
  {folio(9, "Photo library: inside & at work")}
</section>''')
    # 10 Logo suite
    P.append(f'''<section class="page logos">
  <div class="lg-head"><div class="kicker">Logo suite</div><h2>Two marks. The same plasterer.</h2>
    <p>Both logos carry the left-handed plasterer from the family's original sign. Use the seal where space is square, the lockup where it's wide.</p></div>
  <div class="lg-grid">
    <div class="lg-card light"><img src="logo/seal.svg" class="lg-seal" alt=""><div class="lg-cap"><b>The seal</b> · primary logo<br>Profile pictures, truck doors, stickers, invoices, embroidery.</div></div>
    <div class="lg-stack">
      <div class="lg-card light wide"><img src="logo/lockup.svg" class="lg-lockup" alt=""><div class="lg-cap"><b>The lockup</b> · for light backgrounds<br>Website header, letterhead, email signature, yard signs.</div></div>
      <div class="lg-card dark wide"><img src="logo/lockup-light.svg" class="lg-lockup" alt=""><div class="lg-cap"><b>The lockup, reversed</b> · for Clayton Green and dark photos<br>Dark shirts, a dark truck, the website footer.</div></div>
    </div>
  </div>
  {folio(10, "Logo suite")}
</section>''')
    # 11 Logo usage
    donts = [("Don't stretch or squash it", "transform:scaleX(1.45)"), ("Don't recolor it", "filter:hue-rotate(150deg) saturate(2)"),
             ("Don't rotate it", "transform:rotate(-14deg)"), ("Don't add effects", "filter:drop-shadow(6px 8px 3px rgba(0,0,0,.55)) blur(.4px)"),
             ("Don't put it on a busy photo", "BUSY"), ("Don't crop or redraw it", "CROP")]
    dtiles = []
    for t, st in donts:
        if st == "BUSY":
            inner = f'<div class="busy">{ph("stucco/new-exterior-mid-job.jpg", "busy-bg")}<img src="logo/lockup.svg" alt=""></div>'
        elif st == "CROP":
            inner = '<div class="crop"><img src="logo/seal.svg" alt=""></div>'
        else:
            inner = f'<img src="logo/seal.svg" style="{st}" alt="">'
        dtiles.append(f'<div class="dont"><div class="dont-art">{inner}<span class="x">×</span></div><p>{e(t)}</p></div>')
    P.append(f'''<section class="page usage">
  <div class="u-left">
    <div class="kicker">Using the logo</div>
    <h2>Give it room.</h2>
    <div class="clear">
      <div class="clear-box"><img src="logo/seal.svg" alt=""><span class="cl t">x</span><span class="cl r">x</span><span class="cl b">x</span><span class="cl l">x</span></div>
      <p><b>Clear space.</b> Keep empty space around the logo at least as wide as <i>x</i>, a quarter of the seal's width. Nothing else inside it: no text, no edges, no other logos.</p>
    </div>
    <div class="mins">
      <div><img src="logo/seal.svg" style="width:.75in" alt=""><p><b>Seal, smallest:</b> 0.75 in / 80 px wide</p></div>
      <div><img src="logo/lockup.svg" style="width:1.6in" alt=""><p><b>Lockup, smallest:</b> 1.6 in / 170 px wide</p></div>
    </div>
  </div>
  <div class="u-right"><div class="donts">{"".join(dtiles)}</div></div>
  {folio(11, "Using the logo")}
</section>''')
    # 12 Color & type
    sw = []
    for n, hx, role in COLORS:
        r, g, b = rgb(hx); c, m, y, k = cmyk(hx)
        light = sum((r, g, b)) > 500
        sw.append(f'<div class="sw"><div class="chip" style="background:{hx};{"box-shadow:inset 0 0 0 1px #c9ccc2" if light else ""}"></div><b>{e(n)}</b><code>{hx.upper()}</code><code>RGB {r} {g} {b}</code><code>CMYK {c} {m} {y} {k}</code><p>{e(role)}</p></div>')
    P.append(f'''<section class="page color">
  <div class="cl-left">
    <div class="kicker">Color</div><h2>Lime, green and old brass.</h2>
    <div class="swatches">{"".join(sw)}</div>
    <p class="fine">CMYK values are a starting point for print. Ask the printer for a proof and match it to the HEX color on screen.</p>
  </div>
  <div class="cl-right">
    <div class="kicker">Type</div>
    <div class="type-a"><span class="spec">Headlines · Libre Caslon Text</span><div class="big-c">Aa</div><p class="cas">Caslon is the type of the old builders' pattern books: sturdy, classic, a little formal. Use it for headlines and short quotes.</p></div>
    <div class="type-b"><span class="spec">Everything else · Instrument Sans</span><div class="big-i">Aa</div><p>Clean and easy to read on a phone. Use it for body text, labels, prices and phone numbers.</p></div>
    <p class="fine">Both are free Google Fonts. No Caslon? Use Georgia. No Instrument Sans? Use Helvetica or Arial.</p>
  </div>
  {folio(12, "Color & type")}
</section>''')
    # 13 Voice
    P.append(f'''<section class="page voice">
  <div class="v-left">
    <div class="kicker">Voice &amp; messaging</div>
    <h2>Talk like the crew on the job: plain, specific, proud of the work.</h2>
    <div class="tagline"><span class="spec">Our line</span><p>6th generation plasterers serving St.&nbsp;Louis.</p></div>
    <h4>Say it like this</h4>
    <ul class="ticks">
      <li>Name the trade and the place: <i>"plaster repair in Kirkwood"</i>, not <i>"home solutions"</i>.</li>
      <li>Show the wall: a real before and after beats any adjective.</li>
      <li>Talk about the family by name: Moe, Dennis, Jesse, Michael.</li>
      <li>Say what happens next: <i>"Text us a photo. The estimate is free."</i></li>
    </ul>
    <h4>Never say</h4>
    <ul class="crosses">
      <li>Drywall, sheetrock or wallboard. We don't offer it.</li>
      <li>"BBB Accredited" or "licensed". Say "A+ BBB rating" and "fully insured".</li>
      <li>A start year, prices or "emergency service".</li>
      <li>Anything we can't point to a real job or a real review for.</li>
    </ul>
  </div>
  <div class="v-right">
    <div class="kicker">About us, ready to paste</div>
    <div class="bp"><span class="spec">25 words</span><p>Clayton Plastering &amp; Tuckpointing is a family-owned St. Louis plastering, tuckpointing, masonry and stucco company, now in its sixth generation. Free estimates.</p></div>
    <div class="bp"><span class="spec">60 words</span><p>Clayton Plastering &amp; Tuckpointing, LLC is a family business of sixth-generation plasterers serving St. Louis. Jesse Dalton Mohan and his son Michael repair plaster walls and ceilings, restore ornamental and historic plaster, tuckpoint brick, and repair stucco and EIFS for homeowners and businesses. The company is fully insured, guarantees its workmanship for one year, and gives free estimates.</p></div>
    <div class="bp"><span class="spec">The story</span><p>Maurice "Moe" Dalton learned the trade at Adams &amp; Williamson Tuckpointing &amp; Plastering before starting Clayton. His son Dennis led the business through the 1990s and 2000s, and his nephew Jesse took over in 2012. Today Jesse runs Clayton with his son Michael, the sixth generation of the family to plaster in St. Louis.</p></div>
  </div>
  {folio(13, "Voice & messaging")}
</section>''')
    # 14 Reviews + area
    P.append(f'''<section class="page reviews">
  <div class="r-left">
    <div class="kicker">In their words</div>
    {"".join(f'<blockquote><p>&ldquo;{e(q)}&rdquo;</p><cite><b>{e(n)}</b> · {e(s)}</cite></blockquote>' for n, s, q in REVIEWS)}
    <p class="fine">Quoted word for word. Shorten a review only by cutting whole sentences, never by changing words.</p>
  </div>
  <div class="r-right">
    <div class="kicker brass">Where we work</div>
    <h3>Fourteen communities, one state.</h3>
    <ul class="towns">{"".join(f"<li>{e(t)}</li>" for t in TOWNS)}</ul>
    <p>And around St. Louis. Missouri only.</p>
  </div>
  {folio(14, "In their words", dark=False)}
</section>''')
    # 15 Back cover
    P.append(f'''<section class="page back">
  {ph("tuckpointing/chimney-finished.jpg", "back-photo", pos="50% 45%")}
  <div class="back-panel">
    <img src="logo/lockup-light.svg" class="back-lockup" alt="">
    <div class="back-lines">
      <div><span class="kicker brass">Call or text</span><b>{PHONE}</b></div>
      <div><span class="kicker brass">Email</span><b class="sm">{EMAIL}</b></div>
      <div><span class="kicker brass">Online</span><b class="sm">{WEB}</b></div>
      <div><span class="kicker brass">Hours</span><b class="sm">Monday to Friday, 9 am to 3 pm</b></div>
    </div>
    <p class="back-fine">Free estimates · Fully insured · Workmanship guaranteed for one year<br>Media kit prepared by Elward Digital Co. LLC, January 2027</p>
  </div>
</section>''')
    return "\n".join(P)

CSS = r"""
@font-face{font-family:Caslon;src:url(fonts/c400.woff2);font-weight:400}
@font-face{font-family:Caslon;src:url(fonts/c400i.woff2);font-weight:400;font-style:italic}
@font-face{font-family:Caslon;src:url(fonts/c700.woff2);font-weight:700}
@font-face{font-family:Inst;src:url(fonts/inst.woff2);font-weight:400 700}
@page{size:11in 8.5in;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
:root{--g:#1f4a34;--gd:#163828;--lime:#eef0ea;--pl:#f8f9f5;--ink:#2b2620;--mut:#57524a;--sep:#8a6a48;--sepw:#e9e2d6;--brass:#e9c77b;--sage:#7f978c;--rule:#b9c4bb}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Inst,Helvetica,sans-serif;color:var(--ink);font-size:10.5pt;line-height:1.5}
.page{width:11in;height:8.5in;position:relative;overflow:hidden;background:var(--lime);page-break-after:always;padding:.6in .65in .75in}
h1,h2,h3,h4{font-family:Caslon,Georgia,serif;font-weight:700;color:var(--g);letter-spacing:-.01em}
h2{font-size:30pt;line-height:1.08;margin:.08in 0 .16in}
h3{font-size:20pt;line-height:1.15;margin:.06in 0 .14in}
h4{font-size:12.5pt;margin-bottom:.05in}
.kicker{font-size:8pt;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:var(--sage)}
.kicker.brass{color:var(--brass)} .kicker.sepia{color:var(--sep)}
.spec{font-size:7.5pt;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:var(--sage);display:block;margin-bottom:.05in}
.lede{font-size:13pt;line-height:1.5;color:var(--mut);max-width:5.2in}
.fine{font-size:8pt;color:var(--mut);margin-top:.12in}
.num{font-family:Caslon,serif;font-style:italic;color:var(--sep);font-size:11pt}
.plate{font-family:Caslon,serif;font-style:italic;color:var(--sep);margin-right:.06in}
.ph{background-size:cover;background-repeat:no-repeat}
figure{margin:0} figcaption{font-size:8.5pt;color:var(--mut);margin-top:.08in;line-height:1.4}
.folio{position:absolute;left:.65in;right:.65in;bottom:.32in;display:flex;justify-content:space-between;font-size:7.5pt;letter-spacing:.12em;text-transform:uppercase;color:var(--sage);border-top:.5pt solid var(--rule);padding-top:.08in}
.folio.on-dark{color:#9fb3a7;border-color:#2f5a44}
/* cover */
.cover{background:var(--gd);padding:0;display:flex}
.cover-left{width:5.6in;padding:.7in .65in;display:flex;flex-direction:column;position:relative}
.cover-seal{width:1.9in;margin-bottom:.45in;filter:drop-shadow(0 0 0 transparent)}
.cover h1{font-size:40pt;line-height:1.04;color:#f3f1ea;margin:.14in 0 .22in;font-weight:400}
.cover-sub{color:#c9d4cb;font-size:11.5pt;max-width:4.1in}
.cover-foot{margin-top:auto;display:flex;gap:.35in;color:var(--brass);font-size:10pt;letter-spacing:.06em;border-top:.5pt solid #2f5a44;padding-top:.14in}
.cover-photo{flex:1;height:100%;border-left:.12in solid var(--brass)}
.cover-plate{position:absolute;right:.25in;bottom:.22in;background:rgba(22,56,40,.85);color:#e7e2d4;font-family:Caslon,serif;font-style:italic;font-size:9pt;padding:.06in .14in}
/* contents */
.contents{display:grid;grid-template-columns:3.3in 1fr;gap:.6in}
.toc{list-style:none;margin-top:.2in;border-top:.5pt solid var(--rule)}
.toc li{display:flex;justify-content:space-between;padding:.085in 0;border-bottom:.5pt solid var(--rule);font-family:Caslon,serif;font-size:12.5pt;color:var(--g)}
.toc li span:last-child{font-family:Inst;font-size:9pt;color:var(--sage);letter-spacing:.1em}
.use-grid{display:grid;grid-template-columns:1fr 1fr;gap:.18in .3in;margin-top:.26in}
.use-grid>div{background:var(--pl);padding:.18in .2in;border-top:2pt solid var(--g)}
.use-grid p{font-size:9.5pt;color:var(--mut)}
.strip{display:grid;grid-template-columns:repeat(3,1fr);gap:.12in;height:1.02in;margin-top:.2in}
/* glance */
.stats{display:grid;grid-template-columns:repeat(6,1fr);border-top:1pt solid var(--g);border-bottom:.5pt solid var(--rule);margin:.15in 0 .35in}
.stat{padding:.22in .12in .2in 0;border-right:.5pt solid var(--rule)} .stat:last-child{border-right:0}
.stat b{display:block;font-family:Caslon,serif;font-size:34pt;line-height:1;color:var(--g);margin-bottom:.1in}
.stat span{font-size:8.5pt;color:var(--mut);display:block;max-width:1.2in;line-height:1.35}
.g-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:.4in}
.g-cols p{font-size:10pt;color:var(--mut)}
.g-band{display:grid;grid-template-columns:repeat(5,1fr);gap:.1in;height:2.35in;margin-top:.32in}
.g-note{margin-top:.08in}
/* story */
.story{display:grid;grid-template-columns:4.6in 1fr;gap:.45in;background:var(--sepw)}
.story h2{color:var(--sep)}
.timeline{list-style:none;border-left:1pt solid var(--sep);margin-left:.05in}
.timeline li{position:relative;padding:0 0 .13in .25in}
.timeline li:before{content:"";position:absolute;left:-.045in;top:.06in;width:.08in;height:.08in;border-radius:50%;background:var(--sep)}
.timeline b{font-family:Caslon,serif;font-size:12pt;color:var(--ink)} .timeline p{font-size:9.5pt;color:var(--mut)}
.s-right{display:flex;flex-direction:column;padding-top:.3in}
.crew{height:4.3in;filter:sepia(.15);box-shadow:0 .04in .16in rgba(43,38,32,.25);border:.1in solid #fbf8f2}
/* why */
.why{display:grid;grid-template-columns:4.1in 1fr;gap:.55in}
.w-ad{display:flex;flex-direction:column}
.ad{height:5.2in;border:.1in solid #fff;box-shadow:0 .04in .16in rgba(43,38,32,.2);transform:rotate(-1.2deg);margin-top:.1in}
.reasons{display:grid;grid-template-columns:1fr 1fr;gap:.32in .4in;margin-top:.3in}
.w-photo{margin-top:.3in}.w-photo .ph{height:1.75in}
.reasons h4{margin-top:.04in} .reasons p{color:var(--mut);font-size:10pt}
/* services */
.sv-head{display:flex;align-items:flex-end;gap:.4in;margin-bottom:.2in}
.sv-head h2{margin:0;white-space:nowrap} .sv-head p{font-size:9.5pt;color:var(--mut);max-width:3.6in}
.sv-head .kicker{position:absolute;top:.45in}
.svc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:.18in}
.svc{background:var(--pl);height:2.85in;display:flex;flex-direction:column}
.svc-img{height:1.35in} .svc-blank{background:var(--g);display:flex;align-items:center;justify-content:center} .svc-blank img{width:.9in;opacity:.95}
.svc-t{padding:.1in .13in} .svc-t h4{font-size:11.5pt;margin:.02in 0 .04in} .svc-t p{font-size:8.3pt;line-height:1.4;color:var(--mut)}
/* before after */
.ba-head{display:grid;grid-template-columns:1fr 3.6in;column-gap:.4in;align-items:end;margin-bottom:.18in}
.ba-head .kicker{grid-column:1/3} .ba-head h2{margin:0} .ba-head p{font-size:9.5pt;color:var(--mut)}
.ba-row{display:grid;gap:.14in;margin-bottom:.14in}
.ba-row.three{grid-template-columns:repeat(3,1fr)} .ba-row.three .ph{height:2.45in}
.ba-row.two{grid-template-columns:1fr 1fr} .ba-row.two .ph{height:1.75in}
.ba figcaption{font-family:Caslon,serif;font-style:italic;color:var(--sep);margin-top:.04in}
.plate-note{font-family:Caslon,serif;font-style:italic;font-size:9pt;color:var(--mut)}
/* library */
.lib-head{display:flex;align-items:baseline;gap:.3in;margin-bottom:.16in}
.lib-head h2{margin:0} .lib-head p{font-size:9.5pt;color:var(--mut)} .lib-head .kicker{position:absolute;top:.42in}
.mosaic{display:grid;gap:.12in;height:6.05in;grid-template-columns:repeat(6,1fr);grid-template-rows:1fr 1fr}
.m1 .a{grid-column:1/3;grid-row:1/3}.m1 .b{grid-column:3/4}.m1 .c{grid-column:4/5}.m1 .d{grid-column:5/7}.m1 .e{grid-column:3/4;grid-row:2}.m1 .f{grid-column:4/6;grid-row:2}.m1 .g{grid-column:6/7;grid-row:2}
.m2 .a{grid-column:1/2;grid-row:1/3}.m2 .b{grid-column:2/4}.m2 .c{grid-column:4/5}.m2 .d{grid-column:5/6}.m2 .e{grid-column:6/7}.m2 .f{grid-column:2/3;grid-row:2}.m2 .g{grid-column:3/7;grid-row:2}
/* logos */
.lg-head p{font-size:10pt;color:var(--mut);max-width:6.6in}
.lg-grid{display:grid;grid-template-columns:3.6in 1fr;gap:.2in;margin-top:.2in;height:4.9in}
.lg-card{display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;padding:.25in}
.lg-card.light{background:#fff;border:.5pt solid var(--rule)} .lg-card.dark{background:var(--g)}
.lg-seal{width:2.6in} .lg-lockup{width:3.5in}
.lg-stack{display:grid;grid-template-rows:1fr 1fr;gap:.2in}
.lg-cap{position:absolute;left:.18in;bottom:.14in;font-size:8pt;color:var(--mut);line-height:1.35}
.lg-card.dark .lg-cap{color:#c9d4cb}
.lg-cap b{color:var(--g)} .lg-card.dark .lg-cap b{color:var(--brass)}
/* usage */
.usage{display:grid;grid-template-columns:4.3in 1fr;gap:.5in}
.clear{display:flex;gap:.3in;align-items:center;margin:.15in 0 .3in}
.clear-box{position:relative;padding:.38in;border:1pt dashed var(--sep);flex:none} .clear-box img{width:1.5in;display:block}
.cl{position:absolute;font-family:Caslon,serif;font-style:italic;color:var(--sep);font-size:10pt}
.cl.t{top:.08in;left:50%}.cl.b{bottom:.06in;left:50%}.cl.l{left:.12in;top:45%}.cl.r{right:.12in;top:45%}
.clear p,.mins p{font-size:9pt;color:var(--mut)}
.mins{display:flex;gap:.45in;align-items:flex-end;border-top:.5pt solid var(--rule);padding-top:.2in}
.mins img{display:block;margin-bottom:.08in}
.donts{display:grid;grid-template-columns:1fr 1fr;gap:.2in .2in;margin-top:.15in}
.dont-art{height:1.55in;background:#fff;border:.5pt solid var(--rule);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.dont-art>img{width:1.05in}
.dont p{font-size:8.5pt;margin-top:.05in;color:var(--ink)}
.x{position:absolute;top:.02in;right:.1in;color:#b3261e;font-size:22pt;line-height:1;font-weight:700}
.busy{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.busy-bg{position:absolute;inset:0}.busy img{position:relative;width:2.1in}
.crop{width:1.05in;height:.6in;overflow:hidden}.crop img{width:1.05in;margin-top:-.22in}
/* color */
.color{display:grid;grid-template-columns:5.4in 1fr;gap:.5in}
.swatches{display:grid;grid-template-columns:repeat(3,1fr);gap:.16in .16in;margin-top:.1in}
.chip{height:.62in;margin-bottom:.06in}
.sw b{font-family:Caslon,serif;font-size:10pt;color:var(--g);display:block}
.sw code{display:block;font-family:Inst;font-size:7pt;color:var(--mut);letter-spacing:.03em;line-height:1.35}
.sw p{font-size:7pt;color:var(--mut);line-height:1.3;margin-top:.03in}
.type-a,.type-b{background:var(--pl);padding:.18in .22in;margin:.12in 0 .16in}
.big-c{font-family:Caslon,serif;font-size:64pt;line-height:1;color:var(--g)}
.big-i{font-family:Inst;font-size:60pt;line-height:1;color:var(--g);font-weight:600}
.type-a p,.type-b p{font-size:9pt;color:var(--mut)} .cas{font-family:Caslon,serif;font-size:10.5pt!important}
/* voice */
.voice{display:grid;grid-template-columns:1fr 4.2in;gap:.55in}
.voice h2{font-size:23pt}
.tagline{border-left:3pt solid var(--brass);padding:.06in .18in;margin:.08in 0 .2in;background:var(--pl)}
.tagline p{font-family:Caslon,serif;font-size:17pt;color:var(--g);font-style:italic}
.ticks,.crosses{list-style:none;margin:.04in 0 .16in}
.ticks li,.crosses li{font-size:9.3pt;color:var(--ink);padding-left:.22in;position:relative;margin-bottom:.045in}
.ticks li:before{content:"✓";position:absolute;left:0;color:var(--g);font-weight:700}
.crosses li:before{content:"×";position:absolute;left:0;color:#b3261e;font-weight:700;font-size:12pt;line-height:1}
.v-right{background:var(--pl);padding:.25in;margin-top:-.1in;height:6.75in}
.bp{margin-top:.18in;border-top:.5pt solid var(--rule);padding-top:.1in} .bp p{font-size:9.3pt;color:var(--ink)}
/* reviews */
.reviews{display:grid;grid-template-columns:1fr 3.5in;gap:.5in;padding-right:0;padding-top:0;padding-bottom:0}
.r-left{padding-top:.6in}
blockquote{margin:.16in 0 .22in;border-left:2pt solid var(--brass);padding-left:.22in}
blockquote p{font-family:Caslon,serif;font-size:15pt;line-height:1.35;color:var(--g)}
blockquote cite{display:block;font-style:normal;font-size:8.5pt;color:var(--mut);margin-top:.08in}
.r-right{background:var(--g);color:#dfe6df;padding:.6in .5in .6in .45in}
.r-right h3{color:#f3f1ea}
.towns{list-style:none;columns:2;column-gap:.25in;margin:.1in 0 .16in}
.towns li{font-size:9.5pt;padding:.045in 0;border-bottom:.5pt solid #2f5a44;break-inside:avoid}
.r-right p{font-size:9pt;color:#c9d4cb}
.reviews .folio{right:4.15in}
/* back */
.back{padding:0;display:flex;background:var(--gd)}
.back-photo{width:5.2in;height:100%;border-right:.12in solid var(--brass)}
.back-panel{flex:1;padding:.85in .7in .6in;display:flex;flex-direction:column}
.back-lockup{width:4in;margin-bottom:.55in}
.back-lines>div{border-top:.5pt solid #2f5a44;padding:.13in 0}
.back-lines b{display:block;font-family:Caslon,serif;font-weight:400;color:#f3f1ea;font-size:24pt;margin-top:.03in}
.back-lines b.sm{font-size:14pt;font-family:Inst}
.back-fine{margin-top:auto;font-size:8pt;color:#9fb3a7;line-height:1.6}
"""

SOCIAL = [  # name, width, height, html body
    ("clayton-profile-picture-1080.png", 1080, 1080,
     '<div style="width:1080px;height:1080px;background:#eef0ea;display:flex;align-items:center;justify-content:center"><img src="logo/seal.svg" style="width:880px"></div>'),
    ("clayton-facebook-cover-1640x624.png", 1640, 624, """<div style="width:1640px;height:624px;position:relative;background:#163828;display:flex">
  <div style="width:820px;padding:0 0 0 250px;display:flex;flex-direction:column;justify-content:center">
   <div class="kicker brass" style="font-size:15px">Family owned · St. Louis</div>
   <div style="font-family:Caslon;color:#f3f1ea;font-size:58px;line-height:1.05;margin:14px 0 18px">Six generations<br>of St. Louis plaster.</div>
   <div style="color:#e9c77b;font-size:24px;letter-spacing:.04em">Free estimates · (314) 726-6359</div></div>
  <div class="ph" style="flex:1;background-image:url(img/stucco__spanish-stucco-finished.jpg);background-position:50% 38%;border-left:14px solid #e9c77b"></div></div>"""),
    ("clayton-post-fireplace-before-after-1080.png", 1080, 1080, """<div style="width:1080px;height:1080px;background:#eef0ea;padding:60px;display:flex;flex-direction:column">
  <div class="kicker" style="font-size:16px">Plaster repair · Before &amp; after</div>
  <div style="font-family:Caslon;font-weight:700;color:#1f4a34;font-size:54px;line-height:1.05;margin:10px 0 30px">From base coat to finished.</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1">
   <div style="display:flex;flex-direction:column"><div class="ph" style="flex:1;background-image:url(img/plaster__fireplace-surround-before.jpg);background-position:50% 45%"></div><div style="font-family:Caslon;font-style:italic;color:#8a6a48;font-size:24px;margin-top:8px">Base coat</div></div>
   <div style="display:flex;flex-direction:column"><div class="ph" style="flex:1;background-image:url(img/plaster__fireplace-surround-finished.jpg)"></div><div style="font-family:Caslon;font-style:italic;color:#8a6a48;font-size:24px;margin-top:8px">Finished</div></div></div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:22px"><img src="logo/lockup.svg" style="width:330px"><span style="color:#1f4a34;font-size:24px;font-weight:600">(314) 726-6359</span></div></div>"""),
    ("clayton-post-family-history-1080.png", 1080, 1080, """<div style="width:1080px;height:1080px;background:#e9e2d6;padding:60px;display:flex;flex-direction:column">
  <div class="kicker sepia" style="font-size:16px">Our family story</div>
  <div style="font-family:Caslon;font-weight:700;color:#8a6a48;font-size:56px;line-height:1.05;margin:10px 0 28px">Six generations of<br>St. Louis plasterers.</div>
  <div class="ph" style="flex:1;background-image:url(img/heritage__old-plastering-crew.jpg);border:14px solid #fbf8f2;box-shadow:0 6px 24px rgba(43,38,32,.25)"></div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:26px"><span style="font-family:Caslon;font-style:italic;color:#2b2620;font-size:26px">Our family's crew, white clothes and all.</span><img src="logo/seal.svg" style="width:120px"></div></div>"""),
    ("clayton-post-free-estimate-1080.png", 1080, 1080, """<div style="width:1080px;height:1080px;position:relative">
  <div class="ph" style="position:absolute;inset:0;background-image:url(img/stucco__webster-groves-stucco-turret.jpg);background-position:50% 30%"></div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:470px;background:#163828;padding:54px 60px">
   <div class="kicker brass" style="font-size:16px">Stucco · Plaster · Tuckpointing</div>
   <div style="font-family:Caslon;color:#f3f1ea;font-size:60px;line-height:1.05;margin:12px 0 22px">Text us a photo.<br>The estimate is free.</div>
   <div style="display:flex;justify-content:space-between;align-items:center"><span style="color:#e9c77b;font-size:34px;letter-spacing:.03em">(314) 726-6359</span><img src="logo/lockup-light.svg" style="width:300px"></div></div></div>"""),
]

ABOUT_TXT = f"""CLAYTON PLASTERING & TUCKPOINTING: ABOUT US, READY TO PASTE
Media kit, January 2027. Prepared by Elward Digital Co. LLC.

ONE LINE
6th generation plasterers serving St. Louis.

25 WORDS
Clayton Plastering & Tuckpointing is a family-owned St. Louis plastering, tuckpointing, masonry and stucco company, now in its sixth generation. Free estimates.

60 WORDS
Clayton Plastering & Tuckpointing, LLC is a family business of sixth-generation plasterers serving St. Louis. Jesse Dalton Mohan and his son Michael repair plaster walls and ceilings, restore ornamental and historic plaster, tuckpoint brick, and repair stucco and EIFS for homeowners and businesses. The company is fully insured, guarantees its workmanship for one year, and gives free estimates.

THE STORY
Maurice "Moe" Dalton learned the trade at Adams & Williamson Tuckpointing & Plastering before starting Clayton. His son Dennis led the business through the 1990s and 2000s, and his nephew Jesse took over in 2012. Today Jesse runs Clayton with his son Michael, the sixth generation of the family to plaster in St. Louis.

KEY FACTS
Legal name:    {LEGAL}
Phone / text:  {PHONE}
Email:         {EMAIL}
Website:       https://www.{WEB}
Hours:         Monday to Friday, 9 am to 3 pm (no emergency or after-hours calls)
Services:      Plaster repair, ornamental plaster, historic plaster restoration, tuckpointing, masonry & brick repair, stucco repair, EIFS, waterproofing & caulking
Service area:  {", ".join(TOWNS)}, and around St. Louis. Missouri only.
Insurance:     Fully insured, with workers' compensation and liability insurance
Guarantee:     Workmanship guaranteed for one year
Estimates:     Free. No prices online; every job is priced after we see it.
Payment:       Cash, check, Venmo, Cash App, Zelle, Visa, Mastercard, American Express, Discover

NEVER SAY
Drywall, sheetrock or wallboard (not offered). "BBB Accredited" (it's an A+ rating only). "Licensed". A founding year. Prices. Emergency service.
"""

def main(out):
    kit = os.path.join(out, NAME)
    if os.path.exists(kit): shutil.rmtree(kit)
    os.makedirs(kit)
    work = os.path.join(out, "_build"); shutil.rmtree(work, ignore_errors=True)
    for d in ("img", "logo", "fonts"): os.makedirs(os.path.join(work, d))
    # fonts
    for src, dst in [(f"{FS}/libre-caslon-text-latin-400-normal.woff2", "c400"), (f"{FS}/libre-caslon-text-latin-400-italic.woff2", "c400i"),
                     (f"{FS}/libre-caslon-text-latin-700-normal.woff2", "c700"), (f"{FI}/instrument-sans-latin-wght-normal.woff2", "inst")]:
        shutil.copy(src, f"{work}/fonts/{dst}.woff2")
    for src, dst in [("01c-seal-brick-plaster-ref.svg", "seal"), ("06c-lockup-header.svg", "lockup"), ("06d-lockup-reversed.svg", "lockup-light")]:
        shutil.copy(os.path.join(SVG, src), f"{work}/logo/{dst}.svg")
    # photos: layout copies (<= 2000 px) and the library
    photos = os.path.join(kit, "Photos"); manifest = []
    for group, items in LIBRARY.items():
        gdir = os.path.join(photos, group); os.makedirs(gdir)
        for rel, nm in items:
            src = os.path.join(A, "intake", rel) if not rel.startswith("..") else os.path.join(A, rel[3:])
            prep(src, os.path.join(work, "img", rel.replace("/", "__").replace("..__", "")), 2000)
            w, h = prep(src, os.path.join(gdir, nm + ".jpg"), 4000)
            manifest.append(f"{group}/{nm}.jpg  ({w}x{h})")
    # page + social html
    head = f'<!doctype html><meta charset="utf-8"><style>{CSS}</style>'
    open(f"{work}/kit.html", "w").write(head + "<body>" + build_html() + "</body>")
    for nm, w, h, body in SOCIAL:
        open(f"{work}/{nm}.html", "w").write(head + f"<style>@page{{size:{w}px {h}px}}body{{width:{w}px;height:{h}px;overflow:hidden}}</style><body>{body}</body>")
    js = os.path.join(work, "render.cjs")
    open(js, "w").write(r"""
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const [work, kit, social] = process.argv.slice(2); const b = await chromium.launch();
  const p = await b.newPage(); await p.goto('file://' + path.join(work, 'kit.html')); await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(600);
  await p.pdf({ path: path.join(kit, 'Clayton-Plastering-Media-Kit.pdf'), width: '11in', height: '8.5in', printBackground: true, preferCSSPageSize: true });
  await p.setViewportSize({ width: 1056, height: 816 });
  for (const [i, el] of (await p.$$('section.page')).entries()) await el.screenshot({ path: path.join(work, `page-${String(i + 1).padStart(2, '0')}.png`) });
  for (const s of JSON.parse(social)) {
    const q = await b.newPage({ viewport: { width: s.w, height: s.h } }); await q.goto('file://' + path.join(work, s.n + '.html'));
    await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(300);
    await q.screenshot({ path: path.join(kit, 'Social', s.n), clip: { x: 0, y: 0, width: s.w, height: s.h } });
  }
  await b.close();
})();""")
    os.makedirs(os.path.join(kit, "Social"))
    subprocess.run(["node", js, work, kit, json.dumps([{"n": n, "w": w, "h": h} for n, w, h, _ in SOCIAL])], check=True, cwd=work)
    # logos (the same package the client already has)
    tmp = os.path.join(work, "logos"); os.makedirs(tmp)
    subprocess.run([sys.executable, os.path.join(ROOT, "brand", "logo-options", "source", "client_package.py"), tmp], check=True)
    shutil.copytree(os.path.join(tmp, "Clayton-Plastering-Logos"), os.path.join(kit, "Logos"))
    # text files
    lines = ["CLAYTON PLASTERING & TUCKPOINTING: BRAND COLORS", ""]
    for n, hx, role in COLORS:
        r, g, b = rgb(hx); c, m, y, k = cmyk(hx)
        lines.append(f"{n:<14} {hx.upper()}   RGB {r:>3} {g:>3} {b:>3}   CMYK {c:>3} {m:>3} {y:>3} {k:>3}   {role}")
    lines += ["", "CMYK is a starting point: ask the printer for a proof matched to the HEX color.",
              "Fonts: Libre Caslon Text (headlines), Instrument Sans (everything else). Both free on Google Fonts."]
    open(os.path.join(kit, "Brand-Colors.txt"), "w").write("\n".join(lines) + "\n")
    open(os.path.join(kit, "About-Us-Copy.txt"), "w").write(ABOUT_TXT)
    open(os.path.join(kit, "README.txt"), "w").write(f"""CLAYTON PLASTERING & TUCKPOINTING: MEDIA KIT
Prepared by Elward Digital Co. LLC, January 2027

Clayton-Plastering-Media-Kit.pdf   The kit: story, services, photos, logo rules, colors, type, voice.
Logos/                             Both logos in PDF, EPS, SVG, PNG and JPG, with their own README.
Photos/                            {len(manifest)} of the family's own job photos, named by what they show.
Social/                            Profile picture, Facebook cover and three posts, ready to upload.
About-Us-Copy.txt                  Our story in three lengths, plus key facts.
Brand-Colors.txt                   The colors in HEX, RGB and CMYK.

Photos in this kit:
""" + "\n".join("  " + m for m in manifest) + "\n")
    z = os.path.join(out, NAME + ".zip")
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
        for dp, _, fs in os.walk(kit):
            for f in sorted(fs): zf.write(os.path.join(dp, f), os.path.relpath(os.path.join(dp, f), out))
    print(kit, z, sep="\n")

if __name__ == "__main__":
    main(os.path.abspath(sys.argv[1]))
