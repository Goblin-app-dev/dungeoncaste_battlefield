import { describe, expect, it } from 'vitest';
import { pipCardSrc } from '../src/data/cardIcons';

describe('pipCardSrc', () => {
  it('uses the specific suit and rank art for number cards', () => {
    expect(pipCardSrc('5 of clubs')).toBe('/images/cards/clubs-5.webp');
    expect(pipCardSrc('10 of hearts')).toBe('/images/cards/hearts-10.webp');
  });

  it('does not assign pip art to royal cards', () => {
    expect(pipCardSrc('jack of clubs')).toBeUndefined();
    expect(pipCardSrc('king of hearts')).toBeUndefined();
  });
});
