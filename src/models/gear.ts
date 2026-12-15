import { casteSuit } from './caste';
import type { ArmourKind, AttributeId, Character, EquipSlot, ItemDefinition, MobRank, ShieldSize, SkillId, World, PowerId } from './types';

/**
 * What equipment is worth, in a fight and in the shops. Every rule about gear is here, so an
 * item in data/equipment.ts is only its level, its slot and what makes it different.
 */

export const EQUIP_SLOTS: EquipSlot[] = [
  'weapon',
  'shield',
  'ranged',
  'head',
  'neck',
  'body',
  'arms',
  'hands',
  'waist',
  'legs',
  'feet',
  'wrist',
  'ring',
  'ring2',
  'trinket',
];

export const SLOT_LABELS: Record<EquipSlot, string> = {
  weapon: 'weapon',
  ranged: 'ranged weapon',
  shield: 'shield',
  head: 'head',
  neck: 'neck',
  body: 'body',
  arms: 'arms',
  hands: 'hands',
  waist: 'waist',
  legs: 'legs',
  feet: 'feet',
  wrist: 'wrist',
  ring: 'left ring',
  ring2: 'right ring',
  trinket: 'trinket',
};

/** Equipment slots an item's slot category can occupy (rings can go on either hand). */
export function slotsFor(slot: EquipSlot): EquipSlot[] {
  return slot === 'ring' || slot === 'ring2' ? ['ring', 'ring2'] : [slot];
}

/** Where this thing can go. A missile weapon has a place of its own, beside the melee set. */
export function placesFor(item: ItemDefinition): EquipSlot[] {
  if (!item.slot) return [];
  return item.slot === 'weapon' && item.rangeType === 'missile' ? ['ranged'] : slotsFor(item.slot);
}

/** Small enough for the other hand: daggers, knives, shivs and shortswords, never anything thrown or shot. */
export const isLight = (item: ItemDefinition | undefined): boolean =>
  item?.slot === 'weapon' && item.rangeType !== 'missile' && /dagger|knife|shiv|shortsword/i.test(`${item.name} ${item.keywords.join(' ')}`);

/** The weapon in the off hand, which is where a shield would be. */
export function offWeapon(world: World, character: Character): ItemDefinition | undefined {
  const item = inUse(character, 'shield') ? world.items[character.equipment.shield ?? ''] : undefined;
  return item?.slot === 'weapon' ? item : undefined;
}

/** Whether what is in this slot counts now: the ranged weapon, or the weapon and shield, never both. */
export function inUse(character: Character, slot: EquipSlot): boolean {
  return character.readied === 'ranged' ? slot !== 'weapon' && slot !== 'shield' : slot !== 'ranged';
}

/** The weapon in hand, from whichever set is readied. */
export function handWeapon(world: World, character: Character): ItemDefinition | undefined {
  return world.items[character.equipment[character.readied === 'ranged' ? 'ranged' : 'weapon'] ?? ''];
}

/** Which slot equipping `item` should fill: prefers an open ring slot before replacing the left ring. */
export function equipSlotFor(character: Character, item: ItemDefinition): EquipSlot | undefined {
  if (!item.slot) return undefined;
  const choices = placesFor(item);
  return choices.find((slot) => !character.equipment[slot]) ?? choices[0];
}

/** Which equipped slot currently holds `itemId`, if any (prefers right ring first when removing). */
export function wornSlotOf(character: Character, itemId: string): EquipSlot | undefined {
  for (const slot of [...EQUIP_SLOTS].reverse()) {
    if (character.equipment[slot] === itemId) return slot;
  }
  return undefined;
}

/** The most that everything worn can add up to. */
export const GEAR_MOST = {
  /** Percent off the damage you take. */
  soak: 40,
  /** Percent off every foe's chance to hit. */
  evasion: 20,
  /** Percent added to any one skill. */
  skill: 15,
};

/** The most stat points that everything worn can add: in all, and in any one stat. More for the gear of the late game. */
export function gearStatMost(level: number): { all: number; one: number } {
  return level >= 40 ? { all: 18, one: 8 } : { all: 10, one: 5 };
}

/** A plain weapon of a level: it averages the level and three and a half, so it keeps up with health. */
export function weaponDamage(level: number): [number, number] {
  const twice = 2 * level + 7;
  const low = Math.round(twice / 3);
  return [low, twice - low];
}

/* ------------------------------------------------------------------- worn */

export function wornItems(world: World, character: Character): ItemDefinition[] {
  return EQUIP_SLOTS.flatMap((slot) => (inUse(character, slot) ? (world.items[character.equipment[slot] ?? ''] ?? []) : []));
}

const total = (world: World, character: Character, of: (item: ItemDefinition) => number | undefined) =>
  wornItems(world, character).reduce((sum, item) => sum + (of(item) ?? 0), 0);

/* ----------------------------------------------------------------- armour */

/** How much of a full set's worth each place on the body holds. */
const SHARE: Partial<Record<EquipSlot, number>> = {
  body: 0.3, head: 0.15, legs: 0.13, arms: 0.11, feet: 0.08, hands: 0.08, waist: 0.06, wrist: 0.045, neck: 0.045,
};
/** What medium armour takes off a stealth rating, for each piece. */
const STEALTH_COST: Partial<Record<EquipSlot, number>> = {
  body: 6, head: 3, legs: 3, arms: 3, feet: 2, hands: 2, waist: 1, wrist: 1, neck: 1,
};
/** What a full plain set of a level gives: evasion in light, and damage taken off in heavy. */
const FULL = {
  evasion: (level: number) => Math.min(20, 6 + 0.55 * level),
  soak: (level: number) => Math.min(40, 10 + 0.85 * level),
};
const KINDS: Record<ArmourKind, { soak: number; evasion: number }> = {
  light: { soak: 0, evasion: 1 },
  medium: { soak: 0.55, evasion: 0.45 },
  heavy: { soak: 1, evasion: 0 },
};
/** A named piece that only something carries is this much better than a shop's. */
const NAMED = 1.2;

/** What one thing gives against blows. Armour goes by its kind; anything else says for itself. */
export function guards(item: ItemDefinition): { soak: number; evasion: number } {
  if (item.size) return { soak: 0, evasion: SHIELDS[item.size].evasion };
  if (!item.kind || !item.slot) return { soak: item.soak ?? 0, evasion: item.evasion ?? 0 };
  const level = item.level ?? 1;
  const share = (SHARE[item.slot] ?? 0) * (item.source === 'drop' ? NAMED : 1);
  const part = (full: number, of: number) => Math.round(full * share * of * 10) / 10;
  return { soak: part(FULL.soak(level), KINDS[item.kind].soak), evasion: part(FULL.evasion(level), KINDS[item.kind].evasion) };
}

/** Percent this thing takes off a stealth rating. */
export function stealthCost(item: ItemDefinition): number {
  if (item.size) return SHIELDS[item.size].stealth;
  return item.kind === 'medium' && item.slot ? (STEALTH_COST[item.slot] ?? 0) : 0;
}

/** Any heavy piece worn, and there is no going unseen at all. */
export function tooHeavy(world: World, character: Character): ItemDefinition | undefined {
  return wornItems(world, character).find((item) => item.kind === 'heavy');
}

/* ---------------------------------------------------------------- shields */

/** What each size can take, as a share of 17 and five a level, and what else it does. */
export const SHIELDS: Record<ShieldSize, { name: string; share: number; evasion: number; stealth: number }> = {
  small: { name: 'buckler', share: 0.08, evasion: 2, stealth: 0 },
  medium: { name: 'heater', share: 0.14, evasion: 0, stealth: 0 },
  large: { name: 'tower', share: 0.2, evasion: -3, stealth: 5 },
};

/** The damage a held shield can take before it is used up. */
export function shieldHolds(item: ItemDefinition): number {
  if (!item.size) return 0;
  return Math.max(1, Math.round((17 + 5 * (item.level ?? 1)) * SHIELDS[item.size].share));
}

/** The shield in hand, how much it can take, and how much of that is left. */
export function heldShield(world: World, character: Character): { item: ItemDefinition; left: number; of: number } | undefined {
  const item = inUse(character, 'shield') ? world.items[character.equipment.shield ?? ''] : undefined;
  if (!item?.size) return undefined;
  const of = shieldHolds(item);
  return { item, of, left: Math.round(of * (1 - (character.shieldUsed ?? 0))) };
}

/** Puts what it can of a blow on the shield, and returns how much it took. */
export function takeOnShield(world: World, character: Character, damage: number): number {
  const shield = heldShield(world, character);
  if (!shield || shield.left <= 0 || damage <= 0) return 0;
  const taken = Math.min(shield.left, damage);
  // Kept as a share, so that changing shields does not fill one.
  character.shieldUsed = Math.min(1, (character.shieldUsed ?? 0) + taken / shield.of);
  return taken;
}

/** Beats away from a fight for an empty shield to be whole. */
const SHIELD_BACK = 10;

export function mendShield(character: Character): boolean {
  if (!character.shieldUsed) return false;
  const left = character.shieldUsed - 1 / SHIELD_BACK;
  if (left > 1e-9) character.shieldUsed = left;
  else delete character.shieldUsed;
  return true;
}

export function gearSoak(world: World, character: Character): number {
  return Math.min(GEAR_MOST.soak, total(world, character, (item) => guards(item).soak));
}

/** The most all worn gear can give of each power, whatever is piled on. */
export const POWER_MOST: Record<PowerId, number> = {
  critical: 20, damage: 20, accuracy: 10, pierce: 25, bleed: 30, burn: 30, stagger: 15, leech: 8,
  critward: 50, thorns: 20, resist: 40, mending: 50, spirit: 50,
};

export function gearPower(world: World, character: Character, power: PowerId): number {
  return Math.min(POWER_MOST[power], total(world, character, (item) => item.powers?.[power]));
}

export function gearEvasion(world: World, character: Character): number {
  return Math.min(GEAR_MOST.evasion, total(world, character, (item) => guards(item).evasion));
}

/** What gear adds to a skill, up to its limit. What armour costs stealth is taken off after, so the limit cannot hide it. */
export function gearSkill(world: World, character: Character, skill: SkillId): number {
  const added = Math.min(GEAR_MOST.skill, total(world, character, (item) => item.bonus?.[skill]));
  return skill === 'stealth' ? added - total(world, character, stealthCost) : added;
}

/** Points that gear adds to a stat. Past the limit in all, what is worn higher on the body counts first. */
export function gearStat(world: World, character: Character, wanted: AttributeId): number {
  const most = gearStatMost(character.level);
  let left = most.all;
  const given: Partial<Record<AttributeId, number>> = {};
  for (const item of wornItems(world, character)) {
    for (const [id, points] of Object.entries(item.stats ?? {}) as [AttributeId, number][]) {
      const added = Math.min(points, left, most.one - (given[id] ?? 0));
      given[id] = (given[id] ?? 0) + added;
      left -= added;
    }
  }
  return given[wanted] ?? 0;
}

/** Why this cannot be worn, or nothing if it can. */
export function wearTrouble(character: Character, item: ItemDefinition): string | undefined {
  if (!item.slot) return `The ${item.shortName} is not something you wear or wield.`;
  if ((item.level ?? 1) > character.level) {
    return `The ${item.shortName} needs level ${item.level}, and you are level ${character.level}.`;
  }
  const bound = character.inventory.find((entry) => entry.itemId === item.id && entry.outcasteBound);
  if (bound) {
    if (bound.boundOwner && bound.boundOwner !== character.name) {
      return `The ${item.shortName} is Outcaste-bound to ${bound.boundOwner}.`;
    }
    return undefined;
  }
  if (item.suit && casteSuit(character) !== item.suit) {
    return `The ${item.shortName} is locked to the ${item.suit} suit.`;
  }
  return undefined;
}

/* ------------------------------------------------------------------ money */

export const COINS = 'coins';

export const money = (amount: number) => `${amount.toLocaleString('en')} CR`;

/** Share of an item's price that a shop gives for it. */
const SELL_SHARE = 0.4;
/** What a thing that only monsters carry is worth, next to what a shop sells. */
const DROP_TIMES = 1.75;

const toFive = (amount: number) => Math.max(5, Math.round(amount / 5) * 5);

function slotTimes(slot: EquipSlot): number {
  if (slot === 'weapon') return 1.15;
  return slot === 'body' || slot === 'shield' ? 1 : 0.75;
}

/** What a shop asks. Only things with a place on the body have a price by level. */
export function buyPrice(item: ItemDefinition): number {
  if (!item.slot) return item.price ?? item.value ?? 0;
  const base = 5 * Math.round((item.level ?? 1) ** 1.5 + 1);
  return toFive(base * slotTimes(item.slot) * (item.source === 'drop' ? DROP_TIMES : 1));
}

/** What a shop gives. A new character's kit is worth nothing, or making characters would pay. */
export function sellPrice(item: ItemDefinition): number {
  if (item.id === COINS || item.source === 'starter') return 0;
  return item.slot || item.price ? Math.round(buyPrice(item) * SELL_SHARE) : (item.value ?? 0);
}

/** Money on a monster, for each of its levels. */
const MONEY: Record<MobRank, number> = { training: 1.5, normal: 2.2, 'mini-boss': 6.5, boss: 14 };

/** From a quarter less to a quarter more, by a draw from 0 to 100. */
export function moneyFrom(rank: MobRank, level: number, draw: number): number {
  return Math.max(1, Math.round(MONEY[rank] * level * (0.75 + draw / 200)));
}

/** Percent chance that a monster killed before leaves its gear again. The first time it always does. */
export const GEAR_AGAIN: Record<MobRank, number> = { training: 10, normal: 20, 'mini-boss': 35, boss: 50 };
