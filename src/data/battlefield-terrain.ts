import type { TerrainId } from '../models/types';

/**
 * The ten battlemap plates, named the way a player would say the ground. A fight
 * is drawn on its area's plate; a room may say otherwise, which is how a cave
 * under a hall or a shrine in a graveyard gets its own.
 */
export const TERRAIN_LABELS: Record<TerrainId, string> = {
  hall: 'flagstones between pillars',
  dungeon: 'cold dungeon stone',
  cave: 'damp cave floor',
  street: 'cobbles',
  forest: 'leaf litter and roots',
  ruins: 'broken stone',
  canyon: 'dry rock',
  desert: 'sand',
  snow: 'trodden snow',
  water: 'wet shore',
};

/**
 * The plate each ground is drawn on, from `docs/archive/battlefield-map-assignments.txt`: one image
 * per terrain, laid under the squares while a fight runs. The plates are pencil on
 * white paper; the -dark copies are the same plates inverted, so the paper is the dark ground.
 */
export const TERRAIN_PLATES: Record<TerrainId, string> = {
  hall: '/images/battlefield/hall-dark.webp',
  dungeon: '/images/battlefield/dungeon-grid-dark.webp',
  cave: '/images/battlefield/cave-dark.webp',
  street: '/images/battlefield/street-dark.webp',
  forest: '/images/battlefield/forest-dark.webp',
  ruins: '/images/battlefield/ruins-grid-dark.webp',
  canyon: '/images/battlefield/canyon-dark.webp',
  desert: '/images/battlefield/desert-dark.webp',
  snow: '/images/battlefield/snow-dark.webp',
  water: '/images/battlefield/water-dark.webp',
};

/** The plate for a ground; a field saved before plates existed falls back to the hall. */
export function plateFor(terrain: TerrainId | undefined): string {
  return TERRAIN_PLATES[terrain ?? 'hall'];
}

/**
 * Plates with tiles drawn on them, ten by six where the squares are: the picture's size, then
 * the left, top, width and height of those tiles in it. What lies outside them stands round the grid.
 */
const FITS: Record<string, [number, number, number, number, number, number]> = {
  '/images/battlefield/hall-dark.webp': [1280, 800, 74.5, 63.5, 1130, 676.5],
  '/images/battlefield/dungeon-grid-dark.webp': [884, 566, 42, 43, 800, 480],
  '/images/battlefield/ruins-grid-dark.webp': [808, 514, 84, 66, 640, 384],
};

/** How to lay a tiled plate so its tiles are the squares: shares of the grid's own width and height. */
export function fitFor(plate: string): { left: number; top: number; width: number; height: number } | undefined {
  const fit = FITS[plate];
  if (!fit) return undefined;
  const [width, height, x, y, across, down] = fit;
  return { left: -x / across, top: -y / down, width: width / across, height: height / down };
}
