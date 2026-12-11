import { describe, expect, it } from 'vitest';
import { beat, playTurn, type Game } from '@/engine/game';
import { towerGame } from './fixtures/tower';
import { parseCommand } from '@/engine/interpreter';
import { nextSteps } from '@/engine/suggest';
import { previewCheck } from '@/engine/rules';
import { fromSaveFile, toSaveFile } from '@/storage/save';

function at(locationId: string): Game {
  const game = towerGame();
  game.state.locationId = locationId;
  return game;
}

/** In the hall with the chest unlocked but shut. */
function hall(): Game {
  const game = at('hall');
  game.state.objectStates.chest!.locked = false;
  return game;
}

const say = (game: Game, input: string) =>
  playTurn(game, input)
    .entries.slice(1)
    .map((entry) => entry.text)
    .join(' ');
const pack = (game: Game) => game.state.character.inventory.map((entry) => entry.itemId);

describe('containers', () => {
  it('show what is inside and leave it there', () => {
    const game = hall();
    expect(say(game, 'look in chest')).toContain('shut');
    expect(say(game, 'open chest')).toContain('Inside: Silver Locket and');
    expect(pack(game)).not.toContain('silver-locket');
    expect(say(game, 'look in chest')).toContain('Silver Locket');
    expect(say(game, 'examine chest')).toContain('Silver Locket');
  });

  it.each(['get all chest', 'get all from chest', 'take everything from the chest', 'g all che'])(
    'empties with "%s"',
    (command) => {
      const game = hall();
      playTurn(game, 'open chest');
      playTurn(game, command);
      expect(pack(game)).toEqual(expect.arrayContaining(['silver-locket', 'journal-page']));
      expect(say(game, 'l in chest')).toContain('empty');
      expect(say(game, 'get all chest')).toContain('empty');
      expect(pack(game).filter((id) => id === 'silver-locket')).toHaveLength(1);
    },
  );

  it('opens on the way when that is easy, and says why when it is not', () => {
    const easy = hall();
    expect(say(easy, 'get all chest')).toContain('You open the chest. You take');
    expect(pack(easy)).toContain('silver-locket');

    const locked = at('hall');
    expect(say(locked, 'get all chest')).toContain('locked');
    expect(pack(locked)).not.toContain('silver-locket');
  });

  it('still springs a trap', () => {
    const game = at('cellar');
    game.state.objectStates.strongbox!.locked = false;
    const hp = game.state.character.hp.current;
    expect(say(game, 'get all strongbox')).toContain('needle');
    expect(game.state.character.hp.current).toBeLessThan(hp);
    expect(pack(game)).not.toContain('silver-purse');
  });

  it.each(['get locket chest', 'get locket from chest', 'take locket'])(
    'gives up one thing with "%s"',
    (command) => {
      const game = hall();
      playTurn(game, 'open chest');
      playTurn(game, command);
      expect(pack(game)).toContain('silver-locket');
      expect(pack(game)).not.toContain('journal-page');
    },
  );

  it('hold what you put in them, across a save', () => {
    const game = hall();
    expect(say(game, 'put dagger in chest')).toContain('shut');
    playTurn(game, 'get all chest');
    playTurn(game, 'put locket in chest');
    expect(pack(game)).not.toContain('silver-locket');

    const saved = JSON.parse(JSON.stringify(toSaveFile(game.state)));
    const again = { world: game.world, state: fromSaveFile(game.world, saved)!.state };
    expect(say(again, 'look in chest')).toContain('Silver Locket');
    playTurn(again, 'close chest');
    expect(say(again, 'take locket')).not.toContain('You take');
  });

  it('count the things a search turned up', () => {
    const game = at('upper');
    expect(say(game, 'get all nest')).toContain('search the nest');
    playTurn(game, 'search nest');
    playTurn(game, 'get all nest');
    expect(pack(game)).toContain('raven-feather');
  });

  it('are offered in order', () => {
    const game = hall();
    playTurn(game, 'examine chest');
    const steps = nextSteps(game.world, game.state);
    const names = steps.map((step) => step.command);
    expect(names.indexOf('open chest')).toBeLessThan(names.indexOf('get all chest'));
    playTurn(game, 'open chest');
    expect(nextSteps(game.world, game.state)).toContainEqual({ command: 'get all chest', ready: true });
    playTurn(game, 'get all chest');
    expect(nextSteps(game.world, game.state).map((step) => step.command)).not.toContain('get all chest');
  });
});

describe('commands shared by most MUDs', () => {
  it('drop, remove and wear all', () => {
    const game = towerGame();
    playTurn(game, 'drop all');
    const { equipment } = game.state.character;
    expect(pack(game).sort()).toEqual(Object.values(equipment).filter(Boolean).sort());
    const worn = { ...equipment };
    playTurn(game, 'remove all');
    expect(Object.values(game.state.character.equipment).every((id) => id === null)).toBe(true);
    playTurn(game, 'wear all');
    expect(game.state.character.equipment).toEqual(worn);
    playTurn(game, 'get all');
    expect(game.state.ground[game.state.locationId]).toEqual([]);
  });

  it('rest a beat at a time, and not in a fight', () => {
    const game = towerGame();
    const { hp } = game.state.character;
    hp.current = 1;
    playTurn(game, 'rest');
    expect(hp.current).toBeLessThan(hp.max / 2);
    let beats = 0;
    for (; hp.current < hp.max; beats += 1) beat(game);
    expect(beats).toBeGreaterThan(10);
    expect(game.state.resting).toBeUndefined();

    const fight = at('graveyard-road');
    playTurn(fight, 'attack zombie');
    expect(say(fight, 'rest')).toContain('middle of a fight');
  });

  it('lock what a key opens', () => {
    const game = towerGame();
    expect(say(game, 'lock door')).toContain('already locked');
    game.state.objectStates['wooden-door']!.locked = false;
    expect(say(game, 'lock door')).toContain('needs a key');
    game.state.character.inventory.push({ itemId: 'iron-key', qty: 1 });
    playTurn(game, 'open door');
    expect(say(game, 'lock door')).toContain('is locked');
    expect(game.state.objectStates['wooden-door']).toMatchObject({ locked: true, open: false });
  });

  it('report without spending a turn', () => {
    const game = at('graveyard-north');
    expect(say(game, 'equipment')).toContain('weapon, ');
    expect(say(game, 'score')).toContain('level 1');
    expect(say(game, 'skills')).toContain('%');
    expect(say(game, 'exits')).toContain('Exits:');
    expect(say(game, 'scan')).toContain('a zombie');
    expect(game.state.turn).toBe(0);
  });

  it('repeat the last command with !', () => {
    const game = towerGame();
    playTurn(game, 'examine ivy');
    const again = playTurn(game, '!');
    expect(again.entries[0]?.text).toBe('examine ivy');
    playTurn(game, '!');
    expect(game.state.turn).toBe(3);
  });
});

describe('abbreviations', () => {
  const cases: [string, string, string | undefined][] = [
    ['l in che', 'search', 'chest'],
    ['l chest', 'examine', 'chest'],
    ['look at arm', 'examine', 'armor'],
    ['x che', 'examine', 'chest'],
    ['exa stair', 'examine', 'staircase'],
    ['o chest', 'open', 'chest'],
    ['op chest', 'open', 'chest'],
    ['cl chest', 'close', 'chest'],
    ['g all chest', 'take', undefined],
    ['l', 'look', undefined],
  ];
  it.each(cases)('reads "%s" as %s %s', (input, action, target) => {
    const { world, state } = at('hall');
    const parsed = parseCommand(input, world, state);
    expect(parsed).toMatchObject({ kind: 'action', request: { action: { id: action } } });
    if (parsed.kind === 'action') expect(parsed.request.target?.id).toBe(target);
  });

  it.each([
    ['eq', 'equipment'],
    ['equ', 'equipment'],
    ['sc', 'character'],
    ['sco', 'character'],
    ['inv', 'inventory'],
    ['i', 'inventory'],
    ['exi', 'exits'],
  ])('reads "%s" as %s', (input, command) => {
    const { world, state } = at('hall');
    expect(parseCommand(input, world, state)).toMatchObject({ kind: 'meta', command });
  });

  it('matches any word of a name, as in "l in brass"', () => {
    const game = at('hall');
    game.world = {
      ...game.world,
      objects: {
        ...game.world.objects,
        chest: { ...game.world.objects.chest!, name: 'Brass Bucket', shortName: 'bucket', keywords: ['bucket'] },
      },
    };
    expect(parseCommand('l in brass', game.world, game.state)).toMatchObject({
      request: { action: { id: 'search' }, target: { id: 'chest' } },
    });
  });

  it('says so when there is no such thing to look at', () => {
    expect(say(at('hall'), 'look unicorn')).toContain('do not see');
  });

  it('starts fights, and leaves talk alone', () => {
    const road = at('graveyard-road');
    expect(parseCommand('k zom', road.world, road.state)).toMatchObject({
      request: { action: { id: 'attack' }, target: { id: 'zombie' } },
    });
    expect(previewCheck(road.world, road.state, 'attack zombie')).toBeUndefined();
    expect(say(towerGame(), 'i want to look around')).toContain('You can see');
  });
});

describe('older saves', () => {
  it('pick up what they were written without', () => {
    const game = towerGame();
    const file = JSON.parse(JSON.stringify(toSaveFile(game.state)));
    delete file.state.draws;
    const loaded = fromSaveFile(game.world, file)!.state;
    expect(loaded.draws).toBe(0);
  });
});
