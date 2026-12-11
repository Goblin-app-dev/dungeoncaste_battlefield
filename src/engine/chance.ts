import { skillRating } from '../models/character';
import { DIFFICULTY, type Difficulty } from '../models/difficulty';
import type { Character, GameState, OutcomeTier, SkillId, World } from '../models/types';

/**
 * Everything uncertain is a percent chance. There are no dice: one draw between
 * 0 and 100 lands under the chance or it does not.
 */

/** What a level above or below a foe is worth, to both sides' blows. */
export const LEVEL_PERCENT = 5;
/** Nothing is ever certain or hopeless. */
const LEAST = 5;
const MOST = 95;
/** Width of the band at each end where things go unusually well or badly. */
const EXTREME = 5;

/** The draw at one place in a game's sequence: 0 up to, but not including, 100. */
export function drawAt(seed: number, index: number): number {
  const a = ((seed ^ Math.imul(index + 1, 0x9e3779b9)) + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return (((t ^ (t >>> 14)) >>> 0) / 4294967296) * 100;
}

/** Every draw goes through here, so the same seed and commands replay the same game. */
function draw(state: GameState): number {
  const value = drawAt(state.seed, state.draws);
  state.draws += 1;
  return value;
}

/** A base chance and what is added to it, kept within the limits. Fractions count, so round it only to show it. */
export function chanceWith(base: number, percent: number): number {
  return Math.min(MOST, Math.max(LEAST, base + percent));
}

/** Every check outside a fight: who is trying, how hard it is, and how far along. */
export function taskChance(
  world: World,
  character: Character,
  skill: SkillId,
  difficulty: Difficulty,
  level: number,
): number {
  return chanceWith(skillRating(world, character, skill) + DIFFICULTY[difficulty], (character.level - level) * LEVEL_PERCENT);
}

/** A plain chance, with nothing unusual at either end. */
export function happens(state: GameState, percent: number): boolean {
  return draw(state) < percent;
}

export function attempt(state: GameState, chance: number): Exclude<OutcomeTier, 'neutral'> {
  const value = draw(state);
  if (value < EXTREME) return 'critical-success';
  if (value >= 100 - EXTREME) return 'critical-failure';
  return value < chance ? 'success' : 'failure';
}

/** A whole number from min to max, each as likely as the next. */
export function between(state: GameState, [min, max]: [number, number]): number {
  return min + Math.floor((draw(state) / 100) * (max - min + 1));
}

/** As the player reads it: +10%, -2.4%. */
export function asPercent(percent: number): string {
  const shown = Math.round(percent * 10) / 10;
  return `${shown >= 0 ? '+' : ''}${shown}%`;
}
