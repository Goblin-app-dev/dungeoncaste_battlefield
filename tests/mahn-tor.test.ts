import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';

const start = (room: string, items: string[] = []) => {
  const game = createGame({ seed: 7 });
  game.state.character.level = 30;
  game.state.character.hp = { current: 100000, max: 100000 };
  for (const mob of Object.values(game.state.mobs)) mob.alive = false;
  for (const itemId of items) game.state.character.inventory.push({ itemId, qty: 1 });
  game.state.locationId = `mahn-tor-${room}`;
  return game;
};
const walk = (game: ReturnType<typeof createGame>, ways: string) => {
  for (const way of ways.split(' ')) playTurn(game, way);
  return game.state.locationId.replace('mahn-tor-', '');
};

describe('the Keep of Mahn-Tor', () => {
  it('has all hundred rooms of the original', () => {
    const rooms = Object.keys(world.locations).filter((id) => /^mahn-tor-\d{4}$/.test(id));
    expect(rooms.length).toBe(100);
  });

  it('has no one-way streets among its new rooms, and no two rooms in one place', () => {
    const rooms = Object.values(world.locations).filter((room) => room.id.startsWith('mahn-tor-23'));
    const places = rooms.map((room) => `${room.map!.x},${room.map!.y}`);
    expect(new Set(places).size).toBe(places.length);
    for (const room of rooms) {
      for (const exit of room.exits.filter((each) => each.to.startsWith('mahn-tor'))) {
        expect(world.locations[exit.to]!.exits.some((back) => back.to === room.id), `${exit.to} -> ${room.id}`).toBe(true);
      }
    }
  });

  it('can be walked from the shore to the city gate, and from the mist to the ogre chieftain', () => {
    const shore = start('2318');
    expect(walk(shore, 'down south south south south south south south up up')).toBe('2362');
    playTurn(shore, 'open gates');
    expect(walk(shore, 'south')).toBe('2364');
    expect(walk(start('2335'), 'east east east north north north north north north north')).toBe('2350');
  });

  it('keeps the keep shut to anyone without its keys', () => {
    const game = start('2377');
    playTurn(game, 'open gates');
    expect(walk(game, 'east')).toBe('2377');
    game.state.character.inventory.push({ itemId: 'mahn-tor-2350', qty: 1 });
    playTurn(game, 'unlock gates');
    playTurn(game, 'open gates');
    expect(walk(game, 'east east east east')).toBe('2383');
    expect(walk(game, 'east')).toBe('2383');
    playTurn(game, 'search throne');
    expect(walk(game, 'east')).toBe('2385');
    expect(walk(game, 'east')).toBe('2385');
    game.state.character.inventory.push({ itemId: 'mahn-tor-2359', qty: 1 });
    playTurn(game, 'unlock stone door');
    playTurn(game, 'open stone door');
    expect(walk(game, 'east east south')).toBe('2396');
    expect(walk(game, 'west north west west')).toBe('2383');
  });

  it('opens all eight painted doors with the one ring', () => {
    const doors = { 2388: ['red west 2372', 'yellow east 2390'], 2389: ['black west 2373', 'maroon east 2391'], 2392: ['white west 2374', 'green east 2394'], 2397: ['brown west 2399', 'grey east 2398'] };
    for (const [hall, pair] of Object.entries(doors)) {
      for (const [colour, way, room] of pair.map((each) => each.split(' '))) {
        const game = start(hall);
        expect(walk(game, way!), colour).toBe(hall);
        game.state.character.inventory.push({ itemId: 'mahn-tor-2382', qty: 1 });
        playTurn(game, `unlock ${colour} door`);
        playTurn(game, `open ${colour} door`);
        expect(walk(game, way!), colour).toBe(room);
      }
    }
  });
});
