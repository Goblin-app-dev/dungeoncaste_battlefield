import { generate, generateOwn } from '../engine/gearGen';
import type {
  AchievementDefinition,
  ActionDefinition,
  ActionId,
  Exit,
  MobDefinition,
  MobId,
  GameObject,
  GameState,
  GameLocation,
  InventoryEntry,
  ItemDefinition,
  ItemId,
  LocationId,
  ObjectId,
  ObjectState,
  StateValue,
  World,
} from './types';

export interface WorldInput {
  startLocation: LocationId;
  arrival?: LocationId;
  startingItems?: ItemId[];
  locations: GameLocation[];
  objects: GameObject[];
  items?: ItemDefinition[];
  mobs?: MobDefinition[];
  actions: ActionDefinition[];
  achievements?: AchievementDefinition[];
}

/** Indexes arrays into the lookup maps the engine uses. */
export function defineWorld(input: WorldInput): World {
  const locations: Record<LocationId, GameLocation> = {};
  for (const location of input.locations) locations[location.id] = location;

  const objects: Record<ObjectId, GameObject> = {};
  for (const object of input.objects) objects[object.id] = object;

  // Generated gear is made from its id the first time anything asks for it, here or on the server.
  const items: Record<ItemId, ItemDefinition> = new Proxy({} as Record<ItemId, ItemDefinition>, {
    get(held, key) {
      if (typeof key === 'string' && !(key in held) && /^(?:gen2?|own):/.test(key)) {
        const made = generate(key) ?? generateOwn(key, (id) => held[id]);
        if (made) held[key] = made;
      }
      return Reflect.get(held, key);
    },
  });
  for (const item of input.items ?? []) items[item.id] = item;

  const mobs: Record<MobId, MobDefinition> = {};
  for (const mob of input.mobs ?? []) mobs[mob.id] = mob;

  const actions: Record<ActionId, ActionDefinition> = {};
  for (const action of input.actions) actions[action.id] = action;

  return {
    locations,
    objects,
    items,
    mobs,
    actions,
    achievements: input.achievements ?? [],
    startLocation: input.startLocation,
    arrival: input.arrival,
    startingItems: input.startingItems ?? [],
  };
}

/**
 * Structural checks for authored content. Returns human-readable problems;
 * an empty array means the world is internally consistent.
 */
export function validateWorld(world: World): string[] {
  const problems: string[] = [];

  if (!world.locations[world.startLocation]) {
    problems.push(`startLocation "${world.startLocation}" does not exist`);
  }

  if (world.arrival && !world.locations[world.arrival]) {
    problems.push(`arrival "${world.arrival}" does not exist`);
  }

  for (const location of Object.values(world.locations)) {
    for (const objectId of location.objects) {
      if (!world.objects[objectId]) {
        problems.push(`location "${location.id}" references unknown object "${objectId}"`);
      }
    }
    for (const mobId of location.mobs ?? []) {
      if (!world.mobs[mobId]) {
        problems.push(`location "${location.id}" references unknown mob "${mobId}"`);
      }
    }
    for (const exit of location.exits) {
      if (!world.locations[exit.to]) {
        problems.push(`location "${location.id}" exit "${exit.label}" points to unknown "${exit.to}"`);
      }
    }
  }

  for (const mob of Object.values(world.mobs)) {
    for (const itemId of mob.loot ?? []) {
      if (!world.items[itemId]) problems.push(`mob "${mob.id}" carries unknown item "${itemId}"`);
    }
  }

  for (const object of Object.values(world.objects)) {
    for (const actionId of object.actions) {
      if (!world.actions[actionId]) {
        problems.push(`object "${object.id}" lists unknown action "${actionId}"`);
      }
    }
    if (object.keywords.length === 0) {
      problems.push(`object "${object.id}" has no keywords and can never be targeted`);
    }
  }

  for (const action of Object.values(world.actions)) {
    if (!action.needsTarget) continue;
    if (!action.outcomes.neutral && !action.check && !action.outcomes.success) {
      problems.push(`action "${action.id}" needs a target but has no success/neutral outcome`);
    }
  }

  for (const action of Object.values(world.actions)) {
    for (const outcome of Object.values(action.outcomes)) {
      for (const effect of outcome.effects ?? []) {
        if (effect.type === 'addItem' || effect.type === 'removeItem') {
          if (!world.items[effect.itemId]) {
            problems.push(`action "${action.id}" references unknown item "${effect.itemId}"`);
          }
        }
        if (effect.type === 'setObjectState' && !world.objects[effect.objectId]) {
          problems.push(
            `action "${action.id}" sets state on unknown object "${effect.objectId}"`,
          );
        }
        if (effect.type === 'move' && !world.locations[effect.to]) {
          problems.push(`action "${action.id}" moves to unknown location "${effect.to}"`);
        }
      }
    }
  }

  return problems;
}

export function getLocation(world: World, id: LocationId): GameLocation {
  const location = world.locations[id];
  if (!location) throw new Error(`Unknown location "${id}"`);
  return location;
}

/** State for one object, seeded from its definition on first read. */
export function objectState(state: GameState, world: World, objectId: ObjectId): ObjectState {
  const existing = state.objectStates[objectId];
  if (existing) return existing;
  const definition = world.objects[objectId];
  const created: ObjectState = { ...(definition?.state ?? {}) };
  state.objectStates[objectId] = created;
  return created;
}

/** How far along the world a task is: the object's own level, or the room's. */
export function taskLevel(world: World, state: GameState, object?: GameObject): number {
  return object?.level ?? getLocation(world, state.locationId).level ?? 1;
}

/** The verbs an object takes. Whatever a key opens, a key shuts. */
export function verbsOf(object: GameObject | undefined): ActionId[] {
  const own = object?.actions ?? [];
  return own.includes('unlock') ? [...own, 'lock'] : own;
}

/** The player's own body: one object that lies wherever `state.corpse` says. */
export const CORPSE_ID = 'corpse';

/** Where a container's items are kept in `state.ground`. */
export function insideKey(objectId: ObjectId): string {
  return `in:${objectId}`;
}

export function itemsInside(state: GameState, objectId: ObjectId): InventoryEntry[] {
  return state.ground[insideKey(objectId)] ?? [];
}

/** Something that can be opened and have things in it, as opposed to a door. */
export function isContainer(object: GameObject | undefined): object is GameObject & { contents: ItemId[] } {
  return object?.contents !== undefined;
}

export function readObjectState(
  state: GameState,
  world: World,
  objectId: ObjectId,
  key: string,
): StateValue | undefined {
  return objectState(state, world, objectId)[key];
}

export function isTrue(
  state: GameState,
  world: World,
  objectId: ObjectId,
  key: string,
): boolean {
  return readObjectState(state, world, objectId, key) === true;
}

/** An exit is listed once it is not hidden, or once the thing it names is found. */
export function isExitVisible(
  state: GameState,
  exit: Exit,
): boolean {
  if (!exit.hidden) return true;
  return exit.revealedBy ? state.discovered.includes(exit.revealedBy) : false;
}

/** Flag recording that an exit's requirements have been waived in this game. */
export function exitUnlockedFlag(locationId: LocationId, label: string): string {
  return `exit-unlocked:${locationId}:${label}`;
}

export function visibleExits(
  world: World,
  state: GameState,
  locationId: LocationId,
): Exit[] {
  return getLocation(world, locationId).exits.filter((exit) => isExitVisible(state, exit));
}

/** Whether the player has yet to find the area this way leads to, where that matters. */
export const isUnfound = (world: World, state: GameState, exit: Exit): boolean =>
  Boolean(exit.known) && !state.visited.some((id) => world.locations[id]?.area === world.locations[exit.to]?.area);

const COMPASS = ['west', 'north', 'south', 'east'];

/** West first and east last, with north before south between them, by where a way really leads. */
export function inCompassOrder(world: World, from: LocationId, exits: Exit[]): Exit[] {
  const here = world.locations[from]?.map;
  const place = (exit: Exit): number => {
    // Portals stay together after the walking ways, in the order the room lists them.
    if (exit.portal) return 5;
    const words = [exit.label, ...exit.keywords];
    const named = COMPASS.find((way) => words.includes(way));
    const there = world.locations[exit.to]?.map;
    const dx = here && there ? there.x - here.x : 0;
    const dy = here && there ? there.y - here.y : 0;
    const way =
      named ??
      (Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'west' : 'east') : dy < 0 ? 'north' : dy > 0 ? 'south' : '');
    // Ways that are only up or down go in the middle.
    return way ? [0, 1, 3, 4][COMPASS.indexOf(way)]! : 2;
  };
  return [...exits].sort((a, b) => place(a) - place(b));
}

export type TrapState = 'armed' | 'disarmed' | 'sprung';

/** Trap state for an object; undefined when it carries no trap. */
export function trapStateOf(
  world: World,
  state: GameState,
  objectId: ObjectId,
): TrapState | undefined {
  const object = world.objects[objectId];
  if (!object?.trap) return undefined;
  const stored = readObjectState(state, world, objectId, 'trap');
  return stored === 'disarmed' || stored === 'sprung' ? stored : 'armed';
}

/** True once the player has looked closely enough to know the trap is there. */
export function trapSpotted(
  world: World,
  state: GameState,
  objectId: ObjectId,
): boolean {
  return Boolean(world.objects[objectId]?.trap) &&
    readObjectState(state, world, objectId, 'trapSeen') === true;
}

/** An exit you have to haul yourself along rather than walk through. */
export function isVerticalExit(exit: Exit): boolean {
  if (exit.easy) return false;
  const marks = ['up', 'down', 'stairs', 'staircase', 'climb', 'descend', 'ladder', 'trapdoor', 'hatch'];
  return (
    marks.includes(exit.label.toLowerCase()) ||
    exit.keywords.some((keyword) => marks.includes(keyword.toLowerCase()))
  );
}

export function exitDirection(
  world: World,
  from: LocationId,
  exit: Exit,
): 'up' | 'down' {
  const fromMap = getLocation(world, from).map;
  const toMap = world.locations[exit.to]?.map;
  if (fromMap && toMap && toMap.y !== fromMap.y) return toMap.y > fromMap.y ? 'down' : 'up';
  return exit.keywords.includes('down') ? 'down' : 'up';
}

/** True when something in the pack opens this object's lock. */
export function holdsKeyFor(world: World, state: GameState, objectId: ObjectId): boolean {
  return state.character.inventory.some((entry) =>
    world.items[entry.itemId]?.keyFor?.includes(objectId),
  );
}

/** Nothing but a turn of the handle, or of a key already held, stands in the way. */
export function opensEasily(world: World, state: GameState, objectId: ObjectId): boolean {
  return (
    readObjectState(state, world, objectId, 'locked') !== true ||
    holdsKeyFor(world, state, objectId)
  );
}

/** Objects in a location the player can currently see. */
export function visibleObjects(world: World, state: GameState, locationId: LocationId): GameObject[] {
  const location = getLocation(world, locationId);
  const ids = state.corpse === locationId ? [...location.objects, CORPSE_ID] : location.objects;
  return ids
    .map((id) => world.objects[id])
    .filter((object): object is GameObject => Boolean(object))
    .filter((object) => !object.hidden || state.discovered.includes(object.id))
    .filter((object) => objectState(state, world, object.id).taken !== true);
}

/** Builds initial per-object state so saves are self-contained. */
export function initialObjectStates(world: World): Record<ObjectId, ObjectState> {
  const states: Record<ObjectId, ObjectState> = {};
  for (const object of Object.values(world.objects)) {
    states[object.id] = { ...(object.state ?? {}) };
  }
  return states;
}
