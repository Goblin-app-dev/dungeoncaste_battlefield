import { describe, expect, it } from 'vitest';
import { areas } from '@/data/areas';
import { world } from '@/data/world';
import { mobsHere } from '@/engine/combat';
import { DIN, din, dinChance, mobIdsIn } from '@/engine/din';
import { combatRound, createGame, playTurn, type Game } from '@/engine/game';
import { slipIn } from '@/engine/notice';
import { previewCheck } from '@/engine/rules';
import { insideKey } from '@/models/world';
import { fromSaveFile, toSaveFile } from '@/storage/save';
import { enter, saveAndLoad } from './fixtures/realm';
import { Realm } from '../server/realm';

const roomOf = (objectId: string) =>
  Object.values(world.locations).find((room) => room.objects.includes(objectId))!.id;

const BREAKABLE = [
  'chest', 'strongbox', 'chapel-door', 'cabin-chest', 'goblin-chest', 'store-locker', 'keeper-box',
  'study-cabinet', 'ale-cask', 'royal-coffer', 'tavern-till', 'overseer-case', 'house-chest', 'altar-reliquary',
];
const REFUSES = [
  'temple-gate', 'back-door', 'swordsmen-door', 'sewer-grate', 'calib-grate', 'calib-floodgate', 'calib-door',
  'calib-exit-gate', 'wooden-door', 'iron-grate', 'steel-door', 'dwarf-door', 'rusted-gates', 'black-gate',
  'house-gate', 'temple-doors',
];

/** Beside a thing, with nothing in the room to get in the way, and health enough for anything. */
function beside(objectId: string, seed = 11): Game {
  const game = createGame({ startAt: roomOf(objectId), seed });
  game.state.character.hp = { current: 1000, max: 1000 };
  for (const mob of Object.values(game.state.mobs)) mob.alive = false;
  return game;
}

function smash(game: Game, word: string, objectId: string): void {
  for (let blow = 0; blow < 400 && !game.state.objectStates[objectId]?.defeated; blow += 1) {
    game.state.character.hp.current = 1000;
    playTurn(game, `break ${word}`);
  }
  expect(game.state.objectStates[objectId]?.defeated, objectId).toBe(true);
}

describe('breaking things', () => {
  it('opens every listed chest and door, as a key would, and hands out what is inside once', () => {
    for (const id of BREAKABLE) {
      const thing = world.objects[id]!;
      expect(thing.hp, id).toBeGreaterThan(0);
      const game = beside(id);
      const xp = game.state.character.xp;
      smash(game, thing.shortName, id);
      // An achievement may pay a little. Breaking itself pays nothing.
      expect(game.state.character.xp - xp, id).toBeLessThan(25);
      expect(game.state.objectStates[id]!.locked ?? false, id).toBe(false);
      if (!thing.contents) continue;
      playTurn(game, `open ${thing.shortName}`);
      playTurn(game, `get all ${thing.shortName}`);
      playTurn(game, `close ${thing.shortName}`);
      playTurn(game, `open ${thing.shortName}`);
      for (const item of thing.contents) {
        expect(game.state.ground[insideKey(id)]?.find((each) => each.itemId === item), item).toBeUndefined();
      }
      playTurn(game, `break ${thing.shortName}`);
      expect(game.state.log.at(-1)!.text).toContain('already broken');
    }
  });

  it('refuses at every gate and iron door, and at the tower door, in its own words', () => {
    for (const id of REFUSES) {
      const thing = world.objects[id]!;
      expect(thing.hp, id).toBeUndefined();
      const game = beside(id);
      playTurn(game, `break ${thing.shortName}`);
      expect(game.state.log.at(-1)!.text, id).toBe(thing.refusals!.attack);
    }
  });

  it('lists nothing breakable that guards a way through a lock', () => {
    for (const area of areas) {
      for (const room of area.rooms) {
        for (const exit of room.exits) {
          for (const need of exit.requires ?? []) {
            const thing = world.objects[String('id' in need ? need.id : '').split('.')[0]!];
            if (thing?.hp) expect(thing.state?.locked, thing.id).toBeUndefined();
          }
        }
      }
    }
  });

  it('hurts for a bad blow and for the last one, never between, and never kills', () => {
    const game = beside('royal-coffer');
    game.state.objectStates['royal-coffer']!.trap = 'disarmed';
    let ordinary = 0;
    for (let blow = 0; blow < 200 && !game.state.objectStates['royal-coffer']!.defeated; blow += 1) {
      game.state.character.hp.current = 1000;
      const turn = playTurn(game, 'break coffer');
      const lost = 1000 - game.state.character.hp.current;
      if (turn.execution!.tier === 'failure') expect(lost).toBe(50);
      else if (game.state.objectStates['royal-coffer']!.defeated) expect(lost).toBe(50);
      else if (turn.execution!.ok) {
        expect(lost).toBeLessThanOrEqual(0);
        ordinary += 1;
      }
    }
    expect(ordinary).toBeGreaterThan(0);
    const weak = beside('goblin-chest');
    weak.state.character.hp = { current: 1, max: 40 };
    for (let blow = 0; blow < 20; blow += 1) playTurn(weak, 'break coffer');
    expect(weak.state.character.hp.current).toBeGreaterThan(0);
  });

  it('sets a trap off on the first blow, unless it has been disarmed', () => {
    const armed = beside('royal-coffer');
    playTurn(armed, 'break coffer');
    expect(armed.state.objectStates['royal-coffer']!.trap).toBe('sprung');
    expect(armed.state.log.map((entry) => entry.text).join(' ')).toContain(world.objects['royal-coffer']!.trap!.triggerText);
    const safe = beside('royal-coffer');
    safe.state.objectStates['royal-coffer']!.trap = 'disarmed';
    playTurn(safe, 'break coffer');
    expect(safe.state.log.map((entry) => entry.text).join(' ')).not.toContain(world.objects['royal-coffer']!.trap!.triggerText);
  });
});

/** A room with something breakable or not, from which a visitor can be had, in a fresh game. */
function loudRoom(): string {
  for (const room of Object.values(world.locations)) {
    if (room.sheltered || room.mobs?.length) continue;
    const game = createGame({ startAt: room.id, seed: 5 });
    for (let blow = 0; blow < 60; blow += 1) din(world, game.state);
    if (mobsHere(world, game.state).length === 1) return room.id;
  }
  throw new Error('nowhere is loud');
}

const visitors = (game: Game) => Object.entries(game.state.mobs).filter(([, mob]) => mob.at);
const roomsHolding = (game: Game, id: string) =>
  Object.keys(world.locations).filter((room) => mobIdsIn(world, game.state, room).includes(id));

describe('noise', () => {
  const ROOM = loudRoom();
  const noisy = (seed = 5) => {
    const game = createGame({ startAt: ROOM, seed });
    game.state.character.hp = { current: 5000, max: 5000 };
    for (let blow = 0; blow < 60; blow += 1) din(world, game.state);
    return game;
  };

  it('starts at ten percent, rises by five to forty, and fades', () => {
    const game = createGame({ startAt: ROOM });
    for (const mob of Object.values(game.state.mobs)) mob.alive = false;
    expect(dinChance(world, game.state)).toBe(DIN.first);
    din(world, game.state);
    expect(dinChance(world, game.state)).toBe(DIN.first + DIN.more);
    for (let blow = 0; blow < 20; blow += 1) din(world, game.state);
    expect(dinChance(world, game.state)).toBe(DIN.most);
    game.state.turn += 1000;
    expect(dinChance(world, game.state)).toBe(DIN.first);
  });

  it('brings nothing in town or where beginners are', () => {
    const sheltered = Object.values(world.locations).filter((room) => room.sheltered);
    expect(sheltered.map((room) => room.area)).toEqual(expect.arrayContaining(['Midgaard', 'the training yard', 'Calibration Wing 10023']));
    for (const room of sheltered) {
      const game = createGame({ startAt: room.id });
      for (let blow = 0; blow < 20; blow += 1) din(world, game.state);
      expect(visitors(game), room.id).toEqual([]);
      expect(dinChance(world, game.state)).toBeUndefined();
    }
  });

  it('brings one ordinary monster, never a boss, into one room at a time, and it attacks', () => {
    const game = noisy();
    expect(visitors(game)).toHaveLength(1);
    const [id] = visitors(game)[0]!;
    expect(world.mobs[id]!.rank).toBe('normal');
    expect(world.mobs[id]!.hostility).not.toBe('peaceful');
    expect(world.mobs[id]!.level).toBeLessThanOrEqual(world.locations[ROOM]!.level! + 2);
    expect(roomsHolding(game, id)).toEqual([ROOM]);
    expect(game.state.mobs[id]!.engaged).toBe(true);
    expect(game.state.combat).toBe(true);
  });

  it('sends it home when it is left alone, and when it dies', () => {
    const game = noisy();
    const [id] = visitors(game)[0]!;
    const home = Object.values(world.locations).find((room) => room.mobs?.includes(id))!.id;
    game.state.locationId = 'temple-square';
    slipIn(world, game.state);
    expect(visitors(game)).toEqual([]);
    expect(roomsHolding(game, id)).toEqual([home]);

    const second = noisy();
    const [other] = visitors(second)[0]!;
    second.state.mobs[other]!.hp = 1;
    for (let beat = 0; beat < 100 && second.state.mobs[other]!.alive; beat += 1) combatRound(second);
    expect(second.state.mobs[other]!.alive).toBe(false);
    expect(second.state.mobs[other]!.at).toBeUndefined();
  });

  it('survives a save made while it is away', () => {
    const game = noisy();
    const [id] = visitors(game)[0]!;
    const loaded = fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(game.state))))!.state;
    expect(mobsHere(world, loaded).map((mob) => mob.id)).toEqual([id]);
  });

  it('is shown with the odds of a blow', () => {
    const game = beside('royal-coffer');
    expect(previewCheck(world, game.state, 'break coffer')).toMatchObject({ noise: DIN.first });
    const town = beside('chest');
    expect(previewCheck(world, town.state, 'break chest')?.noise).toBe(DIN.first);
  });

  it('is one monster for everyone on a server, and it goes home when they have', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', ROOM);
    const bob = enter(realm, 'Bob', ROOM);
    for (const each of [ann, bob]) each.player.state.character.hp = { current: 90000, max: 90000 };
    // Through the realm, so that the shared monsters are what moves.
    const blows = () => {
      (realm as unknown as { act: (p: unknown, run: (game: Game) => void) => void }).act(ann.player, (game) => {
        for (let blow = 0; blow < 60; blow += 1) din(world, game.state);
      });
    };
    blows();
    blows();
    const away = Object.entries(realm.toFile().mobs).filter(([, mob]) => mob.at);
    expect(away).toHaveLength(1);
    const [id] = away[0]!;
    expect(Object.keys(world.locations).filter((room) => mobIdsIn(world, { mobs: realm.toFile().mobs }, room).includes(id))).toEqual([ROOM]);

    const again = new Realm(undefined, saveAndLoad(realm));
    expect(again.toFile().mobs[id]!.at).toBe(ROOM);
    const cat = enter(again, 'Cat', ROOM);
    expect(mobsHere(world, cat.player.state).map((mob) => mob.id)).toContain(id);

    ann.player.state.locationId = 'temple-square';
    realm.beat();
    expect(realm.toFile().mobs[id]!.at).toBe(ROOM);
    bob.player.state.locationId = 'temple-square';
    realm.beat();
    expect(realm.toFile().mobs[id]!.at).toBeUndefined();
  });
});
