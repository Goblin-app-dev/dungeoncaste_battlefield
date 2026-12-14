import { asPercent } from './chance';
import { ATTRIBUTE_LABELS, SKILL_LABELS } from '../models/character';
import { weaponDamage , SHIELDS, guards, shieldHolds, stealthCost } from '../models/gear';
import type { AttributeId, GameLocation, GameState, ItemDefinition, SkillId, World } from '../models/types';
import { getLocation, visibleExits, visibleObjects } from '../models/world';
import { mobsHere } from './combat';
import type { PowerId } from '../models/types';

export const POWER_WORDS: Record<PowerId, (percent: number) => string> = {
  critical: (n) => `${n}% more critical hits`,
  damage: (n) => `${n}% more damage`,
  accuracy: (n) => `${n}% better to hit`,
  pierce: (n) => `gets past ${n}% of a foe's armour`,
  bleed: (n) => `${n}% chance a blow leaves it bleeding`,
  burn: (n) => `${n}% chance a blow sets it burning`,
  stagger: (n) => `${n}% chance a blow staggers it`,
  leech: (n) => `heals you ${n}% of the damage you do`,
  critward: (n) => `${n}% chance a critical against you lands plain`,
  thorns: (n) => `returns ${n}% of each blow you take`,
  resist: (n) => `${n}% chance to shake off what a foe's skill leaves`,
  mending: (n) => `health comes back ${n}% faster`,
  spirit: (n) => `spirit comes back ${n}% faster`,
};

/** What a piece of gear does, for shops and for the pack. */
export function gearText(item: ItemDefinition): string {
  if (!item.slot) return '';
  const level = item.level ?? 1;
  return [
    `level ${level} ${item.slot}`,
    item.slot === 'weapon' && `damage ${(item.damage ?? weaponDamage(level)).join('–')}`,
    item.kind && `${item.kind} armour`,
    item.size && `${SHIELDS[item.size].name}, takes ${shieldHolds(item)} damage before your health`,
    guards(item).soak && `${guards(item).soak}% less damage taken`,
    guards(item).evasion > 0 && `${guards(item).evasion}% harder to hit`,
    guards(item).evasion < 0 && `${-guards(item).evasion}% easier to hit`,
    stealthCost(item) > 0 && `Stealth -${stealthCost(item)}`,
    item.kind === 'heavy' && 'no going unseen while you wear it',
    ...Object.entries(item.powers ?? {}).map(([id, percent]) => POWER_WORDS[id as PowerId](percent)),
    ...Object.entries(item.stats ?? {}).map(([id, points]) => `${ATTRIBUTE_LABELS[id as AttributeId]} +${points}`),
    ...Object.entries(item.bonus ?? {}).map(([id, percent]) => `${SKILL_LABELS[id as SkillId]} ${asPercent(percent)}`),
  ]
    .filter(Boolean)
    .join(', ');
}

export interface LocationView {
  id: string;
  name: string;
  description: string;
  lookText: string;
  objects: { id: string; name: string }[];
  mobs: { id: string; name: string; roomText: string }[];
  /** Names of items lying loose here. */
  ground: string[];
  exits: { label: string; to: string }[];
  visited: boolean;
}

/** Human-readable snapshot of a room, used by LOOK and the map panel. */
export function describeLocation(
  world: World,
  state: GameState,
  locationId: string = state.locationId,
): LocationView {
  const location: GameLocation = getLocation(world, locationId);
  return {
    id: location.id,
    name: location.name,
    description: location.description,
    lookText: location.lookText ?? location.description,
    objects: visibleObjects(world, state, locationId).map((object) => ({
      id: object.id,
      name: object.name,
    })),
    mobs: mobsHere(world, state)
      .filter((mob) => mob.def.id)
      .map((mob) => ({
        id: mob.id,
        name: mob.def.name,
        // What its own line says is about the room it has left.
        roomText: mob.state.at ? (mob.state.wandering ? `${mob.def.name} wanders through here.` : `${mob.def.name} is here, drawn by the noise.`) : mob.def.roomText,
      })),
    ground: (state.ground[locationId] ?? [])
      .map((entry) => world.items[entry.itemId]?.name)
      .filter((name): name is string => Boolean(name)),
    exits: visibleExits(world, state, locationId).map((exit) => ({
      label: exit.label,
      to: exit.to,
    })),
    visited: state.visited.includes(locationId),
  };
}

export function article(name: string): string {
  return /^[aeiou]/i.test(name) ? 'an' : 'a';
}

export function joinList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0] ?? '';
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

/** Classic MUD health state word for a creature's remaining hit points. */
export function healthState(hp: number, maxHp: number): 'Healthy' | 'Wounded' | 'Bloodied' | 'Near Death' {
  const ratio = maxHp > 0 ? hp / maxHp : 1;
  if (ratio >= 0.9) return 'Healthy';
  if (ratio >= 0.55) return 'Wounded';
  if (ratio >= 0.25) return 'Bloodied';
  return 'Near Death';
}
