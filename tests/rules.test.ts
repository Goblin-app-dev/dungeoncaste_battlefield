import { describe, expect, it } from 'vitest';
import { actionLibrary } from '@/data/actions';
import { taskChance } from '@/engine/chance';
import { defineWorld } from '@/models/world';
import { createGameState } from '@/engine/state';
import { towerGame } from './fixtures/tower';
import { objectToTarget } from '@/engine/targets';
import {
  applyEffects,
  canRun,
  checkRequirements,
  evaluateRequirement,
  executeAction,
  performCheck,
  previewCheck,
} from '@/engine/rules';
import { attempt, between, chanceWith, drawAt } from '@/engine/chance';
import type { Requirement } from '@/models/types';
import { miniWorldInput } from './fixtures/miniWorld';

const world = defineWorld({ ...miniWorldInput, actions: actionLibrary });

function freshState() {
  return createGameState(world, { silent: true });
}

/** First seed whose first draw falls in a range, 0 to 100. */
function seedDrawing(min: number, max: number): number {
  for (let seed = 0; seed < 100000; seed += 1) {
    const value = drawAt(seed, 0);
    if (value >= min && value < max) return seed;
  }
  throw new Error(`no seed draws ${min} to ${max}`);
}

describe('chance', () => {
  it('is reproducible and between 0 and 100', () => {
    for (let index = 0; index < 200; index += 1) {
      const value = drawAt(42, index);
      expect(value).toBe(drawAt(42, index));
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(100);
    }
  });

  it('comes true as often as it says', () => {
    for (const chance of [5, 30, 50, 80, 95]) {
      const state = freshState();
      let wins = 0;
      for (let i = 0; i < 20000; i += 1) {
        if (attempt(state, chance).endsWith('success')) wins += 1;
      }
      expect(Math.abs((wins / 20000) * 100 - chance)).toBeLessThan(1.5);
    }
  });

  it('adds what it is given and is never certain or hopeless', () => {
    expect(chanceWith(40, 3.4)).toBe(43.4);
    expect(chanceWith(40, 100)).toBe(95);
    expect(chanceWith(40, -100)).toBe(5);
  });

  it('spreads damage over the whole range', () => {
    const state = freshState();
    const seen = new Set(Array.from({ length: 200 }, () => between(state, [3, 6])));
    expect([...seen].sort()).toEqual([3, 4, 5, 6]);
  });
});

describe('requirements', () => {
  const state = freshState();
  const check = (requirement: Requirement) => evaluateRequirement(requirement, world, state);

  it('checks skills including attribute modifier and rank', () => {
    expect(check({ kind: 'skill', id: 'lockpicking', op: '>=', value: 1 }).ok).toBe(true);
    expect(check({ kind: 'skill', id: 'lockpicking', op: '>=', value: 99 })).toEqual({
      ok: false,
      reason: 'You lack the lockpicking to do that.',
    });
  });

  it('checks attributes', () => {
    expect(check({ kind: 'attribute', id: 'might', op: '>=', value: 5 }).ok).toBe(true);
    expect(check({ kind: 'attribute', id: 'might', op: '>=', value: 20 }).ok).toBe(false);
  });

  it('checks inventory', () => {
    expect(check({ kind: 'item', id: 'iron-key' }).ok).toBe(false);
    state.character.inventory.push({ itemId: 'iron-key', qty: 1 });
    expect(check({ kind: 'item', id: 'iron-key' }).ok).toBe(true);
  });

  it('checks flags and object state', () => {
    expect(check({ kind: 'flag', id: 'door-open' }).ok).toBe(false);
    state.flags['door-open'] = true;
    expect(check({ kind: 'flag', id: 'door-open' }).ok).toBe(true);

    expect(check({ kind: 'objectState', id: 'oak-door.locked', op: '==', value: true }).ok).toBe(true);
    state.objectStates['oak-door']!.locked = false;
    expect(check({ kind: 'objectState', id: 'oak-door.locked', op: '==', value: true }).ok).toBe(false);
  });

  it('checks location and hp', () => {
    expect(check({ kind: 'location', id: 'hall' }).ok).toBe(true);
    expect(check({ kind: 'location', id: 'cellar' }).ok).toBe(false);
    expect(check({ kind: 'hp', id: 'hp', op: '>=', value: 1 }).ok).toBe(true);
    state.character.hp.current = 0;
    expect(check({ kind: 'hp', id: 'hp', op: '>=', value: 1 }).ok).toBe(false);
  });

  it('uses a custom message when provided', () => {
    const result = checkRequirements(
      [{ kind: 'item', id: 'iron-key', message: 'The door needs a key.' }],
      world,
      freshState(),
    );
    expect(result).toEqual({ ok: false, reason: 'The door needs a key.' });
  });
});

describe('skill checks', () => {
  const door = () => objectToTarget(world.objects['oak-door']!);

  it('goes unusually well or badly at the ends', () => {
    const state = freshState();
    state.seed = seedDrawing(0, 5);
    expect(performCheck(world.actions['pick_lock']!, door(), world, state)?.tier).toBe('critical-success');
    const other = freshState();
    other.seed = seedDrawing(95, 100);
    expect(performCheck(world.actions['pick_lock']!, door(), world, other)?.tier).toBe('critical-failure');
  });

  it('succeeds under the chance and fails over it', () => {
    const state = freshState();
    const chance = performCheck(world.actions['pick_lock']!, door(), world, state)!.chance;
    const under = { ...freshState(), seed: seedDrawing(chance - 2, chance) };
    const over = { ...freshState(), seed: seedDrawing(chance, chance + 2) };
    expect(performCheck(world.actions['pick_lock']!, door(), world, under)?.tier).toBe('success');
    expect(performCheck(world.actions['pick_lock']!, door(), world, over)?.tier).toBe('failure');
  });

  it("uses an object's own difficulty, and what you know", () => {
    const state = freshState();
    const oak = world.objects['oak-door']!;
    const hard = { ...world, objects: { ...world.objects, 'oak-door': { ...oak, difficulty: 'easy' as const } } };
    const usual = performCheck(world.actions['pick_lock']!, door(), world, state)!.chance;
    const before = performCheck(world.actions['pick_lock']!, door(), hard, state)!.chance;
    state.character.skills.lockpicking += 2;
    const after = performCheck(world.actions['pick_lock']!, door(), hard, state)!.chance;
    expect(before).toBeGreaterThan(usual);
    expect(after).toBe(before + 2);
  });

  it('moves on, so repeated checks differ', () => {
    const state = freshState();
    performCheck(world.actions['pick_lock']!, undefined, world, state);
    performCheck(world.actions['pick_lock']!, undefined, world, state);
    expect(state.draws).toBe(2);
  });
});

describe('effect application', () => {
  it('applies state, inventory, flags, xp and hp effects', () => {
    const state = freshState();
    applyEffects(
      [
        { type: 'setObjectState', objectId: 'crate', key: 'open', value: true },
        { type: 'addItem', itemId: 'iron-key' },
        { type: 'setFlag', flag: 'test', value: true },
        { type: 'awardXp', amount: 10 },
        { type: 'damage', amount: 3 },
      ],
      world,
      state,
    );
    expect(state.objectStates['crate']!.open).toBe(true);
    expect(state.character.inventory).toContainEqual({ itemId: 'iron-key', qty: 1 });
    expect(state.flags['test']).toBe(true);
    expect(state.character.xp).toBe(10);
    expect(state.character.hp.current).toBe(state.character.hp.max - 3);
  });

  it('stops damage at zero and leaves death to the turn', () => {
    const state = freshState();
    applyEffects([{ type: 'damage', amount: 999 }], world, state);
    expect(state.character.hp.current).toBe(0);
    expect(state.gameOver).toBe(false);
  });

  it('discovers hidden objects once', () => {
    const state = freshState();
    applyEffects([{ type: 'discover', target: 'scratches' }], world, state);
    const again = applyEffects([{ type: 'discover', target: 'scratches' }], world, state);
    expect(state.discovered).toEqual(['scratches']);
    expect(again.messages).toEqual([]);
  });
});

describe('action execution', () => {
  it('refuses actions blocked by object permissions', () => {
    const state = freshState();
    const result = executeAction(world, state, {
      action: world.actions['pick_lock']!,
      target: objectToTarget(world.objects['satchel']!),
    });
    expect(result.ok).toBe(false);
    expect(result.text).toContain('cannot');
  });

  it('opens an unlocked door and records the turn', () => {
    const state = freshState();
    state.objectStates['oak-door']!.locked = false;
    const result = executeAction(world, state, {
      action: world.actions['open']!,
      target: objectToTarget(world.objects['oak-door']!),
    });
    expect(result.ok).toBe(true);
    expect(state.objectStates['oak-door']!.open).toBe(true);
    expect(state.turn).toBe(1);
    expect(state.log.at(-1)?.kind).toBe('success');
  });

  it('unlocks on a critical pick, damages the lock on a fumble', () => {
    const lucky = freshState();
    lucky.seed = seedDrawing(0, 5);
    const opened = executeAction(world, lucky, {
      action: world.actions['pick_lock']!,
      target: objectToTarget(world.objects['oak-door']!),
    });
    expect(opened.tier).toBe('critical-success');
    expect(lucky.objectStates['oak-door']!.locked).toBe(false);

    const unlucky = freshState();
    unlucky.seed = seedDrawing(95, 100);
    const broken = executeAction(world, unlucky, {
      action: world.actions['pick_lock']!,
      target: objectToTarget(world.objects['oak-door']!),
    });
    expect(broken.tier).toBe('critical-failure');
    expect(unlucky.objectStates['oak-door']!.locked).toBe(true);
    expect(unlucky.objectStates['oak-door']!.lockDamaged).toBe(true);
  });

  it('takes an object into the inventory and hides it in the room', () => {
    const state = freshState();
    const result = executeAction(world, state, {
      action: world.actions['take']!,
      target: objectToTarget(world.objects['crate']!),
    });
    expect(result.ok).toBe(true);
    expect(state.character.inventory).toContainEqual({ itemId: 'crate-item', qty: 1 });
    expect(state.objectStates['crate']!.taken).toBe(true);
  });

  it('moves to a new location and prints its description', () => {
    const state = freshState();
    const result = executeAction(world, state, {
      action: world.actions['move']!,
      direction: 'stairs',
    });
    expect(result.ok).toBe(true);
    expect(result.movedTo).toBe('cellar');
    expect(state.locationId).toBe('cellar');
    expect(state.visited).toEqual(['hall', 'cellar']);
    expect(result.extra).toContain('Cold Cellar');
    expect(result.extra).toContain('Roots push through the walls.');
  });

  it('is fully deterministic for the same seed and command', () => {
    const a = freshState();
    const b = freshState();
    const run = (state: ReturnType<typeof freshState>) =>
      executeAction(world, state, {
        action: world.actions['pick_lock']!,
        target: objectToTarget(world.objects['oak-door']!),
      });
    const first = run(a);
    const second = run(b);
    expect(first.text).toBe(second.text);
    expect(first.check).toEqual(second.check);
    expect(a.objectStates).toEqual(b.objectStates);
  });

  it('exposes gates for the inspector', () => {
    const state = freshState();
    const door = objectToTarget(world.objects['oak-door']!);
    expect(canRun(world, state, world.actions['unlock']!, door)).toEqual({ ok: true });
    expect(
      canRun(world, state, {
        ...world.actions['unlock']!,
        requires: [{ kind: 'item', id: 'iron-key', message: 'Needs a key.' }],
      }, door),
    ).toEqual({ ok: false, reason: 'Needs a key.' });
  });

  it('stops accepting actions after the game ends', () => {
    const state = freshState();
    state.gameOver = true;
    const result = executeAction(world, state, { action: world.actions['look']! });
    expect(result.ok).toBe(false);
    expect(result.text).toContain('beyond acting');
  });
});

describe('check previews', () => {
  it('reports the chance a tap would take, and why', () => {
    const game = towerGame();
    game.state.locationId = 'hall';

    const climb = previewCheck(game.world, game.state, 'go staircase');
    expect(climb?.skill).toBe('athletics');
    expect(climb).toMatchObject({ difficulty: 'simple', chance: taskChance(game.world, game.state.character, 'athletics', 'simple', 1) });
    expect(climb?.reason).toContain('worn smooth');

    expect(previewCheck(game.world, game.state, 'go door')).toBeUndefined();
    expect(previewCheck(game.world, game.state, 'go well')).toBeUndefined();
  });

  it('uses a trap\'s own difficulty, not the lock\'s', () => {
    const game = towerGame();
    game.state.locationId = 'cellar';
    game.state.objectStates['strongbox'] = { trapSeen: true };

    const disarm = previewCheck(game.world, game.state, 'disarm strongbox');
    expect(disarm?.skill).toBe('lockpicking');
    expect(disarm).toMatchObject({ difficulty: 'average', chance: taskChance(game.world, game.state.character, 'lockpicking', 'average', 1) });
    expect(disarm?.reason).toContain('needle');
  });
});
