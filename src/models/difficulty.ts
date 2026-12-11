import { healthAt } from './stats';

/**
 * Checks outside a fight, with the five everyday skills. Someone's rating is 15, one for
 * each point of the stat behind the skill, two for each skill point, and what gear and
 * effects add, 100 at most. The task adds its difficulty, and each level above or below
 * it is five more or less. The result stays between 5 and 95 percent.
 */
export const DIFFICULTY = {
  simple: 60,
  easy: 30,
  average: 0,
  hard: -25,
  extreme: -50,
};

export type Difficulty = keyof typeof DIFFICULTY;

export const SKILL_BASE = 15;
export const RATING_MOST = 100;
/** Percent a skill point adds, and the most points one skill can hold. */
export const POINT_PERCENT = 2;
export const POINTS_MOST = 20;

/** How well something notices, and so how hard it is to slip past. */
export const ALERTNESS = {
  dull: 'easy',
  ordinary: 'average',
  watchful: 'hard',
  keen: 'extreme',
} as const satisfies Record<string, Difficulty>;

export type Alertness = keyof typeof ALERTNESS;

/** What going wrong costs, as a share of the health a task's level has with no Endurance. */
export const HARM = { slip: 0.05, fall: 0.1, trap: 0.15 };

export function harmFrom(kind: keyof typeof HARM, level: number): number {
  return Math.max(1, Math.round(healthAt(level, 0) * HARM[kind]));
}
