import { useSyncExternalStore } from 'react';

/** Where the log, the commands and the two sides in the room picture stand on a desktop. Kept on this device. */
export const LAYOUTS = [
  { id: '1', label: 'Layout 1' },
  { id: '2', label: 'Layout 2' },
  { id: '3', label: 'Layout 3 (Classic MUD)' },
] as const;

export type LayoutId = (typeof LAYOUTS)[number]['id'];

const KEY = 'dungeoncaste-layout';
/** The same test as the phone block in game.css: phones have one layout. */
const PHONE = '(max-width: 959px), (orientation: landscape) and (max-height: 560px)';
/** Below this the header folds its secondary controls into the Options menu. It matches the CSS breakpoint that hides them. */
const COMPACT_HEADER = '(max-width: 959px), (orientation: landscape) and (max-height: 560px)';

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
const compactHeader = typeof window === 'undefined' ? undefined : window.matchMedia?.(COMPACT_HEADER);

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  phone?.addEventListener('change', listener);
  compactHeader?.addEventListener('change', listener);
  return () => {
    listeners.delete(listener);
    phone?.removeEventListener('change', listener);
    compactHeader?.removeEventListener('change', listener);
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

/** The grid stays in the scene until it closes; Classic MUD keeps it off-screen. */
export function shouldShowBattlefield(
  layout: LayoutId,
  open: boolean,
  versus: boolean,
  coveredByModal = false,
): boolean {
  return open && !versus && !coveredByModal && layout !== '3';
}

/** Runs the VS screen once when a grid opens for an active hostile combat. */
export function shouldShowVersusOnBattlefieldOpen(wasOpen: boolean, open: boolean, fighting: boolean): boolean {
  return !wasOpen && open && fighting;
}

/** Whether there is room for the desktop arrangement, which both layouts share. */
export function useDesk(): boolean {
  const desk = () => !phone?.matches;
  return useSyncExternalStore(subscribe, desk, desk);
}

/** True where the header should fold its secondary controls into the Options menu. */
export function useCompactHeader(): boolean {
  const compact = () => Boolean(compactHeader?.matches);
  return useSyncExternalStore(subscribe, compact, compact);
}

/** Which side of the grid and the versus screen your party stands on. */
export const PARTY_SIDES = [
  { id: 'auto', label: 'Match the layout' },
  { id: 'left', label: 'Always left' },
  { id: 'right', label: 'Always right' },
] as const;

export type PartySide = (typeof PARTY_SIDES)[number]['id'];

const SIDE_KEY = 'dungeoncaste-party-side';

let side: PartySide = (() => {
  try {
    return PARTY_SIDES.find(({ id }) => id === localStorage.getItem(SIDE_KEY))?.id ?? 'auto';
  } catch {
    return 'auto';
  }
})();

export function choosePartySide(id: PartySide): void {
  side = id;
  try {
    localStorage.setItem(SIDE_KEY, id);
  } catch {
    // Storage unavailable: the choice lasts until the page is closed.
  }
  for (const listener of listeners) listener();
}

export function useChosenPartySide(): PartySide {
  return useSyncExternalStore(subscribe, () => side, () => side);
}

/** True where the fight is drawn the other way round: Layout 2 puts your character on the right. */
export function useMirrored(): boolean {
  const layout = useLayout();
  const chosen = useChosenPartySide();
  return chosen === 'auto' ? layout === '2' : chosen === 'right';
}
