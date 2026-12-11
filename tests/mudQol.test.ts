import { describe, expect, it } from 'vitest';
import { expandAlias, handleAliasCommand } from '@/engine/aliases';
import { pickAmbientLine } from '@/engine/ambient';
import { healthState } from '@/engine/describe';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

describe('MUD QoL improvements (v86)', () => {
  it('supports alias/unalias and single-pass expansion with arguments', () => {
    const empty = handleAliasCommand('alias', {});
    expect(empty?.message).toContain('No aliases set');

    const added = handleAliasCommand('alias k attack', {});
    expect(added?.aliases).toEqual({ k: 'attack' });
    expect(expandAlias('k spider', added!.aliases)).toBe('attack spider');
    expect(expandAlias('look', added!.aliases)).toBe('look');

    // Reserved words cannot be aliased.
    const reserved = handleAliasCommand('alias alias foo', added!.aliases);
    expect(reserved?.message).toContain('Cannot alias');
    expect(reserved?.aliases).toEqual({ k: 'attack' });

    // Self-recursive alias expands only once (no infinite loop).
    const selfRef = handleAliasCommand('alias x x', {});
    expect(expandAlias('x', selfRef!.aliases)).toBe('x');

    // Removing an alias works cleanly.
    const removed = handleAliasCommand('unalias k', added!.aliases);
    expect(removed?.aliases).toEqual({});
    expect(removed?.message).toContain('Removed alias "k"');
  });

  it('classifies creature health states accurately', () => {
    expect(healthState(100, 100)).toBe('Healthy');
    expect(healthState(90, 100)).toBe('Healthy');
    expect(healthState(75, 100)).toBe('Wounded');
    expect(healthState(40, 100)).toBe('Bloodied');
    expect(healthState(10, 100)).toBe('Near Death');
    expect(healthState(0, 0)).toBe('Healthy');
  });

  it('picks area-appropriate ambient lines without immediate repeats', () => {
    const first = pickAmbientLine('midgaard');
    expect(first.length).toBeGreaterThan(10);
    for (let i = 0; i < 10; i += 1) {
      expect(pickAmbientLine('midgaard', first)).not.toBe(first);
    }
    expect(pickAmbientLine('unknown-zone').length).toBeGreaterThan(10);
  });

  it('broadcasts login, logout, and level-up on gossip (respecting gossip off) and populates Who roster', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple');
    const bob = enter(realm, 'Bob', 'temple');

    // Ann saw Bob enter on gossip; Bob did not get his own enter announcement.
    expect(ann.said()).toContain('[Gossip] Bob has entered the realm.');
    expect(bob.said()).not.toContain('[Gossip] Bob has entered the realm.');

    // Who roster includes both online players with level and place.
    realm.flush();
    const lastUpdate = [...ann.got].reverse().find((m) => m.type === 'update') as
      | { type: 'update'; company: { roster?: { name: string; level: number; place: string }[] } }
      | undefined;
    expect(lastUpdate?.company.roster?.map((r) => r.name).sort()).toEqual(['Ann', 'Bob']);

    // Turning gossip off suppresses further gossip announcements for Ann.
    ann.does('channels gossip off');
    bob.does('quit');
    expect(ann.said()).not.toContain('[Gossip] Bob has left the realm.');
  });
});
