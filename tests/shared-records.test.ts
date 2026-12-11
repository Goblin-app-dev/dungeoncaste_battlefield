import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

describe('records on a server', () => {
  it('name one first of everyone, and are sent only when they change', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    const bob = enter(realm, 'Bob', 'temple-square');
    ann.does('west');
    bob.does('west');
    expect(realm.records.book.firsts['enter:gatehouse']!.by).toBe('Ann');
    expect(ann.player.state.firsts).toContain('enter:gatehouse');
    expect(bob.player.state.firsts).not.toContain('enter:gatehouse');
    realm.flush();
    expect(bob.got.at(-1)).toHaveProperty('records');
    bob.does('look');
    realm.flush();
    expect(bob.got.at(-1)).not.toHaveProperty('records');
  });

  it('give the largest kill to the one who struck the blow, and the kill to all who fought', () => {
    const realm = new Realm();
    const room = Object.values(world.locations).find((each) => each.mobs?.includes('ghoul'))!.id;
    const pair = ['Ann', 'Bob'].map((name) => enter(realm, name, room));
    for (const each of pair) {
      each.player.state.character.hp = { current: 5000, max: 5000 };
      each.does('attack ghoul');
    }
    for (let beat = 0; beat < 200 && realm.toFile().mobs.ghoul!.alive; beat += 1) realm.beat();
    const { largest, firsts } = realm.records.book;
    const killer = pair.find((each) => each.player.name === largest!.by)!;
    expect(largest!.mobId).toBe('ghoul');
    expect(firsts['kill:ghoul']!.by).toBe(largest!.by);
    for (const each of pair) {
      expect(each.player.state.tally['kill:ghoul']).toBe(1);
      expect(each.player.state.tally.largestKills ?? 0).toBe(each === killer ? 1 : 0);
    }
  });

  it('can be paused for testing, reset, and are kept', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    realm.orderRecords('pause');
    ann.does('west');
    expect(realm.records.book.firsts).toEqual({});
    realm.orderRecords('resume');
    ann.does('west');
    ann.does('south');
    const again = new Realm(undefined, JSON.parse(JSON.stringify(realm.toFile())));
    expect(again.records.book.firsts['enter:graveyard-north']!.by).toBe('Ann');
    again.orderRecords('reset');
    expect(again.records).toEqual({ paused: false, book: { firsts: {} } });
  });
});
