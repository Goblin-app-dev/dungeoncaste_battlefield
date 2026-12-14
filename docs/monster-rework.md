# Monster rework: monsters are combatants, like players

## Today

A monster has a level, a rank and four of the six attributes that matter in a fight. `engine/foes.ts` works
backwards from those to health, damage and Spirit, so a fight lasts about the right time. It has a move range,
a few skills used on a fixed beat count, and no armour, shield, ward, weapon or reach of its own.

## Proposal

**One combatant, two drivers.** Players and monsters are the same kind of thing in the engine. The only
difference is who chooses the action: a person, or the monster's behaviour.

| Each combatant has | Players | Monsters |
| --- | --- | --- |
| Six attributes | chosen | from level and archetype |
| HP and Spirit | `healthAt`, `spiritAt` | the same formulas, then a rank multiplier |
| Move | from Agility | the same, plus a creature trait (slow, fast, flying) |
| Weapon: range, damage type | equipped | natural weapon (bite, claw) or carried |
| Armour, shield, ward | equipped | hide, shell, carried shield |
| Skills | unlocked by slot | by level band and archetype |
| Timed effects | one system | the same system, both ways |

Rank (normal, mini-boss, boss) keeps separate multipliers for health, damage and experience, so raising the
reward never makes the monster harder by accident.

## Skills

- **Shared:** Kick, Bash, Push, Trip, Sweep, Taunt, Parry, Dodge, Cleave, Pierce, Turtle. A monster using one
  follows the player's rules: same cost, wait, contest and reach.
- **Monster only:** creature attacks such as Gnaw, Venom Bite, Web, Wing Buffet, Drink Deep, Howl, Terrifying
  Visage. Around 25 exist in `data/skills.ts` and `engine/battlefield.ts` to start from.
- **Player only:** Royal cards, Arcana, the non-combat skills.
- Count by band: 1 skill at levels 1–5, 2 at 6–24, 3 at 25 and up. Bosses get one more.

## Archetypes

The seven in the rework plan (Brute, Skirmisher, Hexer, Beast, Sentinel, Marksman, Horror) set the attribute
weights, the skill pool and the behaviour:

| Archetype | Behaviour on the grid |
| --- | --- |
| Brute | Goes for the nearest, pushes and staggers |
| Skirmisher | Flanks, hits the weakest, steps back |
| Hexer | Keeps its distance, silences and curses whoever uses skills |
| Beast | Rushes the most wounded, bleeds and poisons |
| Sentinel | Holds ground, guards others, taunts |
| Marksman | Stays at range, moves away when reached |
| Horror | Spreads fear and chill from the middle |

A monster's next skill is shown a beat early, so there is always something to answer it with.

## Targets

With a shared board a monster must pick one person: whoever taunted it, else by its behaviour above. Today each
player's fight runs the monster separately, so with four players it effectively acts four times. It should act
once a beat, for the room. This is the largest server change in the whole plan.

## Order of work

1. One combatant model and one effects system, behaving as now.
2. Monsters act once a beat for the whole room and pick a target.
3. Six attributes, HP, Spirit, move and defences from the shared formulas; re-run the balance simulations.
4. Archetypes, assigned to every entry in `data/mobs.ts` (about 90), with `buildMobKit`.
5. Shared skills and monster skills, added alongside the player skills as each one is built.

This replaces slices 1 and 4 in `archive/skills-rework-review.md`; the player skills follow step 3.

## Decided

- **A monster is as strong as one player of its level** (owner, 2026-12-13). A fair one-on-one is close to even
  before anyone plays well, so rooms of two or three same-level monsters are for groups. Encounter counts, the
  experience curve and the balance simulations have to be re-set to match in step 3.

## Still to decide

1. Do monsters regain Spirit and health between fights the way players do?
2. Do humanoid monsters drop the weapon and armour they are actually using?
