# Handoff to Antigravity: monster types with armour and their own skills

Written 13 December 2026 by Claude, at the owner's request. Read `HANDOFF.md` for the rules of the codebase and
`docs/antigravity-handoff.md` for how to check and publish. `docs/monster-rework.md` is the owner's wider design.
This file is the one slice to build now.

**Start from branch `battlefield-check`** (not `main`, which is what is live). Work on your own branch off it.
Do not push to `main` or restart the live game: only the owner can ask for that.

## Goal

Every monster belongs to one of seven types. The type gives it armour and skills, some of which leave a state on
the player. The counters players already have (Pierce, Cleave, sunder, Parry, silence, draughts) then matter.

## What exists

| Piece | Where | State |
| --- | --- | --- |
| The seven types: stats, armour %, skills, `buildKit(type, level, rank)` | `src/data/mobKits.ts` | Written, used by nothing |
| One timed-effect system (all the states, stacking, grace against holds) | `src/engine/effects.ts`, `tests/effects.test.ts` | Written, used by nothing in a fight |
| 89 monsters, each with level, rank, stats and named skills | `src/data/mobs.ts` | No type yet |
| Strength from level and rank | `makeMob` in `src/engine/foes.ts` | Works |
| Monster's turn | `mobSwings`, `nextSkill`, `peekMobSkill` in `src/engine/combat.ts` | Plain blows and damage multipliers only |
| Player hitting a monster | `strikeMob`, `ambush`, `artOps` in `src/engine/combat.ts`; `src/engine/royalFight.ts` | No armour |
| States a player puts on a monster | `mob.tags`, `addTags` in `src/engine/royalFight.ts` | Works |
| Reach of a monster skill on the grid | `MONSTER_SKILL_SPECS` in `src/engine/battlefield.ts` | By skill name |

A monster skill cannot yet put any state on a player. That is the main new work.

## Build in this order, one commit each

### 1. Give every monster a type
- Add `type: ArchetypeId` to the entries in `mobs.ts` (and any monsters an area file declares). Choose from the
  description: warriors and golems are brutes; thieves and scouts skirmishers; casters hexers; animals beasts;
  guards and constructs sentinels; ghosts and demons horrors; archers marksmen. Training dummies get none.
- Test: every monster that is not training rank has a type.

### 2. Armour
- `MobDefinition.armour` = the type's percent (bosses may keep the same figure).
- Weapon damage against it is reduced by that percent. Anything that says it ignores armour (Pierce, its tiers
  and the same wording elsewhere) skips it. Cleave tier 3 is about shields and ward; read its text.
- `sunder` takes 25% of the armour per stack, two stacks at most.
- Armour must not make fights longer on average: lower `hp` in `makeMob` by the same share, so armour changes
  which attack is good, not how strong the monster is. The owner's rule: a monster is as strong as one player of
  its level.
- `consider` and `examine` should say that a foe is armoured.

### 3. Type skills
- Feed `buildKit` into `makeMob`: the type's skills replace the generic ones. Keep a monster's own flavour
  skill (Venom Bite, Wing Buffet and so on) where it has one, as one of its allowed number.
- Count: 1 skill at levels 1-5, 2 at 6-24, 3 at 25 and up, one more for a boss past level 5
  (`skillsAllowed` already does this).
- Every new skill name needs a reach in `MONSTER_SKILL_SPECS`, and `tests/help.test.ts` and `world.test.ts`
  must still pass.

### 4. States on the player
Keep one `Effects` value (from `effects.ts`) for the player in `state.fight`, so it ends with the fight. A skill
with `gives` and `beats` applies it when its blow lands. Show each on the board token and in `affects`.

| State | On the player | Answered by |
| --- | --- | --- |
| stagger | loses the next activation | grace beat after (see `GRACE`) |
| bleed, burn, poison | damage each beat per stack | Spring Mend line, First Aid after the fight |
| sunder | armour and shield turn 25% less per stack | |
| rooted | cannot step | |
| silence | vocal skills refused (Taunt is vocal) | |
| curse | healing halved | |
| chill | Move down one square per stack | |
| blind | next attack at -80% to hit | |
| disarmed | fights bare-handed | Boxing |
| taunted | can only target the taunter | |
| revealed | stealth and unseen are lost | |
| fear | cannot attack for the duration | |

No fear or silence from monsters below level 11. `nextSkill` already skips a silenced monster; only skills marked
`vocal` should be stopped by silence.

### 5. Not in this slice
Behaviour on the grid by type (who to target, keeping distance), one action per beat for the whole room on a
server, and monsters spending Spirit like players. Those are the next steps in `monster-rework.md`.

## Checks

```powershell
npx tsc --noEmit --noUnusedLocals
```

```powershell
npx vitest run
```

- A full run takes about eleven minutes. Run it on an idle machine.
- `tests/balance.test.ts`, `groups.test.ts` and `journey.test.ts` will move. Figures were set for monsters with no
  armour or states. Tune the data, not the test limits; if a limit truly has to change, tell the owner why.
- `tests/journey.test.ts` must still reach level 20.
- Raise `VERSION` in `public/sw.js` by one.
- Look at it in a browser on your own port (see `antigravity-handoff.md`), never `localhost:12000` or 12001.

## Being changed on this branch at the same time

Since this was written, spirit no longer refills when a fight ends and Meditation has been added
(`src/engine/recovery.ts`, `settleSpirit` in `combat.ts`, `commands.ts`, the skill tables). Claude is next on Lore
identification of items, and Royal card kits, auras and Major Arcana. Pull `battlefield-check` before you start
and before you merge; `combat.ts` is the file most likely to conflict.
