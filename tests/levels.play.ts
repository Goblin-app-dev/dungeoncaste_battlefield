/**
 * Extra checks for the levels 11-20 areas that `areas.play.ts` does not make:
 * hidden things and what reveals them, doors and their keys, containers, shops,
 * people's topics and portals.
 *
 *   node scripts/play.mjs tests/levels.play.ts
 */
import { areas } from '@/data/areas';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';
import { addItem } from '@/models/character';

const WANTED = /^(Blizzard Pass|The Orc Enclave|Elemental Canyon|the old mines|Under Blizzard Pass|the dwarves|Redferne's Residence|Thalos|Tower of the Sorcerer|the city below|Gothic Temple|Keep of Mahn-Tor)$/;
const problems: string[] = [];
const notes: string[] = [];
const counts = { hidden: 0, doors: 0, containers: 0, shops: 0, topics: 0, portals: 0, details: 0, exits: 0 };

for (const area of areas.filter((each) => WANTED.test(each.title))) {
  for (const room of area.rooms) {
    const game = createGame({ seed: 11 });
    const { state, world: own } = game;
    state.locationId = room.id;
    for (const id of room.mobs ?? []) if (state.mobs[id]) state.mobs[id]!.alive = false;
    state.character.level = 20;
    state.character.hp = { current: 900, max: 900 };
    state.character.skills.lockpicking = 20;
    const say = (words: string) => {
      const before = state.log.length;
      playTurn(game, words);
      return state.log.slice(before).map((entry) => entry.text).join(' / ');
    };

    // A hidden thing, and the action that gives it away.
    for (const id of room.objects ?? []) {
      const object = world.objects[id];
      if (!object) continue;
      if (object.hidden) {
        counts.hidden += 1;
        const revealer = (room.objects ?? []).find((other) => {
          const reveals = world.objects[other]?.reveals ?? {};
          return Object.values(reveals).flat().includes(id);
        });
        if (!revealer) {
          problems.push(`${room.id}: ${id} is hidden and nothing in the room reveals it`);
          continue;
        }
        const action = Object.entries(world.objects[revealer]!.reveals ?? {}).find(([, ids]) => (ids ?? []).includes(id))![0];
        const noun = world.objects[revealer]!.shortName;
        say(`${action} ${noun}`);
        if (!state.discovered.includes(id)) problems.push(`${room.id}: "${action} ${noun}" did not reveal ${id}`);
        else {
          const looked = say(`examine ${object.shortName}`);
          if (/do(?:es)? ?n[o']t see|is not here|no such/i.test(looked)) problems.push(`${room.id}: revealed ${id} cannot be examined: ${looked.slice(0, 80)}`);
        }
      }
    }

    // A door: open it, and with a key if it is locked.
    for (const id of room.objects ?? []) {
      const object = world.objects[id];
      if (!object?.state || (!('locked' in object.state) && !('open' in object.state))) continue;
      if (!object.actions.includes('open')) continue;
      counts.doors += 1;
      const noun = object.shortName;
      if (object.trap) {
        say(`search ${noun}`);
        say(`disarm ${noun}`);
      }
      say(`open ${noun}`);
      const opens = () => (state.objectStates[id] as { open?: boolean } | undefined)?.open === true;
      const locked = () => (state.objectStates[id] as { locked?: boolean } | undefined)?.locked === true;
      const ruined = () => (state.objectStates[id] as { lockDamaged?: boolean } | undefined)?.lockDamaged === true;
      let how = '';
      if (!opens()) {
        const key = Object.values(own.items).find((item) => item.keyFor?.includes(id));
        if (key) {
          addItem(state.character, key.id);
          how = ` with ${key.id}`;
        }
        if (locked()) say(`unlock ${noun}`);
        say(`open ${noun}`);
        if (!opens() && object.actions.includes('pick_lock')) {
          for (let tries = 0; tries < 10 && !opens() && !ruined(); tries += 1) {
            say(`pick lock on ${noun}`);
            say(`open ${noun}`);
          }
          how = ruined() ? ' after the lock was ruined by a failed pick' : ' by picking';
        }
        if (!opens()) notes.push(`${room.id}: ${id} still locked after 10 tries (${ruined() ? 'lock ruined by a failed pick' : 'lock intact'})${how ? how.replace(' with', ' even with') : ''}`);
      }
      if (object.contents?.length && opens()) {
        const inside = say(`look in ${noun}`).toLowerCase();
        for (const itemId of object.contents) {
          const item = own.items[itemId];
          const names = [item?.name, item?.shortName, itemId].filter(Boolean) as string[];
          if (!names.some((name) => inside.includes(name.toLowerCase()))) problems.push(`${room.id}: ${id} says it holds ${itemId}, look in does not show it: ${inside.slice(0, 100)}`);
        }
      }
      if (opens()) say(`close ${noun}`);
    }

    // A shop and its list.
    for (const id of room.objects ?? []) {
      const object = world.objects[id];
      if (!object?.shop) continue;
      counts.shops += 1;
      const listed = say('list');
      if (listed.length < 30 || /nothing|no such|do(?:es)? ?n[o']t/i.test(listed)) problems.push(`${room.id}: ${id} shop list is empty or refused: ${listed.slice(0, 80)}`);
    }

    // A person and every topic they offer.
    for (const id of room.objects ?? []) {
      const object = world.objects[id];
      if (!object?.topics?.length) continue;
      for (const topic of object.topics) {
        counts.topics += 1;
        const asked = say(`ask ${object.shortName} about ${topic.keywords[0]}`);
        if (/know nothing|no answer|do(?:es)? ?n[o']t (?:know|answer)|nothing to say/i.test(asked)) {
          problems.push(`${room.id}: ${id} will not answer "${topic.keywords[0]}": ${asked.slice(0, 80)}`);
        }
      }
    }

    // Words the room text offers as details.
    for (const detail of room.details ?? []) {
      const word = detail.words[0];
      if (!word) continue;
      counts.details += 1;
      const looked = say(`examine ${word}`);
      if (/do(?:es)? ?n[o']t see|is not here|no such/i.test(looked)) {
        problems.push(`${room.id}: detail "${word}" cannot be examined: ${looked.slice(0, 100)}`);
      }
    }

    // Every exit, by its own keyword.
    for (const exit of room.exits) {
      const word = exit.keywords[0];
      if (!word) continue;
      counts.exits += 1;
      const before = state.locationId;
      const said = say(`go ${word}`);
      if (state.locationId === before && /do(?:es)? ?n[o']t see|no such|can'?t go|no exit|nothing (?:here )?(?:called|like)/i.test(said)) {
        problems.push(`${room.id}: exit "${word}" not understood: ${said.slice(0, 100)}`);
      }
      state.locationId = room.id;
      state.combat = undefined;
    }

    // A portal, which is not walked but entered.
    for (const exit of room.exits) {
      if (!exit.portal) continue;
      counts.portals += 1;
      const target = own.locations[exit.to];
      if (!target) problems.push(`${room.id}: portal ${exit.label} leads to missing ${exit.to}`);
    }
  }
}

process.stdout.write(`checked hidden=${counts.hidden} doors=${counts.doors} shops=${counts.shops} topics=${counts.topics} portals=${counts.portals} details=${counts.details} exits=${counts.exits}\n`);
process.stdout.write(problems.length ? `${problems.join('\n')}\n` : 'no problems\n');
process.stdout.write(notes.length ? `hard locks, not bugs:\n${notes.join('\n')}\n` : '');
