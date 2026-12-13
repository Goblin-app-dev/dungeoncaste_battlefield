# Review of the Skills & Progression Rework Plan (draft of 2026-12-13)

## Verdict

The direction is good: one effects system, preview of what unlocks next, two skill tracks, and monsters built
to give every counter-skill something to counter. It is also five projects in one. Build it in slices that each
ship, and settle the points below first.

## Fix before any code

**Things that would not work as written**

1. **Raising `RANK_EDGE` to 2.2x / 3.5x does not only raise XP.** In `engine/foes.ts` the same number sets a
   monster's health, damage and Spirit. Bosses would become far stronger. Use a separate XP multiplier.
2. **Monsters have no armour, shield or ward.** Cleave and Pierce (all tiers), `sunder` and Maelstrom would do
   nothing. Give monsters defences before building those skills.
3. **No monster is above level 20.** Levels 21–50 have pacing bands, Arcana and Sovereign ranks but nothing to
   fight. Build to 20–24 first and leave the rest as data for later.
4. **Ambush places you "behind" a foe, but the grid has no facing.** Define it, for example: a square next to the
   foe on the side away from where the monsters started. On a shared field, moving monsters to the centre moves
   them for everyone, so an opener should only work when nobody is already fighting.
5. **The new effects change what is saved.** Today an older save version is refused and the player starts again.
   This needs a migration for existing characters before it goes live.

**Contradictions**

| Where | Conflict |
| --- | --- |
| Roadmap vs tier gating | Kick T2 is listed for levels 1–5, but Tier 2 needs level 10 |
| Effects vs Queen of Clubs | Reflect is "fully retired", yet her aura and Flame Barrier reflect damage |
| Effects vs Second Wind | Haste is "omitted", but Second Wind grants an extra attack |
| Effects vs skills | Trip T2 uses "slow" and Bash T2 "channelling"; neither is defined |
| Section 7 vs section 8 | Arcana are "three stronger versions of one aura" in one and "Aura, Catalyst, Finisher" in the other |
| Pillar 1 vs section 7 | "Aspect fork" is a level reward, but "Aspect switching is omitted". Aspects are built and in the game |
| Section 8 | Bedrock is written out in full and also still "to confirm" |
| Section 11 | The "9 baseline failures" are fixed. All tests passed before this work |

**Missing**

- How the 10 non-combat skills get points: how many, how often, what caps them. Today only cards grant skill.
- Whether "wait" counts beats or turns. Use beats for everything in a fight; round length is adjustable.
- Stacking with a group. Four players could run four auras; say the same aura never stacks.
- What happens to Jokers (`jokerbind` exists).
- Stun lock: Bash, Trip, Push and Sweep from a group can hold a boss forever. The immunity window after
  `stagger` must apply to monsters too, and be longer for bosses.

## Suggested improvements

- **Balance:** Dual Wield gives two attacks at only -10% from Tier 2, close to double damage, far ahead of Pierce.
  Give the off hand half damage instead of a hit penalty.
- **Turtle:** higher tiers root you longer, which reads as a punishment. Keep 1 beat and raise only the block.
- **Positional play:** give the grid more to do with what you already have: Push into a wall or a foe (in the
  plan), flanking (+hit when an ally is on the far side), and opportunity attacks when leaving reach.
- **Telegraphs:** "every skill solves a problem" only works if players see the problem coming. Show each
  monster's next skill and its area on the grid a beat early.
- **BROKEN:** show the warning on the stat screen before the point is spent, not after.
- **Gear generation** (rarity, affixes, identification) is its own project and nothing in the skills depends on
  it. Move it to a separate plan, with zones and quests in a third.

## Coding plan

Each slice ends with all tests passing and something playable. New rules go in data with tests beside them, and
the balance simulations (`journey`, `groups`, `balance`) are re-run after every slice that changes a number.

| # | Slice | Main files | Done when |
| --- | --- | --- | --- |
| 0 | Settle the points above | the plan | One agreed unlock table, levels 1–50 |
| 1 | One timed-effects system, same behaviour as today, plus save migration | `models/types.ts`, new `engine/effects.ts`, `combat.ts`, `royalFight.ts`, `storage/save.ts` | Old saves load; no test changes its expected numbers |
| 2 | Control effects on the grid: stagger, rooted, knockback, fear, silence, immunity window | `effects.ts`, `battlefield.ts`, `BattlefieldOverlay.tsx` | A monster can be rooted, pushed and silenced, and it shows |
| 3 | Stats and pools: `spiritAt`, anti-dump roles, BROKEN, Spirit draughts | `models/stats.ts`, `progression.ts`, `gear.ts` | New numbers on the character panel; simulations pass |
| 4 | Monster archetypes, defences and vocal tags (`buildMobKit`), separate XP multiplier | `engine/foes.ts`, `data/mobs.ts` | Every counter in the plan has a monster that needs it |
| 5 | Unlock slots, tier gating, preview of what is next, stat trade-in | new `data/combatSkills.ts`, `train.ts`, `CharacterPanel.tsx` | A slot can be spent, saved and seen on both screens |
| 6 | The first five skills: Kick, Boxing, Dodge, Bash, Push, plus the command row for them | `data/combatSkills.ts`, `combat.ts`, `ActionPanel.tsx`, `autoRules.ts` | Levels 1–5 play with a choice each level |
| 7 | The other eight skills and Ambush | same | All 39 tiers usable and tested |
| 8 | Royal kits, one suit at a time, with the aura selector | `data/royals.json`, `scripts/royal-cards.mjs`, `cards.ts` | Each suit ships alone; old card locks carry over |
| 9 | Major Arcana to level 35 | `royals.ts` | Only after content reaches those levels |
| Later | Sovereign, gear generation, zones and quests | separate plans | |

Start with slice 1. It is the one everything else stands on and the costliest to get wrong.

## Questions only you can answer

1. Do existing characters keep their progress, or does everyone start again?
2. Are Aspects and Jokers kept or removed?
3. Is the target level 24 for this release, with 25–50 later?
