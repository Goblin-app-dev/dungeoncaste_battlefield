import { addItem } from '../models/character';
import { COINS, money } from '../models/gear';
import type { GameState, MobId, World } from '../models/types';
import { drawAt } from './chance';
import { genId } from './gearGen';

export const FROSTPEAK_AREA = 'Frostpeak Citadel';
export const FROSTPEAK_BOSS: MobId = 'giant-king-thrym';
export const FROSTPEAK_TIME_LIMIT = 90;
export const FROSTPEAK_REWARD_CR = 4000;
export const FROSTPEAK_REWARD_ITEM = 'frostpeak-oath-signet';

const FROSTPEAK_GATES = [
  'frostpeak-outer-portcullis',
  'frostpeak-inner-gate',
  'frostpeak-throne-door',
] as const;

export function frostpeakMobIds(world: World): MobId[] {
  return Object.values(world.locations)
    .filter((loc) => loc.area === FROSTPEAK_AREA)
    .flatMap((loc) => loc.mobs ?? []);
}

export interface FrostpeakTrialStatus {
  inFrostpeak: boolean;
  active: boolean;
  saved: boolean;
  turnsLeft: number;
  limit: number;
  attempts: number;
}

/** Current status of the Frostpeak Citadel timed hostage rescue, for the zone countdown UI. */
export function frostpeakStatus(world: World, state: GameState): FrostpeakTrialStatus {
  const inFrostpeak = world.locations[state.locationId]?.area === FROSTPEAK_AREA;
  const trial = state.frostpeakTrial;
  const saved = trial?.outcome === 'saved';
  const active = Boolean(trial && !saved);
  const turnsLeft = active ? Math.max(0, trial!.deadline - state.turn) : 0;
  return {
    inFrostpeak,
    active,
    saved,
    turnsLeft,
    limit: trial?.limit ?? FROSTPEAK_TIME_LIMIT,
    attempts: trial?.attempts ?? 0,
  };
}

function resetFrostpeakGarrison(world: World, state: GameState): void {
  for (const id of frostpeakMobIds(world)) {
    const def = world.mobs[id];
    const mob = state.mobs[id];
    if (!def || !mob) continue;
    mob.hp = def.hp;
    mob.alive = true;
    delete mob.engaged;
    delete mob.diedTurn;
    delete mob.tags;
    delete mob.telegraph;
  }
  for (const gateId of FROSTPEAK_GATES) {
    state.objectStates[gateId] = { locked: true, open: false };
  }
}

/**
 * Advances the Frostpeak Citadel timed prisoner-rescue trial on each turn:
 * - Entering Frostpeak Citadel starts a 90-turn countdown to fight through all 3 keyed checkpoints
 *   and slay Jarl-King Thrym before he executes Prisoner Astrid.
 * - Slaying Thrym in time saves Astrid and awards Astrid's Frostpeak Oath-Signet, 4,000 CR, and lv 50 gear.
 * - Letting the countdown hit zero fails the attempt and resets the fortress garrisons for another run.
 */
export function tickFrostpeakTrial(world: World, state: GameState): string[] {
  const inFrostpeak = world.locations[state.locationId]?.area === FROSTPEAK_AREA;
  if (!world.mobs[FROSTPEAK_BOSS]) return [];
  if (state.frostpeakTrial?.outcome === 'saved') return [];

  // Start the timed trial upon entering Frostpeak Citadel.
  if (!state.frostpeakTrial) {
    if (!inFrostpeak) return [];
    state.frostpeakTrial = {
      deadline: state.turn + FROSTPEAK_TIME_LIMIT,
      limit: FROSTPEAK_TIME_LIMIT,
      attempts: 1,
    };
    return [
      `A deep iron horn blasts from the summit! Jarl-King Thrym drags Prisoner Astrid to the execution block — fight through all three keyed giant checkpoints and slay Thrym within ${FROSTPEAK_TIME_LIMIT} turns!`,
    ];
  }

  // Victory: Jarl-King Thrym slain before the deadline!
  if (!state.mobs[FROSTPEAK_BOSS]?.alive) {
    state.frostpeakTrial.outcome = 'saved';
    const rewards: string[] = [];
    if (world.items[FROSTPEAK_REWARD_ITEM]) {
      addItem(state.character, FROSTPEAK_REWARD_ITEM);
      rewards.push(world.items[FROSTPEAK_REWARD_ITEM]!.name);
    }
    if (world.items[COINS]) {
      addItem(state.character, COINS, FROSTPEAK_REWARD_CR);
      rewards.push(money(FROSTPEAK_REWARD_CR));
    }
    const bonusGear = genId(50, 1 + Math.floor(drawAt(state.seed, 9_950_000 + state.turn) * 1e6));
    if (world.items[bonusGear]) {
      addItem(state.character, bonusGear);
      rewards.push(world.items[bonusGear]!.name);
    }
    const left = Math.max(0, state.frostpeakTrial.deadline - state.turn);
    return [
      `Prisoner Astrid breaks free of the frost-rimed block with ${left} ${left === 1 ? 'turn' : 'turns'} to spare! "You made it through all three gates!" You receive ${rewards.join(', ')}.`,
    ];
  }

  // Timeout: prisoner lost, fortress garrisons reset for another attempt!
  if (state.turn >= state.frostpeakTrial.deadline) {
    resetFrostpeakGarrison(world, state);
    state.frostpeakTrial.attempts += 1;
    state.frostpeakTrial.deadline = state.turn + state.frostpeakTrial.limit;
    if (inFrostpeak) {
      return [
        `The iron horn tolls once across the frozen summit — time is up! Jarl-King Thrym’s axe falls before you reach the block, and the citadel’s giant garrisons reset for another ${state.frostpeakTrial.limit}-turn attempt.`,
      ];
    }
    delete state.frostpeakTrial;
    return [];
  }

  return [];
}
