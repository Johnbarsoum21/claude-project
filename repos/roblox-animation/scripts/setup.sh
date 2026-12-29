#!/usr/bin/env bash
# Usage: bash setup.sh /path/to/project    Copies the kit into a working folder and installs what it needs.
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"; DIR="${1:?give a project folder}"; mkdir -p "$DIR"; cd "$DIR"
for f in engine.js sets.js cast.js episode.js episode-template.js index.html timing.py audio.py render.py make.sh script.json; do [ -e "$f" ] || cp "$SRC/$f" .; done
command -v ffmpeg >/dev/null || { echo "ffmpeg is missing: install it first"; exit 1; }
command -v node >/dev/null || { echo "Node.js is missing: install it first"; exit 1; }
[ -f package.json ] || npm init -y >/dev/null
npm i --silent three@0.186 esbuild @fontsource/fredoka 2>/dev/null || npm i --silent three esbuild @fontsource/fredoka
cp node_modules/@fontsource/fredoka/files/fredoka-latin-{600,700}-normal.woff2 .
python3 -c "import numpy,scipy,playwright" 2>/dev/null || python3 -m pip install -q numpy scipy playwright || python3 -m pip install -q --break-system-packages numpy scipy playwright
python3 - <<'P' || python3 -m playwright install chromium
from playwright.sync_api import sync_playwright
with sync_playwright() as p: p.chromium.launch().close()
P
echo "Ready in $DIR"
