# Remaining work — Oracle Always Free deploy plan

Status as of 2026-12-11, after T2/T3/T7/T9. Source plan: the cloud session's T1–T9 prompt
(saved locally at `Downloads/Qwen_markdown_20261211_q7ci0xzlf.md`).

## Done

| Task | Commit | Notes |
| --- | --- | --- |
| T3 — production start path | `d80a8ed` | `npm start`; README warns devDeps are runtime deps (`npm ci`, never `--omit=dev`); sharp verified prebuilt on linux-arm64, art-script-only |
| T7 — off-box backup + restore | `ede3bce` | `deploy/backup.sh` (rclone/scp/local), daily systemd timer, `deploy/restore.md`; restore drill passed locally. **rclone/scp legs still unproven — must be exercised on the VM** |
| T2 — operator origins | `ba85b9d` | `WATCHTOWER_ORIGINS`, exact `URL.host`, read once at startup (`server/listen.ts`) |
| T9 — arm64 CI | `aca0fe0` | `.github/workflows/ci.yml`: tsc + build on x64 and arm64; first run green on both. Vitest joins once the baseline failures are fixed |

Baseline: full suite 1267 passed / 7 failed / 1 skipped. The 7 failures (1 `commands`, 2 `midgaard`,
4 `suggest`) pre-exist and are out of scope per the plan — do not "fix" them as a side effect.

## Remaining code tasks (recommended order)

### 1. T1 — resolve the cookie question (held)
The plan assumes a `watchtower_session` cookie with `SameSite=Lax`; **this repo has no cookies** —
sessions are in-memory tokens sent over WebSocket (`src/app/useOnline.ts`). Awaiting the cloud
session's answer: different repo state, or cookie sessions intended as new work? If the latter, that
is a feature decision for the owner, not a one-line change. Otherwise mark T1 not-applicable.

### 2. T4 — provision script, service, runbook
- `deploy/install.sh`: idempotent, non-root service user, Node 22 LTS arm64 via NodeSource,
  `npm ci` (never `--omit=dev`), `npm run build`.
- `deploy/dungeoncaste.service`: `Restart=always`, `EnvironmentFile=`, `WATCHTOWER_PORT=12001`,
  `WorkingDirectory=`, hardening (`NoNewPrivileges`, `ProtectSystem=strict`, `ReadWritePaths=` for
  `server-data/` only).
- `deploy/oracle-setup.md`: click-by-click runbook (A1.Flex sizing, boot volume ≤200 GB total,
  VCN + security list 80/443 only — never 12001, SSH keys, Ubuntu 24.04 arm64, cost guardrails,
  capacity errors and retries). Inherits T3's runtime-deps warning and links T7's backup/restore.
- `.gitignore` already covers `*.env` (done in T7).

### 3. T5 — ingress artifacts (needs owner prerequisites first)
- `deploy/cloudflared.config.yml.example`: named tunnel, credentials file outside the repo,
  ingress → `http://localhost:80`.
- `deploy/Caddyfile`: automatic HTTPS, HSTS, `X-Content-Type-Options`, `Referrer-Policy`,
  sensible `Permissions-Policy`; **no trailing-slash redirect** (would 301 the WebSocket upgrade).
- Runbook section: named tunnel + DNS + optional Cloudflare Access (who may play).

### 4. T6 — `deploy/smoke.sh`
Asserts `/` 200, manifest + `sw.js` served, WebSocket upgrade with good origin accepted / evil
origin rejected, and a command from one client reaches a second. Browser-only checks (service-worker
offline, two-tab group sync, sign-in persistence) documented as manual steps — do not pretend
curl covers them.

### 5. T8 — idle-reclamation honesty (after T4 + T7)
Section in `deploy/oracle-setup.md`: the 7-day / 95th-percentile <20% CPU+network+memory rule in
plain terms; recovery is cheap because install.sh + latest backup restores in minutes; Pay As You Go
reportedly ends reclamation while Always Free stays free — **flag "confirm with Oracle", not fact**;
daily backups so nothing is ever more than a day old. **No fake load, ever.**

## Owner-side prerequisites (only the owner can do these)

- Oracle Cloud account; home region chosen for Always Free A1 capacity (cannot change later);
  tenancy name for the Always-Free IAM policy; budget alert.
- Cloudflare account + a domain on it; named tunnel; Access policy decision (who may play).
- R2 bucket (**private**) + API token for `deploy/backup.sh`.
- SSH key pair for the VM.

## VM execution sequence (after T4/T5 artifacts + prerequisites)

1. Provision A1.Flex Ubuntu 24.04 arm64; security list 80/443 only; 12001 stays closed.
2. `install.sh` → `npm ci` → build → systemd service up.
3. **Real off-box backup + restore drill on the VM** (T7's unproven rclone/scp legs): back up to R2,
   move `server-data/` aside, restore, sign in, confirm characters/records. Treat the backup as
   unproven until this passes.
4. cloudflared named tunnel + Caddy + DNS; set `WATCHTOWER_ORIGINS` to the real hostname.
5. `deploy/smoke.sh` + the manual browser checks.
6. Optional rehearsal: quick tunnel from a home machine first.

## Battlefield feature — code survey (2026-12-11)

Implemented and tested (60 tests in `tests/battlefield.test.ts`, all green):
10×6 grid, Chebyshev distance, Move points per beat (player 3 + up to 3 from Agility; mobs 1–4 from
their `move` field or description keywords), weapon range (melee/reach/missile from item `rangeType`),
### The plates under the grid

`battlefield_map_assignments` names ten battlemap plates, one per ground: hall, dungeon, cave,
street, forest, ruins, canyon, desert, snow, water. They live in `public/images/battlefield/` and
`TERRAIN_PLATES` in `src/data/battlefield-terrain.ts` maps each ground to its file. An area sets its
ground with `terrain:`, a room may override it, and a field saved before plates existed falls back
to the hall.

The art is scenery, not the tactical grid. The plates are pencil on white paper and are inverted so
the paper becomes the dark ground; they are drawn at 34% over a wash per square, because the plates
carry their own floor tiles at roughly sixteen across (the dungeon plate's flagstones measure an 80px
pitch at 1280 wide) and those tiles are not cells. The squares a player can step on are the ones the
overlay draws. `object-fit: fill` rather than `cover`: the plates are 16:10 and the board is 10:6, so
a 4% stretch keeps the drawn wall band that runs round each rim, which cropping would cut off the top
and bottom. On the framed plates that rim is the wall the edge squares stand against, which is why the
player's token reads as holding the left wall.

range specs for every Royal and Monster skill, entry-side placement, beat refresh, fallen-unit
removal, and combat integration (`combat.ts`, `rules.ts`, `game.ts`, `din.ts`, `notice.ts`).
UI: `BattlefieldOverlay.tsx` in `ActionPanel`, click-to-move wired in `App.tsx`.

Remaining gaps, in priority order:

1. ~~**Grid movement is not networked.**~~ **Done 2026-12-11.** Drag-and-drop stays the interaction
   (owner's decision — no text command). New `{type:'move', unitId, col, row}` protocol message;
   `Realm.moveUnit` validates ownership and legality server-side, applies, marks dirty so the move
   is saved and sent; `useOnline` sends it, `useGame` applies-and-persists locally. Covered by
   `tests/realm.test.ts` (server logic + save round-trip + end-to-end socket, malformed moves ignored).
   Note: each player still has their own grid — see gap 5.
2. ~~**No text command for grid movement.**~~ **Done 2026-12-11** — the owner reversed the earlier
   "drag only" call. `grid` draws the field as text and `step <direction>` walks the player one square
   for one Move, costing no turn (PR #2). Group members still move by dragging.
3. **Terrain plates are wired; entry sides are not.** The premise of this gap was wrong:
   `battlefield_map_assignments (1).txt` lists no entry sides — it names the ten battlemap plates
   (hall, dungeon, cave, street, forest, ruins, canyon, desert, snow, water) and which areas belong
   to each.
   - **Terrain. Done 2026-12-11.** `Area.terrain` (one plate per area, judged from that list) is
     copied onto every room by the world builder, so a single room may say otherwise; a fight
     records its room's ground and `grid` names it. Behaviour-neutral: with the entry side held at
     the west edge, the full suite and the journey bot match `main` exactly.
   - **Entry side. Won't do — the owner's call, 2026-12-12, reaffirmed 2026-12-13: always left, for now.** The field is a stage, not a map of the
     room: the player always holds the **left** wall and the monsters the **right**, whatever doors
     the room has. `BattlefieldState.entry` and the `entry` argument of `ensureBattlefield` are gone;
     `PLAYER_WALL`/`MONSTER_WALL` are constants in `src/engine/battlefield.ts`. Deriving the side from
     the way walked is on `battlefield-entry-side` (PR #4, closed) if it is ever wanted again.
   - **What that branch would have cost, kept for the record.** The
     side is not data, it is where the player walked in from: `arrivalSide` reads the way used
     (north leaves you at the south door), `arrivedFrom` keeps it on the state, and
     `ensureBattlefield` starts the fight there. 269 of the 316 exits are plain compass labels;
     stairs, diagonals, portals, recalls, journeys and waking after death clear the side and fall
     back to the west edge rather than carry a stale one. It works, and each fixed side passes the
     journey gate — but the mixed run moves the balance bot: seed 3 reaches level 19 in 12,000
     commands where `main` reaches exactly 20 (zero margin), seed 6 drops from 20 to 17, and deaths
     rise 1.3–2× over six seeds. On an 8×5 grid a north or south entry starts the fight four squares
     away instead of seven, which is a real difficulty change and the owner's decision. Its
     arrival bookkeeping (`arrivalSide`, `arrivedFrom`) is merged and inert: no placement reads
     it, and `grid` only names the door the player came in by.
   Still open: nothing draws the plate yet — `BattlefieldOverlay` could use `battlefield.terrain`
   for its background once the art exists.
4. **Field size is 10×6 — width costs the player, depth does not.** Measured with the journey bot
   (level 20 in 12,000 commands, seeds 1–3):

   | field | levels | deaths |
   | --- | --- | --- |
   | 8×5 | 20, 20, 20 | 350–415 |
   | 10×5 | **18**, 20, 20 | 611–833 |
   | 8×12 | 20, 20, **21** | 124–363 |
   | 10×12 | 20, **18**, 20 | 204–841 |
   | 10×8 | 22, 20, 20 | 293, 611, 833 |
   | 10×6 | 22, 20, 20 | 293, 611, 833 |

   Each extra column is a square the player must cross while monsters close and hit; extra rows cost
   nothing and give room to manoeuvre, so depth is the cheap way to make the field look bigger. The
   field was cut from 10×12 to 10×6 on 2026-12-13 because a landscape phone is the tightest screen
   that has to show it: eight or twelve rows leave squares too small to drag on a 390px-tall
   viewport. Six and eight rows walk the bot to the same levels and the same deaths on all three
   seeds, so the depth that was given up was free. If 10×6 proves too hard in play, drop to 8×6
   before touching any formula. Seed 2 reaches 20 on 10×6 and 10×8; it stalled at 18 on 10×12.

5. **Move-economy spec divergence — needs a decision.** The cloud plan references
   `docs/battlefield-move-economy-prompt.md` (walk 2 / run 4 / disengage 6 AP). That doc does not
   exist here, and the merged code uses Move-points-per-beat instead of AP. Confirm with the cloud
   session / owner which economy is intended before building on top of it.
5. **Group combat on one grid — verify design.** Battlefield state is per-player `GameState`; whether
   group members fighting the same mob should share one grid is unresolved in code.

## Deferred / optional

- Fix the 7 baseline test failures (explicitly out of scope today) — then add vitest to the CI matrix.
- T1 cookie-session work, if the cloud session confirms it was intended as new functionality.