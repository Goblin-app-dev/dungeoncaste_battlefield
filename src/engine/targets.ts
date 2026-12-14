import type {
  Exit,
  GameObject,
  MobDefinition,
  GameState,
  ItemDefinition,
  LocationId,
  Target,
  World,
} from '../models/types';
import { itemLabels } from './itemNames';
import {
  getLocation,
  isContainer,
  itemsInside,
  readObjectState,
  visibleExits,
  visibleObjects,
} from '../models/world';
import { mobsHere } from './combat';
import { kindOf } from './foes';

export const ROOM_WORDS = ['room', 'here', 'area', 'around', 'surroundings', 'place'];

export function exitKey(locationId: LocationId, exit: Exit): string {
  return `${locationId}:${exit.label}`;
}

export function objectToTarget(object: GameObject): Target {
  return {
    id: object.id,
    name: object.name,
    shortName: object.shortName,
    keywords: object.keywords,
    kind: 'object',
    ref: { type: 'object', id: object.id },
  };
}

export function itemToTarget(item: ItemDefinition, label?: string): Target {
  return {
    ...(label ? { label } : {}),
    id: item.id,
    name: item.name,
    shortName: item.shortName,
    keywords: item.keywords,
    kind: 'item',
    ref: { type: 'item', id: item.id },
  };
}

export function mobToTarget(mob: MobDefinition): Target {
  return {
    id: mob.id,
    name: mob.name,
    shortName: mob.shortName,
    keywords: mob.keywords,
    kind: 'mob',
    ref: { type: 'mob', id: mob.id },
  };
}

/** Everything the player can name from where they are standing. */
export function collectTargets(world: World, state: GameState): Target[] {
  const location = getLocation(world, state.locationId);
  const targets: Target[] = [];

  for (const object of visibleObjects(world, state, state.locationId)) {
    targets.push(objectToTarget(object));
  }

  // Of two alike, a name means the one being fought, or else the first: nobody could say which.
  const alike = new Map<string, ReturnType<typeof mobsHere>[number]>();
  for (const mob of mobsHere(world, state)) {
    const kind = kindOf(mob.id);
    const held = alike.get(kind);
    const rather = mob.id === state.combatTarget || (mob.state.engaged && !held?.state.engaged);
    if (!held || (held.id !== state.combatTarget && rather)) alike.set(kind, mob);
  }
  for (const mob of alike.values()) targets.push(mobToTarget(mob.def));

  for (const exit of visibleExits(world, state, state.locationId)) {
    targets.push({
      id: exitKey(location.id, exit),
      name: exit.label,
      shortName: exit.label,
      keywords: exit.keywords,
      kind: 'exit',
      ref: { type: 'exit', id: exit.label, locationId: location.id },
    });
  }

  targets.push({
    id: location.id,
    name: location.name,
    shortName: location.name,
    keywords: [...location.keywords, ...ROOM_WORDS],
    kind: 'location',
    ref: { type: 'location', id: location.id },
  });

  for (const entry of state.ground[state.locationId] ?? []) {
    const item = world.items[entry.itemId];
    if (!item) continue;
    const target = itemToTarget(item);
    targets.push({ ...target, ref: { ...target.ref, locationId: state.locationId } });
  }

  for (const object of visibleObjects(world, state, state.locationId)) {
    if (!isContainer(object) || readObjectState(state, world, object.id, 'open') !== true) continue;
    for (const entry of itemsInside(state, object.id)) {
      const item = world.items[entry.itemId];
      if (!item) continue;
      const target = itemToTarget(item);
      targets.push({
        ...target,
        ref: { ...target.ref, locationId: state.locationId, container: object.id },
      });
    }
  }

  const labels = itemLabels(world, state.character);
  for (const entry of state.character.inventory) {
    const item = world.items[entry.itemId];
    if (item) targets.push(itemToTarget(item, labels.get(item.id)));
  }

  return targets;
}
