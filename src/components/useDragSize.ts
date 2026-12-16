import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

const KEY_STEP = 24;
const MIN_WIDTH = 240;
const MIN_LEFT = 340;
const MIN_HEIGHT = 160;

function readNumber(key: string): number | null {
  try {
    const value = Number(localStorage.getItem(key));
    return Number.isFinite(value) && value > 0 ? value : null;
  } catch {
    return null;
  }
}

function saveNumber(key: string, value: number | null): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, String(Math.round(value)));
  } catch {
    // Storage can be blocked; the size still lasts until the page closes.
  }
}

function clampWidth(wanted: number, container: HTMLElement | null): number {
  const total = container?.clientWidth || window.innerWidth;
  const maxWidth = Math.max(MIN_WIDTH, total - MIN_LEFT);
  return Math.max(MIN_WIDTH, Math.min(maxWidth, wanted));
}

function clampHeight(wanted: number, side: HTMLElement | null): number {
  const maxHeight = side?.clientHeight || window.innerHeight;
  return Math.max(MIN_HEIGHT, Math.min(Math.max(MIN_HEIGHT, maxHeight), wanted));
}

/**
 * Lets the player resize the right-hand scroll window in both dimensions
 * (left edge for width, bottom edge for height, bottom-left corner for both)
 * and remembers the chosen size across sessions.
 */
export function useDragSize(widthKey: string, heightKey: string) {
  const main = useRef<HTMLElement>(null);
  const side = useRef<HTMLElement>(null);
  const panel = useRef<HTMLElement>(null);

  const [width, setWidth] = useState<number | null>(() => readNumber(widthKey));
  const [height, setHeight] = useState<number | null>(() => readNumber(heightKey));

  const drag = useRef<{
    axis: 'width' | 'height' | 'both';
    startX: number;
    startY: number;
    startWidth: number;
    startHeight: number;
    moved: boolean;
  } | null>(null);

  const commitWidth = (wanted: number) => {
    const clamped = Math.round(clampWidth(wanted, main.current));
    if (main.current) main.current.style.setProperty('--side-width', `${clamped}px`);
    setWidth(clamped);
    saveNumber(widthKey, clamped);
  };

  const commitHeight = (wanted: number) => {
    const clamped = Math.round(clampHeight(wanted, side.current));
    if (panel.current) {
      panel.current.style.height = `${clamped}px`;
      panel.current.style.flex = '0 0 auto';
    }
    setHeight(clamped);
    saveNumber(heightKey, clamped);
  };

  const resetWidth = () => {
    if (main.current) main.current.style.removeProperty('--side-width');
    setWidth(null);
    saveNumber(widthKey, null);
  };

  const resetHeight = () => {
    if (panel.current) {
      panel.current.style.height = '';
      panel.current.style.flex = '';
    }
    setHeight(null);
    saveNumber(heightKey, null);
  };

  useEffect(() => {
    const onReset = () => {
      resetWidth();
      resetHeight();
    };
    window.addEventListener('watchtower-layout-reset', onReset);
    return () => window.removeEventListener('watchtower-layout-reset', onReset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startDrag = (axis: 'width' | 'height' | 'both') => (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || !side.current || !panel.current) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      axis,
      startX: event.clientX,
      startY: event.clientY,
      startWidth: side.current.offsetWidth,
      startHeight: panel.current.offsetHeight,
      moved: false,
    };
  };

  const moveDrag = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (dx !== 0 || dy !== 0) state.moved = true;
    if (!state.moved) return;

    if ((state.axis === 'width' || state.axis === 'both') && main.current) {
      // Dragging left widens the right column; dragging right narrows it.
      const nextWidth = clampWidth(state.startWidth - dx, main.current);
      main.current.style.setProperty('--side-width', `${nextWidth}px`);
    }
    if ((state.axis === 'height' || state.axis === 'both') && panel.current) {
      const nextHeight = clampHeight(state.startHeight + dy, side.current);
      panel.current.style.height = `${nextHeight}px`;
      panel.current.style.flex = '0 0 auto';
    }
  };

  const settleDrag = () => {
    const state = drag.current;
    drag.current = null;
    if (!state?.moved) return;
    if ((state.axis === 'width' || state.axis === 'both') && side.current) {
      commitWidth(side.current.offsetWidth);
    }
    if ((state.axis === 'height' || state.axis === 'both') && panel.current) {
      commitHeight(panel.current.offsetHeight);
    }
  };

  const widthGrip = {
    onPointerDown: startDrag('width'),
    onPointerMove: moveDrag,
    onPointerUp: settleDrag,
    onPointerCancel: settleDrag,
    onDoubleClick: resetWidth,
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (!side.current) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        commitWidth(side.current.offsetWidth + KEY_STEP);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        commitWidth(side.current.offsetWidth - KEY_STEP);
      }
    },
  };

  const heightGrip = {
    onPointerDown: startDrag('height'),
    onPointerMove: moveDrag,
    onPointerUp: settleDrag,
    onPointerCancel: settleDrag,
    onDoubleClick: resetHeight,
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (!panel.current) return;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        commitHeight(panel.current.offsetHeight + KEY_STEP);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        commitHeight(panel.current.offsetHeight - KEY_STEP);
      }
    },
  };

  const cornerGrip = {
    onPointerDown: startDrag('both'),
    onPointerMove: moveDrag,
    onPointerUp: settleDrag,
    onPointerCancel: settleDrag,
    onDoubleClick: () => {
      resetWidth();
      resetHeight();
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (!side.current || !panel.current) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        commitWidth(side.current.offsetWidth + KEY_STEP);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        commitWidth(side.current.offsetWidth - KEY_STEP);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        commitHeight(panel.current.offsetHeight + KEY_STEP);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        commitHeight(panel.current.offsetHeight - KEY_STEP);
      }
    },
  };

  return { main, side, panel, width, height, widthGrip, heightGrip, cornerGrip };
}
