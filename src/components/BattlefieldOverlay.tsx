import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  PLAYER_UNIT,
  canReachTarget,
  canUseRoyalSkill,
  classifyWeaponRange,
  distanceBetween,
  getLegalMoveSquares,
  isUnitPlayerControlled,
  sameCoord,
  unitAt,
  type GridCoord,
  type WeaponRangeType,
} from '../engine/battlefield';
import type { LiveMob } from '../engine/combat';
import { equippedItem } from '../models/character';
import type { GameState, MobId, World } from '../models/types';
import { Portrait } from './Portrait';

export interface BattlefieldOverlayProps {
  world: World;
  state: GameState;
  mobs: LiveMob[];
  selectedUnitId?: string;
  /** The skill in hand: its legal targets are lit, the rest greyed. */
  aimingSkill?: string;
  onSelectUnit?: (unitId: string) => void;
  onMoveUnit?: (unitId: string, dest: GridCoord) => void;
  onSelectTarget?: (mobId: MobId) => void;
  /** What a word chosen in a foe's menu is sent as, exactly as if it were typed. */
  onCommand?: (command: string) => void;
}

interface DragState {
  unitId: string;
  pointerId: number;
  startX: number;
  startY: number;
  hoverCoord: GridCoord | null;
  active: boolean;
  downAt: number;
}

/** A finger may wander this far and still be a tap. */
const DRAG_SLACK_PX = 6;
/** A touch held this long is a drag, not a scroll. */
const TOUCH_HOLD_MS = 150;
/** How long a blow's number stays in the air. */
const FLOAT_MS = 950;

interface Float {
  id: string;
  amount: number;
  key: number;
}

/**
 * The 10x12 tactical grid, shown while a fight runs. Units sit on a token layer
 * above the squares, so a step slides instead of jumping; a tap on a foe opens
 * the words you can use on it, and a drag still carries a unit to a lit square.
 */
export function BattlefieldOverlay({
  world,
  state,
  mobs,
  selectedUnitId = PLAYER_UNIT,
  aimingSkill,
  onSelectUnit,
  onMoveUnit,
  onSelectTarget,
  onCommand,
}: BattlefieldOverlayProps) {
  const bf = state.battlefield;
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const [menu, setMenu] = useState<{ mobId: MobId; col: number; row: number } | null>(null);
  const [hits, setHits] = useState<Record<string, number>>({});
  const [floats, setFloats] = useState<Float[]>([]);
  const seenHp = useRef<Record<string, number>>({});
  const seq = useRef(0);
  /** A drag ends with a click on the same token, which must not also open its menu. */
  const swallowClick = useRef(false);

  const holdDrag = (next: DragState | null) => {
    dragRef.current = next;
    setDrag(next);
  };

  const livingIds: string[] = [];
  if (state.character.hp.current > 0) livingIds.push(PLAYER_UNIT);
  for (const mob of mobs) {
    if (mob.state.alive && !mob.state.dormant) livingIds.push(mob.id);
  }

  const activeUnitId = drag?.unitId ?? (bf?.units[selectedUnitId] ? selectedUnitId : PLAYER_UNIT);
  const activePos = bf?.units[activeUnitId];
  const canControlActive = Boolean(bf && isUnitPlayerControlled(bf, activeUnitId));

  // Read afresh every render: a new weapon, a step or a beat all change what is legal.
  const weaponRange: WeaponRangeType = classifyWeaponRange(
    equippedItem(world, state.character, 'weapon'),
  );
  const legalMoves = bf && canControlActive ? getLegalMoveSquares(bf, activeUnitId, livingIds) : [];
  const reachable: string[] = [];
  if (bf && activePos) {
    for (const mob of mobs) {
      if (!mob.state.alive || mob.state.dormant) continue;
      if (canReachTarget(bf, activeUnitId, mob.id, weaponRange)) reachable.push(mob.id);
    }
  }

  // Every blow that lands leaves a number in the air and a shake on the one that took it.
  useEffect(() => {
    const now: Record<string, number> = { [PLAYER_UNIT]: state.character.hp.current };
    for (const mob of mobs) now[mob.id] = mob.state.hp;
    const fresh: Float[] = [];
    for (const [id, hp] of Object.entries(now)) {
      const before = seenHp.current[id];
      if (before !== undefined && hp < before) fresh.push({ id, amount: before - hp, key: ++seq.current });
    }
    seenHp.current = now;
    if (fresh.length === 0) return;
    setFloats((held) => [...held, ...fresh]);
    setHits((held) => {
      const next = { ...held };
      for (const each of fresh) next[each.id] = each.key;
      return next;
    });
    const timer = setTimeout(() => {
      setFloats((held) => held.filter((each) => !fresh.some((gone) => gone.key === each.key)));
      setHits((held) => {
        const next = { ...held };
        for (const each of fresh) if (next[each.id] === each.key) delete next[each.id];
        return next;
      });
    }, FLOAT_MS);
    return () => clearTimeout(timer);
  }, [state, mobs]);

  useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(null);
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(null);
    };
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', escape);
    };
  }, [menu]);

  /** Why a foe cannot be struck from here, or nothing when it can. */
  const rangeNote = (unitId: string): string | undefined => {
    if (!bf) return undefined;
    const distance = distanceBetween(bf, activeUnitId, unitId);
    if (distance === undefined) return undefined;
    if (aimingSkill) {
      return canUseRoyalSkill(bf, PLAYER_UNIT, aimingSkill, unitId)
        ? undefined
        : `${aimingSkill} cannot reach it`;
    }
    if (canReachTarget(bf, activeUnitId, unitId, weaponRange)) return undefined;
    if (weaponRange === 'missile' && distance === 1) return 'Too close (missile 2+)';
    if (weaponRange === 'reach') return 'Out of range (reach 1-2)';
    if (weaponRange === 'melee') return 'Needs adjacent (melee 1)';
    return 'Out of range';
  };

  const coordAt = (clientX: number, clientY: number): GridCoord | null => {
    const grid = gridRef.current;
    if (!grid || !bf) return null;
    const rect = grid.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const col = Math.floor(((clientX - rect.left) / rect.width) * bf.cols);
    const row = Math.floor(((clientY - rect.top) / rect.height) * bf.rows);
    if (col < 0 || col >= bf.cols || row < 0 || row >= bf.rows) return null;
    return { col, row };
  };

  const beginDrag = (unitId: string, event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    holdDrag({
      unitId,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      hoverCoord: null,
      active: false,
      downAt: Date.now(),
    });
  };

  const moveDrag = (event: React.PointerEvent<HTMLElement>) => {
    const current = dragRef.current;
    if (!current || current.pointerId !== event.pointerId) return;
    const moved = Math.hypot(event.clientX - current.startX, event.clientY - current.startY);
    const held = Date.now() - current.downAt >= TOUCH_HOLD_MS;
    holdDrag({
      ...current,
      active: current.active || moved > DRAG_SLACK_PX || (event.pointerType === 'touch' && held),
      hoverCoord: coordAt(event.clientX, event.clientY),
    });
  };

  const endDrag = (event: React.PointerEvent<HTMLElement>) => {
    const current = dragRef.current;
    if (!current || current.pointerId !== event.pointerId) return;
    holdDrag(null);
    if (current.active) {
      swallowClick.current = true;
      const dest = coordAt(event.clientX, event.clientY);
      if (dest && !sameCoord(dest, activePos ?? dest)) onMoveUnit?.(current.unitId, dest);
      return;
    }
    if (bf && isUnitPlayerControlled(bf, current.unitId)) {
      onSelectUnit?.(current.unitId);
      return;
    }
    const unit = bf?.units[current.unitId];
    if (!bf || !unit) return;
    // A skill in hand takes the foes it can reach at once; a plain tap asks what to do.
    if (aimingSkill) {
      if (canUseRoyalSkill(bf, PLAYER_UNIT, aimingSkill, current.unitId)) onSelectTarget?.(current.unitId);
      return;
    }
    setMenu({ mobId: current.unitId, col: unit.col, row: unit.row });
  };

  const cancelDrag = () => holdDrag(null);

  const tapCell = (coord: GridCoord) => {
    if (!canControlActive) return;
    if (!legalMoves.some((cell) => sameCoord(cell, coord))) return;
    onMoveUnit?.(activeUnitId, coord);
  };

  const say = (text: string) => {
    setMenu(null);
    onCommand?.(text);
  };

  if (!bf) return null;

  const cells = [];
  for (let row = 0; row < bf.rows; row += 1) {
    for (let col = 0; col < bf.cols; col += 1) {
      const coord = { col, row };
      const legalMove = legalMoves.some((cell) => sameCoord(cell, coord));
      const dropHere = Boolean(drag?.active && drag.hoverCoord && sameCoord(drag.hoverCoord, coord));
      const unit = unitAt(bf, col, row);
      const marked = Boolean(unit && unit.id === state.combatTarget);
      cells.push(
        <button
          key={`${col}-${row}`}
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={[
            'battlefield__cell',
            legalMove ? 'is-legal-move' : '',
            dropHere ? 'is-drop' : '',
            marked ? 'is-marked' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          onClick={legalMove ? () => tapCell(coord) : undefined}
        >
          {legalMove ? <span className="battlefield__dot" aria-hidden="true" /> : null}
        </button>,
      );
    }
  }

  const tokens = Object.values(bf.units)
    .filter((unit) => unit.side === 'player' || Boolean(mobs.find((mob) => mob.id === unit.id)?.state.alive))
    .map((unit) => {
      const isPlayer = unit.side === 'player';
      const mob = isPlayer ? undefined : mobs.find((each) => each.id === unit.id);
      const name = isPlayer ? state.character.name : (mob?.def.name ?? unit.id);
      const share = mob ? Math.max(0, Math.min(1, mob.state.hp / Math.max(1, mob.def.hp))) : 1;
      const note = isPlayer ? undefined : rangeNote(unit.id);
      const isActive = unit.id === activeUnitId;
      const reachableHere = !isPlayer && reachable.includes(unit.id);
      const hit = hits[unit.id];
      const open = menu?.mobId === unit.id;
      return (
        <div
          key={unit.id}
          className={[
            'battlefield__token',
            isPlayer ? 'is-player' : 'is-foe',
            isActive ? 'is-selected' : '',
            reachableHere ? 'is-reachable' : '',
            note ? 'is-out-of-range' : '',
            hit ? 'is-hit' : '',
            open ? 'is-open' : '',
            unit.id === state.combatTarget ? 'is-marked' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{
            left: `${(unit.col / bf.cols) * 100}%`,
            top: `${(unit.row / bf.rows) * 100}%`,
            width: `${100 / bf.cols}%`,
            height: `${100 / bf.rows}%`,
          }}
          role="button"
          tabIndex={0}
          aria-label={note ? `${name}, ${note}` : name}
          title={note ? `${name} — ${note}` : name}
          onPointerDown={(event) => beginDrag(unit.id, event)}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={cancelDrag}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            if (isPlayer) onSelectUnit?.(unit.id);
            else setMenu({ mobId: unit.id, col: unit.col, row: unit.row });
          }}
          onClick={(event) => {
            event.stopPropagation();
            if (swallowClick.current) {
              swallowClick.current = false;
              return;
            }
            if (isPlayer) return;
            setMenu({ mobId: unit.id, col: unit.col, row: unit.row });
          }}
          onContextMenu={(event) => {
            event.preventDefault();
            if (isPlayer) return;
            setMenu({ mobId: unit.id, col: unit.col, row: unit.row });
          }}
        >
          <Portrait
            of={isPlayer ? 'people' : 'mobs'}
            id={isPlayer ? state.character.portrait || state.character.name : unit.id}
            name={name}
          />
          {!isPlayer && <span className="battlefield__pip" style={{ '--share': share } as CSSProperties} />}
          {floats
            .filter((each) => each.id === unit.id)
            .map((each) => (
              <span key={each.key} className="battlefield__float">
                −{each.amount}
              </span>
            ))}
        </div>
      );
    });

  const chosen = menu ? mobs.find((mob) => mob.id === menu.mobId) : undefined;
  const chosenNote = chosen ? rangeNote(chosen.id) : undefined;
  const canStrike = Boolean(chosen && !chosenNote);
  const move = activePos?.move ?? 0;

  return (
    <div className="battlefield" role="group" aria-label="Tactical battlefield">
      <div className="battlefield__head">
        <span className="battlefield__move" aria-label={`${move} Move left this beat`}>
          <span className="battlefield__move-label">Move</span>
          {Array.from({ length: Math.max(move, 0) }, (_, pip) => (
            <i key={pip} className="battlefield__move-pip" />
          ))}
          {move === 0 && <span className="battlefield__move-none">spent</span>}
        </span>
        <span className="battlefield__reach">
          {aimingSkill ? `Aiming ${aimingSkill}` : `Reach ${weaponRange}`}
        </span>
      </div>
      <div className="battlefield__frame">
        <div
          className="battlefield__grid"
          ref={gridRef}
          style={{
            gridTemplateColumns: `repeat(${bf.cols}, 1fr)`,
            gridTemplateRows: `repeat(${bf.rows}, 1fr)`,
          }}
        >
          {cells}
        </div>
        <div className="battlefield__tokens">{tokens}</div>
      </div>
      {menu && chosen && (
        <div
          className="battlefield__menu"
          role="menu"
          aria-label={`What to do about the ${chosen.def.shortName}`}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => event.stopPropagation()}
        >
          <p className="battlefield__menu-name">
            {chosen.def.name}
            <span>
              {chosen.state.hp} / {chosen.def.hp}
            </span>
          </p>
          <button
            type="button"
            role="menuitem"
            className="battlefield__menu-item"
            disabled={!canStrike}
            onClick={() => say(`attack ${chosen.def.shortName}`)}
          >
            <b>Attack</b>
            <span>{chosenNote ?? 'in reach'}</span>
          </button>
          <button
            type="button"
            role="menuitem"
            className="battlefield__menu-item is-lead"
            onClick={() => say(`charge ${chosen.def.shortName}`)}
          >
            <b>Move &amp; attack</b>
            <span>{weaponRange === 'missile' ? 'to a firing square, then shoot' : 'walk in and swing'}</span>
          </button>
          <button
            type="button"
            role="menuitem"
            className="battlefield__menu-item"
            onClick={() => say(`aim ${chosen.def.shortName}`)}
          >
            <b>Aim</b>
            <span>keep it as the target</span>
          </button>
          <button
            type="button"
            role="menuitem"
            className="battlefield__menu-item"
            onClick={() => say(`consider ${chosen.def.shortName}`)}
          >
            <b>Consider</b>
            <span>size it up</span>
          </button>
        </div>
      )}
    </div>
  );
}
