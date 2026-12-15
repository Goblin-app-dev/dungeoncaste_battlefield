import { describe, expect, it } from 'vitest';
import { gothicTemple } from '@/data/areas/gothic-temple';
import { ACTIVE_SKILLS } from '@/data/skills';
import { world } from '@/data/world';
import { strikeMob, weakness } from '@/engine/combat';
import { createGame, playTurn } from '@/engine/game';
import type { MobDefinition } from '@/models/types';

const edge = world.items['winterkeeps-edge']!;
const steel = world.items['masters-edge']!;
const naga = world.mobs['naga-acolyte']!;
const bare = (id: string) => id.split('~')[0]!;
const royalSkill = (name: string) => ACTIVE_SKILLS.find((skill) => skill.name === name)!;

describe('the Gothic Temple', () => {
  it('has sixteen rooms, and everything fought there is weak to cold', () => {
    expect(gothicTemple.rooms).toHaveLength(16);
    const ids = gothicTemple.rooms.flatMap((room) => room.mobs ?? []);
    expect(new Set(ids.map(bare)).size).toBe(10);
    for (const id of ids) {
      expect(world.mobs[id]!.weakTo, id).toEqual({ cold: 2 });
      expect(world.mobs[id]!.level, id).toBeGreaterThanOrEqual(18);
      expect(world.mobs[id]!.level, id).toBeLessThanOrEqual(22);
    }
  });

  it('has its leaders drop the snakeskin', () => {
    const snakeskin = (id: string) => world.mobs[id]!.loot!.every((item) => ['serpent-queens-belt', 'sloughed-boots'].includes(item));
    for (const id of ['gorgon-abbess', 'naga-brood-warden', 'gorgon-queen']) expect(snakeskin(id), id).toBe(true);
  });

  it('gives a cold sword to whoever opens the casket', () => {
    const game = createGame({ startAt: 'gothic-winter-cell' });
    playTurn(game, 'open casket');
    const piles = Object.values(game.state.ground).flat().map((entry) => entry.itemId);
    const carried = game.state.character.inventory.map((entry) => entry.itemId);
    expect([...piles, ...carried]).toContain('winterkeeps-edge');
  });
});

describe('cold', () => {
  it('counts from the weapon or the skill, once, and only against what is weak to it', () => {
    expect(weakness(naga, steel)).toBe(1);
    expect(weakness(naga, edge)).toBe(2);
    for (const name of ['Frost Lash', 'Rime Squall']) {
      expect(weakness(naga, steel, royalSkill(name)), name).toBe(2);
      expect(weakness(naga, edge, royalSkill(name)), name).toBe(2);
    }
    expect(weakness(naga, steel, royalSkill('Blazing Ring'))).toBe(1);
    expect(weakness(world.mobs['drow-warrior']!, edge, royalSkill('Frost Lash'))).toBe(1);
  });

  /** The harm of the same swings, with the same dice, at a foe with and without the weakness. */
  const harm = (weakTo: MobDefinition['weakTo']) => {
    const game = createGame({ seed: 5, startAt: 'gothic-nave' });
    const id = 'naga-acolyte~2';
    const foe = { ...world.mobs[id]!, weakTo };
    const here = { ...game.world, mobs: { ...game.world.mobs, [id]: foe } };
    game.state.character.equipment.weapon = edge.id;
    game.state.character.inventory.push({ itemId: edge.id, qty: 1 });
    delete game.state.battlefield;
    const mob = game.state.mobs[id]!;
    mob.hp = 1e6;
    for (let blow = 0; blow < 60; blow += 1) strikeMob(here, game.state, id);
    return 1e6 - mob.hp;
  };

  it('does double the damage in a fight', () => {
    const plain = harm(undefined);
    expect(plain).toBeGreaterThan(0);
    expect(harm({ cold: 2 }) / plain).toBeGreaterThan(1.9);
    expect(harm({ cold: 2 }) / plain).toBeLessThan(2.1);
  });
});
