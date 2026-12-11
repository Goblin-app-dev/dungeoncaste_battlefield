import type { Character, SuitId } from './types';

/**
 * Number cards, 2 to 10 in four suits: the second way to advance. Each adds a
 * little damage, dodging, armour or health, and higher ones add more. Each achievement earns one, so does each level that is a prime
 * number, and more are found and bought. They wait in the deck until the player uses
 * them, and a level limits how many can be in use. Royal cards are in royals.ts.
 */

export const SUITS: SuitId[] = ['clubs', 'spades', 'diamonds', 'hearts'];

/** What each suit gives. Stats are chosen and cards are found, so neither raises the other. */
export const SUIT_LABELS: Record<SuitId, string> = {
  clubs: 'Damage',
  spades: 'Dodging',
  diamonds: 'Armour',
  hearts: 'Health',
};

export const SUIT_MARKS: Record<SuitId, string> = {
  clubs: '♣',
  spades: '♠',
  diamonds: '♦',
  hearts: '♥',
};

export const CARD_VALUES = [2, 3, 4, 5, 6, 7, 8, 9, 10];
export function cardId(value: number, suit: SuitId): string {
  return `${value} of ${suit}`;
}

export const NUMBER_CARDS = SUITS.flatMap((suit) => CARD_VALUES.map((value) => cardId(value, suit)));

export function suitOf(card: string): SuitId {
  return card.split(' ').at(-1) as SuitId;
}

export function isPrime(value: number): boolean {
  if (value < 2) return false;
  for (let factor = 2; factor * factor <= value; factor += 1) {
    if (value % factor === 0) return false;
  }
  return true;
}

function countLevels(level: number, counts: (level: number) => boolean): number {
  return Array.from({ length: level }, (_, index) => index + 1).filter(counts).length;
}

/** Cards earned by levelling alone. Primes thin out, so this slows by itself. */
export function cardsFromLevels(level: number): number {
  return countLevels(level, isPrime);
}

/** Achievements that can trigger while at a level. The rest wait for the next. */
export function achievementMax(level: number): number {
  return level === 1 ? 4 : 2;
}

/** 2 to 4 are low, 5 to 7 middling, 8 to 10 high. */
export function cardTier(card: string): number {
  return Math.ceil((parseInt(card, 10) - 1) / 3);
}

/** Percent that one card adds. */
export function cardWorth(card: string): number {
  const tier = cardTier(card);
  // A percent off being hit is worth more than one of the others.
  return suitOf(card) === 'spades' ? tier : tier + 1;
}

/** What the cards in use add up to. */
export function suitTotal(character: Character, suit: SuitId): number {
  return character.cards.reduce((total, card) => total + (suitOf(card) === suit ? cardWorth(card) : 0), 0);
}

export function suitText(suit: SuitId, amount: number): string {
  if (suit === 'hearts') return `+${amount}% health`;
  if (suit === 'clubs') return `+${amount}% damage`;
  return suit === 'spades' ? `${amount}% harder to hit` : `${amount}% less damage taken`;
}
