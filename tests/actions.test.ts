import { describe, expect, it } from 'vitest';
import { actionLibrary } from '@/data/actions';
import { matchAction, buildPhraseTable } from '@/engine/actions';
import { defineWorld } from '@/models/world';
import { createGameState } from '@/engine/state';
import { objectToTarget } from '@/engine/targets';
import type { ActionContext } from '@/models/types';
import { miniWorldInput } from './fixtures/miniWorld';

const world = defineWorld({ ...miniWorldInput, actions: actionLibrary });

function ctxFor(actionId: string, objectId?: string): ActionContext {
  const state = createGameState(world, { silent: true });
  const target = objectId ? objectToTarget(world.objects[objectId]!) : undefined;
  return {
    world,
    state,
    action: world.actions[actionId]!,
    target,
    targetWord: target?.shortName,
  };
}

describe('action library', () => {
  it('defines every action named in the design', () => {
    const ids = actionLibrary.map((action) => action.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'look',
        'examine',
        'search',
        'open',
        'close',
        'take',
        'drop',
        'move',
        'push',
        'pull',
        'listen',
        'unlock',
        'pick_lock',
        'climb',
        'descend',
        'follow',
        'attack',
      ]),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every action verbs, a label and at least one outcome', () => {
    for (const action of actionLibrary) {
      expect(action.label.length, action.id).toBeGreaterThan(0);
      expect(action.verbs.length, action.id).toBeGreaterThan(0);
      const hasOutcome =
        Object.keys(action.outcomes).length > 0 || typeof action.resolve === 'function';
      expect(hasOutcome, action.id).toBe(true);
    }
  });

  it('is independent of any location: no action mentions a specific object id', () => {
    const source = JSON.stringify(
      actionLibrary.map(({ id, label, verbs, phrases, outcomes, check }) => ({
        id,
        label,
        verbs,
        phrases,
        outcomes,
        check,
      })),
    );
    for (const objectId of Object.keys(world.objects)) {
      expect(source.includes(objectId), `${objectId} leaked into the library`).toBe(false);
    }
  });

  it('resolves verbs and multi-word phrases, longest match first', () => {
    expect(matchAction('look', world)?.action.id).toBe('look');
    expect(matchAction('look at the door', world)?.action.id).toBe('examine');
    expect(matchAction('look at the door', world)?.rest).toBe('door');
    expect(matchAction('pick up the crate', world)?.action.id).toBe('take');
    expect(matchAction('pick up the crate', world)?.rest).toBe('crate');
    expect(matchAction('pick the lock on the chest', world)?.action.id).toBe('pick_lock');
    expect(matchAction('search the room', world)?.action.id).toBe('search');
    expect(matchAction('go down', world)?.action.id).toBe('move');
    expect(matchAction('descend', world)?.action.id).toBe('descend');
  });

  it('returns null for unknown verbs', () => {
    expect(matchAction('dance wildly', world)).toBeNull();
  });

  it('orders the phrase table by specificity', () => {
    const table = buildPhraseTable(world);
    expect(table[0]!.phrase.split(' ').length).toBeGreaterThanOrEqual(
      table[table.length - 1]!.phrase.split(' ').length,
    );
  });
});

describe('action behaviour', () => {
  it('look describes the room and its objects', () => {
    const outcome = world.actions['look']!.resolve!(ctxFor('look'));
    expect(outcome.text).toContain('narrow hall');
    expect(outcome.text).toContain('wooden crate');
    expect(outcome.text).not.toContain('Exits:');
  });

  it('examine uses the object description and suggests what else works', () => {
    const outcome = world.actions['examine']!.resolve!(ctxFor('examine', 'crate'));
    expect(outcome.text).toBe(
      'A crate bound with iron bands. Try: take crate, open crate.',
    );
  });

  it('examine drops suggestions that cannot run', () => {
    const ctx = ctxFor('examine', 'crate');
    ctx.state.objectStates['crate']!.open = true;
    expect(world.actions['examine']!.resolve!(ctx).text).toBe(
      'A crate bound with iron bands. Try: take crate.',
    );
  });

  it('open fails on a locked door and succeeds once unlocked', () => {
    const locked = world.actions['open']!.resolve!(ctxFor('open', 'oak-door'));
    expect(locked.tier).toBe('failure');
    expect(locked.text).toContain('locked');

    const ctx = ctxFor('open', 'oak-door');
    ctx.state.objectStates['oak-door']!.locked = false;
    const opened = world.actions['open']!.resolve!(ctx);
    expect(opened.tier).toBe('success');
    expect(opened.effects).toContainEqual({
      type: 'setObjectState',
      objectId: 'oak-door',
      key: 'open',
      value: true,
    });
  });

  it('take grants the item and hides the object', () => {
    const world2 = defineWorld({
      ...miniWorldInput,
      actions: actionLibrary,
      objects: miniWorldInput.objects.map((object) =>
        object.id === 'crate' ? { ...object, itemId: 'crate-item' } : object,
      ),
      items: [
        ...(miniWorldInput.items ?? []),
        {
          id: 'crate-item',
          name: 'Wooden Crate',
          shortName: 'crate',
          description: 'A crate.',
          keywords: ['crate'],
        },
      ],
    });
    const state = createGameState(world2, { silent: true });
    const taken = world2.actions['take']!.resolve!({
      world: world2,
      state,
      action: world2.actions['take']!,
      target: objectToTarget(world2.objects['crate']!),
    });
    expect(taken.tier).toBe('success');
    expect(taken.effects).toContainEqual({ type: 'addItem', itemId: 'crate-item' });
    expect(taken.effects).toContainEqual({
      type: 'setObjectState',
      objectId: 'crate',
      key: 'taken',
      value: true,
    });
  });

  it('pick lock reports success only when the attempt succeeds', () => {
    const ctx = ctxFor('pick_lock', 'oak-door');
    ctx.check = { chance: 40, tier: 'success' };
    const outcome = world.actions['pick_lock']!.resolve!(ctx);
    expect(outcome.tier).toBe('success');
    expect(outcome.effects).toContainEqual({
      type: 'setObjectState',
      objectId: 'oak-door',
      key: 'locked',
      value: false,
    });
  });

  it('unlock needs the right key in the pack', () => {
    const ctx = ctxFor('unlock', 'oak-door');
    const withoutKey = world.actions['unlock']!.resolve!(ctx);
    expect(withoutKey.tier).toBe('failure');

    ctx.state.character.inventory.push({ itemId: 'iron-key', qty: 1 });
    const withKey = world.actions['unlock']!.resolve!(ctx);
    expect(withKey.tier).toBe('success');
  });

  it('search reveals hidden objects in the room', () => {
    const outcome = world.actions['search']!.resolve!(ctxFor('search'));
    expect(outcome.tier).toBe('success');
    const [effect] = outcome.effects ?? [];
    expect(effect?.type === 'startSweep' && effect.objects).toContain('scratches');
  });

  it('move follows an exit and reports the new location', () => {
    const ctx = ctxFor('move');
    ctx.direction = 'stairs';
    const outcome = world.actions['move']!.resolve!(ctx);
    expect(outcome.tier).toBe('success');
    expect(outcome.effects).toContainEqual({ type: 'move', to: 'cellar' });
  });

  it('move refuses a direction with no exit', () => {
    const ctx = ctxFor('move');
    ctx.direction = 'north';
    expect(world.actions['move']!.resolve!(ctx).tier).toBe('failure');
  });
});
