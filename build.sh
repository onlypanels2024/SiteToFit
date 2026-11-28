#!/bin/sh
# Builds the SiteToFit app: src/ is the code we edit, app/ is what the browser downloads.
#
# A note on how this came to be. The original source was lost when a working machine was replaced, because
# only the built app had ever been committed. src/ was recovered from that build: the code is complete and
# behaves identically, but the short names come from the old minifier, not from us. Rename and comment as we
# touch each file. Whatever happens, src/ stays in this repository from now on.
#
# The file names carry content hashes from the original build. They are kept exactly as they are, because the
# import lines inside the files point at each other by name. Renaming one means fixing every import that
# names it, so do it deliberately, not by accident.

set -e
HERE=$(cd "$(dirname "$0")" && pwd)
cd "$HERE"
ESBUILD=${ESBUILD:-esbuild}

echo "Building the app…"
rm -f app/*.js
for f in src/*.js; do
  "$ESBUILD" "$f" --minify --format=esm --target=es2020 --outfile="app/$(basename "$f")" --log-level=warning
done
cp src/app.css app/app.css
cp src/index.html app/index.html

# The no-login pages are the same app, served from their own folder so the address looks right.
for d in sign quote my ask; do
  mkdir -p "$d"
  cp src/index.html "$d/index.html"
done

echo "Done. $(ls app/*.js | wc -l) files in app/."
