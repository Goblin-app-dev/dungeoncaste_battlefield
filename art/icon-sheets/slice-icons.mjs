import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('art/icon-sheets');
const META_PATH = path.join(ROOT, 'metadata.json');
const ICONS_DIR = path.join(ROOT, 'icons');
const KEY_PATH = path.join(ROOT, 'icon-key.json');

const ICON_SIZE = 512;

async function sampleBgColor(filePath) {
  // Sample the 4 outer corners and average them for a seamless square pad color
  const { data, info } = await sharp(filePath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const pts = [
    [4, 4],
    [width - 5, 4],
    [4, height - 5],
    [width - 5, height - 5],
  ];
  let r = 0, g = 0, b = 0;
  for (const [x, y] of pts) {
    const idx = (y * width + x) * channels;
    r += data[idx];
    g += data[idx + 1];
    b += data[idx + 2];
  }
  return {
    r: Math.round(r / pts.length),
    g: Math.round(g / pts.length),
    b: Math.round(b / pts.length),
    alpha: 1,
  };
}

const meta = JSON.parse((await fs.readFile(META_PATH, 'utf8')).replace(/^\uFEFF/, ''));

const byId = {};
const byIconType = {};
const byCategory = {};

let slicedCount = 0;
let pendingCount = 0;

for (const sheet of meta.sheets) {
  const sheetAbs = path.resolve(sheet.file);
  const exists = sheet.status === 'generated' && await fs.access(sheetAbs).then(() => true).catch(() => false);

  if (!byCategory[sheet.category]) {
    byCategory[sheet.category] = { white: [], blue: [], fabled: [] };
  }

  let width = 0, height = 0, cellW = 0, cellH = 0, bg = null;
  if (exists) {
    const info = await sharp(sheetAbs).metadata();
    width = info.width;
    height = info.height;
    cellW = Math.floor(width / 4);
    cellH = Math.floor(height / 3);
    bg = await sampleBgColor(sheetAbs);
    await fs.mkdir(path.join(ICONS_DIR, sheet.rarity), { recursive: true });
  }

  for (const icon of sheet.icons) {
    const relIconFile = `art/icon-sheets/icons/${sheet.rarity}/${icon.id}.png`;
    icon.iconFile = relIconFile;
    icon.status = exists ? 'generated' : sheet.status;

    if (exists) {
      const left = (icon.col - 1) * cellW;
      const top = (icon.row - 1) * cellH;
      const outAbs = path.resolve(relIconFile);

      const padTotal = Math.max(0, cellW - cellH);
      const padTop = Math.floor(padTotal / 2);
      const padBottom = padTotal - padTop;

      await sharp(sheetAbs)
        .extract({ left, top, width: cellW, height: cellH })
        .extend({
          top: padTop,
          bottom: padBottom,
          left: 0,
          right: 0,
          extendWith: 'mirror',
        })
        .resize(ICON_SIZE, ICON_SIZE, {
          kernel: sharp.kernel.lanczos3,
        })
        .png({ compressionLevel: 9 })
        .toFile(outAbs);
      slicedCount++;
    } else {
      pendingCount++;
    }

    const entry = {
      id: icon.id,
      name: icon.name,
      iconType: icon.iconType,
      rarity: sheet.rarity,
      styleHandle: sheet.styleHandle,
      category: sheet.category,
      phase: sheet.phase,
      sheetCode: sheet.sheetCode,
      sheetFile: sheet.file,
      row: icon.row,
      col: icon.col,
      index: icon.index,
      iconFile: relIconFile,
      status: icon.status,
    };

    byId[icon.id] = entry;

    const baseType = icon.iconType.replace(/-fabled\.png$/, '.png');
    if (!byIconType[baseType]) {
      byIconType[baseType] = { white: [], blue: [], fabled: [] };
    }
    byIconType[baseType][sheet.rarity].push({
      id: icon.id,
      name: icon.name,
      iconFile: relIconFile,
      sheetCode: sheet.sheetCode,
      status: icon.status,
    });

    byCategory[sheet.category][sheet.rarity].push({
      id: icon.id,
      name: icon.name,
      iconType: icon.iconType,
      iconFile: relIconFile,
      status: icon.status,
    });
  }
}

// Record locked-in finishing pipeline in metadata.json
meta.finishPipeline = {
  script: 'art/icon-sheets/finish-sheets.mjs',
  sliceScript: 'art/icon-sheets/slice-icons.mjs',
  keyFile: 'art/icon-sheets/icon-key.json',
  iconFormat: { width: ICON_SIZE, height: ICON_SIZE, format: 'png' },
  lockedStyle: 'Greyscale charcoal/ink sketch base with light muted translucent watercolor wash; fabled sheets boost cyan/blue arcane magic (175-245 deg) at 2.4x unblurred while keeping metal/wood/leather greyscale.',
};

await fs.writeFile(META_PATH, JSON.stringify(meta, null, 2) + '\n', 'utf8');
await fs.writeFile(
  KEY_PATH,
  JSON.stringify(
    {
      version: meta.version,
      totals: {
        slicedIcons: slicedCount,
        pendingIcons: pendingCount,
        totalPlannedIcons: slicedCount + pendingCount,
      },
      byId,
      byIconType,
      byCategory,
    },
    null,
    2
  ) + '\n',
  'utf8'
);

console.log(`Sliced ${slicedCount} icons into ${ICONS_DIR} (${pendingCount} pending quota).`);
console.log(`Wrote lookup key to ${KEY_PATH} (${Object.keys(byIconType).length} base icon types).`);
