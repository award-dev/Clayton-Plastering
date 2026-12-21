# Clayton Plastering & Tuckpointing: logo options

Kept exactly from today's logo: **the guy** (every line, the same green `#006A10`) and **the name lettering** (the same letter shapes and words). Both were traced from the original artwork (`source/logo-original.png`) into vector shapes. A rebuild from the traces differs from the original by only 93 of 886,464 pixels, all of them at anti-aliased edges.

New in every option: the layout, frames, colors and supporting details. The phone number keeps its original lettering too, and any option can drop it.

| # | Name | Best for |
|---|---|---|
| 01 | The Seal | Trucks, shirts, website header |
| 02 | The Marquee | Signs, storefront feel |
| 03 | The Niche | Classic and architectural, ties to the website's cornice |
| 04 | The Crest | Embroidery, "established" feel |
| 05 | Brick & Mortar | Leans into tuckpointing |
| 06 | The Lockup | Website header, letterhead, truck side (wide) |
| 07 | The Truck Door | Vehicle doors, yard signs (wide) |
| 08 | The Trowel Stroke | The most modern of the ten |
| 09 | The Cameo | Elegant, ornamental-plaster feel |
| 10 | The Tile | Social media, invoices, yard signs (square) |
| 11 | The Breakout | Guy steps out of a brick-red disc; bold on trucks |
| 12 | The Gothic Arch | Pointed church-window arch, for church and old-building work |
| 13 | The Hardware Sign | CLAYTON huge across the top, old store-sign stacking |
| 14 | The Trowel Blade | Badge shaped like a pointed mason's trowel |
| 15 | The Double Ribbon | Two curved ribbons, sign-painter style |
| 16 | The Postage Stamp | Perforated stamp; mailers, stickers, social |
| 17 | The Blueprint | Blueprint sheet and drawing title block ("Sheet 6 of 6") |
| 18 | The Keystone | Guy in the keystone of a stone arch, name on the lintel |
| 19 | The Split | Two-tone: guy on deep green, name on cream (wide) |
| 20 | The Minimal | Thin line, name on one spaced-out line; quiet and modern |

## Round 3: The Seal with brick and plaster (left-handed)

The client picked 01, The Seal, and asked for the brick-and-plaster circle from their reference logo inside it. The owner is left-handed, so the guy is mirrored: he now faces right and holds the trowel in his **left** hand, with every line and color unchanged. Only the guy is mirrored, never the lettering.

| # | Name | Inside the circle |
|---|---|---|
| 01B | The Seal, brick + plaster | Exposed brick behind him, fresh plaster where he's working |
| 01C | The Seal, plaster + brick | Plaster left, brick right, as in the reference; the white tools stand out most against the brick |

The brick and plaster are drawn as vector shapes (running-bond brick, a mottled plaster texture, a broken plaster edge), so they scale cleanly and need no photos. A thin cream outline around the guy lifts him off the background.

## Round 4: chosen for the website

The family picked **01C** as the main logo (website body and footer) and **06** for the header and top bar. 06 was rebuilt with the same left-handed guy as 01C so the two match.

| No. | Name | Use |
|---|---|---|
| 06b | Lockup, left-handed | Full lockup with phone line and "St. Louis, MO · Sixth generation". For print, signs and the truck |
| 06c | Lockup, header | Compact version for the website header: guy, rule, CLAYTON, PLASTERING & TUCKPOINTING. No small text, so it stays legible at 44px tall |
| 06d | Lockup, light | 06c for dark backgrounds: cream lettering, sage rule, and a cream keyline around the guy (as in 01C) so his outline doesn't sink into dark green |

The site uses `src/assets/brand/lockup-header.png` (from 06c) and `src/assets/brand/seal.png` (from 01C). The favicon and Apple touch icon are cut from the seal.

## Client logo package

`source/client_package.py` builds the files handed to the family (21 Dec 2026): the 01C seal, the 06c lockup and the 06d light lockup, each as SVG, PDF, EPS, transparent PNGs (4 sizes) and a JPG, plus `README.txt` and a one-page `Logo-Guide.pdf` (uses, which file to send, colors, do's and don'ts). It writes a folder and a zip; the output isn't kept in the repo.

```bash
python3 -m venv .venv && .venv/bin/pip install cairosvg pillow
.venv/bin/python brand/logo-options/source/client_package.py <outdir>
```

The seal's plaster and brick texture uses transparency, which EPS can't store, so in the seal's EPS that area is a 600 dpi image. PDF and SVG keep it fully vector, so the guide tells printers to use the PDF.

## Files

- `svg/`: vector masters, one per option, plus `guy-traced.svg` (the illustration on its own). All text is outlined, so no fonts are needed to open them.
- `png/`: transparent PNGs at 2x.
- `logo-options-sheet.jpg`: options 1–10 on one sheet; `logo-options-sheet-round2.jpg`: options 11–20; `logo-options-sheet-round3.jpg`: 01B and 01C.
- `source/`: the traced parts (`assets.json`) and the scripts that build every option (`options.py` for 1–10, `options2.py` for 11–20, `seal_combo.py` for 01B and 01C, `lockup_left.py` for 06b and 06c).

## Palette

Logo green `#006A10` · deep green `#0E3B1C` · plaster cream `#F4EFE3` · brick `#9C3A27` · sage `#C9D5C7` · gold `#C59A3E` · ink `#111111`. Round two adds blueprint blue `#1F4E79`, stone `#E9E3D6`/`#D8CFBD` and handle wood `#8A5A33`. Round three adds plaster grays `#D1C9BA`/`#E2DBCE`/`#BDB4A4` and brick reds `#7E2D1D` to `#A5462F`.

Supporting words (for example "Est. six generations ago" and "St. Louis · Missouri") are set in the website's fonts, Instrument Sans and Libre Caslon Text, and outlined.

## Rebuild

```bash
python3 -m venv .venv && .venv/bin/pip install fonttools brotli
.venv/bin/python brand/logo-options/source/options.py            # writes svg/
.venv/bin/python brand/logo-options/source/options.py out 04-shield   # one option, to another folder
.venv/bin/python brand/logo-options/source/options2.py           # writes 11-20 to svg/
.venv/bin/python brand/logo-options/source/seal_combo.py         # writes 01B and 01C to svg/
.venv/bin/python brand/logo-options/source/lockup_left.py        # writes 06b and 06c to svg/
```

`trace.py` and `masks.py` re-trace the original into `assets.json`; they need `potrace`.
