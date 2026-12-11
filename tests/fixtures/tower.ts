import { createGame, type CreateGameOptions, type Game } from '@/engine/game';

/** A game that begins at the watchtower's door instead of in the city. */
export function towerGame(options: CreateGameOptions = {}): Game {
  return createGame({ startAt: 'gatehouse', ...options });
}
