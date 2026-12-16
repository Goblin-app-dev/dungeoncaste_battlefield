import { useSyncExternalStore } from 'react';

/** Where the log, the commands and the two sides in the room picture stand on a desktop. Kept on this device. */
export const LAYOUTS = [
  { id: '1', label: 'Layout 1' },
  { id: '2', label: 'Layout 2' },
] as const;

export type LayoutId = (typeof LAYOUTS)[number]['id'];

const KEY = 'dungeoncaste-layout';
/** The same test as the phone block in game.css: phones have one layout. */
const PHONE = '(max-width: 959px), (orientation: landscape) and (max-height: 560px)';

function saved(): LayoutId {
  try {
    return LAYOUTS.find(({ id }) => id === localStorage.getItem(KEY))?.id ?? '1';
  } catch {
    return '1';
  }
}

let current = saved();
const listeners = new Set<() => void>();
const phone = typeof window === 'undefined' ? undefined : window.matchMedia?.(PHONE);

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  phone?.addEventListener('change', listener);
  return () => {
    listeners.delete(listener);
    phone?.removeEventListener('change', listener);
  };
}

export function chooseLayout(id: LayoutId): void {
  current = id;
  try {
    localStorage.setItem(KEY, id);
  } catch {
    // Storage unavailable: the choice lasts until the page is closed.
  }
  for (const listener of listeners) listener();
}

/** The one the player chose, for the Options menu. */
export function useChosenLayout(): LayoutId {
  return useSyncExternalStore(subscribe, () => current, () => current);
}

/** The one on the screen: a phone always has Layout 1. */
export function useLayout(): LayoutId {
  const shown = () => (phone?.matches ? '1' : current);
  return useSyncExternalStore(subscribe, shown, shown);
}

/** Whether there is room for the desktop arrangement, which both layouts share. */
export function useDesk(): boolean {
  const desk = () => !phone?.matches;
  return useSyncExternalStore(subscribe, desk, desk);
}
