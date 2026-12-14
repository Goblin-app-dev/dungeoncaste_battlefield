import { describe, expect, it } from 'vitest';
import { ARCHETYPES, type ArchetypeId } from '../src/data/mobKits';
import { world } from '../src/data/world';
import { makeMob, type MobSource } from '../src/engine/foes';
import { combatRound, createGame, playTurn } from '../src/engine/game';
import { addTags, fightOf, mobArmour } from '../src/engine/royalFight';

const said = (entries: { text: string }[]) => entries.map((each) => each.text).join(' ');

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

describe('monster armour', () => {
  it('sets armour from the archetype and lowers hp by the same share', () => {
    for (const mob of Object.values(world.mobs)) {
      const expected = mob.rank === 'training' || !mob.type ? 0 : ARCHETYPES[mob.type].armour;
      expect(mob.armour, mob.id).toBe(expected);
    }
    const base: MobSource = {
      ...world.mobs['dwarf-sentry']!,
      level: 10,
      rank: 'normal',
      skills: ['Strike'],
    };
    const unarmoured = makeMob({ ...base, type: 'hexer' });
    const sentinel = makeMob({ ...base, type: 'sentinel' });
    expect(unarmoured.armour).toBe(0);
    expect(sentinel.armour).toBe(25);
    expect(sentinel.hp).toBe(Math.round(unarmoured.hp * 0.75));
  });

  it('loses 25% of the armour per stack of sunder, up to two stacks, and zero to Pierce', () => {
    const game = createGame({ seed: 2, startAt: 'graveyard-road' });
    const sentry = world.mobs['dwarf-sentry']!;
    const mob = game.state.mobs['dwarf-sentry']!;
    expect(mobArmour(game.state, sentry, mob)).toBe(25);

    addTags(game.state, mob, { sunder: 3 }, 10);
    expect(mobArmour(game.state, sentry, mob)).toBeCloseTo(18.75);

    addTags(game.state, mob, { sunder: 3 }, 10);
    expect(mobArmour(game.state, sentry, mob)).toBeCloseTo(12.5);

    // A third stack does not strip armour past 50%.
    addTags(game.state, mob, { sunder: 3 }, 10);
    expect(mobArmour(game.state, sentry, mob)).toBeCloseTo(12.5);
    expect(mobArmour(game.state, sentry, mob, 1)).toBe(0);
  });

  it('reduces weapon blows and Cleave, while Pierce skips it', () => {
    const runStrike = (armour: number, art: 'pierce' | 'cleave' | 'plain') => {
      const weaponId = art === 'cleave' ? 'rusty-blade' : 'dagger';
      const customWorld = {
        ...world,
        items: {
          ...world.items,
          [weaponId]: { ...world.items[weaponId]!, damage: [20, 20] as [number, number] },
        },
        mobs: {
          ...world.mobs,
          skeleton: {
            ...world.mobs.skeleton!,
            armour,
            hp: 500,
            attributes: { might: 5, precision: 5, agility: 0, endurance: 5, wits: 0, resolve: 5 },
          },
        },
      };
      const game = createGame({ world: customWorld, seed: 4, startAt: 'graveyard-road' });
      game.state.character.level = 20;
      game.state.character.attributes = { might: 0, precision: 40, agility: 0, endurance: 10, wits: 0, resolve: 10 };
      game.state.character.hp = { current: 500, max: 500 };
      if (weaponId !== 'dagger') {
        game.state.character.inventory.push({ itemId: weaponId, qty: 1 });
        game.state.character.equipment.weapon = weaponId;
      }
      if (art !== 'plain') playTurn(game, `learn ${art}`);
      playTurn(game, 'attack skeleton');
      game.state.mobs.skeleton!.hp = 500;
      fightOf(game.state).parts = { done: 0.5, taken: 0.5 };
      if (art !== 'plain') playTurn(game, art);
      combatRound(game);
      return 500 - game.state.mobs.skeleton!.hp;
    };

    expect(runStrike(40, 'plain')).toBeLessThan(runStrike(0, 'plain'));
    expect(runStrike(40, 'cleave')).toBeLessThan(runStrike(0, 'cleave'));
    expect(runStrike(40, 'pierce')).toBe(runStrike(0, 'pierce'));
  });

  it('is reported by consider and examine when present, and omitted when zero', () => {
    const game = createGame({ seed: 1, startAt: 'graveyard-road' });
    expect(said(playTurn(game, 'consider skeleton').entries)).toContain('It is armoured (15%).');
    expect(said(playTurn(game, 'examine skeleton').entries)).toContain('It is armoured (15%).');

    const chapel = createGame({ seed: 1, startAt: 'chapel' });
    chapel.state.unseen = 'chapel';
    expect(said(playTurn(chapel, 'consider ghoul').entries)).not.toContain('armoured');
    expect(said(playTurn(chapel, 'examine ghoul').entries)).not.toContain('armoured');
  });
});
