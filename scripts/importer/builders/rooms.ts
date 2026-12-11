import type { Exit, GameLocation, Requirement } from '../../../src/models/types';
import { slugId } from '../ids';
import type { ParsedArea, RawRoom } from '../types';
import { doorBetween, doorsIn, lyingId, type Door } from './objects';

const DIR_DELTA: Record<string, [number, number]> = {
  north: [0, -1],
  n: [0, -1],
  south: [0, 1],
  s: [0, 1],
  east: [1, 0],
  e: [1, 0],
  west: [-1, 0],
  w: [-1, 0],
  northeast: [1, -1],
  ne: [1, -1],
  northwest: [-1, -1],
  nw: [-1, -1],
  southeast: [1, 1],
  se: [1, 1],
  southwest: [-1, 1],
  sw: [-1, 1],
};

export interface LayoutOptions {
  hubRoomId?: string;
  hubName?: string;
  hubExitLabel?: string;
  origin?: [number, number];
  /** The column nothing in the area may be west of. */
  west?: number;
}

function keywordsFor(name: string): string[] {
  return Array.from(
    new Set(
      name
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length > 2),
    ),
  );
}

function mustBeOpen({ id, name }: Door): Requirement {
  return {
    kind: 'objectState',
    id: `${id}.open`,
    op: '==',
    value: true,
    message: `The ${name.toLowerCase()} is shut. You would have to open it first.`,
  };
}

/** The exit the hub room needs. The area cannot add it there itself. */
export function buildWayIn(area: ParsedArea): Exit {
  return {
    to: slugId(area.id, area.entryVnum),
    label: area.name.toLowerCase(),
    keywords: [area.name.toLowerCase(), ...keywordsFor(area.name)],
    description: `The way to ${area.name}.`,
  };
}

export function buildLocations(area: ParsedArea, options: LayoutOptions = {}): GameLocation[] {
  const byVnum = new Map<string, RawRoom>(area.rooms.map((r) => [r.vnum, r]));
  const coords = new Map<string, { x: number; y: number }>();
  const occupied = new Set<string>();

  const start = area.entryVnum;
  const [ox, oy] = options.origin ?? [10, 10];
  // From the entry first, then from any room it does not lead to.
  for (const from of [start, ...byVnum.keys()]) {
    const queue: Array<{ vnum: string; x: number; y: number }> = [{ vnum: from, x: ox, y: oy }];
    while (queue.length > 0) {
      const cur = queue.shift()!;
      if (coords.has(cur.vnum)) continue;
      let { x, y } = cur;
      while (occupied.has(`${x},${y}`)) {
        x += 1;
      }
      coords.set(cur.vnum, { x, y });
      occupied.add(`${x},${y}`);

      const room = byVnum.get(cur.vnum);
      if (!room) continue;
      for (const ex of room.exits) {
        if (coords.has(ex.toVnum) || !byVnum.has(ex.toVnum)) continue;
        const delta = DIR_DELTA[ex.direction.toLowerCase()] ?? [1, 0];
        queue.push({ vnum: ex.toVnum, x: x + delta[0], y: y + delta[1] });
      }
    }
  }

  const leftmost = Math.min(...[...coords.values()].map(({ x }) => x));
  const shift = options.west === undefined ? 0 : options.west - leftmost;

  return area.rooms.map((room) => {
    const exits: Exit[] = room.exits
      .filter((ex) => byVnum.has(ex.toVnum))
      .map((ex) => {
        const direction = ex.direction.toLowerCase();
        const door = doorBetween(area, room.vnum, ex.toVnum);
        return {
          to: slugId(area.id, ex.toVnum),
          label: direction,
          keywords: [direction],
          description: ex.description ?? `The way leads ${direction}.`,
          // Stairs, as in most MUDs, rather than something to climb.
          ...(direction === 'up' || direction === 'down' ? { easy: true } : {}),
          ...(door ? { requires: [mustBeOpen(door)] } : {}),
        };
      });

    if (room.vnum === start && options.hubRoomId) {
      exits.push({
        to: options.hubRoomId,
        label: options.hubExitLabel ?? 'out',
        keywords: [options.hubExitLabel ?? 'out', 'back'],
        description: `The way back to ${options.hubName ?? 'where you came from'}.`,
      });
    }

    const { x, y } = coords.get(room.vnum)!;
    return {
      id: slugId(area.id, room.vnum),
      name: room.name,
      description: room.description,
      lookText: room.description.split(/(?<=[.!?]["”]?)\s+/)[0],
      ambience: 'The air is still.',
      keywords: keywordsFor(room.name),
      objects: [
        ...doorsIn(area, room).map((door) => door.id),
        ...[...new Set(room.objectVnums ?? [])].map((vnum) => lyingId(area, room, vnum)),
      ],
      mobs: (room.mobVnums ?? []).map((v) => slugId(area.id, v)),
      exits,
      map: { x: x + shift, y },
    };
  });
}
