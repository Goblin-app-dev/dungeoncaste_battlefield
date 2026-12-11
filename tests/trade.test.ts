import { describe, expect, it } from 'vitest';
import { addItem, inventoryQty } from '@/models/character';
import { COINS } from '@/models/gear';
import { READ_IT, Realm } from '../server/realm';
import { enter } from './fixtures/realm';

function two() {
  const realm = new Realm();
  const ann = enter(realm, 'Ann', 'market');
  const bob = enter(realm, 'Bob', 'market');
  const has = (who: typeof ann, id: string) => inventoryQty(who.player.state.character, id);
  for (const who of [ann, bob]) {
    who.player.state.character.inventory = [];
    addItem(who.player.state.character, COINS, 100);
  }
  addItem(ann.player.state.character, 'loaf', 3);
  addItem(bob.player.state.character, 'danish', 2);
  const wait = () => {
    for (let beat = 0; beat < READ_IT; beat += 1) realm.beat();
  };
  const all = () => ['loaf', 'danish', COINS].map((id) => has(ann, id) + has(bob, id));
  return { realm, ann, bob, has, wait, all };
}

describe('giving', () => {
  it('moves a thing or a sum, and nothing that is not there', () => {
    const { ann, bob, has, all } = two();
    ann.does('give 2 loaf to bob');
    ann.does('give bob 30 coins');
    expect([has(bob, 'loaf'), has(ann, 'loaf'), has(bob, COINS), has(ann, COINS)]).toEqual([2, 1, 130, 70]);
    expect(bob.last()).toBe('Ann gives you: 30 CR.');
    for (const bad of ['give 71 coins to bob', 'give 0 coins to bob', 'give -5 coins to bob', 'give 2 loaf to bob', 'give loaf to ann', 'give danish to bob', 'give 1 loaf and 1 loaf to bob', 'give to bob', 'give', 'give loaf to cat', 'give 99999999999999999999 coins to bob']) ann.does(bad);
    expect([has(bob, 'loaf'), has(ann, 'loaf'), has(bob, COINS), has(ann, COINS)]).toEqual([2, 1, 130, 70]);
    expect(all()).toEqual([3, 2, 200]);
  });

  it('supports bare numbers, CR, give <amount> <name>, and give all cr both ungrouped and grouped', () => {
    const { ann, bob, has } = two();
    ann.does('give 10 to bob');
    ann.does('give bob 15');
    ann.does('give 5 cr bob');
    expect([has(ann, COINS), has(bob, COINS)]).toEqual([70, 130]);

    // Group them and verify give still works smoothly.
    ann.does('group invite bob');
    bob.does('accept');
    ann.does('give 20 cr to bob');
    ann.does('give all cr to bob');
    expect([has(ann, COINS), has(bob, COINS)]).toEqual([0, 200]);
  });

  it('needs both in one room, and leaves what is worn', () => {
    const { ann, bob, has } = two();
    const { character } = ann.player.state;
    addItem(character, 'rusted-sword');
    character.equipment.weapon = 'rusted-sword';
    ann.does('give sword to bob');
    expect(has(bob, 'rusted-sword')).toBe(0);
    expect(character.equipment.weapon).toBe('rusted-sword');
    bob.player.state.locationId = 'temple';
    ann.does('give loaf to bob');
    expect(ann.last()).toBe('Bob is not here.');
    expect(has(ann, 'loaf')).toBe(3);
  });
});

describe('a trade', () => {
  it('happens at once, for both, when it is accepted', () => {
    const { ann, bob, has, wait, realm } = two();
    ann.does('trade bob 2 loaf for danish and 10 coins');
    realm.flush();
    expect(bob.got.at(-1)).toMatchObject({ company: { offer: 'Ann would trade. You get: 2 × Loaf of Bread. You give: Iced Danish and 10 CR.' } });
    expect(has(ann, 'loaf')).toBe(3);
    wait();
    bob.does('accept');
    expect([has(ann, 'loaf'), has(ann, 'danish'), has(ann, COINS)]).toEqual([1, 1, 110]);
    expect([has(bob, 'loaf'), has(bob, 'danish'), has(bob, COINS)]).toEqual([2, 1, 90]);
    bob.does('accept');
    expect(has(bob, 'loaf')).toBe(2);
  });

  it('cannot be switched as the other says yes', () => {
    const { ann, bob, has, wait } = two();
    ann.does('trade bob 3 loaf for 1 coins');
    wait();
    ann.does('trade bob 1 loaf for 100 coins');
    bob.does('accept');
    expect(bob.last()).toContain('That offer is new');
    expect(has(bob, COINS)).toBe(100);
    expect(bob.player.offers).toHaveLength(1);
  });

  it('cannot be uncovered by taking a better one away', () => {
    const { realm, ann, bob, has, wait } = two();
    const cat = enter(realm, 'Cat', 'market');
    addItem(cat.player.state.character, 'loaf', 5);
    ann.does('trade bob 1 loaf for 100 coins');
    cat.does('trade bob 5 loaf for 1 coins');
    wait();
    cat.does('trade cancel');
    bob.does('accept');
    expect(has(bob, COINS)).toBe(100);
  });

  it('falls through if either has spent, dropped or left meanwhile', () => {
    const { ann, bob, all, wait, has } = two();
    ann.does('trade bob 3 loaf for 100 coins');
    wait();
    ann.player.state.character.inventory.find((entry) => entry.itemId === 'loaf')!.qty = 2;
    bob.does('accept');
    expect([has(bob, COINS), has(bob, 'loaf')]).toEqual([100, 0]);
    ann.does('trade bob 2 loaf for 100 coins');
    wait();
    bob.player.state.locationId = 'temple';
    bob.does('accept');
    expect([has(bob, COINS), has(bob, 'loaf')]).toEqual([100, 0]);
    expect(all()).toEqual([2, 2, 200]);
  });

  it('promises the same thing to one person only', () => {
    const { realm, ann, bob } = two();
    const cat = enter(realm, 'Cat', 'market');
    addItem(cat.player.state.character, COINS, 5);
    ann.does('trade bob 3 loaf for 1 coins');
    ann.does('trade cat 3 loaf for 1 coins');
    expect(bob.player.offers).toHaveLength(0);
    expect(cat.player.offers).toHaveLength(1);
  });

  it('can be turned down, and leaves the scholar’s trade alone', () => {
    const { ann, bob, has } = two();
    ann.does('trade bob loaf for danish');
    bob.does('decline');
    expect(ann.last()).toBe('Bob will not trade.');
    ann.does('trade for 5 of hearts');
    expect(ann.last()).toContain('Nobody here trades cards');
    expect(has(ann, 'loaf')).toBe(3);
  });
});

describe('ignoring', () => {
  it('shuts out talk, gifts, invitations and trades, and is remembered', () => {
    const { realm, ann, bob, has } = two();
    bob.does('ignore ann');
    const before = bob.said();
    for (const tried of ['say hello', 'tell bob hello', 'gossip hello', 'emote waves', 'give loaf to bob', 'trade bob loaf for danish', 'group invite bob', 'look bob']) ann.does(tried);
    expect(bob.said()).toBe(before);
    expect(bob.player.offers).toHaveLength(0);
    expect(has(bob, 'loaf')).toBe(0);
    const again = new Realm(undefined, JSON.parse(JSON.stringify(realm.toFile())));
    expect(enter(again, 'Bob').player.ignored).toEqual(['ann']);
    bob.does('unignore ann');
    ann.does('say hello');
    expect(bob.last()).toBe('Ann says, “hello”');
    bob.does('ignore nobodyatall');
    expect(bob.last()).toContain('nobody called');
  });
});
