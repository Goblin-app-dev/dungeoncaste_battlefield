import { chanceWith, happens, LEVEL_PERCENT } from '../../src/engine/chance';
import { joinList } from '../../src/engine/describe';
import { purse } from '../../src/engine/shop';
import { addItem, attributeValue, removeItem } from '../../src/models/character';
import { COINS, money } from '../../src/models/gear';
import { CHECK_PERCENT } from '../../src/models/stats';
import type { MobDefinition } from '../../src/models/types';
import type { Player, Realm } from '../realm';
import type { Audience } from './channels';
import { PARTY_LIMIT, Party } from './party';

export const partyAudience: Audience = (_realm, sender) =>
  sender.party ? [...sender.party].filter((player) => player !== sender) : 'You are not in a group.';

export function tellParty(realm: Realm, party: Party, text: string): void {
  for (const member of party) realm.tell(member, text, 'system');
}

export function leaveParty(realm: Realm, player: Player, how: string): void {
  // Whoever they recruited goes with them.
  if (!player.bot) realm.synthetics.releaseAllFor(realm, player.name);
  const { party } = player;
  if (!party) return;
  const led = party.leader === player;
  party.delete(player);
  tellParty(realm, party, `${player.name} ${how}.`);
  // One person is not a group, unless someone has been asked to join them.
  if (party.size === 1 && party.invited.size === 0) {
    tellParty(realm, party, 'The group is no more.');
    party.disband();
  } else if (led && party.size > 0) {
    tellParty(realm, party, `${party.leader.name} now leads the group.`);
  }
}

function invite(realm: Realm, player: Player, name: string): string | void {
  if (!name) return 'Invite whom?';
  const target = realm.find(name);
  if (typeof target === 'string') {
    const synthetic = realm.synthetics
      .activeInRoom(player.state.locationId, realm.players.size)
      .find((each) => each.body.name.toLowerCase().startsWith(name.toLowerCase()));
    if (synthetic) {
      realm.synthetics.recruit(realm, player, synthetic.body.name);
      return;
    }
    return target;
  }
  if (target === player) return 'You are with yourself already.';
  const deaf = realm.deaf(target, player);
  if (deaf) return deaf;
  if (target.party && target.party === player.party) return `${target.name} is already with you.`;
  // Those with only a Synthetic Anomaly beside them are still free to join.
  if (target.party && [...target.party].some((each) => each !== target && !each.bot)) return `${target.name} is in another group.`;
  if (player.party && player.party.leader !== player) return 'Only the leader can invite people.';
  const party = player.party ?? new Party(player);
  if (party.size >= PARTY_LIMIT) return `A group holds ${PARTY_LIMIT} at most.`;

  party.invited.add(target);
  realm.offer(target, {
    kind: 'group',
    from: player.name,
    text: `${player.name} invites you to a group.`,
    accept: () => join(realm, target, party),
    decline: () => {
      party.invited.delete(target);
      realm.tell(party.leader, `${target.name} will not join your group.`, 'system');
      if (party.size === 1 && party.invited.size === 0) party.disband();
    },
  });
  realm.tell(player, `You invite ${target.name} to your group.`, 'system');
}

function join(realm: Realm, player: Player, party: Party): string | void {
  if (!party.invited.has(player) || party.size === 0) return 'That group is no more.';
  if (party.size >= PARTY_LIMIT) return 'That group is full.';
  if (player.party) leaveParty(realm, player, 'leaves the group');
  tellParty(realm, party, `${player.name} joins the group.`);
  party.add(player);
  player.following = party.leader;
  realm.tell(
    player,
    `You join ${party.leader.name}’s group and follow them. Stop with: follow stop. Talk with: gtell.`,
    'system',
  );
}

/** Someone else in the player's own group, if they lead it. */
function led(realm: Realm, player: Player, name: string): Player | string {
  if (!player.party) return 'You are not in a group.';
  if (player.party.leader !== player) return 'Only the leader can do that.';
  if (!name) return 'Whom?';
  const target = realm.find(name, [...player.party]);
  if (typeof target === 'string') return `Nobody called ${name} is in your group.`;
  return target === player ? 'That is you.' : target;
}

export function group(realm: Realm, player: Player, rest: string): void {
  const [word = '', name = ''] = rest.split(/\s+/);
  const answer = ((): string | void => {
    switch (word.toLowerCase()) {
      case '': {
        if (!player.party) return 'You are not in a group. Start one with: group invite <name>.';
        const members = [...player.party].map((member) => {
          const { hp, level } = member.state.character;
          const leads = member === player.party!.leader ? ', leading' : '';
          return `${member.name} (level ${level}, ${hp.current} of ${hp.max}${leads})`;
        });
        return `Your group: ${joinList(members)}.`;
      }
      case 'leave':
        if (!player.party) return 'You are not in a group.';
        leaveParty(realm, player, 'leaves the group');
        return 'You leave the group.';
      case 'disband': {
        const { party } = player;
        if (!party) return 'You are not in a group.';
        if (party.leader !== player) return 'Only the leader can do that.';
        tellParty(realm, party, 'The group is no more.');
        for (const member of [...party]) if (!member.bot) realm.synthetics.releaseAllFor(realm, member.name);
        party.disband();
        return;
      }
      case 'kick':
      case 'remove': {
        const target = led(realm, player, name);
        if (typeof target === 'string') return target;
        if (target.bot) {
          realm.synthetics.sendAway(realm, target);
          return;
        }
        realm.tell(target, `${player.name} puts you out of the group.`, 'system');
        leaveParty(realm, target, 'is put out of the group');
        return;
      }
      case 'leader': {
        const target = led(realm, player, name);
        if (typeof target === 'string') return target;
        if (target.bot) return `${target.name} would rather follow.`;
        player.party!.leader = target;
        tellParty(realm, player.party!, `${target.name} now leads the group.`);
        return;
      }
      case 'invite':
        return invite(realm, player, name);
      default:
        // GROUP ANN, as Diku has it.
        return invite(realm, player, word);
    }
  })();
  if (answer) realm.tell(player, answer, 'system');
  realm.touchAll();
}

/** FOLLOW ANN. Anything that is not a person is left to the engine, which follows tracks. */
export function follow(realm: Realm, player: Player, rest: string): boolean {
  const word = rest.toLowerCase();
  if (['stop', 'off', 'nobody', 'self', 'me'].includes(word)) {
    const was = player.following;
    player.following = undefined;
    realm.tell(player, was ? `You stop following ${was.name}.` : 'You are following nobody.', 'system');
    return true;
  }
  const target = word ? realm.find(word) : '';
  if (typeof target === 'string') return false;
  if (target === player) return false;
  if (!player.party || target.party !== player.party) {
    realm.tell(player, `You can follow people in your group. Ask ${target.name} for an invitation.`, 'system');
    return true;
  }
  player.following = target;
  realm.tell(player, `You follow ${target.name}.`, 'system');
  realm.tell(target, `${player.name} follows you.`, 'system');
  return true;
}

export function assist(realm: Realm, player: Player, rest: string): void {
  const word = rest.toLowerCase();
  player.assist = word === 'on' || (word !== 'off' && !player.assist);
  realm.tell(
    player,
    player.assist
      ? 'You will join in when someone in your group starts a fight beside you.'
      : 'You will stay out of your group’s fights until you attack.',
    'system',
  );
}

const RESCUE_BASE = 60;

/** The percent chance of getting a friend's foes onto yourself. */
export function rescueChance(realm: Realm, player: Player, foes: MobDefinition[]): number {
  const toughest = Math.max(...foes.map((foe) => foe.level));
  const { level } = player.state.character;
  return chanceWith(
    RESCUE_BASE,
    attributeValue(realm.world, player.state.character, 'might') * CHECK_PERCENT + Math.min(0, level - toughest) * LEVEL_PERCENT,
  );
}

/** RESCUE <name>: whatever is aiming at them aims at you, if you can get between. */
export function rescue(realm: Realm, player: Player, name: string): void {
  const said = (text: string) => realm.tell(player, text, 'system');
  if (!player.party) return said('That takes a group, and you are alone.');
  if (!name) return said('Rescue whom?');
  const friend = realm.find(name, [...player.party]);
  if (typeof friend === 'string') return said(`Nobody in your group is called ${name}.`);
  if (friend === player) return said('Nobody can pull themselves out. flee is for that.');
  if (friend.state.locationId !== player.state.locationId) return said(`${friend.name} is not here.`);
  const foes = realm.aimingAt(friend);
  if (foes.length === 0) return said(`Nothing is going for ${friend.name}.`);
  if (realm.clock < (player.rescueAt ?? 0)) return said('Not so soon. Get your feet under you.');
  player.rescueAt = realm.clock + 2;
  const chance = rescueChance(realm, player, foes.map((id) => realm.world.mobs[id]!));
  const odds = `${Math.round(chance)}% chance`;
  if (!happens(player.state, chance)) {
    return realm.tell(player, `You try to get between ${friend.name} and the blows, and cannot. (${odds})`, 'failure');
  }
  realm.takeOver(player, foes);
  const names = joinList(foes.map((id) => `the ${realm.world.mobs[id]!.shortName}`));
  realm.tell(player, `You step in front of ${friend.name}. You have ${names} now. (${odds})`, 'success');
  realm.tell(friend, `${player.name} steps in front of you and takes ${names}.`, 'success');
  realm.tellRoom(player.state.locationId, `${player.name} steps in front of ${friend.name}.`, [player, friend]);
  realm.count(player, 'rescues');
}

/** SPLIT <amount>: coins shared evenly with the group members in the room. What will not divide stays with you. */
export function split(realm: Realm, player: Player, words: string): void {
  const said = (text: string) => realm.tell(player, text, 'system');
  if (!player.party) return said('You have nobody to split it with.');
  if (realm.fighting(player)) return said('Not in the middle of a fight.');
  const others = [...player.party].filter(
    (friend) => friend !== player && friend.send && friend.state.locationId === player.state.locationId,
  );
  if (others.length === 0) return said('Nobody from your group is here.');
  const amount = /^\d+$/.test(words.trim()) ? Number(words.trim()) : NaN;
  if (!Number.isSafeInteger(amount) || amount < 1) return said('Split how much? Type split 50.');
  const held = purse(player.state);
  if (amount > held) return said(`You have only ${money(held)} on you.`);
  const share = Math.floor(amount / (others.length + 1));
  if (share < 1) return said('That will not go round.');
  removeItem(player.state.character, COINS, share * others.length);
  for (const friend of others) {
    addItem(friend.state.character, COINS, share);
    realm.tell(friend, `${player.name} splits ${money(amount)}. Your share is ${money(share)}.`, 'success');
    friend.dirty = true;
  }
  said(`You split ${money(amount)}: ${money(share)} to each of ${joinList(others.map((each) => each.name))}, and ${money(amount - share * others.length)} to you.`);
}
