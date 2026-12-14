/** The numbers of the progression rework, each a pure function so they can be tried before play uses them. */
import { statPercent } from './stats';
import type { Character, MobRank } from './types';

/** A pool of Spirit that grows with level and Resolve, in place of a flat hundred. */
export const spiritAt = (level: number, resolvePercent: number): number =>
  Math.round((50 + 3 * level) * (1 + resolvePercent / 100));
export const SPIRIT_SHARE_PER_BEAT = 0.08;

/** The most spirit this character has: what was last worked out with their gear, or else from their own Resolve. */
export const maxSpirit = (character: Character): number =>
  character.spiritMax ?? spiritAt(character.level, statPercent('resolve', character.attributes.resolve));

/** Level from which a lopsided character is called Broken. Below it nobody has had the chance to even out. */
export const BROKEN_FROM = 10;

/** Share of experience lost for stats too far apart, from 0 to 50. */
export function brokenPenalty(stats: Record<string, number>, level: number): number {
  const values = Object.values(stats);
  const most = Math.max(...values);
  const spread = most - Math.min(...values);
  const gap = (spread / Math.max(1, most)) * 100;
  if (level < BROKEN_FROM || spread < 12 || gap < 78) return 0;
  return Math.min(50, Math.round(10 + ((gap - 78) / 17) * 40));
}

/** What a kill is worth by rank. Health and damage keep their own figures, so bosses are not made stronger. */
export function xpEdge(rank: MobRank, level: number): number {
  if (rank === 'training') return 0.25;
  if (rank === 'normal') return 1.1;
  // Early bosses pay less, ramping to the full figure by the Arcane levels.
  const ramp = Math.min(1, Math.max(0, (level - 5) / 20));
  const [low, high] = rank === 'boss' ? [2.2, 3.5] : [1.6, 2.2];
  return Math.round((low + (high - low) * ramp) * 100) / 100;
}

/** Share of a kill's worth kept when the monster is below you: all of it to two levels down, a fifth at least. */
export const levelFalloff = (mine: number, theirs: number): number =>
  Math.max(0.2, Math.min(1, 1 - 0.2 * (mine - theirs - 2)));

/** What one miniature is worth to this character: less for an easy boss, and less again for the Broken. */
export function worthTo(
  who: { level: number; attributes: Record<string, number> },
  miniature: { level: number; xp: number; elite?: boolean },
): number {
  // Only bosses and mini-bosses lose worth with distance, so that they are not farmed.
  const kept = (miniature.elite ? levelFalloff(who.level, miniature.level) : 1) * (1 - brokenPenalty(who.attributes, who.level) / 100);
  return Math.round(miniature.xp * kept);
}

/** The three draughts, whose strength follows the drinker. */
export function draughtShare(kind: 'health' | 'spirit' | 'combined', level: number): { health: number; spirit: number } {
  const step = level <= 10 ? 0 : level <= 24 ? 1 : 2;
  if (kind === 'combined') {
    const share = [0.18, 0.3, 0.4][step]!;
    return { health: share, spirit: share };
  }
  const share = [0.25, 0.4, 0.55][step]!;
  return kind === 'health' ? { health: share, spirit: 0 } : { health: 0, spirit: share };
}
