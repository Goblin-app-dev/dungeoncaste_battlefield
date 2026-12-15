import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';
import { playCard } from '@/engine/cards';
import { fullHealth, gainXp, xpForLevel } from '@/models/progression';
import { ATTRIBUTES, LEVEL_MOST, STAT_MOST, areFairStats, evenStats, healthAt, pointsAt, statMost, statsLeft } from '@/models/stats';
import { fromSaveFile, toSaveFile } from '@/storage/save';
import { statTrial } from './fixtures/roster';

const last = (game: ReturnType<typeof createGame>) => game.state.log.at(-1)!.text;

describe('stats', () => {
  it('are fair to begin with only when they spend every point, and not too many on one', () => {
    const even = evenStats();
    expect(areFairStats(even)).toBe(true);
    expect(areFairStats({ ...even, might: 15, wits: 0, resolve: 0 })).toBe(true);
    const unfair: unknown[] = [
      null,
      'strong',
      {},
      { ...even, might: 6 },
      { ...even, might: 4 },
      { ...even, might: 16, wits: 0, resolve: 0, agility: 4 },
      { ...even, might: 5.5, wits: 4.5 },
      { ...even, might: -5, wits: 15 },
      { ...even, might: '5' },
      { ...even, luck: 0 },
    ];
    for (const stats of unfair) expect(areFairStats(stats)).toBe(false);
  });

  it('are what a new character was given, with health to match', () => {
    const attributes = { ...evenStats(), endurance: 15, wits: 0, resolve: 0 };
    const { character } = createGame({ character: { name: 'Ann', attributes } }).state;
    expect(character.attributes).toEqual(attributes);
    expect(character.hp).toEqual({ current: healthAt(1, 16), max: healthAt(1, 16) });
  });

  it('never fill up: the last level has points for about three in five', () => {
    expect(statMost(1)).toBe(15);
    expect(statMost(35)).toBeLessThan(STAT_MOST);
    expect(statMost(36)).toBe(STAT_MOST);
    expect(pointsAt(LEVEL_MOST)).toBe(177);
    expect(Object.values(evenStats(LEVEL_MOST)).reduce((sum, each) => sum + each)).toBe(177);
  });

  it('are trained with the points of a level, as far as it allows', () => {
    const game = createGame({ seed: 3 });
    const { character } = game.state;
    playTurn(game, 'train might');
    expect(last(game)).toContain('no points to spend');
    gainXp(world, character, xpForLevel(5));
    expect(statsLeft(character.attributes, 5)).toBe(12);

    playTurn(game, 'train end 2');
    expect(character.attributes.endurance).toBe(7);
    expect(character.hp).toEqual({ current: fullHealth(world, character), max: fullHealth(world, character) });
    playTurn(game, 'train might 99');
    expect(character.attributes.might).toBe(15);
    expect(last(game)).toBe('Might is now 15: 15% damage.');
    playTurn(game, 'train luck');
    playTurn(game, 'train wits 0');
    expect(statsLeft(character.attributes, 5)).toBe(0);
  });

  it('cannot pass the most for a level, or be trained in a fight', () => {
    const game = createGame({ seed: 3, character: { attributes: { ...evenStats(), might: 15, wits: 0, resolve: 0 } } });
    const { character } = game.state;
    gainXp(world, character, xpForLevel(2));
    playTurn(game, 'train might 3');
    expect(character.attributes.might).toBe(16);
    playTurn(game, 'train might');
    expect(last(game)).toContain('the most it can be at level 2');
    game.state.combat = true;
    playTurn(game, 'train wits');
    expect(character.attributes.wits).toBe(0);
  });

  it('stop with the levels, at the last one', () => {
    const { character } = createGame({ seed: 3 }).state;
    gainXp(world, character, xpForLevel(LEVEL_MOST) * 2);
    expect(character.level).toBe(LEVEL_MOST);
  });

  it('keep health right in whatever order it is raised', () => {
    const game = createGame({ seed: 3 });
    const { character } = game.state;
    playCard(world, game.state, '9 of hearts');
    gainXp(world, character, xpForLevel(8));
    playTurn(game, 'train endurance 5');
    playCard(world, game.state, '3 of hearts');
    expect(character.hp.max).toBe(fullHealth(world, character));
    expect(character.hp.max).toBe(healthAt(8, 10 + 4 + 2 + 1));
  });

  it('begin even for a character from when there were four', () => {
    const { world, state } = createGame({ seed: 3 });
    const file = JSON.parse(JSON.stringify(toSaveFile(state)));
    file.state.character.attributes = { might: 14, agility: 12, wits: 12, resolve: 12 };
    file.state.character.level = 3;
    const { character } = fromSaveFile(world, file)!.state;
    expect(character.attributes).toEqual(evenStats());
    expect(statsLeft(character.attributes, character.level)).toBe(6);
  });

  // Every choice should be worth making, and none should be the only one.
  // The mark is 15 points, and 300 fights can be out by 3. Over 2,000 at level 50 Resolve is the furthest off, at -14.8.
  it.each([1, 10, 50])('are each worth raising at level %i, and none is a must', (level) => {
    const even = statTrial(level, undefined, 300);
    for (const id of ATTRIBUTES) expect(Math.abs(statTrial(level, id, 300) - even), id).toBeLessThan(0.18);
  }, 400_000);
});
