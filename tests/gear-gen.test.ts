import { asKnown } from '../src/engine/lore';
import { describe, expect, it } from 'vitest';
import { GENERATED_NAME, RARITIES, generate, genId, rarityOf } from '../src/engine/gearGen';
import { createGame, playTurn } from '../src/engine/game';
import { combatNumbers, gearChanges, gearPreview } from '../src/engine/gearStats';
import { itemLabels } from '../src/engine/itemNames';
import { addItem } from '../src/models/character';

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

describe('generated gear that shares a name', () => {
  it('can still be worn by that name: the best usable first, and taken off again', () => {
    const game = createGame({ seed: 2 });
    const { character } = game.state;
    character.level = 5;
    const made = (level: number) => {
      for (let seed = 1; ; seed += 1) if (game.world.items[genId(level, seed)]?.name === 'Hood') return genId(level, seed);
    };
    const [low, high, tooHigh] = [made(2), made(5), made(9)];
    for (const id of [low, high, tooHigh]) addItem(character, id);
    playTurn(game, 'wear hood');
    expect(character.equipment.head).toBe(high);
    playTurn(game, 'remove hood');
    expect(character.equipment.head).toBeNull();
    playTurn(game, 'drop hood');
    expect(character.inventory.map((entry) => entry.itemId)).not.toContain(low);
  });
});

describe('putting generated gear on and off', () => {
  it('changes nothing for good, whatever the base and rarity', () => {
    const seen = new Set<string>();
    for (let seed = 1; seed < 4000 && seen.size < 66; seed += 1) {
      const id = genId(10, seed);
      const item = generate(id)!;
      const sort = `${item.keywords[0]} ${rarityOf(item)}`;
      if (seen.has(sort)) continue;
      seen.add(sort);
      const game = createGame({ seed: 3 });
      const { character } = game.state;
      character.level = 12;
      // Empty hands, so that wearing it displaces nothing.
      for (const slot of Object.keys(character.equipment)) character.equipment[slot as 'head'] = null;
      addItem(character, id);
      const before = JSON.stringify([combatNumbers(game.world, game.state), character.equipment]);
      playTurn(game, `wear ${item.name.toLowerCase()}`);
      expect(Object.values(character.equipment), item.name).toContain(id);
      playTurn(game, `remove ${item.name.toLowerCase()}`);
      expect(JSON.stringify([combatNumbers(game.world, game.state), character.equipment]), item.name).toBe(before);
    }
    expect(seen.size).toBeGreaterThan(55);
  });
});

describe('telling alike gear apart', () => {
  const two = () => {
    const game = createGame({ seed: 2 });
    const { character } = game.state;
    character.level = 30;
    // Two hoods with hidden extras: a reader with no Lore sees two plain hoods.
    const hoods: string[] = [];
    for (let seed = 1; hoods.length < 2; seed += 1) {
      const item = game.world.items[genId(12, seed)];
      if (item?.base === 'Hood' && item.traits) hoods.push(item.id);
    }
    for (const id of hoods) addItem(character, id);
    return { game, character, first: hoods[0]!, second: hoods[1]! };
  };

  it('numbers them by their place in the pack, and each number is that piece', () => {
    const { game, character, first, second } = two();
    expect([...itemLabels(game.world, character).values()].filter((name) => name.startsWith('hood'))).toEqual(['hood 1', 'hood 2']);
    playTurn(game, 'wear hood 2');
    expect(character.equipment.head).toBe(second);
    playTurn(game, 'remove hood 2');
    playTurn(game, 'wear hood 1');
    expect(character.equipment.head).toBe(first);
    playTurn(game, 'drop hood 2');
    expect(character.inventory.map((entry) => entry.itemId)).not.toContain(second);
    // Alone again, it needs no number.
    expect(itemLabels(game.world, character).get(first)).toBe('hood');
  });

  it('judges a piece only by what Lore has shown', () => {
    const { game, character, first } = two();
    const item = game.world.items[first]!;
    const plain = { ...item, id: 'plain-hood', traits: undefined, stats: {}, bonus: {}, soak: undefined, evasion: undefined };
    game.world.items[plain.id] = plain;
    addItem(character, plain.id);
    expect(gearPreview(game.world, game.state, [item])).toEqual(gearPreview(game.world, game.state, [plain]));
    expect(gearPreview(game.world, game.state, [item])).not.toEqual(gearChanges(game.world, game.state, [item]));
  });
});

describe('the second lists', () => {
  const made = Array.from({ length: 4000 }, (_, seed) => generate(genId(20, seed))!);

  it('keeps weapon powers on weapons and armour powers on armour', () => {
    const weaponOnly = ['critical', 'damage', 'accuracy', 'pierce', 'bleed', 'burn', 'stagger', 'leech'];
    for (const item of made) {
      for (const power of Object.keys(item.powers ?? {})) expect(weaponOnly.includes(power)).toBe(item.slot === 'weapon');
    }
    expect(new Set(made.flatMap((item) => Object.keys(item.powers ?? {}))).size).toBe(13);
  });

  it('names them so the log can find them', () => {
    const name = new RegExp(`^${GENERATED_NAME}$`);
    for (const item of made) expect(item.name).toMatch(name);
  });
});
