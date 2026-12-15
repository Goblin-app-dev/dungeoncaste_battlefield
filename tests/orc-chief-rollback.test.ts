import { describe, expect, it } from 'vitest';
import { towerGame } from './fixtures/tower';
import { maybeTriggerOrcChiefRollback, mobSwings, peekMobSkill } from '@/engine/combat';
import { addTags, hasTag } from '@/engine/royalFight';

describe('The Orc Chief Phase-2 Corrupted-Packet Rollback', () => {
  it('triggers once at <= 50% HP, restores to 85% HP, purges debuffs, swaps to bronze battleaxe, and stuns 1 turn', () => {
    const game = towerGame();
    const { world, state } = game;
    state.locationId = 'orc-throne';
    const def = world.mobs['orc-chief']!;
    const mob = state.mobs['orc-chief']!;
    mob.engaged = true;

    // Apply negative debuffs before rollback
    addTags(state, mob, { bleed: 3, sunder: 3, slowed: 2 }, 5);
    expect(hasTag(state, mob, 'bleed')).toBe(true);
    expect(hasTag(state, mob, 'sunder')).toBe(true);

    // Above 50% HP: should not trigger
    mob.hp = Math.floor(def.hp * 0.6);
    expect(maybeTriggerOrcChiefRollback(world, state, 'orc-chief', mob)).toBe(false);
    expect(mob.phase2RollbackTriggered).toBeUndefined();

    // At <= 50% HP: triggers rollback
    mob.hp = Math.floor(def.hp * 0.5);
    expect(maybeTriggerOrcChiefRollback(world, state, 'orc-chief', mob)).toBe(true);
    expect(mob.phase2RollbackTriggered).toBe(true);
    expect(mob.phase).toBe(2);
    expect(mob.hp).toBe(Math.round(def.hp * 0.85));
    expect(hasTag(state, mob, 'bleed')).toBe(false);
    expect(hasTag(state, mob, 'sunder')).toBe(false);
    expect(hasTag(state, mob, 'slowed')).toBe(false);
    expect(hasTag(state, mob, 'confused')).toBe(true);
    expect(mob.lookText).toContain('notched bronze battleaxe');

    const logText = state.log.map((e) => e.text).join('\n');
    expect(logText).toContain("Entity 'orc-chief' state desync");
    expect(logText).toContain("Where'd my cleaver go?!");

    // Confused turn skips swing and clears confused tag
    mobSwings(world, state, [{ id: 'orc-chief', def, state: mob }]);
    expect(hasTag(state, mob, 'confused')).toBe(false);
    expect(state.log.at(-1)?.text).toContain('stares in disbelief at the notched bronze battleaxe');

    // Phase 2 uses Notched Bronze Battleaxe skills instead of Rusted Cleave / Dead Weight
    mob.beats = 1;
    expect(peekMobSkill(state, def, mob)).toBe('Bronze Cleave');

    // Does not re-trigger on a second drop below 50% HP
    mob.hp = Math.floor(def.hp * 0.4);
    expect(maybeTriggerOrcChiefRollback(world, state, 'orc-chief', mob)).toBe(false);
    expect(mob.hp).toBe(Math.floor(def.hp * 0.4));
  });
});
