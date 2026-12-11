import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { downPlayer } from '@/engine/combat';
import { createGame, playTurn } from '@/engine/game';
import { move } from '@/engine/bank';
import { inventoryQty, removeItem } from '@/models/character';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

const bound = { itemId: 'training-sword', qty: 1, outcasteBound: true, boundOwner: 'Ash' };

describe('found in review', () => {
  it('keeps a bound copy when the ordinary one goes', () => {
    const { state } = createGame({ seed: 1 });
    state.character.inventory.push({ itemId: 'training-sword', qty: 1 }, { ...bound });
    expect(inventoryQty(state.character, 'training-sword')).toBe(2);
    removeItem(state.character, 'training-sword', 1);
    expect(state.character.inventory.filter((entry) => entry.itemId === 'training-sword')).toEqual([bound]);
  });

  it('never stores a bound copy as an ordinary one', () => {
    const { state } = createGame({ seed: 1 });
    state.character.inventory.push({ itemId: 'training-sword', qty: 1 }, { ...bound });
    const vault = { coins: 0, items: [] };
    expect(move(state, vault, 'deposit', { item: world.items['training-sword']!, qty: 2 }, 10)).toContain('on its own');
    expect(vault.items).toEqual([]);
  });

  it('binds only what can be worn, and keeps the Joker otherwise', () => {
    const game = createGame({ seed: 1 });
    game.state.character.inventory.push({ itemId: 'joker', qty: 1 }, { itemId: 'loaf', qty: 1 });
    playTurn(game, 'jokerbind loaf');
    expect(inventoryQty(game.state.character, 'joker')).toBe(1);
  });

  it('ends a journey when you turn to business', () => {
    const game = createGame({ seed: 1, startAt: 'temple-square' });
    game.state.travel = { to: 'street-west', beats: 5, place: 'the streets of Midgaard' };
    playTurn(game, 'balance');
    expect(game.state.travel).toBeUndefined();
  });

  it('leaves a bound thing with you when you die', () => {
    const { state } = createGame({ seed: 1, startAt: 'graveyard-road' });
    state.character.inventory.push({ itemId: 'training-sword', qty: 1 }, { ...bound });
    downPlayer(world, state, 'You fall.');
    expect(state.corpse).toBe('graveyard-road');
    expect(state.character.inventory.filter((entry) => entry.itemId === 'training-sword')).toEqual([bound]);
  });

  it('gives nothing in barter for what no shop would buy', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    ann.player.state.character.inventory.push({ itemId: 'traveler-cloak', qty: 3 });
    const loaves = inventoryQty(ann.player.state.character, 'loaf');
    const cloaks = inventoryQty(ann.player.state.character, 'traveler-cloak');
    ann.does('recruit Vex');
    ann.does('barter Vex cloak for loaf');
    expect(ann.said()).toContain('has no use for the cloak');
    expect(inventoryQty(ann.player.state.character, 'loaf')).toBe(loaves);
    expect(inventoryQty(ann.player.state.character, 'traveler-cloak')).toBe(cloaks);
  });

  it('shows the traveller where they have arrived, with whoever they hired', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    ann.player.state.visited.push('haon-edge');
    ann.does('recruit Vex');
    ann.does('travel haon-dor');
    for (let i = 0; i < 5; i += 1) {
      realm.flush();
      realm.beat();
    }
    realm.flush();
    const shown = ann.got.filter((message) => message.type === 'update').at(-1);
    expect(shown?.state.locationId).toBe('haon-edge');
    expect(realm.synthetics.activeInRoom('haon-edge', 1).map((each) => each.name)).toContain('Vex');
  });
});
