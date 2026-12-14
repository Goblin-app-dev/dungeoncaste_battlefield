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
 * The plate each ground is drawn on, from `battlefield_map_assignments`: one image
 * per terrain, laid under the squares while a fight runs. The plates are pencil on
 * white paper, so the board inverts them and the paper becomes the dark ground.
 */
export const TERRAIN_PLATES: Record<TerrainId, string> = {
  hall: '/images/battlefield/hall.jpg',
  dungeon: '/images/battlefield/dungeon-grid.jpg',
  cave: '/images/battlefield/cave.jpg',
  street: '/images/battlefield/street.jpg',
  forest: '/images/battlefield/forest.jpg',
  ruins: '/images/battlefield/ruins.jpg',
  canyon: '/images/battlefield/canyon.jpg',
  desert: '/images/battlefield/desert.jpg',
  snow: '/images/battlefield/snow.jpg',
  water: '/images/battlefield/water.jpg',
};

/** The plate for a ground; a field saved before plates existed falls back to the hall. */
export function plateFor(terrain: TerrainId | undefined): string {
  return TERRAIN_PLATES[terrain ?? 'hall'];
}
