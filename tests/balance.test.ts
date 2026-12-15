import { describe, expect, it } from 'vitest';
import { pointsAt } from '@/models/stats';
import { world } from '@/data/world';
import { combatRound, playTurn } from '@/engine/game';
import { AVERAGE, RANK_EDGE, SPIRIT, kindOf, makeMob, type MobSource } from '@/engine/foes';
import { ATTRIBUTES } from '@/models/character';
import { averageOf, randomCharacter, trial } from './fixtures/roster';
import { towerGame } from './fixtures/tower';

const mobs = Object.values(world.mobs);

describe('random characters', () => {
  it('spend the same stat points in different ways', () => {
    const builds = [1, 2, 3, 4, 5].map((seed) => randomCharacter(3, seed).state.character);
    for (const build of builds) {
      expect(ATTRIBUTES.reduce((total, id) => total + build.attributes[id], 0)).toBe(pointsAt(3));
      expect(build.level).toBe(3);
    }
    expect(new Set(builds.map((build) => JSON.stringify(build.attributes))).size).toBeGreaterThan(3);
  });

  it('still match the averages that monsters are built from', () => {
    for (const level of [1, 3, 5, 10, 25, 50]) {
      const now = averageOf(level, 600);
      const used = AVERAGE.find((each) => each.level === level)!;
      expect(Math.abs(now.hp / used.hp - 1), `health at ${level}`).toBeLessThan(0.1);
      expect(Math.abs(now.damage / used.damage - 1), `damage at ${level}`).toBeLessThan(0.1);
      expect(Math.abs(now.attack - used.attack), `attack at ${level}`).toBeLessThan(1.8);
      expect(Math.abs(now.dodge - used.dodge), `dodge at ${level}`).toBeLessThan(1.5);
    }
  }, 300_000);
});

describe('monsters', () => {
  it('have stats, spirit by rank, and skills they can afford', () => {
    for (const mob of mobs) {
      const total = ATTRIBUTES.reduce((sum, id) => sum + mob.attributes[id], 0);
      // The endgame zones are tuned by their fights (below), so past level 13 they only have to be close.
      if (mob.level <= 13 && !mob.id.startsWith('arena-wave')) expect(total, mob.id).toBe(pointsAt(mob.level));
      else expect(total, mob.id).toBeGreaterThanOrEqual(Math.floor(pointsAt(mob.level) * 0.9));
      expect(mob.spirit).toBe(Math.round(SPIRIT * RANK_EDGE[mob.rank]));
      expect(mob.skills.length, mob.id).toBeGreaterThan(0);
      for (const skill of mob.skills) expect(skill.cost).toBeLessThanOrEqual(mob.spirit);
    }
    expect(world.mobs.ghoul!.rank).toBe('mini-boss');
    expect(world.mobs['queen-spider']!.rank).toBe('boss');
  });

  // Alone, at full health, at its own level, never running. A bowman can be pinned against
  // the edge of the grid, where its ranged skill falls silent, so the hardest few run a
  // little easier than the abstract fight they were first measured in.
  const bands = { training: [0.85, 1.01], normal: [0.38, 0.66], 'mini-boss': [0.28, 0.53], boss: [0.15, 0.47] } as const;
  it.each(mobs.filter((mob) => kindOf(mob.id) === mob.id).map((mob) => [mob.id, mob.rank] as const))('%s is as hard as a %s should be', (id, rank) => {
    const { wins } = trial(id, undefined, 400);
    expect(wins).toBeGreaterThan(bands[rank][0]);
    // One that waits to be struck gives away the first blow.
    expect(wins).toBeLessThan(bands[rank][1] + (world.mobs[id]!.hostility === 'hostile' ? 0 : 0.1));
  }, 300_000);

  it('are much easier from a level above and harder from a level below', () => {
    const at = (level: number) => trial('giant-spider', level, 300).wins;
    expect(at(1)).toBeLessThan(at(2) - 0.15);
    expect(at(3)).toBeGreaterThan(at(2) + 0.15);
  }, 300_000);

  it('keep their strength whatever their stats', () => {
    const base: MobSource = { ...world.mobs.zombie!, level: 3, skills: [] };
    const quick = makeMob({ ...base, attributes: { might: 6, precision: 6, agility: 12, endurance: 0, wits: 6, resolve: 6 } });
    const slow = makeMob({ ...base, attributes: { might: 6, precision: 6, agility: 0, endurance: 12, wits: 6, resolve: 6 } });
    expect(quick.hp).toBeLessThan(slow.hp);
    expect(quick.damage[1]).toBeGreaterThan(slow.damage[1]);
  });
});

describe('monster skills', () => {
  it('come round on their beat and spend spirit', () => {
    const game = towerGame({ seed: 5 });
    game.state.locationId = 'chapel';
    game.state.character.hp = { current: 900, max: 900 };
    game.state.mobs.ghoul!.hp = 5000;
    playTurn(game, 'attack ghoul');
    const beats = Array.from({ length: 6 }, () => {
      const lines = combatRound(game)!.entries.map((entry) => entry.text).join(' ');
      return /uses (.+?) and/.exec(lines)?.[1];
    });
    expect(beats).toEqual([undefined, undefined, 'Carrion Bite', undefined, 'Frenzy', 'Carrion Bite']);
    expect(game.state.mobs.ghoul!.spirit).toBeLessThan(world.mobs.ghoul!.spirit);
  });

  it('wait when there is not enough spirit', () => {
    const game = towerGame({ seed: 5 });
    game.state.locationId = 'chapel';
    Object.assign(game.state.mobs.ghoul!, { spirit: 0, beats: 2 });
    const lines = combatRound(game)!.entries.map((entry) => entry.text).join(' ');
    expect(lines).not.toContain('uses');
  });

  it('are ready again once you have left', () => {
    const game = towerGame({ seed: 5 });
    Object.assign(game.state.mobs.ghoul!, { spirit: 3, beats: 9 });
    playTurn(game, 'look');
    expect(game.state.mobs.ghoul!.spirit).toBeUndefined();
    expect(game.state.mobs.ghoul!.beats).toBeUndefined();
  });
});
