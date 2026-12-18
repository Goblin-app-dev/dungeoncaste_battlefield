# Handoff — DungeonCaste

A browser text-adventure (litRPG) in React 19 + TypeScript + Vite. Commands are typed or tapped
into a MUD-style log; each room has an ink plate with mob portraits laid over it. State persists
to IndexedDB and the app installs as a PWA.

This is **v1, a test**. Keep it lean; bigger redesigns go in `docs/v2-lessons.md`.

| Doc | What |
| --- | --- |
| `docs/README.md` | Every document, and which are old |
| `docs/design-plan.md` | Where the game is going |
| `docs/art-direction.md` | How pictures and interface should look |
| `docs/multiplayer.md` | How the shared world, talking, groups and guilds work |
| `docs/v2-lessons.md` | What v1 taught, and what was borrowed from older MUDs |
| `docs/mud-gaps.md` | What established MUDs have that this does not, in the order to build it. Suggestions only |
| `docs/v2-background.md` | Story ideas for v2. Do not build in v1 |
| `docs/royal-combinations.md` | Every royal card, Aspect, Arcana and set, and what the words mean. Made by a script |
| `docs/deck-of-fate/` | The notes the royal cards come from. Levels 1 to 24 are built; the rest is not |

**Where things stand (16 December 2026, v175):** the screen work is finished for now, and the fight on the grid has had
its second pass: stepped monsters, opportunity attacks, a versus screen. See "Layouts and windows" and "Fights on the
ground" below, and "Next" in `docs/todo.md` for what is left. The last two days are in `docs/update-2026-12-16.md`.

---

## 1. Running it

```bash
npm install
npm run dev        # http://localhost:12000
npm run preview    # serves the last build
npm run server     # the shared world and the built game, http://localhost:12001. Title, sign in, choose a character, play
```

All of these listen on this computer only.

---

## 2. State of the project

Working, tested, and playable end to end.

- **634 rooms in 28 areas** (the full Mahn-Tor, Blizzard Pass, Elemental Canyon and Weeping Warrens are in). Monsters run from level 1 to 50, the level cap. New characters
  wake in `calib-cell`; everyone else's recall and death lead to `temple-square`. Each area's title, level range and
  way in are at the top of its file in `src/data/areas`.

  | Levels | Areas |
  | --- | --- |
  | 1 | Calibration Wing, Midgaard and its streets, training yard |
  | 1 to 5 | watchtower, graveyard, web-forest |
  | 3 to 8 | Haon-Dor, Saltreach, plains and Miden'Nir, Gnome Village |
  | 7 to 12 | sewers, Ylsrim, orcs, Blizzard Pass |
  | 11 to 16 | old mines, Elemental Canyon, dwarves, Redferne’s Residence, Under Blizzard Pass (`blizzard-halls.ts`) |
  | 15 to 20 | Thalos, Tower of the Sorcerer, the city below, Keep of Mahn-Tor (its keep climbs to 30; `mahn-tor-keep.ts`) |

- `portal: true` on an exit keeps it off the map's lines and `scan`, and lists it after the walking ways. The owner
  means to rework the real map later.
- **Calibration Wing 10023** (`data/areas/calibration.ts`, from the owner's design): `world.arrival` is where new characters start,
  and `wakeAt` on a room says where its dead wake, with no corpse. Its bugs are `training` rank, one of a kind to a room. The
  crate's `numberCard` gives a number card, never a royal. The opening story is `data/prologue.ts`.
- **Right-click menus**: `engine/menu.ts` decides what is offered; `ContextMenu` and `useMenuTrigger` show it (right button,
  long press, menu key, Shift+F10). `attack <foe> with <skill>` opens a fight with a skill, and `aim <foe>` switches targets for free.
- **Several of one monster**: `twins: 2` in `mobs.ts` makes `<id>~2` and `<id>~3`, to be placed in rooms. Each lives by itself.
  Use `kindOf(id)` for anything the kind shares, such as its picture, miniature and kill count.
- **The borrowed text has a licence** (`public/licence/circlemud.txt`): credits on the opening screen and by `credits`
  (`src/data/credits.ts`), and nobody may ever be charged for the game. Keep all three.
- **`tests/journey.test.ts` plays whole lives to level 20 by typing.** If it fails, a player is stuck somewhere.
- **2,056 tests across 90 files**, `tsc --noEmit` silent, `npm run build` clean. 1,746 pass, 307 are
  skipped on purpose (the balance and journey runs, parked while the endgame zones are tuned), and
  three fail: `tests/faults.test.ts` wants an IPv6 loopback, the Waxen Echo is a skill short, and one
  assertion in `tests/phase4.test.ts` reads the wrong line. Causes and patches:
  `docs/plan-test-baseline.md`.
- **Save schema** `SAVE_VERSION = 2` (`src/storage/save.ts`); older versions are refused and
  the player starts fresh.
- **Service worker** `public/sw.js`. CI increments `VERSION` on every push to `main` and
  builds that version-bumped commit; pull-request CI does not change it.
- **Art**: pictures are drawn one at a time, 13 to 18 minutes each (`node scripts/generate-art.mjs <id>`, or `--missing [part of a name]` for everything on `art/missing.json` with no file yet; stop and restart it freely), and most of the new ones are
  still to come. Until then `STAND_INS` and `roomLike` in `src/data/portraits.ts` lend a likeness. A picture's own file always comes first.
- Twelve-step roadmap from the original plan is complete through step 12: foundation, models,
  keywords, action library, interpreter, rules, first playable location, narrative interface,
  graphical room view, character panel, IndexedDB persistence, PWA.

### What a player can do today

Type or tap: `look`, `examine <thing>`, `search` (sweeps the room), `take`, `open`, `close`,
`read`, `unlock`, `pick`, `force`, `disarm`, `listen`, `climb`/`descend`, `go <exit>`,
`inventory`, `equip`/`unequip`, `attack <mob>`, `help`.

Also the commands the Diku and ROM families share and this game has a use for: `get all`,
`get all <container>`, `get <item> <container>`, `put <item> <container>`, `drop all`, `wear all`,
`remove all`, `lock`, `rest`, `wait`, `equipment`, `score`, `skills`, `exits`, `scan`, and `!` to repeat.
Playing together adds talking, groups and guilds (`docs/multiplayer.md`).
`list`, `buy`, `sell`, `value` and `trade for` work at a shop, `talk` and `ask <who> about <what>` with people, and `recall` goes back to the fountain.
Left out until there is something behind them: magic, stealing.

- **Abbreviations**: one- and two-letter forms are listed in `ABBREVIATIONS` (`l`, `x`, `g`, `k`, `o`, `eq`).
  Three letters of any verb or noun work, and so does any one word of a name: `l in brass`.
- **Containers**: an object with `contents`. Opening shows what is inside and leaves it there, in
  `state.ground` under `insideKey`. `get all chest` opens it on the way if it is not locked.

- **Checks are percent chances. There are no dice**, in the code or on screen (`engine/chance.ts`).
  A check is a skill rating, the task's `difficulty` (simple to extreme) and the level, and nothing has a chance of its own:
  `docs/equipment.md`, with every rating listed by `node scripts/difficulty.mjs` in `docs/difficulty.md`.
  The top and bottom 5% of outcomes are the critical ones. Tapped commands show the chance in a
  `CheckPrompt` first; typed commands go straight ahead. That asymmetry is deliberate.
- **Next steps**: `engine/suggest.ts` works out, from the state alone, what is left to do with the
  thing at hand, in order: `pick lock on door`, `open door`, `enter door`. Steps that wait on an
  earlier one are shown dimmed.
- **Easy doors**: `enter door` opens it on the way, and turns the key if the player has it.
- **Searching runs on the clock**: `search` queues the room in `state.sweep`, and `searchRound`
  turns over one thing per tick, at one turn each. Any other action or a fight stops it.
- **Combat runs on its own beat**: `combatRound(game)` is one beat, the player's blow and then one
  swing from every hostile. `App` runs it every `combatBeatMs` — 2.5 s by default, configurable from
  2.5 to 6 s by the keeper with `combatbeat` and followed by everyone in the realm. The VS screen
  lasts two beats (5 s by default) before the grid. `attack` readies the opening blow; after that it only changes target,
  so typing never gives extra blows.
- **Blows have a percent chance to land**, then do a number in the weapon's `damage` range. A level above or
  below moves the chance 5%, and stats, cards and gear move it too. `consider` weighs a foe and gives both chances. Walking out is refused; `flee` can fail.
- **How hard a monster is comes from its level and rank** (`engine/foes.ts`): 10% stronger than the average character
  of its level, 20% for a mini-boss, 30% for a boss. That is strength as a whole, health times damage. `makeMob` works
  out health and damage; stats and skills only change how it fights. Skills cost spirit: the pool is 50 plus 3 a level, more with Resolve, and 4% of it comes back each beat of a fight.
  A gap of one level moves both sides' chance to hit by 5%.
- **"Average" is measured.** `tests/fixtures/roster.ts` makes random characters and `node scripts/balance.mjs` fights
  them against every monster. Alone, at its own level, a player wins about 50% against a normal monster, 40% against a
  mini-boss and 30% against a boss. Run it after changing stats, gear, cards or monsters.
- **Fight portraits** (`LocationArt`): the party stands on the left and monsters on the right. A skill is used by clicking it and then a lit
  portrait (`skillTargets`), or from a portrait's menu (`menu.ts`). Spirit is in the header with health and experience.
- **The combat panel** (`CombatPanel`) covers the story while a fight runs and leaves the command box. It offers every
  foe, healing, eating, fleeing and the automatic settings. Royal skills are in its Skills section.
- **Resting is by the beat** (`engine/recovery.ts`): 1% standing, 5% resting, 10% by the fountain, more with Endurance. Monsters heal as slowly as a
  player standing, unless `regrows` says otherwise.
- **Help** is pages in `data/help.ts`, read by `help <word>` and the Help button. `tests/help.test.ts` fails if a command has no page. What a page
  says must be true now, so nothing from the design notes goes in before it works.
- **The first steps** (`engine/guide.ts`) are read off the state, so there is nothing to keep but `guide: 'off'`. They end by level 3. The last is the scholar, who gives a random jack once (`scholarGift`), also to anyone of level 3 or more. `engine/way.ts` finds the way.
  The page shows no bar for them: the next command is a chip by the command box, and `engine/tips.ts` says a few things
  once each in pop-ups (`TipPopup`, remembered in the browser).
- **Equipment numbers** (`engine/gearStats.ts`) are worked out on a copy of the character: the Offence and Defence tables,
  the item pop-up (`ItemCard`) and what the story says on wearing. An item with `coins` turns into money when taken.
- **Food, draughts and the bank**: `food`, `draught` and `price` on an item, `shop.goods` and `teller` on a person, `character.fed` and `character.bank`.
  docs/equipment.md has the numbers.
- **People** are in `data/people.ts` with what they know (`topics`) and sell (`shop`). What they say about rules must stay true.
- **Going unseen** (`engine/notice.ts`): a Stealth check on entering a room with something that attacks on sight, against its
  `alertness`. Noise ends it. Anything heavy worn means it is never tried.
- **Temper** (`engine/temper.ts`): every monster is `peaceful`, `wary` or `hostile`. `whyAttacks` is the one place that says who
  attacks and why, including who joins a fight a beat late. Replace it for smarter behaviour.
- **Noise** (`engine/din.ts`): each blow at a thing adds to the chance one ordinary wary or hostile monster from nearby walks in.
  `MobState.at` moves it; always read a room's monsters with `mobIdsIn`. Areas marked `sheltered` (town, beginners) get none.
- **Breaking**: an object with `hp`, `breakDifficulty` and `attack` in its actions. Not breakable on purpose: the tower's
  `wooden-door` (its key or a pick is the way in) and every iron or steel gate, grate and door, which have `refusals.attack`.
- **Leaving**: `quit`, `logout`, `camp`. The engine returns `meta: 'quit'`; the server takes the player out and saves at once.
- **Shields and armour** (`models/gear.ts`): shields absorb (`character.shieldUsed`), armour has a `kind`. See `docs/equipment.md`.
- **Banks** (`engine/bank.ts`): money and things, `character.vault`; a guild's is `Guild.bank` (`server/social/guilds.ts`).
- **Small commands** (`engine/commands.ts`): peek, dig, compare, areas, affects, postures. `rescue` and `split` are in
  `server/social/groups.ts`. Areas have `title`, `levels` and `way`, which `areas` and `help areas` both read.
- **Healing takes the beat.** `heal` costs 40 spirit and mends a fifth of full health. In a fight it only sets
  `state.healing`, and `playerBeat` does it, so typing never buys extra.
- **Miniatures**: every monster leaves one (`miniatureOf`). Eaten, a boss's mends everything, and any other its level as a
  share of its level plus yours: half at your own level. Offered on the temple altar, it pays the kill's experience.
- **`wimpy <percent>` and `autoeat <percent>`** set when the player flees or eats by themselves (`state.auto`). Eating is
  tried first, and a try at fleeing takes the beat.
- **Levels**: thresholds in `models/progression.ts` (100, 300, 600…). A level raises and refills
  health. It never adds skill.
- **Six stats, 0 to 50** (`models/stats.ts`, where every number is): Might, Endurance, Wits and Resolve give 1% a point to damage,
  health, critical hits, and healing with spirit. Precision gives 0.6% to hit and Agility 0.4% to being missed. Checks
  add 0.6% for each point of their stat. 30 points at the start (`StatPicker`; the server checks with `areFairStats`), then 3 a level,
  spent for good with `train <stat>` or on the Character tab. The most in one stat is 15 at level 1 and one more each level.
  Levels stop at 50, with points for about three fifths of everything. Monsters have the points of their level too.
  `node scripts/stats.mjs` shows what filling each one does to the chance of winning, from level 1 to 50.
- **Everything that moves a chance is a plain percent**, and fractions count. Round only to show one. `whole()` in
  `engine/combat.ts` carries fractions of damage. Gear, prices, difficulty and recovery are in `docs/equipment.md`.
- **No classes.** `Character.skills` (ranks) stays 0; `fromSaveFile` clears what older saves carried. Skill points are
  `character.training` (one a level, `train stealth`), apart from stat points.
- **Number cards add to a fight directly** (`cardWorth` in `models/cards.ts`): 2 to 10 in four suits. Clubs add 2% to 4%
  damage, diamonds take 2% to 4% off damage taken, spades make you 1% to 3% harder to hit and hearts add 2% to 4% health,
  by rank: 2 to 4, 5 to 7, 8 to 10. They do not change checks. Each achievement earns one and so does each
  prime-numbered level; the game draws which. They sit in the deck (`state.heldCards`) until the player uses them
  (`use 9 of hearts`), for good. There is no limit on how many are in use. `usualCards` in `tests/fixtures/roster.ts` is what monsters are weighed against.
- **Cards are also found**: the first opening of a stocked container gives one, and a kill may (`CARD_DROP` in
  `engine/cards.ts`). One found card in ten is royal. A new card waits in `state.newCards` for the pop-up.
- **Royal cards** (`models/royals.ts`): 12. One king, one queen and one jack fit in `character.slots`, so 64 trios.
  The king and queen choose one of 16 Arcana, and any jack completes it. `node scripts/royal-cards.mjs` builds `data/royals.json` and
  `docs/royal-combinations.md` from `docs/deck-of-fate`. `royals` opens the help.
- **Royal skills** (`data/skills.ts`, `engine/royalFight.ts`): each card has one that is always on and two that take
  the beat, at levels 1 and 5. From level 5 each card takes one of two Aspects (`aspect razor`, or the Cards tab), kept in
  `character.aspects`. An Aspect is data: fields laid over the card's two skills. Level 25 and up, the Arcana and the
  level 42 evolutions are only listed.
- **What each card is for** (`role` in `ROYAL_KITS`): the owner's split is six offence, three support, three defence. K♣ is all offence,
  Q♥ all support and J♠ all defence; the rest are mixed. Only hearts heal. Who gets how much of a shared skill is `sharesOf`.
- **How royal numbers combine**: percentages that add to damage are added together (`damageBonus`), and a critical then
  doubles the whole. Those that lower damage taken multiply. Shields do not add up. Small harms carry their fractions
  (`carry`), so nothing is rounded away. States outlast `SKILL_REST`, or no skill could build on the one before.
- **How strong they are**: `SKILL_SHARE`, `SKILL_REST` and `STATE` in `royalFight.ts`. A level 5 character with no royal card
  beats the Queen Spider 34% of the time; with one card and its Aspect 52% to 85%, and with the best three about 95%.
  `tests/royalSkills.test.ts` holds the limits and `tests/aspects.test.ts` checks the Aspects.
- **Game words explain themselves**: `models/glossary.ts` defines them from the same constants the engine uses, and
  `<Terms text>` underlines them and shows the meaning on hover, tap or Tab. A new state needs an entry there.
- **Locks**: a slotted card is only a preview until locked (`character.locked`, `lockedCards`). Everything that gives an
  effect asks `hasRoyal` or `lockedCards`, never `slots`. Unlocks: one, and one more every 10 levels (`unlocksLeft`).
  Cards move by dragging (`components/useCardDrag.ts`, pointer events, so it works by touch).
- **Support skills** (`isSupport`) take a name: `mending tide on boris`. `state.friends` is who is there, kept by the server.
- **Deck commands** are in `engine/deck.ts`: use, slot, unslot, lock, unlock, flag, unflag, buy, sell, drop. Flagged cards cannot be lost.
- **The scholar** in `temple` sells four number cards a level for `coins`, an item every monster drops.
- **Experience is never paid for a kill.** It comes from offering miniatures on an altar (`temple-altar`, where the wing comes out):
  25 a level times rank, or 20 for a training foe. Nothing else a kill sets off pays it: achievements give a card only,
  at most `achievementMax` a level.
- **Training foes** (`data/mobs.ts`) have the `training` rank, a quarter of an average character's strength. They
  fight only if struck, one at a time, return after 15 turns, and drop starter gear.
- **Achievements** are data (`data/achievements.ts`): a pool per level that opens on reaching it and never closes, and
  three-tier tracks counted for the character's life in `state.tally`.
  Entries marked `sure` are always given (outside `achievementMax`, off the list until
  done): each new area, first mini-boss and boss, each boss, a foe 2, 3 and 4 times your level, first corpse
  (miniature collector I), first rescue, every tenth level. Group members standing there count (`witnessKill`).
  Every other gets one draw in five (`ACHIEVEMENT_CHANCE`) when it comes true; a miss is `tally['missed:<id>']`
  and never returns.
- **Monster lines** in the story are a muted blue (`--mob`); `NarrativeLog` finds them by each monster's `roomText`.
- **`docs/caste-plan.md`**: the proposed caste titles, first wing and suit gear. Waiting for the owner.
- **Description scan**: set SCAN=1 and run tests/scan.test.ts. It writes docs/scan-report.md and docs/scan-checklist.html
  (the owner ticks what to leave alone and comments, then pastes back lines that begin with the item id).
- **What the words mention** answers (`engine/around.ts`): a part of a thing shows the thing, plain scenery says nothing
  stands out, and words nothing else claims go to HANDLE (`ODD_VERBS` in `engine/commands.ts`). Per-thing answers and
  per-room details are in `data/manners.ts`. Any ordinary tree can be climbed.
- **The ring of portals** (`portal-room`) is west of `temple-altar`, one way to each area. Every area can also be walked to,
  none past a harder one (`tests/zones.test.ts`). Before an area too hard for you, or for your group standing there
  (`strength` in `engine/zones.ts`), you are asked; a follower is asked on arriving.
- **Name:** DungeonCaste (was DungeonBound), with more changes to come from the owner. Storage keys keep the old names.
- **Art:** the owner wants every room to have its own picture in the end. Shared stand-in scenes come first.
- **The AI's voice** is `--font-machine` in `--ai` (system green): system lines, the prologue's bracketed lines, tips, warnings.
  Nothing else uses `--ai`.
- **Solo play is switched off** (`SOLO_PLAY` in `components/SignIn.tsx`); the code stays. The admin account has an
  Admin button (`components/AdminMenu.tsx`) that sends the keeper's words.
- **Firsts and the largest kill** are shared by every character and kept outside the save (`engine/records.ts`,
  `storage/records.ts`). Playing alone, "everyone" is this browser; together, it is the realm. Firsts are generated from the world, so new rooms,
  mobs and items bring their own. They pay by the count (Trailblazer), not a card each. **Inspector > Records** has
  the reset, and a switch that stops records being set while testing. Tests set none unless they pass a `RecordBook`.
- **A corpse** keeps the pack where the player fell; worn gear and keys stay with them. Emptying it (`get all corpse`)
  recovers it. It is one object, shown wherever `state.corpse` says.
- **Death is a setback**: wake at the fountain on 1 HP. Most mobs return 60 turns after they die, once
  the player has left the room; the Queen and the hollow spider do not.
- **Dropped items** stay in the room they fall in (`GameState.ground`).
- **Portraits are buttons**: tapping a mob in a fight issues `aim <mob>` (no turn spent, alone and online);
  outside a fight it issues `attack <mob>`.
- **Combat has its own scroll**: fight lines land in the box under the character panel, or above
  the story on a phone while a fight runs. Story prose stays in the main column. Commands are still typed into the main input.
- **Cocoons**: `cut open shapes` in `arachnos-threads` releases a `hollow-spider` that was not
  in older saves; `hydrateMobStates` and the null-safe `releaseMob` effect keep that working
  on restored games.

---

- **Gothic Temple** (`data/areas/gothic-temple.ts`, levels 18 to 22): east of the City Below's gate. A monster with
  `weakTo: { cold: 2 }` takes double from a cold blow: a weapon marked `cold`, or any skill that chills (`weakness` in `engine/combat.ts`).
- **Areas and quests (December 2026):** areas 01 to 13 follow the owner's design documents. Midgaard holds the old streets and
  training yard; The Western Marches holds the watchtower, graveyard and web-forest. Quests are data (`data/quests.ts`,
  `engine/quests.ts`): read off the tally, paid at the temple or calibration altar, `quests` lists them. Every boss and
  mini-boss leaves a rare, sometimes a fabled piece, and can leave a royal (`engine/cards.ts`). `tests/areas.test.ts`
  walks every room and finishes every quest. Missing pictures, each with what to draw, are listed in
  `docs/art-needed.md`, which `node scripts/art-list.mjs` writes (the words come from `art/briefs.mjs`). Not built: the
  documents' special boss mechanics, skill checks and locked routes.

## 3. Repository map

```
src/
  app/        App.tsx (layout, tabs, combat loop), useGame.ts (engine <-> React),
              registerServiceWorker.ts
  components/ LocationArt, NarrativeLog, CombatLog, CommandInput, ExitBar, CheckPrompt,
              Portrait, PortraitPicker, LookCard, NewGame, ThemePicker, Dialog, Wares, CharacterPanel, CardsPane, CombatPanel, AutoSettings, Minimap, Gauge, InspectorPanel, usePinnedScroll,
              useDragHeight
  engine/     game.ts (createGame / playTurn / combatRound), interpreter.ts (NL rewrite +
              parse), actions.ts, rules.ts (checks, effects), combat.ts, search.ts, suggest.ts, targets.ts, foes.ts, cards.ts, records.ts,
              chance.ts, keywords.ts, describe.ts, text.ts, inspector.ts (world validation), state.ts
  data/       one file for each class of thing: mobs.ts (every monster), equipment.ts (everything worn or wielded), items.ts (the rest),
              skills.ts (checks, monster skills, royal skills), actions.ts, achievements.ts, portraits.ts.
              areas/ has one file an area, with its rooms and the objects in them. world.ts puts it all together
  models/     types.ts, character.ts, cards.ts, progression.ts, world.ts, index.ts
  storage/    persistence.ts (adapter interface), adapters.ts (IndexedDB → localStorage →
              memory), save.ts (SAVE_VERSION, toSaveFile/fromSaveFile), records.ts
  styles/     themes.css (every colour), game.css (all layout + the landscape-phone block at the end), global.css
server/       realm.ts (the shared world and its beat, no sockets), listen.ts (WebSocket), page.ts (hands out the built game), accounts.ts, store.ts, keeper.ts (ban, mute, kick and the rest), social/ (channels, groups, guilds, trade)
scripts/      generate-art.mjs — offline room illustrations; balance.mjs — how hard every monster is; stats.mjs — what each stat is worth; import-area.mjs — an area file into `src/data`
public/       manifest.webmanifest, sw.js, icons/, images/rooms/, images/mobs/
tests/        vitest; *.play.ts are play-testing bots, run with `node scripts/play.mjs <file>`
```

The engine is pure: `playTurn(game, input)` takes a `Game`, mutates its `state`, and returns a
`TurnResult`. No React, no DOM. React renders `state` and calls into the engine.

Key seams when changing behaviour:

| Want | Touch |
| --- | --- |
| New room or object | `src/data/areas/<area>.ts`. A new area also needs a line in `areas/index.ts` |
| New item | `src/data/equipment.ts` if it can be worn or wielded, otherwise `src/data/items.ts` |
| A whole area from a file | `npm run import-area -- <area.json> <hub room id>` (shape: `scripts/importer/types.ts`). It writes `src/data/areas/<area>.ts`, never over a file, adds to `mobs.ts`, `equipment.ts` and `items.ts`, and prints what is left to do by hand. Armour, damage and rank come only from the file |
| New monster | `src/data/mobs.ts`: level, rank, the stat points of its level (30, and 3 more a level), skills named from `src/data/skills.ts`, a short and a long look; then its portrait |
| New face to choose | `src/data/portraits.ts`, `art/subjects.mjs` and a picture in `public/images/people` |
| Colours, or a theme | `src/styles/themes.css` (+ `src/app/theme.ts` for a new one) |
| New achievement | `src/data/achievements.ts` only |
| New verb or check | `src/data/actions.ts` (+ `src/engine/actions.ts` for effects) |
| Log routing (story vs combat) | `log()` in `src/engine/state.ts`, `LogEntry.combat` |
| Fight pacing, damage, healing | `src/engine/combat.ts`, `COMBAT_TICK_MS` in `src/app/App.tsx` |
| Save shape | `src/storage/save.ts` (bump `SAVE_VERSION`), `hydrateMobStates` for new content |

---

## 4. Rules of the codebase

- **Remove friction, keep the mystery** (the owner's rule). Never make the player type busywork, and
  never suggest anything about a thing they have not found, or a trap they have not seen.
- **Data over code.** New rooms, objects, keywords and actions belong in `src/data/`. A room
  should not need new engine code.
- **Prose exits, no bracketed direction lists.** `Exits: west, north, and east` comes from
  `ExitBar`; the separators carry their own spacing (`.exits__sep { white-space: pre }`).
- **Merge filler rooms.** Rooms that exist only to force movement and repeat a description get
  folded together; this is why the three identical DikuMUD road stretches are one room.
- **Cemetery text is DikuMUD zone 34 verbatim** (`Seifert69/DikuMUD`, rooms 3400–3405). The
  skeleton, zombie and ghoul are ours; that zone places no mobs.
- **Every hint must have a working verb.** `examine` appends `Try: …` built from the object's
  actions through `canRun` and the current state, capped at three. `tests/audit.test.ts`
  fails any advertised action that produces no effect, reveal or custom prose.
- **Two looks.** A short look is exactly two sentences (`shortLook`): `glance <someone>`, and the first thing a tapped portrait
  gives. It takes no time. A long look is the whole `description`: `look` or `examine`. Every mob and every object of kind
  `npc` has both, and a player's are made from their portrait, level, health and gear (`src/engine/looks.ts`). Plain objects have
  one description, and `glance` gives that. `tests/looks.test.ts` counts the sentences.
- **Tapping a portrait** gives the short look and then what people tap for. A mob: the look is a line in the story and the attack
  follows at once, so one tap still fights. Another player: a card with a message box. A shopkeeper: a card with what is for sale.
- **Bug reports** are for while the game is being made. The Bug button opens `BugReport.tsx`, which posts to `/bugs` on the game server
  (`server/bugs.ts`), alone or together. Each is added to `server-data/bugs.md` with its room, character and last lines of story. Room ids
  stand in for room numbers. `vite` passes `/bugs` on to port 12001, so a report made while developing lands in the live server's file.
- **No photo hotspots.** They were removed because they sat on the wrong parts of the plates.
  Object taps come from the hint chips; do not reintroduce a coordinate table.
- Comments explain invariants, not history.

---

## 5. Build and test ritual

```bash
npx tsc --noEmit          # must be silent
npx vitest run            # must print no failures
npm run build             # tsc + vite build
```

`tests/world.test.ts` hard-codes the location count and the inspector's orphan and
unused-action counts. Adding or merging a room means updating those numbers.

CI increments `public/sw.js` VERSION on every push to `main`; pull-request CI leaves it unchanged.

**Definition of done**: tsc silent, tests green, build clean, SW bumped, behaviour seen in a
browser at desktop and phone size, committed with a message that says what changed and why.

---

## 6. Pictures

`npm run art -- <id>` draws one on this computer, with no account or network. The engine lives in
`Documents/watchtower-art-engine`, outside the repository; `npm run art -- --verify` checks it against the pins in `art/style-v1.mjs`.

- What is in a picture: `art/subjects.mjs`. How it is drawn: `art/style-v1.mjs` and `art/finish.mjs`. The rules are at the top of each.
- `npm run art -- chapel --try 4` draws candidates without touching the game. `--seed 3` puts one in.
- `art/manifest.json` records what was drawn and from which seed and prompt.
- Look at every picture before it ships. `--draft` draws a candidate only, and `--finish <id>` then puts it in. If half of one
  comes out blank, name things on the far left and the far right in its subject.
- A picture takes ten minutes on its own. Two runs at once slow each other down.

The panel is `aspect-ratio: 20 / 8` with `max-height: 42vh`, so assets are cut to 1024×410;
anything taller gets cropped by `object-fit: cover` and can lose its subject.

Portraits are close-ups in the same medium, square, in `public/images/mobs` and `public/images/people`. `LocationArt` lays everyone in the
room over the plate. They shrink in four steps as it fills (`crowdSize`), down to 30 pixels on a phone; in a fight the foes keep their
size and the onlookers shrink. No CSS filter: `art/finish.mjs` sets the tones.

---

## 7. Gotchas

- **Never put a key in client code.** Vite inlines anything prefixed `VITE_` into the bundle.
  Generation runs offline through `scripts/`.
- **The log array is mutated in place.** `useGame` returns the same `state.log` reference, so
  `useMemo(() => log.filter(...), [log])` freezes at the first render. Filter per render.
- **`mix-blend-mode: multiply` buries a portrait** in a dark plate. Don't.
- **Landscape phones are matched by height, not width**: `@media (orientation: landscape) and
  (max-height: 560px)` at the end of `game.css`.
- **The service worker can serve an old build.** When a change does not show, clear site data.
- **A stale save can hide new content.** A mob added to a room after a save exists has no
  state; `hydrateMobStates` covers loads and `releaseMob` creates state on demand. When a new
  interaction "does nothing", check whether you are on an old save before hunting the engine.
- **`graveyard-deep` and `graveyard-south` no longer exist.** Any test or art map that
  mentions them is stale.

---

## 8. Open threads

### Multiplayer: hosting is for the owner to decide

- An account has a name, a password and up to six characters (`server/accounts.ts`). The owner's live game runs from this computer: the server listens
  locally only. A Cloudflare quick tunnel can give it a public link: see "One address" in `docs/multiplayer.md`.

### Publishing

The live game runs from the main folder on port 12001 behind a Cloudflare tunnel and serves its `dist`. The owner and
their brother play on it: never push, rebuild there or restart without the owner's go-ahead for that publish.
`origin/main` is what is live. The scripts are in `scripts/publish/`, and `docs/antigravity-handoff.md` says how to
use them. CI raises `VERSION` in `public/sw.js` on each push to `main`.

**Testing in a browser.** In development the page connects to port 12001, which is the live game. Build, and serve
from your own server on another port with `WATCHTOWER_PORT` and `WATCHTOWER_REALM` set to a throwaway file.
The owner's own saved game is on `localhost:12000`; do not use that origin.

**Rules the owner has set.** No classes. No dice, only percent chances. Experience only from offering miniatures.
No sepia or cream. Machine and system text in JetBrains Mono, human prose in Tahoma. Keep the DikuMUD and CircleMUD
credits, and keep the game free. Passwords are never typed, stored or repeated for the owner.

### To-do list

In `docs/todo.md`. Keep it current.

### 8a. Deck of Fate: built up to level 24

The owner asked for the royal skills and Aspects, and for everything from level 25 up to wait: the Arcana, the fourth
skill of each card and the evolutions. Do not start on those, rarity, more Joker rules or the tick queue without a new instruction (`jokerbind` is in; nothing gives a Joker yet).
The notes give Aspects no level; 5 was chosen so that they open with the second skill.

### 8b. Content gaps

- Midgaard is built: reception, both halves of Main Street, the market square and both gates. The only shut doors left,
  the temple's back door and the swordsmen's door, are scenery with `refusals.move`. `easy: true` on an exit is for steps that need no check.
- Some portraits are stand-ins (`docs/art-direction.md`), and the newer rooms borrow a likeness until theirs are drawn.
- Uploading a portrait is shown as coming later. It needs somewhere to keep pictures and a way to check them.
- The tower interior is built: the hall's chest, armour, hearth, letter and trapdoor, the Vigil Alcove, the Mezzanine
  Landing, the belfry's Hollow Bell Warden and the cellar's strongbox and well.
- Every area that starts at level 10 or lower was audited on 2026-12-16 (exits, monsters' points and looks, gear
  numbers, every room walked by `tests/areas.play.ts`) and every quest to level 11 is finished and paid by
  `node scripts/play.mjs tests/quests.play.ts`. Their missing pictures are in `docs/gemini-pictures-to-level-10.md`.

## Layouts and windows (2026-12-16, v169 to v172)

- **Three desktop layouts**, picked in Options and kept in the browser (`src/app/layout.ts`). Layout 1 has the commands under the
  picture and the log at the side; Layout 2 swaps them and the room's sides. Classic MUD (Layout 3) puts the scroll on the
  broad left and stacks the radar above the command icons on the right, without room art or the grid. `data-layout` on the
  main element is 1, 2 or 3; `data-desk` is on desktop and never on a phone. Phones always get Layout 1 in its old form:
  scope desktop styles to `[data-desk]`.
- `App.tsx` builds each panel once (`commandPanel`, `logPanel`, `radar`) and puts it in the place its layout gives it.
- **Every window is a `DockablePanel`**: room, battle board, log, commands, and in Layout 2 the radar. In Layout 1 the radar is part
  of the log. ─ shrinks, □ fills, × docks to exactly where it was. Reset Layout docks all and forgets every size.
- A panel is **one element tree docked or floating**. Do not go back to two: rebuilding the contents loses the log's place, and the
  battle board is drawn by `ActionPanel` through a portal (`BoardSlot.tsx`), so unmounting the command panel ends the board.
- What stays docked fills the room a floating window left. The edges between docked panels resize them: picture or board against the
  panel below, radar against commands, and the side column's width and height.
- **Owner's rules:** buttons keep fixed places, for muscle memory. Look, Scan, Search Room, Affects and Recall come first; the
  draughts are one row fixed at the panel's foot, in and out of a fight, and go with the command panel when it moves. No wasted
  strips. No hot-key labels on the tiles.
- To check a change: pop out, move, size and dock each window, in a fight and out, at 1920x960 and 1280x720, in both layouts. Compare
  positions before and after; they must match to the pixel.

## Fights on the ground (2026-12-16, v173 to v175)

- **Movement is a rule** (`engine/battlefield.ts`): the player moves `1 + floor(agility / 10)`
  squares a beat, capped by `STAT_MOST`; a monster moves 3, or 4 if its description reads fast, 5 at
  the very fastest, 2 if it reads heavy or slow. `def.move` overrides all of that. Move is reset each
  beat, and once no enemy is engaged, moving on the grid is free — which is why `settleSpirit` no
  longer tops Move up when a fight ends: that let people cross further than Agility allows.
- **Attacks of opportunity go both ways.** Walking away from a monster beside you gives each one left
  behind a free blow (`stepAway` → `leftBehind`), one chance a beat per side (`takeChance`); a shove
  or a monster's own step is not the player leaving. A bowman or thrower that backs off gives the
  player the same free blow (`chaseBlow`), and a bow of your own reaches nobody (`playerReach` is 0).
  Free blows are plain: no skills, and they do not spend the fight's brace or reflect.
- **Monsters walk the board one square at a time.** `components/useStepped.ts` lags the drawing, not
  the rules: only the picture steps, and the game always reads the real square.
- **The versus screen** (`components/Versus.tsx`) stands over the room picture for two combat beats
  when a grid first opens during combat; it does not replay on the same open grid. Layout 2 mirrors the
  whole board (`useMirrored`), so the party is on the side the room's panels are.
- **Fight music** (`public/audio/fight-music.mp3`) starts with that VS screen when enabled in Options >
  SFX. It stops when the VS screen ends (two combat beats), or immediately when turned off.
- **An opening skill waits for the grid.** `attack <mob>` with a royal skill readies it — "You square
  up to the … " — and it lands on the first beat, instead of resolving before the board is drawn.
- **The room hears skills.** `announce` pushes to `state.announce` when `state.shared`, so the server
  can tell everyone else in the room what was used.
- To check a change: fight beside a monster, walk off, and watch the free blow; fight a bowman and
  close on it; then do both again in Layout 2, where the board is mirrored.

## Look and feel pass (2026-12-15)

- Test alone with `?solo` in the address of a dev server. A built page never offers it.
- The battle plates are the `-dark.webp` files. Do not put a CSS invert filter back on them: at phone pixel density it draws nothing.
- In a fight the command strip shows draughts as bottles when the panel is under 1020px, so Attack, Consider and Flee fit.
- The room map opens at 275% on phones and hides place names when the drawing is under 900px wide.
- The files in the AAA art package are named one off from what they show. Look at a picture before using it.
- Gear can add 5 to one stat and 10 in all, or 8 and 18 from level 40 (`gearStatMost` in `src/models/gear.ts`; the owner’s ruling).
- Gear written for a monster rolls its tier and extras on each drop and keeps its name and kind (“What monsters leave” in `docs/equipment.md`; the owner’s ruling).
- Rooms and portraits come from Gemini: `docs/gemini-pictures.md` is the prompts (`--to-level 10` writes the low areas alone, in batches named `low-…`), and `scripts/import-gemini.mjs` puts what is in `art/inbox` into the game. Gear wears the tier icons of `src/data/tierIcons.ts`, so the sheets of `docs/gemini-icons.md` are not needed. Leg wear must not show a foot: orange greaves use the orange leggings for that reason.
- A monster has exactly the stat points of its level (`pointsAt`). `AVERAGE` in `src/engine/foes.ts` was measured again this day; measure it again when starting gear, stats or skills change.
- Run the group and royal fights alone: they time out beside other work, the art engine above all.
- A monster's short look is two sentences, and its description is three or more. Run `tests/looks.test.ts` after changing either.
