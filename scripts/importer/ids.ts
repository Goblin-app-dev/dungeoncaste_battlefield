/** The game's id for something an area file numbers. */
export function slugId(areaId: string, vnum: string): string {
  return `${areaId}-${vnum}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
}
