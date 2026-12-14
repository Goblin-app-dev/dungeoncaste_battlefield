import { spiritAt } from './rework';
import { isLight } from './gear';
import { suitTotal } from './cards';
import { attributeValue, hasItem, spareQty } from './character';
import { LEVEL_MOST, healthAt, statPercent } from './stats';
import { equipSlotFor, wearTrouble } from './gear';
import type { Character, EquipSlot, ItemDefinition, World } from './types';

/** Total XP needed to reach a level: 0, 100, 300, 600, 1000... */
export function xpForLevel(level: number): number {
  return 50 * level * (level - 1);
}

/** Progress through the current level, for the XP bar. */
export function levelProgress(character: Character): { current: number; needed: number } {
  const floor = xpForLevel(character.level);
  if (character.level >= LEVEL_MOST) return { current: 1, needed: 1 };
  return {
    current: Math.max(0, character.xp - floor),
    needed: xpForLevel(character.level + 1) - floor,
  };
}

/** Full health worked out afresh: what stats, gear, levels and hearts have given. */
export function fullHealth(world: World, character: Character): number {
  const endurance = attributeValue(world, character, 'endurance');
  return healthAt(character.level, statPercent('endurance', endurance) + suitTotal(character, 'hearts'));
}

/** Makes a change, and gives the health that comes of it. */
export function changeHealth(world: World, character: Character, change: () => void): void {
  const before = fullHealth(world, character);
  change();
  character.spiritMax = spiritAt(character.level, statPercent('resolve', attributeValue(world, character, 'resolve')));
  if ((character.spirit ?? 0) > character.spiritMax) character.spirit = character.spiritMax;
  const gained = fullHealth(world, character) - before;
  character.hp.max += gained;
  character.hp.current += gained;
}

/** Gear moves only the most health there can be, or taking it off and on would heal. */
function changeGear(world: World, character: Character, change: () => void): void {
  const { current } = character.hp;
  changeHealth(world, character, change);
  character.hp.current = Math.min(current, character.hp.max);
}

export function equipItem(world: World, character: Character, item: ItemDefinition): boolean {
  // With Dual Wield, a light blade drawn while one is in hand goes to the empty shield arm.
  const second =
    isLight(item) && Boolean(character.arts?.dualWield) && Boolean(character.equipment.weapon) && !character.equipment.shield;
  const target = second ? 'shield' : equipSlotFor(character, item);
  if (!target || wearTrouble(character, item) || !hasItem(character, item.id) || spareQty(character, item) < 1) return false;
  changeGear(world, character, () => (character.equipment[target] = item.id));
  return true;
}

/** Puts one weapon set away and takes up the other. */
export function swapWeapons(world: World, character: Character): void {
  changeGear(world, character, () => {
    if (character.readied) delete character.readied;
    else character.readied = 'ranged';
  });
}

export function unequipSlot(world: World, character: Character, slot: EquipSlot): void {
  changeGear(world, character, () => (character.equipment[slot] = null));
}

/**
 * Adds XP and applies every level it pays for. Each level raises health and
 * restores it. Skill never comes from levels, only from court cards.
 */
export function gainXp(world: World, character: Character, amount: number): number[] {
  character.xp += amount;
  const reached: number[] = [];
  while (character.level < LEVEL_MOST && character.xp >= xpForLevel(character.level + 1)) {
    changeHealth(world, character, () => (character.level += 1));
    character.hp.current = character.hp.max;
    reached.push(character.level);
  }
  return reached;
}
