/** One piece of ground loot as the grid draws it: the square it lies on, and its style there. */
export interface LootSpot {
  col: number;
  row: number;
  left: string;
  top: string;
  width: string;
  height: string;
}

/**
 * Where each piece of ground loot lies: the empty squares nearest the middle of the grid,
 * one item to a square, so none overlap. A mirrored grid draws the columns the other way round.
 */
export function lootSpots(
  cols: number,
  rows: number,
  count: number,
  taken: (col: number, row: number) => boolean,
  mirrored: boolean,
): LootSpot[] {
  const across = (col: number) => (mirrored ? cols - 1 - col : col);
  const midCol = (cols - 1) / 2;
  const midRow = (rows - 1) / 2;
  const free: { col: number; row: number; d: number }[] = [];
  for (let col = 0; col < cols; col += 1) {
    for (let row = 0; row < rows; row += 1) {
      if (!taken(col, row)) free.push({ col, row, d: (col - midCol) ** 2 + (row - midRow) ** 2 });
    }
  }
  free.sort((a, b) => a.d - b.d || a.row - b.row || a.col - b.col);
  return free.slice(0, count).map(({ col, row }) => ({
    col,
    row,
    left: `${(across(col) / cols) * 100}%`,
    top: `${(row / rows) * 100}%`,
    width: `${100 / cols}%`,
    height: `${100 / rows}%`,
  }));
}
