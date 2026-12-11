import { describe, expect, it } from 'vitest';
import { areas } from '@/data/areas';
import { world } from '@/data/world';
import { createGame } from '@/engine/game';
import { strength, zoneAhead } from '@/engine/zones';

describe('the ways between areas', () => {
  const lowest = new Map(areas.map((area) => [area.title, area.levels[0]]));

  it.each(areas.filter((area) => !area.title.startsWith('Calibration')).map((area) => [area.title, area.levels[0]]))(
    'reach %s on foot without crossing anywhere harder',
    (title, level) => {
      const seen = new Set(['temple-square']);
      for (const id of seen) {
        for (const exit of world.locations[id]!.exits) {
          if (!exit.portal && lowest.get(world.locations[exit.to]!.area!)! <= level) seen.add(exit.to);
        }
      }
      expect([...seen].some((id) => world.locations[id]!.area === title)).toBe(true);
    },
  );

  it('asks before a step into somewhere above your level, and only then', () => {
    const { state } = createGame({ startAt: 'west-gate' });
    expect(zoneAhead(world, state, 'west')).toEqual({ area: 'Haon-Dor', levels: [3, 6] });
    expect(zoneAhead(world, state, 'look')).toBeUndefined();
    expect(state.locationId).toBe('west-gate');
    state.character.level = 3;
    expect(zoneAhead(world, state, 'west')).toBeUndefined();
  });

  it('judges a group together', () => {
    expect(strength([4])).toBe(4);
    expect(strength([2, 2])).toBe(3);
    expect(strength([5, 5, 5, 5, 5, 5])).toBe(8);
    const { state } = createGame({ startAt: 'west-gate' });
    expect(zoneAhead(world, state, 'west', [1, 3])).toBeUndefined();
    expect(zoneAhead(world, state, 'west', [1, 1])).toBeDefined();
  });
});
