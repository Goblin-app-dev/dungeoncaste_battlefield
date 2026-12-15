#!/usr/bin/env node
/**
 * Writes docs/gemini-pictures.md: every missing room and portrait as text to paste into Gemini.
 *
 *   node scripts/art-list.mjs && node scripts/gemini-pictures.mjs
 *
 * The style is the locked one in art/style-v1.mjs, so pictures made there and here belong to the same book.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { FINISH, FRAMES, MEDIUM, MOOD } from '../art/style-v1.mjs';

const BATCH = 10;
const missing = Object.entries(JSON.parse(readFileSync('art/missing.json', 'utf8')));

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
    parts.push(`### ${heading} ${at / BATCH + 1}\n\n\`\`\`text\n${scenes.join('\n')}\n\`\`\`\n\nSave as: ${names}\n`);
  }
  return parts.join('\n');
};

const wide = missing.filter(([, each]) => each.kind === 'room');
const square = missing.filter(([, each]) => each.kind !== 'room');
const block = (text) => `\`\`\`text\n${text}\n\`\`\`\n`;
writeFileSync(
  'docs/gemini-pictures.md',
  `# Rooms and portraits to make in Gemini

Written by \`node scripts/gemini-pictures.mjs\`: do not edit it by hand. ${wide.length} places and ${square.length} portraits are missing.

1. Start a new chat and attach \`public/images/rooms/chapel.jpg\` and \`public/images/mobs/ghoul.jpg\`, the two approved pictures.
2. Paste the opening text for places or for portraits.
3. Paste one batch, and say "next" until it is done. Start a new chat for each batch, so that the style does not drift.
4. Save the batch into a folder of its own in \`art/inbox\`, named as the batch is: \`places-1\`, \`portraits-3\`. The names Gemini gives do not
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

${batches('Portraits', square)}`,
);
console.log(`${wide.length} places, ${square.length} portraits`);
