# Project Memory

## DungeonCaste repo (this workspace)
- Full React 19 + TS + Vite app (src/, server/, tests/, dist/); the "docs-only" note from the first
  session is stale. `npm run build` = `tsc --noEmit && vite build`; `npm start` = `node server/start.mjs`
  serving `dist/`. ~1290 tests, 68 files.
- **Test baseline: 10 failures are permanent** in `commands` (1), `faults` (1), `journey` (1),
  `midgaard` (2), `suggest` (4), `themes` (1). Verified identical on every branch — never treat them
  as regressions.
- Branch topology (all merged into local `main` at 6901473, not pushed): `battlefield-grid-commands`,
  `battlefield-terrain`, `tactical-battlefield-grid` were already ancestors of `battlefield-left-right`;
  only `battlefield-entry-side` + tag `keep-full-entry` needed real merges, conflicting solely on the
  `ensureBattlefield` signature and `BattlefieldState.entry`.
- **Entry-side placement is superseded**: `docs/remaining-work-plan.md` records the owner's 2026-12-12
  "won't do" (player always holds the left wall, `PLAYER_WALL`/`MONSTER_WALL` in `engine/battlefield.ts`)
  and PR #4 is closed; making it a rule again regresses the balance bot. `arrivalSide`/`arrivedFrom`
  survive as inert bookkeeping that `grid` prints.
- **Grid outlives a fight** (T1): `settleSpirit` marks `state.battlefield.spent`; every path that
  opens a fight must call `beginBattlefield(world, state, focus)` (squares a spent board) and never
  `ensureBattlefield` — `combatRound` is the one exception, it re-syncs per beat and must not reset.
- **The opening foe starts in reach** of the weapon in hand and the whole suite depends on it
  (royalSkills/combat/groups/battlefield). Moving it a square out = ~50 failures and readied skills
  whiffing on the opening beat. Fallen tokens stay via `unit.dying` (removed next beat); `unitAt`
  skips them so the square frees at once.
- `deck_of_fate_yaml_bundle.zip` = 29 YAML files: 12 court cards (jack/queen/king × 4 suits), 16 of 22 Arcana (missing 9 Hermit, 10 Wheel, 12 Hanged Man, 17 Star, 18 Moon, 22 Fool), and 1 Joker. Schema per court card: `card_id/title/suit/rank`, `world_perks[]`, `skills[]` (slot 1 aura, 2/3 at unlock_level 1 and 5, 4 at 32) each with `primitive`, `coefficient`, `tags_applied[]`, `aspect_a_mod`/`aspect_b_mod`, `sovereign_evolution_*`.
- Doc drift already present in `HANDOFF.md` itself: "139 rooms in 15 areas" vs "world.test.ts pins the location count (21)", and "931 tests across 53 files" vs "tests/ 504 tests". Treat counts as stale.
- **Icon art style is LOCKED (2026-12-18):** `docs/art-needed-command-icons.md` carries the canonical brief — graphite/charcoal hatching on flat `#161618`, 90–95% greyscale with ONE translucent watercolor splash per icon, mandatory amber-gold splash for any light source, bold 20–32 px silhouette at ~70% fill, no glow/frame/scenery/text. It supersedes the older `@basic_white_equip_style` light-ground look, so any new icon prompt must quote this block.
- Layout 3 (`mudCombat` on `Game`, session-only) walks the player into range via `mudReposition`/`wantedRange` in `src/engine/combat.ts`. `SkillRange` in `src/engine/battlefield.ts` is `melee1 | melee2 | ranged | adjacent-all | all-enemies | support-one | support-all | charge`. `melee1`/`adjacent-all` → 1, `melee2` → 1-2, `ranged` → 2+, everything else falls back to the readied weapon.

- **Check for staleness before fixing**: other sessions merge into `origin/main` on GitHub while
  this workspace sits behind it (was 9 commits behind on 2026-12-16 and re-fixed an already-fixed
  black-screen bug). Always `git fetch` and `git status -sb` first; `git reset --hard origin/main`
  is safe once `git rev-list --left-right --count origin/main...main` shows nothing unique.
- **Deploy recipe**: `npm run build` (writes `dist/`, embeds the commit) then
  `npm run link -- --public 12001 --realm 12002 --origins <public hosts>`; that one process owns the
  game server *and* the realm server (`node server/start.mjs` twice, ports 12001/12002). Restart by
  killing those PIDs and relaunching. Verify by md5-comparing `dist/assets/index-*.js` with the file
  served from the public URL. Realm data: `server-data/realm.json`, accounts `bryan`→`biff_handy`,
  `preview`→`tester`; each account's `characters` is a **list** of `[name, [chars]]`.
- `tests/faults.test.ts` ("leaves neither open when the second cannot be had") fails in this
  container because IPv6 `::1` is unavailable (`bind EADDRNOTAVAIL`) — environmental, not a bug.

## Cultural resources job search (recurring, every 2 days)
- Report files: `JOBS_<YYYY-MM-DD>.md` + `.html` in repo root; date is America/New_York.
- **ACRA**: use the WP REST API for dates and full bodies — `https://acra-crm.org/wp-json/wp/v2/posts?per_page=100&orderby=date&order=desc&_fields=id,date,link,title,content`. It returns the last ~100 posts (≈4 months) newest-first, which is enough to date-filter the whole 3-day window without fetching individual pages. The `/jobs/` listing is a Divi blog module with 6 pages (~259 posts) and no dates.
- **SWCA** careers are on iCIMS: `https://careers-swca.icims.com/jobs/search?ss=1&searchKeyword=<term>&in_iframe=1` returns server-rendered HTML. Without `in_iframe=1` it is an empty JS shell. Job detail pages embed JSON-LD with `datePosted`, `jobLocation`, `employmentType` — the only way to date-filter. Keywordless search returns all open reqs (~20).
- **TRC** careers: JSON at `https://careers.trccompanies.com/api/jobs?keywords=<term>&limit=100` (`jobs[].data` has title/city/state/posted_date/apply_url). Newest cultural req can be months stale; vary keywords (archaeologist, cultural resources, principal investigator, senior, historian).
- **groups.io ShovelBums message links redirect to an anti-bot `/probe` page for non-members**, so a message URL is not a verifiable 200 posting link — cite it only with a caveat, and check whether the employer's own careers site is reachable as a fallback (Harris Environmental's was not).
- **ICF** (Phenom) API returns HTTP 500 `"Tenant not identified"`; **Chronicle Heritage** openings sit in a Paycor/Newton iframe (`newton.newtonsoftware.com/career/iframe.action?clientId=…`) that is a JS shell; **Terracon** results are client-side; **Stantec** returns 403. All four are effectively unfetchable.
- **USAJOBS** must be skipped when `USAJOBS_API_KEY` is unset — do not scrape usajobs.gov as a substitute.
- Remotive / Jobicy / Himalayas never return cultural-resources roles; cheap but zero yield (Jobicy matches on the word "cultural" in descriptions are false positives).
- December runs are thin: a 3-day window can legitimately produce 1 match or zero across all sources.

## Playing the game in the browser (public check)
- A browser check needs page and socket on **one origin**. `allowedOrigin` only accepts
  `localhost`, `*.trycloudflare.com`, or hosts listed in `WATCHTOWER_ORIGINS`; otherwise the
  upgrade socket is destroyed and the client sits on "The game server is not answering"
  (a `wss://` probe from node returns 502). Dev vite on :12000 cannot reach the realm on
  :12001 because the runtime exposes each port under a different host name.
- Working recipe: `WATCHTOWER_PORT=12002 WATCHTOWER_ORIGINS=<public host> node server/start.mjs`
  (serves `dist/`), a raw TCP forwarder `12001 -> 12002`, then open the **work-2** host.
  Rebuild first (`npm run build`) — the realm serves whatever is in `dist/`.
- Throwaway login: `preview` / `previewpass`. Combat beats are 3.0s (2.5s/3.0s in Admin),
  so a tutorial fight is over in ~9s: screenshot immediately after clicking attack.
  Tutorial mobs are all weak (pillbug 15, roach 12, centipede 11 HP).
- Admin (operator) has beat pacing, announce, kick/ban, backups — no mob spawning, so a
  longer-lived board needs a tougher foe further in.

- **Field is 10x6** (cut from 10x12 on 2026-12-13 so a landscape phone gets 32px squares instead of 10px). Width stays 10 because width costs the player; the journey bot gives identical levels/deaths at 6 and 8 rows.
- **`server/start.mjs` runs the engine**: after editing src/engine, restart the realm process or the browser keeps showing old behaviour. The PWA also caches the bundle — bypass the service worker in any CDP harness.
- Board sizing uses `container-type: size` + `min(100cqw, 100cqh*cols/rows)` so cells stay square.

## Documentation conventions (DungeonCaste)
- `HANDOFF.md` is the living record; it drifts, so re-check its counts (rooms, tests, sw version) when
  touching it. Files with a date in the name (`docs/handoff-2026-12-14.md`) are snapshots: leave them.
- Under this vitest config `console.log` is swallowed; assert `expect({...}).toBe(null)` to see values.
- To count game data at an old commit: `git worktree add /tmp/old <sha>`, symlink `node_modules`, run
  a scratch test there, then `git worktree remove`.

## Environment quirks
- **The container clock can lag GitHub by days.** `date` said 2026-12-13 while GitHub said 2026-12-16.
  Fetch and compare `origin/main` before any time-windowed work; a rejected push means the remote moved.
- The realm is usually already running on 12002 (a restart fails with EADDRINUSE); it serves `dist/`
  live, so `npm run build` is enough to publish a change. Check `curl 127.0.0.1:12001/` for the asset
  hash to confirm the served build matches HEAD.
- After a container restart nothing is running: `npm run link -- --public 12001 --realm 12002
  --origins work-1-…,work-2-…` (nohup) starts the realm **and** the forwarder in one process, and
  `npm run dev` brings 12000 back locally. The playable link is always the **work-2** host; work-1
  stays 502 because vite binds loopback. Badge = `Build vNNN · <commit>` is the quick proof of what
  is live.
- Large `cat > file <<'EOF'` heredocs sometimes silently do not write (exit 0, no file). Use the file editor for long scripts.
- Today's clock reads 2026; live job data in this environment is dated 2026.
- **Vite must bind all interfaces in this runtime:** `npm run dev -- --host 0.0.0.0` (plain `vite` binds `localhost` and the public `work-1` host returns Bad Gateway).
- **The game server binds only `127.0.0.1`/`::1`** (`server/listen.ts` HOSTS), so a dev page that hardcodes `wss://<public-host>:12001` cannot reach it; use the production `npm run link` flow or a local proxy for end-to-end browser testing.
- **Battle board confinement (2026-12-17):** `ActionPanel` must only render `BattlefieldOverlay` through `boardSlot`; the old inline fallback let a transient missing slot paint the grid under the action tiles. `CombatEndBanner` dismissal also calls `closeBattlefield()`, which collects ground loot and clears the board so the grid cannot linger.
- **Classic MUD grid includes the radar:** `PanelWorkspace locked hidden={['stage']}` with CSS grid areas `hud/hud`, `log radar`, `exits actions`; the radar body passes `chrome={false}` in classic to avoid a duplicate header. Phone classic stacks at `max-width: 719px`.
- `npm test` is slow and may not exit promptly in this container; run affected files under `timeout` (e.g. `timeout 300 npx vitest run tests/faults.test.ts ...`) and use `npm run build` for the typecheck.
- **Solo browser checks:** the dev build exposes `?solo` (e.g. `https://work-1-.../?solo`) with "Play alone" / "New solo game"; production builds hide it. `npm run dev -- --host 0.0.0.0` is required.
- **Header compact breakpoint (2026-12-18):** `useCompactHeader()` and the CSS both use `(max-width: 959px), (orientation: landscape) and (max-height: 560px)`. Below it, Reset Layout / Inspector / Save move into `OptionsMenu`; title, vitals, purse, Options, Bug, Log out stay. Verified no overlap at 756px and 390px.

## Combat presentation session (2026-12-16)
- Vitest runs `environment: 'node'` (no jsdom/testing-library) and `testTimeout: 180_000`; the full suite takes >20 min (one fuzz/balance test spams "Boot-Sized Pillbug" output). Run targeted files; run the whole suite once.
- `node_modules` is missing in a fresh clone; `npm install` is needed before `npx vitest`/`tsc`, and without it `npx vitest` hangs while fetching.
- `BattlefieldOverlay` uses `createPortal`, which `react-dom/server` rejects, so no SSR smoke test for it — extract pure helpers (`src/components/battlefieldLoot.ts`) and test those.
- Dead `.crowd--combat` CSS: `game.css` ~747 and ~871-956 are commented out; inert `@media`/`[data-layout='2']` overrides remain, and `.crowd:not(.crowd--combat)` selectors must stay.
- One-Victory-per-encounter logic is pure in `src/app/encounter.ts` (`encounterStep`, `encounterSpoils`) with tests in `tests/encounter-victory.test.ts`.

## Google Cloud Run hosting (2026-12-17)
- Live at `https://dungeoncaste-mud.cloud.run`, GCP project `sigma-arc-2skhn`. The client version is `public/sw.js` `VERSION` (v181) — the cheapest way to confirm what is deployed.
- Cloud Run builds from the repo root with buildpacks; `Procfile` is `web: node scripts/preview-link.mjs --realm 12002`. `preview-link.mjs` listens on `$PORT` and raw-pipes TCP to the realm on `127.0.0.1:12002`, so the server's localhost-only bind still works in the container.
- `.gcloudignore` excludes `server-data/`, so the image ships **no realm file**. Durable state can only come from Firestore; lose that path and every cold start is an empty world.
- Firestore is opt-in via `WATCHTOWER_FIRESTORE_DB` (database id, e.g. `dungeoncaste-db`), plus optional `WATCHTOWER_FIRESTORE_PROJECT`. `server/firestore-store.ts` chunks the realm JSON into `realm_state/current` + `realm_chunks/<i>`; `firestore.rules` denies all client access.
- **No gcloud and no ADC in this sandbox** (metadata server unreachable), so revisions, images and env vars cannot be inspected. Verify from outside instead: `GET /sw.js` for VERSION, build the tree and compare `dist/assets/index-*.js` to the hash in the live HTML, and probe the socket origin guard (own origin stays open; a foreign origin is destroyed, surfacing as HTTP 503).
- **Version drift trap:** the Firestore store lives only on `feat/google-cloud-run-firestore` (PR #12). `main` has no `server/firestore-store.ts`, so a redeploy from main silently drops persistence.

## Action panel tiles (2026-12-18)
- `ActionPanel` renders every command (room actions, skills, stance, draughts, combat commands) through `ActionTiles` in `src/components/ActionPanel.tsx`; `useActionTileFit` (`src/components/useActionTileFit.ts`) sets `--action-cols`/`--action-tile` to the largest square that fits, capped at 112px.
- The `.action-tiles` rules live at the end of `src/styles/game.css`. The command panel/grid never scroll; icons are 75% of the tile (`calc(75% + 1.5 * var(--edge))` corrects for border-box), and labels sit over a bottom scrim.
- Phone layout (`max-width: 959px`) hides the duplicate `.stage-prose` in the command panel; container queries hide `.action-card__sub` at <=90px, hide draught status and tighten padding at <=48px, and shrink the font at <=38px so 35px tiles keep labels inside the tile.
- The docked command panel is min 18rem wide / 16rem tall; the floating panel uses `minWidth={420}` / `minHeight={460}`; `html/body/#root/.game` enforce 360x560 minimum.
- Pip card art is wired through `src/data/cardIcons.ts` (`pipCardSrc`) into `CardsPane` (waiting list + 4×9 active album), `CardPopup`, `InventoryPane` unused chips, and `Wares` scholar tokens; royal cards keep the generic/token faces.
