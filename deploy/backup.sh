#!/usr/bin/env bash
# Off-box copy of the realm file. The built-in rotation (server/store.ts) keeps local copies only;
# this script is what survives a lost or reclaimed machine.
#
# Configuration is entirely from the environment — never put credentials in this file or the repo:
#   WATCHTOWER_REALM  realm file to copy (default: server-data/realm.json, same convention as the server)
#   BACKUP_DEST       where the copy goes, one of:
#                       rclone remote path   r2:dungeoncaste-backups
#                       scp target           user@otherbox:/backups/dungeoncaste
#                       local directory      /backups/dungeoncaste   (staging/testing only — not off-box)
#   BACKUP_KEEP_DAYS  optional; prune timestamped copies older than this many days (rclone dest only)
#
# rclone credentials come from rclone's own environment config (RCLONE_CONFIG_<REMOTE>_TYPE,
# RCLONE_CONFIG_<REMOTE>_PROVIDER, RCLONE_CONFIG_<REMOTE>_ACCESS_KEY_ID, ...) or an rclone.conf
# outside the repo. For R2 the bucket must be private; the realm file holds password hashes.
set -euo pipefail

realm="${WATCHTOWER_REALM:-server-data/realm.json}"
dest="${BACKUP_DEST:?BACKUP_DEST must be set (rclone remote:path, user@host:path, or a local directory)}"

[ -f "$realm" ] || { echo "backup: no realm file at $realm" >&2; exit 1; }

stamp="$(date -u +%Y-%m-%dT%H-%M-%S)"
name="realm-${stamp}.json"
stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT

# The realm is sensitive wherever it lands: owner-read-only, even in staging.
cp "$realm" "$stage/$name"
chmod 600 "$stage/$name"

case "$dest" in
  *@*:*)
    # scp to another box. The directory must exist there; the file keeps its timestamped name.
    scp -q "$stage/$name" "${dest%/}/$name"
    scp -q "$stage/$name" "${dest%/}/realm-latest.json"
    ssh "${dest%%:*}" "test -s '${dest#*:}/$name'" || { echo "backup: copy not found on the far box" >&2; exit 1; }
    ;;
  *:*)
    # rclone remote (R2 or similar). copyto writes one object under an exact name.
    command -v rclone >/dev/null || { echo "backup: rclone is not installed" >&2; exit 1; }
    rclone copyto "$stage/$name" "$dest/$name"
    rclone copyto "$stage/$name" "$dest/realm-latest.json"
    rclone lsf "$dest" --include "$name" | grep -q . || { echo "backup: copy not found in $dest" >&2; exit 1; }
    if [ -n "${BACKUP_KEEP_DAYS:-}" ]; then
      rclone delete "$dest" --min-age "${BACKUP_KEEP_DAYS}d" --include "realm-????-??-??T??-??-??.json"
    fi
    ;;
  *)
    # Local directory: staging or a test of the restore path. Not off-box — do not rely on it alone.
    [ -d "$dest" ] || { echo "backup: local destination $dest is not a directory" >&2; exit 1; }
    cp "$stage/$name" "$dest/$name"
    cp "$stage/$name" "$dest/realm-latest.json"
    chmod 600 "$dest/$name" "$dest/realm-latest.json"
    cmp -s "$realm" "$dest/$name" || { echo "backup: local copy differs from the realm" >&2; exit 1; }
    ;;
esac

echo "backup: $realm -> $dest/$name (and realm-latest.json)"