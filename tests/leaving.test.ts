import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { createGame, playTurn } from '@/engine/game';
import { parseCommand } from '@/engine/interpreter';
import { enter } from './fixtures/realm';
import { Realm } from '../server/realm';
import { loadRealm, saveRealm } from '../server/store';

const LEAVING = ['quit', 'logout', 'log out'];

describe('leaving alone', () => {
  it('goes at once by any of its words, from where the player stands', () => {
    for (const typed of LEAVING) {
      const game = createGame({ startAt: 'graveyard-north' });
      expect(playTurn(game, typed).meta, typed).toBe('quit');
      expect(game.state.locationId).toBe('graveyard-north');
    }
  });

  it('goes to the fountain first with camp', () => {
    for (const typed of ['camp', 'recall and quit', 'recall and log out']) {
      const game = createGame({ startAt: 'graveyard-north' });
      expect(playTurn(game, typed).meta, typed).toBe('quit');
      expect(game.state.locationId).toBe('temple-square');
    }
  });

  it('follows the Calibration Wing’s own rule for recall', () => {
    const game = createGame({ startAt: 'calib-cell' });
    playTurn(game, 'camp');
    // Its containment field blocks recall, so a new character camps where it is.
    expect(game.state.locationId).toBe('calib-cell');
  });

  it('is refused in a fight', () => {
    for (const typed of [...LEAVING, 'camp']) {
      const game = createGame({ startAt: 'graveyard-road', seed: 3 });
      playTurn(game, 'attack skeleton');
      const turn = playTurn(game, typed);
      expect(turn.meta, typed).toBeUndefined();
      expect(turn.entries.at(-1)!.text).toContain('flee first');
      expect(game.state.locationId).toBe('graveyard-road');
    }
  });

  it('is never guessed from part of a word', () => {
    const game = createGame();
    for (const typed of ['qui', 'cam', 'logo']) {
      expect(parseCommand(typed, game.world, game.state).kind, typed).not.toBe('meta');
    }
  });
});

describe('leaving a shared world', () => {
  it('takes the character out at once and writes everything down', () => {
    const folder = mkdtempSync(join(tmpdir(), 'leaving-'));
    const path = join(folder, 'realm.json');
    const realm = new Realm();
    realm.departed = () => saveRealm(path, realm.toFile());
    const ann = enter(realm, 'Ann', 'graveyard-north');
    const bob = enter(realm, 'Bob', 'graveyard-north');
    const { character } = ann.player.state;
    character.inventory.push(...[
      { itemId: 'coins', qty: 4321 },
      { itemId: 'iron-key', qty: 1 },
    ]);
    character.bank = 999;
    character.hp.current = 7;
    ann.does('log out');

    expect(realm.players.has('ann')).toBe(false);
    expect(ann.got.at(-1)).toEqual({ type: 'left' });
    expect(bob.said()).toContain('Ann is gone.');

    const again = new Realm(undefined, loadRealm(path));
    const back = enter(again, 'Ann');
    expect(back.player.state.locationId).toBe('graveyard-north');
    expect(back.player.state.character.inventory).toEqual(character.inventory);
    expect(back.player.state.character.equipment).toEqual(character.equipment);
    expect(back.player.state.character.bank).toBe(999);
    expect(back.player.state.character.hp.current).toBeLessThan(20);
    rmSync(folder, { recursive: true, force: true });
  });

  it('camps at the fountain', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'graveyard-north');
    ann.does('camp');
    expect(realm.players.size).toBe(0);
    expect(enter(realm, 'Ann').player.state.locationId).toBe('temple-square');
  });

  it('keeps someone in a fight where they are, and a closed page still lingers', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'graveyard-road');
    ann.does('attack skeleton');
    ann.does('quit');
    ann.does('camp');
    expect(realm.players.has('ann')).toBe(true);
    expect(ann.player.state.locationId).toBe('graveyard-road');
    realm.drop(ann.player, ann.send);
    expect(realm.players.has('ann')).toBe(true);
  });
});
