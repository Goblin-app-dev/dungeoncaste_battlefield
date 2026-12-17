#!/usr/bin/env node
/**
 * Puts pictures made in Gemini into the game, under the right names and with the same finish as the others.
 *
 *   node scripts/import-gemini.mjs            everything in art/inbox
 *   node scripts/import-gemini.mjs --check    say what would go where, and change nothing
 *
 * art/inbox holds one folder for each batch of docs/gemini-pictures.md, named places-1, portraits-3 and so on (or of
 * docs/gemini-pictures-to-level-*.md, named low-places-1, low-repaints-1), and
 * a folder called icons for the sheets of docs/gemini-icons.md. The names Gemini gives do not matter: the files are
 * taken in the order they were saved. A file whose whole name is a number, as in 4.png, is that one of the batch, so a
 * batch can be brought in before it is whole. Pictures already in the game are replaced.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';
import { finish } from '../art/finish.mjs';
import { ICONS, cutOut } from '../art/icons.mjs';
import { FRAMES } from '../art/style-v1.mjs';

const INBOX = 'art/inbox';
const check = process.argv.includes('--check');
const ICON_SHEETS = Math.ceil(Object.keys(ICONS).length / 9);

/** The names under each batch in the document, which is what the pictures were made from. */
const batches = new Map();
let heading;
const LISTS = ['docs/gemini-pictures.md', ...readdirSync('docs').filter((name) => name.startsWith('gemini-pictures-to-level-')).map((name) => `docs/${name}`)];
for (const line of LISTS.flatMap((list) => readFileSync(list, 'utf8').split(/\r?\n/))) {
  heading = line.match(/^### ((?:Low )?(?:Places|Portraits|Repaints)) (\d+)$/)?.slice(1).join('-').replace(' ', '-').toLowerCase() ?? heading;
  if (line.startsWith('Save as:')) batches.set(heading, [...line.matchAll(/`([^`]+)\.jpg`/g)].map((each) => each[1]));
}

/** Which file is which number, or nothing if that cannot be told. */
function inOrder(folder, size) {
  const files = readdirSync(folder).filter((name) => /\.(png|jpe?g|webp)$/i.test(name));
  const numbered = files.filter((name) => /^(sheet-)?\d+$/.test(parse(name).name));
  if (files.length && numbered.length === files.length) {
    const found = files.map((name) => [Number(parse(name).name.replace('sheet-', '')), join(folder, name)]);
    if (found.every(([number]) => number >= 1 && number <= size) && new Set(found.map(([number]) => number)).size === found.length) return found;
  } else if (numbered.length === 0 && files.length === size) {
    return files
      .map((name) => join(folder, name))
      .sort((a, b) => statSync(a).mtimeMs - statSync(b).mtimeMs)
      .map((path, index) => [index + 1, path]);
  }
  console.error(`${folder}: ${files.length} pictures for ${size} places. Add what is missing, or name each file by its number, as in 4.png.`);
  process.exitCode = 1;
  return [];
}

for (const name of existsSync(INBOX) ? readdirSync(INBOX) : []) {
  const folder = join(INBOX, name);
  if (!statSync(folder).isDirectory()) continue;
  if (name === 'icons') {
    for (const [sheet, path] of inOrder(folder, ICON_SHEETS)) {
      const { width, height } = await sharp(path).metadata();
      const cell = { width: Math.floor(width / 3), height: Math.floor(height / 3) };
      for (const [at, id] of Object.keys(ICONS).slice((sheet - 1) * 9, sheet * 9).entries()) {
        console.log(`${path} cell ${at + 1} -> items/dc_${id}.webp`);
        if (check) continue;
        const one = await sharp(path)
          .extract({ left: (at % 3) * cell.width, top: Math.floor(at / 3) * cell.height, ...cell })
          .png()
          .toBuffer();
        await cutOut(one, `public/images/items/dc_${id}.webp`);
      }
    }
    continue;
  }
  const batch = batches.get(name);
  if (!batch) {
    console.error(`${folder}: no batch of that name in ${LISTS.join(' or ')}.`);
    process.exitCode = 1;
    continue;
  }
  const kind = /(^|-)(places|repaints)-/.test(name) ? 'room' : 'mob';
  for (const [number, path] of inOrder(folder, batch.length)) {
    const id = batch[number - 1];
    console.log(`${path} -> ${id}.jpg`);
    if (check) continue;
    const { width, height } = FRAMES[kind];
    await finish(await sharp(path).resize(width, height, { fit: 'cover' }).toBuffer(), `public/images/${id}.jpg`, kind);
  }
}
