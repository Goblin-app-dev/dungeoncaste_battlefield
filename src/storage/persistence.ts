import { SAVE_SLOT, fromSaveFile, toSaveFile } from './save';
import type { StorageAdapter } from './adapters';
import type { GameState, World } from '../models/types';

export interface LoadedGame {
  state: GameState;
  savedAt: string;
}

export async function saveGame(
  storage: StorageAdapter,
  world: World,
  state: GameState,
  slot: string = SAVE_SLOT,
): Promise<void> {
  void world;
  await storage.save(slot, toSaveFile(state));
}

export async function loadGame(
  storage: StorageAdapter,
  world: World,
  slot: string = SAVE_SLOT,
): Promise<LoadedGame | null> {
  const file = await storage.load(slot);
  if (!file) return null;
  return fromSaveFile(world, file);
}

export async function clearGame(
  storage: StorageAdapter,
  slot: string = SAVE_SLOT,
): Promise<void> {
  await storage.clear(slot);
}
