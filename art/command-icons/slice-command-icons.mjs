/**
 * Cuts the three command icon sheets (4 columns; 3 rows for the core sheets, 2 for the extra sheet)
 * into 128×128 WebP icons under public/images/commands/. Sheet 2's last occupied cell is the Roar of
 * Defiance skill and goes to public/images/skills/ instead. Each cell is trimmed to its drawing,
 * centred on the sheet's own dark ground and scaled, so every icon fills its square the same way.
 *
 *   node art/command-icons/slice-command-icons.mjs
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SHEETS = [
  {
    file: '01-commands-core.jpg',
    rows: 3,
    icons: [
      ['look', 'commands'],
      ['scan', 'commands'],
      ['read', 'commands'],
      ['areas', 'commands'],
      ['attack', 'commands'],
      ['affects', 'commands'],
      ['open', 'commands'],
      ['pick', 'commands'],
      ['rest', 'commands'],
      ['drink', 'commands'],
      ['shop-list', 'commands'],
      ['get-all', 'commands'],
    ],
  },
  {
    file: '02-commands-rest-and-roar.jpg',
    rows: 3,
    icons: [
      ['search', 'commands'],
      ['recall', 'commands'],
      ['meditate', 'commands'],
      ['stand', 'commands'],
      ['exit', 'commands'],
      ['stealth', 'commands'],
      ['pull', 'commands'],
      ['offer', 'commands'],
      ['talk', 'commands'],
      ['group', 'commands'],
      ['roar-of-defiance', 'skills'],
    ],
  },
  {
    file: '03-commands-extra7.jpg',
    rows: 2,
    icons: [
      ['listen', 'commands'],
      ['disarm', 'commands'],
      ['force', 'commands'],
      ['equip', 'commands'],
      ['eat', 'commands'],
      ['dig', 'commands'],
      ['cut', 'commands'],
    ],
  },
];
const SIZE = 128;
const OUT = path.resolve('public/images/commands');
const SKILL_OUT = path.resolve('public/images/skills');
const HERE = path.resolve('art/command-icons');

await mkdir(OUT, { recursive: true });
await mkdir(SKILL_OUT, { recursive: true });
let made = 0;
for (const { file, rows, icons } of SHEETS) {
  const sheet = path.join(HERE, file);
  const { width, height } = await sharp(sheet).metadata();
  const cellW = Math.floor(width / 4);
  const cellH = Math.floor(height / rows);
  // The ground colour, from a corner.
  const { data } = await sharp(sheet).extract({ left: 4, top: 4, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  const ground = { r: data[0], g: data[1], b: data[2], alpha: 1 };
  for (const [index, [name, folder]] of icons.entries()) {
    const left = (index % 4) * cellW;
    const top = Math.floor(index / 4) * cellH;
    // Where the drawing is: pixels well away from the ground once the paper grain is blurred out,
    // taken between the 1st and 99th percentile so a stray speck cannot stretch the box.
    const { data: px, info } = await sharp(sheet)
      .extract({ left, top, width: cellW, height: cellH })
      .blur(3)
      .raw()
      .toBuffer({ resolveWithObject: true });
    const xs = [];
    const ys = [];
    for (let y = 0; y < info.height; y += 2) {
      for (let x = 0; x < info.width; x += 2) {
        const at = (y * info.width + x) * info.channels;
        const far = Math.max(Math.abs(px[at] - ground.r), Math.abs(px[at + 1] - ground.g), Math.abs(px[at + 2] - ground.b));
        if (far > 28) {
          xs.push(x);
          ys.push(y);
        }
      }
    }
    xs.sort((p, q) => p - q);
    ys.sort((p, q) => p - q);
    const pick = (list, share) => list[Math.min(list.length - 1, Math.floor(list.length * share))];
    const [x0, x1, y0, y1] = [pick(xs, 0.01), pick(xs, 0.99), pick(ys, 0.01), pick(ys, 0.99)];
    const side = Math.min(Math.round(Math.max(x1 - x0, y1 - y0) * 1.1), width, height);
    const cx = left + (x0 + x1) / 2;
    const cy = top + (y0 + y1) / 2;
    const cropLeft = Math.max(0, Math.min(width - side, Math.round(cx - side / 2)));
    const cropTop = Math.max(0, Math.min(height - side, Math.round(cy - side / 2)));
    const out = folder === 'skills' ? SKILL_OUT : OUT;
    await sharp(sheet)
      .extract({ left: cropLeft, top: cropTop, width: side, height: side })
      .resize(SIZE, SIZE)
      .webp({ quality: 88 })
      .toFile(path.join(out, `${name}.webp`));
    made += 1;
  }
}
console.log(`Cut ${made} icons into ${path.relative(process.cwd(), OUT)} and ${path.relative(process.cwd(), SKILL_OUT)}`);
