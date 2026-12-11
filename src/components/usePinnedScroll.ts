import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';

/** How long after the reader last moved it a log goes back to its newest line. */
const IDLE_MS = 4000;
/** What a reader does to move it. A layout that shifts also scrolls, and is none of these. */
const MOVES = ['pointerdown', 'wheel', 'touchmove', 'keydown'] as const;

/**
 * Keeps a log on its newest line, except while the reader is moving it or has some of it selected.
 * `newest` is the last entry's id: the log is capped, so its length stops changing.
 */
export function usePinnedScroll(newest: string | undefined): RefObject<HTMLDivElement | null> {
  const scroller = useRef<HTMLDivElement>(null);
  const moving = useRef<number | undefined>(undefined);

  useLayoutEffect(() => {
    const element = scroller.current;
    if (element && moving.current === undefined) element.scrollTop = element.scrollHeight;
  }, [newest]);

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    const follow = () => {
      if (moving.current === undefined) element.scrollTop = element.scrollHeight;
    };
    const hold = () => {
      window.clearTimeout(moving.current);
      moving.current = window.setTimeout(() => {
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed && element.contains(selection.anchorNode)) return hold();
        moving.current = undefined;
        follow();
      }, IDLE_MS);
    };
    // A slider being dragged sends nothing but scrolls once it has been pressed.
    const onScroll = () => {
      if (moving.current !== undefined) hold();
    };
    for (const move of MOVES) element.addEventListener(move, hold, { passive: true });
    element.addEventListener('scroll', onScroll, { passive: true });
    // A hidden tab has no height, and turning a phone changes it; both lose the place.
    const observer = new ResizeObserver(follow);
    observer.observe(element);
    return () => {
      window.clearTimeout(moving.current);
      moving.current = undefined;
      for (const move of MOVES) element.removeEventListener(move, hold);
      element.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return scroller;
}
