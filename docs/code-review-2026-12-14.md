# Review and play test, 14 December 2026

## Fixed

| What was wrong | Effect on a player |
| --- | --- |
| Trained points were not counted for Haggling, First Aid and Tracking, and left out of Meditation and Stealth figures | Spending points did nothing |
| Trip 1 promised to slow a foe; nothing read the state | No slow |
| Monsters' Hush silenced the player; nothing checked it | Shouted skills still worked |
| Two generated items of one base share a name | "wear halberd" answered "Halberd or Halberd?" and could not be done |
| Two map pins named a room with no pin position | Nothing visible |
| 118 unused style selectors (682 lines) and one dead function | None; less to read |

Still to know about the naming fix: the inventory sends names, so clicking a weaker copy of a same-named item wears the best one.

## Found, not fixed

**Repeated code** (worth one shared piece each):
- Window dragging and resizing is written again in `BattlefieldOverlay`, `DockablePanel`, `WorldMap` and `CharacterPanel`.
- `useCardDrag` and `useItemDrag` share their pointer handling.
- Smaller repeats: `CharacterSelect` and `SignIn`; `Minimap` with itself and with `WorldMap`; `ActionPanel` around lines 870 and 888; `battlefield.ts` around lines 376 and 431; `Wares` around lines 192 and 236.

**Too big to read easily:** `App.tsx` (2000 lines), `combat.ts` (1600), `game.css` (10,000), `realm.ts` (1270).

**Small things:**
- `ItemDefinition.weight` is set on items and never read.
- Seven potion pictures in `public/images/items` are used by nothing.
- Lint checks are switched off in 14 places, mostly in `App.tsx`.
- One `any` in `CommandInput.tsx`.

**Leaks and safety:** nothing found. Listeners and timers that need removing are removed, the save timer lives as long as the server, the socket limits message size, and there is no `eval` or raw HTML.

## Play test

Area "It Happened on a Tuesday" (`tests/fixtures/tuesday.ts`), test only, never in the game. Run with:

```
node scripts/play.mjs tests/tuesday.play.ts   # four builds to level 12
node scripts/play.mjs tests/sweep.play.ts     # every combat and card skill
node scripts/play.mjs tests/group.play.ts     # talk, group, give, split
```

- All four builds reached level 12. No crash, no broken number, no unfinished fight.
- All combat skills at every rank and all 24 card skills fire and charge their cost.
- Grouping, say, emote, tell, reply, gossip, group talk, leader, kick, disband, give, split and shared kill rewards behaved.
- Every generated base and rarity can be put on and taken off with no lasting change.

## Balance observations, for the owner to decide

The bot plays badly (no draughts, fires whatever skill is ready), so treat death rates as a hint only.

- Retuned after this test: spirit came back at 8% a beat, which made skills costing 8 to 10 close to free. It is now 4%, and combat skills cost about half as much again.
- Kick and Boxing cost no spirit at all. They now cost 5 and 7.
- The Might and Endurance build died in 42 of 95 fights against monsters one level below it, against about 1 in 6 for the Agility and Precision builds.
- More Tracking points add nothing: one point does all it can.
- Generated gear came out near its intended mix (75 white, 21 blue, 4 orange): 66 to 75% white across the four builds.

## Eight careers from level 1 to 50

`node scripts/play.mjs tests/career.play.ts` runs eight builds, three times each, against a foe of their
own level made from real monsters' skills, with `tests/fixtures/tactician.ts` choosing each move. Share of
fights won:

| Build | 1-10 | 11-20 | 21-30 | 31-40 | 41-50 | All |
| --- | --- | --- | --- | --- | --- | --- |
| Even | 59 | 75 | 93 | 95 | 98 | 83 |
| Might | 66 | 73 | 92 | 96 | 93 | 84 |
| Agility | 60 | 77 | 91 | 91 | 94 | 82 |
| Precision | 57 | 66 | 88 | 86 | 89 | 77 |
| Might and Endurance | 56 | 61 | 80 | 83 | 89 | 73 |
| Wits | 56 | 58 | 78 | 79 | 86 | 71 |
| Endurance | 55 | 53 | 82 | 77 | 91 | 70 |
| Resolve | 53 | 52 | 76 | 79 | 89 | 68 |

- Fights get much easier after level 20. Monsters are weighed against a random character without royal
  cards or chosen gear, so a developed one pulls well ahead.
- Combat skills never go critical from Wits, so late on a plain blow rivals them.
- Push, Taunt and Dual Wield were never worth a beat alone, or need a friend or a second blade.
- `heal` is refused in a fight unless a hearts card gives it.

Parry and Dodge are now passives. Over 1500 fights of plain attacks each, rank 3 of Dodge adds about 10
points of win rate and rank 3 of Parry 9 to 16.

When two of a monster's skills come due together it now picks the one worth more, counting healing only
while hurt. Letting a skipped skill fire later was tried and dropped: it made monsters much harder.

## Areas walked

`node scripts/play.mjs tests/areas.play.ts` walks Gnome Village, Ylsrim, Blizzard Pass, Elemental Canyon, the Keep
of Mahn-Tor, Redferne's Residence and the Tower of the Sorcerer: every exit, everything named, every monster.

- Fixed: monster names began with "a" or "the" (84 monsters), so fights read "the the cave dweller".
- Open: Gnome Village, Elemental Canyon and Mahn-Tor (90 rooms) have nothing to examine.
- Open: Blizzard Pass, Redferne's Residence and the Tower of the Sorcerer have very few monsters.

## Combat skills go critical with Wits

Their strikes now go critical as often as a plain blow. Share of fights won in the career runs, levels 1 to 50,
against the same made-up foes (this replaces the table above, measured before the monster change was narrowed):

| Build | Before | After |
| --- | --- | --- |
| Might | 84 | 84 |
| Even | 82 | 84 |
| Agility | 81 | 84 |
| Precision | 78 | 81 |
| Wits | 73 | 79 |
| Endurance | 70 | 74 |
| Might and Endurance | 70 | 73 |
| Resolve | 69 | 70 |

Resolve is still the weakest. Late levels got slightly easier still.
