import { describe, expect, it } from 'vitest';
import { achievementPools } from '@/data/achievements';
import {
  CARD_DROP,
  CARDS_FOUND,
  ROYAL_CHANCE_BY_RANK,
  dropsCard,
  findCard,
  isGiven,
  openAchievements,
  settleCards,
} from '@/engine/cards';
import { downPlayer } from '@/engine/combat';
import { combatRound, createGame, playTurn, searchRound, type Game } from '@/engine/game';
import { deeds, describeFirst, emptyRecords, recordKill } from '@/engine/records';
import { nextSteps } from '@/engine/suggest';
import { NUMBER_CARDS, achievementMax, cardWorth, cardsFromLevels, suitTotal } from '@/models/cards';
import { CORPSE_ID, itemsInside, visibleObjects } from '@/models/world';
import { fromSaveFile, toSaveFile } from '@/storage/save';
import { towerGame } from './fixtures/tower';

const said = (game: Game) => game.state.log.map((entry) => entry.text).join('\n');
const give = (game: Game, itemId: string, qty = 1) => game.state.character.inventory.push({ itemId, qty });

/** A character for whom each of these chances comes up. */
function lucky(...ids: string[]): number {
  let seed = 1;
  while (!ids.every((id) => isGiven({ ...createGame().state, seed }, id))) seed += 1;
  return seed;
}
const chanced = (game: Pick<Game, 'state' | 'world'>) =>
  game.state.achievements.filter((id) => !game.world.achievements.find((entry) => entry.id === id)!.sure);

describe('number cards', () => {
  it('come from prime levels', () => {
    expect([1, 2, 3, 4, 5, 6, 7].map(cardsFromLevels)).toEqual([0, 1, 2, 2, 3, 3, 4]);
  });

  it('can all be in use at level 1', () => {
    const game = createGame({ seed: 1 });
    game.state.heldCards = [...NUMBER_CARDS];
    for (const card of NUMBER_CARDS) playTurn(game, `use ${card}`);
    expect(game.state.character.cards).toHaveLength(NUMBER_CARDS.length);
  });

  it('go into the deck for an achievement, and wait there until used', () => {
    const game = createGame({ seed: lucky('first-water') });
    playTurn(game, 'drink from fountain');
    const { character, heldCards } = game.state;
    expect(chanced(game)).toEqual(['first-water']);
    expect(character.cards).toEqual([]);
    expect(heldCards).toHaveLength(1);
    expect(game.state.newCards).toEqual(heldCards);
    expect(character.xp).toBe(0);
    const card = heldCards![0]!;
    playTurn(game, `use ${card}`);
    expect(character.cards).toEqual([card]);
    expect(game.state.heldCards).toEqual([]);
    playTurn(game, 'look');
    expect(character.cards).toEqual([card]);
    expect(game.state.heldCards).toEqual([]);
  });

  it('each raise what their suit does, and high ones by more', () => {
    const { state } = createGame({ seed: 7 });
    state.character.cards.push('2 of clubs', '9 of clubs');
    expect(suitTotal(state.character, 'clubs')).toBe(cardWorth('2 of clubs') + cardWorth('9 of clubs'));
    expect(suitTotal(state.character, 'spades')).toBe(0);
    expect(cardWorth('9 of clubs')).toBeGreaterThan(cardWorth('2 of clubs'));
  });

  it('stop coming from achievements at the most for a level, and start again at the next', () => {
    const seed = lucky('first-water', 'over-the-threshold', 'first-blood', 'gravedigger-1', 'trailblazer-1');
    const { state, world } = createGame({ seed });
    state.tally.kills = 5;
    state.tally.corpses = 1;
    state.firsts = Array.from({ length: 10 }, (_, index) => `x:${index}`);
    state.visited.push('hall');
    state.tried = ['drink:fountain'];
    settleCards(world, state);
    expect(chanced({ state, world })).toHaveLength(achievementMax(1));
    // The ones that are certain come on top, and each pays a card.
    expect(state.achievements).toContain('miniature-collector-1');
    expect(state.heldCards).toHaveLength(state.achievements.length);
    settleCards(world, state);
    expect(chanced({ state, world })).toHaveLength(achievementMax(1));
  });

  it('come once from a stocked container', () => {
    const game = createGame({ seed: 7, startAt: 'hall' });
    const { state } = game;
    state.objectStates.chest = { ...state.objectStates.chest, locked: false };
    const total = () => state.tally[CARDS_FOUND] ?? 0;
    playTurn(game, 'open chest');
    expect(total()).toBe(1);
    playTurn(game, 'close chest');
    playTurn(game, 'open chest');
    expect(total()).toBe(1);
  });

  it('are never carried', () => {
    const { world } = createGame();
    for (const card of NUMBER_CARDS) expect(world.items[card]).toBeUndefined();
  });

  it('drop rarely from normal kills and give bosses a strong chance at royal cards', () => {
    expect(CARD_DROP.normal).toBeLessThanOrEqual(5);
    expect(CARD_DROP.boss).toBe(100);
    expect(ROYAL_CHANCE_BY_RANK.boss).toBeGreaterThanOrEqual(50);

    let normalDrops = 0;
    let bossRoyals = 0;
    for (let seed = 1; seed <= 200; seed += 1) {
      const normalGame = createGame({ seed });
      normalGame.state.tally.kills = seed;
      if (dropsCard(normalGame.state, 'normal')) normalDrops += 1;

      const bossGame = createGame({ seed: seed * 17 });
      const card = findCard(bossGame.state, false, 'boss');
      if (card && /^(jack|queen|king) of /.test(card)) bossRoyals += 1;
    }
    expect(normalDrops).toBeLessThan(20);
    expect(bossRoyals).toBeGreaterThan(100);
  });
});

describe('achievements', () => {
  it('have their own ids, and tiers that follow real ones and ask for more', () => {
    const game = createGame();
    const ids = achievementPools.map((entry) => entry.id);
    // Somebody who has been everywhere and killed everything has done all that the later levels ask.
    const done = createGame({ seed: 1 });
    done.state.visited = Object.keys(done.world.locations);
    for (const id of Object.keys(done.world.mobs)) done.state.tally[`kill:${id}`] = 1;
    const later = achievementPools.filter((entry) => entry.level >= 6 && !entry.progress && !entry.sure);
    expect(later.filter((entry) => !entry.done(done.state, done.world)).map((entry) => entry.id)).toEqual([]);
    expect(new Set(later.map((entry) => entry.level)).size).toBe(15);
    expect(new Set(ids).size).toBe(ids.length);
    for (const entry of achievementPools.filter((tier) => tier.after)) {
      const before = achievementPools.find((tier) => tier.id === entry.after)!;
      expect(entry.level).toBeGreaterThan(before.level);
      expect(entry.progress!(game.state, game.world)[1]).toBeGreaterThan(
        before.progress!(game.state, game.world)[1],
      );
    }
  });

  it('open a tier only after the one before, and count from the start', () => {
    const { world, state } = createGame({ seed: lucky('gravedigger-1', 'gravedigger-2') });
    const open = () => openAchievements(world, state).map((entry) => entry.id);
    state.tally.kills = 30;
    state.character.level = 4;
    expect(open()).not.toContain('gravedigger-2');
    state.achievements.push('first-blood');
    settleCards(world, state);
    expect(state.achievements).toEqual(expect.arrayContaining(['gravedigger-1', 'gravedigger-2']));
    expect(state.achievements).not.toContain('gravedigger-3');
  });

  it('get one chance in five, and a miss is for good and opens what followed', () => {
    let seed = 1;
    while (isGiven({ ...createGame().state, seed }, 'gravedigger-1')) seed += 1;
    const { world, state } = createGame({ seed });
    state.tally.kills = 5;
    settleCards(world, state);
    expect(state.achievements).not.toContain('gravedigger-1');
    expect(state.tally['missed:gravedigger-1']).toBe(1);
    state.character.level = 4;
    const open = openAchievements(world, state).map((entry) => entry.id);
    expect(open).not.toContain('gravedigger-1');
    expect(open).toContain('gravedigger-2');
    const given = Array.from({ length: 1000 }, (_, at) => isGiven({ ...state, seed: at * 7919 }, 'evensong'));
    expect(given.filter(Boolean).length).toBeGreaterThan(60);
    expect(given.filter(Boolean).length).toBeLessThan(140);
  });

  it('are certain for a new place, a first boss, a far bigger foe and every tenth level', () => {
    const { world, state } = createGame({ seed: 7 });
    settleCards(world, state);
    // Where you woke is not a find.
    expect(state.achievements).toEqual([]);
    state.visited.push('graveyard-north');
    settleCards(world, state);
    expect(state.achievements).toEqual(['found:the graveyard']);
    recordKill(world, state, 'queen-spider', undefined);
    state.character.level = 10;
    settleCards(world, state);
    expect(state.achievements).toEqual(
      expect.arrayContaining(['first-boss', 'fell:queen-spider', 'twice-your-size', 'three-times-over', 'four-times-over', 'level-10']),
    );
    expect(state.achievements).not.toContain('first-mini-boss');
    expect(state.heldCards).toHaveLength(state.achievements.length + cardsFromLevels(10));
  });

  it('measure a far bigger foe against the level it was met at', () => {
    const { world, state } = createGame();
    state.character.level = 9;
    recordKill(world, state, 'ghoul', undefined, 1);
    expect(state.tally['feat:x3']).toBe(1);
    expect(state.tally['feat:x4']).toBeUndefined();
  });
});

describe('a corpse', () => {
  function fallen(): Game {
    const game = towerGame({ seed: 7 });
    give(game, 'spider-silk', 3);
    downPlayer(game.world, game.state, 'You fall.');
    return game;
  }

  it('keeps the pack where you fell, but not what you were using', () => {
    const game = towerGame({ seed: 7 });
    const { equipment } = game.state.character;
    const keys = Object.values(game.world.items).filter((item) => item.keyFor);
    give(game, keys[0]!.id);
    give(game, 'spider-silk', 3);
    downPlayer(game.world, game.state, 'You fall.');
    const held = game.state.character.inventory.map((entry) => entry.itemId);
    expect(held).toContain(keys[0]!.id);
    for (const worn of Object.values(equipment)) if (worn) expect(held).toContain(worn);
    expect(held).not.toContain('spider-silk');
    expect(game.state.corpse).toBe('gatehouse');
    expect(visibleObjects(game.world, game.state, 'gatehouse').map((object) => object.id)).toContain(CORPSE_ID);
    expect(visibleObjects(game.world, game.state, 'hall').map((object) => object.id)).not.toContain(CORPSE_ID);
  });

  it('is recovered by emptying it, and counted once', () => {
    const game = fallen();
    game.state.locationId = 'gatehouse';
    expect(nextSteps(game.world, game.state).map((step) => step.command)).toContain('get all corpse');
    playTurn(game, 'get all corpse');
    expect(game.state.character.inventory).toContainEqual(expect.objectContaining({ itemId: 'spider-silk', qty: 3 }));
    expect(game.state.corpse).toBeUndefined();
    expect(game.state.tally.corpses).toBe(1);
    expect(game.state.achievements).toContain('miniature-collector-1');
    playTurn(game, 'get all corpse');
    expect(game.state.tally.corpses).toBe(1);
  });

  it('can be recovered with nothing on it', () => {
    const game = towerGame({ seed: 7 });
    game.state.character.inventory = [];
    for (const slot of Object.keys(game.state.character.equipment) as Array<keyof typeof game.state.character.equipment>) {
      game.state.character.equipment[slot] = null;
    }
    downPlayer(game.world, game.state, 'You fall.');
    game.state.locationId = 'gatehouse';
    playTurn(game, 'get all corpse');
    expect(game.state.corpse).toBeUndefined();
    expect(game.state.tally.corpses).toBe(1);
  });

  it('gathers everything into the new body on a second death', () => {
    const game = fallen();
    game.state.locationId = 'hall';
    give(game, 'spider-silk', 2);
    downPlayer(game.world, game.state, 'You fall.');
    expect(game.state.corpse).toBe('hall');
    expect(itemsInside(game.state, CORPSE_ID).find((entry) => entry.itemId === 'spider-silk')?.qty).toBe(5);
  });

  it('survives a save, and older saves load without one', () => {
    const game = fallen();
    const text = JSON.stringify(toSaveFile(game.state));
    const back = fromSaveFile(game.world, JSON.parse(text))!;
    expect(back.state.corpse).toBe('gatehouse');
    const old = JSON.parse(text);
    delete old.state.tally;
    delete old.state.corpse;
    delete old.state.firsts;
    expect(fromSaveFile(game.world, old)!.state).toMatchObject({ tally: {}, firsts: [] });
  });
});

describe('records', () => {
  it('pass the largest kill to whoever betters it', () => {
    const book = emptyRecords();
    const first = createGame();
    first.state.character.name = 'Ada';
    recordKill(first.world, first.state, 'ghoul', book);
    const second = createGame();
    second.state.character.name = 'Bram';
    recordKill(second.world, second.state, 'ghoul', book);
    expect(book.largest?.by).toBe('Ada');
    expect(second.state.tally.largestKills).toBeUndefined();
    recordKill(second.world, second.state, 'queen-spider', book);
    expect(book.largest).toMatchObject({ mobId: 'queen-spider', by: 'Bram' });
  });

  it('give each first to one character only', () => {
    const book = emptyRecords();
    const [ada, bram] = [towerGame({ seed: 7 }), towerGame({ seed: 7 })];
    ada.records = book;
    bram.records = book;
    playTurn(ada, 'search');
    while (ada.state.sweep) searchRound(ada);
    expect(ada.state.firsts.length).toBeGreaterThan(0);
    expect(said(ada)).toContain('First ever to ');
    playTurn(bram, 'search');
    while (bram.state.sweep) searchRound(bram);
    expect(bram.state.discovered).toEqual(ada.state.discovered);
    expect(bram.state.firsts).toEqual([]);
  });

  it('do not count getting your own kit back', () => {
    const game = towerGame({ seed: 7 });
    game.records = emptyRecords();
    playTurn(game, 'drop tinderbox');
    playTurn(game, 'get tinderbox');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toContain('tinderbox');
    expect(game.state.firsts).toEqual([]);
  });

  it('are not handed straight back after a reset', () => {
    const game = towerGame({ seed: 7 });
    game.records = emptyRecords();
    playTurn(game, 'search');
    while (game.state.sweep) searchRound(game);
    game.records = emptyRecords();
    playTurn(game, 'wait');
    expect(game.records.firsts).toEqual({});
  });

  it('are left alone without a book, while the kill still counts', () => {
    const { world, state } = createGame();
    recordKill(world, state, 'ghoul', undefined);
    expect(state.tally).toMatchObject({ kills: 1, 'kill:ghoul': 1, strongest: 3 });
  });

  it('are set by a killing blow in play', () => {
    const game = towerGame({ seed: 7 });
    game.records = emptyRecords();
    game.state.locationId = Object.values(game.world.locations).find((room) => room.mobs?.includes('ghoul'))!.id;
    const mob = game.state.mobs.ghoul!;
    mob.hp = 1;
    playTurn(game, 'attack ghoul');
    for (let turn = 0; turn < 40 && mob.alive; turn += 1) {
      game.state.character.hp.current = 10;
      combatRound(game);
    }
    expect(game.state.tally.kills).toBe(1);
    expect(game.records.largest?.mobId).toBe('ghoul');
    expect(game.state.firsts).toContain('kill:ghoul');
  });

  it('have words for every first, and enough of them to finish the count', () => {
    const { world, state } = createGame();
    state.visited = Object.keys(world.locations);
    state.discovered = Object.values(world.objects).filter((o) => o.hidden).map((o) => o.id);
    state.character.inventory = Object.keys(world.items).map((itemId) => ({ itemId, qty: 1 }));
    state.character.level = 6;
    for (const id of Object.keys(world.mobs)) state.tally[`kill:${id}`] = 1;
    for (const object of Object.values(state.objectStates)) object.open = true;
    state.tried = Object.values(world.objects).flatMap((o) => o.actions.map((verb) => `${verb}:${o.id}`));
    const all = deeds(world, state);
    for (const key of all) expect(describeFirst(world, key)).not.toContain(key.split(':')[0] + ':');
    expect(all.length).toBeGreaterThan(80);
  });
});
