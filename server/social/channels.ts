/**
 * Adapted from RanvierMUD/core (MIT, Copyright (c) Shawn Biddle and contributors).
 * See THIRD_PARTY_NOTICES.md.
 */
import type { Player, Realm } from '../realm';

/** Who hears a message, the sender left out. A reason in words if it can reach nobody. */
export type Audience = (realm: Realm, sender: Player, target?: Player) => Player[] | string;

export const roomAudience: Audience = (realm, sender) =>
  realm.inRoom(sender.state.locationId).filter((player) => player !== sender);

export const worldAudience: Audience = (realm, sender) =>
  [...realm.players.values()].filter((player) => player !== sender);

export const privateAudience: Audience = (_realm, _sender, target) => (target ? [target] : []);

export interface Channel {
  name: string;
  /** Other words for it. Punctuation needs no space after it. */
  aliases: string[];
  description: string;
  audience: Audience;
  /** The first word names who it is for. */
  direct?: boolean;
  /** Can be turned off. Its name alone does that, as in ROM. */
  optional?: boolean;
  toSender: (message: string, sender: Player, target?: Player) => string;
  toOthers: (message: string, sender: Player) => string;
}

export class ChannelManager {
  private readonly names = new Map<string, Channel>();
  readonly all: Channel[] = [];

  add(channel: Channel): void {
    this.all.push(channel);
    for (const name of [channel.name, ...channel.aliases]) this.names.set(name, channel);
  }

  /** The name, an alias, or three letters or more of the name. */
  find(word: string): Channel | undefined {
    return (
      this.names.get(word) ??
      (word.length >= 3 ? this.all.find((channel) => channel.name.startsWith(word)) : undefined)
    );
  }
}

export function isOff(player: Player, channel: Channel): boolean {
  return player.quiet.includes(channel.name);
}

export function setChannel(realm: Realm, player: Player, channel: Channel, on: boolean): void {
  player.quiet = player.quiet.filter((name) => name !== channel.name);
  if (!on) player.quiet.push(channel.name);
  realm.tell(player, `The ${channel.name} channel is ${on ? 'on' : 'off'}.`, 'system');
}

export function speak(
  realm: Realm,
  channel: Channel,
  sender: Player,
  message: string,
  target?: Player,
): void {
  if (sender.muted) return realm.tell(sender, 'You have been muted. Nobody will hear you.', 'system');
  const audience = channel.audience(realm, sender, target);
  if (typeof audience === 'string') return realm.tell(sender, audience, 'system');
  const deaf = target && realm.deaf(target, sender);
  if (deaf) return realm.tell(sender, deaf, 'system');
  const heard = audience.filter((player) => !realm.deaf(player, sender));
  if (target && isOff(target, channel)) {
    return realm.tell(sender, `${target.name} is not listening to tells.`, 'system');
  }
  // Whoever speaks wants to hear the answer.
  if (isOff(sender, channel)) setChannel(realm, sender, channel, true);

  realm.tell(sender, channel.toSender(message, sender, target), 'chat');
  for (const player of heard) {
    if (!isOff(player, channel)) realm.tell(player, channel.toOthers(message, sender), 'chat');
  }
  if (target) target.lastTell = sender.name;
  if (target && !target.send) {
    realm.tell(sender, `${target.name} has lost their connection and may not see it.`, 'system');
  }
}
