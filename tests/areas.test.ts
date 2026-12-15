import { describe, expect, it } from 'vitest';
import { AREA_MAPS } from '@/data/areaMaps';
import { areas } from '@/data/areas';
import { DESTINATIONS } from '@/data/destinations';
import { mobs } from '@/data/mobs';
import { quests } from '@/data/quests';
import { world } from '@/data/world';
import { generate, rarityOf } from '@/engine/gearGen';
import { combatRound, createGame, playTurn } from '@/engine/game';
import { ALTARS, claimQuests } from '@/engine/quests';
import type { World } from '@/models/types';

const rooms = areas.flatMap((area) => area.rooms);
const bare = (id: string) => id.split('~')[0]!;
const placed = new Set(rooms.flatMap((room) => (room.mobs ?? []).map(bare)));
const roomOf = (objectId: string) => rooms.find((room) => room.objects?.includes(objectId));

describe('every area', () => {
  it('has rooms whose ways all lead somewhere', () => {
    for (const room of rooms) for (const exit of room.exits) expect(world.locations[exit.to], `${room.id} -> ${exit.to}`).toBeDefined();
  });

  it('can be walked to in every room from the temple square', () => {
    // The calibration wing is where a character wakes, and its gate only opens outwards.
    const reached = new Set(['temple-square', world.arrival!]);
    for (const id of reached) for (const exit of world.locations[id]!.exits) reached.add(exit.to);
    expect(rooms.filter((room) => !reached.has(room.id)).map((room) => room.id)).toEqual([]);
  });

  it('has only monsters and things that exist', () => {
    for (const room of rooms) {
      for (const id of room.mobs ?? []) expect(world.mobs[id], `${room.id}: ${id}`).toBeDefined();
      for (const id of room.objects ?? []) expect(world.objects[id], `${room.id}: ${id}`).toBeDefined();
    }
  });

  it('has a pin for every room on its map', () => {
    for (const area of areas) {
      const map = AREA_MAPS[area.title.toLowerCase()] ?? AREA_MAPS[area.title];
      if (!map) continue;
      expect(area.rooms.filter((room) => !map.pins[room.id]).map((room) => room.id), area.title).toEqual([]);
    }
  });

  it('can be travelled to where it can be travelled to', () => {
    for (const place of DESTINATIONS) {
      expect(world.locations[place.arrival], place.id).toBeDefined();
      expect(world.locations[place.arrival]!.area, place.id).toBe(place.title);
      for (const other of place.connections) expect(DESTINATIONS.map((each) => each.id), place.id).toContain(other);
    }
  });

  it('has portals that open', () => {
    const portals = world.locations['portal-room']!.exits;
    expect(portals.map((exit) => exit.to)).toContain('gatehouse');
    for (const exit of portals) expect(world.locations[exit.to], exit.label).toBeDefined();
  });
});

describe('bosses', () => {
  const leaders = mobs.filter((mob) => ['boss', 'mini-boss'].includes(mob.prize ?? mob.rank) && placed.has(bare(mob.id)));

  it('each leave a rare piece when killed', () => {
    expect(leaders.length).toBeGreaterThan(20);
    for (const mob of leaders) {
      const game = createGame({ seed: 11 });
      const room = rooms.find((each) => each.mobs?.includes(mob.id))!;
      game.state.locationId = room.id;
      for (const otherId of room.mobs ?? []) {
        if (otherId !== mob.id && game.state.mobs[otherId]) game.state.mobs[otherId]!.alive = false;
      }
      if (game.state.mobs[mob.id]) game.state.mobs[mob.id]!.hp = 1;
      game.state.character.level = 50;
      game.state.character.attributes = { might: 400, precision: 400, agility: 400, endurance: 400, wits: 400, resolve: 400 };
      game.state.character.hp = { current: 100000, max: 100000 };
      playTurn(game, `kill ${mob.shortName}`);
      for (let beat = 0; beat < 80 && !(game.state.tally[`kill:${bare(mob.id)}`] ?? 0); beat += 1) if (!combatRound(game)) playTurn(game, `kill ${mob.shortName}`);
      const piles = Object.values(game.state.ground).flat();
      const carried = game.state.character.inventory.map((entry) => entry.itemId);
      const gear = [...piles.map((entry) => entry.itemId), ...carried].filter((id) => id.startsWith('gen'));
      expect(game.state.tally[`kill:${bare(mob.id)}`] ?? 0, `${mob.id} was not killed`).toBeGreaterThan(0);
      expect(gear.some((id) => rarityOf(generate(id)!) !== 'common'), mob.id).toBe(true);
    }
  });
});

const finish = (game: ReturnType<typeof createGame>, id: string) => {
  const quest = quests.find((each) => each.id === id)!;
  if (quest.after) finish(game, quest.after);
  for (const stage of quest.stages) {
    for (const kind of stage.kill ?? []) game.state.tally[`kill:${kind}`] = 1;
    for (const [kind, worth] of Object.entries(stage.points?.worth ?? {}))
      game.state.tally[`kill:${kind}`] = Math.ceil(stage.points!.need / worth);
    for (const object of stage.seen ?? []) {
      const room = roomOf(object)!;
      game.state.locationId = room.id;
      playTurn(game, `examine ${game.world.objects[object]!.keywords[0]}`);
      expect(game.state.tally[`seen:${object}`], `${id}: examine ${object}`).toBeGreaterThan(0);
    }
  }
};

describe('every quest', () => {
  it('asks for kills and things that are in the world', () => {
    for (const quest of quests) {
      for (const stage of quest.stages) {
        const kinds = [...(stage.kill ?? []), ...Object.keys(stage.points?.worth ?? {})];
        for (const kind of kinds) expect(placed.has(kind), `${quest.id}: ${kind}`).toBe(true);
        for (const id of stage.seen ?? []) expect(roomOf(id), `${quest.id}: ${id}`).toBeDefined();
      }
    }
  });

  it.each(quests.map((quest) => [quest.id]))('%s can be finished and is paid once, at the altar', (id) => {
    const game = createGame({ seed: 3 });
    game.state.character.level = 20;
    game.state.character.hp = { current: 100000, max: 100000 };
    finish(game, id);
    game.state.locationId = ALTARS[0]!;
    playTurn(game, 'claim');
    expect(game.state.character.questsDone).toContain(id);
    expect(claimQuests(game.world as World, game.state)).toEqual([]);
  });
});

describe('hidden things', () => {
  it('can each be turned up in the room they are in', () => {
    const lost: string[] = [];
    for (const room of Object.values(world.locations)) {
      for (const id of room.objects.filter((each) => world.objects[each]?.hidden)) {
        const shown = room.objects.some((other) => Object.values(world.objects[other]?.reveals ?? {}).flat().includes(id));
        const anywhere = Object.values(world.objects).some((other) => Object.values(other.reveals ?? {}).flat().includes(id));
        if (anywhere && !shown) lost.push(`${id} in ${room.id}`);
      }
    }
    expect(lost).toEqual([]);
  });
});
