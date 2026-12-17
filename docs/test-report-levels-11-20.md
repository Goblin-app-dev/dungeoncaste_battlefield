# Test report: character levels 11–20

Date: 2026-12-17
Branch: `test/levels-11-20`
Scope: every area that covers levels 11–20, plus the first levels of the two areas that run past 20.
No game code, area data or balance was changed. New test scripts only.

## 1. Setup and the failures that were already there

| Step | Result |
|---|---|
| `npm install` | Already up to date. |
| `npx tsc --noEmit` | Clean, exit 0. |
| `npx vitest run` | 3 failing tests, all of them already known (below). |

Known failures, not counted as new in this report:

| Test | Failure |
|---|---|
| `tests/themes.test.ts > holds every colour in the game` | `expected [ '#4ade80', '#161618' ] to deeply equal []` — two colours are used that the theme list does not contain. |
| `tests/faults.test.ts > the server's two addresses > leaves neither open when the second cannot be had` | `listen EADDRNOTAVAIL: address not available ::1` — this container has no IPv6. Environment, not the game. |
| `tests/phase4.test.ts > never leads, cannot be attacked, and its name is taken` | `expected 'Combat initiated!' to contain 'do not see'` — a synthetic anomaly can be attacked by name. |

The full suite did not finish within 25 minutes on this machine: `tests/groups.test.ts` runs many separate 200 s simulations, `stats.test.ts` has a 66 s test and `journey.test.ts` 103 s. Both partial runs produced the same three failures, and every other file that reported passed.

## 2. Area list check

Every title in the brief exists with these levels in its file, and **there is no other area in the 11–20 range**. The full set of areas that overlap levels 11–20 is exactly the twelve named:

| Area | Levels in file | Rooms | Mob kinds | Bosses | Mini-bosses |
|---|---|---|---|---|---|
| Blizzard Pass | 9–12 | 26 | 8 | 1 | 1 |
| The Orc Enclave | 9–12 | 15 | 8 | 2 | 1 |
| Elemental Canyon | 11–16 | 55 | 36 | 1 | 9 |
| the old mines | 11–14 | 16 | 8 | 1 | 1 |
| Under Blizzard Pass | 12–16 | 70 | 14 | 1 | 2 |
| the dwarves | 13–16 | 11 | 7 | 1 | 1 |
| Redferne's Residence | 13–16 | 14 | 7 | 1 | 1 |
| Thalos | 15–18 | 12 | 7 | 1 | 1 |
| Tower of the Sorcerer | 15–18 | 13 | 8 | 1 | 1 |
| the city below | 17–20 | 12 | 10 | 1 | 1 |
| Gothic Temple | 18–22 | 16 | 10 | 1 | 2 |
| Keep of Mahn-Tor | 17–30 | 100 | 38 | 1 | 13 |

## 3. Summary

| Area | Rooms walked | Fights (won/lost) | Blocker | Major | Minor | Balance verdict |
|---|---|---|---|---|---|---|
| Blizzard Pass | 26 | 20 (19/1) | 0 | 0 | 1 | Too easy at 12; one normal mob spikes at 11. |
| The Orc Enclave | 15 | 12 (8/4) | 0 | 1 | 0 | Fine at 11–12 except the caged terror. |
| Elemental Canyon | 55 | 85 (77/8) | 0 | 1 | 0 | Brutal at 11, trivial at 16. |
| the old mines | 16 | 17 (15/2) | 0 | 1 | 0 | Too hard at 11, fine by 13. |
| Under Blizzard Pass | 70 | 30 (28/2) | 0 | 1 | 1 | Too hard at 12, trivial at 16; 41 rooms empty. |
| the dwarves | 11 | 11 (6/5) | 0 | 1 | 0 | Too hard at 13, fine by 15. |
| Redferne's Residence | 14 | 11 (11/0) | 0 | 1 | 0 | Too hard at 13, fine by 16. |
| Thalos | 12 | 11 (8/3) | 0 | 1 | 0 | Too hard at 15, fine by 17. |
| Tower of the Sorcerer | 13 | 12 (12/0) | 0 | 1 | 0 | Too hard at 15, fine by 17. |
| the city below | 12 | 12 (11/1) | 0 | 1 | 0 | Too hard at 17, acceptable by 19–20. |
| Gothic Temple | 16 | 15 (15/0) | 0 | 1 | 0 | Too hard at 18, still hard at 20. |
| Keep of Mahn-Tor | 100 | 70 (66/4) | 0 | 1 | 1 | Unplayable at its stated level 17; 0% median at 17, 19 and 20. |
| Global (all areas) | — | — | 0 | 2 | 2 | — |
| **Total** | **360** | **306 (276/30)** | **0** | **13** | **5** | |

The won/lost column is the `areas.play.ts` sweep. That character has area-top stats but no weapon and no skills, so its losses are not a difficulty signal; the balance tables in section 5 are.

## 4. Bugs

### 4.1 A failed pick can ruin a lock for good, and bashing is a ~100-command grind (major)

- Room: `drow-house`, object `house-chest`. Also possible on `altar-reliquary` (`drow-altar`) and `queens-coffer` (`gothic-sanctum`).
- Commands typed, seed 7:

  ```
  createGame({ seed: 7 }); state.locationId = 'drow-house'; state.character.skills.lockpicking = 20;
  > pick lock on chest
  ```

- Happened: `The pick snaps off inside Lacquered Chest. The lock is ruined.` State becomes `{"locked":true,"open":false,"lockDamaged":true}`. `pick lock` can never succeed again.
- Recovery: `attack chest` works but each landed blow does 1–3 damage against 65 hp. At seed 11 a level-20 character needed 30 swings (about 25% hit chance) to take the chest from 65 to 11 hp. That is roughly 100 commands for one chest.
- Should have happened: either the lock stays pickable, or a ruined lock can be forced in a few blows (or repaired). A 5% roll should not permanently deny a container.
- Likely file: `src/data/actions.ts:1143-1148` (the `critical-failure` branch sets `lockDamaged`), `src/engine/combat.ts:190` (`objectBlow` uses player damage but the object hit chance and hp make it slow).
- Note: my test character had `skills.lockpicking = 20` as a flat modifier, not training, so the 25% pick chance is not what a trained locksmith gets. The permanent-ruin rule and the slow bash are independent of that.

### 4.2 `list <keeper>` is parsed as `listen <keeper>` (minor)

- Room: `elemental-canyon-9203` (the elixir seller). Also any shop.
- Commands typed:

  ```
  > list vendor
  ```

- Happened: `The scale ticks once, though nothing is on it.` — the vendor's `listen` response. A bare `list` and `browse` do show the stock.
- Should have happened: the shop list, or a message that the keeper has nothing (but not a `listen` reply).
- Likely file: `src/engine/interpreter.ts:173` (`list: 'list'` is a meta word but only matched on the whole input at `:635`), and `:722` (`matchAbbreviatedAction` turns the first word `list` into `listen` and takes `vendor` as its target).

### 4.3 Phone combat layout: the action row covers the stage and the bottom nav covers the action row (major)

- Room: `mahn-tor-2399`, in combat with Belrak, at 390×844 (`WIDTH=390 HEIGHT=844 MOBILE=1 node scripts/browser-probe.mjs`), Chromium device emulation.
- Happened: the Attack / Consider / Flee row sits on top of the Stealth and Stance buttons, and the bottom navigation bar covers the lower half of the same row. Several controls cannot be read or tapped.
- Should have happened: the stage, the action row and the nav stack without overlap at phone width.
- Likely file: `src/styles/game.css:8680-8700` (`.action-panel--combat { min-height: 100%; justify-content: space-between; }`) and the phone block at `:3009-3055` (`.action-panel--combat { height: 100% }`), with no room reserved for the nav.

### 4.4 Phone header: tabs and credits are clipped (minor)

- Same 390×844 view, any room.
- Happened: the header reads `Invento…` / `Ma…` and `175 CR` is cut off at the right edge.
- Should have happened: tabs and credits fit, wrap, or scroll.
- Likely file: `src/styles/game.css`, the header/tab rules in the same phone media block.

### 4.5 Area-specific balance bugs

These are one finding per area; the numbers behind them are in section 5.

| Area | Monster id | Rank | Player level | Win % | Why it is a bug |
|---|---|---|---|---|---|
| Blizzard Pass | `blizzard-pass-yeti` | normal (12) | 11 | 18 | Harder than the area's boss (`rime-archon`, 30%). |
| The Orc Enclave | `caged-terror` | mini-boss (12) | 11 | 20 | A wall next to 90–100% normals. |
| Elemental Canyon | 9 mini-bosses | mini-boss (14–15) | 11 | 0 | The whole mini-boss tier is unbeatable at the bottom level. |
| the old mines | `tunnel-wurm` | boss (14) | 11 | 3 | Boss far outside the normals (18–57%). |
| Under Blizzard Pass | `blizzard-halls-riatha`, `blizzard-halls-storm-giant` | boss (15–16) | 12 | 0 | Two bosses at 0% while normals are 14%. |
| the dwarves | `dwarf-queen` | boss (16) | 13 | 0 | 0% against a 30% median. |
| Redferne's Residence | `redferne-host` | boss (16) | 13 | 5 | 5% against a 15% median. |
| Thalos | `thalos-garden-golem` | mini-boss (17) | 15 | 3 | 3% against a 23% median. |
| Tower of the Sorcerer | `sorcerer-tower-shazareth` | boss (18) | 15 | 0 | 0% against a 16% median. |
| the city below | `drow-champion` | **normal** (20) | 17 | 0 | A normal mob with boss strength; `temple-sentinel` (normal) is 3%. |
| Gothic Temple | `gorgon-queen` | boss (22) | 18 | 0 | 0% against a 12% median; `naga-brood-warden` (mini-boss) is also 0%. |
| Keep of Mahn-Tor | `mahn-tor-2309` and the rest of the first rooms | normal (21) | 17 | 0 | Level 20–23 mobs in a level-17 area; 0% median at 17, 19 and 20. |

Likely files: `src/data/areas/blizzard-pass.ts:259`, `src/data/areas/orcs.ts:553`, `src/data/areas/elemental-canyon.ts` (mini-boss spawns), `src/data/areas/mines.ts`, `src/data/areas/blizzard-halls.ts`, `src/data/areas/dwarves.ts`, `src/data/areas/redfernes-residence.ts`, `src/data/areas/thalos.ts`, `src/data/areas/sorcerer-tower.ts`, `src/data/areas/deepcity.ts:255,280`, `src/data/areas/gothic-temple.ts`, `src/data/areas/mahn-tor-keep.ts:524`.

### 4.6 What passed

- `areas.play.ts` over all twelve areas: no exit to nowhere, no one-way exit, every room has a way home, every object and monster can be examined, every monster can be attacked, and no `undefined`, `NaN`, `null` or `[object Object]` in any log line.
- `levels.play.ts`: 6 hidden things all revealed by the action the room offers, 57 doors all opened with a key or a pick, 4 shops list their stock, 23 topics all answered, 802 exit keywords all understood, no portal in range.
- The three containers that stayed locked in the sweep were hard (25%) or extreme locks with an untrained test character, not broken: the state stayed `locked: true, open: false` with the lock intact.

## 5. Balance

### 5.1 How it was measured

`RUNS=40 node scripts/play.mjs tests/report-balance-levels.ts` fights every non-training monster kind at the bottom, middle and top of its area's level range (clamped to 11–20), 40 seeds per fight, with `randomCharacter(level)`: level-appropriate random stats, level-appropriate gear from `dress()`, and the cards a character of that level would have. The fight is one `attack <shortName>` followed by plain rounds.

Caveats, so the numbers are read as a **lower bound** on a real player: no potions, no fleeing, no skill or royal-card use, no party, no elemental weakness except `fireVulnerable`. Gothic mobs weak to cold are fought at full strength.

### 5.2 By area and level

| Area | Player level | Kinds | Win % (median, min–max) | Beats | Health left | XP/fight | Coins/fight |
|---|---|---|---|---|---|---|---|
| The Orc Enclave | 11 | 8 | 72 (20–100) | 8.0 | 39% | 289 | 24 |
| The Orc Enclave | 12 | 8 | 90 (45–100) | 7.5 | 53% | 289 | 24 |
| the old mines | 11 | 8 | 16 (3–57) | 7.5 | 30% | 344 | 28 |
| the old mines | 13 | 8 | 72 (28–100) | 8.4 | 48% | 344 | 28 |
| the old mines | 14 | 8 | 89 (33–100) | 7.7 | 52% | 344 | 28 |
| the dwarves | 13 | 7 | 30 (0–57) | 8.4 | 27% | 385 | 32 |
| the dwarves | 15 | 7 | 88 (18–95) | 8.6 | 43% | 385 | 32 |
| the dwarves | 16 | 7 | 90 (45–100) | 7.5 | 62% | 385 | 32 |
| Thalos | 15 | 7 | 23 (3–60) | 8.1 | 33% | 440 | 36 |
| Thalos | 17 | 7 | 85 (18–100) | 8.9 | 45% | 440 | 36 |
| Thalos | 18 | 7 | 93 (50–100) | 8.3 | 55% | 440 | 36 |
| the city below | 17 | 10 | 9 (0–60) | 8.7 | 28% | 523 | 43 |
| the city below | 19 | 10 | 58 (13–95) | 8.9 | 36% | 523 | 43 |
| the city below | 20 | 10 | 78 (33–98) | 8.7 | 47% | 523 | 43 |
| Gothic Temple | 18 | 10 | 12 (0–53) | 8.6 | 26% | 550 | 45 |
| Gothic Temple | 19 | 10 | 38 (3–75) | 8.8 | 31% | 550 | 45 |
| Gothic Temple | 20 | 10 | 59 (3–90) | 8.7 | 36% | 550 | 45 |
| Keep of Mahn-Tor | 17 | 38 | 0 (0–55) | 5.2 | 0% | 688 | 57 |
| Keep of Mahn-Tor | 19 | 38 | 0 (0–95) | 6.2 | 0% | 688 | 57 |
| Keep of Mahn-Tor | 20 | 38 | 0 (0–98) | 6.4 | 0% | 688 | 57 |
| Tower of the Sorcerer | 15 | 8 | 16 (0–63) | 7.8 | 30% | 454 | 38 |
| Tower of the Sorcerer | 17 | 8 | 70 (20–95) | 8.4 | 39% | 454 | 38 |
| Tower of the Sorcerer | 18 | 8 | 85 (48–98) | 7.8 | 52% | 454 | 38 |
| Redferne's Residence | 13 | 7 | 15 (3–63) | 7.8 | 38% | 413 | 34 |
| Redferne's Residence | 15 | 7 | 53 (30–98) | 8.2 | 42% | 413 | 34 |
| Redferne's Residence | 16 | 7 | 83 (48–100) | 8.6 | 43% | 413 | 34 |
| Elemental Canyon | 11 | 36 | 12 (0–73) | 7.3 | 32% | 358 | 30 |
| Elemental Canyon | 14 | 36 | 90 (20–100) | 6.8 | 52% | 358 | 30 |
| Elemental Canyon | 16 | 36 | 100 (75–100) | 5.5 | 71% | 358 | 30 |
| Blizzard Pass | 11 | 8 | 74 (18–93) | 7.5 | 47% | 275 | 23 |
| Blizzard Pass | 12 | 8 | 92 (33–100) | 7.2 | 56% | 275 | 23 |
| Under Blizzard Pass | 12 | 14 | 14 (0–65) | 7.6 | 25% | 372 | 31 |
| Under Blizzard Pass | 14 | 14 | 62 (8–98) | 8.2 | 43% | 372 | 31 |
| Under Blizzard Pass | 16 | 14 | 98 (43–100) | 7.3 | 62% | 372 | 31 |

The Keep's 0% median is not one bad monster: it includes 25 kinds above level 20 that a level-20 character cannot beat. At player 20 the best Keep fights are 98% (`mahn-tor-2300`, normal 20), 55% (`mahn-tor-2306`, mini-boss 20), 35% (`mahn-tor-2318`, mini-boss 20) and 23% (`mahn-tor-2309`, normal 21).

### 5.3 The shape of the curve

- **Every area is a cliff at the bottom and a walkover at the top.** Median win rate goes from 9–30% at the area's lowest level to 78–100% at its highest. Entering an area at the level printed on it is a losing proposition with realistic gear; two levels later it is trivial.
- **Fights are short.** 5.2–8.9 beats per fight everywhere. Length is not the problem; the hit/damage maths is.
- **XP and coins are flat per monster kind**, not per player level (289 XP / 24 coins at Orc Enclave 11 and 12; 688 / 57 across the Keep). Because the top of an area is 90–100% win with 50–70% health left, farming the top is both safe and well paid.
- **Mini-bosses are harder than bosses.** Across all areas: mini-boss median 8% win (100 fights), boss median 19% (36 fights). Examples: `caged-terror` (mini) 20% vs `orc-chief` (boss) 50% at 11; `naga-brood-warden` (mini) 0% vs `gorgon-queen` (boss) 0% at 18, with the abbess (mini) at 3%.

### 5.4 Too easy

At the top of the range, with health left after the win:

| Area | Level | Win % | Health left | Note |
|---|---|---|---|---|
| Elemental Canyon | 16 | 100 (75–100) | 71% | 36 kinds, none threatening. |
| Under Blizzard Pass | 16 | 98 (43–100) | 62% | Only `riatha` and the storm giant resist. |
| Blizzard Pass | 12 | 92 (33–100) | 56% | |
| Thalos | 18 | 93 (50–100) | 55% | |
| the dwarves | 16 | 90 (45–100) | 62% | |
| the old mines | 14 | 89 (33–100) | 52% | |
| Orc Enclave | 12 | 90 (45–100) | 53% | |
| the city below | 20 | 78 (33–98) | 47% | Acceptable at the cap, thin below. |
| Gothic Temple | 20 | 59 (3–90) | 36% | Still dangerous, as a 18–22 area should be. |

### 5.5 Too little to fight, by level

| Player level | Kinds within 1 level | Bosses + mini-bosses | Areas available |
|---|---|---|---|
| 11 | 35 | 5 | 5 |
| 12 | 47 | 8 | 7 |
| 13 | 52 | 11 | 7 |
| 14 | 48 | 14 | 7 |
| 15 | 39 | 15 | 7 |
| 16 | 34 | 14 | 8 |
| 17 | 28 | 9 | 8 |
| 18 | 27 | 7 | 5 |
| 19 | 25 | 5 | 5 |
| 20 | 22 | 5 | 3 |

Level 20 is the thin one: 22 kinds, 3 areas, and only `the city below` (17–20) is at level. Gothic (18–22) and the Keep (17–30) are above it. Levels 18–19 drop to five areas because the 11–16 areas are more than one level behind; at 20 Thalos and the Tower also drop out, leaving three.

Empty rooms (no monster spawn at all): Under Blizzard Pass 41/70, Keep of Mahn-Tor 30/100, Blizzard Pass 9/26, Elemental Canyon 4/55, Redferne 3/14, Orc Enclave 3/15, Gothic 2/16, Tower 2/13, the old mines 1/16, Thalos 1/12.

## 6. Missing pictures and content

`tests/report-content.ts` compares every room and monster kind against `public/images/`. A stand-in (`roomLike`, `STAND_INS`) counts as missing.

| Area | Rooms with no own picture | Monster kinds with no own picture |
|---|---|---|
| Blizzard Pass | 26/26 | 8 |
| The Orc Enclave | 2/15 | 0 |
| Elemental Canyon | 55/55 | 36 |
| the old mines | 5/16 | 0 |
| Under Blizzard Pass | 70/70 | 14 |
| the dwarves | 11/11 | 0 |
| Redferne's Residence | 14/14 | 7 |
| Thalos | 12/12 | 0 |
| Tower of the Sorcerer | 13/13 | 8 |
| the city below | 12/12 | 0 |
| Gothic Temple | 4/16 | 9 |
| Keep of Mahn-Tor | 100/100 | 38 |
| **Total** | **324/360 (90%)** | **120/161 (75%)** |

Only three areas have any room art of their own: Orc Enclave (13/15), the old mines (11/16) and Gothic Temple (12/16). Nine of twelve areas show a stand-in in every room.

### 6.1 Gear with no numbers

24 items dropped by monsters in range have no damage, armour, bonus, stats, powers, soak or evasion (consumables and keys excluded):

- the dwarves: `surgeons-hammer` (weapon, 9), `guests-cloak` (neck, 15)
- Keep of Mahn-Tor: `mahn-tor-2346` (body, 20, "A suit of ethereal plate"), `mahn-tor-2347` (head, 20, "An ethereal helm"), `mahn-tor-2348` (weapon, 20, "An ethereal blade"), `mahn-tor-2349` (trinket, 20, "A willow branch"), `mahn-tor-2362` (weapon, 24, "A Kopesh Sword")
- Tower of the Sorcerer: `sorcerer-tower-ring` (ring, 16, named only "Ring")
- Elemental Canyon: `elemental-canyon-9211` (neck, 13), `9212` (wrist, 13), `9213` (arms, 13), `9214` (legs, 13), `9215` (trinket, 11), `9216` (trinket, 12), `9217` (trinket, 11), `9218` (trinket, 11), `9219` (trinket, 11), `9220` (weapon, 11), `9221` (trinket, 11), `9222` (trinket, 12), `9226` (weapon, 14), `9230` (weapon, 13), `9232` (weapon, 13), `9233` (weapon, 12)

The level-20 ethereal set and the 24th-level Kopesh are the worst of these: a boss drops equipment that does nothing. The Elemental Canyon weapons are the same for a whole tier.

### 6.2 Descriptions

Every monster description in the twelve areas is at least 40 characters, and no shopkeeper or person is missing a picture or stand-in. No thin descriptions were found.

### 6.3 Full lists

<details>
<summary>Room and monster ids with no own picture (click)</summary>

**The Orc Enclave** — rooms without their own picture (2): `orc-shrine`, `orc-crawlway`.

**the old mines** — rooms without their own picture (5): `mine-camp`, `mine-gallery`, `mine-sump`, `mine-powder`, `mine-seam`.

**the dwarves** — rooms without their own picture (11): `dwarf-gate`, `dwarf-inside`, `dwarf-store`, `dwarf-road`, `dwarf-hospital`, `dwarf-barracks`, `dwarf-path`, `dwarf-castle-door`, `dwarf-cellar`, `dwarf-castle`, `dwarf-queen`.

**Thalos** — rooms without their own picture (12): `desert-road`, `desert-oasis`, `thalos-gate`, `thalos-street`, `thalos-hall`, `thalos-garden`, `thalos-temple`, `thalos-bath`, `thalos-market`, `thalos-tavern`, `thalos-alley`, `thalos-tower`.

**the city below** — rooms without their own picture (12): `drow-entrance`, `drow-street`, `drow-slaves`, `drow-house`, `drow-square`, `drow-hall`, `drow-temple-door`, `drow-hallway`, `drow-mist`, `drow-stair`, `drow-chamber`, `drow-altar`.

**Gothic Temple** — rooms without their own picture (4): `gothic-winter-cell`, `gothic-crypt`, `gothic-hatchery`, `gothic-sanctum`.

Monster kinds without their own picture (9): `naga-acolyte`, `veiled-medusa`, `naga-hatchling`, `naga-temple-guard`, `medusa-archer`, `gorgon-abbess`, `medusa-sculptor`, `naga-brood-warden`, `gorgon-queen`.

**Keep of Mahn-Tor (17-30, 100 rooms)** — rooms without their own picture (100): `mahn-tor-2300`, `mahn-tor-2301`, `mahn-tor-2302`, `mahn-tor-2304`, `mahn-tor-2303`, `mahn-tor-2305`, `mahn-tor-2309`, `mahn-tor-2327`, `mahn-tor-2306`, `mahn-tor-2308`, `mahn-tor-2328`, `mahn-tor-2307`, `mahn-tor-2329`, `mahn-tor-2310`, `mahn-tor-2330`, `mahn-tor-2312`, `mahn-tor-2314`, `mahn-tor-2311`, `mahn-tor-2331`, `mahn-tor-2315`, `mahn-tor-2318`, `mahn-tor-2313`, `mahn-tor-2335`, `mahn-tor-2316`, `mahn-tor-2319`, `mahn-tor-2317`, `mahn-tor-2321`, `mahn-tor-2332`, `mahn-tor-2333`, `mahn-tor-2337`, `mahn-tor-2320`, `mahn-tor-2322`, `mahn-tor-2323`, `mahn-tor-2324`, `mahn-tor-2325`, `mahn-tor-2326`, `mahn-tor-2334`, `mahn-tor-2336`, `mahn-tor-2338`, `mahn-tor-2339`, `mahn-tor-2340`, `mahn-tor-2341`, `mahn-tor-2342`, `mahn-tor-2343`, `mahn-tor-2344`, `mahn-tor-2345`, `mahn-tor-2346`, `mahn-tor-2347`, `mahn-tor-2348`, `mahn-tor-2349`, `mahn-tor-2350`, `mahn-tor-2353`, `mahn-tor-2351`, `mahn-tor-2352`, `mahn-tor-2354`, `mahn-tor-2355`, `mahn-tor-2356`, `mahn-tor-2357`, `mahn-tor-2358`, `mahn-tor-2359`, `mahn-tor-2360`, `mahn-tor-2361`, `mahn-tor-2362`, `mahn-tor-2364`, `mahn-tor-2363`, `mahn-tor-2365`, `mahn-tor-2366`, `mahn-tor-2367`, `mahn-tor-2368`, `mahn-tor-2369`, `mahn-tor-2370`, `mahn-tor-2371`, `mahn-tor-2375`, `mahn-tor-2377`, `mahn-tor-2376`, `mahn-tor-2378`, `mahn-tor-2379`, `mahn-tor-2380`, `mahn-tor-2381`, `mahn-tor-2382`, `mahn-tor-2383`, `mahn-tor-2384`, `mahn-tor-2385`, `mahn-tor-2386`, `mahn-tor-2393`, `mahn-tor-2395`, `mahn-tor-2396`, `mahn-tor-2387`, `mahn-tor-2388`, `mahn-tor-2389`, `mahn-tor-2392`, `mahn-tor-2397`, `mahn-tor-2372`, `mahn-tor-2373`, `mahn-tor-2374`, `mahn-tor-2399`, `mahn-tor-2390`, `mahn-tor-2391`, `mahn-tor-2394`, `mahn-tor-2398`.

Monster kinds without their own picture (38): `mahn-tor-dusk-stalker`, `mahn-tor-hill-ogre`, `mahn-tor-bog-lurker`, `mahn-tor-2300`, `mahn-tor-cliff-harpy`, `mahn-tor-2304`, `mahn-tor-2303`, `mahn-tor-2301`, `mahn-tor-mist-matron`, `mahn-tor-2302`, `mahn-tor-2305`, `mahn-tor-2306`, `mahn-tor-2309`, `mahn-tor-2308`, `mahn-tor-2307`, `mahn-tor-2310`, `mahn-tor-2311`, `mahn-tor-2312`, `mahn-tor-2314`, `mahn-tor-2313`, `mahn-tor-2316`, `mahn-tor-2315`, `mahn-tor-2317`, `mahn-tor-2318`, `mahn-tor-2319`, `mahn-tor-2320`, `mahn-tor-2321`, `mahn-tor-2323`, `mahn-tor-2333`, `mahn-tor-2324`, `mahn-tor-2325`, `mahn-tor-2326`, `mahn-tor-2327`, `mahn-tor-2331`, `mahn-tor-2329`, `mahn-tor-2328`, `mahn-tor-2330`, `mahn-tor-2332`.

**Tower of the Sorcerer** — rooms without their own picture (13): `sorcerer-tower-base`, `sorcerer-tower-black`, `sorcerer-tower-candle`, `sorcerer-tower-scroll`, `sorcerer-tower-potion`, `sorcerer-tower-spell`, `sorcerer-tower-magical`, `sorcerer-tower-wraith`, `sorcerer-tower-levitation`, `sorcerer-tower-ante`, `sorcerer-tower-sorcerer`, `sorcerer-tower-ledge`, `sorcerer-tower-treasure`.

Monster kinds without their own picture (8): `sorcerer-apprentice`, `sorcerer-candle-wisp`, `sorcerer-phial-imp`, `sorcerer-misfire`, `sorcerer-tower-wraith`, `sorcerer-spark-sentinel`, `sorcerer-tower-shazareth`, `sorcerer-tower-cat`.

**Redferne's Residence** — rooms without their own picture (14): `redfernes-residence-7900`, `-7901`, `-7918`, `-7904`, `-7910`, `-7902`, `-7909`, `-7906`, `-7913`, `-7905`, `-7911`, `-7907`, `-7908`, `-7912`.

Monster kinds without their own picture (7): `redfernes-residence-7900`, `redferne-hall-armour`, `redferne-hoard-keeper`, `redferne-portrait-shade`, `redferne-larder-rat`, `redferne-pen-thing`, `redferne-host`.

**Elemental Canyon (11-16, 55 rooms)** — rooms without their own picture (55): `elemental-canyon-9201`, `elemental-canyon-9202`, `elemental-canyon-9203`, `elemental-canyon-9204`, `elemental-canyon-9205`, `elemental-canyon-9206`, `elemental-canyon-9207`, `elemental-canyon-9209`, `elemental-canyon-9208`, `elemental-canyon-9210`, `elemental-canyon-9211`, `elemental-canyon-9212`, `elemental-canyon-9213`, `elemental-canyon-9214`, `elemental-canyon-9215`, `elemental-canyon-9216`, `elemental-canyon-9217`, `elemental-canyon-9218`, `elemental-canyon-9219`, `elemental-canyon-9237`, `elemental-canyon-9238`, `elemental-canyon-9228`, `elemental-canyon-9229`, `elemental-canyon-9230`, `elemental-canyon-9220`, `elemental-canyon-9221`, `elemental-canyon-9223`, `elemental-canyon-9222`, `elemental-canyon-9253`, `elemental-canyon-9254`, `elemental-canyon-9255`, `elemental-canyon-9224`, `elemental-canyon-9225`, `elemental-canyon-9226`, `elemental-canyon-9227`, `elemental-canyon-9231`, `elemental-canyon-9232`, `elemental-canyon-9233`, `elemental-canyon-9234`, `elemental-canyon-9235`, `elemental-canyon-9236`, `elemental-canyon-9242`, `elemental-canyon-9245`, `elemental-canyon-9246`, `elemental-canyon-9247`, `elemental-canyon-9248`, `elemental-canyon-9249`, `elemental-canyon-9250`, `elemental-canyon-9251`, `elemental-canyon-9252`, `elemental-canyon-9256`, `elemental-canyon-9257`, `elemental-canyon-9258`, `elemental-canyon-9259`, `elemental-canyon-9260`.

Monster kinds without their own picture (36): `elemental-canyon-9201`, `-9236`, `-9202`, `-9205`, `-9204`, `-9232`, `-9203`, `-9223`, `-9231`, `-9206`, `-9216`, `-9222`, `-9207`, `-9233`, `-9220`, `-9226`, `-9219`, `-9234`, `-9214`, `-9217`, `-9224`, `-9227`, `-9221`, `elemental-dragon`, `-9229`, `-9208`, `-9228`, `-9212`, `-9215`, `-9209`, `-9218`, `-9235`, `-9211`, `-9225`, `-9230`, `-9210`.

**Blizzard Pass** — rooms without their own picture (26): `blizzard-pass-pass`, `-blizzard`, `-gate`, `-crevasse`, `-bottom`, `-elemental`, `-pass2`, `-n-pass`, `-pass3`, `-ravine`, `-snow-temple`, `-s-pass`, `-e-pass`, `-valley`, `-bridge`, `-stream`, `-woods`, `-waterfall`, `-r-land`, `-grassy`, `-shady`, `-woods2`, `-woods3`, `-store`, `-training`, `-practice`.

Monster kinds without their own picture (8): `ice-stalker`, `frost-wraith`, `crevasse-golem`, `rime-archon`, `blizzard-pass-yeti`, `vale-prowler`, `blizzard-pass-seamas`, `orc-forager`.

**Under Blizzard Pass (12-16, 70 rooms)** — rooms without their own picture (70): `blizzard-halls-window`, `blizzard-halls-treravine`, `blizzard-halls-pasture`, `blizzard-halls-hut`, `blizzard-halls-chamber`, `blizzard-halls-gloomy`, `blizzard-halls-passage`, `blizzard-halls-stonewalled`, `blizzard-halls-robing`, `blizzard-halls-dark`, `blizzard-halls-corridor`, `blizzard-halls-storage`, `blizzard-halls-pentacle`, `blizzard-halls-crypt`, `blizzard-halls-entrance`, `blizzard-halls-library`, `blizzard-halls-large-cavern`, `blizzard-halls-well`, `blizzard-halls-secret-chamber`, `blizzard-halls-pillared`, `blizzard-halls-rune-cave`, `blizzard-halls-lava-cavern`, `blizzard-halls-lava-path`, `blizzard-halls-lava-bank`, `blizzard-halls-secret`, `blizzard-halls-ruined`, `blizzard-halls-under-ruined`, `blizzard-halls-catacomb-south`, `blizzard-halls-catacomb-cross`, `blizzard-halls-catacomb-end`, `blizzard-halls-priests`, `blizzard-halls-landing`, `blizzard-halls-shattered`, `blizzard-halls-narrow`, `blizzard-halls-rest-chamber`, `blizzard-halls-dark-cave`, `blizzard-halls-shadowy`, `blizzard-halls-laboratory`, `blizzard-halls-limestone`, `blizzard-halls-moldy`, `blizzard-halls-dungeon`, `blizzard-halls-dark-chamber`, `blizzard-halls-messy`, `blizzard-halls-stone-cell`, `blizzard-halls-fissure`, `blizzard-halls-narrow-ledge`, `blizzard-halls-fissure-bottom`, `blizzard-halls-crack`, `blizzard-halls-gallery`, `blizzard-halls-guard-west`, `blizzard-halls-guard-east`, `blizzard-halls-flickering`, `blizzard-halls-huge-cavern`, `blizzard-halls-rocky`, `blizzard-halls-canyon`, `blizzard-halls-rocky-canyon`, `blizzard-halls-damp`, `blizzard-halls-slime-pit`, `blizzard-halls-fan-hall`, `blizzard-halls-grille-room`, `blizzard-halls-treasure`, `blizzard-halls-throne`, `blizzard-halls-rough`, `blizzard-halls-glittering`, `blizzard-halls-fire-gate`, `blizzard-halls-hall-of-fire`, `blizzard-halls-lava-ledge`, `blizzard-halls-south-ledge`, `blizzard-halls-temple`, `blizzard-halls-workroom`.

Monster kinds without their own picture (14): `blizzard-halls-hermit`, `-gargoyle`, `-zombie-guard`, `-ghoul`, `-figure`, `-bookworm`, `-salamander`, `-bone-priest`, `-bone-digger`, `-prisoner`, `-slime`, `-ogre`, `-storm-giant`, `-riatha`.

</details>

## 7. Quests

`MAX_LEVEL=20 node scripts/play.mjs tests/quests.play.ts` reports **every quest paid; none failed** (21 quests up to level 20). The harness uses a very strong character (quest level + 8, attributes 12 + level, hp 80 + 15 × level), so this proves the objectives and the altar claim work, not that a real character can do them at level.

No quest was unpaid, so there is no failure list to give.

## 8. Full lives

`npx vitest run tests/journey.test.ts` passes 5/5 in 103 s: every room reachable from the fountain and back, at least two kinds of monster at each level, and three seeded typed walks to level 20. **No character got stuck.** The test uses a scripted route, so it does not prove a player can survive every fight, only that the world is connected and the level curve is reachable.

## 9. Browser spot-checks

`npm run dev -- --host 0.0.0.0` (port 12000), Chromium, 1440×900 desktop and 390×844 phone. One to three rooms per area were captured; three (`drow-altar` desktop and phone, `mahn-tor-2399` phone, `blizzard-pass-snow-temple` phone) were reviewed closely, the rest only for obvious clipping or missing text.

- **Desktop (1440×900):** layout, room text, exits and the radar are clean in all sampled rooms (`drow-altar`, `mahn-tor-2399`, `blizzard-pass-snow-temple`). In combat the battlefield fills the action panel correctly and the hotbar sits below it.
- **Phone (390×844):** room text and radar are readable, but every combat room shows the overlap in 4.3 (stage covered by the action row, action row covered by the nav). The header clipping in 4.4 is present in and out of combat.
- No `undefined`, `NaN`, `null` or `[object Object]` appeared in any sampled page.

## 10. What was not tested

- Levels 21–30 of Gothic Temple and the Keep of Mahn-Tor (out of scope, as instructed). The Keep's 25 kinds above level 20 were only measured as losses for a level-20 character.
- Lock-picking as a **trained** character. The sweep used flat `skills.lockpicking = 20` and one attempt per lock, so it cannot say whether the extreme locks are fair; it only reproduces the ruin rule.
- Traps beyond one `search` + `disarm`; no test of what a sprung trap does to health or gear.
- Shops: `list`, one `buy`, `browse`, `value`. No selling, haggling or stock refresh.
- People: the first topic only, not every topic; no `give`, `recruit`, `follow` or `dismiss` in these areas.
- Portals: none of the twelve areas has one (`portals=0`), so portal travel is untested here.
- Group play, PvP, arena, chat, mail, banking.
- Save/load and IndexedDB persistence across a reload.
- Audio, reduced motion, screen-reader labels, keyboard-only play.
- Real phone hardware; only Chromium device emulation.
- Balance with potions, fleeing, skills, royal cards or a party. The tables are a lower bound.
- The final `npx vitest run` totals: the run was still inside `groups.test.ts` after 25 minutes when this report was written. The three known failures are the only failures seen in either run; `groups.test.ts` itself had passed its earlier cases.

## 11. Decisions that are yours

These are rules and balance calls, not bugs. Each one is listed with the evidence, not a recommendation.

1. **Permanent lock ruin.** Should one 5% roll be able to destroy a container's lock for good? If yes, should bashing a 65 hp chest with 1–3 damage per blow stay as it is (about 100 commands)?
2. **What `levels` means.** The printed range is treated as the *monster* range, so entering at the low number is a 9–30% win rate. Should the low number mean "safe to enter" instead, with the mobs shifted down one or two levels?
3. **Mini-boss vs boss.** Mini-bosses currently win less often than bosses (8% vs 19% median). Should mini-bosses be a step below bosses everywhere?
4. **Normal mobs with boss numbers.** `drow-champion` (normal, 20) and `temple-sentinel` (normal, 20) are 0–3% at level 17. Keep them as optional dangers, or lower them?
5. **Keep entry.** The Keep is labelled 17 but its first rooms hold level 20–23 mobs. Should the first third be re-levelled to 17–20, or should the area be labelled 20+?
6. **Pay at the top of an area.** Fights at the top are 90–100% wins with 50–70% health left and still pay the same XP and coins. Should XP taper with the level gap (it already tapers below the mob, not above)?
7. **Level 20 content.** One at-level area (`the city below`) and 22 kinds. Is that enough before the 21+ Keep, or does 20 need another area?
8. **Stand-in art.** 324 of 360 rooms and 120 of 161 monster kinds have no picture of their own. Is that acceptable for now, or is room art a required part of "finished"?
9. **Gear with no numbers.** The level-20 ethereal set, the 24th-level Kopesh and 16 Elemental Canyon weapons and trinkets have no stats. Are they meant to be cosmetic, or are the numbers missing?
10. **`list <keeper>`.** Should `list vendor` open the shop list, or is `list` alone the intended command?
11. **Phone combat layout.** Should the hotbar be sticky over the stage (and the stage shrink), or should the whole panel scroll with the nav outside it?
