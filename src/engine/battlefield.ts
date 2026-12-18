import { addItem, attributeValue } from '../models/character';
import { COINS, handWeapon } from '../models/gear';
import { STAT_MOST } from '../models/stats';
import type {
  BattlefieldState,
  BattlefieldUnit,
  EntrySide,
  GameState,
  MobDefinition,
  MobId,
  RangeType,
  TerrainId,
  World,
} from '../models/types';
import { getLocation } from '../models/world';
import { mobIdsIn } from './din';

/**
 * The tactical grid a fight is fought on. The player enters a room from one
 * side and the monsters hold the other; distance is Chebyshev, so a diagonal
 * step is one square like any other. Positions are plain records so a save and
 * a shared world both carry them unchanged.
 *
 * Ten by six, because a landscape phone is the tightest screen that has to show
 * it and six rows is what fits a 390px-tall viewport at a square a finger can
 * drag. The width stays at ten: that is the number the balance bot was measured
 * on, and every extra column is a square the player must cross under fire. Depth
 * is the free axis — the journey bot walks 6 and 8 rows to the same levels and
 * the same deaths on all three seeds.
 */

export const BATTLEFIELD_COLS = 10;
export const BATTLEFIELD_ROWS = 6;
/** The player holds the left wall and the monsters the right, whatever the room's doors say. */
const PLAYER_WALL: EntrySide = 'west';
const MONSTER_WALL: EntrySide = 'east';
/** The player's unit id; monsters use their own mob id. */
export const PLAYER_UNIT = 'player';
export const PLAYER_MOVE_BASE = 1;
/** One more square for every this much Agility. */
export const AGILITY_PER_SQUARE = 10;
export const MOB_MOVE = 3;
export const MOB_MOVE_FAST = 4;
export const MOB_MOVE_FASTEST = 5;
export const MOB_MOVE_SLOW = 2;

const FAST = /\b(quick|quickly|fast|swift|fleet|darting|darts|flit|flits|sprints?)\b/i;
const FASTEST = /\b(blur|streak|winged|wings|flies|flying|gallops?)\b/i;
const SLOW = /\b(slow|slowly|heavy|heavily|lumbering|lumbers|sluggish|plodding|plods|crawls?|shambling|shambles)\b/i;

export interface Cell {
  col: number;
  row: number;
}

/** How far apart two squares are, counting a diagonal as one. */
export function chebyshev(a: Cell, b: Cell): number {
  return Math.max(Math.abs(a.col - b.col), Math.abs(a.row - b.row));
}

/** The squares the player may cross in one beat: 1, and one more for every 10 Agility. */
export function playerMove(world: World, state: GameState): number {
  const agility = Math.min(STAT_MOST, attributeValue(world, state.character, 'agility'));
  return PLAYER_MOVE_BASE + Math.floor(agility / AGILITY_PER_SQUARE);
}

/** What a monster says, or what its description suggests: quick is 4, slow is 2, the rest 3. */
export function mobMove(def?: MobDefinition): number {
  if (!def) return MOB_MOVE;
  if (typeof def.move === 'number') return Math.max(0, Math.round(def.move));
  if (FASTEST.test(def.description)) return MOB_MOVE_FASTEST;
  if (FAST.test(def.description)) return MOB_MOVE_FAST;
  if (SLOW.test(def.description)) return MOB_MOVE_SLOW;
  return MOB_MOVE;
}

/** What the player's weapon reaches, or a fist when nothing is held. */
export function weaponRange(world: World, state: GameState): RangeType {
  return classifyWeaponRange(handWeapon(world, state.character));
}

/** Melee touches a neighbour, reach two squares, a missile anything but a neighbour. */
export function inWeaponRange(range: RangeType, distance: number): boolean {
  if (range === 'reach') return distance === 1 || distance === 2;
  if (range === 'missile') return distance >= 2;
  return distance === 1;
}

/** A square on the grid, by column and row. */
export type GridCoord = Cell;
/** How a weapon reaches: the same words the items use. */
export type WeaponRangeType = RangeType;

export function sameCoord(a: Cell, b: Cell): boolean {
  return a.col === b.col && a.row === b.row;
}

/**
 * The reach of a weapon, read from the weapon itself. The item data says which
 * weapons are missile or reach weapons (`rangeType`), so this is set once, where
 * the weapon is defined; a fist and anything that says nothing are melee.
 */
export function classifyWeaponRange(item: { rangeType?: RangeType } | undefined): RangeType {
  return item?.rangeType ?? 'melee';
}

/** The ground here: the room's own plate, or its area's, or plain hall. */
export function terrainOf(world: World, state: GameState): TerrainId {
  return getLocation(world, state.locationId).terrain ?? 'hall';
}

const ARRIVAL: Record<string, EntrySide | undefined> = {
  north: 'south',
  south: 'north',
  east: 'west',
  west: 'east',
  // Walking a diagonal or a stair says nothing about which side of the room
  // you come in by, so the field falls back to where the last step left you.
  northeast: undefined,
  northwest: undefined,
  southeast: undefined,
  southwest: undefined,
};

/** The side of the room you come in from, walking this way: north leaves you at the south. */
export function arrivalSide(way?: string): EntrySide | undefined {
  const word = /^\s*(north|south|east|west|northeast|northwest|southeast|southwest)\b/.exec((way ?? '').toLowerCase())?.[1];
  return word ? ARRIVAL[word] : undefined;
}

/** Whether this unit is one the player gives orders to. */
export function isUnitPlayerControlled(battlefield: BattlefieldState, unitId: string): boolean {
  return battlefield.units[unitId]?.side === 'player';
}

/**
 * Every free square this unit's Move can carry it to this beat. `livingIds`,
 * when given, is who still blocks a square; the rest are treated as gone.
 */
export function getLegalMoveSquares(
  battlefield: BattlefieldState,
  unitId: string,
  livingIds?: string[],
): Cell[] {
  const unit = battlefield.units[unitId];
  if (!unit) return [];
  const cells: Cell[] = [];
  for (let row = 0; row < battlefield.rows; row += 1) {
    for (let col = 0; col < battlefield.cols; col += 1) {
      if (col === unit.col && row === unit.row) continue;
      if (!insideGrid(battlefield, col, row)) continue;
      const occupant = unitAt(battlefield, col, row);
      if (occupant && (livingIds === undefined || livingIds.includes(occupant.id))) continue;
      if (chebyshev(unit, { col, row }) > unit.move) continue;
      cells.push({ col, row });
    }
  }
  return cells;
}

/**
 * The squares a unit would cross when dragged toward `toward`, the one it ends on last.
 * Dragged further than its Move, the path stops as far along that way as it can get.
 */
export function movePath(
  battlefield: BattlefieldState,
  unitId: string,
  toward: Cell,
  livingIds?: string[],
): Cell[] {
  const unit = battlefield.units[unitId];
  if (!unit || (toward.col === unit.col && toward.row === unit.row)) return [];
  const start = { col: unit.col, row: unit.row };
  const share = Math.min(1, unit.move / chebyshev(start, toward));
  const aim = {
    col: start.col + Math.round((toward.col - start.col) * share),
    row: start.row + Math.round((toward.row - start.row) * share),
  };
  const gap = (a: Cell, b: Cell) => Math.hypot(a.col - b.col, a.row - b.row);
  const end = getLegalMoveSquares(battlefield, unitId, livingIds).sort(
    (a, b) => chebyshev(a, aim) - chebyshev(b, aim) || gap(a, aim) - gap(b, aim),
  )[0];
  // Staying put is closer than any square that could be had.
  if (!end || chebyshev(end, aim) >= chebyshev(start, aim)) return [];

  // As many steps as the move costs, keeping to the straight line and round whoever is standing.
  const length = chebyshev(start, end);
  const path: Cell[] = [];
  let at = start;
  for (let step = 1; step <= length; step += 1) {
    const ideal = {
      col: start.col + ((end.col - start.col) * step) / length,
      row: start.row + ((end.row - start.row) * step) / length,
    };
    const taken = (cell: Cell) => {
      const occupant = unitAt(battlefield, cell.col, cell.row);
      return Number(Boolean(occupant && occupant.id !== unitId && (livingIds?.includes(occupant.id) ?? true)));
    };
    const next: Cell[] = [];
    for (let col = at.col - 1; col <= at.col + 1; col += 1) {
      for (let row = at.row - 1; row <= at.row + 1; row += 1) {
        const cell = { col, row };
        if (insideGrid(battlefield, col, row) && chebyshev(cell, end) <= length - step) next.push(cell);
      }
    }
    at = next.sort((a, b) => taken(a) - taken(b) || gap(a, ideal) - gap(b, ideal))[0]!;
    path.push(at);
  }
  return path;
}

/** Whether this unit's weapon can reach that one from where it stands. */
export function canReachTarget(
  battlefield: BattlefieldState,
  unitId: string,
  targetId: string,
  range: RangeType,
): boolean {
  const distance = distanceBetween(battlefield, unitId, targetId);
  return distance !== undefined && inWeaponRange(range, distance);
}

/* ------------------------------------------------------- skill targeting */

/** How far a skill reaches, and whether it moves its caster first. */
export type SkillRange =
  | 'melee1'
  | 'melee2'
  | 'ranged'
  | 'adjacent-all'
  | 'all-enemies'
  | 'support-one'
  | 'support-all'
  | 'charge';

export interface SkillSpec {
  range: SkillRange;
  /** Squares the caster may step toward the target before the blow lands. */
  step?: number | 'move';
}

const spec = (range: SkillRange, step?: number | 'move'): SkillSpec => (step === undefined ? { range } : { range, step });

/** Every Royal Skill, by its exact name. */
const ROYAL_SKILL_SPECS: Record<string, SkillSpec> = {
  Sever: spec('melee1'),
  'Frost Lash': spec('melee1'),
  'Shadow Lunge': spec('melee2', 1),
  'Pinpoint Spike': spec('melee1'),
  'Cinder Smash': spec('melee1'),
  'Searing Brand': spec('melee1'),
  'Spire Thrust': spec('all-enemies'),
  'Shrapnel Snare': spec('melee1'),
  'Meteor Charge': spec('melee2', 1),
  'Sympathetic Lance': spec('ranged'),
  'Gale Cleave': spec('adjacent-all'),
  'Rime Squall': spec('all-enemies'),
  Riposte: spec('melee1'),
  'Tide Surge': spec('all-enemies'),
  'Soul Tether': spec('support-one'),
  'Spring of Grace': spec('support-all'),
  'Riptide Ward': spec('melee1'),
  Undertow: spec('melee1'),
  'Mending Tide': spec('support-one'),
  'Crushing Blow': spec('melee1'),
  'Obsidian Sanctum': spec('support-all'),
  'Brace Impact': spec('melee1'),
  'Pyre Detonation': spec('all-enemies'),
  'Blazing Ring': spec('all-enemies'),
  'Roar of Defiance': spec('support-all'),
};

/** Every Monster Skill, by its exact name. */
const MONSTER_SKILL_SPECS: Record<string, SkillSpec> = {
  'Swinging Arm': spec('melee2'),
  'Wing Buffet': spec('melee2'),
  'Vinegar Spray': spec('ranged'),
  'Worrying Bite': spec('melee1'),
  'Husking Jaws': spec('melee1'),
  'Rusted Cleave': spec('adjacent-all'),
  'Dead Weight': spec('melee1'),
  'Carrion Bite': spec('melee1'),
  'Starved Bite': spec('melee1'),
  'Venom Bite': spec('melee1'),
  'Crushing Legs': spec('melee2'),
  'Drink Deep': spec('melee1'),
  'Antler Charge': spec('charge', 'move'),
  'Black Arrow': spec('ranged'),
  'Marching Beat': spec('melee1'),
  'Riding Cut': spec('melee1'),
  'Piercing Gaze': spec('ranged'),
  'Scalding Pipe': spec('melee1'),
  'Hurled Rock': spec('ranged'),
  'Heavy Bash': spec('melee1'),
  'Savage Bite': spec('melee1'),
  'Cinder Bolt': spec('ranged'),
  'Venomous Strike': spec('melee1'),
  Gnaw: spec('melee1'),
  Pounce: spec('charge', 1),
  Ambush: spec('melee1'),
  Frenzy: spec('adjacent-all'),
  'Heavy Blow': spec('melee1'),
  'Shove': spec('melee1'),
  'Crushing Swing': spec('melee1'),
  'Rend Armour': spec('melee1'),
  'Quick Cut': spec('melee1'),
  'Open Vein': spec('melee1'),
  'Expose': spec('melee1'),
  'Disarm': spec('melee1'),
  'Spark': spec('ranged'),
  'Scorching Word': spec('ranged'),
  'Curse': spec('ranged'),
  'Hush': spec('ranged'),
  'Venom': spec('melee1'),
  'Maul': spec('melee1'),
  'Shield Strike': spec('melee1'),
  'Challenge': spec('ranged'),
  'Pin': spec('melee1'),
  'Cold Touch': spec('melee1'),
  'Darkness': spec('ranged'),
  'Numbing Wail': spec('ranged'),
  'Scream': spec('ranged'),
  'Aimed Shot': spec('ranged'),
  'Pinning Shot': spec('ranged'),
  'Flare': spec('ranged'),
};

export function getRoyalSkillSpec(skillName: string): SkillSpec | undefined {
  return ROYAL_SKILL_SPECS[skillName];
}

export function getMonsterSkillSpec(skillName: string): SkillSpec | undefined {
  return MONSTER_SKILL_SPECS[skillName];
}

/** Everyone on the other side of the fight from this unit. */
function enemiesOf(battlefield: BattlefieldState, unit: BattlefieldUnit): BattlefieldUnit[] {
  // On one player's board the monsters are fighting that player, not whoever else stands on it.
  if (unit.side === 'monster') return Object.values(battlefield.units).filter((each) => each.id === PLAYER_UNIT);
  return Object.values(battlefield.units).filter((each) => each.side !== unit.side);
}

function distanceToTarget(
  battlefield: BattlefieldState,
  attacker: BattlefieldUnit,
  targetId: string | undefined,
): number | undefined {
  const target = targetId ? battlefield.units[targetId] : undefined;
  return target ? chebyshev(attacker, target) : undefined;
}

function satisfiesRange(
  battlefield: BattlefieldState,
  attacker: BattlefieldUnit,
  spec: SkillSpec,
  targetId: string | undefined,
): boolean {
  switch (spec.range) {
    case 'support-one':
    case 'support-all':
      return true;
    case 'all-enemies':
      return enemiesOf(battlefield, attacker).length > 0;
    case 'adjacent-all':
      return enemiesOf(battlefield, attacker).some((each) => chebyshev(attacker, each) === 1);
    case 'charge':
      return enemiesOf(battlefield, attacker).length > 0;
    case 'ranged': {
      const distance = distanceToTarget(battlefield, attacker, targetId);
      return distance !== undefined && distance >= 2;
    }
    case 'melee2': {
      const distance = distanceToTarget(battlefield, attacker, targetId);
      return distance !== undefined && distance >= 1 && distance <= 2;
    }
    default: {
      return distanceToTarget(battlefield, attacker, targetId) === 1;
    }
  }
}

/**
 * Whether a Royal Skill may be used from where its caster stands. Without a
 * grid, or without the caster on it, nothing restricts it.
 */
export function canUseRoyalSkill(
  battlefield: BattlefieldState | undefined,
  attackerId: string,
  skillName: string,
  targetId?: string,
): boolean {
  const spec = getRoyalSkillSpec(skillName);
  const attacker = battlefield?.units[attackerId];
  if (!battlefield || !spec || !attacker) return true;
  return satisfiesRange(battlefield, attacker, spec, targetId);
}

/** Whether a Monster Skill may be used from where the monster stands. */
export function canUseMonsterSkill(
  battlefield: BattlefieldState | undefined,
  attackerId: string,
  skillName: string,
  targetId?: string,
): boolean {
  const spec = getMonsterSkillSpec(skillName);
  const attacker = battlefield?.units[attackerId];
  if (!battlefield || !spec || !attacker) return true;
  return satisfiesRange(battlefield, attacker, spec, targetId);
}

/**
 * Steps a unit toward another, one free square at a time, up to `maxSteps`.
 * `livingUnitIds`, when given, is who still blocks a square; the rest are
 * treated as gone. Returns how many squares were crossed.
 */
export function stepUnitCloser(
  battlefield: BattlefieldState,
  unitId: string,
  targetId: string,
  maxSteps: number,
  livingUnitIds?: string[],
): number {
  const unit = battlefield.units[unitId];
  const target = battlefield.units[targetId];
  if (!unit || !target || maxSteps <= 0) return 0;

  const steps: Cell[] = [
    { col: -1, row: -1 },
    { col: 0, row: -1 },
    { col: 1, row: -1 },
    { col: -1, row: 0 },
    { col: 1, row: 0 },
    { col: -1, row: 1 },
    { col: 0, row: 1 },
    { col: 1, row: 1 },
  ];

  let taken = 0;
  while (taken < maxSteps) {
    const distance = chebyshev(unit, target);
    if (distance === 0) break;
    const open: Cell[] = [];
    for (const step of steps) {
      const col = unit.col + step.col;
      const row = unit.row + step.row;
      if (!insideGrid(battlefield, col, row)) continue;
      const occupant = unitAt(battlefield, col, row);
      const blocks =
        occupant !== undefined &&
        occupant.id !== unitId &&
        (livingUnitIds === undefined || livingUnitIds.includes(occupant.id));
      if (blocks) continue;
      const cell = { col, row };
      if (chebyshev(cell, target) >= distance) continue;
      open.push(cell);
    }
    const next = open.sort(
      (a, b) => chebyshev(a, target) - chebyshev(b, target) || a.row - b.row || a.col - b.col,
    )[0];
    if (!next) break;
    unit.col = next.col;
    unit.row = next.row;
    taken += 1;
  }
  return taken;
}

/**
 * Steps a unit away from another, one free square at a time, up to `maxSteps`.
 * A bow wants room; a monster boxed in gets none. Returns the squares crossed.
 */
export function stepUnitAway(
  battlefield: BattlefieldState,
  unitId: string,
  fromId: string,
  maxSteps: number,
): number {
  const unit = battlefield.units[unitId];
  const from = battlefield.units[fromId];
  if (!unit || !from || maxSteps <= 0) return 0;

  const steps: Cell[] = [
    { col: -1, row: -1 },
    { col: 0, row: -1 },
    { col: 1, row: -1 },
    { col: -1, row: 0 },
    { col: 1, row: 0 },
    { col: -1, row: 1 },
    { col: 0, row: 1 },
    { col: 1, row: 1 },
  ];

  let taken = 0;
  while (taken < maxSteps) {
    const distance = chebyshev(unit, from);
    const open: Cell[] = [];
    for (const step of steps) {
      const col = unit.col + step.col;
      const row = unit.row + step.row;
      if (!insideGrid(battlefield, col, row)) continue;
      const occupant = unitAt(battlefield, col, row);
      if (occupant && occupant.id !== unitId) continue;
      const cell = { col, row };
      if (chebyshev(cell, from) <= distance) continue;
      open.push(cell);
    }
    const next = open.sort(
      (a, b) => chebyshev(b, from) - chebyshev(a, from) || a.row - b.row || a.col - b.col,
    )[0];
    if (!next) break;
    unit.col = next.col;
    unit.row = next.row;
    taken += 1;
  }
  return taken;
}

export function unitAt(
  battlefield: BattlefieldState,
  col: number,
  row: number,
): BattlefieldUnit | undefined {
  return Object.values(battlefield.units).find(
    (unit) => !unit.dying && unit.col === col && unit.row === row,
  );
}

export function insideGrid(battlefield: BattlefieldState, col: number, row: number): boolean {
  return col >= 0 && col < battlefield.cols && row >= 0 && row < battlefield.rows;
}

/** A square nothing stands on. */
export function canStandOn(battlefield: BattlefieldState, col: number, row: number): boolean {
  return insideGrid(battlefield, col, row) && !unitAt(battlefield, col, row);
}

/** How far apart two units are, or undefined when either is not on the grid. */
export function distanceBetween(
  battlefield: BattlefieldState,
  a: string,
  b: string,
): number | undefined {
  const from = battlefield.units[a];
  const to = battlefield.units[b];
  return from && to ? chebyshev(from, to) : undefined;
}

export interface ReachCheck {
  /** True when the grid cannot say otherwise, or the target is in range. */
  ok: boolean;
  distance: number;
  range: RangeType;
}

/** Whether the player's weapon can touch this mob from where they stand. */
export function checkPlayerTargetReach(world: World, state: GameState, mobId: MobId): ReachCheck {
  const range = weaponRange(world, state);
  const distance = state.battlefield ? distanceBetween(state.battlefield, PLAYER_UNIT, mobId) : undefined;
  if (distance === undefined) return { ok: true, distance: 0, range };
  return { ok: inWeaponRange(range, distance), distance, range };
}

/* ------------------------------------------------------------- placement */

/** Squares nearest the middle first, so units do not all line up along one wall. */
function middleOut(length: number): number[] {
  const centre = (length - 1) / 2;
  return Array.from({ length }, (_, index) => index).sort(
    (a, b) => Math.abs(a - centre) - Math.abs(b - centre) || a - b,
  );
}

/** Every square, ordered from the given side inwards. */
function edgeOrder(side: EntrySide, cols: number, rows: number): Cell[] {
  const across = middleOut(cols);
  const down = middleOut(rows);
  const cells: Cell[] = [];
  if (side === 'west' || side === 'east') {
    const columns = Array.from({ length: cols }, (_, index) => (side === 'west' ? index : cols - 1 - index));
    for (const col of columns) for (const row of down) cells.push({ col, row });
  } else {
    const lines = Array.from({ length: rows }, (_, index) => (side === 'north' ? index : rows - 1 - index));
    for (const row of lines) for (const col of across) cells.push({ col, row });
  }
  return cells;
}

function freeCell(battlefield: BattlefieldState, cells: Cell[]): Cell | undefined {
  return cells.find((cell) => canStandOn(battlefield, cell.col, cell.row));
}

function place(
  battlefield: BattlefieldState,
  id: string,
  side: BattlefieldUnit['side'],
  cell: Cell,
  move: number,
): void {
  battlefield.units[id] = { id, side, col: cell.col, row: cell.row, move };
}

/** Every square next to one, in a stable order. */
/** Every square exactly `distance` from `from`, middle of the room first. */
function cellsAway(battlefield: BattlefieldState, from: Cell, distance: number): Cell[] {
  const cells: Cell[] = [];
  for (const row of middleOut(battlefield.rows)) {
    for (const col of middleOut(battlefield.cols)) {
      if (chebyshev({ col, row }, from) === distance) cells.push({ col, row });
    }
  }
  return cells;
}

/** Puts the player and every living mob in the room on the grid, and drops the rest. */
function syncUnits(
  world: World,
  state: GameState,
  battlefield: BattlefieldState,
  focus?: MobId,
): void {
  if (!battlefield.units[PLAYER_UNIT]) {
    const near = freeCell(battlefield, edgeOrder(PLAYER_WALL, battlefield.cols, battlefield.rows));
    if (near) place(battlefield, PLAYER_UNIT, 'player', near, playerMove(world, state));
  }

  const live = mobIdsIn(world, state, state.locationId).filter(
    (id) => state.mobs[id]?.alive && !state.mobs[id]?.dormant,
  );
  for (const id of Object.keys(battlefield.units)) {
    const unit = battlefield.units[id];
    // The others fighting here are stood on the board by the server, which also takes them off.
    if (id === PLAYER_UNIT || unit?.side === 'player') continue;
    // A fallen unit held its square for one beat so the blow that felled it could be seen.
    if (!live.includes(id) || unit?.dying) delete battlefield.units[id];
  }

  // A foe opened on in melee starts beside the player; with a ranged weapon in hand, it and the
  // rest hold the far side, as far off as the grid allows.
  const player = battlefield.units[PLAYER_UNIT];
  const range = weaponRange(world, state);
  if (range !== 'missile' && focus && player && live.includes(focus) && !battlefield.units[focus]) {
    const inReach = cellsAway(battlefield, player, 1);
    const beside = freeCell(battlefield, inReach);
    if (beside) place(battlefield, focus, 'monster', beside, mobMove(world.mobs[focus]));
  }

  const far = edgeOrder(MONSTER_WALL, battlefield.cols, battlefield.rows);
  for (const id of live) {
    if (battlefield.units[id]) continue;
    const cell = freeCell(battlefield, far);
    if (!cell) break;
    place(battlefield, id, 'monster', cell, mobMove(world.mobs[id]));
  }
}

/**
 * The grid for this fight, made on the first blow: the player against the left
 * wall, the monsters against the right, whatever door the room has. `focus` is
 * the foe the fight opened on, which starts in reach of the player.
 *
 * The grid is left standing when a fight ends, so it may already be here; `resetBattlefield`
 * squares it when a new fight opens, or the new one would begin wherever the last one stopped.
 */
export function ensureBattlefield(world: World, state: GameState, focus?: MobId): BattlefieldState {
  // A save made under an older grid would otherwise keep drawing its own shape.
  const stored = state.battlefield;
  if (stored && (stored.cols !== BATTLEFIELD_COLS || stored.rows !== BATTLEFIELD_ROWS)) {
    state.battlefield = undefined;
  }
  const battlefield = (state.battlefield ??= {
    cols: BATTLEFIELD_COLS,
    rows: BATTLEFIELD_ROWS,
    terrain: terrainOf(world, state),
    units: {},
    beat: 0,
  });
  // A grid standing empty has been squared for a new fight, so its opening foe starts in reach.
  const squared = Object.keys(battlefield.units).length === 0;
  syncUnits(world, state, battlefield, squared ? focus : undefined);
  return battlefield;
}

/**
 * An ambush sets its own ground: the foe is caught in the middle. In melee the
 * attacker is beside it; with a missile weapon, mid-way along the top or bottom.
 */
export function stageAmbush(world: World, state: GameState, focus: MobId, ranged: boolean): void {
  resetBattlefield(state);
  const battlefield = ensureBattlefield(world, state, focus);
  const player = battlefield.units[PLAYER_UNIT];
  const foe = battlefield.units[focus];
  if (!player || !foe) return;
  const col = Math.floor((battlefield.cols - 1) / 2);
  const row = Math.floor((battlefield.rows - 1) / 2);
  delete battlefield.units[PLAYER_UNIT];
  delete battlefield.units[focus];
  // Outwards from the middle, to the first square anyone can stand on.
  const nearest = (to: Cell) =>
    Array.from({ length: battlefield.rows }, (_, r) => Array.from({ length: battlefield.cols }, (_, c) => ({ col: c, row: r })))
      .flat()
      .sort((a, b) => Math.hypot(a.col - to.col, a.row - to.row) - Math.hypot(b.col - to.col, b.row - to.row));
  const middle = freeCell(battlefield, nearest({ col, row }))!;
  place(battlefield, focus, 'monster', middle, foe.move);
  const edge = state.seed % 2 === 0 ? 0 : battlefield.rows - 1;
  const spot = ranged
    ? freeCell(battlefield, nearest({ col, row: edge }))
    : freeCell(battlefield, cellsAway(battlefield, battlefield.units[focus]!, 1));
  if (spot) place(battlefield, PLAYER_UNIT, 'player', spot, player.move);
}

/** Squares a grid left standing from the last fight, so the next one opens on clean ground. */
export function resetBattlefield(state: GameState): void {
  const battlefield = state.battlefield;
  if (!battlefield) return;
  battlefield.units = {};
  battlefield.beat = 0;
  delete battlefield.spent;
}

/**
 * Opens a fight on the grid. If the grid is already open with a remaining living mob on it,
 * preserves all current unit positions so initiating a melee or ranged attack does not reset the board.
 */
export function beginBattlefield(world: World, state: GameState, focus?: MobId): BattlefieldState {
  if (state.battlefield?.spent) {
    const hasRemainingMob =
      (focus !== undefined && Boolean(state.battlefield.units[focus])) ||
      Object.values(state.battlefield.units).some(
        (unit) => unit.side === 'monster' && !unit.dying && state.mobs[unit.id]?.alive,
      );
    if (hasRemainingMob) {
      delete state.battlefield.spent;
      for (const unit of Object.values(state.battlefield.units)) {
        unit.move = unit.side === 'player' ? playerMove(world, state) : mobMove(world.mobs[unit.id]);
      }
      return ensureBattlefield(world, state, focus);
    }
    resetBattlefield(state);
  }
  return ensureBattlefield(world, state, focus);
}

/** One beat of a fight: new units arrive, the fallen go, and every Move is whole again. */
export function refreshBeatBattlefield(world: World, state: GameState): BattlefieldState | undefined {
  const battlefield = state.battlefield;
  if (!battlefield) return undefined;
  battlefield.beat += 1;
  syncUnits(world, state, battlefield);
  for (const unit of Object.values(battlefield.units)) {
    unit.move = unit.side === 'player' ? playerMove(world, state) : mobMove(world.mobs[unit.id]);
  }
  return battlefield;
}

/**
 * A fallen unit gives up its square at once, so nothing has to walk around a body, but its
 * token stays on the board until the next beat so the blow that felled it can be drawn.
 */
export function removeBattlefieldUnit(state: GameState, id: string): void {
  const unit = state.battlefield?.units[id];
  if (unit) unit.dying = true;
}

/** A hostile/engaged monster still fighting on the grid. Non-hostile bystanders do not lock the grid open. */
export function enemiesOnField(state: GameState): boolean {
  return Object.values(state.battlefield?.units ?? {}).some(
    (unit) =>
      unit.side === 'monster' &&
      !unit.dying &&
      state.mobs[unit.id]?.alive &&
      !state.mobs[unit.id]?.dormant &&
      Boolean(state.mobs[unit.id]?.engaged),
  );
}

/** A living monster remains on the grid, whether or not it is currently fighting. */
export function livingMobsOnField(state: GameState): boolean {
  return Object.values(state.battlefield?.units ?? {}).some(
    (unit) =>
      unit.side === 'monster' &&
      !unit.dying &&
      state.mobs[unit.id]?.alive &&
      !state.mobs[unit.id]?.dormant,
  );
}

/**
 * Whoever is last to leave the grid takes what still lies on it. Returns what was
 * gathered; nothing while somebody else in the room still has their grid open.
 */
export function collectLoot(world: World, state: GameState): string[] {
  if (!state.battlefield || state.boardShared) return [];
  const pile = state.ground[state.locationId] ?? [];
  if (pile.length === 0) return [];
  delete state.ground[state.locationId];
  return pile.map((lying) => {
    const item = world.items[lying.itemId];
    if (item?.coins) addItem(state.character, COINS, item.coins * lying.qty);
    else addItem(state.character, lying.itemId, lying.qty);
    const name = item?.name ?? lying.itemId;
    return lying.qty > 1 ? `${name} x${lying.qty}` : name;
  });
}

/** The player shuts the grid. Refused while a living monster remains on it. */
export function closeBoard(world: World, state: GameState): { closed: boolean; taken: string[] } {
  if (!state.battlefield || livingMobsOnField(state)) return { closed: false, taken: [] };
  const taken = collectLoot(world, state);
  clearBattlefield(state);
  return { closed: true, taken };
}

/** The fight is over: the grid goes with it. */
export function clearBattlefield(state: GameState): void {
  delete state.battlefield;
}

/** Cross the grid, spending Move for the distance during active combat. Free & unlimited when no enemy is hostile/engaged after a fight. */
export function moveUnit(state: GameState, id: string, col: number, row: number): boolean {
  const battlefield = state.battlefield;
  const unit = battlefield?.units[id];
  if (!battlefield || !unit) return false;
  if (unit.col === col && unit.row === row) return false;
  if (!canStandOn(battlefield, col, row)) return false;
  const freeMove = unit.side === 'player' && Boolean(battlefield.spent) && !enemiesOnField(state);
  const cost = chebyshev(unit, { col, row });
  if (!freeMove && cost > unit.move) return false;
  unit.col = col;
  unit.row = row;
  if (!freeMove) unit.move -= cost;
  return true;
}

