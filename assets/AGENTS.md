# AGENTS.md — assets/

Canonical branding for awesome-psychology. SVGs under `branding/svg/` are the
source of truth; everything in `branding/png/` and `packages/landing/public/` is
generated — never edit generated files.

## Commands

```bash
./assets/svg-to-png.sh   # branding/svg/*.svg → branding/png/*.png
./assets/sync-assets.sh  # branding → packages/landing/public/
```

- Requires `rsvg-convert` (librsvg); `sync-assets.sh` also uses `magick`
  (ImageMagick) for `favicon.ico` — skips it with a warning if absent.
- `sync-assets.sh` renders `logo.png` at 512×512, `og.png` at 1200×630, and
  `favicon.ico` at 16/32/48/256.
- Palette: cyan `#0E7490` mark background + dark `#181A20` glyph; OG cards use
  the shared dark `#1B1E26`→`#14161B` gradient template.

## Brand mark

- The logo/favicon glyph must come from a **`react-icons/pi` (Phosphor) icon
  SVG** — the same icon set the landing page uses — not a hand-drawn path. Keep
  the existing background/stroke styling when swapping glyphs.
- Current glyph: `PiBrain`.
