import { exitGate } from './rules';
import { visibleExits } from '../models/world';
import type { GameState, LocationId, World } from '../models/types';

export interface PathStep {
  to: LocationId;
  label: string;
}

/**
 * Shortest step-by-step path through visited, passable, non-portal rooms.
 * Returns null if the target is unvisited, unreachable, or already the current room.
 */
export function findVisitedPath(
  world: World,
  state: GameState,
  targetId: LocationId,
): PathStep[] | null {
  if (targetId === state.locationId) return null;
  const visited = new Set(state.visited);
  if (!visited.has(targetId)) return null;

  const parent = new Map<LocationId, { from: LocationId; label: string }>();
  const seen = new Set<LocationId>([state.locationId]);
  const queue: LocationId[] = [state.locationId];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current === targetId) break;
    for (const exit of visibleExits(world, state, current)) {
      if (exit.portal || seen.has(exit.to) || !visited.has(exit.to)) continue;
      if (!exitGate(world, state, exit).ok) continue;
      seen.add(exit.to);
      parent.set(exit.to, { from: current, label: exit.label });
      queue.push(exit.to);
    }
  }

  if (!parent.has(targetId)) return null;
  const steps: PathStep[] = [];
  let cursor = targetId;
  while (cursor !== state.locationId) {
    const link = parent.get(cursor)!;
    steps.push({ to: cursor, label: link.label });
    cursor = link.from;
  }
  return steps.reverse();
}
