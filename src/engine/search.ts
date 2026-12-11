import {
  getLocation,
  isContainer,
  itemsInside,
  readObjectState,
  trapStateOf,
  visibleObjects,
} from '../models/world';
import { joinList } from './describe';
import type { Effect, GameObject, GameState, ObjectId, World } from '../models/types';

/** Key for something the player has already done to an object. */
export function triedKey(actionId: string, objectId: ObjectId): string {
  return `${actionId}:${objectId}`;
}

export function hasTried(state: GameState, actionId: string, objectId: ObjectId): boolean {
  return state.tried?.includes(triedKey(actionId, objectId)) ?? false;
}

export function markTried(state: GameState, actionId: string, objectId: ObjectId): void {
  if (hasTried(state, actionId, objectId)) return;
  state.tried = [...(state.tried ?? []), triedKey(actionId, objectId)];
}

export function isSearched(world: World, state: GameState, objectId: ObjectId): boolean {
  return (
    hasTried(state, 'search', objectId) ||
    readObjectState(state, world, objectId, 'searched') === true
  );
}

/** What LOOK IN tells you about a container. */
export function insideText(world: World, state: GameState, object: GameObject): string {
  if (readObjectState(state, world, object.id, 'open') !== true) {
    return `The ${object.shortName} is shut.`;
  }
  const names = itemsInside(state, object.id).map(
    (entry) => world.items[entry.itemId]?.name ?? entry.itemId,
  );
  return names.length > 0 ? `Inside: ${joinList(names)}.` : `The ${object.shortName} is empty.`;
}

/**
 * What one object gives up when searched. Shared by single-target searches and
 * by the room sweep so the two can never disagree.
 */
export function searchObject(
  world: World,
  state: GameState,
  object: GameObject,
): { text: string; effects: Effect[] } {
  if (isContainer(object)) {
    return {
      text: insideText(world, state, object),
      effects: [{ type: 'setObjectState', objectId: object.id, key: 'searched', value: true }],
    };
  }
  if (isSearched(world, state, object.id)) {
    return { text: `There is nothing more in the ${object.shortName}.`, effects: [] };
  }
  return {
    text:
      object.responses?.search ??
      `You search the ${object.shortName} and turn up nothing of interest.`,
    effects: [
      { type: 'setObjectState', objectId: object.id, key: 'searched', value: true },
      ...(object.reveals?.search ?? []).map((target) => ({ type: 'discover' as const, target })),
    ],
  };
}

/** Everything a sweep of this room still has to turn over, in room order. */
export function sweepQueue(world: World, state: GameState): ObjectId[] {
  const seen = visibleObjects(world, state, state.locationId)
    .filter((object) =>
      trapStateOf(world, state, object.id) === 'armed'
        ? !hasTried(state, 'sweep', object.id)
        : object.actions.includes('search') && !isSearched(world, state, object.id),
    )
    .map((object) => object.id);

  // Hidden things that no other object gives up are found by the sweep itself.
  const gated = new Set(
    Object.values(world.objects).flatMap((object) => Object.values(object.reveals ?? {}).flat()),
  );
  const loose = getLocation(world, state.locationId).objects.filter(
    (id) => world.objects[id]?.hidden && !state.discovered.includes(id) && !gated.has(id),
  );
  return [...seen, ...loose];
}

/** One tick's worth of a sweep: a single object. */
export function sweepObject(
  world: World,
  state: GameState,
  object: GameObject,
): { text?: string; effects: Effect[] } {
  if (object.hidden && !state.discovered.includes(object.id)) {
    return { effects: [{ type: 'discover', target: object.id }] };
  }
  if (trapStateOf(world, state, object.id) === 'armed') {
    return { text: `You leave the ${object.shortName} alone. Something in it is waiting.`, effects: [] };
  }
  const result = searchObject(world, state, object);
  return { text: `${object.name}: ${result.text}`, effects: result.effects };
}
