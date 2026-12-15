import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('art/skill-icons');
const META_PATH = path.join(ROOT, 'metadata.json');
const OUT_DIR = path.resolve('public/images/skills');
const ICON_SIZE = 128;

const meta = JSON.parse(await fs.readFile(META_PATH, 'utf8'));
await fs.mkdir(OUT_DIR, { recursive: true });

let sliced = 0;
let pending = 0;

for (const sheet of meta.sheets) {
  const sheetAbs = path.resolve(sheet.file);
  const exists = sheet.status === 'generated' && await fs.access(sheetAbs).then(() => true).catch(() => false);
  if (!exists) {
    pending += sheet.skills.length;
    continue;
  }

  const info = await sharp(sheetAbs).metadata();
  const cols = sheet.grid.columns;
  const rows = sheet.grid.rows;
  const cellW = Math.floor(info.width / cols);
  const cellH = Math.floor(info.height / rows);
  const padTotal = Math.max(0, cellW - cellH);
  const padTop = Math.floor(padTotal / 2);
  const padBottom = padTotal - padTop;

  for (const skill of sheet.skills) {
    const left = (skill.col - 1) * cellW;
    const top = (skill.row - 1) * cellH;
    const outAbs = path.join(OUT_DIR, skill.file);

    let pipe = sharp(sheetAbs).extract({ left, top, width: cellW, height: cellH });
    if (padTotal > 0) {
      pipe = pipe.extend({ top: padTop, bottom: padBottom, left: 0, right: 0, extendWith: 'mirror' });
    }
    await pipe
      .resize(ICON_SIZE, ICON_SIZE, { kernel: sharp.kernel.lanczos3 })
      .webp({ quality: 90 })
      .toFile(outAbs);
    sliced++;
  }
}

console.log(`Sliced ${sliced} skill icons to ${OUT_DIR} (${pending} pending quota).`);
