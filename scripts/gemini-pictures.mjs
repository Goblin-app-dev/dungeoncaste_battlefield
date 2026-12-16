#!/usr/bin/env node
/**
 * Writes docs/gemini-pictures.md: every missing room and portrait as text to paste into Gemini.
 *
 *   node scripts/art-list.mjs && node scripts/gemini-pictures.mjs
 *   node scripts/gemini-pictures.mjs --to-level 10    only the areas that start at level 10 or lower, with their repaints,
 *                                                     into docs/gemini-pictures-to-level-10.md (batches named low-…)
 *
 * The style is the locked one in art/style-v1.mjs, so pictures made there and here belong to the same book.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';
import { REPAINT } from '../art/briefs.mjs';
import { SUBJECTS } from '../art/subjects.mjs';
import { FINISH, FRAMES, MEDIUM, MOOD } from '../art/style-v1.mjs';

const BATCH = 10;
const flag = process.argv.indexOf('--to-level');
const upTo = flag > 0 ? Number(process.argv[flag + 1]) : undefined;
/** Batch names and the file the importer reads them from. A filtered list has its own, so the full one keeps its batches. */
const prefix = upTo ? 'Low ' : '';
const file = upTo ? `docs/gemini-pictures-to-level-${upTo}.md` : 'docs/gemini-pictures.md';
/** The two approved pictures every chat is given: the style is matched to them, so they are never repainted. */
const SAMPLES = ['chapel', 'ghoul'];

/** The area of every room, monster and person, for the filtered list. */
async function areaOfEach() {
  const server = await createServer({ cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
  try {
    const { areas } = await server.ssrLoadModule('/src/data/areas/index.ts');
    const { world } = await server.ssrLoadModule('/src/data/world.ts');
    const { kindOf } = await server.ssrLoadModule('/src/engine/foes.ts');
    const found = new Map();
    for (const area of areas.filter((each) => each.levels[0] <= upTo)) {
      for (const room of area.rooms) {
        const place = world.locations[room.id];
        found.set(`rooms/${room.id}`, area.title);
        for (const mob of place.mobs ?? []) found.set(`mobs/${kindOf(mob)}`, area.title);
        for (const id of place.objects) if (world.objects[id]?.kind === 'npc') found.set(`people/${id}`, area.title);
      }
    }
    return found;
  } finally {
    await server.close();
  }
}

const areaOf = upTo ? await areaOfEach() : undefined;
/** Grouped by area, so one chat draws one place. */
const order = (entries) => (areaOf ? entries.filter(([path]) => areaOf.has(path)).sort(([a], [b]) => areaOf.get(a).localeCompare(areaOf.get(b))) : entries);
const missing = order(Object.entries(JSON.parse(readFileSync('art/missing.json', 'utf8'))));

/** Rooms drawn before their text changed: their subject, or else what they show now from docs/art-needed.md. */
const repaints = upTo
  ? Object.keys(REPAINT)
      .filter((id) => !SAMPLES.includes(id) && areaOf.has(`rooms/${id}`))
      .map((id) => {
        const line = readFileSync('docs/art-needed.md', 'utf8').split('\n').find((each) => each.startsWith(`- \`${id}.jpg\``));
        return [`rooms/${id}`, { kind: 'room', scene: SUBJECTS[id]?.scene ?? line?.split(' Now: ')[1] ?? REPAINT[id] }];
      })
  : [];

const opening = (what, shape, camera, more) => `I need ${what} for a dark fantasy game, one image for each numbered scene I give you. The two attached pictures are from the same game. Match their drawing style exactly: the same charcoal, the same roughness, the same light. Do not copy what they show.

STYLE: ${MEDIUM}
CAMERA: ${camera}
MOOD: ${MOOD}
FINISH: ${FINISH}

RULES
- Shape: ${shape}.
- No colour at all. No text, numbers, signatures, borders or watermarks.
- Each scene is one separate image, never a grid or a collage.
${more}
I will paste a list of scenes. Make only number 1, then wait. Each time I say "next", make the following number in the same style.`;

const rooms = opening(
  'wide pictures of places',
  'very wide, 21:9. Keep everything that matters away from the top and bottom edges, which are trimmed a little',
  FRAMES.room.camera,
  '- No people, creatures or bodies, unless the scene names them.\n- "You" in a scene is the viewer, who is never seen.\n',
);
const faces = opening(
  'portraits of monsters and people',
  'square, 1:1',
  FRAMES.mob.camera,
  '- One figure only, unless the scene says otherwise.\n- If a scene says the whole creature must be seen, show all of it with space around it.\n',
);

const batches = (heading, entries) => {
  const parts = [];
  for (let at = 0; at < entries.length; at += BATCH) {
    const some = entries.slice(at, at + BATCH);
    const scenes = some.map(([, each], i) => {
      const whole = each.frame === 'whole' ? ' The whole creature must be seen.' : '';
      return `${i + 1}. ${each.scene}${whole}`;
    });
    const names = some.map(([path], i) => `${i + 1} \`${path}.jpg\``).join(' · ');
    parts.push(`### ${prefix}${heading} ${at / BATCH + 1}\n\n\`\`\`text\n${scenes.join('\n')}\n\`\`\`\n\nSave as: ${names}\n`);
  }
  return parts.join('\n');
};

const wide = missing.filter(([, each]) => each.kind === 'room');
const square = missing.filter(([, each]) => each.kind !== 'room');
const block = (text) => `\`\`\`text\n${text}\n\`\`\`\n`;
const folder = (kind) => `\`${prefix.trim().toLowerCase()}${prefix ? '-' : ''}${kind}-1\``;
writeFileSync(
  file,
  `# Rooms and portraits to make in Gemini${upTo ? `, for the areas up to level ${upTo}` : ''}

Written by \`node scripts/gemini-pictures.mjs${upTo ? ` --to-level ${upTo}` : ''}\`: do not edit it by hand. ${wide.length} places and ${square.length} portraits are missing${repaints.length ? `, and ${repaints.length} places were drawn before their text changed` : ''}.${upTo ? `
Areas: ${[...new Set(areaOf.values())].join(', ')}. Each batch keeps to one area where it can.` : ''}

1. Start a new chat and attach \`public/images/rooms/chapel.jpg\` and \`public/images/mobs/ghoul.jpg\`, the two approved pictures.
2. Paste the opening text for places or for portraits.
3. Paste one batch, and say "next" until it is done. Start a new chat for each batch, so that the style does not drift.
4. Save the batch into a folder of its own in \`art/inbox\`, named as the batch is: ${folder('places')}, ${folder('portraits')}. The names Gemini gives do not
   matter, only that the pictures are saved in order. To redo one, or bring in part of a batch, name files by number, as in \`4.png\`.
5. \`node scripts/import-gemini.mjs\` puts them in the game under the names listed below each batch. Do not write this list
   again until the pictures made from it are in, because the batches would no longer match.

## Opening text for places

${block(rooms)}
## Opening text for portraits

${block(faces)}
## Places

${batches('Places', wide)}
## Portraits

${batches('Portraits', square)}${repaints.length ? `
## Places to draw again

Use the opening text for places. Each replaces a picture already in the game.

${batches('Repaints', repaints)}` : ''}`,
);
console.log(`${file}: ${wide.length} places, ${square.length} portraits, ${repaints.length} to draw again`);
