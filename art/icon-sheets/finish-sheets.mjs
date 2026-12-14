import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const DIR = path.resolve('art/icon-sheets');
const RAW_DIR = path.join(DIR, '_raw');

// Greyscale ink/charcoal sketch base (echoing art/finish.mjs) + light translucent watercolor wash.
// White:  nearly pure greyscale charcoal sketch with just a whisper of warm tone on wood/brass.
// Blue:   greyscale sketch with delicate muted translucent watercolor tint on filigree & gems.
// Fabled: greyscale sketch with pale translucent icy-blue arcane watercolor wash on runes & wisps.
const WASH_PROFILES = {
  white:  { washStrength: 0.24, maxSat: 0.14, contrast: 1.06, grain: 0.032, chromaBlur: 1.8 },
  blue:   { washStrength: 0.40, maxSat: 0.24, contrast: 1.05, grain: 0.030, chromaBlur: 2.2 },
  fabled: { washStrength: 0.46, maxSat: 0.26, contrast: 1.05, grain: 0.028, chromaBlur: 2.4 },
};

function noise(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(value ^ (value >>> 15), value | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296 - 0.5;
  };
}

function rgbToHsl(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h /= 6;
  if (h < 0) h += 1;
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h * 6) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  const sector = Math.floor(h * 6) % 6;
  if (sector === 0) [r, g, b] = [c, x, 0];
  else if (sector === 1) [r, g, b] = [x, c, 0];
  else if (sector === 2) [r, g, b] = [0, c, x];
  else if (sector === 3) [r, g, b] = [0, x, c];
  else if (sector === 4) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [
    Math.max(0, Math.min(255, Math.round((r + m) * 255))),
    Math.max(0, Math.min(255, Math.round((g + m) * 255))),
    Math.max(0, Math.min(255, Math.round((b + m) * 255))),
  ];
}

async function processSheet(rawPath, outPath, rarity) {
  const cfg = WASH_PROFILES[rarity];

  // 1. Crisp ink/charcoal luminance layer (sharpened slightly for sketch linework)
  const { data: sharpData, info } = await sharp(rawPath)
    .sharpen({ sigma: 0.85, m1: 0.7, m2: 1.4 })
    .raw()
    .toBuffer({ resolveWithObject: true });

  // 2. Softly blurred color layer to simulate a translucent watercolor wash over ink linework
  const { data: washData } = await sharp(rawPath)
    .blur(cfg.chromaBlur)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const random = noise(width * 31 + height);
  const out = Buffer.alloc(sharpData.length);

  let sumSat = 0, count = 0;

  for (let i = 0; i < sharpData.length; i += channels) {
    // Perceived luminance from the crisp ink/linework buffer
    const r0 = sharpData[i] / 255;
    const g0 = sharpData[i + 1] / 255;
    const b0 = sharpData[i + 2] / 255;
    let lum = 0.299 * r0 + 0.587 * g0 + 0.114 * b0;

    // Gentle charcoal sketch contrast curve + capped paper highlights (like art/finish.mjs)
    lum = Math.min(1, Math.max(0, (lum - 0.5) * cfg.contrast + 0.5));
    lum = Math.min(0.93, lum);

    // Subtle charcoal/paper grain in midtones only; dark background stays clean
    const grain = random() * cfg.grain * 3.6 * Math.sqrt(Math.max(0, lum * (1 - lum)));
    const sketchLum = Math.min(0.93, Math.max(0, lum + grain));

    // Hue & saturation from the softly blurred watercolor layer
    const [h, sRaw] = rgbToHsl(
      washData[i] / 255,
      washData[i + 1] / 255,
      washData[i + 2] / 255
    );

    // Translucent wash: low-saturation areas become pure greyscale; accents retain a soft tint
    let finalHue = h;
    let tinted = Math.min(cfg.maxSat, sRaw * cfg.washStrength);
    if (rarity === 'fabled') {
      // Check unblurred pixel so thin glowing runes & wisps stay crisp and vivid
      const [hSharp, sSharp] = rgbToHsl(r0, g0, b0);
      const deg = hSharp * 360;
      let blueWeight = 0;
      if (deg >= 175 && deg <= 245 && sSharp > 0.10) {
        const hueW = deg < 190 ? (deg - 175) / 15 : deg > 230 ? (245 - deg) / 15 : 1;
        const satW = Math.min(1, (sSharp - 0.10) / 0.12);
        blueWeight = hueW * satW;
      }
      if (blueWeight > 0) {
        const blueSat = Math.min(0.82, sSharp * 2.4);
        tinted = tinted * (1 - blueWeight) + blueSat * blueWeight;
        finalHue = hSharp;
      }
    }
    // Keep very dark background nearly neutral charcoal
    const bgFade = sketchLum < 0.14 ? Math.max(0, (sketchLum - 0.06) / 0.08) : 1;
    const finalSat = tinted * bgFade;

    if (sketchLum >= 0.14) {
      sumSat += finalSat;
      count++;
    }

    const [r, g, b] = hslToRgb(finalHue, finalSat, sketchLum);
    out[i] = r;
    out[i + 1] = g;
    out[i + 2] = b;
    if (channels === 4) out[i + 3] = 255;
  }

  await sharp(out, { raw: { width, height, channels } })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(outPath + '.tmp');
  await fs.rename(outPath + '.tmp', outPath);

  console.log(
    path.basename(outPath).padEnd(32),
    `fgAvgSat -> ${(sumSat / Math.max(1, count)).toFixed(3)}`
  );
}

const filterArg = process.argv[2] || '';
const files = (await fs.readdir(RAW_DIR))
  .filter((f) => f.endsWith('.jpg') && (!filterArg || f.includes(filterArg)))
  .sort();
for (const f of files) {
  const rarity = f.includes('-white.') ? 'white' : f.includes('-blue.') ? 'blue' : f.includes('-fabled.') ? 'fabled' : null;
  if (!rarity) continue;
  await processSheet(path.join(RAW_DIR, f), path.join(DIR, f), rarity);
}
