/** Prints every area with its level range, room count, monster count and level spread, for the report. */
import { areas } from '@/data/areas';
import { world } from '@/data/world';
import { kindOf } from '@/engine/foes';

for (const area of areas) {
  const ids = new Set(area.rooms.map((room) => room.id));
  const mobs = [...new Set(area.rooms.flatMap((room) => room.mobs ?? []))].filter((id) => world.mobs[id]);
  const kinds = [...new Set(mobs.map(kindOf))];
  const levels = kinds.map((id) => world.mobs[id]!.level);
  const spread: Record<number, number> = {};
  for (const level of levels) spread[level] = (spread[level] ?? 0) + 1;
  process.stdout.write(
    `${JSON.stringify({
      title: area.title,
      levels: area.levels,
      way: area.way,
      rooms: ids.size,
      placedMobs: mobs.length,
      kinds: kinds.length,
      spread,
    })}\n`,
  );
}
