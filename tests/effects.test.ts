import { describe, expect, it } from 'vitest';
import { apply, damageOverTime, grantImmunity, has, isHeld, noEffects, settle, stacksOf } from '../src/engine/effects';

describe('timed effects', () => {
  it('lasts the ticks it was given and no more', () => {
    const foe = noEffects();
    apply(foe, 'rooted', 10, 2);
    expect(has(foe, 'rooted', 11)).toBe(true);
    expect(has(foe, 'rooted', 12)).toBe(false);
    expect(settle(foe, 12)).toEqual(['rooted']);
  });

  it('stacks up to its limit and renews', () => {
    const foe = noEffects();
    for (let at = 0; at < 4; at += 1) apply(foe, 'sunder', at, 3);
    expect(stacksOf(foe, 'sunder', 3)).toBe(2);
    expect(has(foe, 'sunder', 5)).toBe(true);
  });

  it('adds up damage over time', () => {
    const foe = noEffects();
    apply(foe, 'bleed', 0, 3, { amount: 2, stacks: 2 });
    apply(foe, 'burn', 0, 3, { amount: 5 });
    expect(damageOverTime(foe, 1)).toBe(9);
    expect(damageOverTime(foe, 3)).toBe(0);
  });

  it('cannot take hold on the immune', () => {
    const friend = noEffects();
    apply(friend, 'fear', 0, 5);
    grantImmunity(friend, ['fear'], 0, 2);
    expect(has(friend, 'fear', 0)).toBe(false);
    expect(apply(friend, 'fear', 1, 2)).toBe(false);
    expect(apply(friend, 'fear', 2, 2)).toBe(true);
  });

  it('gives grace after a hold, longer for a boss', () => {
    const boss = noEffects();
    apply(boss, 'stagger', 0, 1);
    expect(isHeld(boss, 0)).toBe(true);
    settle(boss, 1, 'boss');
    expect(apply(boss, 'stagger', 4, 1)).toBe(false);
    expect(apply(boss, 'stagger', 5, 1)).toBe(true);
  });
});
