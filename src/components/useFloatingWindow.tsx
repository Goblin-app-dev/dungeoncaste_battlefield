import { useRef, useState, type PointerEvent } from 'react';

export interface WindowRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type ResizeEdge = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

const EDGES: ResizeEdge[] = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];

/** Shared focus stack bounded below the header/toast/tooltip layer (46..75). */
const MIN_FLOAT_Z = 46;
const MAX_FLOAT_Z = 75;
let topZ = MIN_FLOAT_Z;
export function nextWindowZ(): number {
  topZ = topZ >= MAX_FLOAT_Z ? MIN_FLOAT_Z + 1 : topZ + 1;
  return topZ;
}

export function clampWindowRect(rect: WindowRect, minW: number, minH: number): WindowRect {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1366;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 860;
  const maxW = Math.max(minW, vw - 16);
  const maxH = Math.max(minH, vh - 60);
  const w = Math.round(Math.max(minW, Math.min(maxW, rect.w)));
  const h = Math.round(Math.max(minH, Math.min(maxH, rect.h)));
  const x = Math.round(Math.max(8, Math.min(vw - w - 8, rect.x)));
  const y = Math.round(Math.max(52, Math.min(vh - h - 8, rect.y)));
  return { x, y, w, h };
}

interface FloatingDragState {
  mode: 'move' | ResizeEdge;
  startX: number;
  startY: number;
  orig: WindowRect;
}

/**
 * Industry-standard floating window pointer controller:
 * - Drag header to move
 * - Drag any of the 8 edges/corners (N/S/E/W/NE/NW/SE/SW) to resize
 * - Click anywhere on window to bring to front
 */
export function useFloatingDrag({
  active,
  locked,
  rect,
  minW,
  minH,
  onChange,
  onCommit,
}: {
  active: boolean;
  locked: boolean;
  rect: WindowRect;
  minW: number;
  minH: number;
  onChange: (next: WindowRect) => void;
  onCommit: (next: WindowRect) => void;
}) {
  const [zIndex, setZIndex] = useState<number>(() => nextWindowZ());
  const dragRef = useRef<FloatingDragState | null>(null);

  const bringToFront = () => setZIndex(nextWindowZ());

  const compute = (d: FloatingDragState, clientX: number, clientY: number): WindowRect => {
    const dx = clientX - d.startX;
    const dy = clientY - d.startY;
    const o = d.orig;
    if (d.mode === 'move') {
      return clampWindowRect({ ...o, x: o.x + dx, y: o.y + dy }, minW, minH);
    }
    let { x, y, w, h } = o;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (d.mode.includes('e')) {
      w = Math.max(minW, Math.min(vw - x - 8, o.w + dx));
    }
    if (d.mode.includes('s')) {
      h = Math.max(minH, Math.min(vh - y - 8, o.h + dy));
    }
    if (d.mode.includes('w')) {
      const nextW = Math.max(minW, Math.min(o.x + o.w - 8, o.w - dx));
      x = o.x + (o.w - nextW);
      w = nextW;
    }
    if (d.mode.includes('n')) {
      const nextH = Math.max(minH, Math.min(o.y + o.h - 52, o.h - dy));
      y = o.y + (o.h - nextH);
      h = nextH;
    }
    return clampWindowRect({ x, y, w, h }, minW, minH);
  };

  const startMove = (event: PointerEvent<HTMLElement>) => {
    if (!active || locked || event.button !== 0 || (event.target as HTMLElement).closest('button')) return;
    bringToFront();
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { mode: 'move', startX: event.clientX, startY: event.clientY, orig: rect };
  };

  const startResize = (edge: ResizeEdge) => (event: PointerEvent<HTMLElement>) => {
    if (!active || locked || event.button !== 0) return;
    bringToFront();
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { mode: edge, startX: event.clientX, startY: event.clientY, orig: rect };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    if (!d) return;
    onChange(compute(d, event.clientX, event.clientY));
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    onCommit(compute(d, event.clientX, event.clientY));
  };

  const onPointerCancel = () => {
    dragRef.current = null;
  };

  return {
    zIndex,
    bringToFront,
    startMove,
    startResize,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
  };
}

/** Renders invisible 8-direction edge & corner resize handles around a floating window. */
export function ResizeHandles({
  onStart,
  onMove,
  onUp,
  onCancel,
}: {
  onStart: (edge: ResizeEdge) => (event: PointerEvent<HTMLElement>) => void;
  onMove: (event: PointerEvent<HTMLElement>) => void;
  onUp: (event: PointerEvent<HTMLElement>) => void;
  onCancel: () => void;
}) {
  return (
    <>
      {EDGES.map((edge) => (
        <div
          key={edge}
          className={`win-resize win-resize--${edge}`}
          aria-hidden="true"
          onPointerDown={onStart(edge)}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onCancel}
        />
      ))}
    </>
  );
}

/**
 * The three window buttons every window shows, docked or floating.
 * ─ undocks and shrinks to the title bar (or restores), □ pops out to fill the view (or restores),
 * × puts the window back in its default docked place and size.
 */
export function WinControls({
  title,
  minimized,
  maximized,
  onMinimize,
  onMaximize,
  onClose,
  closeLabel,
  className = '',
}: {
  title: string;
  minimized: boolean;
  maximized: boolean;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
  /** What × does here, when it is more than putting the window back. */
  closeLabel?: string;
  className?: string;
}) {
  return (
    <div className={`win-controls ${className}`.trim()} role="group" aria-label={`${title} window controls`}>
      <button
        type="button"
        className="win-btn"
        aria-label={minimized ? `Restore ${title}` : `Minimize ${title}`}
        title={minimized ? 'Restore' : 'Minimize (undock and shrink)'}
        aria-pressed={minimized}
        onClick={onMinimize}
      >
        ─
      </button>
      <button
        type="button"
        className="win-btn"
        aria-label={maximized ? `Restore ${title} size` : `Maximize ${title}`}
        title={maximized ? 'Restore Down' : 'Maximize'}
        aria-pressed={maximized}
        onClick={onMaximize}
      >
        {maximized ? '❐' : '□'}
      </button>
      <button
        type="button"
        className="win-btn win-btn--close"
        aria-label={closeLabel ?? `Reset ${title} to its place`}
        title={closeLabel ?? 'Close (back to its docked place)'}
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}
