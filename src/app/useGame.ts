import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { world } from '../data/world';
import { beat, createGame, playTurn, type CreateGameOptions, type Game, type TurnResult } from '../engine/game';
import { closeBoard } from '../engine/battlefield';
import { stepAway } from '../engine/combat';
import { log as logLine } from '../engine/state';
import type { CharacterOptions } from '../models/character';
import type { LogEntry } from '../models/types';
import { createStorage, type StorageAdapter } from '../storage/adapters';
import { emptyRecords } from '../engine/records';
import { loadRecords, saveRecords, type StoredRecords } from '../storage/records';
import { clearGame, loadGame, saveGame } from '../storage/persistence';

export interface UseGame {
  /** Layout 3: footwork is the engine's, so the grid is never dragged. */
  setMode: (mudCombat: boolean) => void;
  game: Game;
  log: LogEntry[];
  play: (input: string) => TurnResult;
  /** A drag on the tactical grid. Alone it applies here; shared it goes to the server. */
  moveUnit: (unitId: string, col: number, row: number) => void;
  /** The player closed the tactical grid. Alone it applies here; shared it goes to the server. */
  closeBattlefield: () => void;
  /** One beat of whatever runs on the clock: a fight, or else a search. */
  tick: () => TurnResult | null;
  reset: (options?: { seed?: number; character?: CharacterOptions }) => void;
  saveNow: () => Promise<void>;
  refresh: () => void;
  /** Bumped on every change so views can recompute derived data. */
  revision: number;
  /** False until a save has been looked for. */
  ready: boolean;
  /** Nobody has played here before, so a character is still to be made. */
  fresh: boolean;
  savedAt: string | null;
  /** Storage refused the last write (quota, private mode). Playing continues. */
  saveFailed: boolean;
  storageName: string;
  records: StoredRecords;
  resetRecords: () => void;
  pauseRecords: (paused: boolean) => void;
}

/** A new character wakes where new characters do. */
const newCharacter = (options: CreateGameOptions): Game => createGame({ startAt: world.arrival, ...options });

/** A fight beats every few seconds; writing the whole save that often is wasted work. */
const SAVE_DEBOUNCE_MS = 2_000;

/** Each new game gets its own luck; tests pass a seed to fix them. */
function randomSeed(): number {
  return Math.floor(Math.random() * 0xffffffff);
}

/**
 * The game mutates its state in place, so a version counter drives rendering
 * instead of deep clones on every keystroke.
 */
export function useGame(storageArg?: StorageAdapter): UseGame {
  // A fresh adapter object every render would restart the load effect below.
  const storage = useMemo(() => storageArg ?? createStorage(), [storageArg]);
  const gameRef = useRef<Game | null>(null);
  const loaded = useRef(false);
  // Writes run one after another, so a slow save cannot land after a reset.
  const writes = useRef<Promise<void>>(Promise.resolve());
  // The latest game waiting for the debounce to expire.
  const pending = useRef<Game | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  if (gameRef.current === null) gameRef.current = newCharacter({ seed: randomSeed() });

  const [revision, bump] = useReducer((value: number) => value + 1, 0);
  const [ready, setReady] = useState(false);
  const [fresh, setFresh] = useState(false);
  const [records] = useState(loadRecords);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);

  const write = useCallback(
    (game: Game) => {
      writes.current = writes.current.then(async () => {
        if (gameRef.current !== game) return;
        try {
          await saveGame(storage, game.world, game.state);
          setSavedAt(new Date().toISOString());
          setSaveFailed(false);
        } catch {
          // Storage can fail (quota, private mode). Playing must not stop, but it is worth saying.
          setSaveFailed(true);
        }
      });
      return writes.current;
    },
    [storage],
  );

  /** Writes whatever is waiting now, for Save, quit, and the page going away. */
  const flush = useCallback(() => {
    if (timer.current !== null) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    const game = pending.current;
    pending.current = null;
    return game ? write(game) : writes.current;
  }, [write]);

  const persist = useCallback(
    (game: Game) => {
      pending.current = game;
      if (timer.current === null) {
        timer.current = setTimeout(() => {
          timer.current = null;
          const latest = pending.current;
          pending.current = null;
          if (latest) void write(latest);
        }, SAVE_DEBOUNCE_MS);
      }
      return writes.current;
    },
    [write],
  );

  useEffect(() => {
    if (loaded.current) return;
    let cancelled = false;
    void (async () => {
      const world = gameRef.current!.world;
      try {
        const save = await loadGame(storage, world);
        if (!cancelled) setFresh(!save);
        if (!cancelled && save) {
          gameRef.current = { world, state: save.state };
          setSavedAt(save.savedAt);
        }
      } catch {
        // Start fresh if the save cannot be read.
      } finally {
        if (!cancelled) {
          loaded.current = true;
          setReady(true);
          bump();
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [storage]);

  // A tab that is hidden or closed should not lose the last couple of seconds.
  useEffect(() => {
    const flushNow = () => void flush();
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushNow();
    };
    window.addEventListener('pagehide', flushNow);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pagehide', flushNow);
      document.removeEventListener('visibilitychange', onVisibility);
      flushNow();
    };
  }, [flush]);

  const mudCombat = useRef(false);
  const setMode = useCallback((on: boolean) => {
    mudCombat.current = on;
  }, []);

  const play = useCallback(
    (input: string): TurnResult => {
      gameRef.current!.records = records.paused ? undefined : records.book;
      gameRef.current!.mudCombat = mudCombat.current;
      const result = playTurn(gameRef.current!, input);
      saveRecords(records);
      bump();
      void persist(gameRef.current!);
      return result;
    },
    [persist, records],
  );

  const moveUnit = useCallback(
    (unitId: string, col: number, row: number) => {
      const { world, state } = gameRef.current!;
      if (!stepAway(world, state, unitId, col, row)) return;
      bump();
      void persist(gameRef.current!);
    },
    [persist],
  );

  const closeBattlefield = useCallback(() => {
    const { world, state } = gameRef.current!;
    const { closed, taken } = closeBoard(world, state);
    if (!closed) return;
    if (taken.length > 0) logLine(state, 'success', `You gather up what was left: ${taken.join(', ')}.`);
    bump();
    void persist(gameRef.current!);
  }, [persist]);

  const tick = useCallback((): TurnResult | null => {
    gameRef.current!.records = records.paused ? undefined : records.book;
    gameRef.current!.mudCombat = mudCombat.current;
    const result = beat(gameRef.current!);
    if (result) {
      saveRecords(records);
      bump();
      void persist(gameRef.current!);
    }
    return result;
  }, [persist, records]);

  const reset = useCallback(
    (options?: { seed?: number; character?: CharacterOptions }) => {
      gameRef.current = newCharacter({ ...options, seed: options?.seed ?? randomSeed() });
      setSavedAt(null);
      setFresh(false);
      writes.current = writes.current.then(() => clearGame(storage)).catch(() => undefined);
      // Who they are is worth keeping before the first command.
      void persist(gameRef.current);
      bump();
    },
    [persist, storage],
  );

  const resetRecords = useCallback(() => {
    records.book = emptyRecords();
    saveRecords(records);
    bump();
  }, [records]);

  const pauseRecords = useCallback(
    (paused: boolean) => {
      records.paused = paused;
      saveRecords(records);
      bump();
    },
    [records],
  );

  const saveNow = useCallback(async () => {
    await flush();
  }, [flush]);

  const game = gameRef.current;
  const log = useMemo(() => game.state.log, [game, revision]);

  return {
    game,
    log,
    play,
    setMode,
    moveUnit,
    closeBattlefield,
    tick,
    reset,
    saveNow,
    refresh: bump,
    revision,
    ready,
    fresh,
    savedAt,
    saveFailed,
    storageName: storage.name,
    records,
    resetRecords,
    pauseRecords,
  };
}
