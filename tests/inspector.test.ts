import { describe, expect, it } from 'vitest';
import { defineWorld } from '@/models/world';
import { createGameState } from '@/engine/state';
import { inspectLocation, inspectWorld } from '@/engine/inspector';
import { actionLibrary } from '@/data/actions';
import { collectTargets } from '@/engine/targets';
import { miniWorldInput } from './fixtures/miniWorld';

const world = defineWorld(miniWorldInput);
const state = createGameState(world, { silent: true });

describe('target collection', () => {
  it('includes visible objects, exits, the room itself and carried items', () => {
    const targets = collectTargets(world, state);
    const ids = targets.map((target) => target.id);
    expect(ids).toContain('crate');
    expect(ids).toContain('hall:stairs');
    expect(ids).toContain('hall');
    expect(ids).not.toContain('scratches');

    state.character.inventory.push({ itemId: 'iron-key', qty: 1 });
    expect(collectTargets(world, state).map((t) => t.id)).toContain('iron-key');
  });
});

describe('location inspector', () => {
  const inspection = inspectLocation(world, state);

  it('describes the location and its entities', () => {
    expect(inspection.locationId).toBe('hall');
    expect(inspection.name).toBe('Dusty Hall');
    expect(inspection.entities.map((entity) => entity.name)).toEqual(
      expect.arrayContaining(['Wooden Crate', 'Oak Door', 'Dusty Hall']),
    );
  });

  it('lists the actions each entity accepts', () => {
    const crate = inspection.entities.find((entity) => entity.id === 'crate');
    expect(crate?.actions.map((action) => action.id)).toEqual(['examine', 'open', 'take']);
    expect(crate?.actions.find((a) => a.id === 'open')?.outcomeTiers).toEqual(['success']);
  });

  it('exposes current object state', () => {
    const door = inspection.entities.find((entity) => entity.id === 'oak-door');
    expect(door?.state).toEqual({ open: false, locked: true });
  });

  it('reports keywords shared by several entities', () => {
    expect(inspection.collisions.length).toBeGreaterThan(0);
    const keyword = inspection.collisions[0]?.keyword;
    expect(inspection.keywordIndex.byKeyword[keyword ?? '']?.length).toBeGreaterThan(1);
  });

  it('flags actions referenced by data but missing from the world', () => {
    const broken = defineWorld({
      ...miniWorldInput,
      actions: miniWorldInput.actions.filter((action) => action.id !== 'open'),
    });
    const result = inspectLocation(broken, state);
    const crate = result.entities.find((entity) => entity.id === 'crate');
    expect(crate?.missingActions).toEqual(['open']);
  });

  it('uses a probe to report whether each action is currently allowed', () => {
    const result = inspectLocation(world, state, 'hall', (action) => ({
      available: action.id !== 'take',
      reasons: action.id === 'take' ? ['Too heavy.'] : [],
    }));
    const crate = result.entities.find((entity) => entity.id === 'crate');
    expect(crate?.actions.find((a) => a.id === 'take')?.available).toBe(false);
    expect(crate?.actions.find((a) => a.id === 'take')?.reasons).toEqual(['Too heavy.']);
    expect(crate?.actions.find((a) => a.id === 'open')?.available).toBe(true);
  });
});

describe('world inspector', () => {
  it('summarises content and finds orphans and unused actions', () => {
    const summary = inspectWorld(world);
    expect(summary.locations).toBe(2);
    expect(summary.objects).toBe(4);
    expect(summary.actions).toBe(actionLibrary.length);
    expect(summary.orphans).toEqual([]);
    expect(summary.unusedActions).toEqual(
      expect.arrayContaining(['attack', 'climb', 'descend', 'follow', 'pull', 'push']),
    );
    expect(summary.unusedActions).not.toContain('open');
    expect(summary.keywords).toBeGreaterThan(5);
  });
});
