# Handoff to Antigravity: tests, a private copy, and publishing

Written 9 December 2026 by Claude, at the owner's request. It says how to check your work and how to put it live. It adds
to `HANDOFF.md` (rules of the codebase, the map of the repository) and does not repeat it.

## Read this first

- **The live game has real players**: the owner and their brother. It runs from the owner's computer. Publishing means pushing
  to `origin/main`, building in the main folder and restarting the server, and players are cut off for a few seconds and sign
  in again. **Do it only when the owner has told you to publish that work.** An earlier go-ahead does not cover later work.
- `origin/main` is what is live. Keep it that way: work on a branch, and push to `main` only as part of a publish.
- **Seven of your commits are live and were never tested.** They are `90828bb` to `77d05ce` (phases 1A to 3 and the mobile
  polish). The owner chose to publish them on 9 December without the tests, and nothing was played through. Run the full
  tests on `main` before anything else, and fix what fails.
- The owner's own saved game is in a browser on `http://localhost:12000`. Never open that address in a test browser. Use
  `http://[::1]:12000/` or another port.

## 1. The checks

```bash
npx tsc --noEmit --noUnusedLocals     # silent
npx vitest run                        # no failures; about 1,030 tests, 5 to 10 minutes
npm run build                         # tsc and vite build
```

- A full run is slow, and slower still while pictures are being drawn on the same computer. Two combat tests have run out
  of time at least once for that reason and passed when run again. Look at a failure before blaming the load.
- While working, run one file: `npx vitest run tests/<file>.test.ts`.
- `tests/journey.test.ts` plays whole lives to level 20 by typing. If it fails, a player is stuck somewhere.
- `tests/world.test.ts` holds the number of locations. Adding a room means changing that number.
- Raise `VERSION` in `public/sw.js` by one on every build that ships, or returning players keep the old copy of the page.
- Done means: the checks above, and the change seen in a browser at desktop width and phone width.

## 2. A private copy of the game

The page, the shared world and the accounts are all one server (`server/`), so test against your own, with a save that is not
the real one:

```bash
npm run build
WATCHTOWER_PORT=12078 WATCHTOWER_REALM=/path/to/a/throwaway/realm.json node server/start.mjs
```

Then open `http://localhost:12078/`. The title page opens with Enter, and you make an account on the sign-in page (the
password needs eight characters). Use a throwaway name and password. The realm file is created if it is not there.

- `npm run dev` serves port 12000 for working on the page alone. In that mode the page connects to port 12001, which is the
  live game, so do not play on it. Play alone ("Play alone") or use your own server as above.
- Look at a build, not only the dev server: `npm run build`, then your own `node server/start.mjs` as above.
- The server does not watch files, so a build in any folder cannot stop it. Restart it to see server changes.
- Stop your private server when you are done.

### Check a change against the real save, without touching it

Before a publish that changes saves, characters or the server, copy `server-data/realm.json` and load the copy:

```bash
cp server-data/realm.json /tmp/copy.json
node scripts/publish/loadcheck.mjs /tmp/copy.json     # run from the folder being published
```

It joins every saved character into the new code and prints level, health, experience, bag and equipment before and after.
Anything that says `REFUSED`, or differs when it should not, is a character you would break.

## 3. Publishing

The scripts are in `scripts/publish/`. They were kept outside the repository until now and have been made portable.

```bash
export LIVE_URL=https://<the public address>.trycloudflare.com
export GAME_FOLDER=C:/Users/<you>/Documents/friendly-adventure-dashboard    # the main folder, not a worktree
bash scripts/publish/deploy.sh <a clean, committed worktree of your branch>
```

`deploy.sh` does this, and stops at the first thing that fails:

1. Refuses unless the worktree is clean and your branch already contains `origin/main`. Merge `origin/main` in first.
2. `tsc --noEmit --noUnusedLocals`, then every test (`fulltest.sh`). A pass is remembered for exactly those files, so a rerun
   after nothing changed is instant. `SKIP_TESTS=1` leaves the tests out, only if the owner has said so for this publish.
3. Pushes the commit to `origin/main`, then fast-forwards the main folder to it. It runs `npm install` if the lock file changed.
4. `npm run build` in the main folder. The live server serves that `dist`.
5. `restart.ps1`: stops the server on port 12001, copies `server-data/realm.json` to `server-data/backups/`, starts it again.
6. Fetches the public page and prints which built file is being served, next to the one just built. They must match.

Afterwards check by hand: the public page loads and shows the new version (look at the number in `/sw.js`), and
`server-data/server-errors.log` is empty. Tell the owner the commit that went live and what players will see.

- The public address is a Cloudflare quick tunnel to port 12001 (`cloudflared tunnel --url http://localhost:12001`). Its address
  changes every time the tunnel is restarted, and the owner shares it. Do not restart the tunnel. Ask the owner for the current
  address, which is the `LIVE_URL` above.
- Only one publish at a time. If another Claude session says it is publishing, wait for it, then merge `origin/main` into your
  branch and publish after it.
- A publish with a failing test or build stops before the restart, and the game keeps running on what it had. If the restart
  itself goes wrong, the save is the newest file in `server-data/backups/`.

## 4. Where things stand on 9 December 2026

- Live: everything on `origin/main` up to the commit "Raise the service worker version for the new pictures", with your seven
  commits, 43 new pictures and the approved lamia.
- Not live: 13 redrawn rooms, committed in `.claude/worktrees/goofy-jones-89f703` on `claude/goofy-jones-89f703` and not pushed.
  (Overtaken on 15–16 December: that branch is gone and the rooms and pictures were replaced whole. See
  `docs/update-2026-12-16.md`.)
  Another session draws pictures, about 12 minutes each, with about 97 still to come. Do not edit `art/` or
  `public/images/` and do not run the art script: two drawings at once slow each other down.
- `docs/todo.md` is the owner's list of what to do next. The owner picks the order and decides the rules.

## 5. The owner's rules

No classes, and only the court cards give skills. No dice, only percent chances. Experience only from offering miniatures.
No sepia or cream, and black, white and grey only for the pictures. Machine and system text in JetBrains Mono, human prose in
Tahoma. Keep the DikuMUD and CircleMUD credits, and keep the game free. Passwords are never typed, stored or repeated.
