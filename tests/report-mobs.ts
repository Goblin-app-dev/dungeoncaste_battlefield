/** Dumps every monster placed in the named areas, with the numbers the report needs. */
import { areas } from '@/data/areas';
import { world } from '@/data/world';
import { kindOf } from '@/engine/foes';

const WANTED = (
  process.env.AREAS ??
  'Blizzard Pass,Orc Enclave,Elemental Canyon,old mines,dwarves,Redferne,Thalos,Tower of the Sorcerer,city below,Gothic Temple,Mahn-Tor'
).split(',');

for (const area of areas.filter((each) => WANTED.some((want) => each.title.includes(want)))) {
  const ids = [...new Set(area.rooms.flatMap((room) => room.mobs ?? []))];
  process.stdout.write(`\n## ${area.title} ${JSON.stringify(area.levels)}\n`);
  for (const id of ids) {
    const mob = world.mobs[id];
    if (!mob) {
      process.stdout.write(`MISSING MOB ${id}\n`);
      continue;
    }
    const home = area.rooms.filter((room) => room.mobs?.includes(id)).map((room) => room.id);
    process.stdout.write(
      `${JSON.stringify({
        id,
        kind: kindOf(id),
        name: mob.name,
        level: mob.level,
        rank: mob.rank,
        prize: mob.prize,
        hp: mob.hp,
        damage: mob.damage,
        spirit: mob.spirit,
        armour: mob.armour,
        attrs: mob.attributes,
        skills: mob.skills.map((skill) => skill.name),
        hostility: mob.hostility,
        alertness: mob.alertness,
        respawn: mob.respawn,
        weakTo: mob.weakTo,
        wardedBy: mob.wardedBy,
        dormant: mob.dormant,
        shortLookLen: mob.shortLook?.length,
        descriptionLen: mob.description?.length,
        roomTextLen: mob.roomText?.length,
        loot: mob.loot,
        homes: home,
      })}\n`,
    );
  }
}
