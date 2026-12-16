import { AREA_MAPS, type IllustratedAreaMap } from '../data/areaMaps';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DockControls } from './DockablePanel';
import { exitGate } from '../engine/rules';
import { visibleExits } from '../models/world';
import type { GameLocation, GameState, LocationId, World } from '../models/types';

interface RadarNode {
  loc: GameLocation;
  gx: number;
  gy: number;
  visited: boolean;
  depth: number;
  shop: boolean;
  altar: boolean;
  corpse: boolean;
  vertical: boolean;
}

interface RadarEdge {
  key: string;
  from: RadarNode;
  to: RadarNode;
  locked: boolean;
  fog: boolean;
}

const OPACITY_KEY = 'watchtower-radar-opacity';
const COLLAPSED_KEY = 'watchtower-radar-collapsed';
const HEIGHT_KEY = 'watchtower-radar-height';
const SCALE_KEY = 'watchtower-radar-scale';

function loadNumber(key: string, min: number, max: number, fallback: number): number {
  try {
    const n = Number(localStorage.getItem(key));
    if (Number.isFinite(n) && n >= min && n <= max) return n;
  } catch {
    // Ignore storage errors.
  }
  return fallback;
}

function loadOpacity(): number {
  return loadNumber(OPACITY_KEY, 12, 88, 48);
}

function loadRadarHeight(): number | null {
  try {
    const raw = localStorage.getItem(HEIGHT_KEY);
    if (!raw) return null;
    const n = Number(raw);
    if (Number.isFinite(n) && n >= 110 && n <= 520) return n;
  } catch {
    // Ignore storage errors.
  }
  return null;
}

function loadCollapsed(): boolean {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
}

function shortLabel(name: string): string {
  const clean = name
    .replace(/^The /, '')
    .replace(/^A /, '')
    .replace(/^Watchtower /, '')
    .replace(/^Main Street, /, '');
  return clean;
}

const LABEL_WIDTH = 15;

/** A room's name on two lines at most, cut only where even two will not hold it. */
function labelLines(name: string): string[] {
  const lines: string[] = [];
  for (const word of shortLabel(name).split(' ')) {
    const last = lines.at(-1);
    if (last !== undefined && last.length + word.length < LABEL_WIDTH) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  const shown = lines.slice(0, 2);
  if (lines.length > 2) shown[1] += '…';
  return shown.map((line) => (line.length > LABEL_WIDTH + 1 ? `${line.slice(0, LABEL_WIDTH)}…` : line));
}

/** Builds a skeletal room graph within `maxDepth` hops (or whole area if `maxDepth` is Infinity). */
function buildSkeletalGraph(world: World, state: GameState, maxDepth: number) {
  const here = world.locations[state.locationId];
  if (!here) return { nodes: [] as RadarNode[], edges: [] as RadarEdge[], area: '' };
  const area = here.area;
  const visitedSet = new Set(state.visited);

  const depthById = new Map<LocationId, number>([[here.id, 0]]);
  const queue: LocationId[] = [here.id];

  while (queue.length > 0) {
    const id = queue.shift()!;
    const d = depthById.get(id)!;
    if (d >= maxDepth) continue;
    // Only expand through visited rooms (so fog of war stays respected).
    if (!visitedSet.has(id) && id !== here.id) continue;
    for (const exit of visibleExits(world, state, id)) {
      if (exit.portal) continue;
      const next = world.locations[exit.to];
      if (!next || next.area !== area) continue;
      if (!depthById.has(next.id)) {
        depthById.set(next.id, d + 1);
        queue.push(next.id);
      }
    }
  }

  // If overlay mode (Infinity), also include any other visited rooms in this area even if disconnected.
  if (!Number.isFinite(maxDepth)) {
    for (const loc of Object.values(world.locations)) {
      if (loc.area === area && visitedSet.has(loc.id) && !depthById.has(loc.id)) {
        depthById.set(loc.id, 99);
      }
    }
  }

  const included = [...depthById.keys()]
    .map((id) => world.locations[id]!)
    .filter(Boolean);

  // Rank-compress X and Y coordinates cleanly so rooms never overlap or leave giant gaps.
  const xs = [...new Set(included.map((l) => l.map?.x ?? 0))].sort((a, b) => a - b);
  const ys = [...new Set(included.map((l) => l.map?.y ?? 0))].sort((a, b) => a - b);
  const cx = xs.indexOf(here.map?.x ?? 0);
  const cy = ys.indexOf(here.map?.y ?? 0);

  const STEP_X = 112;
  const STEP_Y = 66;

  const nodes: RadarNode[] = included.map((loc) => {
    const objs = loc.objects.map((id) => world.objects[id]).filter(Boolean);
    const vertical = loc.exits.some((e) => e.label === 'up' || e.label === 'down');
    return {
      loc,
      gx: (xs.indexOf(loc.map?.x ?? 0) - cx) * STEP_X,
      gy: (ys.indexOf(loc.map?.y ?? 0) - cy) * STEP_Y,
      visited: visitedSet.has(loc.id),
      depth: depthById.get(loc.id) ?? 0,
      shop: objs.some((o) => Boolean(o?.shop)),
      altar: objs.some((o) => Boolean(o?.actions.includes('offer'))),
      corpse: state.corpse === loc.id,
      vertical,
    };
  });

  const byId = new Map(nodes.map((n) => [n.loc.id, n]));
  const seenEdges = new Set<string>();
  const edges: RadarEdge[] = [];

  for (const node of nodes) {
    if (!node.visited) continue;
    for (const exit of visibleExits(world, state, node.loc.id)) {
      if (exit.portal) continue;
      const target = byId.get(exit.to);
      if (!target) continue;
      const key = [node.loc.id, target.loc.id].sort().join('--');
      if (seenEdges.has(key)) continue;
      seenEdges.add(key);
      edges.push({
        key,
        from: node,
        to: target,
        locked: !exitGate(world, state, exit).ok,
        fog: !target.visited,
      });
    }
  }

  return { nodes, edges, area };
}

/** The zone's drawn map behind the rooms you know, always whole, so it shrinks and grows with its box. */
function ZoneRadar({
  map,
  nodes,
  edges,
  currentId,
  interactive,
  onClickRoom,
}: {
  map: IllustratedAreaMap;
  nodes: RadarNode[];
  edges: RadarEdge[];
  currentId: LocationId;
  interactive: boolean;
  onClickRoom?: (id: string) => void;
}) {
  /** Height of the picture for a width of 100, known once it has loaded. */
  const [tall, setTall] = useState(100);
  useEffect(() => {
    const picture = new Image();
    picture.onload = () => setTall((picture.naturalHeight / picture.naturalWidth) * 100);
    picture.src = map.image;
    return () => {
      picture.onload = null;
    };
  }, [map.image]);
  const at = (id: LocationId) => {
    const pin = map.pins[id];
    return pin ? { x: pin.x, y: (pin.y * tall) / 100 } : undefined;
  };
  const reveal = nodes.length <= 8 ? 22 : 15;
  return (
    <svg className="radar__svg radar__svg--zone" viewBox={`0 0 100 ${tall}`} preserveAspectRatio="xMidYMid meet" aria-hidden={!interactive}>
      <defs>
        <radialGradient id="radar-reveal">
          <stop offset="55%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="radar-known">
          {nodes.map((node) => {
            const pin = node.visited ? at(node.loc.id) : undefined;
            return pin && <circle key={node.loc.id} cx={pin.x} cy={pin.y} r={reveal} fill="url(#radar-reveal)" />;
          })}
        </mask>
      </defs>
      <image href={map.image} width={100} height={tall} className="radar__zone-veiled" />
      <image href={map.image} width={100} height={tall} mask="url(#radar-known)" />
      {edges.map((edge) => {
        const from = at(edge.from.loc.id);
        const to = at(edge.to.loc.id);
        return (
          from &&
          to && (
            <line
              key={edge.key}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className={`radar__zone-path${edge.fog ? ' radar__zone-path--fog' : ''}`}
            />
          )
        );
      })}
      {nodes.map((node) => {
        const pin = at(node.loc.id);
        if (!pin) return null;
        const here = node.loc.id === currentId;
        const canClick = interactive && !here && node.depth === 1 && Boolean(onClickRoom);
        const glyph = node.corpse ? '☠' : node.visited && node.shop ? '$' : node.visited && node.altar ? '✦' : '';
        return (
          <g
            key={node.loc.id}
            transform={`translate(${pin.x}, ${pin.y})`}
            className={[
              'radar__pin',
              here ? 'radar__pin--here' : '',
              !node.visited ? 'radar__pin--fog' : '',
              node.corpse ? 'radar__pin--corpse' : '',
              canClick ? 'radar__node--clickable' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={canClick ? () => onClickRoom?.(node.loc.id) : undefined}
          >
            <title>
              {node.visited ? node.loc.name : 'Uncharted'}
              {node.corpse ? ' (your body lies here)' : ''}
            </title>
            {canClick && <circle r={4} fill="transparent" />}
            <circle r={here ? 2.4 : glyph ? 2.1 : 1.3} className="radar__pin-dot" />
            {here && <circle r={3.6} className="radar__pin-ring" />}
            {glyph && !here && (
              <text textAnchor="middle" dominantBaseline="central" className="radar__pin-glyph">
                {glyph}
              </text>
            )}
            {/* Only a place you have stood in is named. */}
            {node.visited && (
              <text y={here ? 5.4 : 4.3} textAnchor="middle" className="radar__pin-name">
                {shortLabel(node.loc.name)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function SkeletalSvg({
  nodes,
  edges,
  currentId,
  interactive,
  onClickRoom,
  close = false,
}: {
  nodes: RadarNode[];
  edges: RadarEdge[];
  currentId: LocationId;
  interactive: boolean;
  onClickRoom?: (id: string) => void;
  /** Keep one scale around the player, however many rooms are near, so the names can always be read. */
  close?: boolean;
}) {
  const ROOM_W = 88;
  const ROOM_H = 40;

  const xs = nodes.map((n) => n.gx);
  const ys = nodes.map((n) => n.gy);
  const minX = Math.min(-140, ...(xs.length ? xs.map((x) => x - ROOM_W) : [-140]));
  const maxX = Math.max(140, ...(xs.length ? xs.map((x) => x + ROOM_W) : [140]));
  const minY = Math.min(-95, ...(ys.length ? ys.map((y) => y - ROOM_H) : [-95]));
  const maxY = Math.max(95, ...(ys.length ? ys.map((y) => y + ROOM_H) : [95]));
  const vw = maxX - minX;
  const vh = maxY - minY;

  return (
    <svg
      className="radar__svg"
      viewBox={close ? '-160 -88 320 176' : `${minX} ${minY} ${vw} ${vh}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden={!interactive}
    >
      <g className="radar__sweep" aria-hidden="true">
        {[46, 92, 138, 184].map((r) => (
          <circle key={r} r={r} />
        ))}
        <path d="M-400 0H400M0 -400V400" />
      </g>
      <g className="radar__edges">
        {edges.map((e) => (
          <line
            key={e.key}
            x1={e.from.gx}
            y1={e.from.gy}
            x2={e.to.gx}
            y2={e.to.gy}
            className={`radar__edge${e.fog ? ' radar__edge--fog' : ''}${e.locked ? ' radar__edge--locked' : ''}`}
          />
        ))}
      </g>

      <g className="radar__nodes">
        {nodes.map((node) => {
          const isHere = node.loc.id === currentId;
          const canClick = interactive && !isHere && node.depth === 1 && Boolean(onClickRoom);
          const glyph = node.corpse
            ? '☠'
            : node.shop
              ? '$'
              : node.altar
                ? '✦'
                : node.vertical
                  ? '↕'
                  : '';
          return (
            <g
              key={node.loc.id}
              transform={`translate(${node.gx}, ${node.gy})`}
              className={[
                'radar__node',
                isHere ? 'radar__node--here' : '',
                node.corpse ? 'radar__node--corpse' : '',
                !node.visited ? 'radar__node--fog' : '',
                canClick ? 'radar__node--clickable' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={canClick ? () => onClickRoom?.(node.loc.id) : undefined}
            >
              {canClick && <title>Go to {node.loc.name}</title>}
              <rect
                x={-ROOM_W / 2}
                y={-ROOM_H / 2}
                width={ROOM_W}
                height={ROOM_H}
                rx={5}
                className="radar__room-box"
              />
              {isHere && (
                <>
                  <circle cx={0} cy={-11} r={5} className="radar__pulse-ring" />
                  <circle cx={0} cy={-11} r={2.4} className="radar__pulse-dot" />
                </>
              )}
              <text textAnchor="middle" className="radar__room-label">
                {(node.visited ? labelLines(node.loc.name) : ['?']).map((line, row, all) => (
                  <tspan key={row} x={0} y={(isHere ? 8 : 3) + (row - (all.length - 1) / 2) * 10}>
                    {line}
                  </tspan>
                ))}
              </text>
              {node.visited && glyph && (
                <text x={ROOM_W / 2 - 7} y={-ROOM_H / 2 + 10} textAnchor="middle" className="radar__room-glyph">
                  {glyph}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

interface DockedRadarProps {
  world: World;
  state: GameState;
  fighting: boolean;
  /** Stands in a window of its own, whose buttons take the place of the collapse button. */
  windowed?: boolean;
  onExpandOverlay: () => void;
  onTravel?: (locationId: string) => void;
}

/** Collapsible, in-place resizable 2-room radius skeletal radar docked above the right-hand Story & Battle Log. */
export function DockedRadar({ world, state, fighting, windowed = false, onExpandOverlay, onTravel }: DockedRadarProps) {
  const [folded, setCollapsed] = useState(loadCollapsed);
  const collapsed = folded && !windowed;
  const [height, setHeight] = useState<number | null>(loadRadarHeight);
  const dockRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startY: number; startH: number } | null>(null);

  useEffect(() => {
    const onReset = () => {
      setHeight(null);
      try {
        localStorage.removeItem(HEIGHT_KEY);
      } catch {
        // Ignore storage errors.
      }
    };
    window.addEventListener('watchtower-layout-reset', onReset);
    return () => window.removeEventListener('watchtower-layout-reset', onReset);
  }, []);

  const saveHeight = (next: number | null) => {
    setHeight(next);
    try {
      if (next === null) localStorage.removeItem(HEIGHT_KEY);
      else localStorage.setItem(HEIGHT_KEY, String(next));
    } catch {
      // Ignore storage errors.
    }
  };

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(COLLAPSED_KEY, next ? '1' : '0');
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  };

  const drawn = AREA_MAPS[world.locations[state.locationId]?.area ?? ''];
  /** The zone's own map, where one is drawn and this room is on it. */
  const zone = drawn?.pins[state.locationId] ? drawn : undefined;

  const { nodes, edges, area } = useMemo(
    () => buildSkeletalGraph(world, state, zone ? Infinity : 2),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [world, state.locationId, state.visited.length, state.corpse],
  );

  return (
    <div
      ref={dockRef}
      className={`radar-dock${collapsed ? ' is-collapsed' : ''}`}
      style={!collapsed && height !== null ? { height } : undefined}
      aria-label="Zone radar minimap"
    >
      <div className="radar-dock__bar">
        <span className="radar-dock__title" title="Double-click map for translucent full-screen overlay">
          Radar · {area || 'Area'}
        </span>
        <div className="radar-dock__actions">
          <button
            type="button"
            className="radar-dock__btn"
            title="Expand to full-screen translucent overlay (or double-click map)"
            aria-label="Expand translucent overlay map"
            onClick={onExpandOverlay}
          >
            ⤢
          </button>
          {windowed ? <DockControls /> : (
          <button
            type="button"
            className="radar-dock__btn"
            title={collapsed ? 'Expand radar' : 'Collapse radar'}
            aria-label={collapsed ? 'Expand radar' : 'Collapse radar'}
            onClick={toggleCollapsed}
          >
            {collapsed ? '+' : '─'}
          </button>
          )}
        </div>
      </div>

      {!collapsed && (
        <>
          <div
            className="radar-dock__canvas"
            title="Double-click for translucent full-screen overlay map"
            onDoubleClick={(e) => {
              e.preventDefault();
              onExpandOverlay();
            }}
          >
            {zone ? (
              <ZoneRadar
                map={zone}
                nodes={nodes}
                edges={edges}
                currentId={state.locationId}
                interactive={!fighting}
                onClickRoom={!fighting ? onTravel : undefined}
              />
            ) : (
              <SkeletalSvg
                nodes={nodes}
                edges={edges}
                currentId={state.locationId}
                interactive={!fighting}
                close
                onClickRoom={!fighting ? onTravel : undefined}
              />
            )}
          </div>
          <div
            className="radar-dock__resize"
            role="separator"
            aria-orientation="horizontal"
            aria-label="Resize radar height"
            title="Drag to resize radar height (double-click to reset)"
            onPointerDown={(e) => {
              if (e.button !== 0 || !dockRef.current) return;
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = { startY: e.clientY, startH: dockRef.current.offsetHeight };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current) return;
              const next = Math.max(110, Math.min(520, Math.round(dragRef.current.startH + (e.clientY - dragRef.current.startY))));
              setHeight(next);
            }}
            onPointerUp={(e) => {
              if (!dragRef.current) return;
              const next = Math.max(110, Math.min(520, Math.round(dragRef.current.startH + (e.clientY - dragRef.current.startY))));
              dragRef.current = null;
              saveHeight(next);
            }}
            onPointerCancel={() => {
              dragRef.current = null;
            }}
            onDoubleClick={() => saveHeight(null)}
          />
        </>
      )}
    </div>
  );
}

interface OverlayRadarProps {
  world: World;
  state: GameState;
  onDock: () => void;
}

/**
 * Diablo / PoE style full-screen translucent skeletal map overlay.
 * Visually above the game with pointer-events: none so all game controls remain 100% interactive;
 * only the top-right window controls and bottom transparency slider capture pointer events.
 */
export function OverlayRadar({ world, state, onDock }: OverlayRadarProps) {
  const [opacity, setOpacity] = useState(loadOpacity);
  const [scale, setScale] = useState(() => loadNumber(SCALE_KEY, 55, 100, 92));

  const { nodes, edges, area } = useMemo(
    () => buildSkeletalGraph(world, state, Number.POSITIVE_INFINITY),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [world, state.locationId, state.visited.length, state.corpse],
  );

  const updateOpacity = (val: number) => {
    setOpacity(val);
    try {
      localStorage.setItem(OPACITY_KEY, String(val));
    } catch {
      // Ignore storage errors.
    }
  };

  const updateScale = (val: number) => {
    setScale(val);
    try {
      localStorage.setItem(SCALE_KEY, String(val));
    } catch {
      // Ignore storage errors.
    }
  };

  return (
    <div className="radar-overlay" role="region" aria-label="Translucent overlay map">
      <div
        className="radar-overlay__map"
        style={{
          opacity: opacity / 100,
          width: `min(${scale}vw, 1280px)`,
          height: `min(${Math.round(scale * 0.88)}vh, 820px)`,
        }}
      >
        <SkeletalSvg nodes={nodes} edges={edges} currentId={state.locationId} interactive={false} />
      </div>

      <div className="radar-overlay__chrome radar-overlay__top">
        <span className="radar-overlay__title">Overlay Map · {area || 'Area'}</span>
        <div className="win-controls" role="group" aria-label="Overlay map window controls">
          <button
            type="button"
            className="win-btn"
            title="Minimize (dock back to radar)"
            aria-label="Minimize overlay map"
            onClick={onDock}
          >
            ─
          </button>
          <button
            type="button"
            className="win-btn win-btn--close"
            title="Close overlay map"
            aria-label="Close overlay map"
            onClick={onDock}
          >
            ×
          </button>
        </div>
      </div>

      <div className="radar-overlay__chrome radar-overlay__bottom">
        <label className="radar-overlay__slider">
          <span>Opacity</span>
          <input
            type="range"
            min={12}
            max={88}
            value={opacity}
            aria-label="Overlay map transparency"
            onChange={(e) => updateOpacity(Number(e.target.value))}
          />
          <span className="radar-overlay__pct">{opacity}%</span>
        </label>
        <label className="radar-overlay__slider">
          <span>Size</span>
          <input
            type="range"
            min={55}
            max={100}
            value={scale}
            aria-label="Overlay map size"
            onChange={(e) => updateScale(Number(e.target.value))}
          />
          <span className="radar-overlay__pct">{scale}%</span>
        </label>
      </div>
    </div>
  );
}
