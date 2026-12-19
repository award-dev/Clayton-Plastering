# Clayton Plastering & Tuckpointing: 20 logo options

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

## Files

- `svg/`: vector masters, one per option, plus `guy-traced.svg` (the illustration on its own). All text is outlined, so no fonts are needed to open them.
- `png/`: transparent PNGs at 2x.
- `logo-options-sheet.jpg`: options 1–10 on one sheet; `logo-options-sheet-round2.jpg`: options 11–20.
- `source/`: the traced parts (`assets.json`) and the scripts that build every option (`options.py` for 1–10, `options2.py` for 11–20).

## Palette

Logo green `#006A10` · deep green `#0E3B1C` · plaster cream `#F4EFE3` · brick `#9C3A27` · sage `#C9D5C7` · gold `#C59A3E` · ink `#111111`. Round two adds blueprint blue `#1F4E79`, stone `#E9E3D6`/`#D8CFBD` and handle wood `#8A5A33`.

Supporting words (for example "Est. six generations ago" and "St. Louis · Missouri") are set in the website's fonts, Instrument Sans and Libre Caslon Text, and outlined.

## Rebuild

```bash
python3 -m venv .venv && .venv/bin/pip install fonttools brotli
.venv/bin/python brand/logo-options/source/options.py            # writes svg/
.venv/bin/python brand/logo-options/source/options.py out 04-shield   # one option, to another folder
.venv/bin/python brand/logo-options/source/options2.py           # writes 11-20 to svg/
```

`trace.py` and `masks.py` re-trace the original into `assets.json`; they need `potrace`.
