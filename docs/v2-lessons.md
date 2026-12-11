# Lessons from v1, for v2

v1 is a test. This file collects what it taught, so the v2 branch starts from it. Story ideas for v2 are in
`v2-background.md`; the notes for the skill system are in `deck-of-fate/`, and v1 has it up to level 24.

## Borrowed from older MUDs, and kept

The designs are theirs; the code is written fresh in TypeScript.

| Problem in v1 | What MUDs do | Where |
| --- | --- | --- |
| Typing fast gave extra blows | DikuMUD: one violence pulse drives every blow; `kill` only picks a target | `engine/combat.ts` |
| Weapons and armour did nothing | A chance to hit that armour lowers, then a weapon's damage range; percentages, not dice | `engine/combat.ts` |
| You could stroll out of a fight | `flee`, with a chance to fail | `data/actions.ts` |
| No way to judge a foe | `consider` | `data/actions.ts` |
| Cleared rooms stayed empty for good | Zone resets, only while the player is elsewhere | `tickWorld` |
| Dropped items vanished | Every room holds its own pile | `GameState.ground` |
| Verbs had to be typed in full | Verb prefixes and the usual one-letter forms | `engine/interpreter.ts` |
| Opening a chest emptied it into your pack | Containers hold things; `get all chest` | `engine/search.ts`, `data/actions.ts` |
| Everyday commands were missing | The ones tbaMUD and QuickMUD (ROM) both have: `equipment`, `score`, `exits`, `scan`, `rest`, `lock`, `drop all` | `data/actions.ts`, `engine/game.ts` |
| Death cost nothing | A corpse that keeps your things until you go back | `engine/combat.ts` |
| Dying while looking away | `wimpy`: flee by yourself below a set health | `autoChoice` |
| The map gave away secret rooms and shrank as it grew | Automap: known rooms only, one scale, centred on you | `components/Minimap.tsx` |

## Change in v2

1. **Split mob prototypes from instances.** A mob's id is also its state key, so a room cannot hold two zombies.
   DikuMUD separates the two. This touches saves, targeting and art, so do it first.
2. **`2.zombie` targeting**, which only makes sense after item 1.
3. **Timed effects.** `ActiveEffect.remaining` exists and nothing counts it down. The states royal skills put on a foe
   are timed (`MobState.tags`); those on the player are separate fields of `state.fight`. Make them one thing.
4. **Regeneration on the clock when alone.** Health returns per command, so typing `look` ten times heals you. The server
   already heals on its beat.
5. **One event queue.** Deck of Fate sorts actions by priority, agility and sequence each tick. The v1 pulse has a
   fixed order: player, then mobs.
6. **Save migrations.** A save from another schema version is refused and the player starts again.
7. **Stamp the service worker from the build.** `public/sw.js` has a version that must be bumped by hand.

## Skills that build on one another

The notes give one action a beat; v1 rests three beats after a skill so that skills stay special. The states kept the
notes' short lives, so they were always gone before the next skill, and no combination could happen. When one number in a
borrowed design changes, look for the others that depended on it.

## Parties

Monsters are balanced for one player. Unscaled, two players beat even a boss nearly every time, because a second player both
doubles the damage and shares the blows. So a monster grows with the players in the fight: health times their number,
and damage up 60% for each after the first (55% for a boss). `node scripts/balance.mjs` measures it on the real server.
Parties of two to four then win about as often as one player alone: around 50% to 60% against a normal monster, 35% to
45% against a mini-boss and 30% to 35% against a boss, with nobody healing or running.
It counts the players in the fight, not in the group, so friends elsewhere do not make it harder.

## Settle before selling or publishing

The graveyard rooms use DikuMUD's zone 34 text word for word. Six Midgaard rooms (3001, 3005, 3006, 3007, 3014 and 3054)
are lightly changed from DikuMUD and tbaMUD, and the fountain is tbaMUD's object 3035, so the CircleMUD licence applies there too. The original DikuMUD licence forbids profit and requires
credits. The `Seifert69/DikuMUD` repository is marked LGPL-2.1, but whether that covers the zone text has not been
checked. Rewriting those rooms avoids the question, and it gets dearer with every part of Midgaard that is imported.
