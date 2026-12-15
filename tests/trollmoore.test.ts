import { describe, expect, it } from 'vitest';
import { world } from '../src/data/world';
import { isExitVisible, itemsInside } from '../src/models/world';
import { createGameState } from '../src/engine/state';
import { playTurn } from '../src/engine/game';
import { TROLLMOORE_MINIBOSSES, TROLLMOORE_VAULT_SEAL, takeSpoils } from '../src/engine/combat';

describe('Trollmoore (lv 21-26)', () => {
  it('has rolling hills, swamp with roaming aggressive trolls, Boss Troll Ulgath, 3 burial chambers, and 5 undead minibosses', () => {
    const rooms = Object.values(world.locations).filter((loc) => loc.area === 'Trollmoore');
    expect(rooms.length).toBe(16);

    // 3 burial chambers
    expect(world.locations['trollmoore-barrow-1']).toBeDefined();
    expect(world.locations['trollmoore-barrow-2']).toBeDefined();
    expect(world.locations['trollmoore-barrow-3']).toBeDefined();

    // Boss troll present in sunken lair
    const ulgath = world.mobs['troll-king-ulgath']!;
    expect(ulgath).toBeDefined();
    expect(ulgath.rank).toBe('boss');
    expect(ulgath.level).toBe(26);
    expect(ulgath.hostility).toBe('hostile');
    expect(ulgath.regrows).toBeGreaterThan(0);
    expect(world.locations['trollmoore-boss-lair']?.mobs).toContain('troll-king-ulgath');

    // Aggressive roaming trolls in hills & swamp (noWander not set on hills/swamp rooms)
    const roamingRoom = world.locations['trollmoore-hills-north']!;
    expect(roamingRoom.noWander).toBeFalsy();
    const hillTroll = world.mobs['moore-hill-troll']!;
    expect(hillTroll.hostility).toBe('hostile');
    expect(hillTroll.regrows).toBeGreaterThan(0);

    // All 5 undead minibosses exist across the 3 burial chambers
    const chamberMobs = [
      ...(world.locations['trollmoore-barrow-1']?.mobs ?? []),
      ...(world.locations['trollmoore-barrow-2']?.mobs ?? []),
      ...(world.locations['trollmoore-barrow-3']?.mobs ?? []),
    ];
    for (const id of TROLLMOORE_MINIBOSSES) {
      expect(chamberMobs).toContain(id);
      expect(world.mobs[id]?.rank).toBe('mini-boss');
      expect(world.mobs[id]?.hostility).toBe('hostile');
    }
  });

  it('keeps the hidden treasure chamber sealed until all 5 undead minibosses are slain', () => {
    const state = createGameState(world, { seed: 42 });
    const ossuary = world.locations['trollmoore-barrow-3']!;
    const vaultExit = ossuary.exits.find((e) => e.to === 'trollmoore-vault')!;
    expect(vaultExit).toBeDefined();
    expect(isExitVisible(state, vaultExit)).toBe(false);

    // Kill first 4 minibosses — vault stays sealed
    for (const id of TROLLMOORE_MINIBOSSES.slice(0, 4)) {
      state.tally[`kill:${id}`] = 1;
      const out = takeSpoils(world, state, world.mobs[id]!);
      expect(out.text).not.toContain('unsealed');
      expect(isExitVisible(state, vaultExit)).toBe(false);
    }

    // Kill the 5th miniboss — vault unseals!
    const lastId = TROLLMOORE_MINIBOSSES[4]!;
    state.tally[`kill:${lastId}`] = 1;
    const out = takeSpoils(world, state, world.mobs[lastId]!);
    expect(out.text).toContain('hidden treasure chamber has unsealed');
    expect(state.discovered).toContain(TROLLMOORE_VAULT_SEAL);
    expect(isExitVisible(state, vaultExit)).toBe(true);
  });

  it('grants higher-than-normal gear drop chances and rich hoard chests inside the hidden treasure chamber', () => {
    // Compare generated gear drops across 50 kills in normal room vs trollmoore-vault (lootBoost: 3)
    const normalMob = world.mobs['moore-vault-wight']!;
    let normalDrops = 0;
    let vaultDrops = 0;

    for (let i = 0; i < 50; i += 1) {
      const sNormal = createGameState(world, { seed: 100 + i });
      sNormal.locationId = 'trollmoore-barrow-3';
      takeSpoils(world, sNormal, normalMob);
      normalDrops += (sNormal.ground['trollmoore-barrow-3'] ?? []).filter((e) => world.items[e.itemId]!.slot).length;

      const sVault = createGameState(world, { seed: 100 + i });
      sVault.locationId = 'trollmoore-vault';
      takeSpoils(world, sVault, normalMob);
      vaultDrops += (sVault.ground['trollmoore-vault'] ?? []).filter((e) => world.items[e.itemId]!.slot).length;
    }

    expect(vaultDrops).toBeGreaterThan(normalDrops * 2);

    // Opening the unlocked reliquary inside the hidden treasure chamber yields bonus generated gear
    const state = createGameState(world, { seed: 7 });
    state.locationId = 'trollmoore-vault';
    state.mobs['moore-vault-wight']!.alive = false;
    const turn = playTurn({ world, state }, 'open reliquary');
    expect(turn.entries.some((e) => e.text.includes('Inside:'))).toBe(true);
    const stocked = itemsInside(state, 'moore-reliquary');
    expect(stocked.filter((e) => e.itemId.startsWith('gen')).length).toBe(2);
  });
});
