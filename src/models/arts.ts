import { ARTS, ART_IDS, type ArtId } from '../data/combatSkills';

/** One unlock a level from the 2nd to the 40th: thirteen skills of three tiers. */
export const SLOT_MOST = 39;
/** The level each tier opens at. */
export const TIER_LEVEL = [2, 10, 20] as const;
/** From this level an unlock may be traded for a stat point instead. */
export const TRADE_LEVEL = 25;

export interface ArtsKnown {
  /** The highest tier bought of each. */
  arts?: Partial<Record<string, number>>;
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

/** What LEARN says: the list, or the result of spending an unlock. */
export function learnText(who: ArtsKnown, id?: ArtId): string {
  const left = unlocksLeft(who);
  const spare = `You have ${left} unlock${left === 1 ? '' : 's'} to spend.`;
  if (!id) {
    const list = ART_IDS.map((each) => `${ARTS[each].name} ${who.arts?.[each] ?? 0}`).join(', ');
    return `${list}. ${spare} Type learn and a skill.`;
  }
  const no = whyNotLearn(who, id);
  if (no) return no;
  learnArt(who, id);
  const tier = who.arts![id]!;
  return `You learn ${ARTS[id].name} ${tier}: ${ARTS[id].tiers[tier - 1]!.says}`;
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
