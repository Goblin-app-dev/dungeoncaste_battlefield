import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { combatRound, createGame, playTurn } from '@/engine/game';
import { theirBlow, yourBlow } from '@/engine/wording';

describe('how a blow reads', () => {
  it('goes by the weapon and by how hard it lands', () => {
    const sword = world.items.shortsword ?? world.items['training-sword']!;
    expect(yourBlow(sword, 1, 100)).toBe('nick');
    expect(yourBlow(sword, 10, 100)).toBe('slash');
    expect(yourBlow(sword, 50, 100)).toBe('lay open');
    expect(yourBlow(world.items.dagger, 10, 100)).toBe('stab');
    expect(yourBlow(undefined, 10, 100)).toBe('punch');
    expect([1, 10, 20, 40].map((damage) => theirBlow(damage, 100))).toEqual(['grazes', 'hits', 'batters', 'mauls']);
  });

  it('marks critical blows apart from plain ones, in words as well as tone', () => {
    const tones = new Map<string, boolean>();
    for (let seed = 1; seed < 60; seed += 1) {
      const game = createGame({ startAt: 'training-pen', seed });
      playTurn(game, 'attack goose');
      for (let beat = 0; beat < 40 && game.state.combat; beat += 1) combatRound(game);
      for (const entry of game.state.log) {
        if (!/ for \d+/.test(entry.text)) continue;
        if (entry.tone === 'crit' || entry.tone === 'foecrit') expect(entry.text).toContain('critically');
        if (entry.tone) tones.set(entry.tone, true);
      }
    }
    expect([...tones.keys()]).toEqual(expect.arrayContaining(['you', 'crit', 'foe', 'foecrit', 'foeskill']));
  });
});
