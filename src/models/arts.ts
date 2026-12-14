import { ARTS, ART_IDS, type ArtId } from '../data/combatSkills';

/** One unlock a level from the 2nd to the 40th: thirteen skills of three tiers. */
export const SLOT_MOST = 39;
/** The level each tier opens at. */
export const TIER_LEVEL = [2, 10, 20] as const;
/** From this level an unlock may be traded for a stat point instead. */
export const TRADE_LEVEL = 25;

export interface ArtsKnown {
  /** The highest tier bought of each. */
  arts?: Partial<Record<ArtId, number>>;
  /** Unlocks given up for stat points. */
  traded?: number;
  level: number;
}

export const unlocksAt = (level: number): number => Math.max(0, Math.min(SLOT_MOST, level - 1));

export function unlocksLeft(who: ArtsKnown): number {
  const spent = ART_IDS.reduce((sum, id) => sum + (who.arts?.[id] ?? 0), 0) + (who.traded ?? 0);
  return Math.max(0, unlocksAt(who.level) - spent);
}

/** Why the next tier of this cannot be bought now, or nothing when it can. */
export function whyNotLearn(who: ArtsKnown, id: ArtId): string | undefined {
  const have = who.arts?.[id] ?? 0;
  if (have >= 3) return `You have mastered ${ARTS[id].name}.`;
  const opens = TIER_LEVEL[have]!;
  if (who.level < opens) return `${ARTS[id].name} ${have + 1} opens at level ${opens}.`;
  if (unlocksLeft(who) === 0) return 'You have no unlock to spend. The next comes with a level.';
  return undefined;
}

export function learnArt(who: ArtsKnown, id: ArtId): boolean {
  if (whyNotLearn(who, id)) return false;
  who.arts = { ...who.arts, [id]: (who.arts?.[id] ?? 0) + 1 };
  return true;
}

export function whyNotTrade(who: ArtsKnown): string | undefined {
  if (who.level < TRADE_LEVEL) return `Trading an unlock for a stat point opens at level ${TRADE_LEVEL}.`;
  if (unlocksLeft(who) === 0) return 'You have no unlock to trade.';
  return undefined;
}

export function tradeUnlock(who: ArtsKnown): boolean {
  if (whyNotTrade(who)) return false;
  who.traded = (who.traded ?? 0) + 1;
  return true;
}
