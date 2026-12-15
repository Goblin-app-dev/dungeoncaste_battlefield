// Crops Gemini's draught bottles (drawn on a dark ground) to a square around the bottle for the board buttons.
// Each file is told apart by its liquid: red is health, blue is spirit, purple is twin.
// Usage: node art/draughts/cut-draughts.mjs <out-dir> <in.jpeg>...
import sharp from 'sharp';

const [outDir, ...files] = process.argv.slice(2);
for (const file of files) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const ground = [data[0], data[1], data[2]];
  let minX = w, minY = h, maxX = 0, maxY = 0, r = 0, g = 0, b = 0, n = 0;
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
    const i = (y * w + x) * 3;
    const far = Math.abs(data[i] - ground[0]) + Math.abs(data[i + 1] - ground[1]) + Math.abs(data[i + 2] - ground[2]);
    if (far < 60) continue;
    minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    const sat = Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2]);
    if (sat > 60) { r += data[i]; g += data[i + 1]; b += data[i + 2]; n++; }
  }
  [r, g, b] = [r / n, g / n, b / n];
  const kind = r > b * 1.4 ? 'health' : r > b * 0.55 ? 'twin' : 'spirit';
  const side = Math.min(w, h, Math.round(Math.max(maxX - minX, maxY - minY) * 1.12));
  const left = Math.max(0, Math.min(w - side, Math.round((minX + maxX - side) / 2)));
  const top = Math.max(0, Math.min(h - side, Math.round((minY + maxY - side) / 2)));
  await sharp(file).extract({ left, top, width: side, height: side }).resize(128, 128).webp({ quality: 88 }).toFile(`${outDir}/draught-${kind}.webp`);
  console.log(file.split('/').pop(), '->', kind, `rgb ${r | 0},${g | 0},${b | 0}`);
}
