import type { GameState, LogEntry } from '../models/types';
import type { ServerMessage } from './protocol';

const LOG_LIMIT = 400;

/** What a page holds once an update has come: the server's state, with what only the page has kept. */
export function afterUpdate(held: GameState, message: Extract<ServerMessage, { type: 'update' }>): GameState {
  const log: LogEntry[] = message.fresh ? message.log : [...held.log, ...message.log];
  // A fresh state is the server's own, so nothing held from before belongs to it.
  const newCards = [...(message.fresh ? [] : (held.newCards ?? [])), ...(message.state.newCards ?? [])];
  return { ...message.state, newCards, log: log.slice(-LOG_LIMIT) };
}
