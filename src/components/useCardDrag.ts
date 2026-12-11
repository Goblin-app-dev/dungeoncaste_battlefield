import { useEffect, useRef, useState, type PointerEvent } from 'react';

/** How far a mouse moves, and how long a finger holds still, before it is a drag. */
const SLACK = 6;
const HOLD_MS = 180;
/** Near the top or bottom of what scrolls, it scrolls by itself. */
const EDGE = 48;

export interface CardDrag {
  card: string;
  x: number;
  y: number;
  /** The `data-drop` it is over. */
  over?: string;
}

/**
 * Picks a card up and puts it down on anything marked `data-drop`. The browser's own drag and drop
 * does not work by touch. A finger has to hold the card first, so that a swipe still scrolls.
 */
export function useCardDrag(onDrop: (card: string, place: string) => void) {
  const [drag, setDrag] = useState<CardDrag | null>(null);
  const stop = useRef<() => void>(undefined);
  /** The press that ends a drag is not a click on the card. */
  const moved = useRef(false);
  useEffect(() => () => stop.current?.(), []);

  const pickUp = (card: string) => (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    stop.current?.();
    const { pointerId, clientX, clientY, currentTarget } = event;
    const touch = event.pointerType !== 'mouse';
    const scroller = currentTarget.closest<HTMLElement>('dialog, .character__body');
    const ending = new AbortController();
    let now: CardDrag | null = null;
    moved.current = false;

    const move = (x: number, y: number) => {
      const under = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-drop]');
      now = { card, x, y, over: under?.dataset.drop };
      moved.current = true;
      setDrag(now);
    };
    const hold = touch ? window.setTimeout(() => move(clientX, clientY), HOLD_MS) : undefined;
    const scroll = window.setInterval(() => {
      if (!now || !scroller) return;
      const { top, bottom } = scroller.getBoundingClientRect();
      const by = now.y < top + EDGE ? -12 : now.y > bottom - EDGE ? 12 : 0;
      if (by) scroller.scrollBy(0, by);
    }, 16);
    const end = () => {
      window.clearTimeout(hold);
      window.clearInterval(scroll);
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
        // A finger that moves before the hold is up is scrolling.
        else if (far) end();
      }),
      { signal },
    );
    window.addEventListener(
      'pointerup',
      own(() => {
        const last = now;
        end();
        if (last?.over) onDrop(last.card, last.over);
      }),
      { signal },
    );
    window.addEventListener('pointercancel', own(end), { signal });
    // Once a card is held, the page must not scroll with the finger.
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
