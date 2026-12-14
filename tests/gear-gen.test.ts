import { asKnown } from '../src/engine/lore';
import { describe, expect, it } from 'vitest';
import { RARITIES, generate, genId, rarityOf } from '../src/engine/gearGen';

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
    // A reader with no Lore to speak of sees the plain piece, in its true colour.
    const read = asKnown(fine, 0);
    expect(read.name).toBe(fine.base);
    expect(rarityOf(read)).toBe(rarityOf(fine));
    expect(asKnown(fine, fine.level! + 20).traits).toHaveLength(1);
    expect(asKnown(fine, 500)).toBe(fine);
    expect(asKnown(plain, 0)).toBe(plain);
  });
});
