# Skills & Progression Rework: implementation plan

From "DungeonCaste — Skills & Progression Rework Plan (2)", 13 December 2026. It replaces the coding plan in
`archive/skills-rework-review.md`. Parts are built: see `src/data/combatSkills.ts`.

## One idea that shrinks the work

The draft describes 39 skill tiers, 48 Royal actives, 48 aura tiers and 7 monster kits. Written as separate code
that is well over a hundred cases. Write them as **data read by one resolver**:

```ts
{ id: 'bash', tier: 1, spirit: 7, wait: 4, vocal: false, needs: { shield: false },
  target: 'one-adjacent', contest: ['might', 'might'],
  does: [{ effect: 'stagger', beats: 1 }] }
```

- About ten operations cover almost everything: damage, apply effect, cleanse, grant immunity, move, heal,
  restore Spirit, contest, ignore armour/ward, extra attack.
- Players and monsters use the same list. That fits your "Equal" decision in `monster-rework.md`, and
  `buildMobKit` becomes "pick skills by archetype and level".
- The four Kings share their aura and +0 skill: one template each, with the element as a value.
- Arcana auras are rows of "while the foe has X, change Y by Z, per tier".
- One `contest(attacker stat, defender stat)` function serves Bash, Push, Trip, Taunt, fear and silence.

A new skill is then a few lines of data and one test.

## Already in the game (do not rebuild)

- One skill point a level and five trainable skills (Athletics, Lockpicking, Perception, Stealth, Lore). Add
  Disarm, Haggling, First Aid, Tracking and Meditation to the same list.
- Royal cards as data (`data/royals.json`), 10×6 grid, monster Spirit, combat effects on tokens, board alerts.
- A separate **ranged slot** with a melee/ranged switch, added today. The draft does not know about it.

## Problems to settle first

| # | Problem | Suggestion |
| --- | --- | --- |
| 1 | **BROKEN catches level 1.** A new character can set 15 and 0: gap 15, 100%, so -50% XP from the start | Do not apply it below level 10 |
| 2 | Bows are "two-handed, block shields", but you now have a melee set and a ranged slot | The rule applies per set: a shield counts only while the melee set is readied. Off-hand weapon likewise |
| 3 | `RANK_EDGE` also sets monster health, damage and Spirit, so 2.2x/3.5x makes bosses far stronger | A separate `XP_EDGE` for the reward only |
| 4 | Monsters have no armour or shield, so Cleave, Pierce and sunder do nothing | Give archetypes defences in the same slice |
| 5 | Reflect is retired, yet Queen of Clubs reflects. Haste is omitted, yet Second Wind grants attacks | Keep both as ordinary effects |
| 6 | `slow`, `marked` and channelling are used but not defined | Define slow and marked; drop channelling |
| 7 | Arcana are "three strengths of one aura" (section 7) and "Aura, Catalyst, Finisher" (section 8) | Keep section 7: it is data only |
| 8 | Kick T2 is listed for levels 1–5; Tier 2 needs level 10 | Move it to the 11–15 row |
| 9 | Ambush needs "behind", and the grid has no facing | A square on the far side from where the attacker's side started; opener only if nobody is fighting |
| 10 | Saves from the current version are refused after a shape change | Write a migration in slice 1 |
| 11 | Taunt, Bash, Push and Trip from a group can lock a boss | Immunity window applies to monsters, longer for bosses |
| 12 | Section 11 is out of date (no failing tests are accepted) | Drop it; this plan replaces it |

## Cuts and savings

- **Draughts:** three items (Health, Spirit, Combined) whose strength follows the drinker's level, not nine items.
  Same numbers, a third of the shop, icons and tests.
- **Non-card Tier 2 and 3** that only raise a number should be one table of numbers, not new behaviour.
- **Move out of this rework:** procedural gear and identification (section 4), zones and quests (10), and area
  redesign (12). Each is a project of its own and no skill depends on them. Only weapon tags are needed now.
- **Build to level 24.** No monster is above 20, so levels 25–50 could not be played or balanced. Their rows stay
  in the data and are filled in later.

## Order of work

The draft puts gear second. Effects must come first, because skills, cards and monsters all stand on it.
Each slice ends with every test passing, something to play, and a commit.

| Slice | What | Size | Done when |
| --- | --- | --- | --- |
| 1 | One timed-effect system with today's behaviour; save migration | M | Old saves load; no expected number changes |
| 2 | Skill data format and resolver; move today's Royal skills onto it | L | Royals behave as before, from data |
| 3 | Control effects on the grid: stagger, rooted, knockback, fear, silence, immunity | M | Each can be seen on the board |
| 4 | Pools and stats: `spiritAt`, stat roles, BROKEN, draughts, XP bands | M | Character panel shows them; simulations pass |
| 5 | Weapon tags, monster archetypes and defences, `XP_EDGE` | M | Every counter-skill has a monster to answer |
| 6 | Unlock slots, tier gates, preview of what is next, stat trade-in | M | A slot can be spent, saved and seen |
| 7 | Kick, Boxing, Dodge, Bash, Push, and Ambush | M | Levels 1–10 play with a choice each level |
| 8 | The other eight skills and the five new non-combat skills | M | All usable |
| 9 | Royal kits, one suit at a time, with the aura selector | L | Each suit ships alone; card locks carry over |
| 10 | Major Arcana | S | When content reaches level 27 |

Slices 1–3 need the most care (Opus). Slices 7, 8 and 10 are mostly data (Sonnet). Give each slice its own
session, as `CLAUDE.md` asks.

## Checking balance

Add one simulation that plays levels 1, 5, 10, 16 and 24 and prints kills per level, win rate and Spirit left. Run
it after slices 4, 5, 7, 8 and 9, and tune from its table rather than from single fights.

## Your decisions

1. Do existing characters keep their progress?
2. Are Aspects and Jokers kept? The draft drops Aspects, which are in the game now.
3. Is level 24 the goal for this release?
4. Do you agree to cutting gear generation, zones and quests from this rework?
