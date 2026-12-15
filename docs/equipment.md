# Equipment, money and difficulty

Every number is in one of three files, and nothing else in the game has one of its own.

| File | What it decides |
| --- | --- |
| `src/models/gear.ts` | Limits on worn gear, weapon damage by level, prices, money on monsters, how often gear drops again |
| `src/models/difficulty.ts` | The five difficulties, skill points, alertness, and what a slip, a fall or a trap costs |
| `src/models/stats.ts` | What a stat point is worth |

## Gear

Items are in `src/data/equipment.ts`. Give one a `slot`, a `level` and a `source`:

- `shop`: sold, and never dropped. `drop`: found, and never sold. `both`. `starter`: a new character's, worth nothing.
- `soak` takes a percent off every blow. `evasion` makes you that much harder to hit. `stats` adds points, and `bonus` adds
  a percent to a skill. A weapon with no `damage` does what its level does (`weaponDamage`).
- All worn gear together stops at `GEAR_MOST`: 40% soak, 20% evasion, 15% to a skill, 5 points to a stat and 10 in all.
- Wearing it needs its level.

### Armour and shields

Armour (head, body, arms, legs, hands, feet, waist, wrist, and what is cloth or armour at the neck) says its `kind` and nothing
else about blows: `guards` works out soak and evasion from level, place and kind. A `drop` is a fifth better than a shop's.

| Kind | Soak | Evasion | Stealth |
| --- | --- | --- | --- |
| light | none | most | no change |
| medium | about half of heavy | about half of light | each piece costs 1 to 6, 22 in all |
| heavy | most | none | no going unseen at all |

Rings, trinkets and neck jewellery are not armour and keep their own numbers.

A shield says its `size`. It has no soak: it takes the damage of blows after wards, before health, until used up, and comes
back over ten beats away from a fight. It takes a share of `17 + 5 x level`: buckler 8% (and +2% evasion), heater 14%, tower
20% (but 3% easier to hit and 5 off stealth). `node scripts/gear.mjs` compares them; `node scripts/balance.mjs` after any change.

## What monsters leave

All gear is white (no extras), blue (one or two) or orange (three or four). `gearFrom` in `src/engine/combat.ts` decides what falls:

- A monster with gear in its `loot` leaves that and no other. The first kill gives every piece; after that one kill in five
  gives one, and a mini-boss or boss always gives one. Any other monster leaves a piece made for its level, as often.
- Each drop rolls its tier: 75, 21 and 4 in a hundred. A mini-boss or boss never leaves white, and adds an orange piece 15% or
  30% of the time.
- A written piece keeps its name, place, level, kind and damage. The extras in `src/data/equipment.ts` are its theme: they are
  rolled first, at the size its level gives, and others only after them. Blue is called “Fine …” and orange “Fabled …”. Its id is
  `own:<item>:<tier>:<seed>` (`generateOwn` in `src/engine/gearGen.ts`); `plainId` gives the item it came from.
- Loot that is not worn (keys, notes, draughts) falls until somebody has it.

## Money

The unit is CR, the item `coins`. A shop asks for about `5 x level^1.5` and gives 40%. Found gear is worth 1.75 times as
much. A person sells gear if `shop.slots` in `src/data/people.ts` names slots: the newest of each kind or size, or the newest
three where there are none, up to two levels above the buyer, so a shop grows with the player and no list is kept by hand.

## Food, draughts and the bank

| | Price | Does |
| --- | --- | --- |
| Loaf, danish (Hob) | 5, 15 CR | Wounds close 2 or 3 times as fast for 40 beats of being hurt. Not in a fight |
| Mending draught, levels 1, 4, 8, 12, 16 and 20 (Pell) | 6 × its level + 4 CR | `80 × its level / (its level + yours)` percent of health, at most 50. Takes the beat |
| Clear draught (Pell) | 40 CR | 50 spirit. Takes the beat |

After any draught, another can be drunk 10 beats later, counted inside one fight. Pell shows the two strengths nearest the buyer. Everything with
a `price` sells for 40% of it. Tansy in the market keeps money and things (`deposit`, `withdraw`, `balance`; 30 different things), and a death does not
touch them. A guild has the same, shared, with 60 (`guild deposit`, `guild log`, `guild access`).

Everything worn can add 5 points to one stat and 10 in all. From level 40 that is 8 and 18.

## Difficulty

A check with an everyday skill is the skill's **rating** plus the task's difficulty, plus or minus 5% for each level above or
below the task, within 5% to 95%. The rating is 15, one for each point of the stat, two for each skill point (one a level, 20 at
most in a skill), and gear and effects: 100 at most.

| simple | easy | average | hard | extreme |
| --- | --- | --- | --- | --- |
| +60 | +30 | 0 | -25 | -50 |

Every lock, trap, climb, push, trail and breakable thing says its own in its area file (`difficulty`, `breakDifficulty`, the
trap's own, or an exit's), and every monster its `alertness`. [difficulty.md](difficulty.md) lists them all. Fights, fleeing and
rescue keep their own numbers.

| Skill | Stat | Used for |
| --- | --- | --- |
| Athletics | Might | Climbing, forcing, pushing |
| Lockpicking | Precision | Locks and traps |
| Perception | Wits | Finding what is hidden |
| Stealth | Agility | Entering a room without being attacked on sight |
| Lore | Wits | What `consider` tells you about a monster |

## Recovery

One percent of full health a beat standing, five resting, and ten resting by the fountain (`restful` on an object). Fifty
Endurance doubles all of it. Monsters heal as a player does standing. `regrows` on a monster multiplies that, for trolls.
