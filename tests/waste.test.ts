import { describe, expect, it } from 'vitest';
import { world } from '../src/data/world';
import { createGameState } from '../src/engine/state';
import { hasItem } from '../src/models/character';
import {
  WASTE_REWARD_ITEM,
  WASTE_TIME_LIMIT,
  tickWastePurge,
  wasteMobIds,
  wasteStatus,
} from '../src/engine/waste';

describe('The Waste (lv 27-32) — timed chimera purge', () => {
  it('has 10 rooms, 12 corrupted chimeras, and the Prime Chimera boss', () => {
    const rooms = Object.values(world.locations).filter((loc) => loc.area === 'The Waste');
    expect(rooms.length).toBe(10);

    const ids = wasteMobIds(world);
    expect(ids.length).toBe(13);
    expect(ids).toContain('waste-prime-chimera');
    expect(world.mobs['waste-prime-chimera']?.rank).toBe('boss');
    expect(world.mobs['waste-prime-chimera']?.level).toBe(32);

    for (const id of ids) {
      expect(world.mobs[id]?.hostility).toBe('hostile');
      expect(world.mobs[id]?.respawn).toBe(false);
    }
  });

  it('starts a countdown on entry, ticks down, and respawns all chimeras when time expires', () => {
    const state = createGameState(world, { seed: 99 });
    state.locationId = 'waste-threshold';

    const startMsgs = tickWastePurge(world, state);
    expect(startMsgs[0]).toContain('Waste Purge has begun');
    expect(wasteStatus(world, state)).toMatchObject({
      inWaste: true,
      active: true,
      cleared: false,
      remaining: 13,
      total: 13,
      turnsLeft: WASTE_TIME_LIMIT,
    });

    // Kill 3 chimeras and advance 40 turns
    const ids = wasteMobIds(world);
    for (const id of ids.slice(0, 3)) state.mobs[id]!.alive = false;
    state.turn += 40;
    expect(tickWastePurge(world, state)).toEqual([]);
    expect(wasteStatus(world, state).remaining).toBe(10);
    expect(wasteStatus(world, state).turnsLeft).toBe(WASTE_TIME_LIMIT - 40);

    // Let the countdown expire — all 13 chimeras re-materialize and clock resets!
    state.turn = state.wastePurge!.deadline;
    const expireMsgs = tickWastePurge(world, state);
    expect(expireMsgs[0]).toContain('sector clock hits zero');
    expect(wasteStatus(world, state).remaining).toBe(13);
    expect(wasteStatus(world, state).turnsLeft).toBe(WASTE_TIME_LIMIT);
    expect(wasteStatus(world, state).attempts).toBe(2);
  });

  it('completes the purge and grants rewards when all 12 chimeras are slain in time', () => {
    const state = createGameState(world, { seed: 77 });
    state.locationId = 'waste-threshold';
    tickWastePurge(world, state);

    // Slay all 12 chimeras with 35 turns left
    state.turn += WASTE_TIME_LIMIT - 35;
    for (const id of wasteMobIds(world)) {
      state.mobs[id]!.alive = false;
    }

    const winMsgs = tickWastePurge(world, state);
    expect(winMsgs[0]).toContain('All 13 corrupted chimeras have been purged');
    expect(winMsgs[0]).toContain('35 turns to spare');
    expect(wasteStatus(world, state).cleared).toBe(true);
    expect(hasItem(state.character, WASTE_REWARD_ITEM)).toBe(true);
    expect(state.character.inventory.some((e) => e.itemId.startsWith('gen'))).toBe(true);
  });
});
