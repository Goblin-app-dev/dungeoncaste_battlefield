import { useContext, useEffect, useRef, type ContextType } from 'react';
import { DockContext } from './DockablePanel';

export interface BoardPlace {
  element: HTMLElement;
  /** The window the board stands in, for the buttons on the board's own head. */
  dock: ContextType<typeof DockContext>;
}

/** The place a desktop's battle board is drawn into, in a window of its own. */
export function BoardSlot({ onPlace }: { onPlace: (place: BoardPlace | null) => void }) {
  const element = useRef<HTMLDivElement>(null);
  const dock = useContext(DockContext);
  const claim = dock?.claim;
  useEffect(() => claim?.(), [claim]);
  useEffect(() => {
    if (element.current) onPlace({ element: element.current, dock });
    // The window's actions only change with its state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onPlace, dock?.floating, dock?.controls.minimized, dock?.controls.maximized]);
  useEffect(() => () => onPlace(null), [onPlace]);
  return <div ref={element} className="game__board" />;
}

const MIN_BOARD = 240;

/** The edge under the battle board: drag it to share the height with the panel below. */
export function BoardSplitter({ height, onHeight }: { height: number | null; onHeight: (next: number | null, done: boolean) => void }) {
  const drag = useRef<{ y: number; h: number } | null>(null);
  const boardOf = (edge: HTMLElement) => edge.previousElementSibling as HTMLElement | null;
  const fit = (edge: HTMLElement, wanted: number) => {
    // The room's description may stand between; the panel under it is what gives and takes.
    const below = edge.parentElement?.querySelector<HTMLElement>(':scope > .board-splitter ~ .dockable--docked');
    const least = below ? parseFloat(getComputedStyle(below).minHeight) || 176 : 176;
    const room = (boardOf(edge)?.offsetHeight ?? 0) + (below?.offsetHeight ?? 0) - least;
    return Math.round(Math.max(MIN_BOARD, Math.min(Math.max(MIN_BOARD, room), wanted)));
  };
  return (
    <div
      className="art-splitter board-splitter"
      role="separator"
      aria-orientation="horizontal"
      aria-label="Resize battle board and the panel below"
      title="Drag up or down to resize the battle board. Double-click to reset."
      tabIndex={0}
      onPointerDown={(event) => {
        const board = boardOf(event.currentTarget);
        if (event.button !== 0 || !board) return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { y: event.clientY, h: board.offsetHeight };
      }}
      onPointerMove={(event) => {
        if (drag.current) onHeight(fit(event.currentTarget, drag.current.h + event.clientY - drag.current.y), false);
      }}
      onPointerUp={(event) => {
        if (!drag.current) return;
        const next = fit(event.currentTarget, drag.current.h + event.clientY - drag.current.y);
        const moved = event.clientY !== drag.current.y;
        drag.current = null;
        if (moved) onHeight(next, true);
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
      onDoubleClick={() => onHeight(null, true)}
      onKeyDown={(event) => {
        const now = height ?? boardOf(event.currentTarget)?.offsetHeight ?? MIN_BOARD;
        const next =
          event.key === 'ArrowDown' ? fit(event.currentTarget, now + 24)
          : event.key === 'ArrowUp' ? fit(event.currentTarget, now - 24)
          : event.key === 'Home' ? null
          : undefined;
        if (next === undefined) return;
        event.preventDefault();
        onHeight(next, true);
      }}
    />
  );
}
