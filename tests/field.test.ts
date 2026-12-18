import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { PLAYER_UNIT, closeBoard, enemiesOnField } from '@/engine/battlefield';
import { createGame, playTurn } from '@/engine/game';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

const BUG = 'calib-bug';

/** Two in a group, in a room with something to fight. */
function pair() {
  const room = Object.values(world.locations).find((each) => each.mobs?.length === 1 && world.mobs[each.mobs[0]!]?.rank === 'training')!;
  const realm = new Realm();
  const ann = enter(realm, 'Ann', room.id);
  const bob = enter(realm, 'Bob', room.id);
  ann.does('group invite bob');
  bob.does('accept');
  return { realm, ann, bob, room, mob: room.mobs![0]! };
}

describe('one field to a room', () => {
  it('stands everyone fighting on each board, with the monsters in the same place', () => {
    const { ann, bob, mob } = pair();
    ann.does(`attack ${world.mobs[mob]!.shortName}`);
    bob.does(`attack ${world.mobs[mob]!.shortName}`);
    const a = ann.player.state.battlefield!.units;
    const b = bob.player.state.battlefield!.units;
    expect(a.Bob).toMatchObject({ side: 'player', col: b[PLAYER_UNIT]!.col, row: b[PLAYER_UNIT]!.row });
    expect(b.Ann).toMatchObject({ side: 'player', col: a[PLAYER_UNIT]!.col, row: a[PLAYER_UNIT]!.row });
    expect([a[PLAYER_UNIT]!.col, a[PLAYER_UNIT]!.row]).not.toEqual([b[PLAYER_UNIT]!.col, b[PLAYER_UNIT]!.row]);
    if (a[mob] && b[mob]) expect([b[mob]!.col, b[mob]!.row]).toEqual([a[mob]!.col, a[mob]!.row]);
  });

  it('will not move another player', () => {
    const { realm, ann, bob, mob } = pair();
    ann.does(`attack ${world.mobs[mob]!.shortName}`);
    bob.does(`attack ${world.mobs[mob]!.shortName}`);
    const before = { ...bob.player.state.battlefield!.units[PLAYER_UNIT]! };
    realm.moveUnit(ann.player, 'Bob', 5, 5);
    expect(bob.player.state.battlefield!.units[PLAYER_UNIT]).toMatchObject({ col: before.col, row: before.row });
  });
});

describe('shutting the grid', () => {
  const fought = () => {
    const game = createGame({ startAt: 'calib-cell' });
    game.state.battlefield = { cols: 10, rows: 6, units: {}, beat: 0 };
    game.state.ground['calib-cell'] = [{ itemId: 'rusted-pipe', qty: 1 }];
    return game;
  };

  it('keeps the grid open for a living bystander as well as an enemy in combat', () => {
    const game = fought();
    game.state.mobs[BUG] = { hp: 1, alive: true };
    game.state.battlefield!.units[BUG] = { id: BUG, side: 'monster', col: 9, row: 2, move: 0 };
    expect(enemiesOnField(game.state)).toBe(false);
    expect(closeBoard(game.world, game.state).closed).toBe(false);
    game.state.mobs[BUG]!.engaged = true;
    expect(enemiesOnField(game.state)).toBe(true);
    expect(closeBoard(game.world, game.state).closed).toBe(false);
  });

  it('gathers what is left for the last to go, and for nobody before', () => {
    const early = fought();
    early.state.boardShared = true;
    expect(closeBoard(early.world, early.state)).toEqual({ closed: true, taken: [] });
    expect(early.state.ground['calib-cell']).toHaveLength(1);

    const last = fought();
    expect(closeBoard(last.world, last.state).taken).toHaveLength(1);
    expect(last.state.ground['calib-cell']).toBeUndefined();
  });

  it('gathers it on the way out of the room', () => {
    const game = fought();
    playTurn(game, 'north');
    expect(game.state.battlefield).toBeUndefined();
    expect(game.state.character.inventory.some((entry) => entry.itemId === 'rusted-pipe')).toBe(true);
  });
});
