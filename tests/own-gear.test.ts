import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { itemIconUrl } from '@/data/itemIcons';
import { takeSpoils } from '@/engine/combat';
import { createGame } from '@/engine/game';
import { nameRarity, ownId, plainId, rarityOf, tierAt, tierName } from '@/engine/gearGen';
import type { ItemDefinition, MobDefinition } from '@/models/types';

const assigned = [...new Set(Object.values(world.mobs).flatMap((mob) => mob.loot ?? []))]
  .map((id) => world.items[id]!)
  .filter((item) => item.slot);
const seeds = Array.from({ length: 60 }, (_, index) => index * 101 + 1);
const extras = (item: ItemDefinition) =>
  [item.stats, item.bonus, item.powers].flatMap((each) => Object.keys(each ?? {})).concat(item.soak ? ['soak'] : [], item.evasion ? ['evasion'] : []);

/** The gear left by each of many kills, with the tally of earlier ones as given. */
function kills(def: MobDefinition, before: number, count = 300): ItemDefinition[][] {
  const room = Object.values(world.locations).find((place) => place.mobs?.includes(def.id))!;
  return Array.from({ length: count }, (_, index) => {
    const { state } = createGame({ seed: index + 1 });
    state.locationId = room.id;
    if (before) state.tally[`kill:${def.id}`] = before;
    state.ground = {};
    takeSpoils(world, state, def);
    return (state.ground[room.id] ?? []).map((entry) => world.items[entry.itemId]!).filter((item) => item.slot);
  });
}

describe('gear written for a monster', () => {
  it('keeps its name, place, level and kind, and takes its extras from its tier', () => {
    for (const from of assigned) {
      for (const [tier, fewest, most] of [['common', 0, 0], ['rare', 1, 2], ['legendary', 3, 4]] as const) {
        for (const seed of seeds.slice(0, 8)) {
          const item = world.items[ownId(from, tier, seed)]!;
          expect(rarityOf(item), item.id).toBe(tier);
          expect(item.name).toBe(tierName(from.name, tier));
          for (const part of ['slot', 'level', 'kind', 'size', 'rangeType', 'damage', 'fire', 'cold'] as const) expect(item[part]).toEqual(from[part]);
          expect(extras(item).length, item.id).toBeGreaterThanOrEqual(fewest);
          expect(extras(item).length, item.id).toBeLessThanOrEqual(most);
          expect(plainId(item.id)).toBe(from.id);
          expect(itemIconUrl(item.id)).toBe(itemIconUrl(from.id));
        }
      }
    }
  });

  it('rolls what it was written with first, so that it stays what it was', () => {
    const maul = world.items['giant-frost-maul']!;
    for (const seed of seeds) {
      for (const extra of extras(world.items[ownId(maul, 'rare', seed)]!)) expect(extras(maul)).toContain(extra);
    }
  });

  it('rolls the same from the same id, differently from another, and never past what two stats would add', () => {
    const sabre = world.items['iron-general-sabre']!;
    const rolls = seeds.map((seed) => world.items[ownId(sabre, 'legendary', seed)]!);
    expect(new Set(rolls.map((item) => JSON.stringify([item.stats, item.bonus, item.powers]))).size).toBeGreaterThan(5);
    for (const item of rolls) expect(Object.values(item.stats ?? {}).reduce((sum, each) => sum + each, 0)).toBeLessThanOrEqual(14);
  });

  it('shows its tier in its name', () => {
    expect(tierName("The Chief's Girdle", 'rare')).toBe("Fine Chief's Girdle");
    expect(nameRarity("Fine Chief's Girdle")).toBe('rare');
    expect(nameRarity("Fabled Chief's Girdle")).toBe('legendary');
    expect([0, 74.9, 75, 95.9, 96, 99.9].map(tierAt)).toEqual(['common', 'common', 'rare', 'rare', 'legendary', 'legendary']);
  });

  it('is all left by the first kill, and by one in five after, in every tier', () => {
    const buck = world.mobs['old-buck']!;
    for (const drops of kills(buck, 0)) expect(drops.map((item) => plainId(item.id)).sort()).toEqual(['antler-crook', 'antler-ring']);
    const later = kills(buck, 3, 1000).flat();
    expect(later.length).toBeGreaterThan(150);
    expect(later.length).toBeLessThan(250);
    expect(new Set(later.map((item) => plainId(item.id)))).toEqual(new Set(['antler-crook', 'antler-ring']));
    expect(new Set(later.map(rarityOf)).size).toBe(3);
  });

  it('is never plain from a boss, and now and then a boss leaves a fabled one as well', () => {
    const chief = kills(world.mobs['orc-chief']!, 3);
    for (const drops of chief) {
      expect(rarityOf(drops[0]!)).toBe('rare');
      for (const item of drops) expect(plainId(item.id)).toBe('chiefs-girdle');
    }
    const fabled = chief.filter((drops) => drops.some((item) => rarityOf(item) === 'legendary')).length;
    expect(fabled / chief.length).toBeGreaterThan(0.2);
    expect(fabled / chief.length).toBeLessThan(0.4);
  });

  it('is not needed for a monster to leave gear: the rest leave a piece made for their level', () => {
    const bare = Object.values(world.mobs).filter((mob) => !mob.loot?.some((id) => world.items[id]?.slot) && Object.values(world.locations).some((place) => place.mobs?.includes(mob.id)));
    expect(bare.length).toBeGreaterThan(20);
    for (const mob of bare.filter((each) => !/~/.test(each.id))) expect(kills(mob, 3, 60).flat().length, mob.id).toBeGreaterThan(0);
  });
});
