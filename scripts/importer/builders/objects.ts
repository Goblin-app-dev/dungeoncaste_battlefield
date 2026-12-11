import type { GameObject } from '../../../src/models/types';
import { slugId } from '../ids';
import type { ParsedArea, RawRoom } from '../types';

export interface Door {
  id: string;
  name: string;
  /** Everything that opens it. None: it is shut but not locked. */
  keyVnums: string[];
}

/** One door for both sides, so opening it from either opens it. A door named on one side only still stands in both. */
export function doorBetween(area: ParsedArea, a: string, b: string): Door | undefined {
  const sides = area.rooms.flatMap((room) =>
    room.exits.filter(
      (exit) =>
        (exit.doorName || exit.keyVnum) &&
        ((room.vnum === a && exit.toVnum === b) || (room.vnum === b && exit.toVnum === a)),
    ),
  );
  if (sides.length === 0) return undefined;
  return {
    id: slugId(area.id, `door-${[a, b].sort().join('-')}`),
    name: sides.find((exit) => exit.doorName)?.doorName ?? 'door',
    keyVnums: [...new Set(sides.flatMap((exit) => exit.keyVnum ?? []))],
  };
}

export function doorsOf(area: ParsedArea): Door[] {
  const doors = new Map<string, Door>();
  for (const room of area.rooms) for (const door of doorsIn(area, room)) doors.set(door.id, door);
  return [...doors.values()];
}

export function doorsIn(area: ParsedArea, room: RawRoom): Door[] {
  const others = area.rooms.filter(
    (other) =>
      room.exits.some((exit) => exit.toVnum === other.vnum) || other.exits.some((exit) => exit.toVnum === room.vnum),
  );
  return others.flatMap((other) => doorBetween(area, room.vnum, other.vnum) ?? []);
}

/** Something lying in a room. Each room has its own, so taking one leaves the rest. */
export function lyingId(area: ParsedArea, room: RawRoom, vnum: string): string {
  return slugId(area.id, `${room.vnum}-${vnum}`);
}

export function buildObjects(area: ParsedArea): GameObject[] {
  const doors = doorsOf(area).map(({ id, name, keyVnums }): GameObject => {
    const locked = keyVnums.length > 0;
    return {
      id,
      name: name.replace(/(^|\s)\w/g, (letter) => letter.toUpperCase()),
      shortName: name.toLowerCase(),
      description: `The ${name.toLowerCase()} fills the way from side to side.`,
      keywords: [...new Set([name.toLowerCase(), ...name.toLowerCase().split(/\s+/), 'door'])],
      actions: ['examine', 'open', 'close', ...(locked ? ['unlock', 'pick_lock'] : [])],
      state: { open: false, ...(locked ? { locked: true } : {}) },
      kind: 'feature',
      fixed: true,
    };
  });

  const lying = area.rooms.flatMap((room) =>
    [...new Set(room.objectVnums ?? [])].map((vnum): GameObject => {
      const item = area.items.find((each) => each.vnum === vnum)!;
      return {
        id: lyingId(area, room, vnum),
        name: item.name,
        shortName: item.shortName,
        description: item.description,
        keywords: item.keywords,
        actions: ['examine', 'take'],
        itemId: slugId(area.id, vnum),
      };
    }),
  );
  return [...doors, ...lying];
}
