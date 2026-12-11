import sharp from 'sharp';

/**
 * The same darkroom for every picture. The model drifts a little from drawing to
 * drawing; this pulls each one to the same blacks, whites and overall darkness.
 * Part of style v1: changing a number here means finishing every picture again.
 */
export const FINISH_V1 = {
  room: { mean: 0.31, vignette: 0.35 },
  mob: { mean: 0.32, vignette: 0.4 },
  map: { mean: 0.42, vignette: 0.2 },
  blackPoint: 0.04, // share of pixels allowed to fall to pure black
  whitePoint: 0.995,
  white: 0.93, // paper is never brighter than this
  grain: 0.035,
  quality: 88,
};

/** Small fixed noise source, so finishing twice gives the same file. */
function noise(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(value ^ (value >>> 15), value | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296 - 0.5;
  };
}

function average(values) {
  let total = 0;
  for (const value of values) total += value;
  return total / values.length;
}

export async function finish(input, output, kind) {
  const look = FINISH_V1[kind];
  const { data, info } = await sharp(input)
    .removeAlpha()
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const tone = new Float32Array(width * height);
  for (let i = 0; i < tone.length; i += 1) tone[i] = data[i * channels] / 255;

  const sorted = Float32Array.from(tone).sort();
  const black = sorted[Math.floor(FINISH_V1.blackPoint * (sorted.length - 1))];
  const white = sorted[Math.floor(FINISH_V1.whitePoint * (sorted.length - 1))];
  const span = Math.max(0.05, white - black);
  for (let i = 0; i < tone.length; i += 1) {
    const x = (i % width) / width - 0.5;
    const y = Math.floor(i / width) / height - 0.5;
    const edge = Math.min(1, Math.max(0, (Math.hypot(x, y) * 2 - 0.55) / 0.85));
    tone[i] = Math.min(1, Math.max(0, (tone[i] - black) / span)) * (1 - look.vignette * edge);
  }

  // One curve, found by halving, that lands the picture on the target darkness.
  let low = 0.3;
  let high = 4;
  for (let step = 0; step < 24; step += 1) {
    const gamma = (low + high) / 2;
    if (average(tone.map((value) => value ** gamma)) * FINISH_V1.white > look.mean) low = gamma;
    else high = gamma;
  }
  const gamma = (low + high) / 2;

  const random = noise(width * 31 + height);
  const out = Buffer.alloc(tone.length);
  for (let i = 0; i < tone.length; i += 1) {
    const value = tone[i] ** gamma * FINISH_V1.white;
    // Grain sits in the greys; black stays black.
    const grain = random() * FINISH_V1.grain * 4 * Math.sqrt(value * (1 - value));
    out[i] = Math.round(Math.min(1, Math.max(0, value + grain)) * 255);
  }
  await sharp(out, { raw: { width, height, channels: 1 } })
    .jpeg({ quality: FINISH_V1.quality, mozjpeg: true })
    .toFile(output);
  return { gamma: Number(gamma.toFixed(2)) };
}
