#!/usr/bin/env node
/**
 * Draws item icons on this computer, in the painted style of the others in public/images/items.
 *
 *   node scripts/draw-icons.mjs                 draw every icon below that the game lacks
 *   node scripts/draw-icons.mjs plate-cuisses   draw these again
 *   node scripts/draw-icons.mjs jeans --seed 3  the same, from another seed
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { ENGINE } from '../art/style-v1.mjs';

const HOME = process.env.ART_ENGINE ?? join(homedir(), 'Documents', 'watchtower-art-engine');
const RAW = join(HOME, 'raw', 'icons');
const OUT = 'public/images/items';
const SIZE = 384;

const STYLE = [
  'Fantasy role-playing game inventory icon, hand-painted digital illustration with rich colour, crisp highlights, soft shading and a thin dark outline.',
  'One item alone, centred, the whole of it in view, on a plain flat pure white background. No person, no text, no shadow on the ground.',
];
const LEGS = 'Nobody is wearing them and there are no shoes, no boots and no feet.';

const ICONS = {
  'leg-leather': `A pair of empty brown leather trousers with stitched seams, laced at the waist, both legs hanging straight down. ${LEGS}`,
  'leg-dark-leather': `A pair of empty black oiled leather trousers with small buckled straps round the thighs, both legs hanging straight down. ${LEGS}`,
  'leg-cloth': `A pair of empty loose grey-green woollen trousers with a drawstring waist and patched knees. ${LEGS}`,
  'leg-silk': `A pair of empty flowing deep purple silk trousers, gathered at the ankle, with a gold sash at the waist. ${LEGS}`,
  'leg-studded': `A pair of empty dark brown leather trousers covered in rows of round steel studs, with a wide belt. ${LEGS}`,
  'leg-scale': `A pair of empty trousers made of overlapping bronze and steel metal scales, with a leather belt. ${LEGS}`,
  'leg-jeans': `A pair of empty worn blue denim jeans, pale at the knees. ${LEGS}`,
  'leg-cuisses': `A pair of empty polished steel plate armour thigh guards joined to round knee plates, hanging from a leather belt. They end at the knee. ${LEGS}`,
  'leg-greaves': `Two curved iron shin guards side by side, seen from the front, each a single tall plate with a pointed knee and leather straps behind. They end at the ankle. ${LEGS}`,
  'leg-dark-greaves': `Two curved shin guards of glossy black volcanic glass side by side, seen from the front, with sharp edges and leather straps behind. They end at the ankle. ${LEGS}`,
  'leg-stone-greaves': `Two thick curved shin guards carved from rough grey stone side by side, seen from the front, with bronze rivets and leather straps behind. They end at the ankle. ${LEGS}`,
  'leg-bands': 'Two wide shining platinum bands, each an open ring made to go round a thigh, engraved with a single eye.',
  'boot-riding': 'A pair of tall black leather riding boots with low heels and small steel spurs.',
  'boot-hide': 'A pair of crude boots of thick warty green-grey troll hide, sewn with heavy cord.',
  'boot-slippers': 'A pair of soft black satin slippers with pointed toes, each trimmed with a row of small silver bells.',
  'boot-snakeskin': 'A pair of tall supple boots made of pale grey snakeskin, with a fine pattern of scales.',
  'boot-soft': 'A pair of soft low ankle boots of grey felt and brown suede, with thick quiet felt soles and a drawstring.',
  'shoe-athletic': 'A pair of scuffed modern white and red running shoes with laces.',
  'head-doll-mask': 'A cracked white porcelain doll face mask with rosy painted cheeks, black empty eye holes and leather straps at the sides.',
  'weapon-spear': 'A plain spear with a long ash shaft and a broad leaf-shaped steel head, lying diagonally from corner to corner.',
  'weapon-crossbow': 'A wooden crossbow with a steel bow, a taut string and an iron trigger, seen from above at an angle.',
  'body-t-shirt': 'A plain faded grey cotton T-shirt with a washed-out print on the chest.',
  'weapon-astral-stiletto': 'A slender stiletto dagger with a needle blade of dark violet glass, one bright white star glowing inside the blade, and a silver hilt.',
  'body-half-cuirass': 'The left half of a steel breastplate with leather straps where the right half should be, and a row of bottle tops pinned on it like medals.',
  'ring-pearl': 'A finger ring of tarnished silver holding one large lustrous grey pearl.',
  'head-driftwood': 'A crude helmet built of weathered grey driftwood staves held by riveted iron bands, with a little green weed on it.',
  'body-troll-hide': 'A chest armour of layered plates of warty dark green troll hide riveted over blackened iron.',
  'head-chitin': 'A helmet made of a bleached white beetle shell welded to cold grey iron, with small blue sparks along the seam.',
  'hands-brass': 'A pair of brass clockwork gauntlets with jointed fingers, with open gears and wound springs on the backs.',
  'trinket-chronometer': 'A heavy brass pocket watch with its lid open, a white dial with black hands and no writing, and a short brass chain.',
  'body-chitin': 'A chest armour of dense chalk-white bone plates, overlapping like the shell of a cave insect.',
  'ring-eye': 'A finger ring of smooth pale bone set with one huge glossy black glass lens like an eye.',
  'head-trench': 'A dull grey steel First World War helmet with a wide flat brim, dented and scratched, with a muddy leather chin strap.',
  'ranged-rifle': 'A bolt-action rifle of walnut wood and grey steel with a long bayonet fixed at the muzzle, spattered with mud, lying diagonally from corner to corner.',
  'body-trench-plate': 'A First World War body armour of thick overlapping blackened steel plates, a breast plate with three hinged plates below it.',
  'trinket-iron-medal': 'A blackened iron military medal, a round wreath with crossed rifles, hanging from a worn striped ribbon.',
  'body-frost-plate': 'A massive steel breastplate of pale blue frozen iron, rimed with frost and hung with small icicles.',
  'weapon-frost-maul': 'A colossal two-handed war hammer with an iron-banded head of solid blue ice, rimed with frost.',
  'waist-silk-sash': 'A long sash belt of shiny deep red silk, tied in a knot, with tasselled ends.',
  'neck-leather-gorget': 'A brown leather neck guard collar with stitched edges and a brass buckle.',
  'boot-studded': 'A pair of dark brown leather ankle boots covered in round steel studs.',
};

/** Clears the white around the drawing, and any wide patch of pure white it encloses, such as a gap between legs. */
async function cutOut(input, output) {
  const { data, info } = await sharp(input).removeAlpha().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const paleness = (at) => Math.min(data[at * 4], data[at * 4 + 1], data[at * 4 + 2]);
  const seen = new Uint8Array(width * height);
  const queue = [];
  const visit = (x, y) => {
    const at = y * width + x;
    if (x < 0 || y < 0 || x >= width || y >= height || seen[at] || paleness(at) < 200) return;
    seen[at] = 1;
    queue.push(at);
  };
  for (let x = 0; x < width; x += 1) visit(x, 0), visit(x, height - 1);
  for (let y = 0; y < height; y += 1) visit(0, y), visit(width - 1, y);
  // A highlight is small or not quite white; a patch this wide is the page showing through.
  const looked = new Uint8Array(width * height);
  for (let start = 0; start < width * height; start += 1) {
    if (looked[start] || paleness(start) < 250) continue;
    looked[start] = 1;
    const patch = [start];
    for (let i = 0; i < patch.length; i += 1) {
      const x = patch[i] % width;
      const beside = [patch[i] - width, patch[i] + width, x > 0 ? patch[i] - 1 : -1, x < width - 1 ? patch[i] + 1 : -1];
      for (const at of beside) {
        if (at < 0 || at >= width * height || looked[at] || paleness(at) < 250) continue;
        looked[at] = 1;
        patch.push(at);
      }
    }
    if (patch.length >= 200) visit(start % width, Math.floor(start / width));
  }
  while (queue.length) {
    const at = queue.pop();
    // Fades out over the last of the edge, so no pale rim is left.
    data[at * 4 + 3] = Math.round((255 * Math.max(0, 235 - paleness(at))) / 35);
    const x = at % width;
    const y = (at - x) / width;
    visit(x + 1, y), visit(x - 1, y), visit(x, y + 1), visit(x, y - 1);
  }
  const cut = await sharp(data, { raw: { width, height, channels: 4 } }).png().toBuffer();
  const trimmed = await sharp(cut).trim({ background: '#00000000', threshold: 20 }).toBuffer();
  await sharp(trimmed)
    .resize(116, 116, { fit: 'contain', background: '#00000000' })
    .extend({ top: 6, bottom: 6, left: 6, right: 6, background: '#00000000' })
    .webp({ quality: 88 })
    .toFile(output);
}

const args = process.argv.slice(2);
const named = args.filter((arg) => arg in ICONS);
const seed = args.includes('--seed') ? args[args.indexOf('--seed') + 1] : '1';
const file = (id) => join(OUT, `dc_${id}.webp`);
await mkdir(RAW, { recursive: true });
for (const id of named.length ? named : Object.keys(ICONS).filter((each) => !existsSync(file(each)))) {
  const raw = join(RAW, `${id}-${seed}.png`);
  if (!existsSync(raw)) {
    const { status, stderr } = spawnSync(
      join(HOME, ENGINE.program.file),
      [
        ...Object.entries(ENGINE.files).flatMap(([flag, name]) => [flag, join(HOME, name)]),
        ...Object.entries(ENGINE.settings).flatMap(([flag, value]) => [flag, String(value)]),
        '--mmap', '-W', String(SIZE), '-H', String(SIZE), '-s', seed, '-p', [STYLE[0], ICONS[id], STYLE[1]].join(' '), '-o', raw,
      ],
      { encoding: 'utf8', maxBuffer: 1 << 28 },
    );
    if (status !== 0) {
      console.error(`${id}: exit ${status}\n${stderr?.slice(-1500)}`);
      process.exitCode = 1;
      continue;
    }
  }
  await cutOut(raw, file(id));
  console.log(`${id} seed ${seed}`);
}
