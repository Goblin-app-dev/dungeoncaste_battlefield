# To-do list

Last updated 2026-12-16. The order of the larger work is in `design-plan.md`. The owner picks; the owner decides game rules.
## Next (from the layout work, v172)

- [ ] **One test fails, and did before this work:** `tests/monster-types.test.ts`, "waxen-echo: expected 2 to be greater than or equal to 3".
      The Weeping Warrens boss (v150) has two skills where a boss of its level should have three. Until it is fixed, `scripts/publish/deploy.sh` stops at the tests.
      Two more fail beside it, both in `docs/plan-test-baseline.md` with the cause and the patch: the IPv6 bind in `tests/faults.test.ts` and one assertion in `tests/phase4.test.ts`.
- [ ] **Play both layouts in a real group.** They were checked alone: not with group members, other players in the room, or six
      Royal skills locked in. Watch the skill tiles, and the party portraits in Layout 2.
- [ ] **Number keys (owner decides).** They still work, but follow the old order and not the order the tiles now stand in. Match them
      to the tiles, or drop them?
- [ ] **Empty side column (Layout 2).** With both the radar and the commands floating, the column stays blank. It could give its width
      to the picture.
- [ ] **Radar as its own window in Layout 1**, if the owner wants it. It is part of the log there.

## Completed (ready to commit)

- [x] **Screen-space layout**: full-width layout, persistent `ActionPanel` (skills + merged room actions), unified 2D-resizable Story & Battle scroll on the right, persistent top-left player portrait (double-click for Character menu), Help moved to the Exits row.

---

## Phase 1 — Live Bug-Log Fixes, Tactical Combat Pacing & Portrait HUD

### Bug-log fixes & core rules
- [x] **Fix training dungeon exit (`calib-vestibule` → `temple-altar`)**: `enter gate` / `go gate` now follows linked visible exits instead of failing on the gate feature object.
- [x] **Restore healing draughts & remove eating miniatures**: added mending draughts (`thin-draught` through `last-draught`) back to Pell's shop alongside `clear-draught`, added 1-click HP/SP draught buttons in combat, and removed eating miniatures from combat, commands, `autodrink`, inventory UI, and help.
- [x] **Fix giving money & items (`give`) + tune card/royal drop rates**: `give` works both grouped and ungrouped (`give 50 to bob`, `give bob 50`, `give 50 cr bob`, `give all cr to bob`), normal pip card drops reduced (`1%` training / `4%` normal / `30%` mini-boss / `100%` boss), and bosses now have a `65%` chance (`35%` mini-boss) to drop a royal card.
- [x] **Fix phantom `look hare` hint**: fixed `server/realm.ts` stale mob keys in `mobsFor`/`lend` and removed redundant `look <mob>` hint chips from `App.tsx`.
- [x] **Allow `group invite <synthetic>`**: inviting a Synthetic Anomaly in the room routes directly to `recruit`.
- [x] **Toggleable `stealth` command**: `stealth` / `hide` / `sneak` toggles stealth on/off with heavy-armour guard, `affects` readout, and an ActionPanel toggle chip.
- [x] **Allow wearing two rings**: expanded equipment to `ring` (left ring) and `ring2` (right ring) with clean save migration and dual-ring `wear`/`remove`/`compare`.

### Tactical combat pacing & combat-first HUD
- [x] **Decoupled combat beat with live `2.5s` / `3.0s` toggle**: kept `1.5s` world ticks (`worldBeat`) for rest/search/travel, decoupled synced combat rounds (`combatBeat`) with live keeper `combatbeat 2.5` / `combatbeat 3.0` command & AdminMenu toggle, synced via `company.combatBeatMs` & `nextCombatAt`.
- [x] **Visible Next Beat countdown bar + editable queued action**: live `BeatTimer` countdown bar at the top of combat `ActionPanel`, swappable queued skills/draughts, and `cancel` command + `[× Cancel]` button.
- [x] **1-beat enemy skill telegraphs**: deterministic `peekMobSkill` telegraph (`⚠ <Skill>`) displayed on mob portraits one beat ahead of special attacks.
- [x] **Combat-first contextual `ActionPanel` + Diablo/PoE Draught Belt**: zero-scroll Royal Skills hotbar (`1`–`6` hotkeys, spirit cost, cooldown badge) + dedicated 1-click HP & SP Draught flask buttons + Aspects strip (clickable out of combat, live active readout in combat), compact Survive & Target cards below.

### Portrait HUD & immediate feedback
- [x] **Leader badge & idle HP bars on party portraits**: `★ Leader` badge and HP gauges shown on top-left party portraits; redundant nearby group list removed from `CompanyBar` (retaining compact away-member readout).
- [x] **Status / debuff & aggro badges on portraits**: status/debuff pills (`Stealth`/`Unseen`, `Ward`, `Bolstered`, `Veng`, `Tether`, `Fed`, `Bleed`, `Burn`, `Chill`, `Sunder`, `Rooted`, `Silenced`, `Marked`, `Prone`) with tooltips and `→ Target` aggro indicator on mob portraits.
- [x] **Floating damage/heal numbers, HP drain trails & low-HP pulse**: floating `-N`/`+N` numbers on portraits, smooth `Gauge` HP drain trails, and subtle `<25%` HP border pulse (all using `themes.css` tokens and respecting `prefers-reduced-motion`).
- [x] **Unspent-points & new-card badge dots**: pulsing `--signal` dot on player portrait and count badges on Character/Skills/Cards tabs.
- [x] **Slim live progress bar + `[Stop]`** for Resting, Searching, and Traveling above the command box.

---

## Phase 2 — "Etched Terminal Fantasy" UI Theme, All 5 Character Menu Tabs & Diablo/PoE Drag-First Loot

### UI theme & non-blocking Character Menu shell
- [x] **Define & apply "Etched Terminal Fantasy" UI theme** in `docs/art-direction.md` and `src/styles/game.css`: layered cool slate surfaces, crisp double-line etched frames, uppercase `JetBrains Mono` headers & tables, custom monochrome SVG icon set (`src/components/Icons.tsx`), and `--signal` selection highlights (WCAG AA green across Midnight, Daylight, and High Contrast; zero sepia).
- [x] **Non-blocking Character Menu**: docked below Room Art (no modal backdrop over portraits) so player/party portraits stay visible and directly droppable while browsing Tabs 1–5; closes on `Escape` or `×`.

### All 5 Character Menu tabs
- [x] **Tab 1 (Character)**: Portrait/Identity, Attributes, always-expanded **Offence & Defence** (+ spirit, bonuses, stealth/armour penalty), **Aspects** section, Auto settings, and **Achievements + Firsts** at the bottom; removed equipped & card summaries.
- [x] **Tab 2 (Skills)**: Removed `Combat`/Offence; framed 5-skill etched table (`Athletics`, `Lockpicking`, `Perception`, `Stealth`, `Lore`) with SVG icons + Stat / Trained / Gear / Total columns; hover/click detail card listing **only real wired actions**, equipped gear modifiers, heavy-armour stealth warning, and `Train` button.
- [x] **Tab 3 (Cards)**: Embedded `DeckTableBody` directly inside `CardsPane` (3 Royal slots + Awakened Ace + filters/search + held number cards & suit album grid); `deck` / `d` opens straight to Tab 3.
- [x] **Tab 4 (Equipment & Inventory — Diablo / Path of Exile style)**: Paper-Doll silhouette (`InventoryPane.tsx`) with all 14 slots (incl. left & right rings), CR total header **plus draggable CR coin stack tile** (with quick 1/Half/All amount-split prompt on drop), labeled & color-coded SVG icon pack grid (unequipped items with stack-split on drag when `×qty > 1` and green `▲` upgrade arrows), compact **Miniatures** sub-group with total XP & altar `Offer all` (no eating), and full pointer drag-and-drop (`useItemDrag.ts`: pack ↔ paper-doll; item or CR stack → player portrait to give).
- [x] **Tab 5 (Map)**: Kept World Map as-is; reworked Room Map (`Minimap.tsx`) into a procedural tiled stone chamber map with hatched **fog of war**, area exploration `%`, room icons (`●` You, `$` Shop, `✦` Altar, `▣` Loot, `⚿` Locked, `↗` Area exit), legend, pan/zoom, and **click-to-pathfind** (`src/engine/pathfind.ts`) auto-walking visited rooms and pausing on combat.

### Drag-first Room Loot
- [x] **Shared ground loot icons & group loot rules**: gear and consumable drops land once on the room floor (`state.ground`) as shared, labeled, color-coded draggable icons (with `▲` upgrade arrows) in `ActionPanel` — drag onto your portrait to take, drag onto a teammate's portrait to take & pass, or click `Take` / `Take all`. Personal miniatures and CR stay auto-collected per fighter; group loot rules documented in `help groups`.

---

## Phase 3 — Rich Inspection, Scroll & Terminal Power, Toasts & Optional Audio

- [x] **Hover stat-comparison cards & clickable `[Item]` / `[Card]` links**: side-by-side green/red stat delta cards (`ItemTooltip.tsx`) on hover for pack, paper-doll, room loot, and shop items, plus clickable item & card links in the Story Log and Chat.
- [x] **Story & Battle Scroll upgrades**: compact `All | Battle | Chat` filter toggle at the top of the right scroll, Discord-style `↓ Jump to latest` unread pill when scrolled up, and clickable exits/objects/NPC keywords directly inside narrative text.
- [x] **Command `Tab` autocomplete & quick navigation hotkeys**: `Tab` / `Shift+Tab` autocompletes exits, objects, mobs, players, skills, and pack/ground items; `/` or `Enter` focuses the command bar from anywhere; when not typing, Arrow/Numpad keys walk exits, `1`–`6` fire Royal skills, `H`/`S` drink HP/SP draughts, `Tab` cycles combat targets, and `R` rests/stands.
- [x] **Non-blocking celebration toasts**: auto-fading corner toasts (`ToastStack.tsx`) for *Level Up*, *Achievement Unlocked*, *New Card*, and *Incoming Offer* (clickable to open/accept).
- [x] **Optional synthesized Web Audio SFX**: header `SFX: On/Off` toggle (`sound.ts`, muted by default, remembered in `localStorage`) with subtle synthesized audio cues (hit/crit thud, heal chime, card snap, coin clink, level-up arpeggio — zero external audio downloads).

## Waiting on the owner

- [ ] Create the account `Admin_Bryan` on the live game, then say so. Making it admin: stop the live server, back up the
      save, run `node server/start.mjs make-admin Admin_Bryan` from the main folder, start it again.
- [ ] The lamia's new picture (asked for from the drawing session): look at it, then publish.
- [ ] Ranged combat: should a lone archer get a free opening shot?
- [ ] Suit gear came built as a hard lock: only that suit can wear it. Keep the lock, or make it a small bonus?
- [ ] Jokers bind a thing to you (`jokerbind`), but nothing in the game gives a Joker. Where should they come from?
- [ ] Miniatures are now made by "James Workshop" (was "Jaymes Workshoppe"). Which one?
- [ ] Remove the ring of portals, now that the map travels? The map's text for Midgaard names it.

## Next

- [x] In-game guide, first version: `guide` and `guide <question>`, on its own channel. Built into the game, no language model.
- [ ] Quests and a quest log.
- [ ] Areas and monsters for levels 21 to 50.

- [ ] Review of the whole code by Antigravity. The owner runs it and brings the results.
- [ ] Check on a real phone that a fight shows properly.

## To build

- [ ] Ranged combat. A ranged weapon gives an evasion bonus while you are not targeted directly; targeted directly, you
      lose it and take a penalty to hit. The Goblin Longbow waits for this. Changes balance.
- [ ] A quest for the collar naming WYSTAN HOLLOWAY, which the vulture drops.
- [ ] The ten held drops in `docs/scan-decisions.md`. Changes balance.
- [ ] Caste plan sections 2 (first wing) and 3 (suit gear): `docs/caste-plan.md`.
- [x] Hired Synthetic Anomalies fight beside you as members of the group.
- [ ] Wandering monsters arrive in a room without a line saying so.
- [ ] What the description scan still lists: monsters described with something they do not give, and directions with
      no exit (`docs/scan-report.md`).

## Content and pictures

- [ ] Individual art for every room, and the monster pictures not yet drawn (drawing session).
- [x] Midgaard's closed ways: reception, main street, common square, countryside.
- [x] More to do inside the watchtower (hall, upper room, cellar).
- [ ] Pictures for the areas up to level 10: `docs/gemini-pictures-to-level-10.md` (100 places, 51 portraits, 10 to draw again).

## Optional or later

- [ ] Skills in the fight panel without scrolling on a phone.
- [ ] Uploading your own portrait.
- [ ] Levels 25 and up of the royal cards. Do not start without a new instruction.
- [ ] Ideas only: `docs/mud-gaps.md`, `docs/v2-lessons.md`.
