/**
 * Walks every room of the named areas as a developed character: looks at everything it names, speaks to
 * everyone, fights every monster, and reports what is broken. AREAS picks titles (comma separated).
 */

import { areas } from '@/data/areas';
import { inCombat } from '@/engine/combat';
import { beat, createGame, playTurn } from '@/engine/game';
import { wayTo } from '@/engine/way';
import { stepPlayerTowardTarget } from './fixtures/grid';

const WANTED = (process.env.AREAS ?? 'Gnome Village,Ylsrim,Blizzard Pass,Elemental Canyon,Keep of Mahn-Tor,Redferne,Tower of the Sorcerer').split(',');
const BROKEN = /undefined|NaN|\[object|null/;
/** Replies that mean the game did not understand a word its own text offered. */
const LOST = /do(?:es)? ?n[o']t (?:see|understand|know)|no such|nothing (?:here )?(?:called|like)|is not here|What\?|Huh/i;

{
  for (const area of areas.filter((each) => WANTED.some((want) => each.title.includes(want)))) {
    const found = new Map<string, string[]>();
    const note = (kind: string, what: string) => found.set(kind, [...(found.get(kind) ?? []), what]);
    const stats = { rooms: area.rooms.length, things: 0, fights: 0, won: 0, lost: 0 };
    for (const room of area.rooms) {
      const game = createGame({ seed: 7 });
      const { state, world } = game;
      const { character } = state;
      const place = () => {
        const level = Math.min(50, area.levels[1] + 2);
        character.level = level;
        for (const stat of Object.keys(character.attributes) as (keyof typeof character.attributes)[]) character.attributes[stat] = 10 + level;
        character.hp = { current: 60 + level * 12, max: 60 + level * 12 };
        state.locationId = room.id;
      };
      place();
      const type = (words: string) => {
        const before = state.log.length;
        try {
          playTurn(game, words);
          for (let n = 0; n < 600 && (inCombat(world, state) || state.resting || state.sweep?.length); n += 1) {
            stepPlayerTowardTarget(world, state);
            beat(game);
          }
        } catch (error) {
          note('CRASH', `${room.id}: "${words}" ${(error as Error).message}`);
        }
        const said = state.log.slice(before).map((entry) => entry.text).join(' / ');
        if (BROKEN.test(said)) note('BAD TEXT', `${room.id}: "${words}" -> ${said.match(/.{0,50}(undefined|NaN|\[object|null).{0,50}/)?.[0]}`);
        return said;
      };
      type('look');
      place();
      for (const exit of room.exits) {
        const there = world.locations[exit.to];
        if (!there) note('EXIT TO NOWHERE', `${room.id} -> ${exit.to}`);
        else if (!there.exits.some((back) => back.to === room.id)) note('ONE WAY', `${room.id} -> ${exit.to}`);
      }
      if (!wayTo(world, state, 'temple-square')) note('NO WAY HOME', room.id);
      for (const id of room.objects ?? []) {
        const object = (world as any).objects[id];
        if (!object) { note('MISSING OBJECT', `${room.id}: ${id}`); continue; }
        stats.things += 1;
        const word = object.keywords?.[0] ?? object.name;
        const said = type(`examine ${word}`);
        if (LOST.test(said)) note('CANNOT EXAMINE', `${room.id}: ${word} -> ${said.slice(0, 80)}`);
        place();
      }
      for (const id of new Set(room.mobs ?? [])) {
        const def = world.mobs[id]!;
        if (def.level < area.levels[0] || def.level > area.levels[1]) note('LEVEL OUT OF RANGE', `${id} is ${def.level}, area ${area.levels.join('-')}`);
        const saw = type(`examine ${def.shortName}`);
        if (LOST.test(saw)) note('CANNOT EXAMINE', `${room.id}: ${def.shortName} -> ${saw.slice(0, 80)}`);
        if (def.rank === ('friendly' as string)) continue;
        place();
        const deaths = state.tally.deaths ?? 0;
        const said = type(`attack ${def.shortName}`);
        if (LOST.test(said) && state.mobs[id]?.alive) { note('CANNOT ATTACK', `${room.id}: ${def.shortName} -> ${said.slice(0, 80)}`); continue; }
        if (state.mobs[id]?.alive === false) { stats.fights += 1; stats.won += 1; }
        else if ((state.tally.deaths ?? 0) > deaths) { stats.fights += 1; stats.lost += 1; }
        else note('FIGHT DID NOT END', `${room.id}: ${def.shortName} -> ${said.slice(-120)}`);
        place();
      }
    }
    process.stdout.write(`\nAREA ${area.title} ${JSON.stringify(stats)}\n`);
    for (const [kind, list] of found) process.stdout.write(`  ${kind} x${list.length}: ${[...new Set(list)].slice(0, 3).join(' | ')}\n`);
  }
}
