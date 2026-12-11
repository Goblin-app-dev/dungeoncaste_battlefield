import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';

/** How long a finger rests before it means the menu, and how far it may wander meanwhile. */
const LONG_PRESS_MS = 500;
const SLIP_PX = 10;

export interface MenuPoint {
  x: number;
  y: number;
  /** Where the focus goes back to. */
  from: HTMLElement;
}

/**
 * Props that make something open a menu: the right button, a long press, the menu key or Shift+F10.
 * A plain click or tap is left alone.
 */
export function useMenuTrigger<T>(open: (who: T, at: MenuPoint) => void) {
  const timer = useRef<number | undefined>(undefined);
  const start = useRef({ x: 0, y: 0 });
  /** A long press has opened the menu, so the click that follows it is not a tap. */
  const held = useRef(false);
  const cancel = () => window.clearTimeout(timer.current);
  useEffect(() => cancel, []);

  const beside = (who: T, from: HTMLElement) => {
    const box = from.getBoundingClientRect();
    open(who, { x: box.left + box.width / 2, y: box.top + box.height / 2, from });
  };

  return (who: T) => ({
    'aria-haspopup': 'menu' as const,
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      held.current = false;
      cancel();
      if (event.pointerType === 'mouse') return;
      const { clientX: x, clientY: y, currentTarget: from } = event;
      start.current = { x, y };
      timer.current = window.setTimeout(() => {
        held.current = true;
        open(who, { x, y, from });
      }, LONG_PRESS_MS);
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (Math.hypot(event.clientX - start.current.x, event.clientY - start.current.y) > SLIP_PX) cancel();
    },
    onPointerUp: cancel,
    onPointerCancel: cancel,
    onPointerLeave: cancel,
    onClickCapture: (event: MouseEvent<HTMLElement>) => {
      if (!held.current) return;
      held.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
    onContextMenu: (event: MouseEvent<HTMLElement>) => {
      // The browser's own menu never shows over someone.
      event.preventDefault();
      const touch = timer.current !== undefined && (event.nativeEvent as globalThis.PointerEvent).pointerType === 'touch';
      cancel();
      if (touch) held.current = true;
      const { clientX: x, clientY: y, currentTarget: from } = event;
      if (x === 0 && y === 0) beside(who, from);
      else open(who, { x, y, from });
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key !== 'ContextMenu' && !(event.key === 'F10' && event.shiftKey)) return;
      event.preventDefault();
      beside(who, event.currentTarget);
    },
  });
}

export type MenuTrigger<T> = ReturnType<typeof useMenuTrigger<T>>;
