import { describe, expect, it } from 'vitest';
import { createCharacter } from '@/models/character';
import { world } from '@/data/world';
import { playTurn } from '@/engine/game';
import { towerGame } from './fixtures/tower';
import { MemoryAdapter, LocalStorageAdapter, createStorage } from '@/storage/adapters';
import { clearGame, loadGame, saveGame } from '@/storage/persistence';
import { SAVE_VERSION, fromSaveFile, toSaveFile } from '@/storage/save';

function playedGame() {
  const game = towerGame({ seed: 7 });
  playTurn(game, 'search ivy');
  playTurn(game, 'take hook');
  playTurn(game, 'unlock door with key');
  playTurn(game, 'open door');
  playTurn(game, 'go door');
  return game;
}

describe('storage adapters', () => {
  it('round-trips a save through the memory adapter', async () => {
    const adapter = new MemoryAdapter();
    const game = playedGame();

    await saveGame(adapter, game.world, game.state);
    const loaded = await loadGame(adapter, world);

    expect(loaded).not.toBeNull();
    expect(loaded!.state.locationId).toBe('hall');
    expect(loaded!.state.turn).toBe(game.state.turn);
    expect(loaded!.state.character.inventory.map((entry) => entry.itemId)).toContain('iron-key');
    expect(loaded!.state.discovered).toContain('rusted-hook');
    expect(loaded!.state.objectStates['wooden-door']?.open).toBe(true);
  });

  it('clears a slot', async () => {
    const adapter = new MemoryAdapter();
    await saveGame(adapter, world, playedGame().state);
    await clearGame(adapter);
    expect(await loadGame(adapter, world)).toBeNull();
  });

  it('returns null when nothing is stored', async () => {
    expect(await loadGame(new MemoryAdapter(), world)).toBeNull();
  });

  it('works with localStorage when it is the only option', async () => {
    const store = new Map<string, string>();
    const stub = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, value),
      removeItem: (key: string) => void store.delete(key),
    };
    Object.defineProperty(globalThis, 'localStorage', { value: stub, configurable: true });

    const adapter = new LocalStorageAdapter('test:');
    const game = playedGame();
    await saveGame(adapter, game.world, game.state);
    expect(store.size).toBe(1);

    const loaded = await loadGame(adapter, world);
    expect(loaded?.state.locationId).toBe('hall');
    await clearGame(adapter);
    expect(store.size).toBe(0);

    // @ts-expect-error - cleaning up the test stub
    delete globalThis.localStorage;
  });

  it('picks the best storage the environment offers', () => {
    expect(['indexeddb', 'localstorage', 'memory']).toContain(createStorage().name);
  });

  it('falls back to memory when no browser storage exists', () => {
    const globals = globalThis as Record<string, unknown>;
    const savedIndexed = globals.indexedDB;
    const savedLocal = globals.localStorage;
    delete globals.indexedDB;
    delete globals.localStorage;
    try {
      expect(createStorage().name).toBe('memory');
    } finally {
      globals.indexedDB = savedIndexed;
      globals.localStorage = savedLocal;
    }
  });

  it('keeps the saved game playable after loading', async () => {
    const adapter = new MemoryAdapter();
    const game = playedGame();
    await saveGame(adapter, game.world, game.state);

    const loaded = await loadGame(adapter, game.world);
    const resumed = { world: game.world, state: loaded!.state };
    const turn = playTurn(resumed, 'look');
    expect(turn.execution?.ok).toBe(true);
    expect(turn.entries.some((entry) => entry.text.includes('Chest, armor, hearth'))).toBe(true);
  });
});

describe('save file validation', () => {
  it('stamps the current version', () => {
    const file = toSaveFile(towerGame().state);
    expect(file.version).toBe(SAVE_VERSION);
    expect(file.locationId).toBe('gatehouse');
    expect(Number.isNaN(Date.parse(file.savedAt))).toBe(false);
  });

  it('rejects garbage and wrong versions', () => {
    const valid = toSaveFile(towerGame().state);
    expect(fromSaveFile(world, null)).toBeNull();
    expect(fromSaveFile(world, 'nope')).toBeNull();
    expect(fromSaveFile(world, { ...valid, version: 1 })).toBeNull();
    expect(fromSaveFile(world, { ...valid, state: undefined })).toBeNull();
  });

  it('wakes somebody somewhere safe when their room has been redrawn away', () => {
    const valid = toSaveFile(towerGame().state);
    const loaded = fromSaveFile(world, { ...valid, state: { ...valid.state, locationId: 'atlantis' } });
    expect(world.locations[loaded!.state.locationId]).toBeDefined();
  });

  it('fills in fields a minimal save is missing', () => {
    const minimal = {
      version: SAVE_VERSION,
      savedAt: '2026-01-01T00:00:00.000Z',
      state: {
        locationId: 'gatehouse',
        character: { ...towerGame().state.character, equipment: undefined, inventory: undefined },
      },
    };
    const loaded = fromSaveFile(world, minimal);
    expect(loaded).not.toBeNull();
    expect(loaded!.state.turn).toBe(0);
    expect(loaded!.state.visited).toEqual(['gatehouse']);
    expect(loaded!.state.discovered).toEqual([]);
    expect(loaded!.state.log).toEqual([]);
    expect(loaded!.state.character.inventory).toEqual([]);
    expect(loaded!.state.character.equipment).toEqual(createCharacter().equipment);
  });

  it('keeps the original saved timestamp', async () => {
    const adapter = new MemoryAdapter();
    const game = playedGame();
    await saveGame(adapter, game.world, game.state);
    const loaded = await loadGame(adapter, world);
    expect(Number.isNaN(Date.parse(loaded!.savedAt))).toBe(false);
  });
});
