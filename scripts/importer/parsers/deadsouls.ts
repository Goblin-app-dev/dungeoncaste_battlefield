import fs from 'node:fs';
import path from 'node:path';
import type { ParsedArea, RawExit, RawItem, RawMob, RawRoom } from '../types';
import { cleanText, extractKeywords, finalizeParsedArea, type ParseOptions } from './normalize';

const VALID_DIRS = new Set([
  'north',
  'south',
  'east',
  'west',
  'up',
  'down',
  'northeast',
  'northwest',
  'southeast',
  'southwest',
]);

function stripComments(raw: string): string {
  return raw
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '');
}

/** Evaluates concatenated LPC string literals like `"foo " + "bar"`. */
function extractStringArg(code: string, fnName: string): string | undefined {
  const re = new RegExp(`\\b${fnName}\\s*\\(([\\s\\S]*?)\\)\\s*;`);
  const m = code.match(re);
  if (!m) return undefined;
  const parts = [...m[1]!.matchAll(/"((?:\\.|[^"\\])*)"/g)].map((p) =>
    p[1]!.replace(/\\n/g, ' ').replace(/\\"/g, '"'),
  );
  if (parts.length === 0) return undefined;
  return cleanText(parts.join(''));
}

function extractNumberArg(code: string, fnName: string): number | undefined {
  const re = new RegExp(`\\b${fnName}\\s*\\(\\s*(-?\\d+)\\s*\\)`);
  const m = code.match(re);
  return m ? Number(m[1]) : undefined;
}

function slug(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function titleCase(s: string): string {
  const c = cleanText(s);
  return c ? c[0]!.toUpperCase() + c.slice(1) : c;
}

function basenameNoExt(p: string): string {
  return path.basename(p).replace(/\.(lpc|c)$/i, '');
}

function extractMappingPairs(code: string, fnName: string): Array<[string, string]> {
  const re = new RegExp(`\\b${fnName}\\s*\\(\\s*\\(\\[([\\s\\S]*?)\\]\\)\\s*\\)`);
  const m = code.match(re);
  if (!m) return [];
  const pairs: Array<[string, string]> = [];
  for (const entry of m[1]!.split(',')) {
    const colon = entry.indexOf(':');
    if (colon < 0) continue;
    const left = [...entry.slice(0, colon).matchAll(/"([^"]+)"/g)].map((x) => x[1]!).join('');
    const rightStr = [...entry.slice(colon + 1).matchAll(/"([^"]+)"/g)].map((x) => x[1]!).join('');
    const right = rightStr || entry.slice(colon + 1).trim();
    if (left && right) pairs.push([left, right]);
  }
  return pairs;
}

function readLpcFiles(dir: string): Array<{ file: string; code: string }> {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(lpc|c)$/i.test(f))
    .sort()
    .map((f) => ({ file: f, code: stripComments(fs.readFileSync(path.join(dir, f), 'utf8')) }));
}

export function parseDeadSoulsDomain(domainDir: string, options: ParseOptions): ParsedArea {
  const mobs: RawMob[] = [];
  const items: RawItem[] = [];
  const rooms: RawRoom[] = [];

  for (const { file, code } of readLpcFiles(path.join(domainDir, 'npc'))) {
    const vnum = slug(basenameNoExt(file));
    const shortName = extractStringArg(code, 'SetShort') ?? extractStringArg(code, 'SetKeyName') ?? vnum;
    const longDesc = extractStringArg(code, 'SetLong') ?? `${shortName} stands here.`;
    const keyName = extractStringArg(code, 'SetKeyName') ?? shortName;
    const level = Math.max(1, extractNumberArg(code, 'SetLevel') ?? 1);
    const encounter = extractNumberArg(code, 'SetEncounter') ?? 0;
    const lootVnums: string[] = [];
    for (const [itemPath] of extractMappingPairs(code, 'SetInventory')) {
      lootVnums.push(slug(basenameNoExt(itemPath)));
    }
    mobs.push({
      vnum,
      name: titleCase(shortName),
      shortName: cleanText(shortName).toLowerCase(),
      keywords: extractKeywords(`${keyName} ${shortName}`, 'foe'),
      description: longDesc,
      level,
      aggressive: encounter > 0,
      ...(lootVnums.length > 0 ? { lootVnums } : {}),
    });
  }

  for (const sub of ['obj', 'armor', 'weap']) {
    for (const { file, code } of readLpcFiles(path.join(domainDir, sub))) {
      const vnum = slug(basenameNoExt(file));
      const shortName = extractStringArg(code, 'SetShort') ?? extractStringArg(code, 'SetKeyName') ?? vnum;
      const longDesc = extractStringArg(code, 'SetLong') ?? `${shortName}.`;
      const keyName = extractStringArg(code, 'SetKeyName') ?? shortName;
      const wearFlags: string[] = [];
      if (sub === 'weap' || /LIB_WEAPON/.test(code)) wearFlags.push('wield');
      if (sub === 'armor' || /LIB_ARMOR/.test(code)) {
        if (/A_HELMET/.test(code)) wearFlags.push('head');
        else if (/A_SHIELD/.test(code)) wearFlags.push('shield');
        else if (/A_BOOT/.test(code)) wearFlags.push('feet');
        else if (/A_GLOVE/.test(code)) wearFlags.push('hands');
        else if (/A_CLOAK/.test(code)) wearFlags.push('about');
        else wearFlags.push('body');
      }
      items.push({
        vnum,
        name: titleCase(shortName),
        shortName: cleanText(shortName).toLowerCase(),
        keywords: extractKeywords(`${keyName} ${shortName}`, 'item'),
        description: longDesc,
        ...(wearFlags.length > 0 ? { wearFlags } : {}),
        value: Math.max(5, extractNumberArg(code, 'SetBaseCost') ?? 15),
      });
    }
  }

  const mobVnums = new Set(mobs.map((m) => m.vnum));
  const itemVnums = new Set(items.map((i) => i.vnum));

  for (const { file, code } of readLpcFiles(path.join(domainDir, 'room'))) {
    const vnum = slug(basenameNoExt(file));
    const title = extractStringArg(code, 'SetShort') ?? vnum;
    const desc = extractStringArg(code, 'SetLong') ?? extractStringArg(code, 'SetDayLong') ?? `${title}.`;
    const exits: RawExit[] = [];
    for (const [dir, targetPath] of extractMappingPairs(code, 'SetExits')) {
      const d = dir.toLowerCase();
      if (!VALID_DIRS.has(d)) continue;
      exits.push({ direction: d, toVnum: slug(basenameNoExt(targetPath)) });
    }
    // Also capture SetEnter(...) room links as named exits when not directional.
    for (const m of code.matchAll(/SetEnter\s*\(\s*([^)]+)\)/g)) {
      const str = [...m[1]!.matchAll(/"([^"]+)"/g)].map((x) => x[1]!).join('');
      if (str.includes('/room/')) {
        const target = slug(basenameNoExt(str));
        if (target && !exits.some((e) => e.toVnum === target)) {
          exits.push({ direction: target, toVnum: target, description: `Enter the ${target.replace(/-/g, ' ')}.` });
        }
      }
    }
    const roomMobList: string[] = [];
    const roomObjList: string[] = [];
    for (const [invPath] of extractMappingPairs(code, 'SetInventory')) {
      const id = slug(basenameNoExt(invPath));
      if (mobVnums.has(id) && !roomMobList.includes(id)) roomMobList.push(id);
      else if (itemVnums.has(id) && !roomObjList.includes(id)) roomObjList.push(id);
    }
    rooms.push({
      vnum,
      name: titleCase(title),
      description: desc,
      exits,
      ...(roomMobList.length > 0 ? { mobVnums: roomMobList } : {}),
      ...(roomObjList.length > 0 ? { objectVnums: roomObjList } : {}),
    });
  }

  return finalizeParsedArea(rooms, mobs, items, options);
}
