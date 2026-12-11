import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

const KEY_STEP = 24;

function readHeight(key: string): number | null {
  try {
    const value = Number(localStorage.getItem(key));
    return Number.isFinite(value) && value > 0 ? value : null;
  } catch {
    return null; // Storage can be blocked; the default size still works.
  }
}

/**
 * Lets the player drag one edge of a panel, and remembers the result.
 * Limits live in CSS (min-height, max-height), so each drag starts from, and is
 * saved as, the height the panel really has.
 */
export function useDragHeight(storageKey: string, edge: 'top' | 'bottom') {
  const panel = useRef<HTMLElement>(null);
  const start = useRef<{ y: number; height: number; moved: boolean } | null>(null);
  const [height, setHeight] = useState(() => readHeight(storageKey));
  const grow = edge === 'top' ? -1 : 1;

  const save = (value: number | null) => {
    try {
      if (value === null) localStorage.removeItem(storageKey);
      else localStorage.setItem(storageKey, String(value));
    } catch {
      // The size simply lasts until the page is closed.
    }
  };

  /** Size the panel at once, then keep whatever height the CSS limits allowed. */
  const commit = (wanted: number) => {
    if (!panel.current) return;
    panel.current.style.height = `${wanted}px`;
    const actual = panel.current.offsetHeight;
    setHeight(actual);
    save(actual);
  };

  const dragged = (event: PointerEvent<HTMLElement>): number | null =>
    start.current && Math.max(1, start.current.height + (event.clientY - start.current.y) * grow);

  const settle = () => {
    // A press that never moved is not a resize, and must not fix the default size.
    if (start.current?.moved && panel.current) commit(panel.current.offsetHeight);
    start.current = null;
  };

  const grip = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (!panel.current || event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      start.current = { y: event.clientY, height: panel.current.offsetHeight, moved: false };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const wanted = dragged(event);
      if (wanted === null || !start.current || !panel.current) return;
      if (event.clientY !== start.current.y) start.current.moved = true;
      // Straight to the element: a quick drag can end before React would render it.
      if (start.current.moved) panel.current.style.height = `${wanted}px`;
    },
    onPointerUp: settle,
    onPointerCancel: settle,
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (!panel.current || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      commit(panel.current.offsetHeight + direction * grow * KEY_STEP);
    },
    onDoubleClick: () => {
      if (panel.current) panel.current.style.height = '';
      setHeight(null);
      save(null);
    },
  };

  return { panel, height, grip };
}
