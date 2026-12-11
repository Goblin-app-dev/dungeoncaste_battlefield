import type { Exit, GameState, LocationId, World } from '../models/types';
import { isUnfound, visibleExits } from '../models/world';

/** The first step of the shortest way there, through exits the player can see. Nothing if they are there, or cannot get there. */
export function wayTo(world: World, state: GameState, goal: LocationId): string | undefined {
  const first = new Map<LocationId, string>([[state.locationId, '']]);
  // A map keeps the order things were put in, and takes more while it is gone through.
  for (const [here, label] of first) {
    if (here === goal) return label || undefined;
    for (const exit of visibleExits(world, state, here)) {
      if (!first.has(exit.to) && !isUnfound(world, state, exit)) first.set(exit.to, label || exit.label);
    }
  }
  return undefined;
}

/** The way out that these words mean, among those the player can see. */
export function findExit(world: World, state: GameState, words: string): Exit | undefined {
  const asked = SHORT[words] ?? words;
  const exits = visibleExits(world, state, state.locationId);
  return (
    exits.find((exit) => exit.label.toLowerCase() === asked) ??
    exits.find((exit) => exit.keywords.some((word) => word.toLowerCase() === asked))
  );
}

const SHORT: Record<string, string> = { n: 'north', s: 'south', e: 'east', w: 'west', u: 'up', d: 'down' };
