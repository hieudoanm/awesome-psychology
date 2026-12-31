#!/usr/bin/env bash
# Sync canonical branding SVGs into packages/landing/public/.
#
#   assets/branding/svg/logo.svg     -> public/logo.svg + logo.png (512x512)
#   assets/branding/svg/og.svg       -> public/og.svg + og.png (1200x630)
#   assets/branding/svg/favicon.svg  -> public/favicon.svg + favicon.ico
#
# Requires rsvg-convert (librsvg); ImageMagick (magick) for favicon.ico.
# No-op when the repo has no packages/landing/public directory.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BRANDING_SVG="$REPO_ROOT/assets/branding/svg"
PUBLIC_DIR="$REPO_ROOT/packages/landing/public"

if [ ! -d "$PUBLIC_DIR" ]; then
  echo "no packages/landing/public — nothing to sync"
  exit 0
fi

command -v rsvg-convert >/dev/null 2>&1 || {
  echo "rsvg-convert is required but not installed" >&2
  echo "  macOS:  brew install librsvg" >&2
  exit 1
}

mkdir -p "$PUBLIC_DIR"

sync_svg() {
  local name="$1"
  if [ -f "$BRANDING_SVG/$name.svg" ]; then
    cp "$BRANDING_SVG/$name.svg" "$PUBLIC_DIR/$name.svg"
    echo "copied $BRANDING_SVG/$name.svg -> $PUBLIC_DIR/$name.svg"
  fi
}

sync_svg logo
sync_svg og
sync_svg favicon

if [ -f "$BRANDING_SVG/logo.svg" ]; then
  rsvg-convert -w 512 -h 512 -o "$PUBLIC_DIR/logo.png" "$BRANDING_SVG/logo.svg"
  echo "rendered $BRANDING_SVG/logo.svg -> $PUBLIC_DIR/logo.png (512x512)"
fi

if [ -f "$BRANDING_SVG/og.svg" ]; then
  rsvg-convert -w 1200 -h 630 -o "$PUBLIC_DIR/og.png" "$BRANDING_SVG/og.svg"
  echo "rendered $BRANDING_SVG/og.svg -> $PUBLIC_DIR/og.png (1200x630)"
fi

if [ -f "$BRANDING_SVG/favicon.svg" ]; then
  # magick's internal SVG renderer can't resolve the text font — rasterise
  # with rsvg-convert first, then resize into the .ico.
  tmp_png="$(mktemp -t favicon).png"
  rsvg-convert -w 256 -h 256 -o "$tmp_png" "$BRANDING_SVG/favicon.svg"
  if command -v magick >/dev/null 2>&1; then
    magick -background none "$tmp_png" \
      \( -clone 0 -resize 16x16 \) \
      \( -clone 0 -resize 32x32 \) \
      \( -clone 0 -resize 48x48 \) \
      \( -clone 0 -resize 256x256 \) \
      -delete 0 "$PUBLIC_DIR/favicon.ico"
    echo "rendered $PUBLIC_DIR/favicon.ico (16/32/48/256)"
  else
    echo "note: 'magick' not found — favicon.ico left unchanged" >&2
  fi
  rm -f "$tmp_png"
fi
