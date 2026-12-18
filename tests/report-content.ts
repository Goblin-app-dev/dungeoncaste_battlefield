/** Art and text gaps in the levels 11-20 areas: rooms, monsters and gear. */
import { existsSync } from 'node:fs';
import { areas } from '@/data/areas';
import { STAND_INS, roomLike } from '@/data/portraits';
import { world } from '@/data/world';

const WANTED = /^(Blizzard Pass|The Orc Enclave|Elemental Canyon|the old mines|Under Blizzard Pass|the dwarves|Redferne's Residence|Thalos|Tower of the Sorcerer|the city below|Gothic Temple|Keep of Mahn-Tor)$/;
const have = (path: string) => existsSync(`public/images/${path}.jpg`);
const targets = areas.filter((area) => WANTED.test(area.title));

for (const area of targets) {
  const missingRooms: string[] = [];
  const missingMobs = new Map<string, string>();
  const missingPeople = new Set<string>();
  const thinMobs: string[] = [];
  const thinGear = new Set<string>();
  for (const room of area.rooms) {
    if (!have(`rooms/${room.id}`)) missingRooms.push(`${room.id} -> ${roomLike(room.id)}`);
    for (const id of room.mobs ?? []) {
      const kind = id.replace(/~\d+$/, '');
      const def = world.mobs[kind];
      if (!def) continue;
      if (def.rank === ('friendly' as string)) {
        if (!have(`people/${kind}`) && !STAND_INS[kind]) missingPeople.add(kind);
        continue;
      }
      if (!have(`mobs/${kind}`)) missingMobs.set(kind, STAND_INS[kind] ?? 'letter');
      if (!def.description || def.description.trim().length < 40) thinMobs.push(`${kind} (${def.description?.length ?? 0})`);
      for (const itemId of def.loot ?? []) {
        const item = world.items[itemId];
        if (!item) { thinGear.add(`${itemId} MISSING`); continue; }
        const jewellery = ['ring', 'ring2', 'trinket', 'neck', 'wrist', 'waist'].includes(item.slot ?? '');
        const plain = !item.soak && !item.evasion && !item.bonus && !item.stats && !item.powers;
        if (jewellery && plain) thinGear.add(`${itemId} (${item.slot}, level ${item.level ?? '?'})`);
      }
    }
  }
  process.stdout.write(`\n## ${area.title} (${area.levels.join('-')}, ${area.rooms.length} rooms)\n`);
  process.stdout.write(`rooms with no own picture: ${missingRooms.length}/${area.rooms.length}\n${missingRooms.map((r) => `  ${r}`).join('\n')}\n`);
  process.stdout.write(`monster kinds with no own picture: ${missingMobs.size}\n${[...missingMobs].map(([k, s]) => `  ${k} -> ${s}`).join('\n')}\n`);
  if (missingPeople.size) process.stdout.write(`people with no picture or stand-in: ${[...missingPeople].join(', ')}\n`);
  if (thinMobs.length) process.stdout.write(`thin descriptions: ${thinMobs.join(', ')}\n`);
  if (thinGear.size) process.stdout.write(`gear without numbers: ${[...thinGear].join(', ')}\n`);
}
