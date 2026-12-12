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
