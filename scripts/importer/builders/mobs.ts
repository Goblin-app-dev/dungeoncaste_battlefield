import type { MobSource } from '../../../src/engine/foes';
import type { MobSkillName } from '../../../src/data/skills';
import { pointsAt, spreadStats, type Stats } from '../../../src/models/stats';
import { slugId } from '../ids';
import type { MobArchetype, ParsedArea } from '../types';

/** Shares of the points a monster of its level has. */
const ARCHETYPES: Record<MobArchetype, Stats> = {
  brute: { might: 10, precision: 4, agility: 4, endurance: 7, wits: 1, resolve: 4 },
  skirmisher: { might: 4, precision: 7, agility: 10, endurance: 1, wits: 4, resolve: 4 },
  caster: { might: 1, precision: 7, agility: 4, endurance: 1, wits: 9, resolve: 8 },
  tank: { might: 5, precision: 3, agility: 1, endurance: 11, wits: 3, resolve: 7 },
  beast: { might: 7, precision: 5, agility: 7, endurance: 7, wits: 1, resolve: 3 },
};

const SPECIALS: Record<string, MobSkillName> = {
  bash: 'Heavy Bash',
  bite: 'Savage Bite',
  fireball: 'Cinder Bolt',
  frenzy: 'Frenzy',
  poison: 'Venomous Strike',
};

/** The first two sentences to hand: the description's, then where it stands. */
function firstLook(description: string, roomText: string): string {
  return `${description} ${roomText}`
    .split(/(?<=[.!?]["”]?)\s+/)
    .slice(0, 2)
    .join(' ');
}

const KIT_TYPES: Record<MobArchetype, NonNullable<MobSource['type']>> = {
  brute: 'brute',
  skirmisher: 'skirmisher',
  caster: 'hexer',
  tank: 'sentinel',
  beast: 'beast',
};

export function buildMobSources(area: ParsedArea): MobSource[] {
  return area.mobs.map((mob) => {
    const archetype: MobArchetype = mob.archetype ?? 'brute';
    const skills = (mob.specials ?? [])
      .map((s) => SPECIALS[s.toLowerCase()])
      .filter((s): s is MobSkillName => Boolean(s));

    if (skills.length === 0) {
      skills.push('Strike');
    }

    const roomText = mob.roomText ?? `${mob.name} is here.`;

    return {
      id: slugId(area.id, mob.vnum),
      name: mob.name,
      shortName: mob.shortName,
      keywords: mob.keywords,
      description: mob.description,
      shortLook: mob.shortLook ?? firstLook(mob.description, roomText),
      roomText,
      level: Math.max(1, mob.level),
      rank: mob.rank ?? 'normal',
      type: KIT_TYPES[archetype],
      attributes: spreadStats(ARCHETYPES[archetype], pointsAt(Math.max(1, mob.level))),
      skills,
      hostility: mob.hostility ?? (mob.aggressive ? 'hostile' : 'peaceful'),
      alertness: mob.alertness ?? 'ordinary',
      deathText: `${mob.name} collapses and moves no more.`,
      loot: (mob.lootVnums ?? []).map((v) => slugId(area.id, v)),
    };
  });
}
