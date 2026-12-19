# Clayton Plastering & Tuckpointing: 10 logo options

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

## Files

- `svg/`: vector masters, one per option, plus `guy-traced.svg` (the illustration on its own). All text is outlined, so no fonts are needed to open them.
- `png/`: transparent PNGs at 2x.
- `logo-options-sheet.jpg`: all ten on one sheet.
- `source/`: the traced parts (`assets.json`) and the scripts that build every option.

## Palette

Logo green `#006A10` · deep green `#0E3B1C` · plaster cream `#F4EFE3` · brick `#9C3A27` · sage `#C9D5C7` · gold `#C59A3E` · ink `#111111`.

Supporting words (for example "Est. six generations ago" and "St. Louis · Missouri") are set in the website's fonts, Instrument Sans and Libre Caslon Text, and outlined.

## Rebuild

```bash
python3 -m venv .venv && .venv/bin/pip install fonttools brotli
.venv/bin/python brand/logo-options/source/options.py            # writes svg/
.venv/bin/python brand/logo-options/source/options.py out 04-shield   # one option, to another folder
```

`trace.py` and `masks.py` re-trace the original into `assets.json`; they need `potrace`.
