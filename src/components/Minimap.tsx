import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { AREA_MAPS, type IllustratedAreaMap } from '../data/areaMaps';
import { exitGate } from '../engine/rules';
import { findVisitedPath } from '../engine/pathfind';
import { readObjectState, visibleExits } from '../models/world';
import type { GameLocation, GameState, LocationId, World } from '../models/types';

interface MinimapProps {
  world: World;
  state: GameState;
  onTravel?: (locationId: string) => void;
  /** Active auto-walk destination (for path highlight). */
  pathTarget?: LocationId | null;
}

const CELL_X = 112;
const CELL_Y = 92;
const ROOM_W = 78;
const ROOM_H = 56;
const CORRIDOR_WALL = 28;
const CORRIDOR_FLOOR = 18;
const VIEW_W = 4.6 * CELL_X;
const VIEW_H = 4.2 * CELL_Y;

/** Break a room name into short lines so neighbours do not collide. */
function wrapName(name: string): string[] {
  const lines: string[] = [];
  for (const word of name.replace('Watchtower ', '').split(' ')) {
    const last = lines.at(-1);
    if (last !== undefined && last.length + word.length < 15) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines.slice(0, 2);
}

/** Compact label for a pinned room on an illustrated map. */
function shortRoomName(name: string): string {
  return name
    .replace(/^The /, '')
    .replace(/^A /, '')
    .replace(/^Watchtower /, '')
    .replace(/^Main Street, /, '');
}

type RoomBadge = 'exit' | 'shop' | 'altar' | 'loot' | 'locked';

function badgesFor(world: World, state: GameState, location: GameLocation): RoomBadge[] {
  const out: RoomBadge[] = [];
  const objs = location.objects.map((id) => world.objects[id]).filter(Boolean);
  if (objs.some((obj) => obj?.shop)) out.push('shop');
  if (objs.some((obj) => obj?.actions.includes('offer'))) out.push('altar');
  const hasGround = (state.ground[location.id]?.length ?? 0) > 0;
  const hasUnlootedChest = objs.some(
    (obj) => obj && obj.actions.includes('open') && obj.numberCard && readObjectState(state, world, obj.id, 'looted') !== true,
  );
  if (hasGround || hasUnlootedChest) out.push('loot');
  const hasLocked = location.exits.some((exit) => !exit.portal && !exitGate(world, state, exit).ok);
  if (hasLocked) out.push('locked');
  const hasAreaExit = location.exits.some(
    (exit) =>
      exit.portal ||
      exit.label === 'up' ||
      exit.label === 'down' ||
      (world.locations[exit.to]?.area && world.locations[exit.to]?.area !== location.area),
  );
  if (hasAreaExit) out.push('exit');
  return out.slice(0, 3);
}

const BADGE_CHAR: Record<RoomBadge, { label: string }> = {
  shop: { label: 'Shop' },
  altar: { label: 'Altar' },
  loot: { label: 'Loot' },
  locked: { label: 'Locked' },
  exit: { label: 'Exit / Stairs' },
};

const GLYPH_PATHS: Record<RoomBadge, string> = {
  exit: 'M2 13.5V10h3.5V6.5H9V3h5v10.5z',
  loot: 'M2 7.2h12V13H2zM2 6.2C2 3.8 3.6 3 5 3h6c1.4 0 3 .8 3 3.2zM7 6.6h2v3.2H7z',
  shop: 'M8 1.8v1.7M8 12.5v1.7M11.3 5.2C10.8 4 9.6 3.5 8 3.5c-1.900 0-3.300.800-3.300 2.200 0 3.200 6.800 1.500 6.800 4.700 0 1.400-1.500 2.200-3.500 2.200s-3.200-.700-3.700-2',
  altar: 'M3 6h10v1.8H3zM4.5 7.8h7V12h-7zM3 12h10v1.8H3zM8 1.500c1.200 1.300 1.300 2.300 0 3.200-1.300-.900-1.200-1.900 0-3.200z',
  locked: 'M3.5 7.2h9V14h-9zM5.3 7.2V5a2.700 2.700 0 0 1 5.400 0v2.200',
};

/** What is in a room, drawn small: the same marks on the map and in its legend. */
function MapGlyph({ kind }: { kind: RoomBadge }) {
  return (
    <svg className="map-glyph" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d={GLYPH_PATHS[kind]} />
    </svg>
  );
}

/** Deterministic small offset so fog cloud lobes look organic without jittering on re-render. */
function hashSeed(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i += 1) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Inline SVG icon rendered inside a carved-stone fallback chamber tile. */
function ChamberIcon({ kind, x, y }: { kind: RoomBadge; x: number; y: number }) {
  switch (kind) {
    case 'loot':
      return (
        <g transform={`translate(${x}, ${y})`} className="minimap__icon minimap__icon--loot">
          <rect x={-9} y={-7} width={18} height={14} rx={2} className="minimap__icon-bg" />
          <path d="M-7 -1h14v6H-7zM-7 -5h14v3H-7zM-1.5 -1h3v3h-3z" className="minimap__icon-fg" />
        </g>
      );
    case 'exit':
      return (
        <g transform={`translate(${x}, ${y})`} className="minimap__icon minimap__icon--exit">
          <rect x={-9} y={-7} width={18} height={14} rx={2} className="minimap__icon-bg" />
          <path d="M-6 5h4V2h3v-3h3v-3h2v9H-6z" className="minimap__icon-fg" />
        </g>
      );
    case 'shop':
      return (
        <g transform={`translate(${x}, ${y})`} className="minimap__icon minimap__icon--shop">
          <circle r={8} className="minimap__icon-bg" />
          <text y={3.5} textAnchor="middle" className="minimap__icon-text">
            $
          </text>
        </g>
      );
    case 'altar':
      return (
        <g transform={`translate(${x}, ${y})`} className="minimap__icon minimap__icon--altar">
          <circle r={8} className="minimap__icon-bg" />
          <path d="M0 -5.5L1.6 -1.6L5.5 0L1.6 1.6L0 5.5L-1.6 1.6L-5.5 0L-1.6 -1.6Z" className="minimap__icon-fg" />
        </g>
      );
    case 'locked':
      return (
        <g transform={`translate(${x}, ${y})`} className="minimap__icon minimap__icon--locked">
          <rect x={-7} y={-7} width={14} height={14} rx={2} className="minimap__icon-bg" />
          <path d="M-4 -1h8v6h-8zM-2.5 -1v-2.2a2.5 2.5 0 0 1 5 0V-1" className="minimap__icon-stroke" />
        </g>
      );
  }
}

/** How wide, in pixels, a drawn map must be before its place names stop landing on each other. */
const NAMES_FIT = 900;

/** A phone opens the map close up, around you. The whole town at once would be too small to read. */
const startZoom = () => (window.innerWidth < 600 ? 2.75 : 1);

/**
 * Illustrated WorldMap-style Room Map with organic Fog of War revealing hand-drawn
 * graphite/ink artwork as rooms are explored, clickable pins, and click-to-pathfind.
 */
function IllustratedAreaView({
  world,
  state,
  areaTitle,
  illustrated,
  areaVisited,
  areaTotal,
  onTravel,
  pathTarget,
}: {
  world: World;
  state: GameState;
  areaTitle: string;
  illustrated: IllustratedAreaMap;
  areaVisited: number;
  areaTotal: number;
  onTravel?: (locationId: string) => void;
  pathTarget?: LocationId | null;
}) {
  const [zoom, setZoom] = useState(startZoom);
  // Too small to hold every name: then only yours and the one you point at are written.
  const [crowded, setCrowded] = useState(false);
  const [hovered, setHovered] = useState<LocationId | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const middle = useRef<{ x: number; y: number } | null>(null);
  const pan = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const [panning, setPanning] = useState(false);

  const visitedSet = useMemo(() => new Set(state.visited), [state.visited]);

  // All rooms pinned on this illustrated map (including cross-area junction landmarks like Market Square).
  const areaRooms = useMemo(() => {
    const frontier = new Set<LocationId>();
    for (const from of state.visited) {
      if (!illustrated.pins[from]) continue;
      for (const exit of visibleExits(world, state, from)) {
        if (!exit.portal && !visitedSet.has(exit.to)) frontier.add(exit.to);
      }
    }
    return Object.values(world.locations)
      .filter((loc) => Boolean(illustrated.pins[loc.id]))
      .map((loc) => ({
        location: loc,
        pin: illustrated.pins[loc.id]!,
        visited: visitedSet.has(loc.id),
        frontier: frontier.has(loc.id),
        badges: visitedSet.has(loc.id) ? badgesFor(world, state, loc) : [],
      }));
  }, [world, state, illustrated, visitedSet]);

  const byId = useMemo(() => new Map(areaRooms.map((r) => [r.location.id, r])), [areaRooms]);

  // Deduplicated edges touching at least one visited room within this area.
  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { key: string; from: (typeof areaRooms)[number]; to: (typeof areaRooms)[number]; locked: boolean; fog: boolean }[] = [];
    for (const room of areaRooms) {
      if (!room.visited) continue;
      for (const exit of visibleExits(world, state, room.location.id)) {
        if (exit.portal) continue;
        const to = byId.get(exit.to);
        if (!to) continue;
        const key = [room.location.id, to.location.id].sort().join('--');
        if (seen.has(key)) continue;
        seen.add(key);
        list.push({
          key,
          from: room,
          to,
          locked: !exitGate(world, state, exit).ok,
          fog: !room.visited || !to.visited,
        });
      }
    }
    return list;
  }, [areaRooms, byId, world, state]);

  const activeDest = pathTarget ?? hovered;
  const previewPath = useMemo(() => {
    if (!activeDest || !visitedSet.has(activeDest) || activeDest === state.locationId) return null;
    return findVisitedPath(world, state, activeDest);
  }, [world, state, activeDest, visitedSet]);

  const pathRooms = useMemo(() => {
    const ids = new Set<LocationId>();
    if (!previewPath) return ids;
    ids.add(state.locationId);
    for (const step of previewPath) ids.add(step.to);
    return ids;
  }, [previewPath, state.locationId]);

  // Center viewport on the player's current pin when opening or zooming.
  const centre = () => {
    const box = viewport.current;
    if (!box) return;
    setCrowded(box.clientWidth * zoom < NAMES_FIT);
    const herePin = illustrated.pins[state.locationId] ?? { x: 50, y: 50 };
    const at = middle.current ?? { x: herePin.x / 100, y: herePin.y / 100 };
    box.scrollLeft = at.x * box.scrollWidth - box.clientWidth / 2;
    box.scrollTop = at.y * box.scrollHeight - box.clientHeight / 2;
  };
  useLayoutEffect(centre, [zoom, state.locationId, illustrated]);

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

  // Middle mouse wheel zooms the area map smoothly around the current view center.
  useEffect(() => {
    const box = viewport.current;
    if (!box) return;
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
  }, []);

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

  const areaPct = areaTotal > 0 ? Math.round((areaVisited / areaTotal) * 100) : 0;
  const visitedRooms = areaRooms.filter((r) => r.visited);
  const allExplored = areaVisited >= areaTotal && areaTotal > 0;
  // Slightly larger reveal radius for small areas (3–4 rooms) so landmarks shine cleanly through fog.
  const revealR = areaRooms.length <= 4 ? 26 : areaRooms.length <= 8 ? 20 : 16;

  return (
    <div className="room-map room-map--illustrated">
      <div className="room-map__bar">
        <span className="room-map__area">
          <span className="room-map__compass" aria-hidden="true">
            ✦
          </span>
          <strong>{areaTitle}</strong>
        </span>
        <span className="room-map__stat">
          Explored: <strong>{areaPct}%</strong>{' '}
          <span className="faint">
            ({areaVisited}/{areaTotal})
          </span>
        </span>
        <div className="room-map__controls" role="group" aria-label="Area map zoom">
          <button type="button" aria-label="Zoom out" disabled={zoom <= 0.75} onClick={() => zoomTo(zoom - 0.25)}>
            −
          </button>
          <span className="faint room-map__zoom-pct">{Math.round(zoom * 100)}%</span>
          <button type="button" aria-label="Zoom in" disabled={zoom >= 3} onClick={() => zoomTo(zoom + 0.25)}>
            +
          </button>
          {zoom !== startZoom() && (
            <button
              type="button"
              onClick={() => {
                middle.current = null;
                setZoom(startZoom());
              }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div
        ref={viewport}
        className={`area-map__viewport${panning ? ' is-panning' : ''}`}
        onPointerDown={startPan}
        onPointerMove={movePan}
        onPointerUp={endPan}
        onPointerCancel={endPan}
      >
        <div className={`area-map__canvas${crowded ? ' is-crowded' : ''}`} style={{ width: `${Math.round(zoom * 100)}%` }}>
          <img src={illustrated.image} alt={illustrated.alt} className="area-map__image" draggable={false} onLoad={centre} />

          {/* Billowing organic Fog of War veil: clears organically around every discovered room */}
          {!allExplored && (
            <svg className="area-map__fog" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <filter id="area-fog-edge" x="-25%" y="-25%" width="150%" height="150%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="3" seed="11" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" result="warped" />
                  <feGaussianBlur in="warped" stdDeviation="3.2" />
                </filter>
                <mask id="area-fog-mask">
                  <rect x="-10" y="-10" width="120" height="120" className="area-map__mask-keep" />
                  <g filter="url(#area-fog-edge)">
                    {visitedRooms.map((r) => (
                      <circle key={r.location.id} cx={r.pin.x} cy={r.pin.y} r={revealR} className="area-map__mask-clear" />
                    ))}
                    {edges
                      .filter((e) => !e.fog)
                      .map((e) => (
                        <line
                          key={`clr-${e.key}`}
                          x1={e.from.pin.x}
                          y1={e.from.pin.y}
                          x2={e.to.pin.x}
                          y2={e.to.pin.y}
                          strokeWidth={revealR * 0.72}
                          strokeLinecap="round"
                          className="area-map__mask-clear-line"
                        />
                      ))}
                  </g>
                </mask>
              </defs>
              <rect x="0" y="0" width="100" height="100" mask="url(#area-fog-mask)" className="area-map__fog-veil" />
            </svg>
          )}

          {/* Route lines connecting discovered rooms & pathfind preview */}
          <svg className="area-map__routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {edges.map((edge) => {
              const onPath = pathRooms.has(edge.from.location.id) && pathRooms.has(edge.to.location.id);
              return (
                <line
                  key={edge.key}
                  x1={edge.from.pin.x}
                  y1={edge.from.pin.y}
                  x2={edge.to.pin.x}
                  y2={edge.to.pin.y}
                  className={[
                    'area-map__route-line',
                    edge.fog ? 'is-fog' : '',
                    edge.locked ? 'is-locked' : '',
                    onPath ? 'is-path' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                />
              );
            })}
          </svg>

          {/* Clickable WorldMap-style room pins & uncharted frontier markers */}
          {areaRooms.map(({ location, pin, visited, frontier, badges }) => {
            const current = state.locationId === location.id;
            const onPath = pathRooms.has(location.id) && !current;

            if (!visited) {
              if (!frontier) return null;
              return (
                <div
                  key={location.id}
                  className="area-map__node is-unvisited"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  title="Unexplored chamber"
                >
                  <span className="area-map__pin" aria-hidden="true" />
                  <span className="area-map__uncharted">Uncharted</span>
                </div>
              );
            }

            const canWalk = !current && Boolean(onTravel);
            return (
              <button
                key={location.id}
                type="button"
                className={[
                  'area-map__node',
                  'is-visited',
                  current ? 'is-current' : '',
                  onPath ? 'is-path' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                aria-label={`${location.name}${current ? ' (you are here)' : ', click to walk here'}`}
                title={`${location.name}${current ? ' (you are here)' : ' — click to walk here'}`}
                onClick={canWalk ? () => onTravel?.(location.id) : undefined}
                onMouseEnter={canWalk ? () => setHovered(location.id) : undefined}
                onMouseLeave={() => setHovered((prev) => (prev === location.id ? null : prev))}
              >
                <span className="area-map__pin" aria-hidden="true" />
                <span className="area-map__tag">
                  <span className="area-map__name">
                    {shortRoomName(location.name)}
                    {current && <span className="area-map__here">Here</span>}
                    {state.corpse === location.id && <span className="map-corpse">☠ Your body</span>}
                  </span>
                  {badges.length > 0 && (
                    <span className="area-map__badges">
                      {badges.map((b) => (
                        <span key={b} className={`area-map__badge area-map__badge--${b}`} title={BADGE_CHAR[b].label}>
                          <MapGlyph kind={b} />
                        </span>
                      ))}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Map Legend */}
      <div className="etched-frame room-map__legend-box" aria-label="Map legend">
        <div className="room-map__legend">
          <span>
            <span className="area-map__legend-dot is-here" aria-hidden="true" /> You
          </span>
          <span>
            <strong className="area-map__badge--exit"><MapGlyph kind="exit" /></strong> Exit / Stairs
          </span>
          <span>
            <strong className="area-map__badge--loot"><MapGlyph kind="loot" /></strong> Loot
          </span>
          <span>
            <strong className="area-map__badge--shop"><MapGlyph kind="shop" /></strong> Shop
          </span>
          <span>
            <strong className="area-map__badge--altar"><MapGlyph kind="altar" /></strong> Altar
          </span>
          <span>
            <strong className="area-map__badge--locked"><MapGlyph kind="locked" /></strong> Locked
          </span>
          <span className="faint">
            <span className="room-map__fog-swatch" aria-hidden="true" /> Unexplored
          </span>
          {previewPath && (
            <span className="room-map__route">
              Route: {previewPath.length} {previewPath.length === 1 ? 'step' : 'steps'}
            </span>
          )}
        </div>
        <p className="room-map__hint faint">
          Click any discovered pin to walk there automatically ({state.visited.length}/
          {Object.keys(world.locations).length} total rooms discovered)
        </p>
      </div>
    </div>
  );
}

export function Minimap({ world, state, onTravel, pathTarget }: MinimapProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState<LocationId | null>(null);
  const dragging = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null);

  const visitedSet = useMemo(() => new Set(state.visited), [state.visited]);
  const currentLoc = world.locations[state.locationId];
  const currentArea = currentLoc?.area;
  const illustrated = currentArea ? AREA_MAPS[currentArea] : undefined;

  const { areaVisited, areaTotal } = useMemo(() => {
    const all = Object.values(world.locations).filter((loc) => (currentArea ? loc.area === currentArea : true));
    return {
      areaVisited: all.filter((loc) => visitedSet.has(loc.id)).length,
      areaTotal: all.length,
    };
  }, [world, currentArea, visitedSet]);

  // Procedural fallback geometry (used for the remaining late-game areas without an illustrated plate yet).
  const { points, edges, here, fogClusters } = useMemo(() => {
    const known = new Set<LocationId>(state.visited);
    const links = state.visited.flatMap((from) =>
      visibleExits(world, state, from)
        .filter((exit) => !exit.portal)
        .map((exit) => ({
          from,
          to: exit.to,
          locked: !exitGate(world, state, exit).ok,
        })),
    );
    const frontier = new Set<LocationId>();
    for (const link of links) {
      known.add(link.to);
      if (!visitedSet.has(link.to)) frontier.add(link.to);
    }
    if (currentArea) {
      for (const loc of Object.values(world.locations)) {
        if (loc.area === currentArea && !visitedSet.has(loc.id)) known.add(loc.id);
      }
    }

    const locations = Object.values(world.locations).filter((location) => known.has(location.id));
    const ranks = (axis: 'x' | 'y') =>
      [...new Set(locations.map((location) => location.map?.[axis] ?? 0))].sort((a, b) => a - b);
    const columns = ranks('x');
    const rows = ranks('y');
    const pts = locations.map((location) => ({
      location,
      x: columns.indexOf(location.map?.x ?? 0) * CELL_X,
      y: rows.indexOf(location.map?.y ?? 0) * CELL_Y,
      visited: visitedSet.has(location.id),
      frontier: frontier.has(location.id),
      badges: visitedSet.has(location.id) ? badgesFor(world, state, location) : [],
    }));
    const nowHere = pts.find((point) => point.location.id === state.locationId) ?? { x: 0, y: 0 };

    const drawn = new Set<string>();
    const edg: { from: (typeof pts)[number]; to: (typeof pts)[number]; locked: boolean; fog: boolean }[] = [];
    for (const link of links) {
      const key = [link.from, link.to].sort().join(' ');
      if (drawn.has(key)) continue;
      const from = pts.find((point) => point.location.id === link.from);
      const to = pts.find((point) => point.location.id === link.to);
      if (!from || !to) continue;
      drawn.add(key);
      edg.push({ from, to, locked: link.locked, fog: !from.visited || !to.visited });
    }

    const clouds = pts
      .filter((pt) => !pt.visited)
      .flatMap((pt) => {
        const s = hashSeed(pt.location.id);
        const ox = ((s % 19) - 9) * 1.4;
        const oy = (((s >> 4) % 19) - 9) * 1.4;
        return [
          { key: `${pt.location.id}-c1`, cx: pt.x + ox, cy: pt.y + oy, rx: 74, ry: 60 },
          { key: `${pt.location.id}-c2`, cx: pt.x - 24 + ox * 0.5, cy: pt.y + 16 - oy * 0.4, rx: 58, ry: 48 },
          { key: `${pt.location.id}-c3`, cx: pt.x + 26 - ox * 0.4, cy: pt.y - 14 + oy * 0.5, rx: 56, ry: 46 },
        ];
      });

    return { points: pts, edges: edg, here: nowHere, fogClusters: clouds };
  }, [world, state, visitedSet, currentArea]);

  const activeDest = pathTarget ?? hovered;
  const previewPath = useMemo(() => {
    if (!activeDest || !visitedSet.has(activeDest) || activeDest === state.locationId) return null;
    return findVisitedPath(world, state, activeDest);
  }, [world, state, activeDest, visitedSet]);

  const pathRooms = useMemo(() => {
    const ids = new Set<LocationId>();
    if (!previewPath) return ids;
    ids.add(state.locationId);
    for (const step of previewPath) ids.add(step.to);
    return ids;
  }, [previewPath, state.locationId]);

  if (illustrated && currentArea) {
    return (
      <IllustratedAreaView
        world={world}
        state={state}
        areaTitle={currentArea}
        illustrated={illustrated}
        areaVisited={areaVisited}
        areaTotal={areaTotal}
        onTravel={onTravel}
        pathTarget={pathTarget}
      />
    );
  }

  const viewW = VIEW_W / zoom;
  const viewH = VIEW_H / zoom;
  const viewX = here.x + pan.x - viewW / 2;
  const viewY = here.y + pan.y - viewH / 2;

  const onPointerDown = (event: PointerEvent<SVGSVGElement>) => {
    if (event.button !== 0) return;
    dragging.current = { x: event.clientX, y: event.clientY, px: pan.x, py: pan.y, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const d = dragging.current;
    if (!d) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (Math.hypot(dx, dy) > 4) d.moved = true;
    if (!d.moved) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const scaleX = rect.width > 0 ? viewW / rect.width : 1;
    const scaleY = rect.height > 0 ? viewH / rect.height : 1;
    setPan({ x: d.px - dx * scaleX, y: d.py - dy * scaleY });
  };
  const onPointerUp = () => {
    dragging.current = null;
  };

  const areaPct = areaTotal > 0 ? Math.round((areaVisited / areaTotal) * 100) : 0;

  return (
    <div className="room-map">
      <div className="room-map__bar">
        <span className="room-map__area">
          <span className="room-map__compass" aria-hidden="true">
            ✦
          </span>
          <strong>{currentArea ?? 'Dungeon'}</strong>
        </span>
        <span className="room-map__stat">
          Explored: <strong>{areaPct}%</strong>{' '}
          <span className="faint">
            ({areaVisited}/{areaTotal})
          </span>
        </span>
        <div className="room-map__controls" role="group" aria-label="Area map zoom">
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= 0.55}
            onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.2).toFixed(2)))}
          >
            −
          </button>
          <span className="faint room-map__zoom-pct">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= 3}
            onClick={() => setZoom((z) => Math.min(3, +(z + 0.2).toFixed(2)))}
          >
            +
          </button>
          <button
            type="button"
            aria-label="Center map"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="room-map__canvas-frame">
        <svg
          className="minimap minimap--stone"
          viewBox={`${viewX} ${viewY} ${viewW} ${viewH}`}
          role="img"
          aria-label="Room map with fog of war"
          onWheel={(event) => {
            event.preventDefault();
            const step = event.deltaY < 0 ? 0.2 : -0.2;
            setZoom((z) => Math.max(0.55, Math.min(3, +(z + step).toFixed(2))));
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <defs>
            <pattern id="slate-bg" width="32" height="32" patternUnits="userSpaceOnUse">
              <rect width="32" height="32" className="minimap__void" />
              <path d="M32 0H0v32" className="minimap__grid-line" />
            </pattern>
            <pattern id="chamber-tile" width="14" height="14" patternUnits="userSpaceOnUse">
              <rect width="14" height="14" className="minimap__chamber-bg" />
              <path d="M14 0H0v14" className="minimap__tile-line" />
              <path d="M1 1h12M1 1v12" className="minimap__tile-bevel" />
            </pattern>
            <filter id="fog-billow" x="-35%" y="-35%" width="170%" height="170%">
              <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="4" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="28" xChannelSelector="R" yChannelSelector="G" result="warped" />
              <feGaussianBlur in="warped" stdDeviation="11" />
            </filter>
            <radialGradient id="fog-cloud-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" className="minimap__fog-stop-core" />
              <stop offset="58%" className="minimap__fog-stop-mid" />
              <stop offset="100%" className="minimap__fog-stop-edge" />
            </radialGradient>
            <radialGradient id="torch-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" className="minimap__torch-core" />
              <stop offset="100%" className="minimap__torch-edge" />
            </radialGradient>
          </defs>

          <rect x={viewX - 600} y={viewY - 600} width={viewW + 1200} height={viewH + 1200} fill="url(#slate-bg)" />

          <g className="minimap__walls">
            {edges.map(({ from, to, fog }) => (
              <line
                key={`wall-${from.location.id}-${to.location.id}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                strokeWidth={CORRIDOR_WALL}
                strokeLinecap="square"
                className={`minimap__corridor-wall${fog ? ' is-fog' : ''}`}
              />
            ))}
            {points
              .filter((pt) => pt.visited)
              .map(({ location, x, y }) => {
                const current = state.locationId === location.id;
                const onPath = pathRooms.has(location.id) && !current;
                return (
                  <rect
                    key={`shell-${location.id}`}
                    x={x - ROOM_W / 2 - 4}
                    y={y - ROOM_H / 2 - 4}
                    width={ROOM_W + 8}
                    height={ROOM_H + 8}
                    rx={4}
                    className={`minimap__room-shell${current ? ' is-current' : ''}${onPath ? ' is-path' : ''}`}
                  />
                );
              })}
          </g>

          <g className="minimap__floors">
            {edges.map(({ from, to, locked, fog }) => {
              const onPath = pathRooms.has(from.location.id) && pathRooms.has(to.location.id);
              const mx = (from.x + to.x) / 2;
              const my = (from.y + to.y) / 2;
              return (
                <g key={`floor-${from.location.id}-${to.location.id}`}>
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    strokeWidth={CORRIDOR_FLOOR}
                    strokeLinecap="butt"
                    className={`minimap__corridor-floor${fog ? ' is-fog' : ''}`}
                  />
                  {onPath && <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} className="minimap__path-line" />}
                  {locked && (
                    <g transform={`translate(${mx}, ${my})`} className="minimap__gate">
                      <rect x={-7} y={-7} width={14} height={14} rx={2} />
                      <path d="M-3 -7v14M0 -7v14M3 -7v14" />
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {points
            .filter((pt) => pt.visited)
            .map(({ location, x, y, badges }) => {
              const current = state.locationId === location.id;
              const canWalk = !current && Boolean(onTravel);
              const onPath = pathRooms.has(location.id) && !current;
              const primaryBadge = badges.find((b) => b === 'loot' || b === 'exit' || b === 'shop' || b === 'altar');
              const cornerX = ROOM_W / 2 - 5;
              const cornerY = ROOM_H / 2 - 5;

              return (
                <g
                  key={location.id}
                  className={`minimap__node is-visited${current ? ' is-current' : ''}${onPath ? ' is-path' : ''}`}
                  onClick={
                    canWalk
                      ? () => {
                          if (!dragging.current?.moved) onTravel?.(location.id);
                        }
                      : undefined
                  }
                  onMouseEnter={canWalk ? () => setHovered(location.id) : undefined}
                  onMouseLeave={() => setHovered((prev) => (prev === location.id ? null : prev))}
                  role={canWalk ? 'button' : undefined}
                  tabIndex={canWalk ? 0 : undefined}
                  onKeyDown={
                    canWalk
                      ? (event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            onTravel?.(location.id);
                          }
                        }
                      : undefined
                  }
                  aria-label={`${location.name}${current ? ' (you are here)' : ', click to walk here'}`}
                >
                  <rect
                    x={x - ROOM_W / 2}
                    y={y - ROOM_H / 2}
                    width={ROOM_W}
                    height={ROOM_H}
                    rx={2}
                    fill="url(#chamber-tile)"
                    className="minimap__room-floor"
                  />
                  <rect x={x - cornerX - 2} y={y - cornerY - 2} width={5} height={5} className="minimap__pillar" />
                  <rect x={x + cornerX - 3} y={y - cornerY - 2} width={5} height={5} className="minimap__pillar" />
                  <rect x={x - cornerX - 2} y={y + cornerY - 3} width={5} height={5} className="minimap__pillar" />
                  <rect x={x + cornerX - 3} y={y + cornerY - 3} width={5} height={5} className="minimap__pillar" />
                  {(current || primaryBadge) && (
                    <circle cx={x} cy={y} r={24} fill="url(#torch-glow)" className="minimap__sconce-glow" />
                  )}
                  {current && (
                    <g transform={`translate(${x}, ${y})`} className="minimap__player-arrow">
                      <circle r={14} className="minimap__pulse" />
                      <polygon points="0,-10 9,9 0,4.5 -9,9" className="minimap__chevron" />
                    </g>
                  )}
                  {!current && primaryBadge && <ChamberIcon kind={primaryBadge} x={x} y={y} />}
                  {current &&
                    badges.map((badge, idx) => (
                      <ChamberIcon key={badge} kind={badge} x={x - ROOM_W / 2 + 12 + idx * 19} y={y - ROOM_H / 2 + 11} />
                    ))}
                  {!current &&
                    badges
                      .filter((b) => b !== primaryBadge)
                      .map((badge, idx) => (
                        <ChamberIcon key={badge} kind={badge} x={x - ROOM_W / 2 + 12 + idx * 19} y={y - ROOM_H / 2 + 11} />
                      ))}
                </g>
              );
            })}

          {fogClusters.length > 0 && (
            <g className="minimap__fog-layer" filter="url(#fog-billow)" aria-hidden="true">
              {fogClusters.map((cloud) => (
                <ellipse
                  key={cloud.key}
                  cx={cloud.cx}
                  cy={cloud.cy}
                  rx={cloud.rx}
                  ry={cloud.ry}
                  fill="url(#fog-cloud-grad)"
                />
              ))}
            </g>
          )}

          {points
            .filter((pt) => pt.visited)
            .map(({ location, x, y }) => {
              const current = state.locationId === location.id;
              return (
                <text
                  key={`lbl-${location.id}`}
                  y={y + ROOM_H / 2 + 10}
                  textAnchor="middle"
                  className={`minimap__label${current ? ' is-current' : ''}`}
                >
                  {wrapName(location.name).map((line) => (
                    <tspan key={line} x={x} dy="1.05em">
                      {line}
                    </tspan>
                  ))}
                </text>
              );
            })}
        </svg>
      </div>

      <div className="etched-frame room-map__legend-box" aria-label="Map legend">
        <div className="room-map__legend-title">Map Legend</div>
        <div className="room-map__legend">
          <span>
            <svg width="14" height="14" viewBox="-10 -10 20 20" aria-hidden="true">
              <polygon points="0,-8 7,7 0,3.5 -7,7" className="minimap__chevron" />
            </svg>
            Player Position
          </span>
          <span>
            <svg width="16" height="14" viewBox="-10 -8 20 16" aria-hidden="true">
              <ChamberIcon kind="exit" x={0} y={0} />
            </svg>
            Entrance / Exit
          </span>
          <span>
            <svg width="16" height="14" viewBox="-10 -8 20 16" aria-hidden="true">
              <ChamberIcon kind="loot" x={0} y={0} />
            </svg>
            Loot / Chest
          </span>
          <span>
            <svg width="16" height="14" viewBox="-9 -9 18 18" aria-hidden="true">
              <ChamberIcon kind="shop" x={0} y={0} />
            </svg>
            Shop
          </span>
          <span>
            <svg width="16" height="14" viewBox="-9 -9 18 18" aria-hidden="true">
              <ChamberIcon kind="altar" x={0} y={0} />
            </svg>
            Altar
          </span>
          <span>
            <svg width="14" height="14" viewBox="-8 -8 16 16" aria-hidden="true">
              <ChamberIcon kind="locked" x={0} y={0} />
            </svg>
            Locked
          </span>
          <span className="faint">
            <span className="room-map__fog-swatch" aria-hidden="true" />
            Fog of War
          </span>
          {previewPath && (
            <span className="room-map__route">
              Route: {previewPath.length} {previewPath.length === 1 ? 'step' : 'steps'}
            </span>
          )}
        </div>
        <p className="room-map__hint faint">
          Drag to pan · +/− to zoom · Click any discovered chamber to walk there ({state.visited.length}/
          {Object.keys(world.locations).length} rooms discovered)
        </p>
      </div>
    </div>
  );
}
