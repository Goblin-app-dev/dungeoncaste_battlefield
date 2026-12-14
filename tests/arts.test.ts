import { describe, expect, it } from 'vitest';
import { ARTS, ART_IDS } from '../src/data/combatSkills';
import { learnArt, tradeUnlock, unlocksLeft, whyNotLearn, type ArtsKnown } from '../src/models/arts';

describe('combat skill unlocks', () => {
  it('are thirteen skills of three tiers, one for each level from 2 to 40', () => {
    expect(ART_IDS).toHaveLength(13);
    expect(ART_IDS.every((id) => ARTS[id].tiers.length === 3)).toBe(true);
    const all: ArtsKnown = { level: 40 };
    for (const id of ART_IDS) for (let at = 0; at < 3; at += 1) expect(learnArt(all, id)).toBe(true);
    expect(unlocksLeft(all)).toBe(0);
  });

  it('start at level 2, and open the higher tiers at 10 and 20', () => {
    expect(learnArt({ level: 1 }, 'kick')).toBe(false);
    const young: ArtsKnown = { level: 9 };
    expect(learnArt(young, 'kick')).toBe(true);
    expect(whyNotLearn(young, 'kick')).toBe('Kick 2 opens at level 10.');
  });

  it('can be traded for a stat point from level 25', () => {
    expect(tradeUnlock({ level: 24 })).toBe(false);
    const who: ArtsKnown = { level: 25 };
    expect(tradeUnlock(who)).toBe(true);
    expect(unlocksLeft(who)).toBe(23);
  });
});
