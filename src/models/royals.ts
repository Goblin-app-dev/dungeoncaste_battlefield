import data from '../data/royals.json';
import { ROYAL_KITS, type ActiveSkill, type CardRole } from '../data/skills';
import type { Character, SuitId } from './types';
import { suitOf } from './cards';

/**
 * Royal cards: jack, queen and king of each suit. One king, one queen and one jack
 * slotted together awaken one of sixteen Arcana. The data comes from docs/deck-of-fate by `scripts/royal-cards.mjs`.
 */
export interface RoyalSkill {
  name: string;
  level: number;
  text: string;
  /** One for each Aspect. */
  upgrades: string[];
  /** From level 42, and does nothing yet. */
  evolution?: string;
  /** Does nothing in the game yet. */
  later?: boolean;
}
export interface RoyalCard {
  id: string;
  title: string;
  /** What most of it is for. */
  role: CardRole;
  skills: RoyalSkill[];
}
export interface Arcana {
  id: string;
  title: string;
  aura: string;
  catalyst: string;
  finisher: { name: string; text: string };
}
export interface Combination {
  cards: RoyalCard[];
  arcana: Arcana;
}

const RANKS = ['king', 'queen', 'jack'];
/** One slot for each rank. */
export const ROYAL_SLOTS = RANKS.length;
const SUIT_ORDER: SuitId[] = ['spades', 'hearts', 'diamonds', 'clubs'];

const rankOf = (id: string) => RANKS.indexOf(id.split(' ')[0]!);
const order = (a: string, b: string) =>
  rankOf(a) - rankOf(b) || SUIT_ORDER.indexOf(suitOf(a)) - SUIT_ORDER.indexOf(suitOf(b));

/** The card in the slot this one needs, if it is taken. */
export function sameRank(slots: string[], card: string): string | undefined {
  return slots.find((each) => rankOf(each) === rankOf(card));
}

export const ROLE_LABELS: Record<CardRole, string> = { offence: 'Offence', support: 'Support', defence: 'Defence' };

/** The slotted cards that are locked. Only they do anything; the rest are there to look at. */
export function lockedCards({ slots = [], locked = [] }: Character): string[] {
  return slots.filter((card) => locked.includes(card));
}

/** One from the start, and one more at every tenth level. */
export const unlocksEarned = (level: number) => 1 + Math.floor(level / 10);

export function unlocksLeft({ level, unlocksUsed = 0 }: Character): number {
  return Math.max(0, unlocksEarned(level) - unlocksUsed);
}

const costText = ({ does, cost, wait }: ActiveSkill) =>
  `${does} Costs ${cost} spirit${wait ? `, then ${wait} ${wait === 1 ? 'beat' : 'beats'} to ready` : ''}.`;

/** The first three skills say what they do in this game. The rest are only notes so far. */
function withKit(card: Omit<RoyalCard, 'role'>): RoyalCard {
  const kit = ROYAL_KITS[card.id]!;
  const skills = card.skills.map((skill, index): RoyalSkill => {
    if (index > 2) return { ...skill, later: true };
    const evolution = skill.upgrades.find((text) => !text.startsWith('Aspect'));
    const upgrades = index === 0 ? [] : kit.aspects.map((each) => `${each.name}: ${each.does[index - 1]}`);
    const active = kit.skills[index - 1];
    return { ...skill, upgrades, evolution, text: active ? costText(active) : kit.passive };
  });
  const { third } = kit;
  if (third) skills.splice(3, 0, { name: third.name, level: third.level, text: costText(third), upgrades: [] });
  return { ...card, role: kit.role, skills };
}

export const ROYALS: RoyalCard[] = data.cards.map(withKit).sort((a, b) => order(a.id, b.id));
/** The card and place of an Aspect, by its name or the last words of it. */
export function aspectNamed(words: string): { card: string; index: number } | undefined {
  const bare = (name: string) => name.toLowerCase().replace(/^aspect (?:of )?(?:the )?/, '');
  for (const card of ROYALS) {
    const index = ROYAL_KITS[card.id]!.aspects.findIndex((each) => bare(each.name) === bare(words));
    if (index >= 0) return { card: card.id, index };
  }
  return undefined;
}

export const ROYAL_IDS = ROYALS.map((card) => card.id);

export function royalOf(id: string): RoyalCard | undefined {
  return ROYALS.find((card) => card.id === id);
}

/**
 * Which Arcana the king's suit, then the queen's, awaken. The notes give each Arcana its
 * lead suit; the second is read from the states it works on, such as Burn for clubs.
 */
const ARCANA: Record<SuitId, Record<SuitId, string>> = {
  spades: { spades: '13_death', hearts: '01_the_magician', diamonds: '11_justice', clubs: '07_the_chariot' },
  hearts: { spades: '02_the_high_priestess', hearts: '19_the_sun', diamonds: '03_the_empress', clubs: '14_temperance' },
  diamonds: { spades: '15_the_devil', hearts: '05_the_hierophant', diamonds: '21_the_world', clubs: '04_the_emperor' },
  clubs: { spades: '16_the_tower', hearts: '06_the_lovers', diamonds: '08_strength', clubs: '20_judgement' },
};

/** The king and queen choose the Arcana. It takes a jack to awaken it, but any jack will do. */
export function arcanaOf(ids: string[]): Arcana | undefined {
  if (ids.length !== ROYAL_SLOTS || new Set(ids.map(rankOf)).size !== ROYAL_SLOTS) return undefined;
  const [king, queen] = [...ids].sort(order).map(suitOf);
  return data.arcana.find((each) => each.id === ARCANA[king!][queen!]);
}

const [KINGS, QUEENS, JACKS] = RANKS.map((_, rank) => ROYALS.filter((card) => rankOf(card.id) === rank));

/** Every set of one king, one queen and one jack: 4 x 4 x 4, so 64. */
export const COMBINATIONS: Combination[] = KINGS!.flatMap((king) =>
  QUEENS!.flatMap((queen) =>
    JACKS!.map((jack) => ({
      cards: [king, queen, jack],
      arcana: arcanaOf([king.id, queen.id, jack.id])!,
    })),
  ),
);

const wordsOf = (card: RoyalCard) => [
  card.title,
  card.role,
  ...card.skills.flatMap((skill) => [skill.name, skill.text, ...skill.upgrades, skill.evolution ?? '']),
];

const haystacks = COMBINATIONS.map(({ cards, arcana }) =>
  [
    ...cards.flatMap(wordsOf),
    arcana.title,
    arcana.aura,
    arcana.catalyst,
    arcana.finisher.name,
    arcana.finisher.text,
  ]
    .join(' ')
    .toLowerCase(),
);

/** Commas keep phrases whole. The game writes offence and defence, and people type either. */
function partsOf(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/(off|def)ens(?:e|ive)/g, '$1ence')
    .split(',')
    .flatMap((part) => (/ of /.test(part) ? [part.trim()] : part.trim().split(/\s+/)))
    .filter(Boolean);
}

/** Whether a card mentions every part of the search. */
export function royalMatches(card: RoyalCard, query: string): boolean {
  const words = wordsOf(card).join(' ').toLowerCase();
  return partsOf(query).every((part) => words.includes(part));
}

/** Combinations that mention every part of the search. */
export function searchCombinations(query: string): Combination[] {
  const parts = partsOf(query);
  return COMBINATIONS.filter((_, index) => parts.every((part) => haystacks[index]!.includes(part)));
}
