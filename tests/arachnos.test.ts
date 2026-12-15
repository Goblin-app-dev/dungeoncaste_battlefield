import { describe, expect, it } from 'vitest';
import { plainId } from '@/engine/gearGen';
import { world } from '@/data/world';
import { combatRound, playTurn } from '@/engine/game';
import { towerGame } from './fixtures/tower';
import { validateWorld } from '@/models/world';
import { inCombat, mobsHere } from '@/engine/combat';
import { hydrateMobStates } from '@/engine/state';
import { fromSaveFile, toSaveFile } from '@/storage/save';

describe('arachnos', () => {
  it('opens off the gravel road, east into the mist', () => {
    const game = towerGame();
    game.state.locationId = 'cemetery-e';

    const turned = playTurn(game, 'go east');
    expect(turned.moved).toBe(true);
    expect(game.state.locationId).toBe('arachnos-edge');
    expect(turned.entries.map((entry) => entry.text)).toContain('Web-Forest Edge');
    expect(validateWorld(world)).toEqual([]);
  });

  it('hides silk in the strands until the strands are searched', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-edge';

    playTurn(game, 'search web');
    expect(game.state.discovered).toContain('silk-bundle');

    const taken = playTurn(game, 'take bundle');
    expect(taken.execution?.ok).toBe(true);
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toContain('spider-silk');
  });

  it('starts a fight in the hollow, because a spider lives in it', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-threads';
    expect(inCombat(game.world, game.state)).toBe(true);
    const lines = combatRound(game)!.entries.map((entry) => entry.text).join(' ');
    expect(lines).toMatch(/spider/i);
  });

  it('puts the Queen down in the end, and she leaves her venom', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-lair';
    game.state.character.hp = { current: 500, max: 500 };

    playTurn(game, 'attack queen');
    for (let i = 0; i < 100 && game.state.mobs['queen-spider']!.alive; i += 1) combatRound(game);
    expect(game.state.mobs['queen-spider']?.alive).toBe(false);
    expect(game.state.log.map((entry) => entry.text).join(' ')).toContain(
      'every web in the forest goes slack',
    );
    expect((game.state.ground['arachnos-lair'] ?? []).map((entry) => plainId(entry.itemId))).toContain('queen-venom');
    playTurn(game, 'take venom');
    expect(game.state.character.inventory.map((entry) => plainId(entry.itemId))).toContain('queen-venom');
  });

  it('keeps the wrapped spider out of sight until a cocoon is cut open', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-threads';
    expect(mobsHere(game.world, game.state).map((mob) => mob.id)).not.toContain('hollow-spider');

    playTurn(game, 'cut open cocoons');
    expect(game.state.mobs['hollow-spider']?.dormant).toBe(false);
    expect(game.state.mobs['hollow-spider']?.engaged).toBe(true);
    expect(mobsHere(game.world, game.state).map((mob) => mob.id)).toContain('hollow-spider');
    expect(inCombat(game.world, game.state)).toBe(true);
  });

  it('answers a second cut with the state of the cocoon', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-threads';

    expect(playTurn(game, 'cut shapes').execution?.text).toContain('unfolds into legs');
    expect(playTurn(game, 'cut shapes').execution?.text).toContain('already open');
  });

  it('wants an edge before it lets anything out of the silk', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-threads';
    game.state.character.inventory = game.state.character.inventory.filter(
      (entry) => entry.itemId !== 'dagger',
    );

    expect(playTurn(game, 'cut shapes').execution?.text).toContain('need an edge');
    expect(game.state.mobs['hollow-spider']?.dormant).toBe(true);
  });

  it('lets a cocoon open in a game restored from a save', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-threads';
    const restored = fromSaveFile(game.world, toSaveFile(game.state));
    const reloaded = { world: game.world, state: restored!.state };

    playTurn(reloaded, 'cut open cocoons');
    expect(mobsHere(reloaded.world, reloaded.state).map((mob) => mob.id)).toContain('hollow-spider');
    expect(inCombat(reloaded.world, reloaded.state)).toBe(true);
  });

  it('gives an old save the mobs that content added since', () => {
    const game = towerGame();
    delete game.state.mobs['hollow-spider'];
    const repaired = hydrateMobStates(game.world, game.state.mobs);
    expect(repaired['hollow-spider']).toEqual({
      hp: world.mobs['hollow-spider']!.hp,
      alive: true,
      dormant: true,
    });
  });

  it('answers the pool with prose rather than a stock line', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-pool';

    expect(playTurn(game, 'listen to the pool').execution?.text).toContain('more than one place');
    expect(playTurn(game, 'pull web').execution?.text).toContain('tearing sail');
  });
});
