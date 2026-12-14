import { createGame, type CreateGameOptions, type Game } from '@/engine/game';
import { worldInput } from '@/data/world';
import { defineWorld } from '@/models/world';
import { watchtower } from './old-watchtower';

const { level, levels, title, terrain, rooms } = watchtower;
const old = new Map(rooms.map((room) => [room.id, { level, levels, area: title, ...(terrain ? { terrain } : {}), ...room }]));
// Traps and locks are as hard as their area's level, so the things in the tower keep the old one.
const things = new Set(watchtower.objects.map((object) => object.id));
export const towerWorld = defineWorld({
  ...worldInput,
  locations: worldInput.locations.map((room) => old.get(room.id) ?? room),
  objects: worldInput.objects.map((object) => (things.has(object.id) ? { ...object, level } : object)),
});

/** A game that begins at the watchtower's door instead of in the city, in the tower as it first stood. */
export function towerGame(options: CreateGameOptions = {}): Game {
  return createGame({ world: options.world ?? towerWorld, startAt: 'gatehouse', ...options });
}
