// Puts cut frames side by side on the game's dark ground, to judge them. Usage: node contact.mjs out.png a.webp b.webp ...
import sharp from 'sharp';
const [out, ...files] = process.argv.slice(2);
const t = 256;
await sharp({ create: { width: t * files.length, height: t, channels: 4, background: '#14171c' } })
  .composite(await Promise.all(files.map(async (f, i) => ({ input: await sharp(f).resize(t, t).toBuffer(), left: i * t, top: 0 }))))
  .png().toFile(out);
