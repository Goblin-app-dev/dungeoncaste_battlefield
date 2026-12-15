import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';

const start = (room: string) => {
  const game = createGame({ seed: 11 });
  game.state.character.level = 16;
  game.state.character.hp = { current: 100000, max: 100000 };
  for (const mob of Object.values(game.state.mobs)) mob.alive = false;
  game.state.locationId = `elemental-canyon-${room}`;
  return game;
};
const run = (game: ReturnType<typeof createGame>, commands: string) => {
  for (const command of commands.split(', ')) playTurn(game, command);
  return game.state.locationId.replace('elemental-canyon-', '');
};

describe('Elemental Canyon', () => {
  it('holds every room of the original, each in its own place with a way back', () => {
    const rooms = Object.values(world.locations).filter((room) => room.id.startsWith('elemental-canyon-'));
    expect(rooms.length).toBe(55);
    const places = Object.values(world.locations).filter((room) => room.map).map((room) => `${room.map!.x},${room.map!.y}`);
    for (const room of rooms) {
      expect(places.filter((place) => place === `${room.map!.x},${room.map!.y}`).length, room.id).toBe(1);
      for (const exit of room.exits) expect(world.locations[exit.to]!.exits.some((back) => back.to === room.id), `${exit.to} -> ${room.id}`).toBe(true);
    }
  });

  it('leads to each of the five rulers', () => {
    expect(run(start('9223'), 'south, east, east')).toBe('9227');
    expect(run(start('9230'), 'north, east, east, down')).toBe('9236');
    expect(run(start('9238'), 'west, west')).toBe('9245');
    expect(run(start('9253'), 'west, north, west, north, east, east, up')).toBe('9252');
    expect(run(start('9255'), 'north, east, east, east')).toBe('9260');
  });

  it('keeps a purse behind the lightning board', () => {
    const game = start('9252');
    const coins = () => game.state.character.inventory.find((entry) => entry.itemId === 'coins')?.qty ?? 0;
    const before = coins();
    run(game, 'search board, search board');
    expect(coins()).toBe(before + 200);
  });
});
