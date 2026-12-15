import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PORTRAITS, STAND_INS, portraitOf, roomLike } from '@/data/portraits';
import { world } from '@/data/world';
import { crowdSize } from '@/components/LocationArt';
import { combatRound, createGame, playTurn } from '@/engine/game';
import { kindOf } from '@/engine/foes';
import { longLookOf, shortLookOf } from '@/engine/looks';
import { fromSaveFile, toSaveFile } from '@/storage/save';

const sentences = (text: string) => text.match(/[.!?]["”]?(?=\s|$)/g)?.length ?? 0;
const people = Object.values(world.objects).filter((object) => object.kind === 'npc');
const last = (game: ReturnType<typeof createGame>) => game.state.log.at(-1)!;

describe('looks', () => {
  it.each([...Object.values(world.mobs), ...people].map((each) => [each.id, each] as const))(
    '%s has a short look of two sentences and a longer long look',
    (_, { shortLook = '', description }) => {
      expect(sentences(shortLook)).toBe(2);
      expect(sentences(description)).toBeGreaterThan(2);
      expect(description.length).toBeGreaterThan(shortLook.length);
    },
  );

  it.each(PORTRAITS.map((each) => [each.id] as const))('so does a player with the portrait %s', (portrait) => {
    const { character } = createGame({ character: { name: 'Ann', portrait } }).state;
    expect(sentences(shortLookOf(character))).toBe(2);
    expect(sentences(longLookOf(world, character))).toBeGreaterThan(2);
  });

  it('are GLANCE and LOOK', () => {
    const game = createGame({ startAt: 'training-pen' });
    const { shortLook, description } = world.mobs['angry-goose']!;
    for (const typed of ['glance goose', 'gl at the goose', 'glance it']) {
      playTurn(game, typed);
      expect(last(game).text).toBe(shortLook);
    }
    for (const typed of ['look goose', 'examine goose']) {
      playTurn(game, typed);
      expect(last(game).text).toBe(`${description} It will not start a fight.`);
    }
    playTurn(game, 'glance me');
    expect(last(game).text).toBe(shortLookOf(game.state.character));
    playTurn(game, 'look me');
    expect(last(game).text).toBe(longLookOf(world, game.state.character));
  });

  it('cost no time when short, so one can come before a blow', () => {
    const game = createGame({ startAt: 'training-pen' });
    const { turn, draws } = game.state;
    playTurn(game, 'glance dog');
    expect(game.state).toMatchObject({ turn, draws });
    expect(game.state.combat).toBeFalsy();
    playTurn(game, 'attack it');
    expect(game.state.combatTarget).toBe('stray-dog');
  });

  it('fall back to the one description of a plain thing, and to the room', () => {
    const game = createGame({ startAt: 'training-pen' });
    playTurn(game, 'glance trough');
    expect(last(game).text).toContain(world.objects['pen-trough']!.description);
    playTurn(game, 'glance');
    expect(last(game).text).toContain(world.locations['training-pen']!.lookText);
    playTurn(game, 'glance dragon');
    expect(game.state.log.some((entry) => /do not see any "dragon"/.test(entry.text))).toBe(true);
  });
});

describe('portraits', () => {
  it('or stand-ins exist for every mob, everyone who lives here and every face a player can choose', () => {
    const files = [
      ...Object.keys(world.mobs).map((id) => `mobs/${kindOf(id)}`),
      ...[...people, ...PORTRAITS].map(({ id }) => `people/${id}`),
    ];
    const drawn = (file: string) => existsSync(`public/images/${file}.jpg`);
    expect([...new Set(files.filter((file) => !drawn(file) && !drawn(STAND_INS[file.split('/')[1]!] ?? 'none')))].join(' ')).toBe('');
  });

  it('have a likeness for every room until it has its own', () => {
    const missing = Object.keys(world.locations).filter((id) => !existsSync(`public/images/rooms/${roomLike(id)}.jpg`));
    expect(missing).toEqual([]);
  });

  it('are kept with a character, and an older character always gets the same one', () => {
    const chosen = createGame({ character: { name: 'Ann', portrait: 'low-hood' } });
    const back = fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(chosen.state))))!;
    expect(portraitOf(back.state.character).id).toBe('low-hood');
    expect(portraitOf({ name: 'Ann' })).toBe(portraitOf({ name: 'ann', portrait: 'no-such-face' }));
  });

  it('shrink as a room fills', () => {
    expect([1, 3, 4, 9, 30].map(crowdSize)).toEqual(['large', 'large', 'medium', 'small', 'tiny']);
  });
});

describe('the combat window', () => {
  it('knows whose blow each line is about', () => {
    const game = createGame({ startAt: 'training-pen', seed: 3 });
    playTurn(game, 'attack goose');
    for (let beat = 0; beat < 60 && game.state.combat; beat += 1) combatRound(game);
    const toneOf = (text: RegExp) => new Set(game.state.log.filter((entry) => text.test(entry.text)).map((entry) => entry.tone));
    expect(toneOf(/^You (?!swing|critically)[a-z ]+ the .* for [0-9]+/)).toEqual(new Set(['you']));
    expect(toneOf(/^(?:(?!critically|uses).)*(?:grazes|hits|batters|mauls) you for/)).toEqual(new Set(['foe']));
    expect(toneOf(/miss(?:es)?\.$/)).toEqual(new Set(['miss']));
    expect(toneOf(/last honk/)).toEqual(new Set(['kill']));
  });
});
