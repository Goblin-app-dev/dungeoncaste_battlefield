import { createContext, useCallback, useRef, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { ResizeHandles, clampWindowRect, useFloatingDrag, type WindowRect } from './useFloatingWindow';

interface DockablePanelProps {
  /** Unique storage id for persisting undocked state and window geometry. */
  id: string;
  /** Title shown in the floating window bar when undocked. */
  title: string;
  /** Default floating size & position when first undocked. */
  defaultRect: WindowRect;
  minWidth?: number;
  minHeight?: number;
  /** Extra classes applied to the docked wrapper. */
  className?: string;
  /** Inline style applied only while docked (e.g. custom splitter height). */
  dockedStyle?: CSSProperties;
  children: ReactNode;
}

const KEY_PREFIX = 'watchtower-panel:';

function readSaved(id: string, fallback: WindowRect): { undocked: boolean; rect: WindowRect } {
  try {
    const raw = localStorage.getItem(`${KEY_PREFIX}${id}`);
    if (raw) {
      const parsed = JSON.parse(raw) as { undocked?: boolean; rect?: WindowRect };
      if (parsed.rect && parsed.rect.w >= 220 && parsed.rect.h >= 90) {
        return { undocked: Boolean(parsed.undocked), rect: parsed.rect };
      }
    }
  } catch {
    // Ignore storage errors.
  }
  return { undocked: false, rect: fallback };
}

function writeSaved(id: string, undocked: boolean, rect: WindowRect): void {
  try {
    localStorage.setItem(`${KEY_PREFIX}${id}`, JSON.stringify({ undocked, rect }));
  } catch {
    // Storage blocked; state persists for this session.
  }
}

export function resetAllDockablePanels(): void {
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (
        k &&
        (k.startsWith(KEY_PREFIX) ||
          k === 'watchtower-art-height' ||
          k === 'watchtower-side-width' ||
          k === 'watchtower-side-height' ||
          k === 'watchtower-char-undocked' ||
          k === 'watchtower-char-rect' ||
          k === 'watchtower-map-rect' ||
          k === 'watchtower-worldmap-rect')
      ) {
        keys.push(k);
      }
    }
    for (const k of keys) localStorage.removeItem(k);
  } catch {
    // Ignore storage errors.
  }
  window.dispatchEvent(new CustomEvent('watchtower-layout-reset'));
}

/** What a docked panel offers its contents: popping it out from a window row of their own. */
export const DockContext = createContext<{ title: string; undock: () => void; claim: () => () => void } | null>(null);

/**
 * Wraps any major screen section (Room Scene, Command Panel, Text Entry, Story Log)
 * so it sits cleanly docked by default, or can be undocked into an OS-style floating window
 * with 8-direction edge/corner resizing, click-to-focus, explicit Dock button, and [ ─ ] [ □ / ❐ ] [ × ].
 */
export function DockablePanel({
  id,
  title,
  defaultRect,
  minWidth = 280,
  minHeight = 110,
  className = '',
  dockedStyle,
  children,
}: DockablePanelProps) {
  const initial = readSaved(id, defaultRect);
  const [undocked, setUndocked] = useState(initial.undocked);
  const [rect, setRect] = useState<WindowRect>(initial.rect);
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);

  const win = useFloatingDrag({
    active: undocked,
    locked: maximized,
    rect,
    minW: minWidth,
    minH: minHeight,
    onChange: setRect,
    onCommit: (next) => {
      setRect(next);
      writeSaved(id, true, next);
    },
  });

  /** The docked panel on the page, so that popping it out leaves it where it is. */
  const docked = useRef<HTMLDivElement>(null);
  /** How many things inside have taken the pop-out button into their own window row. */
  const [claims, setClaims] = useState(0);
  const claim = useCallback(() => {
    setClaims((count) => count + 1);
    return () => setClaims((count) => count - 1);
  }, []);

  useEffect(() => {
    const onReset = () => {
      setUndocked(false);
      setMinimized(false);
      setMaximized(false);
      setRect(defaultRect);
    };
    window.addEventListener('watchtower-layout-reset', onReset);
    return () => window.removeEventListener('watchtower-layout-reset', onReset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleUndock = () => {
    const nextUndocked = !undocked;
    const here = nextUndocked ? docked.current?.getBoundingClientRect() : undefined;
    const from = here?.width ? { x: here.left, y: here.top, w: here.width, h: here.height } : rect;
    const clamped = clampWindowRect(from, minWidth, minHeight);
    if (nextUndocked) win.bringToFront();
    setUndocked(nextUndocked);
    setMinimized(false);
    setMaximized(false);
    setRect(clamped);
    writeSaved(id, nextUndocked, clamped);
    window.dispatchEvent(new CustomEvent('watchtower-dock-changed'));
  };

  if (!undocked) {
    return (
      <div ref={docked} className={`dockable dockable--docked ${className}`.trim()} style={dockedStyle}>
        {claims === 0 && (
        <button
          type="button"
          className="dockable__pop-btn"
          title={`Undock ${title} to move and resize freely`}
          aria-label={`Undock ${title}`}
          onClick={toggleUndock}
        >
          ⧉
        </button>
        )}
        <DockContext.Provider value={{ title, undock: toggleUndock, claim }}>{children}</DockContext.Provider>
      </div>
    );
  }

  const floatStyle: CSSProperties = maximized
    ? { zIndex: win.zIndex }
    : minimized
      ? { left: rect.x, top: rect.y, width: rect.w, height: 'auto', zIndex: win.zIndex }
      : { left: rect.x, top: rect.y, width: rect.w, height: rect.h, zIndex: win.zIndex };

  return (
    <section
      className={[
        'panel',
        'dockable',
        'dockable--floating',
        maximized ? 'win--maximized' : '',
        minimized ? 'win--minimized' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={floatStyle}
      aria-label={title}
      onPointerDown={() => win.bringToFront()}
    >
      <div
        className={`dockable__bar${!maximized ? ' is-draggable' : ''}`}
        onPointerDown={win.startMove}
        onPointerMove={win.onPointerMove}
        onPointerUp={win.onPointerUp}
        onPointerCancel={win.onPointerCancel}
        onDoubleClick={(event) => {
          if ((event.target as HTMLElement).closest('button')) return;
          setMinimized(false);
          setMaximized((prev) => !prev);
        }}
      >
        <span className="dockable__title">{title}</span>
        <div className="dockable__bar-right">
          <div className="win-controls" role="group" aria-label={`${title} window controls`}>
            <button
              type="button"
              className="win-btn"
              aria-label={`Minimize and dock ${title}`}
              title="Minimize (dock back into layout)"
              onClick={toggleUndock}
            >
              ─
            </button>
            <button
              type="button"
              className="win-btn"
              aria-label={maximized ? `Restore ${title} size` : `Maximize ${title}`}
              title={maximized ? 'Restore Down' : 'Maximize'}
              onClick={() => {
                setMinimized(false);
                setMaximized((prev) => !prev);
              }}
            >
              {maximized ? '❐' : '□'}
            </button>
            <button
              type="button"
              className="win-btn win-btn--close"
              aria-label={`Redock ${title}`}
              title="Redock into main layout"
              onClick={toggleUndock}
            >
              ×
            </button>
          </div>
        </div>
      </div>

      {!minimized && <div className="dockable__body">{children}</div>}

      {!maximized && !minimized && (
        <ResizeHandles
          onStart={win.startResize}
          onMove={win.onPointerMove}
          onUp={win.onPointerUp}
          onCancel={win.onPointerCancel}
        />
      )}
    </section>
  );
}
