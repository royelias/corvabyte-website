#!/usr/bin/env bash
# Upgrades the corvabyte.com website from this package.
#   sudo ./upgrade.sh                 find the site folder from nginx, back it up, upgrade
#   sudo ./upgrade.sh /path/to/site   the same, with the site folder given
#   sudo ./upgrade.sh --rollback [/path/to/site]   restore the newest backup
# Only the website's own files are touched. nginx, FrontStore and QR Menu are left alone.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKUPS="${BACKUP_DIR:-/var/backups/corvabyte-web}"
fail() { echo "ERROR: $*" >&2; exit 1; }
is_site() { [ -f "$1/index.html" ] && [ -d "$1/assets" ] && grep -q '<title>Corvabyte</title>' "$1/index.html"; }

ROLLBACK=0
if [ "${1:-}" = "--rollback" ]; then ROLLBACK=1; shift; fi

SITE="${1:-}"
if [ -z "$SITE" ]; then
  command -v nginx >/dev/null || fail "nginx not found. Give the site folder: sudo ./upgrade.sh /path/to/site"
  CONF="$(nginx -T 2>/dev/null)" || fail "Could not read the nginx config. Run with sudo, or give the site folder."
  FOUND=()
  while read -r dir; do
    if is_site "$dir"; then FOUND+=("$(realpath "$dir")"); fi
  done < <(sed -nE 's/^[[:space:]]*root[[:space:]]+"?([^";]+)"?;.*/\1/p' <<<"$CONF" | sort -u)
  if [ "${#FOUND[@]}" -gt 0 ]; then mapfile -t FOUND < <(printf '%s\n' "${FOUND[@]}" | sort -u); fi
  [ "${#FOUND[@]}" -eq 1 ] || fail "Found ${#FOUND[@]} matching site folders (${FOUND[*]:-none}). Give the right one: sudo ./upgrade.sh /path/to/site"
  SITE="${FOUND[0]}"
fi
is_site "$SITE" || fail "$SITE does not look like the Corvabyte website."
SITE="$(realpath "$SITE")"
[ -w "$SITE" ] || fail "No permission to write to $SITE. Run with sudo."
echo "Site folder: $SITE"

if [ "$ROLLBACK" = 1 ]; then
  LAST="$(find "$BACKUPS" -maxdepth 1 -name 'site-*.tar.gz' 2>/dev/null | sort | tail -n 1)"
  [ -n "$LAST" ] || fail "No backup found in $BACKUPS."
  tar -xzf "$LAST" -C "$SITE"
  echo "Restored $LAST"
  exit 0
fi

(cd "$HERE" && sha256sum --quiet -c SHA256SUMS) || fail "The package is damaged. Upload it again."

mkdir -p "$BACKUPS"
BACKUP="$BACKUPS/site-$(date +%Y%m%d-%H%M%S).tar.gz"
ITEMS=()
for item in "$HERE"/site/*; do
  name="$(basename "$item")"
  if [ -e "$SITE/$name" ]; then ITEMS+=("$name"); fi
done
tar -czf "$BACKUP" -C "$SITE" "${ITEMS[@]}"
echo "Backup:      $BACKUP"

# Copy everything else first and swap index.html last, so visitors never get a page whose files
# are missing. Old assets stay, for browsers that still have the previous page open.
OWNER="$(stat -c '%u:%g' "$SITE/index.html")"
(cd "$HERE/site" && find . -type f ! -path ./index.html -print0) | while IFS= read -r -d '' f; do
  mkdir -p "$SITE/$(dirname "$f")"
  install -m 644 "$HERE/site/$f" "$SITE/$f"
  chown "$OWNER" "$SITE/$f"
done
install -m 644 "$HERE/site/index.html" "$SITE/index.html.new"
chown "$OWNER" "$SITE/index.html.new"
mv -f "$SITE/index.html.new" "$SITE/index.html"

echo "Upgraded to: $(cat "$HERE/VERSION")"
echo "To undo:     sudo $HERE/upgrade.sh --rollback $SITE"
