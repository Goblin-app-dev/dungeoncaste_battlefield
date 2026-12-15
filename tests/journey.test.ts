import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { inCombat, mobsHere } from '@/engine/combat';
import { kindOf } from '@/engine/foes';
import { beat, createGame, playTurn } from '@/engine/game';
import { wayTo } from '@/engine/way';
import { purse, sellable, shopStock, shopsHere } from '@/engine/shop';
import { buyPrice, wearTrouble } from '@/models/gear';
import { statsLeft } from '@/models/stats';
import type { EquipSlot } from '@/models/types';
import { stepPlayerTowardTarget } from './fixtures/grid';

const START = 'temple-square';

/** Plays a whole life by typing, with no more sense than most: it fights, rests, offers, shops and trains. */
function live(seed: number, until: number, most: number) {
  const game = createGame({ seed });
  const { state } = game;
  const { character } = state;
  let turns = 0;
  /** Not there when called on: some have to be let out first. */
  const absent = new Set<string>();
  const type = (text: string) => {
    turns += 1;
    playTurn(game, text);
    for (let beats = 0; beats < 600 && (inCombat(world, state) || state.sweep?.length || state.resting); beats += 1) {
      stepPlayerTowardTarget(world, state);
      beat(game);
    }
  };
  const walk = (room: string) => {
    for (let step = 0; step < 80 && state.locationId !== room; step += 1) {
      if (character.hp.current < character.hp.max * 0.8) type('rest');
      const way = wayTo(game.world, state, room);
      if (!way) throw new Error(`No way from ${state.locationId} to ${room}`);
      type(`go ${way}`);
    }
  };
  /** How many levels below its own it dares: one, and another after each death, until it has won a few. */
  let care = 1;
  let wins = 0;
  const worn = (slot: EquipSlot) => world.items[character.equipment[slot] ?? '']?.level ?? 0;

  const town = () => {
    type('recall');
    walk('temple-altar');
    type('offer miniatures');
    while (statsLeft(character.attributes, character.level) > 0 && turns < most) {
      for (const stat of ['might', 'endurance', 'precision', 'agility', 'wits', 'resolve']) type(`train ${stat}`);
    }
    for (const shop of ['weapon-shop', 'armory', 'general-store']) {
      walk(shop);
      for (const item of sellable(world, state)) type(`sell ${item.shortName}`);
      const stock = shopsHere(world, state).flatMap((keeper) => shopStock(world, state, keeper));
      for (const item of stock.sort((x, y) => y.level! - x.level!)) {
        if (wearTrouble(character, item) || item.level! <= worn(item.slot!) + 1 || buyPrice(item) > purse(state)) continue;
        type(`buy ${item.name}`);
        type(`wear ${item.name}`);
      }
    }
  };

  while (character.level < until && turns < most) {
    const left = character.inventory.reduce((sum, { itemId, qty }) => sum + (world.items[itemId]?.miniature ? qty : 0), 0);
    if (left >= 6) town();
    if (character.hp.current < character.hp.max * 0.9) type('rest');
    const prey = Object.values(world.mobs)
      .filter((mob) => Object.values(world.locations).some((place) => place.mobs?.includes(mob.id)))
      .filter((mob) => !absent.has(mob.id) && (mob.rank === 'normal' || mob.rank === 'training'))
      .filter((mob) => state.mobs[mob.id]?.diedTurn === undefined && mob.level <= Math.max(1, character.level - care))
      .sort((x, y) => y.level - x.level)[0];
    if (!prey) {
      type('look');
      continue;
    }
    const lair = Object.values(world.locations).find((place) => place.mobs?.includes(prey.id))!.id;
    // Some live behind a hidden way, and whoever has not found it goes elsewhere.
    if (state.locationId !== lair && !wayTo(game.world, state, lair)) {
      absent.add(prey.id);
      continue;
    }
    walk(lair);
    const deaths = state.tally.deaths ?? 0;
    if (mobsHere(world, state).some((mob) => mob.id === prey.id)) type(`attack ${prey.shortName}`);
    else if (state.mobs[prey.id]?.diedTurn === undefined) absent.add(prey.id);
    type('wear all');
    const died = (state.tally.deaths ?? 0) > deaths;
    wins = died ? 0 : wins + 1;
    if (died) care += 1;
    else if (wins % 8 === 0) care = Math.max(1, care - 1);
  }
  return { game };
}

describe('the road to level 20', () => {
  it('reaches every room from the fountain, and back', () => {
    const { world: own, state } = createGame({ seed: 1 });
    const ways = (from: string) => own.locations[from]!.exits.map((exit) => exit.to);
    const reach = (from: string, next: (id: string) => string[]) => {
      const found = new Set([from]);
      for (const id of found) next(id).forEach((to) => found.add(to));
      return found;
    };
    expect(state.locationId).toBe(START);
    const all = Object.keys(own.locations);
    const back = (id: string) => all.filter((from) => ways(from).includes(id));
    // The Calibration Wing is where new characters wake, and is left for good: out of it, never into it.
    const wing = all.filter((id) => own.locations[id]!.wakeAt);
    expect(all.filter((id) => !wing.includes(id) && (!reach(START, ways).has(id) || !reach(START, back).has(id)))).toEqual([]);
    expect(wing.filter((id) => !reach(own.arrival!, ways).has(id) || !reach(id, ways).has(START))).toEqual([]);
    expect(wing.filter((id) => reach(START, ways).has(id))).toEqual([]);
  });

  it('has two kinds of monster or more at each level, and somewhere on the map for each room', () => {
    const kinds = Object.values(world.mobs).filter((mob) => kindOf(mob.id) === mob.id);
    for (let level = 1; level <= 20; level += 1) {
      expect(kinds.filter((mob) => mob.level === level).length, `level ${level}`).toBeGreaterThan(1);
    }
    const placed = Object.values(world.locations).map((room) => `${room.map?.x},${room.map?.y}`);
    expect(placed.filter((at, index) => placed.indexOf(at) !== index)).toEqual([]);
    const homes = Object.values(world.locations).flatMap((room) => room.mobs ?? []);
    // The arena waves are called up by the bell, and have no room of their own.
    expect([...homes].sort()).toEqual(Object.keys(world.mobs).filter((id) => !id.startsWith('arena-wave')).sort());
  });

  it.each([1, 2, 3])('can be walked by typing, from seed %s', (seed) => {
    const { game } = live(seed, 20, 30_000);
    expect(game.state.character.level).toBeGreaterThanOrEqual(20);
  }, 400_000);
});
