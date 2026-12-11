# Usage: deploy.sh <worktree of a finished, committed branch>
# Run only with the owner's go-ahead for that publish. It type-checks, runs every test, pushes the commit to
# origin/main, updates the main folder, builds it, restarts the live server, and checks the page is served.
#   LIVE_URL=https://....trycloudflare.com   the public address, to check at the end (required)
#   GAME_FOLDER=C:/Users/you/Documents/friendly-adventure-dashboard   the main folder (default as shown)
#   SKIP_TESTS=1   leave out the tests. Only when the owner has said so for this publish.
set -e
D="$(cd "$(dirname "$0")" && pwd)"
S="${PUBLISH_SCRATCH:-$HOME/watchtower-publish}"; mkdir -p "$S"
M="${GAME_FOLDER:-$HOME/Documents/friendly-adventure-dashboard}"
: "${LIVE_URL:?Set LIVE_URL to the public address}"
cd "$1"
[ -z "$(git status --porcelain)" ] || { git status --short | head; echo NOT CLEAN; exit 1; }
git fetch -q; git merge-base --is-ancestor origin/main HEAD || { echo NOT AHEAD OF MAIN; exit 1; }
H=$(git rev-parse HEAD)
npx tsc --noEmit --noUnusedLocals
if [ -z "$SKIP_TESTS" ]; then bash "$D/fulltest.sh" "$1" || exit 1; else echo "TESTS SKIPPED, as the owner said"; fi
[ "$H" = "$(git rev-parse HEAD)" ] && [ -z "$(git status --porcelain)" ] || { echo CHANGED WHILE TESTING; exit 1; }
git push origin $H:main 2>&1 | tail -1
[ "$H" = "$(git ls-remote origin refs/heads/main | cut -f1)" ] || { echo PUSH FAILED; exit 1; }
B=$(git -C "$M" rev-parse HEAD)
git -C "$M" pull -q --ff-only
git -C "$M" diff --quiet $B HEAD -- package-lock.json || npm --prefix "$M" install --no-audit --no-fund 2>&1 | tail -1
npm --prefix "$M" run build > "$S/build.txt" 2>&1 || { tail -5 "$S/build.txt"; echo BUILD FAILED; exit 1; }
GAME_FOLDER="$(cygpath -w "$M")" powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$D/restart.ps1")" < /dev/null
for i in $(seq 20); do curl -sf -o "$S/live.html" "$LIVE_URL/" && break; node -e "setTimeout(()=>{},1500)"; done
echo "live: $(grep -oE 'index-[A-Za-z0-9_-]+\.js' "$S/live.html" | head -1)  built: $(grep -oE 'index-[A-Za-z0-9_-]+\.js' "$M/dist/index.html" | head -1)"
git -C "$M" log --oneline -1; cat "$M/server-data/server.log" "$M/server-data/server-errors.log"
