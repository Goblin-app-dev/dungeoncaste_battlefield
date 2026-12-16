# Area-by-Area Audit & Art Queue (Low Level → High Level)

Updated: 2026-12-15. Tracks both **Functional Audit** (exits, locks/keys, hidden items, objects, mobs, shops, quests, tests) and **Original Style-v1 Art** (`public/images/rooms/`, `public/images/mobs/`, `public/images/people/`, `art/manifest.json`) for all 25 areas, ordered from lowest level to highest level.

---

## Status Legend
- `[x]` Complete and verified
- `[~]` Partially complete (see notes)
- `[ ]` Pending

---

## Queue

### 1. Calibration Wing 10023 (L1–1) — `src/data/areas/calibration.ts`
- [x] **Functional**: 8/8 rooms, 25 objects, 6 mobs, altar & exit gate verified end-to-end.
- [x] **Art**: 8/8 rooms, 6/6 mobs (all in `art/manifest.json`).

### 2. Midgaard (L1–3) — `src/data/areas/midgaard.ts`
- [x] **Functional**: 27/27 rooms, shops, arena waves, exits prose (`temple-altar`, `weapon-shop`, `general-store`, `bakery`, `grubby-back`, `training-barracks`, `dump`), `tests/midgaard.test.ts` fixed and passing.
- [~] **Art**: 27/27 rooms (`midgaard-arena` finished), 14/14 NPCs, 5/13 mobs (**8 mobs left**: `watch-recruit`, `watch-shieldbearer`, `watch-pikeman`, `arena-wave-1`..`arena-wave-5`).

### 3. The Western Marches (L1–5) — `src/data/areas/watchtower.ts`
- [x] **Functional**: 21/21 rooms, locks, hidden items, `hollow-spider` cocoon release, and all mobs verified end-to-end.
- [ ] **Art**: 12/21 rooms (**9 missing**: `warden-alcove`, `mezzanine-landing`, `watchtower-pond`, `cemetery-nw`, `cemetery-ne`, `cemetery-w`, `cemetery-e`, `cemetery-sw`, `cemetery-se`; **6 CHECK/REPAINT**: `upper`, `graveyard-end`, `chapel`, `arachnos-edge`, `arachnos-threads`, `arachnos-lair`), 7/11 mobs (**4 left**: `tower-crow`, `warden-echo`, `hollow-bell-warden`, `rust-hound`).

### 4. Haon-Dor (L3–6) — `src/data/areas/haondor.ts`
- [x] **Functional**: 13/13 rooms, objects, exits, and 8 mobs verified end-to-end.
- [x] **Art**: 13/13 rooms, 8/8 mobs (all in `art/manifest.json`).

### 4b. The Weeping Warrens (L3–10) — `src/data/areas/weeping-warrens.ts`
- [x] **Functional**: 56/56 rooms (`war-01`–`war-56`, linked `down` from `street-east`), 11 Faceless mob kinds + `waxen-echo` boss, destination, and `tests/weeping-warrens.test.ts` verified.
- [x] **Art**: 56/56 rooms, 12/12 mobs/boss, 1/1 map (`weeping-warrens.jpg`), all registered in `art/manifest.json`.

### 5. Saltreach (L5–8) — `src/data/areas/saltreach.ts`
- [x] **Functional**: 14/14 rooms, objects, exits, and 7 mobs verified end-to-end.
- [ ] **Art**: 0/14 rooms, 0/7 mobs, 0/1 NPC (`maren-netmender`).

### 6. The Plains and Miden'Nir (L5–8) — `src/data/areas/midennir.ts`
- [x] **Functional**: 22/22 rooms, objects, exits, and 9 mobs verified end-to-end.
- [ ] **Art**: 13/22 rooms (**9 missing** + **5 CHECK/REPAINT**), 8/9 mobs (**1 left**: `goblin-skirmisher`).

### 7. Gnome Village (L5–8) — `src/data/areas/gnome-village.ts`
- [x] **Functional**: 20/20 rooms, objects, exits, and 7 mobs verified end-to-end.
- [ ] **Art**: 0/20 rooms, 0/7 mobs, 0/2 NPCs (`elder-nissa`, `grimbottle`).

### 8. the sewers (L7–10) — `src/data/areas/sewers.ts`
- [x] **Functional**: 14/14 rooms, objects, exits, and 8 mobs verified end-to-end.
- [ ] **Art**: 12/14 rooms (**2 left**: `sewer-weir`, `sewer-dry-cistern`), 8/8 mobs.

### 9. Ylsrim (L7–10) — `src/data/areas/ylsrim.ts`
- [x] **Functional**: 18/18 rooms, objects, exits, and 15 mobs verified end-to-end.
- [ ] **Art**: 0/18 rooms, 0/15 mobs.

### 10. The Orc Enclave (L9–12) — `src/data/areas/orcs.ts`
- [x] **Functional**: 15/15 rooms, objects, exits, and 8 mobs verified end-to-end.
- [ ] **Art**: 13/15 rooms (**2 left**: `orc-shrine`, `orc-crawlway`), 8/8 mobs, 1/1 NPC.

### 11. Blizzard Pass (L9–12) — `src/data/areas/blizzard-pass.ts`
- [x] **Functional**: 21/21 rooms, objects, exits, and 8 mobs verified end-to-end.
- [ ] **Art**: 0/21 rooms, 0/8 mobs, 0/1 NPC (`surveyor-halv`).

### 12. the old mines (L11–14) — `src/data/areas/mines.ts`
- [x] **Functional**: 16/16 rooms, objects, exits, and 8 mobs verified end-to-end.
- [ ] **Art**: 11/16 rooms (**5 left**), 8/8 mobs, 0/1 NPC (`surveyor-bram`).

### 13. Elemental Canyon (L11–14) — `src/data/areas/elemental-canyon.ts`
- [x] **Functional**: 31/31 rooms, objects, shop (`elixir-vendor`), exits, and 24 mobs verified end-to-end.
- [ ] **Art**: 0/31 rooms, 0/24 mobs, 0/1 NPC (`elixir-vendor`).

### 14. the dwarves (L13–16) — `src/data/areas/dwarves.ts`
- [x] **Functional**: 11/11 rooms, objects, exits, and 7 mobs verified end-to-end.
- [ ] **Art**: 0/11 rooms (incl. `CHECK/REPAINT`), 7/7 mobs.

### 15. Redferne's Residence (L13–16) — `src/data/areas/redfernes-residence.ts`
- [x] **Functional**: 14/14 rooms, objects, exits, and 7 mobs verified end-to-end (plus `redferne-hoard-keeper` look fixed).
- [ ] **Art**: 0/14 rooms, 0/7 mobs.

### 16. Thalos (L15–18) — `src/data/areas/thalos.ts`
- [x] **Functional**: 12/12 rooms, objects, exits, and 7 mobs verified end-to-end.
- [ ] **Art**: 0/12 rooms, 7/7 mobs.

### 17. Tower of the Sorcerer (L15–18) — `src/data/areas/sorcerer-tower.ts`
- [x] **Functional**: 13/13 rooms, objects, exits, and 8 mobs verified end-to-end (plus all `sorcerer-*` mob looks fixed).
- [ ] **Art**: 0/13 rooms, 0/8 mobs.

### 18. the city below (L17–20) — `src/data/areas/deepcity.ts`
- [x] **Functional**: 12/12 rooms, objects, exits, and 10 mobs verified end-to-end.
- [ ] **Art**: 0/12 rooms, 10/10 mobs, 1/1 NPC.

### 19. Keep of Mahn-Tor (L17–20) — `src/data/areas/mahn-tor.ts`
- [x] **Functional**: 30/30 rooms, objects, exits, and 12 mobs verified end-to-end (plus `mahn-tor-*` mob looks fixed).
- [ ] **Art**: 0/30 rooms, 0/12 mobs.

### 20. Trollmoore (L21–26) — `src/data/areas/trollmoore.ts`
- [x] **Functional**: 16/16 rooms, objects, exits, and 12 mobs verified end-to-end.
- [ ] **Art**: 0/16 rooms, 0/12 mobs.

### 21. The Waste (L27–32) — `src/data/areas/waste.ts`
- [x] **Functional**: 10/10 rooms, objects, exits, and 8 mobs verified end-to-end.
- [ ] **Art**: 0/10 rooms, 0/8 mobs.

### 22. The Toymaker's Warehouse (L33–38) — `src/data/areas/toymaker.ts`
- [x] **Functional**: 10/10 rooms, objects, exits, and 7 mobs verified end-to-end.
- [ ] **Art**: 0/10 rooms, 0/7 mobs, 0/1 NPC.

### 23. The Pale Deep (L39–45) — `src/data/areas/pale-deep.ts`
- [x] **Functional**: 8/8 rooms, objects, exits, and 7 mobs verified end-to-end.
- [ ] **Art**: 0/8 rooms, 0/7 mobs.

### 24. The Iron Front (L46–50) — `src/data/areas/iron-front.ts`
- [x] **Functional**: 11/11 rooms, objects, exits, and 7 mobs verified end-to-end.
- [ ] **Art**: 0/11 rooms, 0/7 mobs.

### 25. Frostpeak Citadel (L47–50) — `src/data/areas/frostpeak.ts`
- [x] **Functional**: 6/6 rooms, objects, exits, and 5 mobs verified end-to-end.
- [ ] **Art**: 0/6 rooms, 0/5 mobs, 0/1 NPC.
