/**
 * Generated gear. An item's id is `gen:<level>:<seed>`, and the same id always makes the same
 * item, so a save only has to remember the id and nothing else.
 *
 * Gear written for a monster is rolled the same way. `own:<item>:<tier>:<seed>` is that item, with
 * its own name, place and level, and the extras its tier gives it.
 */
import type { AttributeId, ItemDefinition, PowerId, SkillId } from '../models/types';

/** White, blue and orange, each rarer than the last. */
export type Rarity = 'common' | 'rare' | 'legendary';
export const RARITIES: Rarity[] = ['common', 'rare', 'legendary'];
/** Of a hundred drops, how many are each rarity, and how many modifiers each may roll. */
const ODDS = [75, 21, 4];
const MODIFIERS: [number, number][] = [[0, 0], [1, 2], [3, 4]];

type Base = Pick<ItemDefinition, 'slot' | 'kind' | 'size' | 'rangeType'> & {
  name: string;
  words: string[];
  /** Share of the level's plain weapon damage. */
  hits?: number;
};

export const BASES: Base[] = [
  { name: 'Dagger', words: ['dagger', 'knife'], slot: 'weapon', hits: 0.8 },
  { name: 'Shortsword', words: ['shortsword', 'sword'], slot: 'weapon', hits: 0.95 },
  { name: 'Longsword', words: ['longsword', 'sword'], slot: 'weapon', hits: 1 },
  { name: 'Greatsword', words: ['greatsword', 'sword'], slot: 'weapon', hits: 1.3 },
  { name: 'Mace', words: ['mace'], slot: 'weapon', hits: 1 },
  { name: 'Warhammer', words: ['warhammer', 'hammer'], slot: 'weapon', hits: 1.25 },
  { name: 'Spear', words: ['spear'], slot: 'weapon', rangeType: 'reach', hits: 0.95 },
  { name: 'Halberd', words: ['halberd'], slot: 'weapon', rangeType: 'reach', hits: 1.15 },
  { name: 'Shortbow', words: ['shortbow', 'bow'], slot: 'weapon', rangeType: 'missile', hits: 0.8 },
  { name: 'Crossbow', words: ['crossbow', 'bow'], slot: 'weapon', rangeType: 'missile', hits: 0.95 },
  { name: 'Hood', words: ['hood'], slot: 'head', kind: 'light' },
  { name: 'Helm', words: ['helm'], slot: 'head', kind: 'heavy' },
  { name: 'Jerkin', words: ['jerkin'], slot: 'body', kind: 'light' },
  { name: 'Hauberk', words: ['hauberk'], slot: 'body', kind: 'medium' },
  { name: 'Cuirass', words: ['cuirass'], slot: 'body', kind: 'heavy' },
  { name: 'Sleeves', words: ['sleeves'], slot: 'arms', kind: 'medium' },
  { name: 'Leggings', words: ['leggings'], slot: 'legs', kind: 'light' },
  { name: 'Greaves', words: ['greaves'], slot: 'legs', kind: 'heavy' },
  { name: 'Boots', words: ['boots'], slot: 'feet', kind: 'medium' },
  { name: 'Buckler', words: ['buckler', 'shield'], slot: 'shield', size: 'small' },
  { name: 'Heater Shield', words: ['heater', 'shield'], slot: 'shield', size: 'medium' },
  { name: 'Tower Shield', words: ['tower', 'shield'], slot: 'shield', size: 'large' },
];

interface Affix {
  word: string;
  stat?: AttributeId;
  skill?: SkillId;
  soak?: boolean;
  evasion?: boolean;
  power?: PowerId;
  /** Only rolled on weapons, or only on armour and shields. */
  on?: 'weapon' | 'armour';
}

/** A power's size at level one, what a fifth of a level adds, and the most one piece gives. */
const SIZES: Record<PowerId, [base: number, step: number, most: number]> = {
  critical: [4, 0.5, 10], damage: [4, 0.8, 12], accuracy: [2, 0.4, 6], pierce: [6, 1, 18],
  bleed: [8, 1, 18], burn: [8, 1, 18], stagger: [4, 0.5, 9], leech: [2, 0.3, 5],
  critward: [10, 1.5, 25], thorns: [5, 0.8, 13], resist: [8, 1.2, 20], mending: [10, 1.5, 25], spirit: [10, 1.5, 25],
};

const PREFIXES: Affix[] = [
  { word: 'Keen', skill: 'combat' },
  { word: 'Quiet', skill: 'stealth' },
  { word: 'Nimble', evasion: true },
  { word: 'Stout', soak: true },
  { word: 'Sharp-Eyed', skill: 'perception' },
  { word: "Thief's", skill: 'lockpicking' },
];
const NEW_PREFIXES: Affix[] = [
  { word: 'Deadly', power: 'critical', on: 'weapon' },
  { word: 'Cruel', power: 'damage', on: 'weapon' },
  { word: 'Balanced', power: 'accuracy', on: 'weapon' },
  { word: 'Piercing', power: 'pierce', on: 'weapon' },
  { word: 'Jagged', power: 'bleed', on: 'weapon' },
  { word: 'Warded', power: 'critward', on: 'armour' },
  { word: 'Barbed', power: 'thorns', on: 'armour' },
  { word: 'Steadfast', power: 'resist', on: 'armour' },
  { word: "Scholar's", skill: 'lore', on: 'armour' },
  { word: "Merchant's", skill: 'haggling', on: 'armour' },
  { word: 'Surefooted', skill: 'athletics', on: 'armour' },
  { word: "Tracker's", skill: 'tracking', on: 'armour' },
  { word: "Mender's", skill: 'firstaid', on: 'armour' },
  { word: "Tinker's", skill: 'disarm', on: 'armour' },
];
const SUFFIXES: Affix[] = [
  { word: 'of the Bear', stat: 'might' },
  { word: 'of the Hawk', stat: 'precision' },
  { word: 'of the Cat', stat: 'agility' },
  { word: 'of the Ox', stat: 'endurance' },
  { word: 'of the Fox', stat: 'wits' },
  { word: 'of the Oak', stat: 'resolve' },
];
const NEW_SUFFIXES: Affix[] = [
  { word: 'of Embers', power: 'burn', on: 'weapon' },
  { word: 'of the Ram', power: 'stagger', on: 'weapon' },
  { word: 'of the Leech', power: 'leech', on: 'weapon' },
  { word: 'of Mending', power: 'mending', on: 'armour' },
  { word: 'of the Well', power: 'spirit', on: 'armour' },
  { word: 'of Stillness', skill: 'meditation', on: 'armour' },
];
const ALL_PREFIXES = [...PREFIXES, ...NEW_PREFIXES];
const ALL_SUFFIXES = [...SUFFIXES, ...NEW_SUFFIXES];

/** Puts one extra on a piece, as large as its level makes it. */
function give(item: ItemDefinition, affix: Affix, level: number, roll: (most: number) => number): void {
  item.traits = [...(item.traits ?? []), { word: affix.word, stat: affix.stat, skill: affix.skill, soak: affix.soak, evasion: affix.evasion, ...(affix.power ? { power: affix.power } : {}) }];
  if (affix.power) {
    const [start, step, limit] = SIZES[affix.power];
    item.powers = { ...item.powers, [affix.power]: Math.min(limit, Math.round(start + step * Math.floor(level / 5)) + roll(2)) };
  }
  if (affix.stat) item.stats = { ...item.stats, [affix.stat]: 1 + Math.floor(level / 10) + roll(2) };
  if (affix.skill) item.bonus = { ...item.bonus, [affix.skill]: 3 + Math.floor(level / 5) + roll(3) };
  if (affix.soak) item.soak = 2 + Math.floor(level / 10);
  if (affix.evasion) item.evasion = 2 + Math.floor(level / 10);
}

/** A small seeded stream, so the same seed always rolls the same item. */
function stream(seed: number): (most: number) => number {
  let at = (seed * 2654435761) >>> 0 || 1;
  return (most) => {
    at ^= at << 13;
    at >>>= 0;
    at ^= at >>> 17;
    at ^= at << 5;
    at >>>= 0;
    return at % most;
  };
}

/** \`gen:\` pieces were made from the first, shorter lists, and must go on rolling what they rolled. */
export const genId = (level: number, seed: number): string => `gen2:${level}:${seed}`;

export function rarityOf(item: ItemDefinition): Rarity {
  if (item.rarity) return item.rarity;
  const count =
    Object.keys(item.stats ?? {}).length +
    Object.keys(item.bonus ?? {}).length +
    Object.keys(item.powers ?? {}).length +
    (item.soak ? 1 : 0) +
    (item.evasion ? 1 : 0);
  return count === 0 ? 'common' : count < 3 ? 'rare' : 'legendary';
}

/** The class that colours a name; plain things have none. */
export const rarityClass = (item: ItemDefinition | undefined): string =>
  !item?.slot || rarityOf(item) === 'common' ? '' : `rarity-${rarityOf(item)}`;

/** Every piece made so far, by name, so that a name met in the log can be read for what it is. */
export const MADE = new Map<string, ItemDefinition>();

/** A piece of this level and rarity: the first at or after the seed, so the same seed always finds the same one. */
export function pieceOf(level: number, seed: number, rarity: Rarity): string {
  for (;; seed += 1) {
    const id = genId(level, seed);
    if (rarityOf(generate(id)!) === rarity) return id;
  }
}

export function generate(id: string): ItemDefinition | undefined {
  const match = /^gen(2?):(\d+):(\d+)$/.exec(id);
  if (!match) return undefined;
  const newer = match[1] === '2';
  const level = Math.min(50, Math.max(1, Number(match[2])));
  const roll = stream(Number(match[3]) + level * 7919);
  const base = BASES[roll(BASES.length)]!;

  let at = roll(100);
  const [fewest, most] = MODIFIERS[ODDS.findIndex((share) => (at -= share) < 0)]!;
  const affixes = fewest + roll(most - fewest + 1);

  const item: ItemDefinition = {
    id,
    name: base.name,
    shortName: base.name.toLowerCase(),
    description: '',
    keywords: [...base.words, ...(base.slot === 'weapon' ? ['weapon'] : [])],
    slot: base.slot,
    level,
    source: 'drop',
    weight: base.slot === 'weapon' ? 2 : 1,
    ...(base.kind ? { kind: base.kind } : {}),
    ...(base.size ? { size: base.size } : {}),
    ...(base.rangeType ? { rangeType: base.rangeType } : {}),
  };
  if (base.hits) {
    const middle = (4 + 1.1 * level) * base.hits;
    item.damage = [Math.max(1, Math.round(middle * 0.75)), Math.max(2, Math.round(middle * 1.25))];
  }

  // Prefix and suffix turn about, none of them twice.
  const used: string[] = [];
  let front = '';
  let back = '';
  for (let count = 0; count < affixes; count += 1) {
    const prefix = count % 2 === 0;
    // Armour takes its guard from its kind, so it rolls no guard of its own.
    const list = prefix ? (newer ? ALL_PREFIXES : PREFIXES) : newer ? ALL_SUFFIXES : SUFFIXES;
    const pool = list.filter(
      (affix) =>
        !used.includes(affix.word) &&
        !((base.kind || base.size) && (affix.soak || affix.evasion)) &&
        (!affix.on || (affix.on === 'weapon') === (base.slot === 'weapon')),
    );
    const affix = pool[roll(pool.length)]!;
    used.push(affix.word);
    give(item, affix, level, roll);
    if (prefix && !front) front = affix.word;
    if (!prefix && !back) back = affix.word;
  }
  // A legendary piece says so in its name, so it can be told apart wherever only the name is written.
  item.name = [affixes >= 3 ? 'Fabled' : '', front, base.name, back].filter(Boolean).join(' ');
  item.shortName = item.name.toLowerCase();
  item.base = base.name;
  // Of two that share a name, the harder to read speaks for it.
  if ((MADE.get(item.shortName)?.level ?? 0) <= level) MADE.set(item.shortName, item);
  item.keywords = [...item.keywords, item.shortName];
  item.description = `A ${base.name.toLowerCase()} made for someone of level ${level}. ${affixes === 0 ? 'Plain work.' : 'Somebody took trouble over it.'}`;
  return item;
}

/* ------------------------------------------------- gear written for a monster */

const OWN = /^own:(.+):([012]):(\d+)$/;
const TIER_WORDS: Record<Rarity, string> = { common: '', rare: 'Fine', legendary: 'Fabled' };

/** The tier that a draw from 0 to 100 gives an ordinary monster's piece. */
export function tierAt(draw: number): Rarity {
  let at = draw;
  return RARITIES[ODDS.findIndex((share) => (at -= share) < 0)] ?? 'legendary';
}

/** The item that a rolled piece was made from, or the same id for anything else. */
export const plainId = (id: string): string => OWN.exec(id)?.[1] ?? id;

/** One roll of a written piece. Plain ones are all alike, so they stack, with the written piece itself if that has no extras. */
export function ownId(item: ItemDefinition, tier: Rarity, seed: number): string {
  if (tier !== 'common') return `own:${item.id}:${RARITIES.indexOf(tier)}:${seed}`;
  return rarityOf(item) === 'common' ? item.id : `own:${item.id}:0:0`;
}

/** A written name with its tier in front, so it can be told apart wherever only the name is written. */
export const tierName = (name: string, tier: Rarity): string =>
  tier === 'common' ? name : `${TIER_WORDS[tier]} ${name.replace(/^(?:an?|the|some) /i, '')}`;

/** Whether an extra of a written piece is the one this affix gives. */
const hasOwn = (item: ItemDefinition, affix: Affix): boolean =>
  Boolean(
    (affix.stat && item.stats?.[affix.stat]) ||
      (affix.skill && item.bonus?.[affix.skill]) ||
      (affix.power && item.powers?.[affix.power]) ||
      (affix.soak && item.soak) ||
      (affix.evasion && item.evasion),
  );

/** Rolls a written piece. The extras it was written with come first, so that it stays the thing it was. */
export function generateOwn(id: string, written: (id: string) => ItemDefinition | undefined): ItemDefinition | undefined {
  const match = OWN.exec(id);
  const from = match && written(match[1]!);
  if (!match || !from?.slot) return undefined;
  const tier = RARITIES[Number(match[2])]!;
  const level = from.level ?? 1;
  const roll = stream(Number(match[3]) + level * 7919);
  const [fewest, most] = MODIFIERS[Number(match[2])]!;
  const affixes = fewest + roll(most - fewest + 1);

  const item: ItemDefinition = { ...from, id, name: tierName(from.name, tier), shortName: tierName(from.shortName, tier).toLowerCase(), source: 'drop', rarity: tier, traits: [] };
  for (const extra of ['stats', 'bonus', 'powers', 'soak', 'evasion'] as const) delete item[extra];
  if (tier !== 'common') item.keywords = [...from.keywords, TIER_WORDS[tier].toLowerCase(), item.shortName];

  const weapon = from.slot === 'weapon' || from.slot === 'ranged';
  const all = [...ALL_PREFIXES, ...ALL_SUFFIXES];
  const own = all.filter((affix) => hasOwn(from, affix));
  const rest = all.filter(
    (affix) =>
      !own.includes(affix) &&
      !((from.kind || from.size) && (affix.soak || affix.evasion)) &&
      (!affix.on || (affix.on === 'weapon') === weapon),
  );
  for (let count = 0; count < affixes; count += 1) {
    const pool = own.length > 0 ? own : rest;
    give(item, pool.splice(roll(pool.length), 1)[0]!, level, roll);
  }
  // However many stats it raises, they come to no more than two would.
  const raised = Object.entries(item.stats ?? {}) as [AttributeId, number][];
  if (raised.length > 2) {
    item.stats = Object.fromEntries(raised.map(([stat, points]) => [stat, Math.max(1, Math.floor((points * 2) / raised.length))]));
  }
  if (tier !== 'common') MADE.set(item.name.toLowerCase(), item);
  return item;
}

const escaped = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Matches the name of any generated item, so the log can colour one it has never met. */
export const GENERATED_NAME = `(?:Fabled )?(?:(?:${ALL_PREFIXES.map((a) => escaped(a.word)).join('|')}) )?(?:${BASES.map((b) => b.name).join('|')})(?: (?:${ALL_SUFFIXES.map((a) => a.word).join('|')}))?`;

/** The rarity of a generated name, going by how many modifiers it shows. */
export function nameRarity(name: string): Rarity {
  const lower = name.toLowerCase();
  const count = [...ALL_PREFIXES, ...ALL_SUFFIXES].filter((affix) => lower.includes(affix.word.toLowerCase())).length;
  if (lower.startsWith('fine ')) return 'rare';
  return lower.startsWith('fabled ') ? 'legendary' : count === 0 ? 'common' : 'rare';
}
