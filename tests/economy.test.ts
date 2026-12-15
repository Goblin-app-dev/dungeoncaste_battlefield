import { describe, expect, it } from 'vitest';
import { people } from '@/data/people';
import { world } from '@/data/world';
import { taskChance } from '@/engine/chance';
import { mobsHere } from '@/engine/combat';
import { beat, createGame, playTurn, type Game } from '@/engine/game';
import { slipIn } from '@/engine/notice';
import { mendMob, playerRecovery, recoveryPercent } from '@/engine/recovery';
import { shopStock } from '@/engine/shop';
import { addItem, attributeValue, createCharacter, inventoryQty } from '@/models/character';
import { COINS, EQUIP_SLOTS, buyPrice, gearStatMost, sellPrice } from '@/models/gear';
import { equipItem, fullHealth, unequipSlot } from '@/models/progression';
import { evenStats } from '@/models/stats';
import { fromSaveFile, toSaveFile } from '@/storage/save';

const gear = Object.values(world.items).filter((item) => item.slot);
const say = (game: Game, typed: string) =>
  playTurn(game, typed)
    .entries.map((entry) => entry.text)
    .join(' ');

describe('equipment', () => {
  it('has a level and a source, and stays inside the limits', () => {
    for (const item of gear) {
      expect(item.level, item.id).toBeGreaterThan(0);
      expect(item.source, item.id).toBeDefined();
      const points = Object.values(item.stats ?? {});
      const most = gearStatMost(item.level!);
      for (const value of points) expect(value, item.id).toBeLessThanOrEqual(most.one);
      // Nothing promises more than it can give.
      expect(points.reduce((sum, value) => sum + value, 0), item.id).toBeLessThanOrEqual(most.all);
    }
  });

  it('can be bought or found, every piece of it up to level 20', () => {
    const dropped = new Set(Object.values(world.mobs).flatMap((mob) => mob.loot ?? []));
    const found = new Set(Object.values(world.objects).flatMap((object) => [object.itemId, object.find?.itemId, ...(object.contents ?? [])]));
    for (const item of gear.filter(({ level = 1, source }) => level <= 20 && source === 'drop')) {
      expect(dropped.has(item.id) || found.has(item.id), item.id).toBe(true);
    }
    const sold = new Set(
      people.flatMap((person) => (person.shop?.slots ?? []).flatMap((slot) => (slot === 'ring' ? ['ring', 'ring2'] : [slot]))),
    );
    expect(EQUIP_SLOTS.filter((slot) => slot !== 'ranged' && !sold.has(slot))).toEqual([]);
  });

  it('never sells for more than it costs', () => {
    for (const item of gear) expect(sellPrice(item), item.id).toBeLessThan(buyPrice(item));
  });

  it('changes health by its Endurance, and cannot be used to heal', () => {
    const item = gear.find((each) => each.stats?.endurance && each.source !== 'starter')!;
    const character = createCharacter({ attributes: evenStats() });
    character.level = item.level!;
    character.hp = { max: fullHealth(world, character), current: 5 };
    addItem(character, item.id);
    const before = { max: character.hp.max, endurance: attributeValue(world, character, 'endurance') };
    equipItem(world, character, item);
    expect(attributeValue(world, character, 'endurance')).toBe(before.endurance + item.stats!.endurance!);
    expect(character.hp.max).toBeGreaterThan(before.max);
    unequipSlot(world, character, item.slot!);
    equipItem(world, character, item);
    expect(character.hp.current).toBe(5);
  });
});

describe('shops', () => {
  const shopping = (startAt: string, coins: number) => {
    const game = createGame({ startAt });
    addItem(game.state.character, COINS, coins);
    return game;
  };

  it('sell gear, and buy back what is not being worn', () => {
    const game = shopping('armory', 100);
    const item = world.items['wooden-buckler']!;
    expect(say(game, 'list')).toContain(item.name);
    expect(say(game, 'buy wooden buckler')).toContain('You buy');
    expect(inventoryQty(game.state.character, COINS)).toBe(100 - buyPrice(item));
    playTurn(game, 'wear wooden buckler');
    expect(say(game, 'sell wooden buckler')).toContain('Remove it first');
    playTurn(game, 'remove wooden buckler');
    expect(say(game, 'value wooden buckler')).toContain(String(sellPrice(item)));
    playTurn(game, 'sell wooden buckler');
    expect(inventoryQty(game.state.character, COINS)).toBe(100 - buyPrice(item) + sellPrice(item));
  });

  it('refuse what cannot be paid for, and give nothing for a starting kit', () => {
    const game = shopping('weapon-shop', 1);
    expect(say(game, 'buy training sword')).toContain('you have');
    expect(say(game, 'sell dagger')).toContain('Nobody here would give you anything');
    expect(inventoryQty(game.state.character, COINS)).toBe(1);
  });

  it('always have something for anyone of level 2 to 20', () => {
    const { state } = createGame();
    for (let level = 2; level <= 20; level += 1) {
      state.character.level = level;
      for (const person of people.filter((each) => each.shop?.slots)) {
        const stock = shopStock(world, state, person);
        expect(stock.length, `${person.id} at ${level}`).toBeGreaterThan(0);
        expect(stock.some((item) => item.level! <= level), `${person.id} at ${level}`).toBe(true);
      }
    }
  });
});

describe('people', () => {
  it('are each somewhere, once, and say something about everything they list', () => {
    for (const person of people) {
      const rooms = Object.values(world.locations).filter((room) => room.objects.includes(person.id));
      expect(rooms.map((room) => room.id), person.id).toHaveLength(1);
      const game = createGame({ startAt: rooms[0]!.id });
      expect(say(game, `talk to ${person.shortName}`)).toContain(person.greeting);
      for (const topic of person.topics!) {
        expect(say(game, `ask ${person.shortName} about ${topic.name}`), `${person.id}: ${topic.name}`).toContain(topic.says);
        for (const keyword of topic.keywords) {
          expect(say(game, `ask ${person.shortName} about ${keyword}`), `${person.id}: ${keyword}`).not.toContain('knows nothing');
        }
      }
    }
  });
});

describe('resting', () => {
  it('is five times as fast as standing, and ten times by the fountain', () => {
    const hall = createGame({ startAt: 'hall' });
    const standing = playerRecovery(world, hall.state);
    hall.state.resting = true;
    expect(playerRecovery(world, hall.state)).toBeCloseTo(standing * 5);
    const square = createGame();
    square.state.resting = true;
    expect(playerRecovery(world, square.state)).toBeCloseTo(standing * 10);
  });

  it('is faster with Endurance, which twice over at 50', () => {
    expect(recoveryPercent(50, true)).toBeCloseTo(recoveryPercent(0, true) * 2);
  });

  it('ends when something is done, and starts again when asked', () => {
    const game = createGame();
    game.state.character.hp.current = 1;
    playTurn(game, 'rest');
    beat(game);
    const { hp } = game.state.character;
    expect(hp.current).toBeGreaterThan(1);
    playTurn(game, 'look');
    const after = hp.current;
    expect(beat(game)).toBeNull();
    expect(hp.current).toBe(after);
  });

  it('is no faster for a monster than for a player standing, unless it regrows', () => {
    const def = { ...world.mobs.zombie!, hp: 1000 };
    const healed = (regrows?: number) => {
      const mob = { ...createGame().state.mobs.zombie!, hp: 1 };
      for (let count = 0; count < 10; count += 1) mendMob({ ...def, regrows }, mob);
      return mob.hp - 1;
    };
    const player = recoveryPercent(def.attributes.endurance) * 100;
    expect(Math.abs(healed() - player)).toBeLessThanOrEqual(1);
    expect(Math.abs(healed(4) - player * 4)).toBeLessThanOrEqual(1);
  });
});

describe('difficulty', () => {
  it('is harder above your level and easier below it', () => {
    const character = { ...createCharacter({ attributes: evenStats(5) }), level: 5 };
    const at = (level: number) => taskChance(world, character, 'lockpicking', 'easy', level);
    expect(at(6)).toBeLessThan(at(5));
    expect(at(4)).toBeGreaterThan(at(5));
  });
});

describe('going unseen', () => {
  const arrivals = () =>
    Array.from({ length: 80 }, (_, seed) => {
      const game = createGame({ seed: seed + 1, startAt: 'chapel' });
      game.state.character.level = 10;
      game.state.stealth = true;
      slipIn(world, game.state);
      return game;
    });

  it('works some of the time, until a noise is made', () => {
    const games = arrivals();
    const quiet = games.filter((game) => game.state.unseen);
    expect(quiet.length).toBeGreaterThan(0);
    expect(quiet.length).toBeLessThan(games.length);
    const game = quiet[0]!;
    playTurn(game, 'look');
    expect(game.state.unseen).toBe('chapel');
    expect(mobsHere(world, game.state).some((mob) => mob.state.engaged)).toBe(false);
    playTurn(game, 'search benches');
    expect(game.state.unseen).toBeUndefined();
  });
});

describe('recall', () => {
  it('goes back to the fountain, and not out of a fight', () => {
    const game = createGame({ startAt: 'graveyard-north' });
    playTurn(game, 'recall');
    expect(game.state.locationId).toBe('temple-square');
    const fight = createGame({ startAt: 'graveyard-road' });
    playTurn(fight, 'attack zombie');
    expect(say(fight, 'recall')).toContain('middle of a fight');
    expect(fight.state.locationId).toBe('graveyard-road');
  });
});

describe('a save', () => {
  it('cannot keep health or gear that its level does not allow', () => {
    const { state } = createGame();
    addItem(state.character, 'world-breaker');
    state.character.equipment.weapon = 'world-breaker';
    state.character.hp = { max: 9999, current: 9999 };
    const { character } = fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(state))))!.state;
    expect(character.equipment.weapon).toBeNull();
    expect(character.hp.max).toBe(fullHealth(world, character));
    expect(character.hp.current).toBe(character.hp.max);
  });
});
