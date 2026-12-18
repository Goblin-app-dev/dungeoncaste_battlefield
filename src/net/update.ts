import { insideKey } from '../models/world';
import type { GameState, LogEntry, World } from '../models/types';
import type { ServerMessage } from './protocol';

const LOG_LIMIT = 400;

/**
 * What a page holds once an update has come: the server's state, with what only the page has kept.
 *
 * After the first frame the server sends only the room's monsters, objects and
 * ground, so those are merged into what the page already has rather than
 * replacing the world.
 */
export function afterUpdate(
  world: World,
  held: GameState,
  message: Extract<ServerMessage, { type: 'update' }>,
): GameState {
  const log: LogEntry[] = message.fresh ? message.log : [...held.log, ...message.log];
  // A fresh state is the server's own, so nothing held from before belongs to it.
  const newCards = [...(message.fresh ? [] : (held.newCards ?? [])), ...(message.state.newCards ?? [])];
  if (message.fresh) {
    return { ...message.state, newCards, log: log.slice(-LOG_LIMIT) };
  }

  const room = message.state.locationId;
  // The room's floor and containers arrive whole, so an emptied pile must not linger.
  const ground = { ...held.ground };
  delete ground[room];
  for (const id of world.locations[room]?.objects ?? []) delete ground[insideKey(id)];
  Object.assign(ground, message.state.ground);

  return {
    ...message.state,
    mobs: message.state.mobs,
    objectStates: { ...held.objectStates, ...message.state.objectStates },
    ground,
    newCards,
    log: log.slice(-LOG_LIMIT),
  };
}
