import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { EquipSlot, ItemId } from '../models/types';
import type { IconKind, ItemTone } from './Icons';

const SLACK = 6;
const HOLD_MS = 170;

export type DragPayload =
  | { kind: 'pack'; itemId: ItemId; qty: number; label: string; icon: IconKind; tone: ItemTone; slot?: EquipSlot }
  | { kind: 'equipped'; slot: EquipSlot; itemId: ItemId; label: string; icon: IconKind; tone: ItemTone }
  | { kind: 'coins'; amount: number; label: string; icon: 'coins'; tone: 'coins' }
  | { kind: 'ground'; itemId: ItemId; qty: number; label: string; icon: IconKind; tone: ItemTone };

export interface ActiveItemDrag {
  payload: DragPayload;
  x: number;
  y: number;
  over?: string;
}

/**
 * Pointer-driven drag-and-drop for items and CR across Tab 4 (Paper-Doll ↔ Pack),
 * Room Loot, and Player Portraits. Works on both mouse and touch screens.
 */
export function useItemDrag(onDrop: (payload: DragPayload, target: string) => void) {
  const [drag, setDrag] = useState<ActiveItemDrag | null>(null);
  const stop = useRef<() => void>(undefined);
  const moved = useRef(false);
  const dropRef = useRef(onDrop);
  dropRef.current = onDrop;

  useEffect(() => () => stop.current?.(), []);

  // Mark hovered drop target element visually while dragging.
  useEffect(() => {
    document.querySelectorAll('.is-drop-over').forEach((el) => el.classList.remove('is-drop-over'));
    if (drag?.over) {
      document
        .querySelectorAll(`[data-drop="${CSS.escape(drag.over)}"]`)
        .forEach((el) => el.classList.add('is-drop-over'));
    }
    return () => {
      document.querySelectorAll('.is-drop-over').forEach((el) => el.classList.remove('is-drop-over'));
    };
  }, [drag?.over]);

  const pickUp = (payload: DragPayload) => (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    stop.current?.();
    const { pointerId, clientX, clientY } = event;
    const touch = event.pointerType !== 'mouse';
    const ending = new AbortController();
    let now: ActiveItemDrag | null = null;
    moved.current = false;

    const move = (x: number, y: number) => {
      const under = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-drop]');
      now = { payload, x, y, over: under?.dataset.drop };
      moved.current = true;
      setDrag(now);
    };
    const hold = touch ? window.setTimeout(() => move(clientX, clientY), HOLD_MS) : undefined;
    const end = () => {
      window.clearTimeout(hold);
      ending.abort();
      stop.current = undefined;
      setDrag(null);
    };
    stop.current = end;

    const { signal } = ending;
    const own = (run: (next: globalThis.PointerEvent) => void) => (next: globalThis.PointerEvent) => {
      if (next.pointerId === pointerId) run(next);
    };
    window.addEventListener(
      'pointermove',
      own((next) => {
        const far = Math.hypot(next.clientX - clientX, next.clientY - clientY) > SLACK;
        if (now || (!touch && far)) move(next.clientX, next.clientY);
        else if (far) end();
      }),
      { signal },
    );
    window.addEventListener(
      'pointerup',
      own(() => {
        const last = now;
        end();
        if (last?.over) dropRef.current(last.payload, last.over);
      }),
      { signal },
    );
    window.addEventListener('pointercancel', own(end), { signal });
    window.addEventListener('touchmove', (next) => now && next.preventDefault(), { signal, passive: false });
    window.addEventListener(
      'keydown',
      (next) => {
        if (next.key !== 'Escape' || !now) return;
        next.preventDefault();
        end();
      },
      { signal },
    );
  };

  return { drag, pickUp, wasDragged: () => moved.current };
}
