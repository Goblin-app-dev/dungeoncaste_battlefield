// Cuts the 3×2 draught sheets (tiers 1–6, left to right, top row first) into item icons.
// Every cell is cropped at the same scale, so a bigger bottle still looks bigger in the pack and the shop.
// The liquid tells the kind apart: red is health, blue is spirit, purple is twin.
// Usage: node art/draughts/cut-tier-sheets.mjs <out-dir> <sheet.jpeg>...
import sharp from 'sharp';

const [outDir, ...files] = process.argv.slice(2);
for (const file of files) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  let r = 0, b = 0;
  for (let i = 0; i < data.length; i += 3 * 7) {
    if (Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2]) > 60) { r += data[i]; b += data[i + 2]; }
  }
  const kind = r > b * 1.4 ? 'health' : r > b * 0.55 ? 'twin' : 'spirit';
  const cw = w / 3, ch = h / 2, side = Math.floor(Math.min(cw, ch));
  for (let tier = 0; tier < 6; tier++) {
    const col = tier % 3, row = Math.floor(tier / 3);
    const left = Math.round(col * cw + (cw - side) / 2), top = Math.round(row * ch + (ch - side) / 2);
    await sharp(file).extract({ left, top, width: side, height: side }).resize(128, 128).webp({ quality: 88 })
      .toFile(`${outDir}/draught-${kind}-${tier + 1}.webp`);
  }
  console.log(file.split('/').pop(), '->', kind);
}
