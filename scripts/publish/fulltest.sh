# Usage: fulltest.sh <worktree>. Runs every test, unless they have already passed on exactly these files.
# Works before or after committing: what counts is the files, not the commit. Passes are kept in passed.txt.
set -e
S="${PUBLISH_SCRATCH:-$HOME/watchtower-publish}"; mkdir -p "$S"
cd "$1"
files() { # The tree git would commit, made in an index of its own so the real one is not touched.
  local i; i="$S/index.$$"; rm -f "$i"
  GIT_INDEX_FILE="$i" git read-tree HEAD && GIT_INDEX_FILE="$i" git add -A 2>/dev/null && GIT_INDEX_FILE="$i" git write-tree
  rm -f "$i"
}
T=$(files); [ -n "$T" ] || { echo CANNOT READ THE FILES; exit 1; }
if grep -qx "$T" "$S/passed.txt" 2>/dev/null; then echo "Tests already passed on these files, skipped"; exit 0; fi
npx vitest run > "$S/t.txt" 2>&1 || { grep -aE "Tests |×|Error:" "$S/t.txt"; echo TESTS FAILED; exit 1; }
grep -aE "Tests " "$S/t.txt"
[ "$T" = "$(files)" ] || { echo CHANGED WHILE TESTING; exit 1; }
echo "$T" >> "$S/passed.txt"
