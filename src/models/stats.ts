import type { AttributeId } from './types';

/**
 * Six stats from 0 to 50, each with its own job. Nothing at 0, and every point is
 * worth the same. Everyone has the same points: some at the start and three a level.
 * The top bonuses were chosen first, for level 50, and the rest follows from them.
 */

export const ATTRIBUTES: AttributeId[] = ['might', 'precision', 'agility', 'endurance', 'wits', 'resolve'];

export const ATTRIBUTE_LABELS: Record<AttributeId, string> = {
  might: 'Might',
  precision: 'Precision',
  agility: 'Agility',
  endurance: 'Endurance',
  wits: 'Wits',
  resolve: 'Resolve',
};

export const ATTRIBUTE_USES: Record<AttributeId, string> = {
  might: 'Harder blows, climbing, and breaking things open.',
  precision: 'Blows that land, and the touch for locks and traps.',
  agility: 'Being missed, and getting away.',
  endurance: 'More health.',
  wits: 'Critical hits, and finding what is hidden.',
  resolve: 'Stronger healing, and spirit that returns sooner.',
};

export const LEVEL_MOST = 50;
export const STAT_MOST = 50;
const FIRST_POINTS = 30;
const FIRST_MOST = 15;
export const POINTS_PER_LEVEL = 3;

export type Stats = Record<AttributeId, number>;

/** Every point a level has given so far, spent or not. */
export function pointsAt(level: number): number {
  return FIRST_POINTS + POINTS_PER_LEVEL * (level - 1);
}

/** As high as one stat may go. It rises with level, so nobody has a full one early. */
export function statMost(level: number): number {
  return Math.min(STAT_MOST, FIRST_MOST + level - 1);
}

/** This many points shared out by weight, in whole ones. */
export function spreadStats(weights: Stats, total: number): Stats {
  const sum = ATTRIBUTES.reduce((all, id) => all + weights[id], 0);
  let weight = 0;
  let given = 0;
  return Object.fromEntries(
    ATTRIBUTES.map((id) => {
      weight += weights[id];
      const points = Math.round((weight / sum) * total) - given;
      given += points;
      return [id, points];
    }),
  ) as Stats;
}

export function evenStats(level = 1): Stats {
  return spreadStats({ might: 1, precision: 1, agility: 1, endurance: 1, wits: 1, resolve: 1 }, pointsAt(level));
}

/** Points not yet spent. */
export function statsLeft(stats: Stats, level = 1, traded = 0): number {
  return Math.max(0, pointsAt(level) + traded - ATTRIBUTES.reduce((total, id) => total + stats[id], 0));
}

/** Whether a new character may have these. A page can send anything. */
export function areFairStats(sent: unknown): sent is Stats {
  if (!sent || typeof sent !== 'object' || Object.keys(sent).length !== ATTRIBUTES.length) return false;
  const stats = sent as Stats;
  return (
    ATTRIBUTES.every((id) => Number.isInteger(stats[id]) && stats[id] >= 0 && stats[id] <= FIRST_MOST) &&
    ATTRIBUTES.reduce((total, id) => total + stats[id], 0) === FIRST_POINTS
  );
}

/** Percent that each point adds to what the stat is for in a fight. */
export const STAT_PERCENT: Stats = {
  might: 1,
  precision: 0.6,
  agility: 0.6,
  endurance: 1,
  wits: 1,
  resolve: 1,
};
/** Percent that each point adds to a skill check, whichever stat it leans on. */
export const CHECK_PERCENT = 0.6;

export function statPercent(id: AttributeId, score: number): number {
  return score * STAT_PERCENT[id];
}

/** Health at a level, with the percent that Endurance and hearts add. */
export function healthAt(level: number, percent: number): number {
  return Math.round((17 + 5 * level) * (1 + percent / 100));
}

const EFFECTS: Record<AttributeId, string> = {
  might: 'damage',
  precision: 'to hit',
  agility: 'harder to hit',
  endurance: 'health',
  wits: 'critical hits',
  resolve: 'healing and spirit',
};

/** What a score does in a fight, in the numbers the rules use. */
export function statEffect(id: AttributeId, score: number): string {
  return `${Math.round(statPercent(id, score) * 10) / 10}% ${EFFECTS[id]}`;
}
