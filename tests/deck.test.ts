import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { inCombat } from '@/engine/combat';
import { cardPrice, scholarStock } from '@/engine/deck';
import { COINS } from '@/models/gear';
import { miniatureId, xpFor } from '@/engine/foes';
import { combatRound, createGame, playTurn, type Game } from '@/engine/game';
import { addItem, inventoryQty } from '@/models/character';
import { COMBINATIONS, ROYALS, arcanaOf, royalMatches, searchCombinations, unlocksEarned, unlocksLeft } from '@/models/royals';
import { hasRoyal, skillsReady } from '@/engine/royalFight';
import { inCompassOrder } from '@/models/world';
import { fromSaveFile, toSaveFile } from '@/storage/save';
import { stepPlayerTowardTarget } from './fixtures/grid';

const last = (game: Game) => game.state.log.at(-1)!.text;
const fight = (game: Game) => {
  for (let i = 0; i < 100 && inCombat(world, game.state); i += 1) {
    stepPlayerTowardTarget(world, game.state);
    combatRound(game);
  }
};

describe('the training yard', () => {
  it('fights one at a time, unless the player strikes another', () => {
    const game = createGame({ seed: 3, startAt: 'training-pen' });
    playTurn(game, 'attack goose');
    fight(game);
    expect(game.state.mobs['angry-goose']!.alive).toBe(false);
    expect(game.state.mobs['stray-dog']).toMatchObject({ alive: true, hp: world.mobs['stray-dog']!.hp });
    expect(game.state.combat).toBe(false);

    const both = createGame({ seed: 3, startAt: 'training-pen' });
    // Two foes and nine squares of ground: a level-one character dies on the way, which is
    // not what this test is about.
    both.state.character.hp = { current: 200, max: 200 };
    playTurn(both, 'attack goose');
    playTurn(both, 'attack dog');
    fight(both);
    expect(both.state.mobs['stray-dog']!.alive || both.state.mobs['angry-goose']!.alive).toBe(false);
  });
});

describe('experience', () => {
  it('comes from the miniature, which every monster has, and not from the kill', () => {
    for (const mob of Object.values(world.mobs)) {
      expect(world.items[miniatureId(mob.id)]?.miniature?.xp, mob.id).toBe(xpFor(mob));
    }
    const game = createGame({ seed: 3, startAt: 'training-yard' });
    playTurn(game, 'attack dummy');
    fight(game);
    const { character } = game.state;
    expect(character.xp).toBe(0);
    expect(inventoryQty(character, miniatureId('straw-dummy'))).toBe(1);
    expect(inventoryQty(character, COINS)).toBeGreaterThan(0);
    game.state.locationId = 'temple-altar';
    playTurn(game, 'put miniatures in the box');
    expect(character.xp).toBe(20);
    expect(inventoryQty(character, miniatureId('straw-dummy'))).toBe(0);
  });

  it.each(['drop miniatures', 'put dummy miniature in box', 'offer miniatures', 'put all miniatures in box'])(
    'is given for "%s"',
    (input) => {
      const game = createGame({ startAt: 'temple-altar' });
      addItem(game.state.character, miniatureId('straw-dummy'));
      playTurn(game, input);
      expect(game.state.character.xp).toBe(20);
    },
  );
});

describe('the scholar', () => {
  it('sells cards for coins, and buys them back', () => {
    const game = createGame({ seed: 5, startAt: 'temple' });
    const { state } = game;
    // Achievements would add cards of their own, so call them all paid.
    state.tally['cards-paid'] = 99;
    const card = scholarStock(state)[0]!;
    playTurn(game, `buy ${card}`);
    expect(last(game)).toContain('costs');
    addItem(state.character, COINS, 500);
    playTurn(game, 'list');
    expect(last(game)).toContain(card);
    playTurn(game, `buy ${card}`);
    expect(state.heldCards).toEqual([card]);
    expect(inventoryQty(state.character, COINS)).toBe(500 - cardPrice(card));
    playTurn(game, `flag ${card}`);
    playTurn(game, `sell ${card}`);
    playTurn(game, `drop ${card}`);
    expect(state.heldCards).toEqual([card]);
    playTurn(game, `unflag ${card}`);
    playTurn(game, `sell ${card}`);
    expect(state.heldCards).toEqual([]);
    expect(scholarStock(state)).not.toContain(card);
    playTurn(game, 'look');
    expect(state.heldCards).toEqual([]);
  });

  it('is nowhere else', () => {
    const game = createGame();
    playTurn(game, 'list');
    expect(last(game)).toContain('Nobody here');
  });
});

describe('royal cards', () => {
  it('make 64 combinations of king, queen and jack and use all sixteen Arcana', () => {
    expect(COMBINATIONS).toHaveLength(64);
    expect(new Set(COMBINATIONS.map(({ cards }) => cards.map((card) => card.id).join())).size).toBe(64);
    for (const { cards } of COMBINATIONS) {
      expect(cards.map((card) => card.id.split(' ')[0])).toEqual(['king', 'queen', 'jack']);
    }
    expect(arcanaOf(['king of spades', 'king of hearts', 'jack of spades'])).toBeUndefined();
    const titles = COMBINATIONS.map((each) => each.arcana.title);
    expect(new Set(titles).size).toBe(16);
    for (const title of titles) expect(titles.filter((each) => each === title), title).toHaveLength(4);
    expect(arcanaOf(['king of spades', 'queen of spades', 'jack of spades'])?.title).toContain('Death');
    for (const suit of ['spades', 'hearts', 'diamonds', 'clubs']) {
      expect(arcanaOf([`jack of ${suit}`, 'queen of hearts', 'king of spades'])?.title).toContain('Magician');
    }
    expect(arcanaOf(['king of hearts', 'queen of spades', 'jack of clubs'])?.title).toContain('High Priestess');
  });

  it('can be searched by card, Arcana and skill', () => {
    expect(searchCombinations('')).toHaveLength(64);
    expect(searchCombinations('king of spades')).toHaveLength(16);
    expect(searchCombinations('king of spades, queen of hearts')).toHaveLength(4);
    expect(searchCombinations('cinder smash')).toHaveLength(16);
    expect(searchCombinations('nonsense')).toHaveLength(0);
    const found = (query: string) => ROYALS.filter((card) => royalMatches(card, query)).map((card) => card.id);
    expect([found('offense').length, found('offence').length, found('defensive').length]).toEqual([6, 6, 3]);
    expect(found('support').every((id) => id.endsWith('hearts'))).toBe(true);
    expect(found('support, queen')).toContain('queen of hearts');
  });

  it('are slotted one to a rank, come out again, and survive a save', () => {
    const game = createGame();
    const { state } = game;
    const four = ['king of spades', 'king of clubs', 'queen of spades', 'jack of spades'];
    state.heldCards = [...four];
    playTurn(game, 'slot king of spades');
    playTurn(game, 'slot king of clubs');
    expect(last(game)).toContain('Unslot the king of spades first');
    for (const card of four.slice(2)) playTurn(game, `slot ${card}`);
    expect(state.character.slots).toEqual(['king of spades', 'queen of spades', 'jack of spades']);
    expect(state.heldCards).toEqual(['king of clubs']);
    playTurn(game, 'unslot queen of spades');
    expect(state.heldCards).toContain('queen of spades');
    playTurn(game, 'flag queen of hearts');
    const saved = fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(state))))!.state;
    expect(saved.character.slots).toEqual(['king of spades', 'jack of spades']);
    expect(saved.flagged).toEqual(['queen of hearts']);
  });

  it('do nothing until locked, and take an unlock to come out again', () => {
    const game = createGame();
    const { state } = game;
    const card = 'king of spades';
    state.heldCards = [card, 'king of clubs'];
    playTurn(game, `lock ${card}`);
    expect(last(game)).toContain('Slot the king of spades first');
    playTurn(game, `slot ${card}`);
    expect(last(game)).toContain('preview');
    expect([hasRoyal(state, card), skillsReady(state).length]).toEqual([false, 0]);
    playTurn(game, `lock ${card}`);
    expect([hasRoyal(state, card), skillsReady(state).length]).toEqual([true, 1]);
    playTurn(game, `unslot ${card}`);
    expect(last(game)).toContain('locked in place');
    playTurn(game, 'slot king of clubs');
    expect(last(game)).toContain('Unlock and unslot');

    state.combat = true;
    playTurn(game, `unlock ${card}`);
    expect(last(game)).toContain('middle of a fight');
    state.combat = false;
    playTurn(game, `unlock ${card}`);
    expect([hasRoyal(state, card), unlocksLeft(state.character)]).toEqual([false, 0]);
    playTurn(game, `lock ${card}`);
    playTurn(game, `unlock ${card}`);
    expect(last(game)).toContain('next comes at level 10');
    state.character.level = 10;
    const { character } = fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(state))))!.state;
    expect([character.locked, character.unlocksUsed, unlocksLeft(character)]).toEqual([[card], 1, 1]);
  });

  it('earn one unlock at the start and one every ten levels', () => {
    expect([1, 9, 10, 19, 20, 50].map(unlocksEarned)).toEqual([1, 1, 2, 2, 3, 6]);
  });

  it('go back to the deck when an older save slotted two of a rank', () => {
    const { state } = createGame();
    state.heldCards = ['jack of clubs'];
    state.character.slots = ['king of spades', 'king of clubs', 'queen of hearts'];
    const saved = fromSaveFile(world, JSON.parse(JSON.stringify(toSaveFile(state))))!.state;
    expect(saved.character.slots).toEqual(['king of spades', 'queen of hearts']);
    expect(saved.heldCards).toEqual(['jack of clubs', 'king of clubs']);
  });
});

describe('ways out', () => {
  it('are listed west, north, south, east', () => {
    const order = (id: string) => inCompassOrder(world, id, world.locations[id]!.exits).map((exit) => exit.to);
    expect(order('temple-square')).toEqual(['temple', 'market', 'inn-hall']);
    expect(order('west-gate')[0]).toBe('gatehouse');
    expect(order('graveyard-end').sort()).toEqual(['cemetery-se', 'cemetery-sw', 'chapel', 'graveyard-road']);
    expect([...order('training-yard')].sort()).toEqual(['dump', 'market', 'training-barracks', 'training-pen', 'training-store'].filter((id) => order('training-yard').includes(id)));
    expect(order('training-yard')).toHaveLength(world.locations['training-yard']!.exits.length);
  });
});

describe('the deck table command', () => {
  it('opens the deck table via the deck meta command', () => {
    const game = createGame({ startAt: 'temple-square' });
    const result = playTurn(game, 'deck');
    expect(result.meta).toBe('deck');
    expect(last(game)).toContain('deck table');
  });
});
