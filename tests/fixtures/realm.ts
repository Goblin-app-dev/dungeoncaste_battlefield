import type { ServerMessage } from '@/net/protocol';
import type { Realm } from '../../server/realm';

/** A player whose browser is a list of what it was sent. */
export function enter(realm: Realm, name: string, room?: string) {
  const got: ServerMessage[] = [];
  const send = (message: ServerMessage) => void got.push(message);
  const player = realm.join(name, send);
  if (typeof player === 'string') throw new Error(player);
  player.state.seed = name.length * 7919;
  if (room) player.state.locationId = room;
  return {
    player,
    got,
    send,
    does: (input: string) => realm.command(player, input),
    said: () => player.state.log.map((entry) => entry.text).join('\n'),
    /** The last line they were shown. */
    last: () => player.state.log.at(-1)?.text ?? '',
  };
}

/** What a server would write down. */
export const saveAndLoad = (realm: Realm) => JSON.parse(JSON.stringify(realm.toFile())) as ReturnType<Realm['toFile']>;
