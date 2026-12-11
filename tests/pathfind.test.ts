import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame } from '@/engine/game';
import { findVisitedPath } from '@/engine/pathfind';

describe('Room Map click-to-pathfind (findVisitedPath)', () => {
  it('finds the shortest path across visited rooms and avoids unvisited rooms', () => {
    const game = createGame({ startAt: 'temple-square', seed: 1 });
    game.state.visited = ['temple-square', 'temple', 'temple-altar'];
    const path = findVisitedPath(world, game.state, 'temple-altar');
    expect(path).toEqual([
      { to: 'temple', label: 'north' },
      { to: 'temple-altar', label: 'north' },
    ]);

    // Unvisited rooms return null.
    expect(findVisitedPath(world, game.state, 'market')).toBeNull();
    // Already there returns null.
    expect(findVisitedPath(world, game.state, 'temple-square')).toBeNull();
  });

  it('refuses portal shortcuts and locked gates', () => {
    const game = createGame({ startAt: 'calib-vestibule', seed: 1 });
    game.state.visited = ['calib-vestibule', 'temple-altar'];
    expect(findVisitedPath(world, game.state, 'temple-altar')).toBeNull();
  });
});
