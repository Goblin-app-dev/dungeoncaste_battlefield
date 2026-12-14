import { ARTS, ART_IDS, type ArtId, type ArtOp, type ArtTier } from '../data/combatSkills';
import { handWeapon, heldShield, offWeapon } from '../models/gear';
import { afflicted } from './afflictions';
import type { GameState, ItemDefinition, World } from '../models/types';

/** A planned combat skill, waiting for the next beat, is written like this. */
export const ART_PREFIX = 'art:';

/** The ops the fight can carry out so far; a skill with any other cannot be used yet. */
const READY: ArtOp['op'][] = ['strike', 'apply', 'contest', 'push', 'evade', 'parry', 'brace', 'twoHands'];
const runs = (ops: ArtOp[]): boolean =>
  ops.every((op) => READY.includes(op.op) && (op.op !== 'contest' || runs([...op.then, ...(op.otherwise ?? [])])));

export const usable = (id: ArtId): boolean => ARTS[id].tiers.every((tier) => runs(tier.does));

export const artNamed = (words: string): ArtId | undefined =>
  ART_IDS.find((id) => ARTS[id].name.toLowerCase() === words);

export const tierOf = (state: GameState, id: ArtId): ArtTier | undefined => ARTS[id].tiers[(state.character.arts?.[id] ?? 0) - 1];

/** What Dual Wield takes off each hand's chance to hit, or nothing while one hand is empty of steel. */
export function twoHandPenalty(world: World, state: GameState): number | undefined {
  if (!offWeapon(world, state.character)) return undefined;
  const does = tierOf(state, 'dualWield')?.does[0];
  return does?.op === 'twoHands' ? does.penalty : undefined;
}

/** Blades cut, points and missiles pierce, everything else bludgeons. */
export function damageType(weapon: ItemDefinition | undefined): 'slashing' | 'piercing' | 'bludgeoning' {
  if (!weapon) return 'bludgeoning';
  const words = [weapon.name, ...(weapon.keywords ?? [])].join(' ').toLowerCase();
  if (weapon.rangeType === 'missile' || /dagger|knife|rapier|spear|pike|shiv|needle|stake/.test(words)) return 'piercing';
  return /sword|axe|blade|sabre|cleaver|scythe|halberd|sickle/.test(words) ? 'slashing' : 'bludgeoning';
}

/** Why what is in hand will not do for this skill, or nothing. */
export function artBlock(world: World, state: GameState, id: ArtId): string | undefined {
  const art = ARTS[id] as (typeof ARTS)[ArtId] & { needs?: { damageType?: string; shield?: true; range?: 'close' } };
  const weapon = handWeapon(world, state.character);
  if ('vocal' in art && afflicted(state, 'silence')) return `You are silenced, and ${art.name} needs your voice.`;
  if (art.needs?.damageType && damageType(weapon) !== art.needs.damageType) return `${art.name} needs a ${art.needs.damageType} weapon.`;
  if (art.needs?.shield && !heldShield(world, state.character)) return `${art.name} needs a shield.`;
  if (art.needs?.range && weapon?.rangeType === 'missile') return `${art.name} cannot be done with a ranged weapon.`;
  return undefined;
}
