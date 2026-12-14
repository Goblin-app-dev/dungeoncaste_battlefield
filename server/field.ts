import { playerSpirit } from '../src/engine/combat';
import { maxSpirit } from '../src/models/rework';
import { BATTLEFIELD_COLS, BATTLEFIELD_ROWS, PLAYER_UNIT, unitAt } from '../src/engine/battlefield';
import type { BattlefieldState, LocationId } from '../src/models/types';
import type { Player } from './realm';

/**
 * One field to a room. Each player's board holds themselves as `player`; here the
 * monsters are kept where everyone sees the same, and the others are stood on it
 * under their names, on the squares their own boards have them.
 */
export class Fields {
  private monsters = new Map<LocationId, Map<string, { col: number; row: number }>>();

  /** Puts the room's monsters where the others have them, before this player acts on them. */
  takeUp(room: LocationId, board: BattlefieldState): void {
    const kept = this.monsters.get(room);
    if (!kept) return;
    for (const unit of Object.values(board.units)) {
      const at = unit.side === 'monster' ? kept.get(unit.id) : undefined;
      if (at) Object.assign(unit, at);
    }
  }

  /** Keeps where the monsters ended up. A room with none left forgets. */
  putDown(room: LocationId, board: BattlefieldState): void {
    const standing = Object.values(board.units).filter((unit) => unit.side === 'monster' && !unit.dying);
    if (standing.length === 0) this.monsters.delete(room);
    else this.monsters.set(room, new Map(standing.map((unit) => [unit.id, { col: unit.col, row: unit.row }])));
  }

  /** Stands `others` on `player`'s board, and takes off anyone no longer among them. */
  seat(player: Player, others: Player[]): void {
    const board = player.state.battlefield;
    if (!board) return;
    for (const unit of Object.values(board.units)) {
      if (unit.side === 'player' && unit.id !== PLAYER_UNIT) delete board.units[unit.id];
    }
    for (const other of others) {
      // Someone without a square of their own yet starts on the players' wall.
      const own = other.state.battlefield?.units[PLAYER_UNIT];
      const free = own && !unitAt(board, own.col, own.row) ? own : freeSquare(board);
      if (!free) continue;
      board.units[other.name] = {
        id: other.name,
        side: 'player',
        col: free.col,
        row: free.row,
        move: own?.move ?? 0,
        portrait: other.state.character.portrait,
        health: other.state.character.hp.current / Math.max(1, other.state.character.hp.max),
        spirit: playerSpirit(other.state) / maxSpirit(other.state.character),
      };
    }
  }

  /** Two people never share a square: the one arriving steps to a free one. */
  makeRoom(player: Player, others: Player[]): void {
    const board = player.state.battlefield;
    const me = board?.units[PLAYER_UNIT];
    if (!board || !me) return;
    const taken = others.some((other) => {
      const at = other.state.battlefield?.units[PLAYER_UNIT];
      return at && at.col === me.col && at.row === me.row;
    });
    if (!taken) return;
    for (const other of others) {
      const at = other.state.battlefield?.units[PLAYER_UNIT];
      if (at) board.units[other.name] = { id: other.name, side: 'player', col: at.col, row: at.row, move: at.move };
    }
    const free = freeSquare(board);
    if (free) Object.assign(me, free);
  }
}

/** The first empty square from the players' wall, middle rows first. */
function freeSquare(board: BattlefieldState): { col: number; row: number } | undefined {
  const rows = [2, 3, 1, 4, 0, 5].filter((row) => row < BATTLEFIELD_ROWS);
  for (let col = 0; col < BATTLEFIELD_COLS; col += 1) {
    for (const row of rows) if (!unitAt(board, col, row)) return { col, row };
  }
  return undefined;
}
