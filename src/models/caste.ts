import { brokenPenalty } from './rework';
import { SUITS, suitOf } from './cards';
import type { Character, SuitId } from './types';

/** A title from the level. It locks nothing: there are no classes. */
const RANKS: [from: number, name: string][] = [
  [40, 'Sovereign'],
  [25, 'Arcane'],
  [21, 'King'],
  [16, 'Queen'],
  [11, 'Jack'],
  [2, 'Pip'],
  [1, 'Null'],
];

const SUIT_NAMES: Record<SuitId, string> = { clubs: 'Clubs', spades: 'Spades', diamonds: 'Diamonds', hearts: 'Hearts' };

export function casteRank(level: number): string {
  return RANKS.find(([from]) => level >= from)?.[1] ?? 'Null';
}

/** The suit the cards in use add most to, counted by their values. No card, no suit. */
export function casteSuit(character: Pick<Character, 'cards'>): SuitId | undefined {
  const sums = SUITS.map((suit) => ({
    suit,
    sum: (character.cards ?? []).filter((card) => suitOf(card) === suit).reduce((sum, card) => sum + (parseInt(card, 10) || 0), 0),
  }));
  const best = sums.reduce((top, each) => (each.sum > top.sum ? each : top));
  return best.sum > 0 ? best.suit : undefined;
}

export function casteTitle(character: Pick<Character, 'level' | 'cards'> & { attributes?: Record<string, number> }): string {
  const rank = casteRank(character.level);
  const suit = casteSuit(character);
  const title = rank === 'Sovereign' ? rank : `${rank} Caste`;
  const broken = character.attributes && brokenPenalty(character.attributes, character.level) > 0 ? 'Broken ' : '';
  return `${broken}${title}${suit ? ` of ${SUIT_NAMES[suit]}` : ''}`;
}
