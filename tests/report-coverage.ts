/** How much there is to fight at each level, and which rooms of the target areas are empty. */
import { areas } from '@/data/areas';
import { world } from '@/data/world';

const WANTED = /^(Blizzard Pass|The Orc Enclave|Elemental Canyon|the old mines|Under Blizzard Pass|the dwarves|Redferne's Residence|Thalos|Tower of the Sorcerer|the city below|Gothic Temple|Keep of Mahn-Tor)$/;
const targets = areas.filter((area) => WANTED.test(area.title));
const kinds = new Map<string, { level: number; rank: string; area: string }>();
for (const area of targets) {
  for (const room of area.rooms) {
    for (const id of room.mobs ?? []) {
      const kind = id.replace(/~\d+$/, '');
      const def = world.mobs[kind];
      if (!def || def.rank === 'training') continue;
      if (!kinds.has(kind)) kinds.set(kind, { level: def.level, rank: def.rank, area: area.title });
    }
  }
}

process.stdout.write('player level\tkinds within 1 level\tbosses+mini-bosses\tareas\n');
for (let level = 11; level <= 20; level += 1) {
  const near = [...kinds].filter(([, def]) => Math.abs(def.level - level) <= 1);
  const hard = near.filter(([, def]) => def.rank === 'boss' || def.rank === 'mini-boss');
  const where = [...new Set(near.map(([, def]) => def.area))];
  process.stdout.write(`${level}\t${near.length}\t${hard.length}\t${where.join(', ')}\n`);
}

process.stdout.write('\narea\tempty rooms\tmobs by level\n');
for (const area of targets) {
  const empty = area.rooms.filter((room) => (room.mobs ?? []).length === 0);
  const byLevel = new Map<number, number>();
  for (const room of area.rooms) {
    for (const id of room.mobs ?? []) {
      const def = world.mobs[id.replace(/~\d+$/, '')];
      if (def) byLevel.set(def.level, (byLevel.get(def.level) ?? 0) + 1);
    }
  }
  const spread = [...byLevel].sort((a, b) => a[0] - b[0]).map(([lvl, n]) => `${lvl}:${n}`).join(' ');
  process.stdout.write(`${area.title}\t${empty.length}/${area.rooms.length}\t${spread}\n`);
}
