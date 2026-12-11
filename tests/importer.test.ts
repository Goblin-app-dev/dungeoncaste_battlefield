import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { importArea } from '../scripts/importer/main';
import { buildItems } from '../scripts/importer/builders/items';
import { buildMobSources } from '../scripts/importer/builders/mobs';
import { buildObjects } from '../scripts/importer/builders/objects';
import { buildLocations, buildWayIn } from '../scripts/importer/builders/rooms';
import { parseJsonArea } from '../scripts/importer/parsers/json';
import type { ParsedArea } from '../scripts/importer/types';
import { worldInput } from '../src/data/world';
import { makeMob, miniatureOf } from '../src/engine/foes';
import { pointsAt } from '../src/models/stats';
import { playTurn } from '../src/engine/game';
import { createGameState } from '../src/engine/state';
import { defineWorld, validateWorld } from '../src/models/world';

const SAMPLE_AREA = JSON.stringify({
  id: 'goblin-caves',
  name: 'Goblin Caves',
  entryVnum: '100',
  rooms: [
    {
      vnum: '100',
      name: 'Cave Mouth',
      description: 'A damp limestone arch leads into the dark.',
      exits: [
        { direction: 'north', toVnum: '101', doorName: 'iron gate', keyVnum: '302' },
        { direction: 'up', toVnum: '102' },
      ],
      objectVnums: ['302'],
      mobVnums: ['200'],
    },
    {
      vnum: '101',
      name: 'Torchlit Gallery',
      description: 'Sooty torches flicker along rough-hewn walls.',
      exits: [{ direction: 'south', toVnum: '100' }],
      mobVnums: ['201'],
    },
    {
      vnum: '102',
      name: 'Narrow Ledge',
      description: 'A ledge above the arch.',
      exits: [{ direction: 'down', toVnum: '100' }],
    },
  ],
  mobs: [
    {
      vnum: '200',
      name: 'A Goblin Sentry',
      shortName: 'goblin',
      keywords: ['goblin', 'sentry'],
      description: 'A wiry goblin clutching a notched spear. It has not slept. It smells of smoke.',
      level: 2,
      archetype: 'skirmisher',
      specials: ['bite'],
      lootVnums: ['300'],
    },
    {
      vnum: '201',
      name: 'The Goblin Chieftain',
      shortName: 'chieftain',
      keywords: ['goblin', 'chieftain'],
      description: 'A scarred goblin wearing a battered iron helm.',
      level: 5,
      archetype: 'brute',
      specials: ['bash', 'frenzy'],
      lootVnums: ['301'],
    },
  ],
  items: [
    {
      vnum: '300',
      name: 'Notched Spear',
      shortName: 'spear',
      keywords: ['spear', 'weapon'],
      description: 'A short iron-tipped spear.',
      wearFlags: ['wield'],
      level: 2,
    },
    {
      vnum: '301',
      name: 'Battered Iron Helm',
      shortName: 'helm',
      keywords: ['helm', 'iron'],
      description: 'Dented iron that still turns a blow.',
      wearFlags: ['head'],
      level: 5,
    },
    {
      vnum: '302',
      name: 'Iron Key',
      shortName: 'iron key',
      keywords: ['key', 'iron key'],
      description: 'A heavy key.',
    },
  ],
});

describe('MUD area import pipeline', () => {
  it('builds valid locations, mobs with the points of their level, and expanded-slot equipment', () => {
    const area = parseJsonArea(SAMPLE_AREA);
    const locations = buildLocations(area, { hubRoomId: 'graveyard-road', origin: [20, 20] });
    const items = buildItems(area);
    const mobSources = buildMobSources(area);
    const mobs = mobSources.map(makeMob);

    expect(locations).toHaveLength(3);
    expect(locations[0]!.map).toEqual({ x: 20, y: 20 });
    expect(locations[1]!.map).toEqual({ x: 20, y: 19 });
    expect(locations[0]!.exits.some((e) => e.to === 'graveyard-road')).toBe(true);

    for (const src of mobSources) {
      expect(Object.values(src.attributes).reduce((sum, score) => sum + score, 0)).toBe(pointsAt(src.level));
    }
    expect(mobs[0]!.shortLook).toBe('A wiry goblin clutching a notched spear. It has not slept.');
    expect(mobs[1]!.shortLook).toBe('A scarred goblin wearing a battered iron helm. The Goblin Chieftain is here.');
    expect(mobs[1]!.rank).toBe('normal');

    expect(items[0]!.slot).toBe('weapon');
    expect(items[0]!.level).toBeGreaterThan(0);
    expect(items[1]!.slot).toBe('head');
    expect(items[1]!.damage).toBeUndefined();
  });

  it('makes an area that can be entered, with a locked door that holds', () => {
    const area = parseJsonArea(SAMPLE_AREA);
    const mobs = buildMobSources(area).map((mob) => ({ ...makeMob(mob), hostility: 'peaceful' as const }));
    const caves = defineWorld({
      ...worldInput,
      locations: [
        ...worldInput.locations.map((room) =>
          room.id === 'graveyard-road' ? { ...room, mobs: [], exits: [...room.exits, buildWayIn(area)] } : room,
        ),
        ...buildLocations(area, { hubRoomId: 'graveyard-road', west: 20 }),
      ],
      objects: [...worldInput.objects, ...buildObjects(area)],
      items: [...(worldInput.items ?? []), ...buildItems(area), ...mobs.map(miniatureOf)],
      mobs: [...(worldInput.mobs ?? []), ...mobs],
    });
    expect(validateWorld(caves)).toEqual([]);

    const game = { world: caves, state: createGameState(caves, { seed: 1 }) };
    const at = (input: string) => {
      playTurn(game, input);
      return game.state.locationId;
    };
    game.state.locationId = 'graveyard-road';
    expect(at('go goblin caves')).toBe('goblin-caves-100');
    expect(at('north')).toBe('goblin-caves-100');
    expect(at('up')).toBe('goblin-caves-102');
    expect(at('down')).toBe('goblin-caves-100');
    playTurn(game, 'take iron key');
    expect(at('north')).toBe('goblin-caves-101');
    expect(at('south')).toBe('goblin-caves-100');
    expect(at('out')).toBe('graveyard-road');
  });

  it('gives every room its own place, even one the entry does not lead to', () => {
    const area = parseJsonArea(SAMPLE_AREA);
    area.rooms.push({ vnum: '103', name: 'Lost Cell', description: 'No way here.', exits: [] });
    const places = buildLocations(area, { west: 30 }).map(({ map }) => map!);
    expect(new Set(places.map(({ x, y }) => `${x},${y}`)).size).toBe(4);
    expect(Math.min(...places.map(({ x }) => x))).toBe(30);
  });

  it('refuses a file that names what is not there, or an id that is not a plain name', () => {
    const broken = (change: (area: ParsedArea) => void) => () => {
      const area = JSON.parse(SAMPLE_AREA) as ParsedArea;
      change(area);
      parseJsonArea(JSON.stringify(area));
    };
    expect(broken((area) => (area.id = '../world'))).toThrow('the id "../world"');
    expect(broken((area) => area.items.pop())).toThrow('there is no item 302');
    expect(broken((area) => (area.mobs[0]!.lootVnums = ['999']))).toThrow('mob 200: there is no item 999');
  });

  it('adds to the master files, and never writes over an area', () => {
    const folder = mkdtempSync(join(tmpdir(), 'area-'));
    const file = join(folder, 'area.json');
    try {
      writeFileSync(file, SAMPLE_AREA);
      mkdirSync(join(folder, 'areas'));
      for (const list of ['mobs', 'equipment', 'items']) copyFileSync(`src/data/${list}.ts`, join(folder, `${list}.ts`));
      expect(importArea([file, 'graveyard-road'], folder)).toContain('Add goblinCaves to the list');
      const added = (list: string) => readFileSync(join(folder, `${list}.ts`), 'utf8').split('// Goblin Caves.')[1];
      expect(added('mobs')).toContain('"id": "goblin-caves-200"');
      expect(added('equipment')).toContain('"slot": "weapon"');
      expect(added('items')).toContain('"id": "goblin-caves-302"');
      writeFileSync(join(folder, 'areas', 'goblin-caves.ts'), 'mine');
      expect(() => importArea([file, 'graveyard-road'], folder)).toThrow('already there');
      expect(readFileSync(join(folder, 'areas', 'goblin-caves.ts'), 'utf8')).toBe('mine');
      expect(() => importArea([file, 'nowhere'], folder)).toThrow('no room "nowhere"');
    } finally {
      rmSync(folder, { recursive: true });
    }
  });
});
