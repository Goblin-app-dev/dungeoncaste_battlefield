import { placesFor, isLight } from '../src/models/gear';
import { describe, expect, it } from 'vitest';
import { people } from '@/data/people';
import { world } from '@/data/world';
import { between } from '@/engine/chance';
import { beat, createGame, playTurn, type Game } from '@/engine/game';
import { addItem, inventoryQty } from '@/models/character';
import { COINS } from '@/models/gear';
import { fullHealth, gainXp, xpForLevel } from '@/models/progression';
import { fromSaveFile, toSaveFile } from '@/storage/save';

/** What must hold whatever anybody types. */
function check({ state }: Game, typed: string) {
  const { character } = state;
  expect(character.hp.max, typed).toBe(fullHealth(world, character));
  expect(character.hp.current, typed).toBeGreaterThan(0);
  expect(character.hp.current, typed).toBeLessThanOrEqual(character.hp.max);
  for (const entry of character.inventory) {
    expect(world.items[entry.itemId], `${typed}: ${entry.itemId}`).toBeDefined();
    expect(Number.isInteger(entry.qty) && entry.qty > 0, `${typed}: ${entry.itemId} ${entry.qty}`).toBe(true);
  }
  for (const [slot, id] of Object.entries(character.equipment)) {
    if (!id) continue;
    if (!(slot === 'shield' && isLight(world.items[id]))) expect(placesFor(world.items[id]!), typed).toContain(slot);
    expect(world.items[id]!.level ?? 1, typed).toBeLessThanOrEqual(character.level);
    expect(inventoryQty(character, id), typed).toBeGreaterThan(0);
  }
  expect(world.locations[state.locationId], typed).toBeDefined();
}

describe('whatever is typed', () => {
  const rooms = Object.keys(world.locations);
  const words = [
    ...Object.values(world.items).map((item) => item.shortName),
    ...Object.values(world.objects).map((object) => object.shortName),
    ...Object.values(world.mobs).map((mob) => mob.shortName),
    ...people.flatMap((person) => person.topics!.map((topic) => topic.name)),
    'all', 'it', '5 of hearts', '', 'coins', 'nothing', '-1 coins', '0',
  ];
  const verbs = [
    'buy', 'sell', 'value', 'get', 'drop', 'wear', 'remove', 'attack', 'consider', 'open', 'search', 'push', 'climb', 'eat',
    'put', 'ask', 'talk to', 'trade for', 'rest', 'look', 'n', 's', 'e', 'w', 'u', 'd', 'recall', 'heal', 'flee', 'use', 'list', 'train might',
  ];

  it.each([1, 2, 3, 4, 5, 6])('a character stays whole, seed %i', (seed) => {
    const game = createGame({ seed });
    const level = seed * 4 - 3;
    gainXp(world, game.state.character, xpForLevel(level));
    addItem(game.state.character, COINS, 5000);
    const dice = createGame({ seed: seed + 100 }).state;
    const pick = <T>(list: T[]) => list[between(dice, [0, list.length - 1])]!;
    for (let step = 0; step < 1500; step += 1) {
      if (step % 60 === 0) {
        game.state.locationId = pick(rooms);
        game.state.combat = false;
      }
      const typed = `${pick(verbs)} ${pick(words)}`.trim();
      playTurn(game, typed);
      check(game, typed);
      beat(game);
      check(game, `a beat after ${typed}`);
    }
    const kept = JSON.parse(JSON.stringify(game.state.character));
    const back = fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(game.state))))!.state.character;
    expect(back.equipment).toEqual(kept.equipment);
    expect(back.hp).toEqual(kept.hp);
  }, 400_000);
});
