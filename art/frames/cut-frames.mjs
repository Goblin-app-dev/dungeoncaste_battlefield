// Trims Gemini's transparent frame drawings to a centred square and saves them for the game.
// Usage: node art/frames/cut-frames.mjs <in.png> <out.webp> [size]
import sharp from 'sharp';

const [src, out, sizeArg] = process.argv.slice(2);
const size = Number(sizeArg ?? 512);
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const alpha = (x, y) => data[(y * w + x) * 4 + 3];

let minX = w, minY = h, maxX = 0, maxY = 0;
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  if (alpha(x, y) > 40) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
}
// Centre on the hole, not the drawing: crowns and spikes must not push the portrait off-centre.
let cx = (minX + maxX) >> 1, cy = (minY + maxY) >> 1;
const reach = (x, y, dx, dy) => { let r = 1; while (alpha(x + dx * r, y + dy * r) <= 128 && r < w) r++; return r; };
for (let pass = 0; pass < 3; pass++) {
  const l = reach(cx, cy, -1, 0), r = reach(cx, cy, 1, 0), u = reach(cx, cy, 0, -1), d = reach(cx, cy, 0, 1);
  cx += (r - l) >> 1; cy += (d - u) >> 1;
}
const hole = Math.min(reach(cx, cy, 1, 0), reach(cx, cy, -1, 0), reach(cx, cy, 0, 1), reach(cx, cy, 0, -1));
const side = Math.round(2 * Math.max(cx - minX, maxX - cx, cy - minY, maxY - cy) * 1.02);

const left = cx - (side >> 1), top = cy - (side >> 1);
const cropL = Math.max(0, left), cropT = Math.max(0, top);
const piece = await sharp(src).ensureAlpha()
  .extract({ left: cropL, top: cropT, width: Math.min(w, left + side) - cropL, height: Math.min(h, top + side) - cropT })
  .png().toBuffer();
const square = await sharp({ create: { width: side, height: side, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: piece, left: cropL - left, top: cropT - top }]).png().toBuffer();
await sharp(square).resize(size, size).webp({ quality: 90, alphaQuality: 100 }).toFile(out);
console.log(out.split('/').pop(), `hole ${((2 * hole) / side * 100).toFixed(1)}%`);
