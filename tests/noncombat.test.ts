import { describe, expect, it } from 'vitest';
import { createGame, playTurn, restRound } from '../src/engine/game';
import { generate, genId, rarityOf } from '../src/engine/gearGen';
import { readBy } from '../src/engine/lore';
import { bandagePercent } from '../src/engine/commands';
import { haggled } from '../src/engine/shop';
import { artBlock } from '../src/engine/artFight';

const said = (entries: { text: string }[]) => entries.map((each) => each.text).join(' ');

describe('non-combat skills', () => {
  it('bandages a wound between fights, and then has to wait', () => {
    const game = createGame({ seed: 4 });
    game.state.character.skills.firstaid = 1;
    game.state.character.hp = { current: 10, max: 100 };
    expect(said(playTurn(game, 'bandage').entries)).toMatch(/recover 2\d/);
    expect(said(playTurn(game, 'bandage').entries)).toMatch(/still fresh|not hurt/);
  });

  it('needs a point before it does anything', () => {
    const game = createGame({ seed: 4 });
    expect(said(playTurn(game, 'bandage').entries)).toMatch(/not trained/);
    expect(said(playTurn(game, 'tracks').entries)).toMatch(/not trained/);
  });

  it('takes a skill point for each', () => {
    const game = createGame({ seed: 4 });
    game.state.character.level = 10;
    for (const name of ['disarm', 'haggling', 'first aid', 'tracking']) playTurn(game, `train ${name} 1`);
    expect(game.state.character.training).toMatchObject({ disarm: 1, haggling: 1, firstaid: 1, tracking: 1 });
  });
});

describe('spirit after a fight', () => {
  it('stays spent, then creeps back', () => {
    const game = createGame({ seed: 4 });
    game.state.character.spirit = 5;
    playTurn(game, 'look');
    expect(game.state.character.spirit).toBeGreaterThan(5);
    expect(game.state.character.spirit).toBeLessThan(10);
  });

  it('returns much faster to someone meditating, who heals nothing', () => {
    const game = createGame({ seed: 4 });
    game.state.character.skills.meditation = 2;
    game.state.character.spirit = 0;
    game.state.character.hp = { current: 10, max: 100 };
    playTurn(game, 'meditate');
    for (let beat = 0; beat < 15 && game.state.resting; beat += 1) restRound(game);
    expect(game.state.character.spirit).toBeUndefined();
    expect(game.state.resting).toBeFalsy();
    expect(game.state.character.hp.current).toBeLessThan(20);
  });
});

describe('paid identification', () => {
  it('shows everything about the piece from then on', () => {
    const id = Array.from({ length: 400 }, (_, seed) => genId(20, seed + 1)).find((each) => rarityOf(generate(each)!) === 'legendary')!;
    const game = createGame({ seed: 4, startAt: 'general-store' });
    game.state.character.inventory.push({ itemId: id, qty: 1 }, { itemId: 'coins', qty: 100000 });
    const item = game.world.items[id]!;
    expect(readBy(game.world, game.state.character, item).name).toBe(item.base);
    expect(said(playTurn(game, `identify ${item.shortName}`).entries)).toContain(item.name);
    expect(readBy(game.world, game.state.character, item)).toBe(item);
  });
});

describe('trained points', () => {
  it('count for First Aid, Tracking, Haggling and Meditation', () => {
    const game = createGame({ seed: 4 });
    game.state.character.level = 10;
    for (const name of ['haggling 5', 'first aid 1', 'tracking 1', 'meditation 5']) playTurn(game, `train ${name}`);
    expect(haggled(game.state)).toBe(10);
    expect(bandagePercent(game.world, game.state.character)).toBeGreaterThan(20 + 0.5);
    game.state.character.hp = { current: 10, max: 100 };
    expect(said(playTurn(game, 'bandage').entries)).toMatch(/recover/);
    expect(said(playTurn(game, 'tracks').entries)).not.toMatch(/not trained/);
  });
});

describe('states that used to do nothing', () => {
  it('silences a shouted skill', () => {
    const game = createGame({ seed: 4 });
    expect(artBlock(game.world, game.state, 'taunt')).toBeUndefined();
    game.state.fight = { ...(game.state.fight ?? {}), beat: 1, ready: {}, effects: { active: { silence: { until: 3, stacks: 1 } }, immune: {} } } as never;
    expect(artBlock(game.world, game.state, 'taunt')).toMatch(/silenced/);
    expect(artBlock(game.world, game.state, 'kick')).toBeUndefined();
  });
});

describe('tracks', () => {
  const tracker = (seed: number) => {
    const game = createGame({ seed });
    game.state.character.level = 10;
    playTurn(game, 'train tracking 5');
    game.state.locationId = 'graveyard-north';
    return game;
  };

  it('asks for a name, and finds nothing by a name that is not about', () => {
    const game = tracker(1);
    expect(said(playTurn(game, 'tracks').entries)).toMatch(/Track what\?/);
    expect(said(playTurn(game, 'tracks dragon').entries)).toMatch(/no sign of anything by that name/);
  });

  it('gives the way to a named monster on a pass, and nothing more on a miss', () => {
    const results = Array.from({ length: 12 }, (_, seed) => said(playTurn(tracker(seed), 'tracks skeleton').entries));
    expect(results.some((text) => /The trail of the skeleton leads (north|south|east|west|up|down)\b/i.test(text))).toBe(true);
    for (const text of results) expect(text).toMatch(/trail of the skeleton leads|cannot tell which way/i);
  });
});
