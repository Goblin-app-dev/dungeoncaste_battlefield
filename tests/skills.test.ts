import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { taskChance } from '@/engine/chance';
import { fleeChance, playerHitChance } from '@/engine/combat';
import { createGame, playTurn, type Game } from '@/engine/game';
import { slipIn } from '@/engine/notice';
import { previewCheck } from '@/engine/rules';
import { createCharacter, skillPointsLeft, skillRating, TRAINABLE } from '@/models/character';
import { ALERTNESS, DIFFICULTY, POINTS_MOST, type Difficulty } from '@/models/difficulty';
import { evenStats } from '@/models/stats';
import { fromSaveFile, toSaveFile } from '@/storage/save';
import { enter } from './fixtures/realm';
import { Realm } from '../server/realm';

const NAMES = Object.keys(DIFFICULTY) as Difficulty[];

/** A character with nothing worn, at a level, with this stealth stat and this many points in it. */
function sneak(level: number, agility: number | undefined, points: number) {
  const base = createCharacter({ attributes: evenStats(level) });
  return {
    ...base,
    level,
    attributes: { ...base.attributes, ...(agility === undefined ? {} : { agility }) },
    training: { stealth: points },
  };
}

const chances = (level: number, agility: number | undefined, points: number) =>
  NAMES.map((name) => Math.round(taskChance(world, sneak(level, agility, points), 'stealth', name, level)));

describe('the chances the owner asked for', () => {
  it.each([
    [1, 5, 1, [82, 52, 22, 5, 5]],
    [1, 15, 1, [92, 62, 32, 7, 5]],
    [20, 34, 20, [95, 95, 89, 64, 39]],
    [50, 50, 20, [95, 95, 95, 75, 50]],
  ])('level %i with %i and %i points', (level, agility, points, expected) => {
    expect(chances(level, agility, points)).toEqual(expected);
  });

  it('gives about 90, 60 and 30 at level 20 with even stats and no points', () => {
    chances(20, undefined, 0).forEach((chance, index) => expect(Math.abs(chance - [90, 60, 30, 5, 5][index]!)).toBeLessThanOrEqual(1));
  });
});

describe('skill points', () => {
  const at = (level: number) => {
    const game = createGame();
    game.state.character.level = level;
    return game;
  };
  const type = (game: Game, typed: string) => playTurn(game, typed).entries.at(-1)!.text;

  it('come one a level, the first included, and apart from stat points', () => {
    for (const level of [1, 7, 50]) expect(skillPointsLeft(at(level).state.character)).toBe(level);
  });

  it('are worth two percent each, and are spent for good', () => {
    const game = at(3);
    const { character } = game.state;
    const before = skillRating(world, character, 'stealth');
    type(game, 'train stealth');
    expect(skillRating(world, character, 'stealth')).toBe(before + 2);
    type(game, 'train lock 2');
    expect(character.training).toEqual({ stealth: 1, lockpicking: 2 });
    expect(type(game, 'train lore')).toContain('no skill points');
  });

  it('go no higher than twenty in one skill', () => {
    const game = at(50);
    type(game, 'train athletics 99');
    expect(game.state.character.training!.athletics).toBe(POINTS_MOST);
    expect(type(game, 'train athletics')).toContain('the most one skill');
    expect(skillPointsLeft(game.state.character)).toBe(30);
  });

  it('refuse what is not allowed', () => {
    const game = at(5);
    for (const typed of ['train combat', 'train stealth 0', 'train stealth -3', 'train nonsense', 'train stealth 2.5']) type(game, typed);
    expect(game.state.character.training ?? {}).toEqual({});
    game.state.combat = true;
    expect(type(game, 'train stealth')).toContain('fight');
  });

  it('are owed to characters saved before there were any', () => {
    const game = at(9);
    delete game.state.character.training;
    const loaded = fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(game.state))))!.state;
    expect(skillPointsLeft(loaded.character)).toBe(9);
  });

  it('are spent on a server the same way', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple');
    ann.does('train stealth 50');
    expect(ann.player.state.character.training).toEqual({ stealth: 1 });
    ann.does('train stealth');
    expect(ann.last()).toContain('no skill points');
  });

  it('change nothing in a fight', () => {
    const game = createGame({ startAt: 'graveyard-road' });
    const ghoul = world.mobs.ghoul!;
    const before = [playerHitChance(world, game.state, ghoul), fleeChance(world, game.state)];
    game.state.character.level = 20;
    const trained = [playerHitChance(world, game.state, ghoul), fleeChance(world, game.state)];
    game.state.character.training = Object.fromEntries(TRAINABLE.map((skill) => [skill, 4]));
    expect([playerHitChance(world, game.state, ghoul), fleeChance(world, game.state)]).toEqual(trained);
    expect(before.every((each) => each > 0)).toBe(true);
  });

  it('are shown with the difficulty before a try', () => {
    const game = createGame({ startAt: 'gatehouse' });
    expect(previewCheck(world, game.state, 'pick lock on door')).toMatchObject({ difficulty: 'easy' });
  });
});

describe('ratings', () => {
  it('are on every lock, trap, climb, push, trail and breakable thing', () => {
    for (const object of Object.values(world.objects)) {
      const checked = ['pick_lock', 'climb', 'descend', 'follow'].some((verb) => object.actions.includes(verb)) || object.reveals?.push;
      if (checked) expect(object.difficulty, object.id).toBeDefined();
      if (object.trap) expect(DIFFICULTY[object.trap.difficulty], object.id).toBeDefined();
      if (object.hp) expect(object.breakDifficulty, object.id).toBeDefined();
    }
  });

  it('give every monster an alertness, with bosses watchful or keen', () => {
    for (const mob of Object.values(world.mobs)) {
      expect(Object.keys(ALERTNESS), mob.id).toContain(mob.alertness);
      if (mob.rank === 'boss' && mob.id !== 'ylsrim-segata') expect(['watchful', 'keen'], mob.id).toContain(mob.alertness);
    }
  });

  it('leave every way on open to someone with no points', () => {
    for (const room of Object.values(world.locations)) {
      for (const exit of room.exits) {
        if (exit.difficulty) expect(['simple', 'easy', 'average'], `${room.id} ${exit.label}`).toContain(exit.difficulty);
        for (const need of exit.requires ?? []) {
          const thing = world.objects[String('id' in need ? need.id : '').split('.')[0]!];
          if (thing?.difficulty) expect(['simple', 'easy', 'average'], thing.id).toContain(thing.difficulty);
        }
      }
    }
  });

  it('make the sharpest in a room the one to slip past', () => {
    const unseen = (alertness: 'dull' | 'keen') => {
      const mobs = { ...world.mobs, zombie: { ...world.mobs.zombie!, alertness: 'dull' as const }, ghoul: { ...world.mobs.ghoul!, level: 1, alertness } };
      const room = { ...world.locations['graveyard-road']!, mobs: ['zombie', 'ghoul'] };
      const mine = { ...world, mobs, locations: { ...world.locations, 'graveyard-road': room } };
      let times = 0;
      for (let seed = 1; seed <= 200; seed += 1) {
        const game = createGame({ world: mine, startAt: 'graveyard-road', seed });
        game.state.stealth = true;
        slipIn(mine, game.state);
        if (game.state.unseen) times += 1;
      }
      return times;
    };
    expect(unseen('keen')).toBeLessThan(unseen('dull') / 2);
  });

  it('toggles stealth on and off with stealth/hide/sneak and blocks it in heavy armour', () => {
    const game = createGame({ startAt: 'market', seed: 1 });
    expect(game.state.stealth).toBeFalsy();
    expect(playTurn(game, 'stealth').entries.at(-1)!.text).toContain('Stealth is on');
    expect(game.state.stealth).toBe(true);
    expect(playTurn(game, 'stealth').entries.at(-1)!.text).toContain('Stealth is off');
    expect(game.state.stealth).toBeFalsy();
    playTurn(game, 'sneak on');
    expect(game.state.stealth).toBe(true);
    playTurn(game, 'hide off');
    expect(game.state.stealth).toBeFalsy();

    game.state.character.level = 20;
    game.state.character.inventory.push({ itemId: 'plate-cuirass', qty: 1 });
    playTurn(game, 'wear plate cuirass');
    expect(playTurn(game, 'stealth').entries.at(-1)!.text).toContain('heavy');
    expect(game.state.stealth).toBeFalsy();
  });
});
