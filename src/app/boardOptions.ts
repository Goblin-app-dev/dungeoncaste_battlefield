import { useSyncExternalStore } from 'react';

/** What the game shows, set from the Options menu. Kept on this device. */
export interface BoardOptions {
  names: boolean;
  health: boolean;
  spirit: boolean;
  foeHealth: boolean;
  animations: boolean;
}

export const BOARD_OPTION_LABELS: Record<keyof BoardOptions, string> = {
  names: 'Names',
  health: 'Player health bars',
  spirit: 'Spirit bars',
  foeHealth: 'Monster health bars',
  animations: 'Animations',
};

const ALL_ON: BoardOptions = { names: true, health: true, spirit: true, foeHealth: true, animations: true };
const KEY = 'dungeoncaste-board';

function saved(): BoardOptions {
  try {
    return { ...ALL_ON, ...(JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<BoardOptions>) };
  } catch {
    return ALL_ON;
  }
}

/** Turning animations off stills the whole page, not only the board. */
function still(options: BoardOptions): void {
  if (typeof document !== 'undefined') document.documentElement.classList.toggle('no-anim', !options.animations);
}

let current = saved();
still(current);
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function toggleBoardOption(option: keyof BoardOptions): void {
  current = { ...current, [option]: !current[option] };
  still(current);
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Storage unavailable.
  }
  for (const listener of listeners) listener();
}

export function useBoardOptions(): BoardOptions {
  return useSyncExternalStore(subscribe, () => current, () => current);
}
