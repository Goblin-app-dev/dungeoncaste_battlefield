import { ARCHETYPES, buildKit, skillsAllowed } from '../data/mobKits';
import { xpEdge } from '../models/rework';
import { statPercent } from '../models/stats';
import { mobSkill, type MobSkillName } from '../data/skills';
import type { ItemDefinition, MobDefinition, MobId, MobRank, MobSkill } from '../models/types';

/**
 * How hard a monster is comes from its level and rank, measured against the
 * average character of that level. Its stats and skills only decide how it
 * fights: one that hits more often hits softer, one that dodges has less health.
 */

/** How much stronger than an average character of its level: health times damage. */
export const RANK_EDGE: Record<MobRank, number> = {
  training: 0.25,
  normal: 1.1,
  'mini-boss': 1.2,
  boss: 1.3,
};
export const RANK_LABELS: Record<MobRank, string> = {
  training: 'a training foe',
  normal: '',
  'mini-boss': 'a mini-boss',
  boss: 'a boss',
};

/** Chance for anyone to land a blow, before either side's points count. */
export const HIT_CHANCE = 70;
/** Spirit as Deck of Fate has it: 100, and 8 back each beat. */
export const SPIRIT = 100;
export const SPIRIT_PER_BEAT = 8;

export function spiritBack(resolve: number): number {
  return SPIRIT_PER_BEAT * (1 + statPercent('resolve', resolve) / 100);
}

/** One blow in twenty does double, so it counts as that much more hit chance. */
const CRITICALS = 5;

/** Experience for a normal foe, per level: about four kills at your own level for the next. */
export const XP_PER_LEVEL = 25;
/** A training foe's, set apart from its strength: all five in the yard make level 2. */
const TRAINING_XP = 20;

/**
 * What each player in a fight after the first adds to a monster, as a share of what it had.
 * The owner's rule: against four it hits twice as hard, whatever its rank.
 */
export const HEALTH_PER_PLAYER = 1;
export const DAMAGE_PER_PLAYER = 1 / 3;

/** The percent chance each beat that it turns on whoever has hurt it most, if that is not who it is on. */
export const TURN_PERCENT: Record<MobRank, number> = { training: 20, normal: 20, 'mini-boss': 30, boss: 40 };

/** A monster as it is against this many. It counts who is in the fight, not who is in the group. */
export function scaled(def: MobDefinition, players = 1): MobDefinition {
  if (players <= 1) return def;
  const more = players - 1;
  const blow = 1 + more * DAMAGE_PER_PLAYER;
  return {
    ...def,
    hp: Math.round(def.hp * (1 + more * HEALTH_PER_PLAYER)),
    damage: [def.damage[0] * blow, def.damage[1] * blow],
  };
}

/** Paid when its miniature is offered on an altar, never for the kill itself. */
export function xpFor(def: MobDefinition): number {
  if (def.rank === 'training') return TRAINING_XP * def.level;
  return Math.round(XP_PER_LEVEL * def.level * xpEdge(def.rank, def.level));
}

/** The monster that this one is another of: `goblin-scout~2` is a second goblin scout, in another room. */
export const kindOf = (mobId: MobId) => mobId.split('~')[0]!;

export function miniatureId(mobId: MobId): string {
  return `miniature-${kindOf(mobId)}`;
}

/** The firm that prices them: a joke at a maker of plastic soldiers, so no real name or term of theirs. */
export const MINIATURE_MAKER = 'James Workshop';

/** Every monster has one, so a new monster needs nothing extra. */
export function miniatureOf(def: MobDefinition): ItemDefinition {
  const name = def.name.replace(/^(?:an?|the) /i, '');
  return {
    id: miniatureId(def.id),
    name: `${name} Miniature`,
    shortName: `${def.shortName} miniature`,
    description: `${name} in 1 oz of grey high-impact plastic, no longer than your thumb, with the sprue marks still on it. A ${MINIATURE_MAKER} tag under the base prices it well above its weight in gold.`,
    // Not the monster's own name, or "attack ghoul" might mean this.
    keywords: ['miniature', 'miniatures', 'mini', `${def.shortName} miniature`],
    miniature: {
      level: def.level,
      boss: def.rank === 'boss',
      elite: def.rank === 'boss' || def.rank === 'mini-boss',
      xp: xpFor(def),
    },
    weight: 0,
  };
}

export interface Average {
  level: number;
  /** With armour from diamonds counted as more of it. */
  hp: number;
  /** Percent added to the chance to hit, and taken off the chance to be hit. */
  attack: number;
  dodge: number;
  /** Of a blow that lands, with Might, clubs and the critical hits Wits brings. */
  damage: number;
}

/**
 * The average character at some levels, from random ones, and levels between are worked
 * out from those beside them. `node scripts/balance.mjs` prints this table, and a test
 * fails if it drifts from the rules.
 */
export const AVERAGE: Average[] = [
  { level: 1, hp: 24, attack: 8, dodge: 4.9, damage: 5 },
  { level: 2, hp: 31.1, attack: 6.9, dodge: 7, damage: 5.6 },
  { level: 3, hp: 38.2, attack: 5.7, dodge: 8.8, damage: 6.3 },
  { level: 4, hp: 45.3, attack: 3.9, dodge: 10.5, damage: 7.6 },
  { level: 5, hp: 53.5, attack: 5.4, dodge: 12.5, damage: 8.9 },
  { level: 10, hp: 93.2, attack: 8.4, dodge: 17.1, damage: 16 },
  { level: 15, hp: 140.5, attack: 8.7, dodge: 20.6, damage: 23.4 },
  { level: 20, hp: 193, attack: 10.3, dodge: 25.5, damage: 32.2 },
  { level: 25, hp: 243.8, attack: 13.3, dodge: 29.6, damage: 40.4 },
  { level: 30, hp: 317.5, attack: 16.9, dodge: 28.8, damage: 47.2 },
  { level: 35, hp: 387.5, attack: 17.6, dodge: 31.5, damage: 60.3 },
  { level: 40, hp: 471.7, attack: 16.4, dodge: 34.3, damage: 74.7 },
  { level: 45, hp: 559.4, attack: 19.2, dodge: 34.3, damage: 85.1 },
  { level: 50, hp: 650.6, attack: 24.2, dodge: 35.1, damage: 96.3 },
];

export function averageAt(level: number): Average {
  const above = AVERAGE.find((each) => each.level >= level) ?? AVERAGE.at(-1)!;
  const below = [...AVERAGE].reverse().find((each) => each.level <= level) ?? AVERAGE[0]!;
  const share = above.level > below.level ? (level - below.level) / (above.level - below.level) : 0;
  const between = (key: keyof Average) => below[key] + (above[key] - below[key]) * share;
  return { level, hp: between('hp'), attack: between('attack'), dodge: between('dodge'), damage: between('damage') };
}

/** What a skill is worth next to a plain blow. */
function worthOf(skill: MobSkill, hit: number): number {
  return (
    skill.power * ((Math.min(95, hit + (skill.aim ?? 0)) + CRITICALS) / (hit + CRITICALS)) *
    (1 + (skill.heals ?? 0))
  );
}

export type MobSource = Omit<MobDefinition, 'rank' | 'armour' | 'hp' | 'spirit' | 'damage' | 'skills'> & {
  rank?: MobRank;
  /** Their names in data/skills.ts. */
  skills: MobSkillName[];
  /** How many more there are of it. A room names them `<id>~2`, `<id>~3`. */
  twins?: number;
  /** Percent of its usual health it starts with, for one that gets some back partway through the fight. */
  startsWith?: number;
};

/** Every one of a kind. Each lives and dies by itself, and is the same in everything else. */
export const makeMobs = ({ twins = 0, ...source }: MobSource): MobDefinition[] =>
  Array.from({ length: twins + 1 }, (_, index) => makeMob(index ? { ...source, id: `${source.id}~${index + 1}` } : source));

/** Its own skills, made up to the number its level allows from its type's. */
function kitFor(source: MobSource, rank: MobRank): MobSkill[] {
  const own = source.skills.map(mobSkill);
  if (!source.type || rank === 'training') return own;
  const spare = skillsAllowed(source.level, rank) - own.length;
  if (spare <= 0) return own;
  const kit = buildKit(source.type, source.level, rank).filter((skill) => !own.some((each) => each.name === skill.name));
  // buildKit leads with the plain one and follows with the latest learned; a monster with a plain blow of its own takes the latest.
  const picks = own.length > 0 && kit.length > 1 ? [...kit.slice(1), kit[0]!] : kit;
  const added = picks.slice(0, spare).map(({ from: _from, ...skill }) => skill);
  return [...own, ...added];
}

export function makeMob({ startsWith = 100, ...source }: MobSource): MobDefinition {
  const rank = source.rank ?? 'normal';
  const armour = rank === 'training' || !source.type ? 0 : ARCHETYPES[source.type].armour;
  const average = averageAt(source.level);
  const { might, precision, agility, endurance } = source.attributes;
  const side = Math.sqrt(RANK_EDGE[rank]);

  const even = HIT_CHANCE + average.attack - average.dodge;
  const hits = HIT_CHANCE + statPercent('precision', precision) - average.dodge;
  const isHit = HIT_CHANCE + average.attack - statPercent('agility', agility);
  const skills = kitFor(source, rank);
  const worth = skills.reduce(
    (total, skill) => total + (worthOf(skill, hits) - 1) / skill.every,
    1,
  );
  // Endurance leans a monster toward a long fight, with more health for less damage. Might leans it the other way.
  const lean = 1 + (endurance - might) / 100;

  const blow =
    (average.damage * side * ((even + CRITICALS) / (hits + CRITICALS))) / (worth * lean);
  const low = Math.max(1, Math.round(blow * 0.6));
  const high = Math.max(low, Math.round(blow * 2) - low);
  // Damage comes in whole numbers, so health makes up what rounding took; armour lowers both alike.
  const rounding = blow / ((low + high) / 2);
  const hp = average.hp * side * ((isHit + CRITICALS) / (even + CRITICALS)) * lean * rounding * (1 - armour / 100) * (startsWith / 100);

  return {
    ...source,
    skills,
    rank,
    armour,
    hp: Math.max(1, Math.round(hp)),
    spirit: Math.round(SPIRIT * RANK_EDGE[rank]),
    damage: [low, high],
  };
}
