import { placesFor } from '../models/gear';
import { addItem, createCharacter, type CharacterOptions } from '../models/character';
import { equipItem } from '../models/progression';
import { getLocation, initialObjectStates } from '../models/world';
import type { GameState, LocationId, LogEntry, LogKind, LogTone, StateValue, World } from '../models/types';

export const STATE_VERSION = 1;

export interface CreateStateOptions {
  character?: CharacterOptions;
  seed?: number;
  /** Begin somewhere other than the world's own starting room. */
  startAt?: LocationId;
  /** Skip the entry log; the UI prints the opening scene itself. */
  silent?: boolean;
}

/** Every mob starts where its room puts it, at full health. */
export function initialMobStates(world: World): GameState['mobs'] {
  const mobs: GameState['mobs'] = {};
  for (const location of Object.values(world.locations)) {
    for (const mobId of location.mobs ?? []) {
      const def = world.mobs[mobId];
      mobs[mobId] = {
        hp: def?.hp ?? 1,
        alive: true,
        ...(def?.dormant ? { dormant: true } : {}),
      };
    }
  }
  return mobs;
}

/**
 * Saves written before a mob existed have no state for it; fill in the
 * starting state so new content works in an old save.
 */
export function hydrateMobStates(world: World, mobs: GameState['mobs']): GameState['mobs'] {
  const merged = { ...mobs };
  for (const location of Object.values(world.locations)) {
    for (const mobId of location.mobs ?? []) {
      if (merged[mobId]) continue;
      const def = world.mobs[mobId];
      merged[mobId] = {
        hp: def?.hp ?? 1,
        alive: true,
        ...(def?.dormant ? { dormant: true } : {}),
      };
    }
  }
  return merged;
}

export function createGameState(world: World, options: CreateStateOptions = {}): GameState {
  const start = options.startAt ?? world.startLocation;
  const location = getLocation(world, start);
  const state: GameState = {
    version: STATE_VERSION,
    seed: options.seed ?? 1337,
    draws: 0,
    turn: 0,
    character: createCharacter(options.character),
    locationId: start,
    objectStates: initialObjectStates(world),
    mobs: initialMobStates(world),
    ground: {},
    flags: {},
    visited: [start],
    discovered: [],
    achievements: [],
    tally: {},
    firsts: [],
    log: [],
    gameOver: false,
  };

  for (const itemId of world.startingItems ?? []) {
    addItem(state.character, itemId);
    const item = world.items[itemId];
    if (item?.slot && !state.character.equipment[placesFor(item)[0]!]) equipItem(world, state.character, item);
  }

  // The starting clothes add to health, and nobody starts the game hurt.
  state.character.hp.current = state.character.hp.max;

  if (!options.silent) {
    log(state, 'location', location.name);
    log(state, 'narrative', location.description);
  }
  return state;
}

const LOG_LIMIT = 400;

/** Saves carry the log, so it cannot grow without end. */
export function trimLog(state: GameState): void {
  if (state.log.length > LOG_LIMIT) state.log.splice(0, state.log.length - LOG_LIMIT);
}

/** Numbered from the log itself, so ids stay unique across a reload. */
function nextLogId(state: GameState): string {
  const last = state.log[state.log.length - 1];
  return `log-${Number(last?.id.slice(4) ?? 0) + 1}`;
}

export function log(state: GameState, kind: LogKind, text: string, tone?: LogTone): LogEntry {
  const entry: LogEntry = {
    id: nextLogId(state),
    kind,
    text,
    turn: state.turn,
    at: Date.now(),
    combat: state.combat === true,
    ...(tone ? { tone } : {}),
  };
  state.log.push(entry);
  return entry;
}

export function setFlag(state: GameState, flag: string, value: StateValue = true): void {
  state.flags[flag] = value;
}

export function discover(state: GameState, id: string): boolean {
  if (state.discovered.includes(id)) return false;
  state.discovered.push(id);
  return true;
}
