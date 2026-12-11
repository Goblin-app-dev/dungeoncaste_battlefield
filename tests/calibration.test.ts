import { describe, expect, it } from 'vitest';
import { helpOn } from '@/data/help';
import { world } from '@/data/world';
import { combatRound, createGame, playTurn, restRound, type Game } from '@/engine/game';
import { downPlayer, hostileMobs, inCombat } from '@/engine/combat';
import { guideStep } from '@/engine/guide';
import { xpForLevel } from '@/models/progression';
import { ATTRIBUTES, type Stats } from '@/models/stats';
import { NUMBER_CARDS } from '@/models/cards';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

const wing = Object.values(world.locations).filter((room) => room.id.startsWith('calib-'));
const bugs = wing.flatMap((room) => room.mobs ?? []);
const arrive = (seed = 1, attributes?: Stats) =>
  createGame({ seed, startAt: world.arrival, ...(attributes ? { character: { attributes } } : {}) });

/** Fifteen in two stats and nothing elsewhere: as lopsided as a start can be. */
const lopsided = (first: number, second: number): Stats =>
  Object.fromEntries(ATTRIBUTES.map((id, index) => [id, index === first || index === second ? 15 : 0])) as Stats;
const SPREADS = ATTRIBUTES.flatMap((_, a) => ATTRIBUTES.slice(a + 1).map((__, b) => lopsided(a, a + 1 + b)));

/** Plays by pressing the guide's button, resting when it says, until it leaves the wing. */
function follow(game: Game): void {
  for (let turn = 0; turn < 3000 && game.state.locationId.startsWith('calib-'); turn += 1) {
    const step = guideStep(world, game.state);
    if (inCombat(world, game.state)) combatRound(game);
    else if (step?.command) playTurn(game, step.command);
    else if (game.state.resting && game.state.character.hp.current < game.state.character.hp.max) restRound(game);
    else playTurn(game, 'wait');
  }
}

describe('Calibration Wing 10023', () => {
  it('is eight rooms where new characters wake, and nobody else is moved', () => {
    expect(wing).toHaveLength(8);
    expect(world.arrival).toBe('calib-cell');
    expect(world.startLocation).toBe('temple-square');
    const realm = new Realm();
    const player = realm.join('Newcomer', () => undefined);
    if (typeof player === 'string') throw new Error(player);
    expect(player.state.locationId).toBe('calib-cell');
    const old = new Realm(undefined, JSON.parse(JSON.stringify(realm.toFile())));
    player.state.locationId = 'temple';
    const back = new Realm(undefined, JSON.parse(JSON.stringify(realm.toFile()))).join('Newcomer', () => undefined);
    expect(old).toBeDefined();
    expect(typeof back !== 'string' && back.state.locationId).toBe('temple');
  });

  it('has bugs that never strike first, come back quickly and leave their miniatures', () => {
    expect(bugs).toHaveLength(8);
    for (const id of bugs) {
      const def = world.mobs[id]!;
      expect(def.rank).toBe('training');
      expect(def.hostility).toBe('peaceful');
      expect(def.respawn).toBe(15);
      expect(world.items[`miniature-${id.split('~')[0]}`]).toBeDefined();
    }
    // No two in a room answer to one name.
    for (const room of wing) {
      const names = (room.mobs ?? []).map((id) => world.mobs[id]!.shortName);
      expect(new Set(names).size).toBe(names.length);
    }
  });

  it('gives each character the pipe and one number card from the crate, once', () => {
    for (let seed = 1; seed <= 40; seed += 1) {
      const game = arrive(seed);
      playTurn(game, 'open crate');
      const cards = game.state.heldCards ?? [];
      expect(cards).toHaveLength(1);
      expect(NUMBER_CARDS).toContain(cards[0]);
      expect(helpOn('deck')?.name).toBe('number cards');
      playTurn(game, 'get all crate');
      playTurn(game, 'close crate');
      playTurn(game, 'open crate');
      expect(game.state.character.inventory.filter((entry) => entry.itemId === 'rusted-iron-pipe')).toHaveLength(1);
      expect(game.state.heldCards!.filter((card) => NUMBER_CARDS.includes(card)).length).toBeLessThanOrEqual(cards.length + game.state.achievements.length);
    }
    const realm = new Realm();
    for (const name of ['Ann', 'Bob']) {
      const each = enter(realm, name, 'calib-cell');
      each.does('open crate');
      each.does('get all crate');
      expect(each.player.state.character.inventory.some((entry) => entry.itemId === 'rusted-iron-pipe')).toBe(true);
    }
  });

  it('wakes the fallen in the first cell, on one health, with everything they had', () => {
    const game = arrive();
    game.state.locationId = 'calib-vault';
    game.state.character.inventory.push({ itemId: 'miniature-pillbug', qty: 2 });
    const had = JSON.stringify(game.state.character.inventory);
    const { xp } = game.state.character;
    downPlayer(world, game.state, 'Down you go.');
    expect(game.state.locationId).toBe('calib-cell');
    expect(game.state.character.hp.current).toBe(1);
    expect(game.state.character.xp).toBe(xp);
    expect(game.state.corpse).toBeUndefined();
    expect(JSON.stringify(game.state.character.inventory)).toBe(had);

    game.state.locationId = 'graveyard-north';
    downPlayer(world, game.state, 'Down again.');
    expect(game.state.locationId).toBe('temple-square');
  });

  it('only ever has one thing attacking someone who attacks one thing', () => {
    for (const room of wing.filter((each) => (each.mobs?.length ?? 0) > 1)) {
      for (const id of room.mobs!) {
        const game = createGame({ seed: 7, startAt: room.id });
        game.state.character.hp = { current: 500, max: 500 };
        playTurn(game, `attack ${world.mobs[id]!.shortName}`);
        while (inCombat(world, game.state)) {
          expect(hostileMobs(world, game.state).map((mob) => mob.id)).toEqual([id]);
          combatRound(game);
        }
      }
    }
  });

  it('has miniatures worth level 2 and not level 3', () => {
    const total = bugs.reduce((sum, id) => sum + world.items[`miniature-${id.split('~')[0]}`]!.miniature!.xp, 0);
    expect(total).toBeGreaterThanOrEqual(xpForLevel(2));
    expect(total).toBeLessThan(xpForLevel(3));
  });

  it('leads out to the temple altar from the far end, or to the fountain by recall', () => {
    const game = arrive();
    for (let step = 0; step < 8; step += 1) playTurn(game, 'north');
    expect(game.state.locationId).toBe('temple-altar');
    const early = arrive();
    playTurn(early, 'recall');
    expect(early.state.locationId).toBe('temple-square');
  });

  it('lets a rested newcomer of any spread beat any one bug', () => {
    let lost = 0;
    let fights = 0;
    for (const stats of SPREADS) {
      for (const room of wing) {
        for (const id of room.mobs ?? []) {
          for (let seed = 1; seed <= 20; seed += 1) {
            // With the starting dagger and no card: the least a newcomer can bring.
            const game = createGame({ seed: seed * 97, startAt: room.id, character: { attributes: stats } });
            playTurn(game, `attack ${world.mobs[id]!.shortName}`);
            for (let beat = 0; beat < 200 && inCombat(world, game.state); beat += 1) combatRound(game);
            fights += 1;
            lost += game.state.tally.deaths ?? 0;
          }
        }
      }
    }
    expect(lost / fights).toBeLessThan(0.01);
  }, 400_000);

  it.each(SPREADS.map((stats, index) => [index, stats] as const))(
    'is easy for a new character with spread %i, by the guide alone',
    (index, stats) => {
      for (let seed = 1; seed <= 4; seed += 1) {
        const game = arrive(seed * 31 + index, stats);
        follow(game);
        expect(game.state.locationId).toBe('temple-altar');
        expect(game.state.character.level).toBe(2);
        expect(game.state.tally.deaths ?? 0).toBe(0);
      }
    },
  );

  it('includes the grate shiv, 1961 newsprint, climbable vines, Null-Sweeper vinegaroon, and no healing draughts', () => {
    const cistern = arrive();
    cistern.state.locationId = 'calib-cistern';
    playTurn(cistern, 'pry grate');
    expect(cistern.state.character.inventory.some((entry) => entry.itemId === 'tin-rebar-shiv')).toBe(true);

    const aqueduct = arrive();
    aqueduct.state.locationId = 'calib-aqueduct';
    playTurn(aqueduct, 'read newsprint');
    expect(aqueduct.state.log.at(-1)!.text).toContain('1961');

    const sump = arrive();
    sump.state.locationId = 'calib-sump';
    sump.state.character.attributes.might = 30;
    sump.state.character.attributes.agility = 30;
    playTurn(sump, 'climb vines');
    expect(sump.state.log.at(-1)!.text).toContain('ledge');

    expect(world.mobs.vinegaroon!.name).toContain('Null-Sweeper');
    const calibItems = wing.flatMap((room) => room.objects.flatMap((id) => world.objects[id]?.contents ?? []));
    expect(calibItems.some((id) => id.includes('draught'))).toBe(false);
  });
});
