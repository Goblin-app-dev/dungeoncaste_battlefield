import { move, movement, tellerHere, vaultText, type Vault } from '../../src/engine/bank';
import type { Player, Realm } from '../realm';
import type { Audience } from './channels';

/**
 * Lasting companies, kept by name so that people need not be playing to belong.
 * The shape is the one clans in ROM and SMAUG share; none of their code is used.
 */

export type GuildRank = 'leader' | 'officer' | 'member';

/** Money and things the members share. */
export interface GuildBank extends Vault {
  /** The least rank that may take each out. Anyone may put in and look. */
  access: { money: GuildRank; items: GuildRank };
  /** The latest movements, oldest first. */
  log: { when: string; who: string; what: string }[];
}

export interface Guild {
  name: string;
  bank?: GuildBank;
  /** Message of the day. */
  motd: string;
  members: { name: string; rank: GuildRank }[];
}

const GUILD_NAME = /^[a-z][a-z' -]{1,22}[a-z]$/i;
const MOTD_LIMIT = 200;
/** How many different things a guild's bank holds, and how many movements it remembers. */
export const GUILD_HOLDS = 60;
const LOG_KEPT = 100;
const RANKS: GuildRank[] = ['member', 'officer', 'leader'];

export const guildBank = (guild: Guild): GuildBank =>
  (guild.bank ??= { coins: 0, items: [], access: { money: 'officer', items: 'member' }, log: [] });

export const holdsAnything = (guild: Guild): boolean => Boolean(guild.bank && (guild.bank.coins > 0 || guild.bank.items.length > 0));

/** Why someone's character cannot be ended yet: they are the last of a guild whose bank is not empty. */
export function lastKeeper(realm: Realm, key: string): string | undefined {
  const guild = realm.guilds.find((each) => each.members.some((member) => member.name.toLowerCase() === key));
  if (!guild || guild.members.length > 1 || !holdsAnything(guild)) return undefined;
  return `${guild.name}'s bank still holds something, and there is nobody else to take it. Empty it first.`;
}

/** GUILD DEPOSIT, WITHDRAW, BALANCE, LOG and ACCESS: with the teller, and out of a fight. */
function banking(realm: Realm, player: Player, own: Guild, act: string, more: string): string {
  const rank = rankOf(own, player.name)!;
  const vault = guildBank(own);
  if (act === 'log') {
    const lines = vault.log.map((entry) => `${entry.when}, ${entry.who} ${entry.what}.`);
    return lines.length > 0 ? `The last ${lines.length} movements. ${lines.join(' ')}` : 'Nothing has gone in or out yet.';
  }
  if (act === 'access') {
    const [, of, least] = /^(money|items)\s+(member|officer|leader)s?$/i.exec(more.trim()) ?? [];
    if (!of || !least) {
      return `To take money out you must be ${vault.access.money} or higher, and things ${vault.access.items} or higher. The leader sets it: guild access money|items member|officer|leader.`;
    }
    if (rank !== 'leader') return 'Only the leader can do that.';
    vault.access[of.toLowerCase() as 'money' | 'items'] = least.toLowerCase() as GuildRank;
    tellGuild(realm, own, `From now, taking ${of.toLowerCase()} from the guild's bank wants ${least.toLowerCase()} or higher.`);
    return '';
  }
  const { world } = realm;
  const { state } = player;
  if (!tellerHere(world, state)) return 'There is no teller here. Tansy is in the market.';
  if (realm.fighting(player)) return 'Not in the middle of a fight.';
  if (act === 'balance') return `${own.name}'s bank has ${vaultText(world, vault)}.`;

  const verb = act as 'deposit' | 'withdraw';
  const what = movement(world, state, vault, verb, more.toLowerCase(), true);
  if (typeof what === 'string') return what;
  const needed = vault.access['coins' in what ? 'money' : 'items'];
  if (verb === 'withdraw' && RANKS.indexOf(rank) < RANKS.indexOf(needed)) {
    return `Only ${needed === 'leader' ? 'the leader' : 'officers and the leader'} may take that out.`;
  }
  const moved = move(state, vault, verb, what, GUILD_HOLDS);
  if (typeof moved === 'string') return moved;
  const done = `${verb === 'deposit' ? 'put in' : 'took out'} ${moved.done}`;
  vault.log = [...vault.log, { when: new Date().toISOString().slice(0, 16).replace('T', ' '), who: player.name, what: done }].slice(-LOG_KEPT);
  return `You ${verb} ${moved.done}. ${own.name}'s bank has ${vaultText(world, vault)}.`;
}

export function guildOf(realm: Realm, name: string): Guild | undefined {
  return realm.guilds.find((guild) => guild.members.some((member) => member.name === name));
}

function rankOf(guild: Guild, name: string): GuildRank | undefined {
  return guild.members.find((member) => member.name === name)?.rank;
}

function playing(realm: Realm, guild: Guild): Player[] {
  return guild.members.flatMap((member) => realm.players.get(member.name.toLowerCase()) ?? []);
}

export function tellGuild(realm: Realm, guild: Guild, text: string, except?: Player): void {
  for (const player of playing(realm, guild)) {
    if (player !== except) realm.tell(player, text, 'system');
  }
}

export const guildAudience: Audience = (realm, sender) => {
  const guild = guildOf(realm, sender.name);
  return guild
    ? playing(realm, guild).filter((player) => player !== sender)
    : 'You are not in a guild.';
};

/** A character is gone for good. A guild that loses its leader passes to the next in rank, and to the longest there. */
export function forgetMember(realm: Realm, key: string): void {
  const guild = realm.guilds.find((each) => each.members.some((member) => member.name.toLowerCase() === key));
  if (!guild) return;
  guild.members = guild.members.filter((member) => member.name.toLowerCase() !== key);
  if (guild.members.length === 0) {
    realm.guilds.splice(realm.guilds.indexOf(guild), 1);
    return;
  }
  if (guild.members.some((member) => member.rank === 'leader')) return;
  const heir = guild.members.find((member) => member.rank === 'officer') ?? guild.members[0]!;
  heir.rank = 'leader';
  tellGuild(realm, guild, `${heir.name} now leads ${guild.name}.`);
}

/** What a member sees on arriving. */
export function greetGuild(realm: Realm, player: Player): void {
  const guild = guildOf(realm, player.name);
  if (!guild) return;
  if (guild.motd) realm.tell(player, `${guild.name}: ${guild.motd}`, 'system');
  tellGuild(realm, guild, `${player.name} of your guild is here to play.`, player);
}

function create(realm: Realm, player: Player, name: string): string {
  if (guildOf(realm, player.name)) return 'You are in a guild already.';
  if (player.muted) return 'You have been muted.';
  if (!GUILD_NAME.test(name)) return 'A guild’s name is 3 to 24 letters. Spaces, hyphens and apostrophes may go between them.';
  if (realm.guilds.some((guild) => guild.name.toLowerCase() === name.toLowerCase())) {
    return 'There is a guild of that name.';
  }
  realm.guilds.push({ name, motd: '', members: [{ name: player.name, rank: 'leader' }] });
  return `You found ${name}. Invite people with: guild invite <name>.`;
}

function invite(realm: Realm, player: Player, guild: Guild, name: string): string {
  const target = name ? realm.find(name) : 'Invite whom?';
  if (typeof target === 'string') return target;
  const deaf = realm.deaf(target, player);
  if (deaf) return deaf;
  if (guildOf(realm, target.name)) return `${target.name} is in a guild already.`;
  realm.offer(target, {
    kind: 'guild',
    from: player.name,
    text: `${player.name} invites you to the guild ${guild.name}.`,
    accept: () => {
      if (!realm.guilds.includes(guild)) return 'That guild is no more.';
      if (guildOf(realm, target.name)) return 'You are in a guild already.';
      const rank = rankOf(guild, player.name);
      if (!rank || rank === 'member') return 'That invitation no longer stands.';
      guild.members.push({ name: target.name, rank: 'member' });
      tellGuild(realm, guild, `${target.name} joins ${guild.name}.`);
      if (guild.motd) realm.tell(target, `${guild.name}: ${guild.motd}`, 'system');
    },
    decline: () => realm.tell(player, `${target.name} will not join ${guild.name}.`, 'system'),
  });
  return `You invite ${target.name} to ${guild.name}.`;
}

function roster(realm: Realm, guild: Guild): string {
  const order: GuildRank[] = ['leader', 'officer', 'member'];
  const names = [...guild.members]
    .sort((a, b) => order.indexOf(a.rank) - order.indexOf(b.rank))
    .map(({ name, rank }) => {
      const here = realm.players.has(name.toLowerCase()) ? ', playing' : '';
      return `${name} (${rank}, level ${realm.levelOf(name)}${here})`;
    });
  return `${guild.name}. ${guild.motd ? `${guild.motd} ` : ''}Members: ${names.join('; ')}.`;
}

/** What each word needs: the leader, or anyone who is not a plain member. */
const NEEDS: Record<string, GuildRank[]> = {
  invite: ['leader', 'officer'],
  kick: ['leader', 'officer'],
  motd: ['leader', 'officer'],
  promote: ['leader'],
  demote: ['leader'],
  leader: ['leader'],
  disband: ['leader'],
};

export function guild(realm: Realm, player: Player, rest: string): void {
  const answer = run(realm, player, rest);
  if (answer) realm.tell(player, answer, 'system');
  realm.touchAll();
}

function run(realm: Realm, player: Player, rest: string): string | void {
  const [, word = '', more = ''] = /^(\S*)\s*(.*)$/s.exec(rest)!;
  const act = word.toLowerCase();
  if (act === 'create' || act === 'found') return create(realm, player, more.replace(/\s+/g, ' '));
  const own = guildOf(realm, player.name);
  if (!own) return 'You are not in a guild. Found one with: guild create <name>.';
  const rank = rankOf(own, player.name)!;
  if (Object.hasOwn(NEEDS, act) && !NEEDS[act]!.includes(rank)) {
    return `Only ${NEEDS[act]!.length > 1 ? 'the leader and officers' : 'the leader'} can do that.`;
  }

  if (['deposit', 'withdraw', 'balance', 'log', 'access'].includes(act)) return banking(realm, player, own, act, more);

  switch (act) {
    case '':
    case 'roster':
    case 'who':
      return roster(realm, own);
    case 'invite':
      return invite(realm, player, own, more);
    case 'motd':
      if (player.muted) return 'You have been muted.';
      own.motd = more.slice(0, MOTD_LIMIT);
      if (!own.motd) return 'The message of the day is cleared.';
      return tellGuild(realm, own, `${own.name}: ${own.motd}`);
    case 'leave':
      if (rank === 'leader' && own.members.length > 1) {
        return 'Hand the guild over first, with: guild leader <name>. Or end it with: guild disband.';
      }
      if (own.members.length === 1 && holdsAnything(own)) return 'The guild’s bank still holds something. Empty it first.';
      own.members = own.members.filter((member) => member.name !== player.name);
      if (own.members.length === 0) realm.guilds.splice(realm.guilds.indexOf(own), 1);
      tellGuild(realm, own, `${player.name} leaves ${own.name}.`);
      return `You leave ${own.name}.`;
    case 'disband':
      if (holdsAnything(own)) return 'The guild’s bank still holds something. Empty it first.';
      // It cannot be undone, so the name is the confirmation.
      if (more.toLowerCase() !== own.name.toLowerCase()) {
        return `This ends the guild for good. To do it, type: guild disband ${own.name}`;
      }
      tellGuild(realm, own, `${own.name} is no more.`);
      realm.guilds.splice(realm.guilds.indexOf(own), 1);
      return;
  }

  if (!['kick', 'promote', 'demote', 'leader'].includes(act)) {
    return 'Guild commands: create, invite, leave, kick, promote, demote, leader, motd, roster, deposit, withdraw, balance, log, access, disband.';
  }
  const target = own.members.find((member) => member.name.toLowerCase() === more.toLowerCase());
  if (!target) return more ? `Nobody called ${more} is in ${own.name}.` : 'Whom?';
  if (target.name === player.name) return 'That is you.';
  switch (act) {
    case 'kick':
      if (rank !== 'leader' && target.rank !== 'member') return 'Only the leader can do that to an officer.';
      tellGuild(realm, own, `${player.name} puts ${target.name} out of ${own.name}.`);
      own.members = own.members.filter((member) => member !== target);
      return;
    case 'promote':
      if (target.rank === 'officer') return `${target.name} is an officer. To hand over, type: guild leader ${target.name}`;
      target.rank = 'officer';
      return tellGuild(realm, own, `${target.name} is now an officer of ${own.name}.`);
    case 'demote':
      if (target.rank === 'member') return `${target.name} has no rank to lose.`;
      target.rank = 'member';
      return tellGuild(realm, own, `${target.name} is now a member of ${own.name}.`);
    case 'leader':
      target.rank = 'leader';
      own.members.find((member) => member.name === player.name)!.rank = 'officer';
      return tellGuild(realm, own, `${target.name} now leads ${own.name}.`);
  }
}
