import { worthTo } from './rework';
import type {
  AttributeId,
  Character,
  EquipSlot,
  ItemDefinition,
  ItemId,
  SkillId,
  World,
} from './types';
import { SKILL_ATTRIBUTES } from '../data/skills';
import { POINT_PERCENT, RATING_MOST, SKILL_BASE } from './difficulty';
import { EQUIP_SLOTS, GEAR_MOST, gearSkill, gearStat, sellPrice, COINS } from './gear';
import { CHECK_PERCENT, STAT_MOST, evenStats, healthAt, statPercent } from './stats';

export { EQUIP_SLOTS } from './gear';
export { ATTRIBUTES, ATTRIBUTE_LABELS } from './stats';

export { SKILLS, SKILL_ATTRIBUTES, SKILL_LABELS, SKILL_SOURCE } from '../data/skills';

export interface CharacterOptions {
  name?: string;
  portrait?: string;
  attributes?: Partial<Record<AttributeId, number>>;
  skills?: Partial<Record<SkillId, number>>;
  hpMax?: number;
}

export function createCharacter(options: CharacterOptions = {}): Character {
  const attributes = { ...evenStats(), ...options.attributes };
  // No classes and no training: ranks stay at nothing until a card grants them.
  const skills: Record<SkillId, number> = {
    athletics: 0,
    lockpicking: 0,
    perception: 0,
    stealth: 0,
    lore: 0,
    disarm: 0,
    haggling: 0,
    firstaid: 0,
    tracking: 0,
    meditation: 0,
    combat: 0,
    ...options.skills,
  };
  const hpMax = options.hpMax ?? healthAt(1, statPercent('endurance', attributes.endurance));

  return {
    name: options.name ?? 'Wanderer',
    ...(options.portrait ? { portrait: options.portrait } : {}),
    attributes,
    skills,
    hp: { current: hpMax, max: hpMax },
    inventory: [],
    equipment: Object.fromEntries(EQUIP_SLOTS.map((s) => [s, null])) as Record<EquipSlot, ItemId | null>,
    effects: [],
    xp: 0,
    level: 1,
    cards: [],
  };
}

/** The everyday skills, which points can go into. Fighting is not one. */
export const TRAINABLE = ['lockpicking', 'stealth', 'perception', 'athletics', 'lore', 'disarm', 'haggling', 'firstaid', 'tracking', 'meditation'] as const;

/** What points and cards have put into a skill, as a percent. Nothing means it is untrained. */
export const skillRanks = (character: Character, skill: SkillId): number =>
  ((character.training as Partial<Record<SkillId, number>> | undefined)?.[skill] ?? 0) * POINT_PERCENT + (character.skills[skill] ?? 0);

/** One skill point a level, the first included, less what has been spent. */
export function skillPointsLeft(character: Character): number {
  const spent = Object.values(character.training ?? {}).reduce((sum, count) => sum + (count ?? 0), 0);
  return Math.max(0, character.level - spent);
}

/** What makes up someone's rating in an everyday skill. */
export function ratingParts(world: World, character: Character, skill: SkillId) {
  const effects = character.effects.reduce((sum, effect) => sum + (effect.modifiers?.skills?.[skill] ?? 0), 0);
  return {
    base: SKILL_BASE,
    stat: attributeValue(world, character, SKILL_ATTRIBUTES[skill]),
    points: (character.training?.[skill] ?? 0) * POINT_PERCENT,
    gear: gearSkill(world, character, skill) + character.skills[skill] + effects,
  };
}

export function skillRating(world: World, character: Character, skill: SkillId): number {
  const { base, stat, points, gear } = ratingParts(world, character, skill);
  return Math.min(RATING_MOST, base + stat + points + gear);
}

/** Percent added to a skill in a fight: its rank, its stat, gear and anything in effect. */
export function skillModifier(world: World, character: Character, skill: SkillId): number {
  const attribute = SKILL_ATTRIBUTES[skill];
  let total =
    attributeValue(world, character, attribute) * CHECK_PERCENT +
    skillRanks(character, skill) +
    gearSkill(world, character, skill);
  for (const effect of character.effects) {
    total += effect.modifiers?.skills?.[skill] ?? 0;
  }
  return total;
}

/** A stat with what gear adds to it. */
export function attributeValue(world: World, character: Character, attribute: AttributeId): number {
  let total = character.attributes[attribute] + gearStat(world, character, attribute);
  for (const effect of character.effects) {
    total += effect.modifiers?.attributes?.[attribute] ?? 0;
  }
  return Math.min(STAT_MOST + GEAR_MOST.stat, total);
}

export function inventoryQty(character: Character, itemId: ItemId): number {
  // A bound copy is held apart from the rest, so there can be more than one entry.
  return character.inventory.reduce((sum, entry) => (entry.itemId === itemId ? sum + entry.qty : sum), 0);
}

export function hasItem(character: Character, itemId: ItemId): boolean {
  return inventoryQty(character, itemId) > 0;
}

export function addItem(character: Character, itemId: ItemId, qty = 1): void {
  const existing = character.inventory.find((entry) => entry.itemId === itemId && !entry.outcasteBound);
  if (existing) existing.qty += qty;
  else character.inventory.push({ itemId, qty });
}

export function removeItem(character: Character, itemId: ItemId, qty = 1): boolean {
  const mine = character.inventory.filter((entry) => entry.itemId === itemId);
  if (mine.length === 0 || inventoryQty(character, itemId) < qty) return false;
  // Bound copies go last.
  let left = qty;
  for (const entry of [...mine].sort((a, b) => Number(Boolean(a.outcasteBound)) - Number(Boolean(b.outcasteBound)))) {
    const taken = Math.min(entry.qty, left);
    entry.qty -= taken;
    left -= taken;
  }
  character.inventory = character.inventory.filter((entry) => entry.itemId !== itemId || entry.qty > 0);
  const remaining = inventoryQty(character, itemId);
  let worn = EQUIP_SLOTS.filter((slot) => character.equipment[slot] === itemId);
  for (const slot of [...worn].reverse()) {
    if (worn.length <= remaining) break;
    character.equipment[slot] = null;
    worn = worn.filter((each) => each !== slot);
  }
  return true;
}

/** Copies carried and not in use. */
export function spareQty(character: Character, item: ItemDefinition): number {
  const used = item.slot ? EQUIP_SLOTS.filter((slot) => character.equipment[slot] === item.id).length : 0;
  return Math.max(0, inventoryQty(character, item.id) - used);
}

export function equippedItem(
  world: World,
  character: Character,
  slot: EquipSlot,
): ItemDefinition | undefined {
  const id = character.equipment[slot];
  return id ? world.items[id] : undefined;
}

/** What every miniature carried is worth at the temple. */
export function miniatureXp(world: World, character: Character): number {
  return character.inventory.reduce((sum, { itemId, qty }) => {
    const miniature = world.items[itemId]?.miniature;
    return sum + (miniature ? worthTo(character, miniature) * qty : 0);
  }, 0);
}

/** What everything carried would fetch. Coins are items like any other. */
export function worth(world: World, character: Character): number {
  return character.inventory.reduce(
    (total, entry) => total + (entry.itemId === COINS ? 1 : world.items[entry.itemId] ? sellPrice(world.items[entry.itemId]!) : 0) * entry.qty,
    0,
  );
}
