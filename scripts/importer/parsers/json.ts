import type { ParsedArea } from '../types';

export function parseJsonArea(raw: string): ParsedArea {
  const data = JSON.parse(raw) as ParsedArea;
  if (!data.id || !Array.isArray(data.rooms) || data.rooms.length === 0) {
    throw new Error('Invalid JSON area: missing "id" or "rooms" array.');
  }
  const area: ParsedArea = {
    id: data.id,
    name: data.name ?? data.id,
    ...(data.level !== undefined ? { level: data.level } : {}),
    entryVnum: data.entryVnum ?? data.rooms[0]!.vnum,
    rooms: data.rooms.map((room) => ({ ...room, exits: room.exits ?? [] })),
    mobs: data.mobs ?? [],
    items: data.items ?? [],
  };
  const problems = problemsIn(area);
  if (problems.length > 0) throw new Error(`Invalid JSON area:\n${problems.join('\n')}`);
  return area;
}

/** Anything named but not there would be missing from the game without a word. */
function problemsIn(area: ParsedArea): string[] {
  const problems: string[] = [];
  // It becomes a file name and the start of a variable's name.
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(area.id)) {
    problems.push(`the id "${area.id}" may only have small letters, numbers and single hyphens, and starts with a letter`);
  }

  const known = (kind: string, all: { vnum: string }[]) => {
    const vnums = new Set<string>();
    for (const { vnum } of all) {
      if (vnums.has(vnum)) problems.push(`two ${kind}s are numbered ${vnum}`);
      vnums.add(vnum);
    }
    return (wanted: string[] | undefined, where: string) => {
      for (const vnum of wanted ?? []) if (!vnums.has(vnum)) problems.push(`${where}: there is no ${kind} ${vnum}`);
    };
  };
  const rooms = known('room', area.rooms);
  const mobs = known('mob', area.mobs);
  const items = known('item', area.items);

  rooms([area.entryVnum], 'the entry');
  for (const room of area.rooms) {
    mobs(room.mobVnums, `room ${room.vnum}`);
    items(room.objectVnums, `room ${room.vnum}`);
    items(
      room.exits.flatMap((exit) => exit.keyVnum ?? []),
      `a door in room ${room.vnum}`,
    );
  }
  for (const mob of area.mobs) items(mob.lootVnums, `mob ${mob.vnum}`);
  return problems;
}
