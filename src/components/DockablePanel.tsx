import { createContext, useCallback, useContext, useRef, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { ResizeHandles, WinControls, clampWindowRect, useFloatingDrag, type WindowRect } from './useFloatingWindow';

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
          k === 'watchtower-board-height' ||
          k === 'watchtower-side-width' ||
          k === 'watchtower-side-height' ||
          k === 'watchtower-log-width' ||
          k === 'watchtower-log-height' ||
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

/** The window buttons' state and actions, for contents that draw them in a row of their own. */
export interface DockControlsState {
  minimized: boolean;
  maximized: boolean;
  minimize: () => void;
  maximize: () => void;
  reset: () => void;
}

/** What a docked panel offers its contents: its window buttons, drawn in a row of their own. */
export const DockContext = createContext<{
  title: string;
  undock: () => void;
  claim: () => () => void;
  controls: DockControlsState;
  /** Out of the layout: the window's own bar has its buttons, so the contents draw none. */
  floating: boolean;
} | null>(null);

/** The enclosing window's ─ □ ×, drawn inline by a row that stands as that window's title bar. */
export function DockControls({ className = '' }: { className?: string }) {
  const dock = useContext(DockContext);
  const claim = dock?.claim;
  useEffect(() => claim?.(), [claim]);
  if (!dock || dock.floating) return null;
  const { controls } = dock;
  return (
    <WinControls
      className={className}
      title={dock.title}
      minimized={controls.minimized}
      maximized={controls.maximized}
      onMinimize={controls.minimize}
      onMaximize={controls.maximize}
      onClose={controls.reset}
    />
  );
}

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
  const [rect, setRect] = useState<WindowRect>(() => clampWindowRect(initial.rect, minWidth, minHeight));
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

  // A smaller browser window must not leave a floating one out of reach.
  useEffect(() => {
    const onResize = () => setRect((was) => clampWindowRect(was, minWidth, minHeight));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [minWidth, minHeight]);

  /** Where the docked panel stands; one drawn with no box of its own stands where its contents do. */
  const dockedBox = () => {
    const own = docked.current?.getBoundingClientRect();
    return own?.width ? own : docked.current?.lastElementChild?.getBoundingClientRect();
  };

  const toggleUndock = () => {
    const nextUndocked = !undocked;
    const here = nextUndocked ? dockedBox() : undefined;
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

  /** Out of the layout as a floating window: shrunk to its bar, filling the view, or as last sized. */
  const popOut = (mode: 'minimized' | 'maximized') => {
    const here = dockedBox();
    const from = here?.width ? { x: here.left, y: here.top, w: here.width, h: here.height } : rect;
    const clamped = clampWindowRect(from, minWidth, minHeight);
    win.bringToFront();
    setUndocked(true);
    setMinimized(mode === 'minimized');
    setMaximized(mode === 'maximized');
    setRect(clamped);
    writeSaved(id, true, clamped);
    window.dispatchEvent(new CustomEvent('watchtower-dock-changed'));
  };
  /** ─ : undock and shrink, or restore a shrunk window. */
  const minimize = () => {
    if (!undocked) return popOut('minimized');
    setMaximized(false);
    setMinimized((was) => !was);
  };
  /** □ : pop out to fill the view, or restore. */
  const maximize = () => {
    if (!undocked) return popOut('maximized');
    setMinimized(false);
    setMaximized((was) => !was);
  };
  /** × : back to the default docked place and size. */
  const reset = () => {
    setUndocked(false);
    setMinimized(false);
    setMaximized(false);
    setRect(defaultRect);
    writeSaved(id, false, defaultRect);
    window.dispatchEvent(new CustomEvent('watchtower-dock-changed'));
  };
  const controls: DockControlsState = { minimized, maximized, minimize, maximize, reset };

  const floatStyle: CSSProperties = maximized
    ? { zIndex: win.zIndex }
    : minimized
      ? { left: rect.x, top: rect.y, width: rect.w, height: 'auto', zIndex: win.zIndex }
      : { left: rect.x, top: rect.y, width: rect.w, height: rect.h, zIndex: win.zIndex };

  // One tree, docked or floating, so that moving a window never rebuilds what is in it:
  // the log keeps its place, and the battle board drawn from the command panel stays up.
  return (
    <div
      ref={docked}
      className={[
        'dockable',
        undocked ? 'panel dockable--floating' : 'dockable--docked',
        undocked && maximized ? 'win--maximized' : '',
        undocked && minimized ? 'win--minimized' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={undocked ? floatStyle : dockedStyle}
      role={undocked ? 'region' : undefined}
      aria-label={undocked ? title : undefined}
      onPointerDown={undocked ? () => win.bringToFront() : undefined}
    >
      {undocked ? (
        <div
          key="bar"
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
            <WinControls
              title={title}
              minimized={minimized}
              maximized={maximized}
              onMinimize={minimize}
              onMaximize={maximize}
              onClose={reset}
            />
          </div>
        </div>
      ) : (
        claims === 0 && (
          <WinControls
            key="controls"
            className="dockable__controls"
            title={title}
            minimized={false}
            maximized={false}
            onMinimize={minimize}
            onMaximize={maximize}
            onClose={reset}
          />
        )
      )}

      <DockContext.Provider key="body" value={{ title, undock: toggleUndock, claim, controls, floating: undocked }}>
        {children}
      </DockContext.Provider>

      {undocked && !maximized && !minimized && (
        <ResizeHandles
          key="edges"
          onStart={win.startResize}
          onMove={win.onPointerMove}
          onUp={win.onPointerUp}
          onCancel={win.onPointerCancel}
        />
      )}
    </div>
  );
}
