import {
  PLAYER_UNIT,
  chebyshev,
  getLegalMoveSquares,
  inWeaponRange,
  moveUnit,
  weaponRange,
} from '@/engine/battlefield';
import { weaponDamage } from '@/models/gear';
import type { GameState, ItemDefinition, World } from '@/models/types';

/** What a weapon does on average, or nothing for an empty hand. */
const blow = (item?: ItemDefinition) => {
  if (!item) return 0;
  const [low, high] = item.damage ?? weaponDamage(item.level ?? 1);
  return (low + high) / 2;
};

/**
 * Headless tests do not drag units about, so this plays the move a careful player
 * would make before a beat: to a square the weapon reaches the foe from, spending
 * Move the way the grid charges for it. A cornered archer walks out of the corner
 * rather than standing there with a bow it cannot use, but one with a better blade
 * stands its ground, and the game draws the blade for it.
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
  const { readied, equipment } = state.character;
  if (readied && blow(world.items[equipment.weapon ?? '']) > blow(world.items[equipment.ranged ?? ''])) return;

  const pick = getLegalMoveSquares(battlefield, PLAYER_UNIT)
    .filter((cell) => inWeaponRange(range, chebyshev(cell, target)))
    .sort((one, other) => chebyshev(one, target) - chebyshev(other, target))[0];
  if (pick) moveUnit(state, PLAYER_UNIT, pick.col, pick.row);
}
