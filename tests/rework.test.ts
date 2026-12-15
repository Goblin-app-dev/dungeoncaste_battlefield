import { describe, expect, it } from 'vitest';
import { ARCHETYPES, buildKit, type ArchetypeId } from '../src/data/mobKits';
import { brokenPenalty, draughtShare, levelFalloff, spiritAt, xpEdge } from '../src/models/rework';

describe('progression numbers', () => {
  it('grow Spirit with level', () => {
    expect([1, 25, 50].map((level) => spiritAt(level, 0))).toEqual([53, 125, 200]);
  });

  it('call only a grown, lopsided character Broken', () => {
    expect(brokenPenalty({ might: 15, wits: 0 }, 1)).toBe(0);
    expect(brokenPenalty({ might: 50, wits: 12 }, 50)).toBe(0);
    expect(brokenPenalty({ might: 50, wits: 11 }, 50)).toBe(10);
    expect(brokenPenalty({ might: 40, wits: 0 }, 20)).toBe(50);
  });

  it('pay more for bosses, less for easy prey', () => {
    expect(xpEdge('boss', 5)).toBe(2.2);
    expect(xpEdge('boss', 30)).toBe(3.5);
    expect(xpEdge('mini-boss', 1)).toBe(1.6);
    expect(levelFalloff(10, 8)).toBe(1);
    expect(levelFalloff(20, 5)).toBe(0.2);
  });

  it('make every tier of draught as strong: 40%, or 30% of both for a twin', () => {
    expect(draughtShare('health')).toEqual({ health: 0.4, spirit: 0 });
    expect(draughtShare('spirit')).toEqual({ health: 0, spirit: 0.4 });
    expect(draughtShare('combined')).toEqual({ health: 0.3, spirit: 0.3 });
  });
});

describe('monster kits', () => {
  it('give each archetype a skill from level 1 and more later, with no hard control early', () => {
    for (const id of Object.keys(ARCHETYPES) as ArchetypeId[]) {
      expect(buildKit(id, 1, 'normal'), id).toHaveLength(1);
      expect(buildKit(id, 24, 'boss').length, id).toBeGreaterThan(1);
      expect(buildKit(id, 5, 'boss').some((skill) => skill.gives === 'fear' || skill.gives === 'silence'), id).toBe(false);
    }
  });
});

describe('worth of a miniature', () => {
  it('falls for an easy boss and for the Broken', async () => {
    const { worthTo } = await import('../src/models/rework');
    const even = { might: 10, wits: 10 };
    expect(worthTo({ level: 10, attributes: even }, { level: 10, xp: 100, elite: true })).toBe(100);
    expect(worthTo({ level: 14, attributes: even }, { level: 10, xp: 100, elite: true })).toBe(60);
    expect(worthTo({ level: 14, attributes: even }, { level: 10, xp: 100 })).toBe(100);
    expect(worthTo({ level: 20, attributes: { might: 40, wits: 0 } }, { level: 20, xp: 100 })).toBe(50);
  });
});
