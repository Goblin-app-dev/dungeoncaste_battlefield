import { describe, expect, it } from 'vitest';
import { RARITIES, generate, genId, loreNeeded, rarityOf } from '../src/engine/gearGen';

const many = Array.from({ length: 600 }, (_, seed) => generate(genId(1 + (seed % 24), seed))!);

describe('generated gear', () => {
  it('is the same item every time its id is read', () => {
    expect(generate('gen:12:345')).toEqual(generate('gen:12:345'));
    expect(generate('dagger')).toBeUndefined();
  });

  it('rolls every rarity, commons most often', () => {
    const count = (rarity: string) => many.filter((item) => rarityOf(item) === rarity).length;
    for (const rarity of RARITIES) expect(count(rarity), rarity).toBeGreaterThan(0);
    expect(count('common')).toBeGreaterThan(count('rare'));
    expect(count('legendary')).toBeLessThan(count('rare'));
  });

  it('gives weapons damage and keeps guard off armour, which has its kind', () => {
    for (const item of many) {
      if (item.slot === 'weapon') expect(item.damage![0]).toBeLessThan(item.damage![1]);
      if (item.kind || item.size) expect(item.soak ?? item.evasion, item.name).toBeUndefined();
    }
  });

  it('asks more Lore of rarer finds', () => {
    const plain = many.find((item) => rarityOf(item) === 'common')!;
    const fine = many.find((item) => rarityOf(item) === 'legendary')!;
    expect(loreNeeded(plain)).toBe(0);
    expect(loreNeeded(fine)).toBe(fine.level! + 50);
  });
});
