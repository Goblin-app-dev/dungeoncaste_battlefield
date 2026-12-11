import { describe, expect, it } from 'vitest';
import {
  defineWorld,
  getLocation,
  initialObjectStates,
  isTrue,
  objectState,
  validateWorld,
  visibleObjects,
} from '@/models/world';
import { createGameState } from '@/engine/state';
import { miniWorldInput } from './fixtures/miniWorld';

const world = defineWorld(miniWorldInput);

describe('world definition', () => {
  it('indexes every authored entity by id', () => {
    expect(Object.keys(world.locations)).toEqual(['hall', 'cellar']);
    expect(Object.keys(world.objects)).toHaveLength(4);
    expect(world.items['iron-key']?.name).toBe('Iron Key');
    expect(world.actions['open']?.label).toBe('Open');
    expect(world.startLocation).toBe('hall');
  });

  it('accepts a consistent world', () => {
    expect(validateWorld(world)).toEqual([]);
  });

  it('reports dangling references instead of failing at runtime', () => {
    const broken = defineWorld({
      ...miniWorldInput,
      locations: [
        {
          ...miniWorldInput.locations[0]!,
          objects: ['ghost-object'],
          exits: [{ to: 'nowhere', label: 'south', keywords: ['south'] }],
        },
      ],
    });
    const problems = validateWorld(broken);
    expect(problems.join('\n')).toContain('unknown object "ghost-object"');
    expect(problems.join('\n')).toContain('unknown "nowhere"');
  });

  it('adds a third room with data only, and it validates', () => {
    const expanded = defineWorld({
      ...miniWorldInput,
      locations: [
        ...miniWorldInput.locations,
        {
          id: 'attic',
          name: 'Dusty Attic',
          description: 'Beams and old straw.',
          keywords: ['attic', 'room', 'here'],
          objects: ['crate'],
          exits: [{ to: 'hall', label: 'hatch', keywords: ['hatch', 'down'] }],
        },
      ],
    });
    expect(validateWorld(expanded)).toEqual([]);
    expect(getLocation(expanded, 'attic').objects).toEqual(['crate']);
  });
});

describe('object state', () => {
  it('seeds state from the definition once and then persists changes', () => {
    const state = createGameState(world, { silent: true });
    expect(isTrue(state, world, 'oak-door', 'locked')).toBe(true);

    objectState(state, world, 'oak-door').locked = false;
    expect(isTrue(state, world, 'oak-door', 'locked')).toBe(false);
    expect(state.objectStates['oak-door']).toEqual({ open: false, locked: false });
  });

  it('produces a complete initial state map for saving', () => {
    const states = initialObjectStates(world);
    expect(states['crate']).toEqual({ open: false });
    expect(states['oak-door']).toEqual({ open: false, locked: true });
  });

  it('hides undiscovered objects from the visible list', () => {
    const state = createGameState(world, { silent: true });
    expect(visibleObjects(world, state, 'hall').map((o) => o.id)).not.toContain('scratches');

    state.discovered.push('scratches');
    expect(visibleObjects(world, state, 'hall').map((o) => o.id)).toContain('scratches');
  });
});

describe('game state creation', () => {
  it('starts at the start location with the entry log', () => {
    const state = createGameState(world);
    expect(state.locationId).toBe('hall');
    expect(state.visited).toEqual(['hall']);
    expect(state.log.map((entry) => entry.text)).toEqual([
      'Dusty Hall',
      'A narrow hall with a low ceiling.',
    ]);
    expect(state.character.hp.current).toBeGreaterThan(0);
    expect(state.turn).toBe(0);
  });

  it('can be created silently for tests', () => {
    const state = createGameState(world, { silent: true });
    expect(state.log).toHaveLength(0);
  });
});
