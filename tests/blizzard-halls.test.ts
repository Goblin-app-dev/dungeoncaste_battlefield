import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';

const start = (room: string) => {
  const game = createGame({ seed: 11 });
  game.state.character.level = 16;
  game.state.character.hp = { current: 100000, max: 100000 };
  for (const mob of Object.values(game.state.mobs)) mob.alive = false;
  game.state.locationId = room;
  return game;
};
const run = (game: ReturnType<typeof createGame>, commands: string) => {
  for (const command of commands.split(', ')) playTurn(game, command);
  return game.state.locationId.replace('blizzard-halls-', '');
};

describe('Under Blizzard Pass', () => {
  it('holds every room of the original but the void, with the pass', () => {
    const rooms = Object.keys(world.locations).filter((id) => /^blizzard-(pass|halls)-/.test(id));
    expect(rooms.length).toBe(96);
  });

  it('puts no two rooms in one place, and every way has a way back', () => {
    const rooms = Object.values(world.locations).filter((room) => room.id.startsWith('blizzard-halls-'));
    const places = new Map(Object.values(world.locations).filter((room) => room.map).map((room) => [room.id, `${room.map!.x},${room.map!.y}`]));
    for (const room of rooms) {
      expect([...places.values()].filter((place) => place === places.get(room.id)).length, room.id).toBe(1);
      for (const exit of room.exits) expect(world.locations[exit.to]!.exits.some((back) => back.to === room.id), `${exit.to} -> ${room.id}`).toBe(true);
    }
  });

  it('goes from the window to the catacombs, the well and the crypt', () => {
    const game = start('blizzard-halls-window');
    expect(run(game, 'west, south, west, down')).toBe('stonewalled');
    expect(run(game, 'search statue, down, south, down')).toBe('ruined');
    expect(run(game, 'search altar, down, down, west, south')).toBe('priests');
    expect(run(game, 'north, east, up, up, north, up, east, east, east, down, east')).toBe('well');
    expect(run(game, 'search east wall, east')).toBe('secret-chamber');
  });

  it('opens the laboratory and the drawbridge on the way to Riatha', () => {
    const game = start('blizzard-halls-robing');
    expect(run(game, 'take silver key, south, west, down, east, east')).toBe('shattered');
    expect(run(game, 'search pillar, east, east, east')).toBe('shadowy');
    expect(run(game, 'south, take red wand, north, east, south, south, east')).toBe('stone-cell');
    expect(run(game, 'east')).toBe('fissure');
    game.state.locationId = 'blizzard-halls-fire-gate';
    const without = start('blizzard-halls-fire-gate');
    expect(run(without, 'open drawbridge, east')).toBe('fire-gate');
    expect(run(game, 'unlock drawbridge, open drawbridge, east, east, south, south')).toBe('temple');
  });

  it('opens the grille and the curtains', () => {
    const game = start('blizzard-halls-fan-hall');
    expect(run(game, 'east, down')).toBe('treasure');
    expect(run(game, 'up, west, north')).toBe('throne');
    expect(run(game, 'north, north')).toBe('glittering');
  });
});
