import { describe, expect, it } from 'vitest';
import { LAYOUTS, shouldShowBattlefield, shouldShowVersusOnBattlefieldOpen } from '@/app/layout';

describe('battlefield layout', () => {
  it('keeps an open grid visible through combat ending in both scene layouts', () => {
    for (const { id } of LAYOUTS.filter(({ id }) => id !== '3')) {
      expect(shouldShowBattlefield(id, true, false), id).toBe(true);
    }
  });

  it('hides the grid during the versus screen and in Classic MUD', () => {
    expect(shouldShowBattlefield('1', true, true)).toBe(false);
    expect(shouldShowBattlefield('2', true, true)).toBe(false);
    expect(shouldShowBattlefield('3', true, false)).toBe(false);
  });

  it('keeps the board panel out of the way while a card modal is open without closing the grid', () => {
    expect(shouldShowBattlefield('2', true, false, true)).toBe(false);
    expect(shouldShowBattlefield('2', true, false)).toBe(true);
  });

  it('shows VS only when an open grid begins a hostile fight', () => {
    expect(shouldShowVersusOnBattlefieldOpen(false, true, true)).toBe(true);
    expect(shouldShowVersusOnBattlefieldOpen(true, true, true)).toBe(false);
    expect(shouldShowVersusOnBattlefieldOpen(false, true, false)).toBe(false);
    expect(shouldShowVersusOnBattlefieldOpen(false, false, true)).toBe(false);
  });
});
