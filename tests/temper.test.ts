import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { hostileMobs, inCombat } from '@/engine/combat';
import { combatRound, createGame, playTurn, type Game } from '@/engine/game';
import { menuFor } from '@/engine/menu';
import { slipIn } from '@/engine/notice';
import { whyAttacks } from '@/engine/temper';
import type { World } from '@/models/types';
import { enter } from './fixtures/realm';
import { Realm } from '../server/realm';

const ROOM = 'graveyard-road';

/** The road, with just these monsters on it. */
const holding = (...mobs: string[]): World => ({
  ...world,
  locations: { ...world.locations, [ROOM]: { ...world.locations[ROOM]!, mobs } },
});

function at(mobs: string[], unseen = false): Game {
  const game = createGame({ world: holding(...mobs), startAt: ROOM, seed: 7 });
  game.state.character.hp = { current: 5000, max: 5000 };
  game.state.ground[ROOM] = [{ itemId: 'tinderbox', qty: 1 }];
  if (unseen) game.state.unseen = ROOM;
  return game;
}

const said = (game: Game) => game.state.log.map((entry) => entry.text).join(' ');
const foes = (game: Game) => hostileMobs(game.world, game.state).map((mob) => mob.id);

describe('temper', () => {
  it('is set on every monster, and bosses are hostile', () => {
    for (const mob of Object.values(world.mobs)) {
      expect(['peaceful', 'wary', 'hostile'], mob.id).toContain(mob.hostility);
      // The arena champion waits in his hall until a bout is asked of him.
      if (mob.rank === 'boss' && mob.id !== 'ylsrim-segata') expect(mob.hostility, mob.id).toBe('hostile');
      if (mob.rank === 'training') expect(mob.hostility, mob.id).toBe('peaceful');
    }
  });

  it('leaves the peaceful alone whatever is done around them', () => {
    const game = at(['skeleton']);
    playTurn(game, 'get tinderbox');
    expect(foes(game)).toEqual([]);
    playTurn(game, 'consider skeleton');
    expect(said(game)).toContain('It will not start a fight.');
  });

  it('turns the wary on whoever takes something, and not before', () => {
    const game = at(['grey-fox']);
    playTurn(game, 'look');
    playTurn(game, 'consider fox');
    expect(foes(game)).toEqual([]);
    expect(said(game)).toContain('It is wary');
    playTurn(game, 'get tinderbox');
    expect(foes(game)).toEqual(['grey-fox']);
    expect(said(game)).toContain('will not have that');
    expect(inCombat(game.world, game.state)).toBe(true);
  });

  it('has the hostile attack on sight, unless they were slipped past', () => {
    expect(foes(at(['zombie']))).toEqual(['zombie']);
    expect(foes(at(['zombie'], true))).toEqual([]);
    const game = at(['zombie'], true);
    playTurn(game, 'look zombie');
    expect(said(game)).toContain('It attacks on sight.');
  });

  it('names the temper in the right-click menu', () => {
    const game = at(['grey-fox']);
    expect(menuFor(game.world, game.state, { kind: 'mob', id: 'grey-fox' })?.note).toBe('wary');
  });

  it('brings a wary one to its own kind after a beat, and no other kind', () => {
    const game = at(['grey-fox', 'grey-fox~2', 'old-buck']);
    playTurn(game, 'attack fox');
    combatRound(game);
    expect(foes(game)).toEqual(['grey-fox']);
    combatRound(game);
    expect(foes(game)).toContain('grey-fox~2');
    expect(foes(game)).not.toContain('old-buck');
    expect(said(game)).toContain('side of its own kind');
  });

  it('draws the hostile into any fight, and never the peaceful', () => {
    const game = at(['grey-fox', 'zombie', 'skeleton'], true);
    playTurn(game, 'attack fox');
    expect(foes(game)).toEqual(['grey-fox']);
    combatRound(game);
    combatRound(game);
    expect(foes(game)).toContain('zombie');
    expect(foes(game)).not.toContain('skeleton');
    expect(said(game)).toContain('throws itself into the fight');
  });

  it('has nothing join in where beginners practise', () => {
    const goose = world.mobs['angry-goose']!;
    expect(whyAttacks(goose, { fighting: ['stray-dog'], provoked: true })).toBeUndefined();
    expect(whyAttacks(goose, { engaged: true })).toBe('struck');
  });

  it('forgets who was about to join once the player leaves', () => {
    const game = at(['grey-fox', 'grey-fox~2']);
    playTurn(game, 'attack fox');
    combatRound(game);
    expect(game.state.joining).toEqual(['grey-fox~2']);
    slipIn(game.world, game.state);
    expect(game.state.joining).toBeUndefined();
  });
});

describe('temper in a shared world', () => {
  const together = (...mobs: string[]) => {
    const realm = new Realm(holding(...mobs));
    const ann = enter(realm, 'Ann', ROOM);
    const bob = enter(realm, 'Bob', ROOM);
    for (const each of [ann, bob]) {
      each.player.state.character.hp = { current: 5000, max: 5000 };
      delete each.player.state.unseen;
    }
    return { realm, ann, bob };
  };

  it('sets the wary on the one who disturbed it only', () => {
    const { realm, ann, bob } = together('grey-fox');
    ann.player.state.character.inventory = [{ itemId: 'tinderbox', qty: 1 }];
    ann.does('drop tinderbox');
    expect(realm.fighting(ann.player)).toBe(false);
    ann.does('get tinderbox');
    expect(realm.fighting(ann.player)).toBe(true);
    expect(realm.fighting(bob.player)).toBe(false);
  });

  it('leaves the peaceful be and has the hostile go for whoever it sees', () => {
    const quiet = together('skeleton');
    quiet.realm.beat();
    expect(quiet.realm.fighting(quiet.ann.player)).toBe(false);
    const loud = together('zombie');
    expect(loud.realm.fighting(loud.bob.player)).toBe(true);
  });

  it('brings kin to the fight with a beat to spare', () => {
    const { realm, ann } = together('grey-fox', 'grey-fox~2');
    ann.does('attack fox');
    for (let beat = 0; beat < 3; beat += 1) realm.beat();
    expect(ann.said()).toContain('side of its own kind');
  });
});
