import fs from 'node:fs';
import path from 'node:path';
import { world } from '../../src/data/world';
import { buildItems } from './builders/items';
import { buildMobSources } from './builders/mobs';
import { buildObjects } from './builders/objects';
import { buildLocations, buildWayIn, type LayoutOptions } from './builders/rooms';
import { parseJsonArea } from './parsers/json';
import type { ParsedArea } from './types';

const USAGE = 'Usage: npm run import-area -- <area.json> <hub room id>';

export function variablePrefix(area: ParsedArea): string {
  return area.id.replace(/-(.)/g, (_, letter: string) => letter.toUpperCase());
}

const json = (value: unknown) => JSON.stringify(value, null, 2);

const levelOf = (area: ParsedArea): number => area.level ?? Math.min(...area.mobs.map((mob) => mob.level), 50);

function generateAreaModule(area: ParsedArea, options: LayoutOptions): string {
  return `import type { Area } from '../../models/types';

/** ${area.name}. */
export const ${variablePrefix(area)}: Area = ${json({ title: area.name ?? area.id, levels: [levelOf(area), levelOf(area) + 3], level: levelOf(area), rooms: buildLocations(area, options), objects: buildObjects(area) })};
`;
}

/** The text of a master file with these added at the end of its list. */
function withEntries(text: string, area: ParsedArea, entries: unknown[]): string {
  if (entries.length === 0) return text;
  const end = text.search(/\r?\n\];/);
  if (end < 0) throw new Error('There is no list to add to.');
  const added = entries.map((entry) => `${json(entry)},`.replace(/^/gm, '  ')).join('\n');
  return `${text.slice(0, end)}\n\n  // ${area.name}.\n${added}${text.slice(end)}`;
}

/**
 * Writes src/data/areas/<area>.ts, adds its monsters, equipment and items to their
 * master files, and says what is left to do by hand. Never writes over an area.
 */
export function importArea([inputPath, hubRoomId]: string[], folder = path.join('src', 'data')): string {
  if (!inputPath || !hubRoomId) throw new Error(USAGE);
  const hub = world.locations[hubRoomId];
  if (!hub) throw new Error(`There is no room "${hubRoomId}" to reach the area from.`);

  const area = parseJsonArea(fs.readFileSync(inputPath, 'utf8'));
  const outPath = path.join(folder, 'areas', `${area.id}.ts`);
  if (fs.existsSync(outPath)) {
    throw new Error(`${outPath} is already there. Give the area another id, or delete it and what it added first.`);
  }

  const items = buildItems(area);
  const lists: [string, unknown[]][] = [
    ['mobs.ts', buildMobSources(area)],
    ['equipment.ts', items.filter((item) => item.slot)],
    ['items.ts', items.filter((item) => !item.slot)],
  ];
  // East of everything else, so no two rooms share a place on the map.
  const west = Math.max(...Object.values(world.locations).map((room) => room.map?.x ?? 0)) + 2;
  // Everything is worked out before anything is written.
  const module = generateAreaModule(area, { hubRoomId, hubName: hub.name, west });
  const changed = lists.map(([name, entries]) => {
    const file = path.join(folder, name);
    const text = fs.readFileSync(file, 'utf8');
    for (const { id } of entries as { id: string }[]) {
      if (text.includes(`"${id}"`)) throw new Error(`${file} already has "${id}". Take out what was added before.`);
    }
    return [file, withEntries(text, area, entries)] as const;
  });
  fs.writeFileSync(outPath, module, { flag: 'wx' });
  for (const [file, text] of changed) fs.writeFileSync(file, text);

  return [
    `Wrote ${outPath}: ${area.rooms.length} rooms.`,
    `Added ${lists.map(([name, entries]) => `${entries.length} to ${name}`).join(', ')}.`,
    'Still to do by hand:',
    `- Add ${variablePrefix(area)} to the list in src/data/areas/index.ts.`,
    `- Add this to the exits of "${hubRoomId}", or nobody can get in:`,
    json(buildWayIn(area)),
    '- Run the tests. They check the looks, and name anything else the area lacks.',
  ].join('\n');
}
