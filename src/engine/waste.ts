import { addItem } from '../models/character';
import { COINS, money } from '../models/gear';
import type { GameState, MobId, World } from '../models/types';
import { drawAt } from './chance';
import { genId } from './gearGen';

export const WASTE_AREA = 'The Waste';
export const WASTE_TIME_LIMIT = 120;
export const WASTE_REWARD_CR = 2500;
export const WASTE_REWARD_ITEM = 'waste-purge-medal';

/** Every mob instance placed in The Waste (all 12 corrupted chimeras). */
export function wasteMobIds(world: World): MobId[] {
  return Object.values(world.locations)
    .filter((loc) => loc.area === WASTE_AREA)
    .flatMap((loc) => loc.mobs ?? []);
}

export interface WastePurgeStatus {
  inWaste: boolean;
  active: boolean;
  cleared: boolean;
  remaining: number;
  total: number;
  turnsLeft: number;
  limit: number;
  attempts: number;
}

/** Current status of The Waste timed chimera hunt, for the zone countdown UI and logs. */
export function wasteStatus(world: World, state: GameState): WastePurgeStatus {
  const inWaste = world.locations[state.locationId]?.area === WASTE_AREA;
  const ids = wasteMobIds(world);
  const total = ids.length;
  const remaining = ids.filter((id) => state.mobs[id]?.alive).length;
  const purge = state.wastePurge;
  const cleared = Boolean(purge?.cleared);
  const active = Boolean(purge && !cleared);
  const turnsLeft = active ? Math.max(0, purge!.deadline - state.turn) : 0;
  return {
    inWaste,
    active,
    cleared,
    remaining,
    total,
    turnsLeft,
    limit: purge?.limit ?? WASTE_TIME_LIMIT,
    attempts: purge?.attempts ?? 0,
  };
}

function respawnWasteMobs(world: World, state: GameState, ids: MobId[]): void {
  for (const id of ids) {
    const def = world.mobs[id];
    const mob = state.mobs[id];
    if (!def || !mob) continue;
    mob.hp = def.hp;
    mob.alive = true;
    delete mob.engaged;
    delete mob.diedTurn;
    delete mob.at;
    delete mob.wandering;
    delete mob.tags;
    delete mob.telegraph;
  }
}

/**
 * Advances The Waste timed purge on each turn:
 * - Entering The Waste starts a 120-turn countdown to hunt down every corrupted chimera.
 * - Clearing all chimeras before the deadline awards the Purge Seal, CR, and high-tier gear.
 * - Letting the countdown hit zero re-corrupts the sector, respawning all chimeras and resetting the clock.
 */
export function tickWastePurge(world: World, state: GameState): string[] {
  const inWaste = world.locations[state.locationId]?.area === WASTE_AREA;
  const ids = wasteMobIds(world);
  if (ids.length === 0) return [];

  if (state.wastePurge?.cleared) return [];

  // Start the countdown when entering The Waste for the first time.
  if (!state.wastePurge) {
    if (!inWaste) return [];
    const remaining = ids.filter((id) => state.mobs[id]?.alive).length;
    if (remaining === 0) {
      respawnWasteMobs(world, state, ids);
    }
    state.wastePurge = {
      deadline: state.turn + WASTE_TIME_LIMIT,
      limit: WASTE_TIME_LIMIT,
      total: ids.length,
      attempts: 1,
    };
    return [
      `Static snaps across the bleached horizon. The Waste Purge has begun: hunt down all ${ids.length} corrupted chimeras within ${WASTE_TIME_LIMIT} turns before the sector re-corrupts!`,
    ];
  }

  const remaining = ids.filter((id) => state.mobs[id]?.alive).length;

  // Victory: every corrupted chimera in The Waste has been hunted down in time!
  if (remaining === 0) {
    state.wastePurge.cleared = true;
    const rewards: string[] = [];
    if (world.items[WASTE_REWARD_ITEM]) {
      addItem(state.character, WASTE_REWARD_ITEM);
      rewards.push(world.items[WASTE_REWARD_ITEM]!.name);
    }
    if (world.items[COINS]) {
      addItem(state.character, COINS, WASTE_REWARD_CR);
      rewards.push(money(WASTE_REWARD_CR));
    }
    const bonusGear = genId(32, 1 + Math.floor(drawAt(state.seed, 9_900_000 + state.turn) * 1e6));
    if (world.items[bonusGear]) {
      addItem(state.character, bonusGear);
      rewards.push(world.items[bonusGear]!.name);
    }
    const left = Math.max(0, state.wastePurge.deadline - state.turn);
    return [
      `The static drone dies across The Waste! All ${ids.length} corrupted chimeras have been purged with ${left} ${left === 1 ? 'turn' : 'turns'} to spare. You claim ${rewards.join(', ')}.`,
    ];
  }

  // Timeout: sector re-corrupts and all chimeras re-materialize!
  if (state.turn >= state.wastePurge.deadline) {
    respawnWasteMobs(world, state, ids);
    state.wastePurge.attempts += 1;
    state.wastePurge.deadline = state.turn + state.wastePurge.limit;
    if (inWaste) {
      return [
        `The sector clock hits zero! A wave of grey static sweeps The Waste — all ${ids.length} corrupted chimeras re-materialize and the ${state.wastePurge.limit}-turn countdown resets!`,
      ];
    }
    // If the player left The Waste and let it expire, clear active purge so re-entering starts fresh.
    delete state.wastePurge;
    return [];
  }

  return [];
}
