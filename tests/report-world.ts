/** Lists every area with its level range and size, for the levels 11-20 audit. */
import { areas } from '@/data/areas';
import { world } from '@/data/world';

const rows = areas.map((area) => {
  const mobs = new Set(area.rooms.flatMap((room) => room.mobs ?? []));
  const kinds = new Set([...mobs].map((id) => world.mobs[id] && id.replace(/~\d+$/, '')));
  return {
    title: area.title,
    levels: area.levels,
    rooms: area.rooms.length,
    mobs: mobs.size,
    kinds: kinds.size,
  };
});
rows.sort((a, b) => a.levels[0] - b.levels[0] || a.levels[1] - b.levels[1]);
for (const row of rows) {
  const overlap = row.levels[1] >= 11 && row.levels[0] <= 20;
  process.stdout.write(`${overlap ? '*' : ' '} ${row.title}\t${row.levels.join('-')}\t${row.rooms} rooms\t${row.mobs} mobs\t${row.kinds} kinds\n`);
}
