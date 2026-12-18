/**
 * Balance report for the levels 11-20 areas: every monster kind fought by realistic
 * characters at the bottom, middle and top of the area's level range.
 *
 * RUNS=<seeds> node scripts/play.mjs tests/report-balance-levels.ts
 */
import { areas } from '@/data/areas';
import { world } from '@/data/world';
import { coinShare } from '@/engine/combat';
import { xpFor } from '@/engine/foes';
import { trial, randomCharacter } from './fixtures/roster';

const WANTED = /^(Blizzard Pass|The Orc Enclave|Elemental Canyon|the old mines|Under Blizzard Pass|the dwarves|Redferne's Residence|Thalos|Tower of the Sorcerer|the city below|Gothic Temple|Keep of Mahn-Tor)$/;
const RUNS = Number(process.env.RUNS ?? 30);

const rows: string[] = ['area\tmob\trank\tmob level\tplayer level\twin %\tbeats\thealth left %\txp\tcoins'];
for (const area of areas.filter((each) => WANTED.test(each.title))) {
  const [low, high] = area.levels;
  const levels = [...new Set([Math.max(11, low), Math.round((Math.max(11, low) + Math.min(20, high)) / 2), Math.min(20, high)])];
  const kinds = [...new Set(area.rooms.flatMap((room) => room.mobs ?? []).map((id) => id.replace(/~\d+$/, '')))];
  for (const kind of kinds) {
    const def = world.mobs[kind];
    if (!def || def.rank === 'training') continue;
    const xp = xpFor(def);
    const coins = coinShare(world, randomCharacter(Math.max(11, low), 1).state, def);
    for (const level of levels) {
      const { wins, beats, left } = trial(kind, level, RUNS);
      rows.push(
        [
          area.title,
          kind,
          def.rank,
          def.level,
          level,
          Math.round(wins * 100),
          beats.toFixed(1),
          Math.round(left * 100),
          xp,
          coins,
        ].join('\t'),
      );
    }
  }
}
process.stdout.write(`${rows.join('\n')}\n`);
