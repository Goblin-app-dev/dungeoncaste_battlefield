import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';
import { addItem } from '@/models/character';
import { NUMBER_CARDS, SUITS } from '@/models/cards';
import { wearTrouble } from '@/models/gear';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

describe('suit-locked gear and Outcaste-bound jokers', () => {
  it('has 12 suit-locked items at levels 2, 5, and 8 (3 per suit) with hard suit locks', () => {
    const suitGear = Object.values(world.items).filter((item) => item.suit);
    expect(suitGear).toHaveLength(12);
    for (const suit of SUITS) {
      const levels = suitGear.filter((item) => item.suit === suit).map((item) => item.level).sort((a, b) => a! - b!);
      expect(levels).toEqual([2, 5, 8]);
    }

    const game = createGame({ seed: 1 });
    game.state.character.level = 10;
    const clubsMaul = world.items['clubs-maul']!;
    expect(wearTrouble(game.state.character, clubsMaul)).toContain('locked to the clubs suit');

    const nineHearts = NUMBER_CARDS.find((card) => card.startsWith('9') && card.endsWith('hearts'))!;
    game.state.character.cards = [nineHearts];
    expect(wearTrouble(game.state.character, clubsMaul)).toContain('locked to the clubs suit');

    const tenClubs = NUMBER_CARDS.find((card) => card.startsWith('10') && card.endsWith('clubs'))!;
    game.state.character.cards = [tenClubs];
    expect(wearTrouble(game.state.character, clubsMaul)).toBeUndefined();
  });

  it('jokerbind consumes a Joker, binds the item instance, and enforces personal-vault/destroy-only transfers', () => {
    const game = createGame({ seed: 1, startAt: 'market' });
    game.state.character.level = 10;
    addItem(game.state.character, 'clubs-maul', 1);
    game.state.heldCards = ['Red Joker'];

    playTurn(game, 'jokerbind maul');
    expect(game.state.heldCards).toEqual([]);
    const bound = game.state.character.inventory.find((entry) => entry.itemId === 'clubs-maul')!;
    expect(bound.outcasteBound).toBe(true);
    expect(bound.boundOwner).toBe(game.state.character.name);

    // Outcaste-bound item bypasses suit lock for its bound owner.
    expect(wearTrouble(game.state.character, world.items['clubs-maul']!)).toBeUndefined();

    // Drop and sell are blocked.
    const dropResult = playTurn(game, 'drop maul');
    expect(dropResult.entries.map((e) => e.text).join(' ')).toContain('Outcaste-bound');
    expect(game.state.character.inventory.some((entry) => entry.itemId === 'clubs-maul')).toBe(true);

    // Personal vault deposit and withdraw preserve outcasteBound and boundOwner.
    playTurn(game, 'deposit maul');
    expect(game.state.character.inventory.some((entry) => entry.itemId === 'clubs-maul')).toBe(false);
    const vaulted = game.state.character.vault!.find((entry) => entry.itemId === 'clubs-maul')!;
    expect(vaulted.outcasteBound).toBe(true);
    expect(vaulted.boundOwner).toBe(game.state.character.name);

    playTurn(game, 'withdraw maul');
    const back = game.state.character.inventory.find((entry) => entry.itemId === 'clubs-maul')!;
    expect(back.outcasteBound).toBe(true);
    expect(back.boundOwner).toBe(game.state.character.name);

    // Destroy removes the bound item.
    playTurn(game, 'destroy maul');
    expect(game.state.character.inventory.some((entry) => entry.itemId === 'clubs-maul')).toBe(false);
  });

  it('blocks give, trade, guild deposit, and social drop/sell on Outcaste-bound items', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'market');
    const bob = enter(realm, 'Bob', 'market');
    ann.player.state.character.level = 10;
    addItem(ann.player.state.character, 'clubs-maul', 1);
    addItem(ann.player.state.character, 'joker', 1);
    ann.does('jokerbind maul');

    ann.does('give maul to bob');
    expect(ann.said()).toContain('Outcaste-bound');
    expect(bob.player.state.character.inventory.some((entry) => entry.itemId === 'clubs-maul')).toBe(false);

    ann.does('trade bob maul for 10 coins');
    expect(ann.said()).toContain('Outcaste-bound');

    ann.does('drop maul');
    expect(ann.said()).toContain('Outcaste-bound');

    ann.does('guild create Wardens');
    ann.does('guild deposit maul');
    expect(ann.said()).toContain('Outcaste-bound');
  });
});
