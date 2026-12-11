import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';
import { combatNumbers, gearChanges } from '@/engine/gearStats';
import { purse } from '@/engine/shop';
import { dueTip } from '@/engine/tips';
import { addItem } from '@/models/character';
import { objectState } from '@/models/world';

const pipe = world.items['rusted-iron-pipe']!;

describe('equipment numbers', () => {
  it('says what wearing would change, and leaves the character alone until it is done', () => {
    const game = createGame({ seed: 1 });
    addItem(game.state.character, pipe.id);
    const before = JSON.stringify(game.state.character);
    const damage = gearChanges(world, game.state, [pipe]).find((row) => row.label === 'Damage a hit')!;
    expect(damage.better).toBe(true);
    expect(JSON.stringify(game.state.character)).toBe(before);

    playTurn(game, 'wield pipe');
    expect(combatNumbers(world, game.state).hit.join('–')).toBe(damage.to);
    expect(game.state.log.at(-1)!.text).toContain(`Damage a hit ${damage.from} → ${damage.to}`);
  });
});

describe('a purse of coins', () => {
  it('is money as soon as it is taken', () => {
    const game = createGame({ seed: 1, startAt: 'cellar' });
    Object.assign(objectState(game.state, world, 'strongbox'), { locked: false, trapDisarmed: true });
    playTurn(game, 'open strongbox');
    const had = purse(game.state);
    playTurn(game, 'get all strongbox');
    expect(purse(game.state)).toBe(had + 25);
    expect(game.state.character.inventory.some((entry) => entry.itemId === 'silver-purse')).toBe(false);
  });
});

describe('tips', () => {
  it('says each once, and nothing when the guide is off', () => {
    const game = createGame({ seed: 1, startAt: world.arrival });
    expect(dueTip(world, game.state, new Set())?.id).toBe('wake');
    expect(dueTip(world, game.state, new Set(['wake']))).toBeUndefined();
    addItem(game.state.character, 'miniature-pillbug');
    expect(dueTip(world, game.state, new Set(['wake']))?.id).toBe('miniature');
    game.state.guide = 'off';
    expect(dueTip(world, game.state, new Set())).toBeUndefined();
  });
});
