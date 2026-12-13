import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { playTurn, searchRound, type Game } from '@/engine/game';
import { towerGame } from './fixtures/tower';
import { parseCommand } from '@/engine/interpreter';
import { applyEffects } from '@/engine/rules';
import { nextSteps, stepsFor } from '@/engine/suggest';
import { fromSaveFile, toSaveFile } from '@/storage/save';

function ready(game: Game): string[] {
  return nextSteps(game.world, game.state)
    .filter((step) => step.ready)
    .map((step) => step.command);
}

function all(game: Game): string[] {
  return nextSteps(game.world, game.state).map((step) => step.command);
}

describe('next steps', () => {
  it('lead through a locked door in order', () => {
    const game = towerGame();
    playTurn(game, 'examine door');
    expect(all(game).slice(0, 3)).toEqual(['pick lock on door', 'open door', 'enter door']);
    expect(ready(game)).toContain('pick lock on door');
    expect(ready(game)).not.toContain('open door');

    game.state.objectStates['wooden-door']!.locked = false;
    expect(all(game).slice(0, 2)).toEqual(['open door', 'enter door']);
    playTurn(game, 'open door');
    expect(all(game)[0]).toBe('enter door');
    playTurn(game, 'enter door');
    expect(game.state.locationId).toBe('hall');
  });

  it('go from a find to the key to the door it fits', () => {
    const game = towerGame();
    playTurn(game, 'examine ivy');
    expect(ready(game)[0]).toBe('search ivy');
    playTurn(game, 'search ivy');
    expect(ready(game)[0]).toBe('take iron key');
    expect(ready(game)).not.toContain('search ivy');
    playTurn(game, 'take iron key');
    expect(ready(game).slice(0, 3)).toEqual(['unlock door', 'open door', 'enter door']);
  });

  it('keep secrets until they are found', () => {
    const game = towerGame();
    game.state.locationId = 'hall';
    expect(all(game).join()).not.toContain('trapdoor');
    playTurn(game, 'examine footprints');
    expect(all(game).join()).not.toContain('trapdoor');

    applyEffects([{ type: 'discover', target: 'trapdoor' }], world, game.state);
    expect(all(game)).toContain('open trapdoor');
  });

  it('keep an unseen trap to themselves', () => {
    const game = towerGame();
    game.state.locationId = 'cellar';
    game.state.lastTarget = { type: 'object', id: 'strongbox' };
    expect(all(game).join()).not.toContain('disarm');
    playTurn(game, 'examine strongbox');
    expect(all(game)[0]).toBe('disarm strongbox');
    expect(ready(game)).not.toContain('open strongbox');
  });

  it('open and then read a letter', () => {
    const game = towerGame();
    applyEffects([{ type: 'addItem', itemId: 'sealed-letter' }], world, game.state);
    playTurn(game, 'examine letter');
    expect(all(game).slice(0, 2)).toEqual(['open letter', 'read letter']);
    playTurn(game, 'open letter');
    expect(ready(game)[0]).toBe('read letter');
    expect(ready(game)).not.toContain('open letter');
  });

  it('are always commands the game understands, aimed at the right thing', () => {
    for (const location of Object.values(world.locations)) {
      for (const id of location.objects) {
        const game = towerGame();
        game.state.locationId = location.id;
        game.state.discovered.push(...location.objects);
        const object = world.objects[id]!;
        for (const { command } of stepsFor(world, game.state, object, true)) {
          const parsed = parseCommand(command, world, game.state);
          expect(parsed.kind, `${command} in ${location.id}`).toBe('action');
          if (parsed.kind !== 'action') continue;
          const target = parsed.request.target;
          if (target?.ref.type === 'object') {
            expect(target.ref.id, `${command} in ${location.id}`).toBe(id);
          }
        }
      }
    }
  });
});

describe('doors', () => {
  it('open on the way through when the key is in hand', () => {
    const game = towerGame();
    applyEffects([{ type: 'addItem', itemId: 'iron-key' }], world, game.state);
    const entered = playTurn(game, 'enter door');
    expect(entered.execution?.text).toBe('The key turns. You open the door and go through.');
    expect(game.state.locationId).toBe('hall');
    expect(game.state.objectStates['wooden-door']).toMatchObject({ locked: false, open: true });
  });

  it('let a shut trapdoor be climbed through in one go', () => {
    const game = towerGame();
    game.state.locationId = 'hall';
    applyEffects([{ type: 'discover', target: 'trapdoor' }], world, game.state);
    expect(ready(game)).toEqual(expect.arrayContaining(['open trapdoor', 'descend trapdoor']));
    for (let i = 0; i < 40 && game.state.locationId === 'hall'; i += 1) {
      game.state.character.hp.current = 20;
      playTurn(game, 'descend trapdoor');
    }
    expect(game.state.locationId).toBe('cellar');
    expect(game.state.objectStates.trapdoor?.open).toBe(true);
  });

  it('stay shut without it', () => {
    const game = towerGame();
    playTurn(game, 'open door');
    playTurn(game, 'enter door');
    expect(game.state.locationId).toBe('gatehouse');
  });
});

describe('a search on the clock', () => {
  it('survives a save, and is put down by doing something else', () => {
    const game = towerGame();
    playTurn(game, 'search room');
    const loaded: Game = {
      world,
      state: fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(game.state))))!.state,
    };
    playTurn(loaded, 'inventory');
    expect(searchRound(loaded)).not.toBeNull();

    playTurn(loaded, 'examine sign');
    expect(searchRound(loaded)).toBeNull();

    // Starting again picks up where it left off.
    playTurn(loaded, 'search room');
    expect(loaded.state.sweep).toEqual(['rubble']);
  });

  it('cannot be started in a fight, and stops when one begins', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    expect(playTurn(game, 'search room').execution?.ok).toBe(false);

    game.state.sweep = ['ivy'];
    searchRound(game);
    expect(game.state.sweep).toBeUndefined();
  });
});
