import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';
import { inCompassOrder } from '@/models/world';

const ENTRANCES = [
  'training-yard', 'gatehouse', 'haon-edge', 'plains-cross', 'sewer-junction',
  'orc-barrier', 'mine-path', 'dwarf-gate', 'desert-road', 'drow-entrance', 'gothic-ledge',
  'saltreach-verge', 'gnome-entrance', 'ylsrim-bazaar', 'blizzard-pass-pass', 'elemental-canyon-9201',
  'redfernes-residence-7900', 'sorcerer-tower-base', 'mahn-tor-2300',
  'trollmoore-verge', 'waste-threshold', 'toymaker-dock', 'pale-descent',
  'iron-front-crater', 'frostpeak-ledge',
];

describe('the ring of portals', () => {
  const ring = world.locations['portal-room']!;

  it('is just west of the temple altar', () => {
    expect(world.locations['temple-altar']!.exits.find((exit) => exit.label === 'west')!.to).toBe('portal-room');
    expect(ring.exits.find((exit) => exit.label === 'east')!.to).toBe('temple-altar');
    expect(ring.map).toEqual({ x: 19, y: 5 });
  });

  it.each(ENTRANCES)('has a portal to %s that walking through takes you through', (to) => {
    const exit = ring.exits.find((each) => each.to === to)!;
    expect(exit.portal).toBe(true);
    const game = createGame({ startAt: 'portal-room' });
    // The training yard is part of Midgaard, so it is found from the first step.
    if (to !== 'training-yard') {
      playTurn(game, `go ${exit.label}`);
      expect(game.state.locationId).toBe('portal-room');
      expect(game.state.log.at(-1)!.text).toContain('already found on foot');
    }
    game.state.visited.push(to);
    playTurn(game, `go ${exit.label}`);
    expect(game.state.locationId).toBe(to);
    // Some entrances are guarded, and nobody recalls out of a fight.
    for (const mob of Object.values(game.state.mobs)) mob.alive = false;
    game.state.combat = false;
    playTurn(game, 'recall');
    expect(game.state.locationId).toBe('temple-square');
  });

  it('opens to the sewers once they are found through the inn’s cellar', () => {
    const game = createGame({ startAt: 'grubby-back' });
    // Going down opens the trapdoor.
    for (const step of ['down', 'south']) playTurn(game, step);
    expect(game.state.locationId).toBe('sewer-mud');
    // Found by the cellar, the sewers are open in the ring too.
    for (const mob of Object.values(game.state.mobs)) mob.alive = false;
    game.state.combat = false;
    game.state.locationId = 'portal-room';
    playTurn(game, 'go sewers portal');
    expect(game.state.locationId).toBe('sewer-junction');
  });

  it('keeps the portals together after the walking ways', () => {
    const ordered = inCompassOrder(world, 'portal-room', ring.exits);
    expect(ordered[0]!.label).toBe('east');
    expect(ordered.slice(1).map((exit) => exit.to)).toEqual(ENTRANCES);
  });
});
