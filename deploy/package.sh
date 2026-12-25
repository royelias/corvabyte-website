#!/usr/bin/env bash
# Builds release/corvabyte-web-update.tar.gz for the VPS, where the site lives at the domain root
# (the default build uses the GitHub Pages path instead).
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
OUT=release/corvabyte-web-update
rm -rf "$OUT" "$OUT.tar.gz"
mkdir -p "$OUT"
npx vite build --base=/ --outDir "$OUT/site"
grep -q 'src="/assets/' "$OUT/site/index.html" || { echo "ERROR: wrong base path" >&2; exit 1; }
install -m 755 deploy/upgrade.sh "$OUT/upgrade.sh"
echo "$(git rev-parse --short HEAD)$([ -z "$(git status --porcelain)" ] || echo -dirty) built $(date +%F)" > "$OUT/VERSION"
(cd "$OUT" && find site -type f -print0 | sort -z | xargs -0 sha256sum > SHA256SUMS)
tar -czf "$OUT.tar.gz" --owner=0 --group=0 -C release corvabyte-web-update
echo "Created $OUT.tar.gz ($(cat "$OUT/VERSION"))"
