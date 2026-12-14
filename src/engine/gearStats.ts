/**
 * What a character's equipment comes to in a fight, and what changing it would do. Both are read
 * from the same functions the fight uses, on a copy, so the numbers shown are the numbers rolled.
 */
import { asKnown, loreOf } from './lore';
import { SKILL_LABELS, TRAINABLE, addItem, skillRating, spareQty } from '../models/character';
import { gearEvasion, gearSoak, heldShield, gearPower } from '../models/gear';
import { equipItem, unequipSlot } from '../models/progression';
import type { Character, EquipSlot, GameState, ItemDefinition, World } from '../models/types';
import { playerAttackBonus, playerDamage, playerDefence } from './combat';
import { harmTimes, insight, strength } from './royalFight';

export const tenth = (value: number) => Math.round(value * 10) / 10;

const signed = (value: number) => (value > 0 ? `+${tenth(value)}` : value < 0 ? `−${tenth(-value)}` : '0');

export interface CombatNumbers {
  /** The weapon alone, and a hit of yours with everything added. */
  weapon: [number, number];
  hit: [number, number];
  average: number;
  bonus: number;
  toHit: number;
  critical: number;
  /** Percent off damage taken: in all, and from gear alone. */
  soak: number;
  gearSoak: number;
  /** Percent off a foe's chance to hit: in all, and from gear alone. */
  evasion: number;
  gearEvasion: number;
  health: number;
  shield: number;
}

export function combatNumbers(world: World, state: GameState): CombatNumbers {
  const weapon = playerDamage(world, state);
  const bonus = strength(world, state);
  const hit: [number, number] = [tenth(weapon[0] * (1 + bonus / 100)), tenth(weapon[1] * (1 + bonus / 100))];
  return {
    weapon,
    hit,
    average: tenth(((weapon[0] + weapon[1]) / 2) * (1 + bonus / 100)),
    bonus,
    toHit: playerAttackBonus(world, state),
    critical: insight(world, state) + gearPower(world, state.character, 'critical'),
    soak: tenth((1 - harmTimes(world, state)) * 100),
    gearSoak: tenth(gearSoak(world, state.character)),
    evasion: tenth(playerDefence(world, state)),
    gearEvasion: tenth(gearEvasion(world, state.character)),
    health: state.character.hp.max,
    shield: heldShield(world, state.character)?.of ?? 0,
  };
}

/** The world as this character can read it: gear gives only what Lore has shown. */
function asRead(world: World, character: Character): World {
  const rating = loreOf(world, character);
  const items = new Proxy({} as World['items'], {
    get: (_, key: string) => {
      const item = world.items[key];
      return item && asKnown(item, rating, character.identified);
    },
  });
  return { ...world, items };
}

/** What putting something on, or emptying a place, looks to do, going only by what can be read. */
export const gearPreview = (world: World, state: GameState, change: ItemDefinition[] | EquipSlot[]): GearChange[] =>
  gearChanges(asRead(world, state.character), state, change);

/** The same game with something put on, or a place emptied. The real one is not touched. */
function wearing(world: World, state: GameState, change: ItemDefinition[] | EquipSlot[]): GameState {
  const character = structuredClone(state.character);
  for (const each of change) {
    if (typeof each === 'string') unequipSlot(world, character, each);
    else {
      // It may still be on a shop's shelf, or a second copy of a worn ring.
      if (spareQty(character, each) < 1) addItem(character, each.id);
      equipItem(world, character, each);
    }
  }
  return { ...state, character };
}

export interface GearChange {
  label: string;
  from: string;
  to: string;
  by: string;
  better: boolean;
}

export function gearChanges(world: World, state: GameState, change: ItemDefinition[] | EquipSlot[]): GearChange[] {
  const next = wearing(world, state, change);
  const [now, then] = [combatNumbers(world, state), combatNumbers(world, next)];
  const rows: GearChange[] = [];
  const row = (label: string, from: number, to: number, unit = '') => {
    const by = tenth(to - from);
    if (by) rows.push({ label, from: `${tenth(from)}${unit}`, to: `${tenth(to)}${unit}`, by: `${signed(by)}${unit}`, better: by > 0 });
  };
  if (now.hit[0] !== then.hit[0] || now.hit[1] !== then.hit[1]) {
    rows.push({
      label: 'Damage a hit',
      from: now.hit.join('–'),
      to: then.hit.join('–'),
      by: `${signed(then.average - now.average)} average`,
      better: then.average > now.average,
    });
  }
  row('To hit', now.toHit, then.toHit, '%');
  row('Critical', now.critical, then.critical, '%');
  row('Less damage taken', now.soak, then.soak, '%');
  row('Harder to hit', now.evasion, then.evasion, '%');
  row('Health', now.health, then.health);
  row('Shield takes', now.shield, then.shield);
  for (const skill of TRAINABLE) {
    row(SKILL_LABELS[skill], skillRating(world, state.character, skill), skillRating(world, next.character, skill));
  }
  return rows;
}

/** For the story: what putting it on or taking it off just did. */
export function changeText(world: World, state: GameState, change: ItemDefinition[] | EquipSlot[]): string {
  const rows = gearChanges(world, state, change);
  return rows.length === 0
    ? ''
    : ` ${rows.map((row) => `${row.label} ${row.from} → ${row.to}`).join('. ')}.`;
}
