import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { DESTINATIONS, isDestinationVisited, type Destination } from '../data/destinations';
import type { GameState, World } from '../models/types';
import { ResizeHandles, clampWindowRect, useFloatingDrag, type WindowRect } from './useFloatingWindow';

interface WorldMapProps {
  world: World;
  state: GameState;
  fighting: boolean;
  onCommand: (command: string) => void;
  onClose: () => void;
}

function levelSpan([low, high]: [number, number]): string {
  return low === high ? `Level ${low}` : `Levels ${low} to ${high}`;
}

function shortLevel([low, high]: [number, number]): string {
  return low === high ? `Lv ${low}` : `Lv ${low}–${high}`;
}

/** An area's title as a name on a map. In a sentence it is "the old mines", and here The Old Mines. */
function mapName(title: string): string {
  return title.replace(/[^\s-]+/g, (word, at: number) =>
    at > 0 && /^(?:of|and|the)$/.test(word) ? word : word[0]!.toUpperCase() + word.slice(1),
  );
}

/** The fast-travel map: illustrated world map with area nodes overlaid and a list fallback. */
export function WorldMap({ world, state, fighting, onCommand, onClose }: WorldMapProps) {
  const [selected, setSelected] = useState<Destination | null>(null);
  const [view, setView] = useState<'map' | 'list'>('map');
  const [zoom, setZoom] = useState(1);
  const currentArea = world.locations[state.locationId]?.area;
  const corpseArea = state.corpse ? world.locations[state.corpse]?.area : undefined;
  const viewport = useRef<HTMLDivElement>(null);
  const confirm = useRef<HTMLDivElement>(null);
  /** What the middle of the view is on, as shares of the map: at first, where you are. */
  const middle = useRef<{ x: number; y: number } | null>(null);
  const pan = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const [panning, setPanning] = useState(false);

  // Floating movable & resizable popup window geometry (persisted in localStorage).
  const [rect, setRect] = useState<{ x: number; y: number; w: number; h: number }>(() => {
    try {
      const raw = localStorage.getItem('watchtower-worldmap-rect');
      if (raw) {
        const parsed = JSON.parse(raw) as { x: number; y: number; w: number; h: number };
        if (parsed.w >= 480 && parsed.h >= 360) return parsed;
      }
    } catch {
      // Ignore storage errors.
    }
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1366;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 860;
    const w = Math.round(Math.min(1280, Math.max(520, vw * 0.88)));
    const h = Math.round(Math.min(820, Math.max(420, vh * 0.84)));
    return { x: Math.round((vw - w) / 2), y: Math.max(54, Math.round((vh - h) / 2)), w, h };
  });
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);

  const commitRect = (next: WindowRect) => {
    const clamped = clampWindowRect(next, 480, 360);
    setRect(clamped);
    try {
      localStorage.setItem('watchtower-worldmap-rect', JSON.stringify(clamped));
    } catch {
      // Ignore storage errors.
    }
  };

  const win = useFloatingDrag({
    active: true,
    locked: maximized,
    rect,
    minW: 480,
    minH: 360,
    onChange: setRect,
    onCommit: commitRect,
  });

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // A map larger than its window opens on where you are, and keeps its place when zoomed.
  useLayoutEffect(() => {
    const box = viewport.current;
    if (!box) return;
    const here = DESTINATIONS.find((dest) => dest.title === currentArea)?.map ?? { x: 50, y: 50 };
    const at = middle.current ?? { x: here.x / 100, y: here.y / 100 };
    box.scrollLeft = at.x * box.scrollWidth - box.clientWidth / 2;
    box.scrollTop = at.y * box.scrollHeight - box.clientHeight / 2;
    // Only when the map is opened or zoomed: not while someone is looking round it.
  }, [view, zoom]);

  useEffect(() => {
    if (selected) confirm.current?.scrollIntoView({ block: 'nearest' });
  }, [selected]);

  const zoomTo = (next: number) => {
    const clamped = Math.max(0.75, Math.min(3, +next.toFixed(2)));
    const box = viewport.current;
    if (box && box.scrollWidth > 0 && box.scrollHeight > 0) {
      middle.current = {
        x: (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth,
        y: (box.scrollTop + box.clientHeight / 2) / box.scrollHeight,
      };
    }
    setZoom(clamped);
  };

  // Middle mouse wheel zooms the World Map smoothly.
  useEffect(() => {
    const box = viewport.current;
    if (!box || view !== 'map') return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const step = event.deltaY < 0 ? 0.2 : -0.2;
      setZoom((prev) => {
        const next = Math.max(0.75, Math.min(3, +(prev + step).toFixed(2)));
        if (next !== prev && box.scrollWidth > 0 && box.scrollHeight > 0) {
          middle.current = {
            x: (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth,
            y: (box.scrollTop + box.clientHeight / 2) / box.scrollHeight,
          };
        }
        return next;
      });
    };
    box.addEventListener('wheel', onWheel, { passive: false });
    return () => box.removeEventListener('wheel', onWheel);
  }, [view]);

  const startPan = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    const box = viewport.current;
    if (!box) return;
    pan.current = { x: event.clientX, y: event.clientY, left: box.scrollLeft, top: box.scrollTop };
    setPanning(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const movePan = (event: PointerEvent<HTMLDivElement>) => {
    if (!pan.current || !viewport.current) return;
    viewport.current.scrollLeft = pan.current.left - (event.clientX - pan.current.x);
    viewport.current.scrollTop = pan.current.top - (event.clientY - pan.current.y);
  };

  const endPan = () => {
    pan.current = null;
    setPanning(false);
  };

  const visitedMap = useMemo(
    () => new Map(DESTINATIONS.map((d) => [d.id, isDestinationVisited(world, state, d)])),
    [world, state],
  );

  const edges = useMemo(() => {
    const byId = new Map(DESTINATIONS.map((d) => [d.id, d]));
    const seen = new Set<string>();
    const list: { key: string; from: Destination; to: Destination; revealed: boolean }[] = [];
    for (const from of DESTINATIONS) {
      for (const targetId of from.connections) {
        const key = [from.id, targetId].sort().join('--');
        if (seen.has(key)) continue;
        seen.add(key);
        const to = byId.get(targetId);
        if (!to) continue;
        const revealed = Boolean(visitedMap.get(from.id) || visitedMap.get(to.id));
        list.push({ key, from, to, revealed });
      }
    }
    return list;
  }, [visitedMap]);

  const confirmTravel = () => {
    if (!selected || fighting || state.locationId === selected.arrival) return;
    onCommand(`travel ${selected.id}`);
    setSelected(null);
    onClose();
  };

  const atSelectedArrival = selected ? state.locationId === selected.arrival : false;

  return (
    <section
      role="dialog"
      aria-labelledby="world-map-title"
      className={[
        'panel',
        'world-map',
        'world-map--popup',
        maximized ? 'win--maximized' : '',
        minimized ? 'win--minimized' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={
        maximized
          ? { zIndex: win.zIndex }
          : minimized
            ? { left: rect.x, top: rect.y, width: rect.w, height: 'auto', zIndex: win.zIndex }
            : { left: rect.x, top: rect.y, width: rect.w, height: rect.h, zIndex: win.zIndex }
      }
      onPointerDown={() => win.bringToFront()}
    >
      <header
        className={`world-map__header${!maximized ? ' world-map__header--draggable' : ''}`}
        title="Drag to move World Map (double-click to maximize)"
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
        <div>
          <h2 id="world-map-title">World Map</h2>
          {!minimized && (
            <p className="muted">
              Choose any visited place to travel to its entrance (5 beats, stops if a fight begins).
            </p>
          )}
        </div>
        <div className="world-map__header-actions">
          {!minimized && (
            <>
              <button
                type="button"
                aria-pressed={view === 'map'}
                className={view === 'map' ? 'is-active' : ''}
                onClick={() => setView('map')}
              >
                Map
              </button>
              <button
                type="button"
                aria-pressed={view === 'list'}
                className={view === 'list' ? 'is-active' : ''}
                onClick={() => setView('list')}
              >
                List
              </button>
            </>
          )}
          <div className="win-controls" role="group" aria-label="Window controls">
            <button
              type="button"
              className="win-btn"
              aria-label={minimized ? 'Restore World Map' : 'Minimize World Map'}
              title={minimized ? 'Restore' : 'Minimize'}
              onClick={() => {
                setMaximized(false);
                setMinimized((prev) => !prev);
              }}
            >
              ─
            </button>
            <button
              type="button"
              className="win-btn"
              aria-label={maximized ? 'Restore World Map size' : 'Maximize World Map'}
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
              onClick={() => {
                try {
                  localStorage.removeItem('watchtower-worldmap-rect');
                } catch {
                  // Ignore storage errors.
                }
                onClose();
              }}
              aria-label="Close World Map"
              title="Close"
            >
              ×
            </button>
          </div>
        </div>
      </header>

      {fighting && (
        <p className="world-map__fight-note" role="status">
          Not in the middle of a fight. Flee first.
        </p>
      )}

      {selected && (
        <div ref={confirm} className="world-map__confirm" role="region" aria-label="Confirm travel">
          <div className="world-map__confirm-info">
            <p>
              <strong>{mapName(selected.title)}</strong> <span className="muted">({levelSpan(selected.levels)})</span>
            </p>
            <p className="faint">{selected.hazard}</p>
          </div>
          <div className="world-map__confirm-actions">
            <button
              type="button"
              onClick={confirmTravel}
              disabled={fighting || atSelectedArrival}
              title={
                fighting
                  ? 'Flee first.'
                  : atSelectedArrival
                    ? 'You are already at the entrance.'
                    : undefined
              }
            >
              {atSelectedArrival ? 'At entrance' : 'Travel'}
            </button>
            <button type="button" onClick={() => setSelected(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {view === 'map' ? (
        <div className="world-map__board">
          <div className="world-map__toolbar" role="group" aria-label="Map zoom">
            <button
              type="button"
              onClick={() => zoomTo(zoom - 0.25)}
              disabled={zoom <= 0.75}
              aria-label="Zoom out"
            >
              −
            </button>
            <span className="muted">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => zoomTo(zoom + 0.25)}
              disabled={zoom >= 3}
              aria-label="Zoom in"
            >
              +
            </button>
            {zoom !== 1 && (
              <button
                type="button"
                onClick={() => {
                  middle.current = null;
                  setZoom(1);
                }}
              >
                Reset
              </button>
            )}
          </div>

          <div
            ref={viewport}
            className={`world-map__viewport${panning ? ' is-panning' : ''}`}
            onPointerDown={startPan}
            onPointerMove={movePan}
            onPointerUp={endPan}
            onPointerCancel={endPan}
          >
            <div className="world-map__canvas" style={{ width: `calc(max(min(100%, 96dvh), var(--map-least)) * ${zoom})` }}>
              <img
                src="/images/world-map.jpg"
                alt="Illustrated map of Midgaard and surrounding realms"
                className="world-map__image"
                draggable={false}
              />

              <svg className="world-map__routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {edges.map((edge) =>
                  edge.revealed ? (
                    <line
                      key={edge.key}
                      x1={edge.from.map.x}
                      y1={edge.from.map.y}
                      x2={edge.to.map.x}
                      y2={edge.to.map.y}
                      className="world-map__route-line"
                    />
                  ) : null,
                )}
              </svg>

              {DESTINATIONS.map((dest) => {
                const visited = visitedMap.get(dest.id) ?? false;
                const here = currentArea === dest.title;
                const isSelected = selected?.id === dest.id;

                if (!visited) {
                  return (
                    <div
                      key={dest.id}
                      className="world-map__node is-unvisited"
                      style={{ left: `${dest.map.x}%`, top: `${dest.map.y}%` }}
                      title={`Uncharted (${levelSpan(dest.levels)})`}
                    >
                      <span className="world-map__pin" aria-hidden="true" />
                      <span className="world-map__node-label">Uncharted · {shortLevel(dest.levels)}</span>
                    </div>
                  );
                }

                return (
                  <button
                    key={dest.id}
                    type="button"
                    className={`world-map__node is-visited ${here ? 'is-current' : ''} ${isSelected ? 'is-selected' : ''}`}
                    style={{ left: `${dest.map.x}%`, top: `${dest.map.y}%` }}
                    aria-pressed={isSelected}
                    aria-label={`${mapName(dest.title)}, ${levelSpan(dest.levels)}${here ? ', current area' : ''}`}
                    onClick={() => setSelected(dest)}
                  >
                    <span className="world-map__pin" aria-hidden="true" />
                    <span className="world-map__node-tag">
                      <span className="world-map__node-name">
                        {mapName(dest.title)}
                        {here && <span className="world-map__here">Here</span>}
                    {corpseArea === dest.title && <span className="map-corpse">☠ Your body</span>}
                      </span>
                      <span className="world-map__node-lvl">{shortLevel(dest.levels)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <ul className="world-map__list">
          {DESTINATIONS.map((dest) => {
            const visited = visitedMap.get(dest.id) ?? false;
            const here = currentArea === dest.title;
            const atArrival = state.locationId === dest.arrival;

            if (!visited) {
              return (
                <li key={dest.id} className="world-map__place is-unvisited">
                  <div className="world-map__place-head">
                    <span className="faint">Uncharted</span>
                    <span className="faint">{levelSpan(dest.levels)}</span>
                  </div>
                </li>
              );
            }

            return (
              <li key={dest.id} className={`world-map__place ${here ? 'is-current' : ''}`}>
                <div className="world-map__place-head">
                  <strong>
                    {mapName(dest.title)}
                    {here && <span className="world-map__here">Here</span>}
                    {corpseArea === dest.title && <span className="map-corpse">☠ Your body</span>}
                  </strong>
                  <span className="muted">{levelSpan(dest.levels)}</span>
                </div>
                <p className="faint">{dest.hazard}</p>
                <div className="world-map__place-actions">
                  <button
                    type="button"
                    disabled={fighting || atArrival}
                    title={
                      fighting
                        ? 'Flee first.'
                        : atArrival
                          ? 'You are already at the entrance.'
                          : undefined
                    }
                    onClick={() => setSelected(dest)}
                  >
                    {atArrival ? 'At entrance' : 'Travel'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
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
