import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';
import { nextSteps } from '@/engine/suggest';
import { SKILLS, createCharacter } from '@/models/character';
import { gainXp } from '@/models/progression';
import { fromSaveFile, toSaveFile } from '@/storage/save';

const say = (game: ReturnType<typeof createGame>, input: string) =>
  playTurn(game, input)
    .entries.slice(1)
    .map((entry) => entry.text)
    .join(' ');

describe('the Temple Square', () => {
  it('is where a game begins, with the fountain', () => {
    const game = createGame();
    expect(game.state.locationId).toBe('temple-square');
    expect(say(game, 'look')).toContain('fountain');
    expect(say(game, 'x fountain')).toContain('electric blue streaks');
    expect(nextSteps(game.world, game.state)).toContainEqual({ command: 'drink from fountain', ready: true });
  });

  it.each(['drink fountain', 'drink from the fountain', 'dri water'])('quenches with "%s"', (input) => {
    expect(say(createGame(), input)).toContain('the level does not drop');
  });

  it('leads west from the west gate to the watchtower and back', () => {
    const game = createGame({ startAt: 'west-gate' });
    playTurn(game, 'w');
    expect(game.state.locationId).toBe('gatehouse');
    playTurn(game, 'e');
    expect(game.state.locationId).toBe('west-gate');
  });

  it.each([
    ['n', 'temple'],
    ['climb steps', 'temple'],
    ['enter temple', 'temple'],
    ['e', 'inn-hall'],
    ['enter inn', 'inn-hall'],
    ['s', 'market'],
    ['go to the market', 'market'],
  ])('opens onto the rest of the city with "%s"', (input, to) => {
    const game = createGame();
    playTurn(game, input);
    expect(game.state.locationId).toBe(to);
  });

  it.each([
    ['x steps', 'climb steps'],
    ['x inn', 'enter inn'],
    ['x market', 'enter market'],
  ])('offers the way in after "%s"', (input, command) => {
    const game = createGame();
    playTurn(game, input);
    expect(nextSteps(game.world, game.state)).toContainEqual({ command, ready: true });
    playTurn(game, command);
    expect(game.state.locationId).not.toBe('temple-square');
  });

  it('can be walked round and back', () => {
    const game = createGame();
    const seen = ['n', 'n', 's', 's', 'e', 'e', 'w', 'w', 's', 'n'].map((way) => {
      playTurn(game, way);
      return game.state.locationId;
    });
    expect(seen).toEqual([
      'temple', 'temple-altar', 'temple', 'temple-square',
      'inn-hall', 'inn-bar', 'inn-hall', 'temple-square',
      'market', 'temple-square',
    ]);
  });

  it.each([
    ['temple-altar', 'n', 'bricked up'],
    ['street-east-end', 's', 'nailed shut'],
  ])('says why %s goes no further with "%s"', (startAt, input, text) => {
    const game = createGame({ startAt });
    expect(say(game, input)).toContain(text);
    expect(game.state.locationId).toBe(startAt);
  });

  it.each(['u', 'climb staircase'])('takes you up to the inn reception with "%s", and back', (input) => {
    const game = createGame({ startAt: 'inn-hall' });
    say(game, input);
    expect(game.state.locationId).toBe('inn-reception');
    expect(say(game, 'd')).toContain('You go down.');
    expect(game.state.locationId).toBe('inn-hall');
  });

  it.each(['fountain', 'steps', 'inn', 'market'])('lets you look at the %s from the square', (noun) => {
    const game = createGame();
    expect(say(game, `x ${noun}`)).toContain(game.world.objects[
      { fountain: 'fountain', steps: 'temple-steps', inn: 'grunting-boar', market: 'market-square' }[noun]!
    ]!.description.slice(0, 20));
  });
});

describe('skill', () => {
  it('comes from no birth, level or old save', () => {
    const character = createCharacter();
    gainXp(world, character, 5000);
    expect(character.level).toBeGreaterThan(5);
    expect(SKILLS.every((skill) => character.skills[skill] === 0)).toBe(true);

    const game = createGame();
    const file = JSON.parse(JSON.stringify(toSaveFile(game.state)));
    file.state.character.skills.combat = 3;
    expect(fromSaveFile(game.world, file)!.state.character.skills.combat).toBe(0);
  });
});
