import type { ParsedArea, RawExit, RawItem, RawMob, RawRoom } from '../types';
import { cleanText, extractKeywords, finalizeParsedArea, type ParseOptions } from './normalize';

const ROM_DIRS = ['north', 'east', 'south', 'west', 'up', 'down'];

const ROM_WEAR_FLAG: Record<string, string> = {
  B: 'ring',
  C: 'neck',
  D: 'body',
  E: 'head',
  F: 'legs',
  G: 'feet',
  H: 'hands',
  I: 'arms',
  J: 'shield',
  K: 'about',
  L: 'waist',
  M: 'wrist',
  N: 'wield',
  O: 'hold',
};

class Cursor {
  pos = 0;
  constructor(private readonly text: string) {}

  eof(): boolean {
    return this.pos >= this.text.length;
  }

  skipWs(): void {
    while (this.pos < this.text.length && /\s/.test(this.text[this.pos]!)) this.pos += 1;
  }

  peekLine(): string {
    const end = this.text.indexOf('\n', this.pos);
    return (end < 0 ? this.text.slice(this.pos) : this.text.slice(this.pos, end)).trim();
  }

  readLine(): string {
    const end = this.text.indexOf('\n', this.pos);
    if (end < 0) {
      const rest = this.text.slice(this.pos);
      this.pos = this.text.length;
      return rest.trim();
    }
    const line = this.text.slice(this.pos, end);
    this.pos = end + 1;
    return line.trim();
  }

  readTilde(): string {
    const idx = this.text.indexOf('~', this.pos);
    if (idx < 0) {
      const rest = this.text.slice(this.pos);
      this.pos = this.text.length;
      return rest.trim();
    }
    const out = this.text.slice(this.pos, idx);
    this.pos = idx + 1;
    // Consume trailing newline if present.
    if (this.text[this.pos] === '\r') this.pos += 1;
    if (this.text[this.pos] === '\n') this.pos += 1;
    return out.trim();
  }
}

function titleCase(s: string): string {
  const c = cleanText(s);
  return c ? c[0]!.toUpperCase() + c.slice(1) : c;
}

function decodeWearFlags(flagWord: string, itemType: string): string[] {
  const flags: string[] = [];
  if (itemType === 'weapon') flags.push('wield');
  if (itemType === 'light') flags.push('light');
  for (const ch of flagWord) {
    const mapped = ROM_WEAR_FLAG[ch];
    if (mapped && !flags.includes(mapped)) flags.push(mapped);
  }
  return flags;
}

export function parseRomArea(raw: string, options: ParseOptions): ParsedArea {
  const cur = new Cursor(raw.replace(/\r\n/g, '\n'));
  const rooms: RawRoom[] = [];
  const mobs: RawMob[] = [];
  const items: RawItem[] = [];
  const roomMobs = new Map<string, string[]>();
  const roomObjs = new Map<string, string[]>();
  const mobLoot = new Map<string, string[]>();

  while (!cur.eof()) {
    cur.skipWs();
    if (cur.eof()) break;
    const header = cur.readLine();

    if (header === '#ROOMS') {
      while (!cur.eof()) {
        cur.skipWs();
        const line = cur.readLine();
        if (!line || line === '#0' || line.startsWith('#$')) break;
        if (!line.startsWith('#')) continue;
        const vnum = line.slice(1).trim();
        if (vnum === '0') break;
        const name = cur.readTilde();
        const description = cur.readTilde();
        cur.readLine(); // area/flags/sector line
        const exits: RawExit[] = [];
        while (!cur.eof()) {
          cur.skipWs();
          const tag = cur.readLine();
          if (tag === 'S') break;
          if (/^D[0-5]$/.test(tag)) {
            const dir = ROM_DIRS[Number(tag[1])]!;
            const exitDesc = cur.readTilde();
            const doorKw = cur.readTilde();
            const lockLine = cur.readLine().split(/\s+/);
            const locks = Number(lockLine[0] ?? '0');
            const keyVnum = lockLine[1] ?? '-1';
            const toVnum = lockLine[2] ?? '0';
            if (toVnum !== '0' && toVnum !== '-1') {
              const doorName = locks > 0 ? cleanText(doorKw).split(/\s+/)[0] || 'door' : undefined;
              exits.push({
                direction: dir,
                toVnum,
                ...(exitDesc ? { description: exitDesc } : {}),
                ...(doorName ? { doorName } : {}),
                ...(doorName && keyVnum !== '-1' && keyVnum !== '0' ? { keyVnum } : {}),
              });
            }
          } else if (tag === 'E') {
            cur.readTilde(); // extra keywords
            cur.readTilde(); // extra desc
          } else if (tag === 'M' || tag === 'H' || tag === 'C' || tag === 'O') {
            // Optional mana/heal/clan/owner line in ROM 2.4
            if (tag === 'O') cur.readTilde();
          }
        }
        rooms.push({ vnum, name, description, exits });
      }
    } else if (header === '#MOBILES') {
      while (!cur.eof()) {
        cur.skipWs();
        const line = cur.readLine();
        if (!line || line === '#0' || line.startsWith('#$')) break;
        if (!line.startsWith('#')) continue;
        const vnum = line.slice(1).trim();
        if (vnum === '0') break;
        const kwRaw = cur.readTilde();
        const shortRaw = cur.readTilde();
        const roomRaw = cur.readTilde();
        const descRaw = cur.readTilde();
        cur.readTilde(); // race~
        const actLine = cur.readLine().split(/\s+/);
        const actFlags = actLine[0] ?? '';
        const statLine = cur.readLine().split(/\s+/);
        const level = Math.max(1, Number(statLine[0]) || 1);
        cur.readLine(); // AC line
        cur.readLine(); // off/imm/res/vuln
        cur.readLine(); // pos/sex/wealth
        cur.readLine(); // form/parts/size/material
        // Skip optional F / M lines before next #vnum
        while (!cur.eof()) {
          cur.skipWs();
          const peek = cur.peekLine();
          if (peek.startsWith('#')) break;
          cur.readLine();
        }
        const keywords = extractKeywords(kwRaw || shortRaw, 'foe');
        mobs.push({
          vnum,
          name: titleCase(shortRaw || keywords[0]!),
          shortName: cleanText(shortRaw || keywords[0]!).toLowerCase(),
          keywords,
          description: descRaw || roomRaw,
          roomText: roomRaw || undefined,
          level,
          aggressive: actFlags.includes('F'),
        });
      }
    } else if (header === '#OBJECTS') {
      while (!cur.eof()) {
        cur.skipWs();
        const line = cur.readLine();
        if (!line || line === '#0' || line.startsWith('#$')) break;
        if (!line.startsWith('#')) continue;
        const vnum = line.slice(1).trim();
        if (vnum === '0') break;
        const kwRaw = cur.readTilde();
        const shortRaw = cur.readTilde();
        const descRaw = cur.readTilde();
        cur.readTilde(); // material~
        const typeLine = cur.readLine().split(/\s+/);
        const itemType = (typeLine[0] ?? '').toLowerCase();
        const wearWord = typeLine[2] ?? '';
        cur.readLine(); // v0..v4
        const lvlLine = cur.readLine().split(/\s+/);
        const level = Math.max(1, Number(lvlLine[0]) || 1);
        const weight = Math.max(1, Math.min(20, Math.round((Number(lvlLine[1]) || 10) / 10)));
        const value = Math.max(1, Number(lvlLine[2]) || level * 5);
        while (!cur.eof()) {
          cur.skipWs();
          const peek = cur.peekLine();
          if (peek.startsWith('#')) break;
          if (peek === 'E') {
            cur.readLine();
            cur.readTilde();
            cur.readTilde();
          } else if (peek === 'A' || peek === 'F') {
            cur.readLine();
            cur.readLine();
          } else {
            cur.readLine();
          }
        }
        const wearFlags = decodeWearFlags(wearWord, itemType);
        const keywords = extractKeywords(kwRaw || shortRaw, 'item');
        items.push({
          vnum,
          name: titleCase(shortRaw || keywords[0]!),
          shortName: cleanText(shortRaw || keywords[0]!).toLowerCase(),
          keywords,
          description: descRaw || shortRaw,
          ...(wearFlags.length > 0 && itemType !== 'key' ? { wearFlags } : {}),
          level,
          weight,
          value,
        });
      }
    } else if (header === '#RESETS') {
      let lastMobVnum: string | undefined;
      while (!cur.eof()) {
        cur.skipWs();
        const line = cur.readLine();
        if (!line || line === 'S' || line.startsWith('#')) break;
        const parts = line.split(/\s+/);
        const cmd = parts[0];
        if (cmd === 'M' && parts.length >= 5) {
          const mobVnum = parts[2]!;
          const roomVnum = parts[4]!;
          lastMobVnum = mobVnum;
          const list = roomMobs.get(roomVnum) ?? [];
          if (!list.includes(mobVnum)) list.push(mobVnum);
          roomMobs.set(roomVnum, list);
        } else if ((cmd === 'E' || cmd === 'G') && lastMobVnum && parts.length >= 3) {
          const objVnum = parts[2]!;
          const list = mobLoot.get(lastMobVnum) ?? [];
          if (!list.includes(objVnum)) list.push(objVnum);
          mobLoot.set(lastMobVnum, list);
        } else if (cmd === 'O' && parts.length >= 5) {
          const objVnum = parts[2]!;
          const roomVnum = parts[4]!;
          const list = roomObjs.get(roomVnum) ?? [];
          if (!list.includes(objVnum)) list.push(objVnum);
          roomObjs.set(roomVnum, list);
        }
      }
    }
  }

  for (const r of rooms) {
    r.mobVnums = roomMobs.get(r.vnum);
    r.objectVnums = roomObjs.get(r.vnum);
  }
  for (const m of mobs) {
    m.lootVnums = mobLoot.get(m.vnum);
  }

  return finalizeParsedArea(rooms, mobs, items, options);
}
