import { describe, expect, it } from 'vitest';
import { world } from '../src/data/world';
import { isExitVisible } from '../src/models/world';
import { addItem, hasItem } from '../src/models/character';
import { createGameState } from '../src/engine/state';
import { playTurn } from '../src/engine/game';
import { playerBeat } from '../src/engine/combat';
import {
  IRON_FRONT_BUNKERS,
  IRON_FRONT_TUNNELS_OPEN,
  TOYMAKER_HALTED,
  isFireBlow,
  isWardedByMinibosses,
  takeSpoils,
} from '../src/engine/combat';
import {
  FROSTPEAK_BOSS,
  FROSTPEAK_REWARD_ITEM,
  FROSTPEAK_TIME_LIMIT,
  frostpeakStatus,
  tickFrostpeakTrial,
} from '../src/engine/frostpeak';
import { ARENA_ROOM, ARENA_WAVES, startArena, tickArena, waveLevelFor } from '../src/engine/arena';

describe("The Toymaker's Warehouse & Chunky (lv 33-38)", () => {
  it('has Master Geppo NPC, production breaker shutdown, and Chunky boss quest reward', () => {
    expect(world.objects['toymaker-geppo']?.kind).toBe('npc');
    expect(world.mobs['boss-chunky']?.rank).toBe('boss');
    expect(world.mobs['boss-chunky']?.level).toBe(38);

    const state = createGameState(world, { seed: 11 });
    state.locationId = 'toymaker-workshop';
    state.mobs['porcelain-overseer']!.alive = false;

    const pullTurn = playTurn({ world, state }, 'pull breaker');
    expect(pullTurn.entries.some((e) => e.text.includes('grinds to a halt'))).toBe(true);
    expect(state.discovered).toContain(TOYMAKER_HALTED);

    // Kill Chunky after halting production -> quest reward granted!
    state.tally['kill:boss-chunky'] = 1;
    const spoils = takeSpoils(world, state, world.mobs['boss-chunky']!);
    expect(spoils.text).toContain('workshop falls quiet');
    expect(hasItem(state.character, 'geppo-chronometer')).toBe(true);
  });
});

describe('The Pale Deep — Pale Ones & Warded Boss (lv 39-45)', () => {
  it('marks Pale Ones fire-vulnerable and wards Pale Sovereign while either Cantor miniboss lives', () => {
    const sovereign = world.mobs['pale-sovereign']!;
    expect(sovereign.rank).toBe('boss');
    expect(sovereign.fireVulnerable).toBe(true);
    expect(sovereign.wardedBy).toEqual(['pale-cantor-left', 'pale-cantor-right']);

    // All 3 fight in the same room
    const sanctumMobs = world.locations['pale-sanctum']!.mobs ?? [];
    expect(sanctumMobs).toContain('pale-cantor-left');
    expect(sanctumMobs).toContain('pale-cantor-right');
    expect(sanctumMobs).toContain('pale-sovereign');

    const state = createGameState(world, { seed: 22 });
    expect(isWardedByMinibosses(state, sovereign)).toBe(true);

    // Kill left Cantor — ward still holds
    state.mobs['pale-cantor-left']!.alive = false;
    expect(isWardedByMinibosses(state, sovereign)).toBe(true);

    // Kill right Cantor — ward shatters!
    state.mobs['pale-cantor-right']!.alive = false;
    expect(isWardedByMinibosses(state, sovereign)).toBe(false);

    // Fire weapon bypasses Pale One DR
    expect(isFireBlow(world, state)).toBe(false);
    addItem(state.character, 'pitchfire-torch');
    state.character.equipment.weapon = 'pitchfire-torch';
    expect(isFireBlow(world, state)).toBe(true);
  });
});

describe('The Iron Front — WWI Bunkers, Tunnels & Iron General (lv 46-50)', () => {
  it('breaches the Command Tunnels only after all 3 machine-gun bunkers are silenced', () => {
    const state = createGameState(world, { seed: 33 });
    const centreBunker = world.locations['iron-front-bunker-centre']!;
    const tunnelExit = centreBunker.exits.find((e) => e.to === 'iron-front-tunnel-1')!;
    expect(isExitVisible(state, tunnelExit)).toBe(false);

    for (const id of IRON_FRONT_BUNKERS.slice(0, 2)) {
      state.tally[`kill:${id}`] = 1;
      takeSpoils(world, state, world.mobs[id]!);
      expect(isExitVisible(state, tunnelExit)).toBe(false);
    }

    const last = IRON_FRONT_BUNKERS[2];
    state.tally[`kill:${last}`] = 1;
    const out = takeSpoils(world, state, world.mobs[last]!);
    expect(out.text).toContain('All three machine-gun bunkers are silent');
    expect(state.discovered).toContain(IRON_FRONT_TUNNELS_OPEN);
    expect(isExitVisible(state, tunnelExit)).toBe(true);
    expect(world.mobs['iron-general']?.level).toBe(50);
  });
});

describe('Frostpeak Citadel — Timed Keyed Giant Rescue (lv 47-50)', () => {
  it('starts a 90-turn rescue timer, requires 3 keys for checkpoints, and rewards saving Astrid', () => {
    const state = createGameState(world, { seed: 44 });
    state.locationId = 'frostpeak-ledge';

    const startMsgs = tickFrostpeakTrial(world, state);
    expect(startMsgs[0]).toContain('Prisoner Astrid');
    expect(frostpeakStatus(world, state)).toMatchObject({
      inFrostpeak: true,
      active: true,
      saved: false,
      turnsLeft: FROSTPEAK_TIME_LIMIT,
    });

    // Checkpoint 1 cannot be passed without unlocking/opening Outer Portcullis with Skaldor's key
    state.locationId = 'frostpeak-outer-gate';
    state.mobs['giant-gate-captain']!.alive = false;
    const blocked = playTurn({ world, state }, 'north');
    expect(state.locationId).toBe('frostpeak-outer-gate');
    expect(blocked.entries.some((e) => e.text.includes('Outer Portcullis'))).toBe(true);

    // Taking Skaldor's key lets you unlock & open the portcullis
    addItem(state.character, 'frostpeak-gate-key');
    playTurn({ world, state }, 'open portcullis');
    playTurn({ world, state }, 'north');
    expect(state.locationId).toBe('frostpeak-courtyard');

    // Slaying Jarl-King Thrym before deadline saves Astrid!
    state.mobs[FROSTPEAK_BOSS]!.alive = false;
    const savedMsgs = tickFrostpeakTrial(world, state);
    expect(savedMsgs[0]).toContain('breaks free');
    expect(frostpeakStatus(world, state).saved).toBe(true);
    expect(hasItem(state.character, FROSTPEAK_REWARD_ITEM)).toBe(true);
  });
});

describe('Midgaard Fighting Arena — 5-Wave Level-Scaled Gauntlet', () => {
  it('sits south of Main Street West, scales 5 waves (-2 to +2), blocks rest, and drops champion loot', () => {
    expect(world.locations['street-west']?.exits.some((e) => e.to === ARENA_ROOM && e.label === 'south')).toBe(true);
    expect(world.locations[ARENA_ROOM]?.exits.some((e) => e.to === 'street-west' && e.label === 'north')).toBe(true);

    const state = createGameState(world, { seed: 55 });
    state.character.level = 15;
    state.locationId = ARENA_ROOM;

    // Calibration check: starts lower (-2) and finishes higher (+2)
    expect(waveLevelFor(15, 0)).toBe(13);
    expect(waveLevelFor(15, 2)).toBe(15);
    expect(waveLevelFor(15, 4)).toBe(17);

    const startMsg = startArena(world, state);
    expect(startMsg).toContain('Wave 1/5');
    expect(state.arena?.active).toBe(true);
    expect(state.arena?.wave).toBe(1);

    // Clear all 5 waves sequentially with no rest
    for (let w = 0; w < ARENA_WAVES.length; w += 1) {
      const mobId = ARENA_WAVES[w]!.mobId;
      state.mobs[mobId]!.alive = false;
      const msgs = tickArena(world, state);
      if (w < ARENA_WAVES.length - 1) {
        expect(msgs[0]).toContain(`Wave ${w + 2}/5`);
        expect(state.arena?.wave).toBe(w + 2);
      } else {
        expect(msgs[0]).toContain('VICTORY!');
        expect(state.arena?.active).toBe(false);
        expect(state.arena?.wins).toBe(1);
      }
    }

    // Champion loot dropped (2 generated gear pieces)
    expect(state.character.inventory.filter((e) => e.itemId.startsWith('gen')).length).toBeGreaterThanOrEqual(2);
  });
});

describe('Midgaard Fighting Arena: the next wave comes at once', () => {
  for (const shared of [false, true]) {
    it(`puts wave 2 on the grid in the same beat wave 1 falls${shared ? ', in the shared world' : ''}`, () => {
      const state = createGameState(world, { seed: 77 });
      state.shared = shared;
      state.character.level = 15;
      state.locationId = ARENA_ROOM;
      startArena(world, state);
      const first = ARENA_WAVES[0]!.mobId;
      const second = ARENA_WAVES[1]!.mobId;
      expect(state.battlefield?.units[first]).toBeDefined();
      for (let i = 0; i < 40 && state.arena?.wave === 1; i += 1) {
        state.character.hp.current = state.character.hp.max;
        state.mobs[first]!.hp = 1;
        playerBeat(world, state);
      }
      expect(state.arena?.wave).toBe(2);
      expect(state.combat).toBe(true);
      expect(state.combatTarget).toBe(second);
      expect(state.battlefield?.units[second]).toBeDefined();
    });
  }
});
