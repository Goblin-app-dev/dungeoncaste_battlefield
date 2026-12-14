import { casteTitle } from '../../src/models/caste';
import { joinList } from '../../src/engine/describe';
import { longLookOf, shortLookOf } from '../../src/engine/looks';
import { shownName } from '../names';
import type { Player, Realm } from '../realm';
import {
  ChannelManager,
  isOff,
  privateAudience,
  roomAudience,
  setChannel,
  speak,
  worldAudience,
} from './channels';

import { guild, guildAudience, guildOf } from './guilds';
import { assist, follow, group, partyAudience, rescue, split } from './groups';
import { resolveTarget } from '../../src/engine/keywords';
import { itemToTarget } from '../../src/engine/targets';
import { give, trade } from './trade';

export const channels = new ChannelManager();

const quoted = (message: string) => `“${message}”`;

channels.add({
  name: 'say',
  aliases: ["'", '"'],
  description: 'to everyone in the room',
  audience: roomAudience,
  toSender: (message) => `You say, ${quoted(message)}`,
  toOthers: (message, sender) => `${sender.name} says, ${quoted(message)}`,
});
channels.add({
  name: 'emote',
  aliases: [':', 'em', 'me'],
  description: 'to act something out: emote bows',
  audience: roomAudience,
  toSender: (message, sender) => `${sender.name} ${message}`,
  toOthers: (message, sender) => `${sender.name} ${message}`,
});
channels.add({
  name: 'tell',
  aliases: ['t', 'whisper'],
  description: 'to one person anywhere: tell ann hello',
  audience: privateAudience,
  direct: true,
  optional: true,
  toSender: (message, _, target) => `You tell ${target!.name}, ${quoted(message)}`,
  toOthers: (message, sender) => `${sender.name} tells you, ${quoted(message)}`,
});
channels.add({
  name: 'gossip',
  aliases: ['chat', '.'],
  description: 'to everyone playing',
  audience: worldAudience,
  optional: true,
  toSender: (message) => `You gossip, ${quoted(message)}`,
  toOthers: (message, sender) => `${sender.name} gossips, ${quoted(message)}`,
});

channels.add({
  name: 'gtell',
  aliases: ['gt', 'gsay', 'gchat'],
  description: 'to your group',
  audience: partyAudience,
  toSender: (message) => `You tell the group, ${quoted(message)}`,
  toOthers: (message, sender) => `${sender.name} tells the group, ${quoted(message)}`,
});

channels.add({
  name: 'guildtell',
  aliases: ['gu', 'gc', 'guildchat'],
  description: 'to your guild',
  audience: guildAudience,
  optional: true,
  toSender: (message) => `You tell the guild, ${quoted(message)}`,
  toOthers: (message, sender) => `${sender.name} tells the guild, ${quoted(message)}`,
});

type Handler = (realm: Realm, player: Player, rest: string) => boolean | void;

/** Commands about other people. One that returns false leaves the words to the engine. */
const HANDLERS = new Map<string, Handler>(Object.entries({
  who: (realm, player) => {
    const names = [...realm.players.values()].map((other) => {
      const company = guildOf(realm, other.name)?.name;
      const { level } = other.state.character;
      return `${other.name} (level ${level}, ${casteTitle(other.state.character)}${company ? `, ${company}` : ''}${other.send ? '' : ', connection lost'})`;
    });
    realm.tell(player, `${names.length} playing: ${joinList(names)}.`, 'system');
  },

  reply: (realm, player, rest) => {
    const to = player.lastTell;
    if (!to) return realm.tell(player, 'Nobody has told you anything yet.', 'system');
    talk(realm, player, 'tell', `${to} ${rest}`);
  },

  channels: (realm, player, rest) => {
    const [name = '', setting] = rest.toLowerCase().split(/\s+/);
    const channel = name ? channels.find(name) : undefined;
    if (channel?.optional) {
      return setChannel(realm, player, channel, setting ? setting !== 'off' : isOff(player, channel));
    }
    if (name) {
      return realm.tell(
        player,
        channel ? `The ${channel.name} channel is always on.` : `There is no ${name} channel.`,
        'system',
      );
    }
    const list = channels.all.map(
      (each) => `${each.name}, ${each.description}${isOff(player, each) ? ' (off)' : ''}`,
    );
    realm.tell(player, `Channels: ${list.join('; ')}. Turn one off or on with: channels gossip off.`, 'system');
  },

  ignore: (realm, player, rest) => {
    const name = rest.trim();
    const shown = player.ignored.map(shownName);
    if (!name) return realm.tell(player, shown.length > 0 ? `You are ignoring ${joinList(shown)}.` : 'You are ignoring nobody.', 'system');
    const found = realm.find(name);
    const key = (typeof found === 'string' ? name : found.name).toLowerCase();
    if (!realm.has(key)) return realm.tell(player, `There is nobody called ${name}.`, 'system');
    if (key === player.name.toLowerCase()) return realm.tell(player, 'You try not to listen to yourself.', 'system');
    if (!player.ignored.includes(key)) player.ignored.push(key);
    // What they have asked already goes too.
    for (const offer of player.offers.filter((each) => each.from.toLowerCase() === key)) {
      realm.setOffers(player, player.offers.filter((each) => each !== offer));
      offer.decline();
    }
    realm.tell(player, `You hear nothing more from ${shownName(key)}. To undo it, type: unignore ${key}`, 'system');
  },
  unignore: (realm, player, rest) => {
    const key = rest.trim().toLowerCase();
    const known = player.ignored.includes(key);
    player.ignored = player.ignored.filter((each) => each !== key);
    realm.tell(player, known ? `You will hear ${rest.trim()} again.` : 'You are not ignoring anyone of that name.', 'system');
  },
  give,
  trade,

  guild,
  group,
  follow,
  assist,
  rescue,
  split,
  recruit: (realm, player, rest) => realm.synthetics.recruit(realm, player, rest),
  dismiss: (realm, player, rest) => realm.synthetics.dismiss(realm, player, rest),
  barter: (realm, player, rest) => realm.synthetics.barter(realm, player, rest),
  invite: (realm, player, rest) => group(realm, player, `invite ${rest}`),
  accept: (realm, player, rest) => realm.answer(player, true, rest),
  decline: (realm, player, rest) => realm.answer(player, false, rest),

  consider: (realm, player, rest) => {
    const word = rest.toLowerCase();
    const other = realm.beingsIn(player.state.locationId).find((each) => each.name.toLowerCase() === word);
    // Anything else is for the engine to weigh.
    if (!other) return false;
    if (other === player) return realm.tell(player, 'You think about as well of yourself as usual.');
    const { level, hp } = other.state.character;
    const apart = level - player.state.character.level;
    const than = apart === 0 ? 'the same as you' : `${Math.abs(apart)} ${apart > 0 ? 'above' : 'below'} you`;
    realm.tell(player, `${other.name} is level ${level}, ${than}, with ${hp.current} of ${hp.max} health. ${other.bot ? `Type recruit ${other.name} to fight beside them.` : 'Players do not fight one another.'}`);
  },

  look: (realm, player, rest) => lookAt(realm, player, rest),
  examine: (realm, player, rest) => lookAt(realm, player, rest),
  glance: (realm, player, rest) => lookAt(realm, player, rest, true),
} satisfies Record<string, Handler>));

const SHORT = new Map([
  ['l', 'look'],
  ['x', 'examine'],
  ['exa', 'examine'],
  ['gl', 'glance'],
  ['rep', 'reply'],
  ['channel', 'channels'],
  ['gr', 'group'],
  ['party', 'group'],
  ['clan', 'guild'],
  ['fol', 'follow'],
  ['block', 'ignore'],
  ['unblock', 'unignore'],
]);

/** LOOK ANN: only for someone in the room, so things keep their names. */
function lookAt(realm: Realm, player: Player, rest: string, short = false): boolean {
  const word = rest.replace(/^at /i, '').toLowerCase();
  const other = realm
    .beingsIn(player.state.locationId)
    .find((each) => each.name.toLowerCase() === word);
  if (!other) return false;
  const { character } = other.state;
  realm.tell(player, short ? shortLookOf(character) : longLookOf(realm.world, character));
  // A glance goes unnoticed, so tapping portraits bothers nobody.
  if (other !== player && !short && !realm.deaf(other, player)) realm.tell(other, `${player.name} looks at you.`);
  return true;
}

function talk(realm: Realm, player: Player, word: string, rest: string): boolean {
  const channel = channels.find(word);
  if (!channel) return false;
  let message = rest;
  let target: Player | undefined;
  if (channel.direct && rest) {
    const [name = '', ...words] = rest.split(/\s+/);
    const found = realm.find(name);
    if (typeof found === 'string') {
      realm.tell(player, found, 'system');
      return true;
    }
    target = found;
    message = words.join(' ');
  }
  if (message) {
    if (target === player) realm.tell(player, 'You mutter to yourself.');
    else speak(realm, channel, player, message, target);
  } else if (channel.optional && !channel.direct) {
    setChannel(realm, player, channel, isOff(player, channel));
  } else {
    realm.tell(player, `${channel.name}: ${channel.description}.`, 'system');
  }
  return true;
}

/** True when the command was about other people and has been dealt with. */
function boundTransferBlocked(realm: Realm, player: Player, said: string, rest: string): boolean {
  if (!['drop', 'discard', 'sell', 'put', 'stow'].includes(said) || !rest) return false;
  const boundEntries = player.state.character.inventory.filter((entry) => entry.outcasteBound);
  if (boundEntries.length === 0) return false;
  const items = boundEntries.flatMap((entry) => realm.world.items[entry.itemId] ?? []);
  const clean = rest.replace(/^(?:the|my|an?|\d+)\s+/i, '').replace(/\s+(?:in|into|inside)\s+.+$/i, '').trim();
  const match = resolveTarget(clean, items.map((each) => itemToTarget(each)));
  if (match.status !== 'match') return false;
  realm.tell(player, 'Outcaste-bound items can only be kept in your personal vault or destroyed.', 'system');
  return true;
}

export function social(realm: Realm, player: Player, input: string): boolean {
  // 'hello and :bows need no space.
  const [, mark, word = '', rest = ''] = /^(?:(['":.])|(\S+))\s*(.*)$/s.exec(input) ?? [];
  const said = (mark ?? word).toLowerCase();
  if (boundTransferBlocked(realm, player, said, rest.trim())) return true;
  const handler = HANDLERS.get(SHORT.get(said) ?? said);
  if (handler) return handler(realm, player, rest.trim()) !== false;
  return talk(realm, player, said, rest.trim());
}

/** Every word dealt with here, so that help can be held to all of them. */
export const SOCIAL_WORDS = [...HANDLERS.keys(), ...channels.all.map((channel) => channel.name)];
