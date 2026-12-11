import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { BANK_HOLDS } from '@/engine/bank';
import { downPlayer } from '@/engine/combat';
import { createGame, playTurn } from '@/engine/game';
import { COINS } from '@/models/gear';
import type { InventoryEntry } from '@/models/types';
import { fromSaveFile, toSaveFile } from '@/storage/save';
import { enter, saveAndLoad } from './fixtures/realm';
import { Realm } from '../server/realm';
import { GUILD_HOLDS, guildBank } from '../server/social/guilds';

const carrying = (...entries: [string, number][]): InventoryEntry[] => entries.map(([itemId, qty]) => ({ itemId, qty }));

/** Everything of every sort, wherever it is, so that nothing can be made or lost unnoticed. */
function totals(...places: InventoryEntry[][]): Record<string, number> {
  const sum: Record<string, number> = {};
  for (const { itemId, qty } of places.flat()) sum[itemId] = (sum[itemId] ?? 0) + qty;
  return sum;
}

describe('a bank of your own', () => {
  const at = () => {
    const game = createGame({ startAt: 'market' });
    game.state.character.inventory.push(...carrying([COINS, 100], ['loaf', 5], ['rusty-blade', 1], ['iron-key', 1]));
    const type = (typed: string) => playTurn(game, typed).entries.at(-1)!.text;
    const all = () => {
      const { inventory, vault = [], bank = 0 } = game.state.character;
      return totals(inventory, vault, carrying([COINS, bank]));
    };
    return { game, type, all };
  };

  it('holds money and things, by number', () => {
    const { game, type, all } = at();
    const before = all();
    type('deposit 30');
    type('deposit 3 loaf');
    type('deposit blade');
    expect(game.state.character.vault).toEqual(carrying(['loaf', 3], ['rusty-blade', 1]));
    expect(type('balance')).toMatch(/30 CR.*Loaf.*x3/i);
    type('withdraw 2 loaf');
    type('withdraw coins');
    expect(game.state.character.bank).toBe(0);
    expect(all()).toEqual(before);
  });

  it('refuses keys, what is in use, what is not there and odd amounts', () => {
    const { game, type, all } = at();
    const before = all();
    for (const typed of ['deposit key', 'deposit dagger', 'deposit 6 loaf', 'deposit 0 loaf', 'deposit -1 loaf', 'deposit moon', 'withdraw loaf', 'deposit 101', 'deposit -5', 'deposit 1.5']) {
      type(typed);
      expect(all(), typed).toEqual(before);
      expect(game.state.character.vault ?? [], typed).toEqual([]);
    }
  });

  it('holds thirty different things and no more', () => {
    const { game, type } = at();
    const many = Object.keys(world.items).filter((id) => world.items[id]!.slot && id !== 'rusty-blade' && id !== 'dagger');
    game.state.character.vault = many.slice(0, BANK_HOLDS).map((itemId) => ({ itemId, qty: 1 }));
    expect(type('deposit blade')).toContain('different things');
    expect(game.state.character.inventory.some((entry) => entry.itemId === 'rusty-blade')).toBe(true);
  });

  it('keeps it all through a death and a save, and loads old saves with nothing', () => {
    const { game, type } = at();
    type('deposit 40');
    type('deposit loaf');
    game.state.locationId = 'graveyard-road';
    downPlayer(world, game.state, 'x');
    const loaded = fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(game.state))))!.state.character;
    expect(loaded.bank).toBe(40);
    expect(loaded.vault).toEqual(carrying(['loaf', 1]));
    const old = createGame({ startAt: 'market' });
    old.state.character.bank = 7;
    delete old.state.character.vault;
    expect(playTurn(old, 'balance').entries.at(-1)!.text).toMatch(/7 CR, and no things/);
  });

  it('is not open in a fight, or without the teller', () => {
    const { game, type } = at();
    game.state.combat = true;
    expect(type('deposit 5')).toContain('fight');
    game.state.combat = false;
    game.state.locationId = 'temple';
    expect(type('deposit 5')).toContain('no teller');
  });
});

describe('a guild’s bank', () => {
  function guild() {
    const realm = new Realm();
    const [ann, bob, cat] = ['Ann', 'Bob', 'Cat'].map((name) => enter(realm, name, 'market')) as [ReturnType<typeof enter>, ReturnType<typeof enter>, ReturnType<typeof enter>];
    for (const each of [ann, bob, cat]) each.player.state.character.inventory.push(...carrying([COINS, 200], ['loaf', 10]));
    ann.does('guild create Lanterns');
    for (const each of [bob, cat]) {
      ann.does(`guild invite ${each.player.name}`);
      each.does('accept guild');
    }
    const vault = () => guildBank(realm.guilds[0]!);
    const all = () =>
      totals(...[ann, bob, cat].map((each) => each.player.state.character.inventory), vault().items, carrying([COINS, vault().coins]));
    return { realm, ann, bob, cat, vault, all };
  }

  it('lets everyone put in and look, members take things, and officers money', () => {
    const { ann, bob, cat, vault, all } = guild();
    const before = all();
    bob.does('guild deposit 50');
    bob.does('guild deposit 4 loaf');
    cat.does('guild balance');
    expect(cat.last()).toMatch(/50 CR/);
    cat.does('guild withdraw loaf');
    expect(vault().items).toEqual(carrying(['loaf', 3]));
    cat.does('guild withdraw 10');
    expect(cat.last()).toContain('officers and the leader');
    expect(vault().coins).toBe(50);
    ann.does('guild promote cat');
    cat.does('guild withdraw 10');
    expect(vault().coins).toBe(40);
    expect(all()).toEqual(before);
  });

  it('lets the leader, and only the leader, change who may take', () => {
    const { ann, bob, vault } = guild();
    bob.does('guild access money member');
    expect(bob.last()).toContain('Only the leader');
    ann.does('guild access items officer');
    bob.does('guild deposit loaf');
    bob.does('guild withdraw loaf');
    expect(vault().items).toEqual(carrying(['loaf', 1]));
    ann.does('guild access items nonsense');
    expect(vault().access).toEqual({ money: 'officer', items: 'officer' });
  });

  it('gives the last one to whoever asks first, and writes down every movement', () => {
    const { ann, bob, cat, vault, realm } = guild();
    ann.does('guild deposit loaf');
    bob.does('guild withdraw loaf');
    cat.does('guild withdraw loaf');
    expect(cat.last()).toContain('There is no "loaf"');
    cat.does('guild log');
    expect(cat.last()).toMatch(/Ann put in .*Bob took out /);
    for (let index = 0; index < 120; index += 1) ann.does('guild deposit 1');
    expect(vault().log).toHaveLength(100);
    const again = new Realm(undefined, saveAndLoad(realm));
    expect(again.guilds[0]!.bank).toEqual(vault());
  });

  it('closes to someone the moment they are put out', () => {
    const { ann, bob, vault } = guild();
    ann.does('guild deposit loaf');
    ann.does('guild kick bob');
    bob.does('guild withdraw loaf');
    expect(vault().items).toEqual(carrying(['loaf', 1]));
  });

  it('cannot be ended, left empty-handed or orphaned while it holds anything', () => {
    const { realm, ann, bob, cat, vault } = guild();
    ann.does('guild deposit 5');
    ann.does('guild disband Lanterns');
    expect(ann.last()).toContain('Empty it first');
    ann.does('guild kick bob');
    ann.does('guild kick cat');
    ann.does('guild leave');
    expect(ann.last()).toContain('Empty it first');
    realm.drop(ann.player, ann.send);
    expect(realm.erase('ann')).toContain('Empty it first');
    expect(realm.guilds).toHaveLength(1);
    expect(vault().coins).toBe(5);
    expect([bob, cat]).toHaveLength(2);
  });

  it('holds sixty different things', () => {
    const { ann, vault } = guild();
    const many = Object.keys(world.items).filter((id) => world.items[id]!.slot && id !== 'dagger');
    vault().items = many.slice(0, GUILD_HOLDS).map((itemId) => ({ itemId, qty: 1 }));
    ann.does('guild deposit loaf');
    expect(ann.last()).toContain('different things');
  });

  it('neither makes nor loses anything through many movements at random', () => {
    const { ann, bob, cat, all, vault } = guild();
    ann.does('guild promote bob');
    const before = all();
    let seed = 11;
    const pick = <T>(list: T[]) => list[(seed = (seed * 48271) % 2147483647) % list.length]!;
    for (let index = 0; index < 400; index += 1) {
      pick([ann, bob, cat]).does(`guild ${pick(['deposit', 'withdraw'])} ${pick(['1', '7', '500', 'all', 'loaf', '3 loaf', '0 loaf', '-2', 'key'])}`);
      expect(vault().coins).toBeGreaterThanOrEqual(0);
    }
    expect(all()).toEqual(before);
  });
});
