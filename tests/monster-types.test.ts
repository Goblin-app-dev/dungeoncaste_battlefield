import { describe, expect, it } from 'vitest';
import { ARCHETYPES, type ArchetypeId } from '../src/data/mobKits';
import { world } from '../src/data/world';

describe('monster archetypes', () => {
  const mobs = Object.values(world.mobs);
  const valid = new Set(Object.keys(ARCHETYPES) as ArchetypeId[]);

  it('gives every monster that is not training rank an archetype, and leaves the dummy untyped', () => {
    for (const mob of mobs) {
      if (mob.rank !== 'training') {
        expect(mob.type, `${mob.id} (${mob.name})`).toBeDefined();
      }
      if (mob.type !== undefined) {
        expect(valid.has(mob.type), `${mob.id}: ${mob.type}`).toBe(true);
      }
    }
    expect(world.mobs['straw-dummy']!.type).toBeUndefined();
  });

  it('places monsters into all seven archetypes', () => {
    const used = new Set(mobs.flatMap((mob) => (mob.type ? [mob.type] : [])));
    expect([...used].sort()).toEqual([...valid].sort());
  });
});
