import { describe, expect, it } from 'vitest';
import { PLAYER_UNIT } from '@/engine/battlefield';
import { autoStrike } from '@/engine/combat';
import { createGame } from '@/engine/game';

/** A room with something in it to fight. */
const ROOM = 'calib-cistern';

/** A bow in hand, and a bug the given number of squares away. */
function fight(gap: number) {
  const game = createGame({ startAt: 'calib-cell' });
  const { state, world } = game;
  const BUG = world.locations[ROOM]!.mobs![0]!;
  state.character.equipment.ranged = 'goblin-bow';
  state.character.equipment.weapon = 'rusted-sword';
  state.mobs[BUG] = { hp: 100, alive: true, engaged: true };
  state.combat = true;
  state.combatTarget = BUG;
  state.locationId = ROOM;
  state.battlefield = {
    cols: 10,
    rows: 6,
    beat: 0,
    units: {
      [PLAYER_UNIT]: { id: PLAYER_UNIT, side: 'player', col: 1, row: 2, move: 0 },
      [BUG]: { id: BUG, side: 'monster', col: 1 + gap, row: 2, move: 0 },
    },
  };
  return autoStrike(world, state);
}

describe('the attack made when nothing is chosen', () => {
  it('hits in melee what stands beside a bow', () => {
    expect(fight(1).text).not.toContain('cannot reach');
  });

  it('shoots what stands further off', () => {
    expect(fight(5).text).not.toContain('cannot reach');
  });
});
