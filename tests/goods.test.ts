import { maxSpirit } from '@/models/rework';
import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { DRAUGHT_REST, downPlayer, draughtPercent, drinksLeft, inCombat, nextDraught } from '@/engine/combat';
import { combatRound, createGame, playTurn } from '@/engine/game';
import { gearChanges } from '@/engine/gearStats';
import { playerRecovery } from '@/engine/recovery';
import { purse, shopStock } from '@/engine/shop';
import { addItem, inventoryQty, removeItem } from '@/models/character';
import { COINS, buyPrice, sellPrice } from '@/models/gear';

function rich(room: string, coins: number) {
  const game = createGame({ seed: 5, startAt: room });
  const { state } = game;
  const { character } = state;
  removeItem(character, COINS, purse(state));
  if (coins) addItem(character, COINS, coins);
  const type = (input: string) => playTurn(game, input).entries.map((entry) => entry.text).join(' ');
  return { game, state, character, type };
}

describe('miniatures', () => {
  it('are listed apart, with what they are worth together', () => {
    const { character, type } = rich('market', 5);
    const [one, two] = Object.values(world.items).filter((item) => item.miniature);
    addItem(character, one!.id, 3);
    addItem(character, two!.id);
    const total = one!.miniature!.xp * 3 + two!.miniature!.xp;
    const [things, minis] = type('inventory').split('Miniatures: ');
    expect(things).not.toContain('Miniature');
    expect(minis).toContain(`worth ${total} experience in all`);
  });
});

describe('the bank', () => {
  it('takes money in and gives it back, and never makes any', () => {
    const { state, character, type } = rich('market', 100);
    type('deposit 60');
    expect([purse(state), character.bank]).toEqual([40, 60]);
    for (const bad of ['deposit 41', 'deposit 0', 'deposit -5', 'deposit 1.5', 'deposit 999999999999', 'withdraw 61', 'withdraw 0', 'withdraw 1e3', 'deposit', 'withdraw', 'withdraw lots']) {
      type(bad);
      expect([bad, purse(state), character.bank]).toEqual([bad, 40, 60]);
    }
    type('withdraw all');
    expect([purse(state), character.bank]).toEqual([100, 0]);
    type('deposit all coins');
    expect([purse(state), character.bank]).toEqual([0, 100]);
  });

  it('is only where the teller is, and keeps its money through a death', () => {
    const { game, state, character, type } = rich('market', 100);
    type('deposit 70');
    downPlayer(game.world, state, 'You fall.');
    expect(character.bank).toBe(70);
    expect(purse(state)).toBe(0);
    expect(type('withdraw all')).toContain('no teller here');
    expect(character.bank).toBe(70);
  });
});

describe('food', () => {
  it('is bought by the dozen, and can never be sold at a profit', () => {
    const { state, character, type } = rich('bakery', 60);
    type('buy 12 loaf');
    expect([inventoryQty(character, 'loaf'), purse(state)]).toEqual([12, 0]);
    type('sell 13 loaf');
    expect(inventoryQty(character, 'loaf')).toBe(12);
    type('sell 2 loaf');
    expect([inventoryQty(character, 'loaf'), purse(state)]).toEqual([10, 4]);
    type('buy 0 loaf');
    type('buy 99999999999999999999 loaf');
    type('buy 3 loaf');
    expect([inventoryQty(character, 'loaf'), purse(state)]).toEqual([10, 4]);
    for (const item of Object.values(world.items)) if (item.price) expect(sellPrice(item)).toBeLessThan(buyPrice(item));
  });

  it('makes wounds close faster until it is used up, and only while hurt', () => {
    const { game, state, character, type } = rich('bakery', 60);
    type('buy loaf');
    type('buy danish');
    const before = playerRecovery(world, state);
    type('eat loaf');
    expect(playerRecovery(world, state)).toBeCloseTo(before * 2);
    expect(character.fed?.beats).toBe(40);
    type('wait');
    expect(character.fed?.beats).toBe(40);
    type('eat danish');
    expect(playerRecovery(world, state)).toBeCloseTo(before * 3);
    addItem(character, 'loaf');
    expect(type('eat loaf')).toContain('already');
    expect(inventoryQty(character, 'loaf')).toBe(1);
    character.hp.max = 100_000;
    for (let turn = 0; turn < 40; turn += 1) {
      character.hp.current = 1;
      playTurn(game, 'wait');
    }
    expect(character.fed).toBeUndefined();
    expect(playerRecovery(world, state)).toBeCloseTo(before);
  });
});

describe('draughts', () => {
  it('are sold by Pell in the two best tiers of each kind near the buyer', () => {
    const { state, character } = rich('general-store', 60);
    const stock = () => shopStock(world, state, world.objects.outfitter!).filter((item) => item.draught).map((item) => item.id);
    expect(stock()).toEqual(expect.arrayContaining(['thin-draught', 'clear-draught', 'twin-draught']));
    character.level = 12;
    expect(stock()).toContain('good-draught');
    expect(stock()).toContain('good-clear-draught');
    expect(stock()).toContain('good-twin-draught');
    expect(stock()).toHaveLength(6);
    expect(draughtPercent()).toBe(40);
  });

  it('hold more drinks the higher the tier, every drink as strong', () => {
    const per = ['thin', 'plain', 'good', 'strong', 'deep', 'last'].map((tier) => world.items[`${tier}-draught`]!.drinks ?? 1);
    expect(per).toEqual([1, 2, 3, 5, 7, 10]);
    expect(world.items['last-clear-draught']!.drinks).toBe(10);
    expect(world.items['strong-twin-draught']!.drinks).toBe(5);
  });

  it('are drunk a drink at a time, the opened bottle first, and the lowest tier before a higher one', () => {
    const { state, character, type } = rich('training-pen', 0);
    addItem(character, 'plain-draught', 2);
    addItem(character, 'thin-draught', 1);
    expect(drinksLeft(world, character, 'plain-draught')).toBe(4);
    expect(nextDraught(world, state, 'health')).toMatchObject({ drinks: 5, item: { id: 'thin-draught' } });
    character.hp.current = 1;
    type('drink thin draught');
    expect(character.hp.current).toBe(1 + Math.round(character.hp.max * 0.4));
    expect(inventoryQty(character, 'thin-draught')).toBe(0);
    character.hp.current = 1;
    expect(type('drink plain draught')).toContain('1 drink is left in the bottle');
    expect(inventoryQty(character, 'plain-draught')).toBe(2);
    expect(drinksLeft(world, character, 'plain-draught')).toBe(3);
    character.hp.current = 1;
    type('drink plain draught');
    expect(inventoryQty(character, 'plain-draught')).toBe(1);
    expect(drinksLeft(world, character, 'plain-draught')).toBe(2);
  });

  it('take the beat in a fight, and cannot be drunk one after another', () => {
    const { game, state, character, type } = rich('training-pen', 0);
    addItem(character, 'thin-draught', 5);
    expect(type('drink draught')).toContain('not hurt');
    expect(inventoryQty(character, 'thin-draught')).toBe(5);
    character.hp.max = 100_000;
    character.hp.current = 50_000;
    type('kill goose');
    for (const mob of Object.values(state.mobs)) mob.hp = 100_000;
    expect(inCombat(world, state)).toBe(true);
    type('drink draught');
    expect(inventoryQty(character, 'thin-draught')).toBe(5);
    combatRound(game);
    expect(inventoryQty(character, 'thin-draught')).toBe(4);
    expect(character.hp.current).toBeGreaterThan(85_000);
    let drunk = 0;
    for (let beat = 1; beat <= DRAUGHT_REST; beat += 1) {
      type('drink draught');
      combatRound(game);
      drunk = 4 - inventoryQty(character, 'thin-draught');
      if (beat < DRAUGHT_REST) expect(drunk).toBe(0);
    }
    character.hp.current = 50_000;
    type('drink draught');
    combatRound(game);
    expect(inventoryQty(character, 'thin-draught')).toBe(3);
    addItem(character, 'loaf');
    expect(type('eat loaf')).toContain('no time');
  });

  it('give back spirit', () => {
    const { game, character, state, type } = rich('training-pen', 0);
    addItem(character, 'clear-draught');
    type('kill goose');
    for (const mob of Object.values(state.mobs)) mob.hp = 100_000;
    combatRound(game);
    character.spirit = 10;
    type('drink clear draught');
    combatRound(game);
    // A quarter of the pool at this level, on top of the 10.
    expect(character.spirit).toBeGreaterThanOrEqual(10 + Math.round(maxSpirit(character) * 0.25));
    expect(inventoryQty(character, 'clear-draught')).toBe(0);
  });
});

it('shows what something on a shelf would do to your numbers, and leaves you as you were', () => {
  const { state, character } = rich('weapon-shop', 0);
  character.level = 12;
  const before = JSON.stringify(character);
  const best = shopStock(world, state, world.objects.weaponsmith!).filter((item) => item.level! <= 12).at(-1)!;
  expect(gearChanges(world, state, [best]).find((row) => row.label === 'Damage a hit')?.better).toBe(true);
  expect(JSON.stringify(character)).toBe(before);
});
