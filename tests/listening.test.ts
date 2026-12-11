import { describe, expect, it } from 'vitest';
import { createGame, playTurn } from '@/engine/game';

const say = (room: string, typed: string) => {
  const game = createGame({ startAt: room, seed: 4 });
  return playTurn(game, typed).entries.at(-1)!.text;
};

describe('listening', () => {
  it.each([
    ['dwarf-queen', ['courtiers', 'window']],
    ['haon-clearing', ['logs']],
    ['orc-lab', ['table']],
    ['bakery', ['shelves', 'oven']],
    ['general-store', ['note']],
    ['training-pen', ['trough']],
  ])('%s has something to hear', (room, things) => {
    for (const thing of things) {
      const said = say(room, `listen ${thing}`);
      expect(said, thing).not.toMatch(/Nothing but silence|You cannot listen|Perhaps you meant/);
    }
  });
});

describe('climbing what will not be climbed', () => {
  it.each([
    ['arachnos-threads', 'rope', 'silk'],
    ['arachnos-threads', 'trees', 'silk'],
    ['haon-fallen', 'fallen tree', 'ankle'],
    ['thalos-garden', 'trees', 'sways'],
  ])('%s answers for the %s', (room, thing, word) => {
    expect(say(room, `climb ${thing}`)).toContain(word);
  });
});
