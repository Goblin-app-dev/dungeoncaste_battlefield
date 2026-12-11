import { describe, expect, it } from 'vitest';
import { DESTINATIONS } from '@/data/destinations';
import { world } from '@/data/world';
import { beat, createGame, playTurn } from '@/engine/game';
import { zoneAhead } from '@/engine/zones';
import { fromSaveFile, toSaveFile } from '@/storage/save';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

describe('fast travel', () => {
  it('lists only visited destinations when called without a place', () => {
    const game = createGame({ startAt: 'temple-square' });
    const res = playTurn(game, 'travel');
    expect(res.meta).toBe('travel');
    const text = game.state.log.at(-1)!.text;
    expect(text).toContain('Midgaard');
    expect(text).not.toContain('Haon-Dor');

    game.state.visited.push('haon-edge');
    playTurn(game, 'travel');
    expect(game.state.log.at(-1)!.text).toContain('Haon-Dor');
  });

  it('refuses unknown, unvisited, current-room, and mid-fight travel', () => {
    const game = createGame({ startAt: 'temple-square' });
    playTurn(game, 'travel nowhere');
    expect(game.state.log.at(-1)!.text).toContain('no place');
    expect(game.state.travel).toBeUndefined();

    playTurn(game, 'travel haon-dor');
    expect(game.state.log.at(-1)!.text).toContain('not been there');
    expect(game.state.travel).toBeUndefined();

    playTurn(game, 'travel midgaard');
    expect(game.state.log.at(-1)!.text).toContain('already there');
    expect(game.state.travel).toBeUndefined();

    const fight = createGame({ startAt: 'training-yard' });
    fight.state.visited.push('temple-square');
    playTurn(fight, 'attack dummy');
    playTurn(fight, 'travel midgaard');
    expect(fight.state.log.at(-1)!.text).toContain('flee first');
    expect(fight.state.travel).toBeUndefined();
  });

  it('triggers the too-hard warning via zoneAhead when traveling to a higher-level visited zone', () => {
    const game = createGame({ startAt: 'temple-square' });
    game.state.visited.push('drow-entrance');
    const warning = zoneAhead(world, game.state, 'travel deepcity');
    expect(warning).toBeDefined();
    expect(warning!.levels[0]).toBeGreaterThan(1);
  });

  it('takes 5 beats to arrive at the zone start and can be broken off by another action or combat', () => {
    const game = createGame({ startAt: 'temple-square' });
    game.state.visited.push('haon-clearing');
    playTurn(game, 'travel haon-dor');
    expect(game.state.travel).toEqual({ to: 'haon-edge', beats: 5, place: 'Haon-Dor' });

    for (let i = 0; i < 4; i += 1) {
      const tick = beat(game);
      expect(tick?.moved).toBe(false);
      expect(game.state.locationId).toBe('temple-square');
      expect(game.state.travel?.beats).toBe(4 - i);
    }

    const arrival = beat(game);
    expect(arrival?.moved).toBe(true);
    expect(game.state.locationId).toBe('haon-edge');
    expect(game.state.travel).toBeUndefined();

    // Broken off by another action
    game.state.visited.push('temple-square');
    playTurn(game, 'travel midgaard');
    expect(game.state.travel).toBeDefined();
    playTurn(game, 'go east');
    expect(game.state.travel).toBeUndefined();
    expect(game.state.log.some((entry) => entry.text.includes('break off your journey'))).toBe(true);

    // Broken off if a fight starts
    const interrupted = createGame({ startAt: 'training-yard' });
    interrupted.state.visited.push('temple-square');
    playTurn(interrupted, 'travel midgaard');
    expect(interrupted.state.travel).toBeDefined();
    interrupted.state.combat = true;
    beat(interrupted);
    expect(interrupted.state.travel).toBeUndefined();
    expect(interrupted.state.locationId).toBe('training-yard');
  });

  it('works from an old save using state.visited', () => {
    const game = createGame({ startAt: 'temple-square' });
    game.state.visited.push('dwarf-inside');
    const loaded = fromSaveFile(world, toSaveFile(game.state))!;
    expect(loaded).not.toBeNull();
    const restored = { world, state: loaded.state };
    playTurn(restored, 'travel dwarves');
    expect(restored.state.travel).toEqual({ to: 'dwarf-gate', beats: 5, place: 'the dwarves' });
  });

  it('carries followers in the room who have visited the destination, and leaves behind those who have not', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    const bob = enter(realm, 'Bob', 'temple-square');
    const cat = enter(realm, 'Cat', 'temple-square');

    ann.does('group invite bob');
    bob.does('accept');
    ann.does('group invite cat');
    cat.does('accept');

    // Ann and Bob have visited Haon-Dor; Cat has not.
    ann.player.state.visited.push('haon-edge');
    bob.player.state.visited.push('haon-clearing');

    ann.does('travel haon-dor');
    expect(ann.player.state.travel?.to).toBe('haon-edge');

    for (let i = 0; i < 5; i += 1) realm.beat();

    expect(ann.player.state.locationId).toBe('haon-edge');
    expect(bob.player.state.locationId).toBe('haon-edge');
    expect(cat.player.state.locationId).toBe('temple-square');
    expect(bob.said()).toContain('You travel with Ann to Haon-Dor.');
    expect(cat.said()).toContain('Ann travels to Haon-Dor, which you have not visited yet.');
  });
});

describe('the drawn map', () => {
  it('joins the areas that can be walked between, and no others', () => {
    const byTitle = new Map(DESTINATIONS.map((dest) => [dest.title, dest.id]));
    const walked = new Map(DESTINATIONS.map((dest) => [dest.id, new Set<string>()]));
    for (const room of Object.values(world.locations)) {
      for (const exit of room.exits) {
        const from = byTitle.get(room.area!);
        const to = byTitle.get(world.locations[exit.to]!.area!);
        if (from && to && from !== to && !exit.portal) walked.get(from)!.add(to);
      }
    }
    for (const dest of DESTINATIONS) expect([...dest.connections].sort(), dest.id).toEqual([...walked.get(dest.id)!].sort());
  });

  it('has every place on the picture', () => {
    for (const { id, map } of DESTINATIONS) {
      for (const at of [map.x, map.y]) expect(at > 3 && at < 97, id).toBe(true);
    }
  });
});
