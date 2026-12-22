#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
d=$(mktemp -d)
trap 'rm -rf "$d"' EXIT
cp design/illustrated-reader/{index.html,folio.css,folio.mjs} web/{stories.json,samsara-threads.json} "$d/"
cp -R web/{illustrations,books,fonts} "$d/"
python3 -m http.server 4173 --bind 127.0.0.1 --directory "$d"
