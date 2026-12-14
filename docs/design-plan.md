# Design plan

Last updated 14 December 2026. The owner decides game rules.

## The game

A free browser text adventure (a small MUD), played alone in the browser or together on one shared world. You type
or tap commands; every room has a black-and-white ink plate. Mostly fantasy with an undercurrent of technology.
This is version 1, a test. Bigger redesigns wait for version 2 (`v2-lessons.md`, `v2-background.md`).

## Rules that stay

- No classes. Stats, combat skills, cards and gear make a build.
- No dice, only percent chances.
- Experience comes only from offering miniatures, never from a kill.
- The level cap is 50.
- No sepia or cream. Machine text in JetBrains Mono, people's words in Tahoma.
- The game stays free, and keeps the DikuMUD and CircleMUD credits.

## Where it stands

23 areas, 308 rooms, 214 monsters. **The strongest monster is level 20**, so levels 21 to 50 have nothing real to
fight. Some areas have rooms but few monsters (Redferne's Residence, Blizzard Pass, Tower of the Sorcerer).

## Next, in order

1. **In-game guide.** A first version is in (`guide`). It will lead through quests once there are some.
2. **Quests and a quest log.** The guide needs something to point at, and there is nothing to do after the top level.
3. **Areas and monsters for levels 21 to 50.** Design notes: `handoff-2026-12-14.md`, `monster-rework.md`.
4. **Hosting:** a fixed web address, a host that is always on, and a choice about who may sign up.
5. **Checks before release:** fights on a real phone, the licence wording, a new name for "James Workshop",
   and a few people playing to level 10 while someone watches where they get stuck.

## The in-game guide (first version built)

What it should do: answer "what next?" with a place to go, why, and how to get there; follow a quest or an area
step by step; never reveal what the character has not learned (the same rule as the gear arrows).

The engine already knows the parts: `engine/suggest.ts` (next step with the thing at hand), `engine/way.ts` (routes),
and each area's level range and `way` text.

It speaks in the story scroll as a channel of its own, beside battle and chat, with its own filter.

It also teaches and reminds:

- **Tutor:** ask it a question about the game ("what does Wits do?", "how do I level?") and it answers from the
  help pages and the character's own figures.
- **Reminders:** it says so when you have points not yet spent, and where to spend them.

**Decided 14 December 2026: built into the game**, working from its own data, with no language model. One could be put
in front of the same facts later.

## Balance, open

- Weakest builds in the bot's fights: Resolve and Endurance.
- Push, Taunt and Dual Wield are never worth a turn when fighting alone.
- Monsters are sized for a character without royal cards or chosen gear, so a developed one pulls ahead after level 20.

Questions waiting on the owner are in `todo.md`.
