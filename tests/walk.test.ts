import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { PLAYER_UNIT } from '@/engine/battlefield';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

describe('a monster in a fight', () => {
  it('walks in on a player who has stepped away', () => {
    const room = Object.values(world.locations).find((each) => each.mobs?.length === 1 && world.mobs[each.mobs[0]!]?.rank === 'training')!;
    const mob = room.mobs![0]!;
    const realm = new Realm();
    const ann = enter(realm, 'Ann', room.id);
    ann.does(`attack ${world.mobs[mob]!.shortName}`);
    const gap = () => {
      const units = ann.player.state.battlefield!.units;
      return Math.max(Math.abs(units[mob]!.col - units[PLAYER_UNIT]!.col), Math.abs(units[mob]!.row - units[PLAYER_UNIT]!.row));
    };
    realm.toFile().mobs[mob]!.hp = 100_000;
    ann.player.state.character.hp.current = 100_000;
    const seen: unknown[] = [];
    for (let i = 0; i < 4; i += 1) {
      const units = ann.player.state.battlefield!.units;
      realm.moveUnit(ann.player, PLAYER_UNIT, units[PLAYER_UNIT]!.col + 2, units[PLAYER_UNIT]!.row);
      seen.push([units[PLAYER_UNIT]!.col, units[PLAYER_UNIT]!.row, units[mob]!.col, units[mob]!.row, units[mob]!.move]);
      realm.beat();
      const after = ann.player.state.battlefield!.units;
      seen.push([after[PLAYER_UNIT]!.col, after[PLAYER_UNIT]!.row, after[mob]!.col, after[mob]!.row, gap()]);
    }
    console.log(JSON.stringify(seen), ann.said().slice(-900));
    expect(gap()).toBeLessThanOrEqual(2);
  });
});
