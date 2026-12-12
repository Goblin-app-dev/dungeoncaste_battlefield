import { useRef, useState } from 'react';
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

/**
 * The 10x12 tactical grid, shown while a fight runs. Pointer events carry the
 * drag, so a finger works as well as a mouse: drag a unit onto a lit square to
 * move it, or tap a foe to aim at it.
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
}: BattlefieldOverlayProps) {
  const bf = state.battlefield;
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const dragRef = useRef<DragState | null>(null);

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
      const dest = coordAt(event.clientX, event.clientY);
      if (dest && !sameCoord(dest, activePos ?? dest)) onMoveUnit?.(current.unitId, dest);
      return;
    }
    if (bf && isUnitPlayerControlled(bf, current.unitId)) {
      onSelectUnit?.(current.unitId);
      return;
    }
    // A skill in hand only takes the foes it can actually reach.
    if (bf && aimingSkill && !canUseRoyalSkill(bf, PLAYER_UNIT, aimingSkill, current.unitId)) return;
    onSelectTarget?.(current.unitId);
  };

  const cancelDrag = () => holdDrag(null);

  const tapCell = (coord: GridCoord) => {
    if (!canControlActive) return;
    if (!legalMoves.some((cell) => sameCoord(cell, coord))) return;
    onMoveUnit?.(activeUnitId, coord);
  };

  if (!bf) return null;

  const cells = [];
  for (let row = 0; row < bf.rows; row += 1) {
    for (let col = 0; col < bf.cols; col += 1) {
      const coord = { col, row };
      const unit = unitAt(bf, col, row);
      const isPlayer = unit?.side === 'player';
      const isSelected = Boolean(unit && unit.id === activeUnitId);
      const legalMove = legalMoves.some((cell) => sameCoord(cell, coord));
      const legalTarget =
        unit && aimingSkill ? canUseRoyalSkill(bf, PLAYER_UNIT, aimingSkill, unit.id) : undefined;
      const note = unit && !isPlayer ? rangeNote(unit.id) : undefined;
      const reachableHere = Boolean(unit && reachable.includes(unit.id));
      const dropHere = Boolean(drag?.active && drag.hoverCoord && sameCoord(drag.hoverCoord, coord));
      const name = unit
        ? isPlayer
          ? state.character.name
          : (world.mobs[unit.id]?.name ?? unit.id)
        : `Square ${col + 1}, ${row + 1}`;

      cells.push(
        <button
          key={`${col}-${row}`}
          type="button"
          className={[
            'battlefield__cell',
            unit ? 'battlefield__cell--held' : '',
            isPlayer ? 'battlefield__cell--player' : '',
            unit && !isPlayer ? 'battlefield__cell--monster' : '',
            isSelected ? 'is-selected' : '',
            legalMove ? 'is-legal-move' : '',
            reachableHere ? 'is-reachable' : '',
            note ? 'is-out-of-range' : '',
            legalTarget === true ? 'is-target-legal' : '',
            legalTarget === false ? 'is-target-illegal' : '',
            dropHere ? 'is-drop' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          title={note ? `${name} — ${note}` : name}
          aria-label={note ? `${name}, ${note}` : name}
          onPointerDown={unit ? (event) => beginDrag(unit.id, event) : undefined}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={cancelDrag}
          onClick={unit ? undefined : () => tapCell(coord)}
        >
          {unit ? (
            <Portrait
              of={isPlayer ? 'people' : 'mobs'}
              id={isPlayer ? state.character.portrait || state.character.name : unit.id}
              name={name}
            />
          ) : legalMove ? (
            <span className="battlefield__dot" aria-hidden="true" />
          ) : null}
        </button>,
      );
    }
  }

  return (
    <div className="battlefield" role="group" aria-label="Tactical battlefield">
      <div className="battlefield__head">
        <span className="battlefield__move">
          Move {activePos?.move ?? 0}
          {activePos && activePos.id !== PLAYER_UNIT ? ` · ${activePos.id}` : ''}
        </span>
        <span className="battlefield__reach">
          {aimingSkill ? `Aiming ${aimingSkill}` : `Reach ${weaponRange}`}
        </span>
      </div>
      <div
        className="battlefield__grid"
        ref={gridRef}
        style={{ gridTemplateColumns: `repeat(${bf.cols}, 1fr)` }}
      >
        {cells}
      </div>
    </div>
  );
}
