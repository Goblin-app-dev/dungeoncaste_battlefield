import { describe, expect, it } from 'vitest';
import { world as defaultWorld } from '@/data/world';
import { mudReposition } from '@/engine/combat';
import { distanceBetween, PLAYER_UNIT } from '@/engine/battlefield';
import { createGame, playTurn, type Game } from '@/engine/game';
import type { ItemDefinition, World } from '@/models/types';

const bow: ItemDefinition = {
  id: 'mud-bow',
  name: 'A Test Bow',
  shortName: 'bow',
  description: 'A bow strung for the test range.',
  keywords: ['bow'],
  slot: 'weapon',
  damage: [2, 4],
  rangeType: 'missile',
};

const armed: World = { ...defaultWorld, items: { ...defaultWorld.items, [bow.id]: bow } };

/** A fight already on the grid, with the two units a set distance apart. */
function facing(options: { bow?: boolean; apart?: number } = {}): Game {
  const game = createGame({ world: armed, startAt: 'graveyard-road' });
  if (options.bow) game.state.character.equipment.weapon = bow.id;
  playTurn(game, 'attack skeleton');
  const battlefield = game.state.battlefield!;
  const player = battlefield.units[PLAYER_UNIT]!;
  const skeleton = battlefield.units.skeleton!;
  // Room to give ground in both directions: a spawn at the left edge has a wall at its back.
  player.col = 3;
  skeleton.col = player.col + (options.apart ?? 3);
  skeleton.row = player.row;
  return game;
}

const apart = (game: Game): number =>
  distanceBetween(game.state.battlefield!, PLAYER_UNIT, 'skeleton')!;

describe('Layout 3 footwork', () => {
  it('closes on a foe its weapon cannot yet reach', () => {
    const game = facing({ apart: 4 });
    const before = apart(game);
    mudReposition(game.world, game.state);
    expect(apart(game)).toBeLessThan(before);
  });

  it('shoots from where it stands rather than walking in', () => {
    const game = facing({ bow: true, apart: 4 });
    const before = apart(game);
    mudReposition(game.world, game.state);
    expect(apart(game)).toBe(before);
  });

  it('stands and fights once inside its weapon’s reach', () => {
    const game = facing({ apart: 1 });
    const before = apart(game);
    mudReposition(game.world, game.state);
    expect(apart(game)).toBe(before);
  });

  it('gives ground to a bow when nothing is on it', () => {
    const game = facing({ bow: true, apart: 1 });
    for (const mob of Object.values(game.state.mobs)) mob.engaged = false;
    mudReposition(game.world, game.state);
    expect(apart(game)).toBeGreaterThan(1);
  });

  it('holds its ground while a foe is engaged, so it never drags one off a groupmate', () => {
    const game = facing({ bow: true, apart: 1 });
    game.state.mobs.skeleton!.engaged = true;
    mudReposition(game.world, game.state);
    expect(apart(game)).toBe(1);
  });

  it('retargets to a living foe rather than walking to a corpse', () => {
    const game = facing({ apart: 4 });
    game.state.mobs.skeleton!.alive = false;
    const lines = mudReposition(game.world, game.state);
    expect(game.state.combatTarget).not.toBe('skeleton');
    expect(lines.join(' ')).not.toContain('skeleton');
  });

  it('does nothing at all when the room holds nothing alive', () => {
    const game = facing({ apart: 4 });
    for (const mob of Object.values(game.state.mobs)) mob.alive = false;
    const before = apart(game);
    expect(mudReposition(game.world, game.state)).toEqual([]);
    expect(apart(game)).toBe(before);
  });
});
