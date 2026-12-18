/**
 * Cuts the four pip-card sheets (3 columns × 3 rows) into 512×768 WebP cards under
 * public/images/cards/. The card borders are found from the sheet's #161618 gutter so the
 * cut keeps the whole border and drops the surrounding background.
 *
 *   node art/pip-cards/slice-pip-cards.mjs
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SHEETS = [
  ['01-spades-2-10.jpg', 'spades'],
  ['02-hearts-2-10.jpg', 'hearts'],
  ['03-diamonds-2-10.jpg', 'diamonds'],
  ['04-clubs-2-10.jpg', 'clubs'],
];
const RANKS = [2, 3, 4, 5, 6, 7, 8, 9, 10];
const SIZE = { width: 512, height: 768 };
const OUT = path.resolve('public/images/cards');
const HERE = path.resolve('art/pip-cards');

/** Runs of columns/rows that contain more than a few non-background pixels. */
function runs(counts, threshold = 5) {
  const found = [];
  let start = -1;
  for (let index = 0; index < counts.length; index += 1) {
    if (counts[index] > threshold && start < 0) start = index;
    else if (counts[index] <= threshold && start >= 0) {
      found.push([start, index - 1]);
      start = -1;
    }
  }
  if (start >= 0) found.push([start, counts.length - 1]);
  return found;
}

await mkdir(OUT, { recursive: true });
let made = 0;
for (const [file, suit] of SHEETS) {
  const sheet = path.join(HERE, file);
  const { data, info } = await sharp(sheet).blur(2).raw().toBuffer({ resolveWithObject: true });
  const xCounts = new Array(info.width).fill(0);
  const yCounts = new Array(info.height).fill(0);
  for (let y = 0; y < info.height; y += 1) {
    for (let x = 0; x < info.width; x += 1) {
      const at = (y * info.width + x) * info.channels;
      const far = Math.max(Math.abs(data[at] - 22), Math.abs(data[at + 1] - 22), Math.abs(data[at + 2] - 24));
      if (far > 18) {
        xCounts[x] += 1;
        yCounts[y] += 1;
      }
    }
  }
  const columns = runs(xCounts);
  const rows = runs(yCounts);
  if (columns.length !== 3 || rows.length !== 3) {
    throw new Error(`${file}: expected a 3×3 card grid, found ${columns.length}×${rows.length}`);
  }
  for (let row = 0; row < 3; row += 1) {
    for (let column = 0; column < 3; column += 1) {
      const [left, right] = columns[column];
      const [top, bottom] = rows[row];
      const rank = RANKS[row * 3 + column];
      await sharp(sheet)
        .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
        .resize(SIZE.width, SIZE.height, { fit: 'cover', position: 'centre' })
        .webp({ quality: 90 })
        .toFile(path.join(OUT, `${suit}-${rank}.webp`));
      made += 1;
    }
  }
}
console.log(`Cut ${made} pip cards into ${path.relative(process.cwd(), OUT)}`);
