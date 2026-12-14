import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { hostileMobs, mobSwings, playerDefence } from '@/engine/combat';
import { createGame, playTurn, type Game } from '@/engine/game';
import { slipIn } from '@/engine/notice';
import { mendPlayer } from '@/engine/recovery';
import { fightOf, harmTimes } from '@/engine/royalFight';
import { shopsHere, shopStock } from '@/engine/shop';
import { skillRating } from '@/models/character';
import { GEAR_MOST, gearEvasion, gearSoak, guards, heldShield, shieldHolds, stealthCost, tooHeavy } from '@/models/gear';
import { equipItem } from '@/models/progression';
import type { EquipSlot, ItemDefinition } from '@/models/types';
import { fromSaveFile, toSaveFile } from '@/storage/save';

const items = Object.values(world.items);
const ARMOUR: EquipSlot[] = ['head', 'body', 'arms', 'legs', 'hands', 'feet', 'waist', 'wrist'];
const NOT_ARMOUR: EquipSlot[] = ['weapon', 'ring', 'ring2', 'trinket'];

function wearing(...ids: string[]): Game {
  const game = createGame({ startAt: 'graveyard-road', seed: 6 });
  const { character } = game.state;
  character.level = 20;
  for (const id of ids) {
    character.inventory.push({ itemId: id, qty: 1 });
    expect(equipItem(world, character, world.items[id]!), id).toBe(true);
  }
  return game;
}

describe('armour', () => {
  it('has a kind on every piece, and none on what is not armour', () => {
    for (const item of items.filter((each) => each.slot)) {
      // Street clothes turn no blows: they give a stat and nothing else.
      if (ARMOUR.includes(item.slot!) && item.source !== 'starter') expect(item.kind, item.id).toBeDefined();
      if (NOT_ARMOUR.includes(item.slot!)) expect(item.kind ?? item.size, item.id).toBeUndefined();
      if (item.slot === 'shield') expect(item.size, item.id).toBeDefined();
    }
  });

  it('keeps every piece to the rule of its kind', () => {
    for (const item of items.filter((each) => each.kind)) {
      const { soak, evasion } = guards(item);
      expect(item.soak ?? item.evasion, item.id).toBeUndefined();
      expect(item.bonus?.stealth, item.id).toBeUndefined();
      if (item.kind === 'light') expect([soak, stealthCost(item), evasion > 0], item.id).toEqual([0, 0, true]);
      if (item.kind === 'medium') expect(soak > 0 && evasion > 0 && stealthCost(item) > 0, item.id).toBe(true);
      if (item.kind === 'heavy') expect([evasion, soak > 0], item.id).toEqual([0, true]);
    }
  });

  it('costs a full medium set about a quarter of the rating in stealth', () => {
    const cost = [...ARMOUR, 'neck'].reduce((sum, slot) => sum + stealthCost({ slot, kind: 'medium' } as ItemDefinition), 0);
    expect(cost).toBeGreaterThanOrEqual(20);
    expect(cost).toBeLessThanOrEqual(25);
    const game = wearing('chain-hauberk', 'iron-cap');
    const bare = wearing();
    expect(skillRating(world, bare.state.character, 'stealth') - skillRating(world, game.state.character, 'stealth')).toBe(9);
  });

  it('stays within its limits in a full set', () => {
    for (const kind of ['light', 'medium', 'heavy']) {
      const set = [...ARMOUR, 'neck'].map((slot) => items.filter((item) => item.slot === slot && item.kind === kind).sort((a, b) => b.level! - a.level!)[0]!);
      const game = wearing();
      for (const item of set) game.state.character.equipment[item.slot!] = item.id;
      expect(gearEvasion(world, game.state.character)).toBeLessThanOrEqual(GEAR_MOST.evasion);
      expect(gearSoak(world, game.state.character)).toBeLessThanOrEqual(GEAR_MOST.soak);
      expect(playerDefence(world, game.state)).toBeLessThanOrEqual(50);
    }
  });

  it('stops all going unseen while anything heavy is worn, and says so once', () => {
    let unseen = 0;
    for (let seed = 1; seed <= 100; seed += 1) {
      const game = wearing('plate-cuirass');
      game.state.seed = seed;
      game.state.stealth = true;
      slipIn(world, game.state);
      if (game.state.unseen) unseen += 1;
      game.state.stealth = true;
      slipIn(world, game.state);
      expect(game.state.log.filter((entry) => entry.text.includes('Nobody creeps'))).toHaveLength(1);
    }
    expect(unseen).toBe(0);
    expect(tooHeavy(world, wearing('padded-vest').state.character)).toBeUndefined();
  });

  it('allows wearing two rings and preserves both through save and load', () => {
    const rings = items.filter((item) => item.slot === 'ring');
    expect(rings.length).toBeGreaterThanOrEqual(2);
    const [first, second] = rings;
    const game = createGame({ startAt: 'market', seed: 1 });
    game.state.character.level = 30;
    game.state.character.inventory.push({ itemId: first!.id, qty: 1 }, { itemId: second!.id, qty: 1 });
    playTurn(game, `wear ${first!.name.toLowerCase()}`);
    playTurn(game, `wear ${second!.name.toLowerCase()}`);
    expect(game.state.character.equipment.ring).toBe(first!.id);
    expect(game.state.character.equipment.ring2).toBe(second!.id);
    const saved = fromSaveFile(world, toSaveFile(game.state));
    expect(saved?.state.character.equipment.ring).toBe(first!.id);
    expect(saved?.state.character.equipment.ring2).toBe(second!.id);
    playTurn(game, `remove ${second!.name.toLowerCase()}`);
    expect(game.state.character.equipment.ring).toBe(first!.id);
    expect(game.state.character.equipment.ring2).toBeNull();
  });

  it('warns on putting it on, and in the shop', () => {
    const game = wearing();
    game.state.character.inventory.push({ itemId: 'plate-cuirass', qty: 1 });
    expect(playTurn(game, 'wear plate cuirass').entries.map((entry) => entry.text).join(' ')).toContain('cannot go unseen');
    expect(playTurn(game, 'compare plate cuirass').entries.at(-1)!.text).toContain('no going unseen');
  });

  it('starts new characters in light', () => {
    const { character } = createGame().state;
    for (const id of Object.values(character.equipment)) {
      const item = id ? world.items[id]! : undefined;
      if (item?.kind) expect(item.kind).toBe('light');
    }
  });

  it('sells all three kinds for each place, and every size of shield, up to the highest area', () => {
    for (const level of [1, 8, 15, 20]) {
      const sold = Object.values(world.objects)
        .filter((object) => object.shop?.slots)
        .flatMap((keeper) => {
          const game = createGame();
          game.state.character.level = level;
          return shopStock(world, game.state, keeper);
        });
      for (const slot of [...ARMOUR, 'neck' as const]) {
        const kinds = new Set(sold.filter((item) => item.slot === slot).flatMap((item) => item.kind ?? []));
        expect([...kinds].sort(), `${slot} at ${level}`).toEqual(['heavy', 'light', 'medium']);
      }
      const sizes = new Set(sold.flatMap((item) => item.size ?? []));
      expect([...sizes].sort()).toEqual(['large', 'medium', 'small']);
    }
    expect(shopsHere).toBeDefined();
  });
});

describe('a held shield', () => {
  it('holds by level and size', () => {
    const holds = (level: number) => (['small', 'medium', 'large'] as const).map((size) => shieldHolds({ size, level } as ItemDefinition));
    expect(holds(1)).toEqual([2, 3, 4]);
    expect(holds(10)).toEqual([5, 9, 13]);
    expect(holds(20)).toEqual([9, 16, 23]);
    expect(holds(50)).toEqual([21, 37, 53]);
  });

  it('takes blows before health, until it is used up', () => {
    const game = wearing('kite-shield');
    const { state } = game;
    state.character.hp = { current: 9000, max: 9000 };
    const of = heldShield(world, state.character)!.of;
    fightOf(state);
    for (let swing = 0; swing < 200 && heldShield(world, state.character)!.left > 0; swing += 1) mobSwings(world, state, hostileMobs(world, state));
    expect(heldShield(world, state.character)!.left).toBe(0);
    const said = state.log.map((entry) => entry.text).join(' ');
    expect(said).toContain('Your kite shield takes');
    const taken = [...said.matchAll(/Your kite shield takes (\d+)/g)].reduce((sum, found) => sum + Number(found[1]), 0);
    expect(taken).toBe(of);
    expect(harmTimes(world, state)).toBe(1);
  });

  it('comes back over ten beats, and not by changing shields', () => {
    const game = wearing('kite-shield');
    const { character } = game.state;
    character.shieldUsed = 1;
    mendPlayer(world, game.state);
    expect(heldShield(world, character)!.left).toBeLessThan(heldShield(world, character)!.of / 2);
    character.shieldUsed = 1;
    character.inventory.push({ itemId: 'wooden-buckler', qty: 1 });
    equipItem(world, character, world.items['wooden-buckler']!);
    expect(heldShield(world, character)!.left).toBe(0);
    for (let beat = 0; beat < 10; beat += 1) mendPlayer(world, game.state);
    expect(heldShield(world, character)!.left).toBe(heldShield(world, character)!.of);
    expect(character.shieldUsed).toBeUndefined();
  });

  it('survives a save, and old saves have a whole one', () => {
    const game = wearing('kite-shield');
    game.state.character.shieldUsed = 0.5;
    const load = () => fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(game.state))))!.state.character;
    expect(load().shieldUsed).toBe(0.5);
    delete game.state.character.shieldUsed;
    expect(heldShield(world, load())!.left).toBe(heldShield(world, load())!.of);
  });
});
