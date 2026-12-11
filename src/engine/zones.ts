import type { GameState, World } from '../models/types';
import { inCombat } from './combat';
import { playTurn } from './game';

export interface Zone {
  area: string;
  levels: [number, number];
}

/**
 * What those standing together count as: their average level, and one more for each companion up
 * to three. Monsters grow with the numbers against them, so numbers help only a little.
 */
export function strength(levels: number[]): number {
  const average = Math.floor(levels.reduce((sum, level) => sum + level, 0) / levels.length);
  return average + Math.min(levels.length - 1, 3);
}

/** The area of a room, if it is meant for more than these. */
export function tooHard(world: World, locationId: string, levels: number[]): Zone | undefined {
  const { area, levels: meant } = world.locations[locationId] ?? {};
  return area && meant && meant[0] > strength(levels) ? { area, levels: meant } : undefined;
}

/**
 * The area this command would walk into, if it is too hard for those walking. Found by trying
 * the command on a copy. Nothing is said in a fight, where running has to be quick.
 */
export function zoneAhead(
  world: World,
  state: GameState,
  input: string,
  /** The levels of the character and any of their group in the room. */
  levels = [state.character.level],
): Zone | undefined {
  if (inCombat(world, state)) return undefined;
  const trial = structuredClone({ ...state, log: [] });
  playTurn({ world, state: trial }, input);
  const from = world.locations[state.locationId]?.area;
  const target = !state.travel && trial.travel ? trial.travel.to : trial.locationId;
  return world.locations[target]?.area === from ? undefined : tooHard(world, target, levels);
}
