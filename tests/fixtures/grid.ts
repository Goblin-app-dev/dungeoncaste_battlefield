import {
  PLAYER_UNIT,
  chebyshev,
  getLegalMoveSquares,
  inWeaponRange,
  moveUnit,
  weaponRange,
} from '@/engine/battlefield';
import type { GameState, World } from '@/models/types';

/**
 * Headless tests do not drag units about, so this plays the move a careful player
 * would make before a beat: to a square the weapon reaches the foe from, spending
 * Move the way the grid charges for it. A cornered archer walks out of the corner
 * rather than standing there with a bow it cannot use.
 */
export function stepPlayerTowardTarget(world: World, state: GameState): void {
  const battlefield = state.battlefield;
  if (!battlefield) return;
  const player = battlefield.units[PLAYER_UNIT];
  if (!player || (player.move ?? 0) <= 0) return;

  const foes = Object.values(battlefield.units).filter((unit) => unit.side === 'monster');
  const target =
    (state.combatTarget ? battlefield.units[state.combatTarget] : undefined) ??
    foes.sort((one, other) => chebyshev(player, one) - chebyshev(player, other))[0];
  if (!target) return;

  const range = weaponRange(world, state);
  if (inWeaponRange(range, chebyshev(player, target))) return;

  const pick = getLegalMoveSquares(battlefield, PLAYER_UNIT)
    .filter((cell) => inWeaponRange(range, chebyshev(cell, target)))
    .sort((one, other) => chebyshev(one, target) - chebyshev(other, target))[0];
  if (pick) moveUnit(state, PLAYER_UNIT, pick.col, pick.row);
}
