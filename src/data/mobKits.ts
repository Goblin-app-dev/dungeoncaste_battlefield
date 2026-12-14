/** The seven monster archetypes: what each is built of, and what it does at each band of levels. */
import type { AttributeId, MobRank } from '../models/types';
import type { EffectId } from '../engine/effects';

export interface KitSkill {
  name: string;
  /** The first level it appears at. */
  from: number;
  /** Used every this many beats. */
  every: number;
  cost: number;
  power: number;
  gives?: EffectId;
  beats?: number;
  vocal?: true;
}

export interface Archetype {
  stats: [AttributeId, AttributeId];
  /** Percent of harm its hide or armour turns, for Pierce and Sunder to answer. */
  armour: number;
  skills: KitSkill[];
}

const s = (name: string, from: number, every: number, cost: number, power: number, more: Partial<KitSkill> = {}): KitSkill => ({
  name, from, every, cost, power, ...more,
});

export const ARCHETYPES = {
  brute: { stats: ['might', 'endurance'], armour: 15, skills: [
    s('Heavy Blow', 1, 3, 20, 1.3), s('Shove', 6, 4, 20, 1.1), s('Crushing Swing', 11, 4, 30, 1.4, { gives: 'stagger', beats: 1 }),
    s('Rend Armour', 25, 5, 30, 1.3, { gives: 'sunder', beats: 3 }) ] },
  skirmisher: { stats: ['agility', 'precision'], armour: 5, skills: [
    s('Quick Cut', 1, 3, 20, 1.25), s('Open Vein', 6, 4, 20, 1.2, { gives: 'bleed', beats: 3 }),
    s('Expose', 11, 5, 25, 1.2, { gives: 'revealed', beats: 2 }), s('Disarm', 25, 6, 35, 1, { gives: 'disarmed', beats: 1 }) ] },
  hexer: { stats: ['wits', 'resolve'], armour: 0, skills: [
    s('Spark', 1, 3, 20, 1.25, { vocal: true }), s('Scorching Word', 11, 4, 30, 1.2, { gives: 'burn', beats: 3, vocal: true }),
    s('Curse', 11, 5, 30, 1, { gives: 'curse', beats: 3, vocal: true }), s('Hush', 25, 6, 35, 1, { gives: 'silence', beats: 2, vocal: true }) ] },
  beast: { stats: ['might', 'agility'], armour: 5, skills: [
    s('Savage Bite', 1, 3, 20, 1.3), s('Venom', 6, 4, 20, 1.1, { gives: 'poison', beats: 3 }),
    s('Maul', 11, 4, 30, 1.4, { gives: 'bleed', beats: 3 }) ] },
  sentinel: { stats: ['endurance', 'resolve'], armour: 25, skills: [
    s('Shield Strike', 1, 4, 20, 1.2), s('Challenge', 11, 5, 20, 1, { gives: 'taunted', beats: 2, vocal: true }),
    s('Pin', 11, 4, 30, 1.2, { gives: 'rooted', beats: 2 }) ] },
  horror: { stats: ['wits', 'resolve'], armour: 0, skills: [
    s('Cold Touch', 1, 3, 20, 1.2), s('Darkness', 11, 4, 25, 1.1, { gives: 'blind', beats: 1 }),
    s('Numbing Wail', 11, 5, 30, 1, { gives: 'chill', beats: 3, vocal: true }),
    s('Scream', 25, 6, 35, 1, { gives: 'fear', beats: 2, vocal: true }) ] },
  marksman: { stats: ['precision', 'agility'], armour: 5, skills: [
    s('Aimed Shot', 1, 3, 20, 1.3), s('Pinning Shot', 11, 4, 25, 1.1, { gives: 'rooted', beats: 2 }),
    s('Flare', 11, 6, 20, 0.8, { gives: 'revealed', beats: 3 }) ] },
} satisfies Record<string, Archetype>;

export type ArchetypeId = keyof typeof ARCHETYPES;

/** How many skills a monster of this level and rank brings. */
export function skillsAllowed(level: number, rank: MobRank): number {
  const base = level <= 5 ? 1 : level <= 24 ? 2 : level <= 39 ? 2 : 3;
  return base + (rank === 'boss' && level > 5 ? 1 : 0);
}

/** The strongest skills its level has opened, as many as it is allowed, always with its plain one. */
export function buildKit(archetype: ArchetypeId, level: number, rank: MobRank): KitSkill[] {
  const open = ARCHETYPES[archetype].skills.filter((skill) => skill.from <= level);
  const [first, ...rest] = open;
  return [first!, ...rest.reverse().slice(0, skillsAllowed(level, rank) - 1)];
}
