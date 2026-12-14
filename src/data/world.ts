import type { GameLocation, GameObject } from '../models/types';
import { OBJECT_MANNERS, ROOM_MANNERS } from './manners';
import { kindOf, miniatureOf } from '../engine/foes';
import { defineWorld, type WorldInput } from '../models/world';
import { achievementPools } from './achievements';
import { actionLibrary } from './actions';
import { areas } from './areas';
import { equipment } from './equipment';
import { items } from './items';
import { mobs } from './mobs';
import { people } from './people';

/**
 * Puts the game together. Monsters, equipment, items and skills each have one file, and an area's
 * rooms name what is in them. Everything else in the game asks this world.
 */
function mannered(room: GameLocation): GameLocation {
  const manner = ROOM_MANNERS[room.id];
  if (!manner) return room;
  const { also, details, treeText, ways = {} } = manner;
  return {
    ...room,
    ...(also ? { description: `${room.description} ${also}` } : {}),
    ...(details ? { details } : {}),
    ...(treeText ? { treeText } : {}),
    exits: room.exits.map((exit) => ({ ...exit, keywords: [...exit.keywords, ...(ways[exit.label] ?? [])] })),
  };
}

function handled(object: GameObject): GameObject {
  const manner = OBJECT_MANNERS[object.id];
  if (!manner) return object;
  const { actions = [], keywords = [], refusals, responses, ...rest } = manner;
  return {
    ...object,
    ...rest,
    actions: [...object.actions, ...actions],
    keywords: [...object.keywords, ...keywords],
    refusals: { ...object.refusals, ...refusals },
    responses: { ...object.responses, ...responses },
  };
}

export const worldInput: WorldInput = {
  startLocation: 'temple-square',
  arrival: 'calib-cell',
  startingItems: ['dagger', 'short-bow', 't-shirt', 'jeans', 'athletic-shoes', 'tinderbox'],
  locations: areas.flatMap(({ level, levels, title, sheltered, noWander, terrain, rooms }) =>
    rooms.map((room) =>
      mannered({ level, levels, area: title, ...(sheltered ? { sheltered } : {}), ...(noWander ? { noWander } : {}), ...(terrain ? { terrain } : {}), ...room }),
    ),
  ),
  objects: [...people, ...areas.flatMap(({ level, objects }) => objects.map((object) => ({ level, ...object })))].map(handled),
  items: [...equipment, ...items, ...mobs.filter((mob) => kindOf(mob.id) === mob.id).map(miniatureOf)],
  mobs,
  actions: actionLibrary,
  achievements: achievementPools,
};

export const world = defineWorld(worldInput);
