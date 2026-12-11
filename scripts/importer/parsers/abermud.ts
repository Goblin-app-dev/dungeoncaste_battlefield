import type { ParsedArea, RawExit, RawItem, RawMob, RawRoom } from '../types';
import { cleanText, extractKeywords, finalizeParsedArea, type ParseOptions } from './normalize';

const ABER_DIRS: Record<string, string> = {
  n: 'north',
  s: 'south',
  e: 'east',
  w: 'west',
  u: 'up',
  d: 'down',
};

const ABER_WEAR: Record<string, string> = {
  Weapon: 'wield',
  WearOnHead: 'head',
  WearOnNeck: 'neck',
  WearOnBody: 'body',
  WearOnArms: 'arms',
  WearOnHands: 'hands',
  WearOnLegs: 'legs',
  WearOnFeet: 'feet',
  WearOnBack: 'about',
  WearOnFace: 'head',
  Armor: 'body',
  Lit: 'light',
};

function stripComments(raw: string): string {
  return raw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\r\n/g, '\n');
}

function parseField(block: string, key: string): string | undefined {
  const re = new RegExp(`^\\s*${key}\\s*=\\s*(?:"([\\s\\S]*?)"|([^\\n]+))`, 'm');
  const m = block.match(re);
  if (!m) return undefined;
  return cleanText(m[1] ?? m[2] ?? '');
}

function parseFlags(block: string, key: string): string[] {
  const re = new RegExp(`${key}\\s*\\{([^}]*)\\}`);
  const m = block.match(re);
  if (!m) return [];
  return m[1]!.trim().split(/\s+/).filter(Boolean);
}

function slug(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function titleCase(s: string): string {
  const c = cleanText(s);
  return c ? c[0]!.toUpperCase() + c.slice(1) : c;
}

export function parseAberZone(raw: string, options: ParseOptions): ParsedArea {
  const text = stripComments(raw);
  const mobSec = text.match(/%mobiles([\s\S]*?)(?=%objects|%locations|$)/)?.[1] ?? '';
  const objSec = text.match(/%objects([\s\S]*?)(?=%mobiles|%locations|$)/)?.[1] ?? '';
  const locSec = text.match(/%locations([\s\S]*?)$/)?.[1] ?? '';

  const roomMobs = new Map<string, string[]>();
  const roomObjs = new Map<string, string[]>();
  const mobLoot = new Map<string, string[]>();

  const mobs: RawMob[] = [];
  for (const block of mobSec.split(/\bEnd\s*=\s*\S+/)) {
    const rawName = parseField(block, 'Name');
    if (!rawName) continue;
    const vnum = slug(rawName);
    const pName = parseField(block, 'PName') ?? titleCase(rawName.replace(/_/g, ' '));
    const loc = parseField(block, 'Location');
    const strength = Number(parseField(block, 'Strength') ?? '50') || 50;
    const aggr = Number(parseField(block, 'Aggression') ?? '0') || 0;
    const desc = parseField(block, 'Description') ?? `${pName} stands watch here.`;
    const keywords = extractKeywords(`${rawName} ${pName}`, 'foe');
    mobs.push({
      vnum,
      name: titleCase(pName),
      shortName: cleanText(pName).toLowerCase(),
      keywords,
      description: desc,
      roomText: desc,
      level: Math.max(1, Math.round(strength / 10)),
      aggressive: aggr >= 25,
    });
    if (loc && !loc.includes('@')) {
      const locId = slug(loc);
      const list = roomMobs.get(locId) ?? [];
      if (!list.includes(vnum)) list.push(vnum);
      roomMobs.set(locId, list);
    }
  }

  const items: RawItem[] = [];
  const objRoom = new Map<string, string>();
  const objLinked = new Map<string, string>();
  const objDisplayName = new Map<string, string>();

  for (const block of objSec.split(/\bEnd\s*=\s*\S+/)) {
    const rawName = parseField(block, 'Name');
    if (!rawName) continue;
    const vnum = slug(rawName);
    const pName = parseField(block, 'PName') ?? rawName.replace(/_/g, ' ');
    const loc = parseField(block, 'Location') ?? '';
    const linked = parseField(block, 'Linked');
    if (loc.startsWith('IN_ROOM:')) {
      const locId = loc.slice('IN_ROOM:'.length);
      if (!locId.includes('@')) objRoom.set(vnum, slug(locId));
    }
    if (linked && !linked.includes('@')) objLinked.set(vnum, slug(linked));
    objDisplayName.set(vnum, cleanText(pName).toLowerCase());

    const oflags = parseFlags(block, 'OFlags');
    if (oflags.includes('NoGet')) continue;
    const altName = parseField(block, 'AltName') ?? '';
    const desc = parseField(block, 'Examine') ?? parseField(block, 'Desc\\[0\\]') ?? `A ${pName}.`;
    const weight = Math.max(1, Number(parseField(block, 'Weight') ?? '1') || 1);
    const bval = Math.max(5, Number(parseField(block, 'BValue') ?? '10') || 10);
    const damage = Number(parseField(block, 'Damage') ?? '0') || 0;
    const wearFlags = oflags
      .map((f) => ABER_WEAR[f])
      .filter((f): f is string => Boolean(f));
    if (damage > 0 && !wearFlags.includes('wield')) wearFlags.push('wield');

    items.push({
      vnum,
      name: titleCase(pName),
      shortName: cleanText(pName).toLowerCase(),
      keywords: extractKeywords(`${rawName} ${pName} ${altName}`, 'item'),
      description: desc,
      ...(wearFlags.length > 0 ? { wearFlags } : {}),
      level: Math.max(1, Math.round(bval / 25)),
      weight,
      value: bval,
    });

    if (loc.startsWith('IN_ROOM:')) {
      const locId = slug(loc.slice('IN_ROOM:'.length));
      if (!locId.includes('@')) {
        const list = roomObjs.get(locId) ?? [];
        if (!list.includes(vnum)) list.push(vnum);
        roomObjs.set(locId, list);
      }
    } else if (loc.startsWith('CARRIED_BY:') || loc.startsWith('WIELDED_BY:') || loc.startsWith('WORN_BY:')) {
      const mobId = slug(loc.split(':')[1] ?? '');
      const list = mobLoot.get(mobId) ?? [];
      if (!list.includes(vnum)) list.push(vnum);
      mobLoot.set(mobId, list);
    }
  }

  for (const m of mobs) {
    m.lootVnums = mobLoot.get(m.vnum);
  }

  const rooms: RawRoom[] = [];
  // Each AberMUD location is: <id> <exits>; [lflags { ... }] <Title>^ <Description>^
  const locRe = /([A-Za-z0-9_]+)\s*([^;]*);\s*(?:lflags\s*\{[^}]*\}\s*)?([^^]+)\^([^^]*)\^/g;
  for (const m of locSec.matchAll(locRe)) {
    const vnum = slug(m[1]!);
    const exitsRaw = m[2] ?? '';
    const title = cleanText(m[3]!);
    const desc = cleanText(m[4]!);
    const exits: RawExit[] = [];
    for (const ex of exitsRaw.matchAll(/\b([nsewud]):([^\s;]+)/g)) {
      const dir = ABER_DIRS[ex[1]!]!;
      const rawTarget = ex[2]!;
      if (rawTarget.includes('@')) continue;
      if (rawTarget.startsWith('^')) {
        const doorObj = slug(rawTarget.slice(1));
        const otherObj = objLinked.get(doorObj);
        const dest = otherObj ? objRoom.get(otherObj) : undefined;
        if (dest && dest !== vnum) {
          exits.push({ direction: dir, toVnum: dest, doorName: objDisplayName.get(doorObj) || 'door' });
        }
        continue;
      }
      const target = slug(rawTarget);
      if (target) exits.push({ direction: dir, toVnum: target });
    }
    rooms.push({
      vnum,
      name: title || vnum,
      description: desc,
      exits,
      mobVnums: roomMobs.get(vnum),
      objectVnums: roomObjs.get(vnum),
    });
  }

  return finalizeParsedArea(rooms, mobs, items, options);
}
