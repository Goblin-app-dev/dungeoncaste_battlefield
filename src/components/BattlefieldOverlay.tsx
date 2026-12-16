import { known } from '../engine/lore';
import { useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useStepped } from './useStepped';
import { useMirrored } from '../app/layout';
import { DockContext } from './DockablePanel';
import { WinControls } from './useFloatingWindow';
import {
  PLAYER_UNIT,
  enemiesOnField,
  canReachTarget,
  canUseRoyalSkill,
  classifyWeaponRange,
  distanceBetween,
  movePath,
  getRoyalSkillSpec,
  isUnitPlayerControlled,
  sameCoord,
  unitAt,
  type GridCoord,
  type WeaponRangeType,
} from '../engine/battlefield';
import { skillsReady } from '../engine/royalFight';
import type { LiveMob } from '../engine/combat';
import { handWeapon } from '../models/gear';
import { rarityClass } from '../engine/gearGen';
import { fitFor, plateFor } from '../data/battlefield-terrain';
import type { GameState, World } from '../models/types';
import { useCombatFx, type FxFriend, type FxMob, type HitFx } from '../app/useCombatFx';
import { menuFor } from '../engine/menu';
import { useBoardOptions } from '../app/boardOptions';
import { useBoardAlerts } from '../app/useBoardAlerts';
import { playerSpirit } from '../engine/combat';
import { maxSpirit } from '../models/rework';
import { Portrait } from './Portrait';
import { ItemIcon } from './Icons';

export interface BattlefieldOverlayProps {
  world: World;
  state: GameState;
  mobs: LiveMob[];
  /** The same foes as the room shows them, for the blows drawn on their tokens. */
  fxMobs?: FxMob[];
  /** The player and their group, the player first. */
  party?: FxFriend[];
  /** The latest heal on the player, so it still pops when a mob hits on the same beat. */
  lastHeal?: { id: string; amount: number } | null;
  combatBeatMs?: number;
  soundEnabled?: boolean;
  /** Royal skills that mend or shield a friend. */
  supportSkills?: string[];
  selectedUnitId?: string;
  /** The skill in hand: its legal targets are lit, the rest greyed. */
  aimingSkill?: string;
  onSelectUnit?: (unitId: string) => void;
  onMoveUnit?: (unitId: string, dest: GridCoord) => void;
  onSelectTarget?: (mobId: string) => void;
  /** Uses a skill on a friend without aiming it first. */
  onUseSkillOn?: (skill: string, unitId: string) => void;
  /** What a word chosen in a token's menu is sent as, exactly as if it were typed. */
  onCommand?: (command: string) => void;
  /** A fight is running here, so blows still land and sound. */
  active?: boolean;
  /** The player shut the grid. It stays shut until a fight opens it again. */
  onClose?: () => void;
  /** Sends a command for loot dragged off the grid. */
  onLoot?: (commands: string[]) => void;
  /** The Victory / Escaped notice, drawn over the grid. */
  banner?: ReactNode;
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
/** With nobody to fight and nothing to pick up, the grid shuts itself after this long. */
const EMPTY_CLOSE_MS = 3000;

/**
 * The 10x6 tactical grid, shown while a fight runs. Units sit on a token layer
 * above the squares, so a step slides instead of jumping; a tap on a foe opens
 * the words you can use on it, a tap on a friend opens what you can do for them,
 * and a drag draws the path a unit will walk when it is let go.
 */
export function BattlefieldOverlay({
  world,
  state,
  mobs,
  fxMobs,
  party = [],
  lastHeal,
  combatBeatMs,
  soundEnabled,
  supportSkills = [],
  selectedUnitId = PLAYER_UNIT,
  aimingSkill,
  onSelectUnit,
  onMoveUnit,
  onSelectTarget,
  onUseSkillOn,
  onCommand,
  active = true,
  onClose,
  onLoot,
  banner,
}: BattlefieldOverlayProps) {
  const show = useBoardOptions();
  const bf = state.battlefield;
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const [menu, setMenu] = useState<{ unitId: string; col: number; row: number } | null>(null);
  /** A drag ends with a click on the same token, which must not also open its menu. */
  const swallowClick = useRef(false);
  /** A piece of loot under the finger. */
  const lootRef = useRef<string | null>(null);
  const [lootDrag, setLootDrag] = useState<{ itemId: string; x: number; y: number } | null>(null);

  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const around = useContext(DockContext);
  const dock = around?.floating ? null : around;
  const claimDock = dock?.claim;
  useEffect(() => claimDock?.(), [claimDock]);

  const blows = useCombatFx({
    mobs: fxMobs ?? [],
    party,
    lastHeal,
    beatMs: combatBeatMs,
    soundEnabled,
    active,
    ranged: state.character.readied === 'ranged',
  });

  const alerts = useBoardAlerts(state);

  // Nobody left standing and nothing left lying: the grid goes by itself.
  const empty =
    Boolean(bf) &&
    !active &&
    !mobs.some((mob) => mob.state.alive && !mob.state.dormant) &&
    (state.ground[state.locationId] ?? []).length === 0;
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!empty) return;
    const timer = window.setTimeout(() => closeRef.current?.(), EMPTY_CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [empty]);

  const holdDrag = (next: DragState | null) => {
    dragRef.current = next;
    setDrag(next);
  };

  const livingIds: string[] = [];
  if (state.character.hp.current > 0) livingIds.push(PLAYER_UNIT);
  for (const mob of mobs) {
    if (mob.state.alive && !mob.state.dormant) livingIds.push(mob.id);
  }

  for (const unit of Object.values(bf?.units ?? {})) {
    if (unit.side === 'player' && unit.id !== PLAYER_UNIT) livingIds.push(unit.id);
  }

  const activeUnitId = drag?.unitId ?? (bf?.units[selectedUnitId] ? selectedUnitId : PLAYER_UNIT);
  const activePos = bf?.units[activeUnitId];

  // Read afresh every render: a new weapon, a step or a beat all change what is legal.
  const pathTo = (unitId: string, toward: GridCoord) =>
    bf && isUnitPlayerControlled(bf, unitId) ? movePath(bf, unitId, toward, livingIds) : [];
  const weaponRange: WeaponRangeType = classifyWeaponRange(handWeapon(world, state.character));
  // The board stays quiet until a unit is dragged; then only the way it would walk is lit.
  const path = drag?.active && drag.hoverCoord ? pathTo(drag.unitId, drag.hoverCoord) : [];
  const reachable: string[] = [];
  if (bf && activePos) {
    for (const mob of mobs) {
      if (!mob.state.alive || mob.state.dormant) continue;
      if (canReachTarget(bf, activeUnitId, mob.id, weaponRange)) reachable.push(mob.id);
    }
  }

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
    const across = Math.floor(((clientX - rect.left) / rect.width) * bf.cols);
    const col = mirrored ? bf.cols - 1 - across : across;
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
      const toward = coordAt(event.clientX, event.clientY);
      const dest = toward ? pathTo(current.unitId, toward).at(-1) : undefined;
      if (dest) onMoveUnit?.(current.unitId, dest);
      return;
    }
    if (current.unitId === PLAYER_UNIT) {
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
    setMenu({ unitId: current.unitId, col: unit.col, row: unit.row });
  };

  const cancelDrag = () => holdDrag(null);

  const say = (text: string) => {
    setMenu(null);
    onCommand?.(text);
  };

  const stepped = useStepped(bf, show.animations);
  const mirrored = useMirrored();

  if (!bf) return null;

  const held = enemiesOnField(state);
  const pile = state.ground[state.locationId] ?? [];
  // Loot lies on the empty squares nearest the middle of the grid, one item to a square, so none overlap.
  const free: { col: number; row: number; d: number }[] = [];
  const midCol = (bf.cols - 1) / 2;
  const midRow = (bf.rows - 1) / 2;
  for (let col = 0; col < bf.cols; col += 1) {
    for (let row = 0; row < bf.rows; row += 1) {
      if (!unitAt(bf, col, row)) free.push({ col, row, d: (col - midCol) ** 2 + (row - midRow) ** 2 });
    }
  }
  free.sort((a, b) => a.d - b.d || a.row - b.row || a.col - b.col);
  const spots = free.slice(0, pile.length);
  const allies = party.slice(1);
  /** Dropped on your own token it goes in your pack; on an ally, it is theirs. */
  const give = (itemId: string, ally?: string) => {
    const name = world.items[itemId]?.name.toLowerCase();
    if (name) onLoot?.(ally ? [`take ${name}`, `give ${name} to ${ally}`] : [`take ${name}`]);
  };
  const dropLoot = (event: React.PointerEvent<HTMLElement>) => {
    const itemId = lootRef.current;
    lootRef.current = null;
    setLootDrag(null);
    if (!itemId) return;
    const under = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('[data-loot-to]');
    const to = under?.dataset.lootTo;
    if (to !== undefined) give(itemId, to || undefined);
  };
  const loot = pile.map((entry, index) => {
    const item = world.items[entry.itemId];
    const spot = spots[index];
    if (!item || !spot) return null;
    const label = entry.qty > 1 ? `${known(item).name} x${entry.qty}` : known(item).name;
    const isDraggingThis = lootDrag?.itemId === entry.itemId;
    return (
      <button
        key={entry.itemId}
        type="button"
        className={`battlefield__loot ${rarityClass(item)}${isDraggingThis ? ' is-dragging' : ''}`}
        title={`${label}: drag onto your character, an ally, or Inventory`}
        aria-label={`Take ${label}`}
        style={{
          left: `${(across(spot.col) / bf.cols) * 100}%`,
          top: `${(spot.row / bf.rows) * 100}%`,
          width: `${100 / bf.cols}%`,
          height: `${100 / bf.rows}%`,
        }}
        onPointerDown={(event) => {
          event.preventDefault();
          event.currentTarget.setPointerCapture?.(event.pointerId);
          lootRef.current = entry.itemId;
          setLootDrag({ itemId: entry.itemId, x: event.clientX, y: event.clientY });
        }}
        onPointerMove={(event) => {
          if (lootRef.current !== entry.itemId) return;
          setLootDrag({ itemId: entry.itemId, x: event.clientX, y: event.clientY });
        }}
        onPointerUp={dropLoot}
        onPointerCancel={() => {
          lootRef.current = null;
          setLootDrag(null);
        }}
        onClick={(event) => {
          // The keyboard's way of taking it.
          if (event.detail === 0) give(entry.itemId);
        }}
      >
        <ItemIcon item={item} size={28} />
        {entry.qty > 1 && <span className="battlefield__loot-qty">{entry.qty}</span>}
      </button>
    );
  });

  /** The column on screen a square of the grid is drawn in. */
  const across = (col: number) => (mirrored ? bf.cols - 1 - col : col);
  const toRight = mirrored ? -1 : 1;

  const self = bf.units[PLAYER_UNIT];
  // Beside the token on a side that covers nobody, else just under it.
  const taken = (step: number) => {
    if (!self) return true;
    const near = [self.col + step * toRight, self.col + 2 * step * toRight];
    if (near.some((col) => col < 0 || col >= bf.cols)) return true;
    return near.some((col) => Boolean(unitAt(bf, col, self.row)));
  };
  const side = !taken(1) ? 'right' : !taken(-1) ? 'left' : self && self.row >= bf.rows - 1 ? 'over' : 'under';

  const cells = [];
  for (let row = 0; row < bf.rows; row += 1) {
    for (let drawn = 0; drawn < bf.cols; drawn += 1) {
      const col = across(drawn);
      const coord = { col, row };
      const step = path.findIndex((cell) => sameCoord(cell, coord));
      const onPath = step >= 0;
      const dropHere = onPath && step === path.length - 1;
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
            onPath ? 'is-path' : '',
            dropHere ? 'is-drop' : '',
            marked ? 'is-marked' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        />,
      );
    }
  }

  const fxClasses = (key: string): string => {
    const mine = blows.fx.filter((item) => item.key === key);
    if (mine.length === 0) return '';
    return [
      mine.some((item) => item.kind === 'attacker') ? 'being--attacking' : '',
      mine.some((item) => item.kind === 'slash-player' || item.kind === 'slash-foe') ? 'being--hit' : '',
      mine.some((item) => item.kind === 'heal') ? 'being--healed' : '',
      mine.some((item) => item.kind === 'buff') ? 'being--buffed' : '',
      mine.some((item) => item.kind === 'debuff') ? 'being--debuffed' : '',
      mine.some((item) => item.kind === 'glitch') ? 'glitch-packet-jitter' : '',
    ]
      .filter(Boolean)
      .join(' ');
  };

  const renderSlash = (key: string) => {
    const slashes = blows.fx.filter(
      (item) => item.key === key && (item.kind === 'slash-player' || item.kind === 'slash-foe'),
    );
    if (slashes.length === 0) return null;
    const latest = slashes[slashes.length - 1] as HitFx;
    return (
      <span
        key={latest.id}
        className={`being__slash ${latest.kind === 'slash-foe' ? 'being__slash--foe' : 'being__slash--player'}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className="being__slash-arc" d="M 14 84 Q 48 46 86 14" fill="none" strokeWidth="7" strokeLinecap="round" />
          <path className="being__slash-core" d="M 16 82 Q 49 47 84 16" fill="none" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </span>
    );
  };

  const renderPops = (key: string) => {
    const mine = blows.pops.filter((pop) => pop.key === key);
    if (mine.length === 0) return null;
    return (
      <span className="being__pops" aria-hidden="true">
        {mine.map((pop) => (
          <span
            key={pop.id}
            className={`being__pop being__pop--${pop.kind}${pop.heavy ? ' being__pop--heavy' : ''}`}
            style={{ top: `${18 + pop.offset * 18}%` }}
          >
            {pop.kind === 'harm' && (
              <svg className="being__splat" viewBox="0 0 64 64" aria-hidden="true">
                <polygon points="32,2 39,17 56,10 47,25 62,32 47,39 56,54 39,47 32,62 25,47 8,54 17,39 2,32 17,25 8,10 25,17" />
              </svg>
            )}
            {pop.kind === 'heal' && (
              <svg className="being__heart" viewBox="0 0 64 64" aria-hidden="true">
                <path d="M32 58 C29 55 6 40 6 22 C6 12 14 6 22 6 C27 6 30.5 8.8 32 12 C33.5 8.8 37 6 42 6 C50 6 58 12 58 22 C58 40 35 55 32 58 Z" />
              </svg>
            )}
            <span className="being__pop-text">{pop.text}</span>
          </span>
        ))}
      </span>
    );
  };

  /** A foe whose last blow is still being drawn keeps its square until the drawing is done. */
  const stillDrawing = (id: string) =>
    blows.fx.some((item) => item.key === id) || blows.pops.some((pop) => pop.key === id);

  const standing = Object.values(bf.units).filter(
    (unit) =>
      unit.side === 'player' ||
      Boolean(mobs.find((mob) => mob.id === unit.id)?.state.alive) ||
      stillDrawing(unit.id),
  );
  /** A name with a neighbour on its left rides higher, so two names side by side never read as one. */
  const raised = (unit: { id: string; col: number; row: number }) =>
    standing.some((other) => other.id !== unit.id && other.row === unit.row && other.col === unit.col - toRight);

  const tokens = Object.values(bf.units)
    .filter(
      (unit) =>
        unit.side === 'player' ||
        Boolean(mobs.find((mob) => mob.id === unit.id)?.state.alive) ||
        stillDrawing(unit.id),
    )
    .map((unit) => {
      const isPlayer = unit.id === PLAYER_UNIT;
      const isFriend = unit.side === 'player';
      const mob = isFriend ? undefined : mobs.find((each) => each.id === unit.id);
      const name = isPlayer ? state.character.name : (mob?.def.name ?? unit.id);
      const part = (now: number, most: number) => Math.max(0, Math.min(1, now / Math.max(1, most)));
      const { hp } = state.character;
      const health = mob
        ? show.foeHealth ? part(mob.state.hp, mob.def.hp) : undefined
        : show.health ? (isPlayer ? part(hp.current, hp.max) : unit.health) : undefined;
      const spirit = isFriend && show.spirit ? (isPlayer ? part(playerSpirit(state), maxSpirit(state.character)) : unit.spirit) : undefined;
      const note = isFriend ? undefined : rangeNote(unit.id);
      const isActive = unit.id === activeUnitId;
      const reachableHere = !isFriend && reachable.includes(unit.id);
      const open = menu?.unitId === unit.id;
      return (
        <div
          key={unit.id}
          className={[
            'battlefield__token',
            isFriend ? 'is-player' : 'is-foe',
            mob && (mob.def.rank === 'boss' || mob.def.rank === 'mini-boss') ? 'is-elite' : '',
            isActive ? 'is-selected' : '',
            reachableHere ? 'is-reachable' : '',
            note ? 'is-out-of-range' : '',
            unit.dying ? 'is-fallen' : '',
            open ? 'is-open' : '',
            unit.id === state.combatTarget ? 'is-marked' : '',
            raised(unit) ? 'is-name-raised' : '',
            fxClasses(unit.id),
          ]
            .filter(Boolean)
            .join(' ')}
          style={{
            left: `${(across((stepped[unit.id] ?? unit).col) / bf.cols) * 100}%`,
            top: `${((stepped[unit.id] ?? unit).row / bf.rows) * 100}%`,
            width: `${100 / bf.cols}%`,
            height: `${100 / bf.rows}%`,
          }}
          role="button"
          tabIndex={0}
          aria-label={note ? `${name}, ${note}` : name}
          title={note ? `${name} — ${note}` : name}
          data-loot-to={isPlayer ? '' : isFriend ? unit.id : undefined}
          onPointerDown={(event) => beginDrag(unit.id, event)}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={cancelDrag}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            if (isPlayer) onSelectUnit?.(unit.id);
            else setMenu({ unitId: unit.id, col: unit.col, row: unit.row });
          }}
          onClick={(event) => {
            event.stopPropagation();
            if (swallowClick.current) {
              swallowClick.current = false;
              return;
            }
            if (isPlayer) return;
            setMenu({ unitId: unit.id, col: unit.col, row: unit.row });
          }}
          onContextMenu={(event) => {
            event.preventDefault();
            if (isPlayer) return;
            setMenu({ unitId: unit.id, col: unit.col, row: unit.row });
          }}
        >
          <Portrait
            of={isFriend ? 'people' : 'mobs'}
            id={isPlayer ? state.character.portrait || state.character.name : (unit.portrait ?? unit.id)}
            name={name}
          />
          {show.names && <span className="battlefield__name">{name.replace(/^(A|An|The) /, '')}</span>}
          <span className="battlefield__bars" aria-hidden="true">
            {health !== undefined && (
              <i className={mob ? 'is-foe-health' : 'is-health'} style={{ '--share': health } as CSSProperties} />
            )}
            {spirit !== undefined && <i className="is-spirit" style={{ '--share': spirit } as CSSProperties} />}
          </span>
          {renderSlash(unit.id)}
          {renderPops(unit.id)}
        </div>
      );
    });

  const chosen = menu ? mobs.find((mob) => mob.id === menu.unitId) : undefined;
  // Only somebody on your side gets the friend's menu; a monster's token is a unit too.
  const chosenFriend = menu && bf.units[menu.unitId]?.side === 'player' ? bf.units[menu.unitId] : undefined;
  // Everything else that can be done to this foe now: skills, aiming, sizing it up.
  const foeOptions = chosen
    ? (menuFor(world, state, { kind: 'mob', id: chosen.id })?.entries ?? []).filter(
        (entry) => entry.command && !entry.command.startsWith('attack '),
      )
    : [];
  const chosenNote = chosen ? rangeNote(chosen.id) : undefined;
  const canStrike = Boolean(chosen && !chosenNote);
  const friendSkills = chosenFriend
    ? supportSkills.filter((skill) => canUseRoyalSkill(bf, PLAYER_UNIT, skill, chosenFriend.id))
    : [];
  const move = activePos?.move ?? 0;
  const fit = fitFor(plateFor(bf.terrain));

  return (
    <div
      className={[
        'battlefield',
        minimized ? 'battlefield--minimized' : '',
        maximized ? 'battlefield--maximized' : '',
        show.animations ? '' : 'battlefield--still',
      ]
        .filter(Boolean)
        .join(' ')}
      role="group"
      aria-label="Tactical battlefield"
    >
      {!minimized && banner}
      <div className="battlefield__head stage-head">
        {(() => {
          const room = world.locations[state.locationId];
          return (
            <h2 className="stage-head__title battlefield__title">
              {room?.name ?? 'Battlefield'}
              {room?.area && <span className="stage-head__area">{room.area}</span>}
            </h2>
          );
        })()}
        <span className="battlefield__move" aria-label={!held && bf.spent ? 'Free movement' : `${move} Move left this beat`}>
          <span className="battlefield__move-label">Move</span>
          {!held && bf.spent ? (
            <span className="battlefield__move-none">free</span>
          ) : (
            <>
              {Array.from({ length: Math.max(move, 0) }, (_, pip) => (
                <i key={pip} className="battlefield__move-pip" />
              ))}
              {move === 0 && <span className="battlefield__move-none">spent</span>}
            </>
          )}
        </span>
        {aimingSkill ? (
          <span className="battlefield__reach">Aiming {aimingSkill}</span>
        ) : (
          <div className="segmented" role="group" aria-label="Weapon stance">
            {(['melee', 'ranged'] as const).map((stance) => {
              const on = (state.character.readied === 'ranged') === (stance === 'ranged');
              return (
                <button key={stance} type="button" className={on ? 'is-active' : ''} aria-pressed={on} onClick={() => !on && onCommand?.('swap')}>
                  {stance === 'melee' ? 'Melee' : 'Ranged'}
                </button>
              );
            })}
          </div>
        )}
        {dock ? (
          <WinControls
            className="battlefield__controls"
            title={dock.title}
            minimized={dock.controls.minimized}
            maximized={dock.controls.maximized}
            onMinimize={dock.controls.minimize}
            onMaximize={dock.controls.maximize}
            onClose={() => {
              dock.controls.reset();
              if (!held) onClose?.();
            }}
            closeLabel={held ? `Reset ${dock.title} to its place` : 'Back to the scene, in its docked place'}
          />
        ) : (
        <div className="win-controls battlefield__controls" role="group" aria-label="Battlefield window controls">
          <button
            type="button"
            className="win-btn"
            title={minimized ? 'Restore the board' : 'Minimize the board'}
            aria-label={minimized ? 'Restore the battlefield board' : 'Minimize the battlefield board'}
            aria-pressed={minimized}
            onClick={() => setMinimized((prev) => !prev)}
          >
            ─
          </button>
          <button
            type="button"
            className="win-btn"
            title={maximized ? 'Restore Down' : 'Maximize'}
            aria-label={maximized ? 'Restore the battlefield size' : 'Maximize the battlefield'}
            aria-pressed={maximized}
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
            title={held ? 'An enemy is still on the battlefield' : 'Close the battlefield'}
            aria-label="Close the battlefield"
            disabled={held}
            onClick={() => onClose?.()}
          >
            ×
          </button>
        </div>
        )}
      </div>
      {!minimized && (
      <div className="battlefield__frame">
        <div
          className={fit ? 'battlefield__board is-fitted' : 'battlefield__board'}
          style={
            {
              aspectRatio: `${bf.cols} / ${bf.rows}`,
              '--bf-cols': bf.cols,
              '--bf-rows': bf.rows,
              ...(fit && {
                '--fit-left': `${fit.left * 100}%`,
                '--fit-top': `${fit.top * 100}%`,
                '--fit-width': `${fit.width * 100}%`,
                '--fit-height': `${fit.height * 100}%`,
                '--fit-across': 1 / fit.width,
                '--fit-down': 1 / fit.height,
              }),
            } as CSSProperties
          }
        >
          <img
            className="battlefield__plate"
            src={plateFor(bf.terrain)}
            alt=""
            draggable={false}
            decoding="async"
          />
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
          <div className="battlefield__tokens">
            {loot}
            {tokens}
            {self && alerts.length > 0 && (
              <div
                className={`battlefield__alerts is-${side}`}
                role="status"
                style={{
                  left: `${((across(self.col) + (side === 'right' ? 1 : side === 'left' ? 0 : 0.5)) / bf.cols) * 100}%`,
                  top: `${((self.row + (side === 'under' ? 1 : side === 'over' ? -0.3 : 0.5)) / bf.rows) * 100}%`,
                }}
              >
                {alerts.map((alert) => (
                  <span key={alert.id} className={`battlefield__alert battlefield__alert--${alert.tone}`}>
                    {alert.text}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      )}
      {!minimized && pile.length > 0 && allies.length > 0 && (
        <div className="battlefield__allies" aria-label="Drop loot on an ally to give it to them">
          {allies.map((ally) => (
            <span key={ally.name} className="battlefield__ally" data-loot-to={ally.name}>
              {ally.name}
            </span>
          ))}
        </div>
      )}
      {menu && chosen && !minimized && (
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
          {foeOptions.map((entry) => {
            const skill = skillsReady(state).find((own) => entry.command!.startsWith(`${own.name.toLowerCase()} on `));
            const short = skill && !canUseRoyalSkill(bf, PLAYER_UNIT, skill.name, chosen.id);
            return (
              <button
                key={entry.command}
                type="button"
                role="menuitem"
                className="battlefield__menu-item"
                disabled={short}
                onClick={() => say(entry.command!)}
              >
                <b>{entry.label}</b>
                {short && <span>cannot reach it</span>}
              </button>
            );
          })}
        </div>
      )}
      {menu && chosenFriend && (
        <div
          className="battlefield__menu"
          role="menu"
          aria-label={`What to do for ${chosenFriend.id}`}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => event.stopPropagation()}
        >
          <p className="battlefield__menu-name">
            {chosenFriend.id}
            <span>on your side</span>
          </p>
          {friendSkills.length === 0 && <p className="battlefield__menu-empty">No support skill reaches them.</p>}
          {friendSkills.map((skill) => (
            <button
              key={skill}
              type="button"
              role="menuitem"
              className="battlefield__menu-item is-lead"
              onClick={() => {
                setMenu(null);
                onUseSkillOn?.(skill, chosenFriend.id);
              }}
            >
              <b>{skill}</b>
              <span>{getRoyalSkillSpec(skill)?.range === 'support-all' ? 'the whole group' : 'them'}</span>
            </button>
          ))}
          {chosenFriend.id !== activeUnitId && (
            <button
              type="button"
              role="menuitem"
              className="battlefield__menu-item"
              onClick={() => {
                setMenu(null);
                onSelectUnit?.(chosenFriend.id);
              }}
            >
              <b>Take the lead</b>
              <span>give them the next order</span>
            </button>
          )}
        </div>
      )}
      {/* On the page itself: inside the window, its place would be counted from the window and not the screen. */}
      {lootDrag && world.items[lootDrag.itemId] && createPortal(
        <div
          className="battlefield__loot-ghost"
          aria-hidden="true"
          style={{ left: `${lootDrag.x}px`, top: `${lootDrag.y}px` }}
        >
          <ItemIcon item={world.items[lootDrag.itemId]!} size={34} />
        </div>,
        document.body,
      )}
    </div>
  );
}
