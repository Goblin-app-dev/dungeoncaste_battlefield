import { NUMBER_CARDS, suitOf } from '../models/cards';

/** Painted face for a pip card (2–10), or undefined for a royal card. */
export function pipCardSrc(card: string): string | undefined {
  if (!NUMBER_CARDS.includes(card)) return undefined;
  return `/images/cards/${suitOf(card)}-${parseInt(card, 10)}.webp`;
}
