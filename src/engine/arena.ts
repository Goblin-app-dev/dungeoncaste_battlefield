import { addItem } from '../models/character';
import { COINS, money } from '../models/gear';
import { LEVEL_MOST, healthAt } from '../models/stats';
import type { GameState, MobId, World } from '../models/types';
import { beginBattlefield } from './battlefield';
import { drawAt } from './chance';
import { genId } from './gearGen';

export const ARENA_ROOM = 'midgaard-arena';

export const ARENA_WAVES: readonly { mobId: MobId; offset: number; hpScale: number }[] = [
  { mobId: 'arena-wave-1', offset: -2, hpScale: 0.72 },
  { mobId: 'arena-wave-2', offset: -1, hpScale: 0.85 },
  { mobId: 'arena-wave-3', offset: 0, hpScale: 1.0 },
  { mobId: 'arena-wave-4', offset: 1, hpScale: 1.18 },
  { mobId: 'arena-wave-5', offset: 2, hpScale: 1.38 },
];

export function waveLevelFor(baseLevel: number, waveIndex: number): number {
  const cfg = ARENA_WAVES[waveIndex] ?? ARENA_WAVES[0]!;
  return Math.max(1, Math.min(LEVEL_MOST, baseLevel + cfg.offset));
}

function calibrateWaveMob(world: World, state: GameState, baseLevel: number, waveIndex: number): MobId {
  const cfg = ARENA_WAVES[waveIndex]!;
  const def = world.mobs[cfg.mobId]!;
  const level = waveLevelFor(baseLevel, waveIndex);

  // Calibrate template stats smoothly to the player's level band for this wave
  def.level = level;
  const hp = Math.max(12, Math.round(healthAt(level, 0) * cfg.hpScale));
  def.hp = hp;
  const lowDmg = Math.max(2, Math.round((2 + level * 0.9) * (0.8 + waveIndex * 0.08)));
  const highDmg = Math.max(lowDmg + 2, Math.round(lowDmg * 1.45));
  def.damage = [lowDmg, highDmg];

  // Put only this wave's challenger alive in the arena room
  const room = world.locations[ARENA_ROOM]!;
  room.mobs = [cfg.mobId];
  state.mobs[cfg.mobId] = { hp, alive: true, engaged: true };
  return cfg.mobId;
}

/** Starts a fresh 5-wave level-matched gauntlet in the Midgaard Arena. */
export function startArena(world: World, state: GameState): string {
  if (state.locationId !== ARENA_ROOM) {
    return 'You must be inside the Midgaard Fighting Arena to ring the bell.';
  }
  if (state.arena?.active) {
    return `You are already fighting Wave ${state.arena.wave} of ${state.arena.totalWaves} — finish the wave first!`;
  }
  const baseLevel = state.character.level;
  const wins = state.arena?.wins ?? 0;
  state.arena = {
    wave: 1,
    totalWaves: ARENA_WAVES.length,
    baseLevel,
    active: true,
    wins,
  };
  const mobId = calibrateWaveMob(world, state, baseLevel, 0);
  const def = world.mobs[mobId]!;
  state.combat = true;
  state.combatTarget = mobId;
  beginBattlefield(world, state, mobId);
  return `The brass bell booms across the amphitheatre! Five waves, no rest — Wave 1/5 (Lv ${def.level}): ${def.name} charges onto the sand!`;
}

/**
 * Called on world ticks:
 * - If the player fled the arena, cancels the gauntlet and clears the pit.
 * - If the current wave challenger was defeated, immediately spawns the next harder wave
 *   with no rest (or awards champion loot after Wave 5!).
 */
export function tickArena(world: World, state: GameState): string[] {
  const arena = state.arena;
  if (!arena?.active) return [];

  const room = world.locations[ARENA_ROOM];
  if (!room) return [];

  // Fled the arena or died: abort cleanly.
  if (state.locationId !== ARENA_ROOM || state.character.hp.current <= 0) {
    arena.active = false;
    room.mobs = [];
    return state.locationId !== ARENA_ROOM
      ? ['You step out of the arena sands, forfeiting the five-wave gauntlet.']
      : [];
  }

  const curCfg = ARENA_WAVES[arena.wave - 1];
  if (!curCfg) return [];
  const curMob = state.mobs[curCfg.mobId];
  if (curMob?.alive) return [];

  const msgs: string[] = [];
  const clearedLevel = waveLevelFor(arena.baseLevel, arena.wave - 1);

  // Mid-gauntlet wave cleared: drop wave purse + immediately launch next wave with NO rest!
  if (arena.wave < arena.totalWaves) {
    const waveCr = Math.max(25, clearedLevel * 35);
    if (world.items[COINS]) addItem(state.character, COINS, waveCr);
    arena.wave += 1;
    const nextId = calibrateWaveMob(world, state, arena.baseLevel, arena.wave - 1);
    const nextDef = world.mobs[nextId]!;
    state.combat = true;
    state.combatTarget = nextId;
    // The grid takes the new challenger at once, not on the next beat.
    beginBattlefield(world, state, nextId);
    msgs.push(
      `Wave ${arena.wave - 1} cleared (+${money(waveCr)})! No rest — Wave ${arena.wave}/${arena.totalWaves} (Lv ${nextDef.level}): ${nextDef.name} bursts into the pit!`,
    );
    return msgs;
  }

  // All 5 waves conquered! Award scaling champion loot drops!
  arena.active = false;
  arena.wins += 1;
  room.mobs = [];
  const champCr = Math.max(150, arena.baseLevel * 120);
  const lootNames: string[] = [];
  if (world.items[COINS]) {
    addItem(state.character, COINS, champCr);
    lootNames.push(money(champCr));
  }
  const lvlA = Math.min(LEVEL_MOST, arena.baseLevel + 1);
  const lvlB = Math.min(LEVEL_MOST, arena.baseLevel + 2);
  const dropA = genId(lvlA, 1 + Math.floor(drawAt(state.seed, 9_800_000 + state.turn + arena.wins * 31) * 1e6));
  const dropB = genId(lvlB, 1 + Math.floor(drawAt(state.seed, 9_850_000 + state.turn + arena.wins * 53) * 1e6));
  for (const id of [dropA, dropB]) {
    if (world.items[id]) {
      addItem(state.character, id);
      lootNames.push(world.items[id]!.name);
    }
  }
  msgs.push(
    `VICTORY! You conquered all 5 waves of the Midgaard Arena with no rest! The crowd showers the sand with champion spoils: ${lootNames.join(', ')}.`,
  );
  return msgs;
}
