import { joinList } from '../src/engine/describe';
import { resolveTarget } from '../src/engine/keywords';
import { itemToTarget } from '../src/engine/targets';
import { itemLabels } from '../src/engine/itemNames';
import { playCard } from '../src/engine/cards';
import { createGameState } from '../src/engine/state';
import { NUMBER_CARDS } from '../src/models/cards';
import { casteTitle } from '../src/models/caste';
import { addItem, createCharacter, removeItem, spareQty } from '../src/models/character';
import { buyPrice, COINS, money, sellPrice } from '../src/models/gear';
import { equipItem, gainXp, xpForLevel } from '../src/models/progression';
import { evenStats } from '../src/models/stats';
import type { Character, ItemDefinition, ItemId, LocationId, World } from '../src/models/types';
import { shownName } from './names';
import type { Player, Realm } from './realm';
import { leaveParty } from './social/groups';
import { PARTY_LIMIT, Party } from './social/party';

/** Online player count below which Synthetic Anomalies appear in the realm. */
export const LOW_PLAYER_THRESHOLD = 4;

/** Beats before one that fell is back where it belongs. */
export const BACK_AFTER = 120;

export interface SyntheticAnomaly {
  id: string;
  name: string;
  /** What it barters with. It fights with its body, and the two share nothing. */
  character: Character;
  /** A player nobody plays, so that everything in a fight treats it as one. Never in `realm.players`, and never saved. */
  body: Player;
  /** Beats until it is back, after a fall. */
  gone: number;
  homeId: LocationId;
  recruitedBy?: string;
  bio: string;
}

interface Blueprint {
  id: string;
  name: string;
  portrait: string;
  level: number;
  homeId: LocationId;
  cards: string[];
  equipment: Partial<Character['equipment']>;
  stock: Array<{ itemId: ItemId; qty: number }>;
  coins: number;
  bio: string;
}

const card = (prefix: string) => NUMBER_CARDS.find((each) => each.startsWith(prefix))!;

const BLUEPRINTS: Blueprint[] = [
  {
    id: 'synth-vex',
    name: 'Vex',
    portrait: 'brawler',
    level: 3,
    homeId: 'temple-square',
    cards: [card('9 of clubs'), card('4 of clubs')],
    equipment: { weapon: 'training-sword' },
    stock: [
      { itemId: 'clubs-knuckleduster', qty: 1 },
      { itemId: 'loaf', qty: 2 },
    ],
    coins: 80,
    bio: 'A steady-handed brawler modeled on past survey runs, carrying spare Clubs gear and rations.',
  },
  {
    id: 'synth-nyx',
    name: 'Nyx',
    portrait: 'scout',
    level: 5,
    homeId: 'market',
    cards: [card('10 of spades'), card('5 of spades')],
    equipment: { weapon: 'dagger', head: 'spades-hood' },
    stock: [
      { itemId: 'spades-slippers', qty: 1 },
      { itemId: 'clear-draught', qty: 1 },
      { itemId: 'danish', qty: 2 },
    ],
    coins: 120,
    bio: 'A quiet-footed scout anomaly who keeps spare Spades gear and clear draughts for barter.',
  },
  {
    id: 'synth-bram',
    name: 'Bram',
    portrait: 'forked-beard',
    level: 8,
    homeId: 'inn-hall',
    cards: [card('10 of diamonds'), card('8 of diamonds')],
    equipment: { body: 'diamonds-hauberk', waist: 'diamonds-girdle' },
    stock: [
      { itemId: 'diamonds-armguard', qty: 1 },
    ],
    coins: 200,
    bio: 'A heavy-plated vanguard anomaly who trades Diamonds armguards when few players are about.',
  },
  {
    id: 'synth-sera',
    name: 'Sera',
    portrait: 'herbalist',
    level: 2,
    homeId: 'temple-altar',
    cards: [card('9 of hearts')],
    equipment: { neck: 'hearts-cord' },
    stock: [
      { itemId: 'hearts-cord', qty: 1 },
      { itemId: 'loaf', qty: 3 },
    ],
    coins: 60,
    bio: 'A watchful Hearts-suited anomaly who lingers near the altar when the city is quiet.',
  },
];

/** As a player of that level would be, with a plain weapon from the shop. */
function buildBody(world: World, bp: Blueprint): Player {
  const state = createGameState(world, { startAt: bp.homeId, seed: bp.name.length * 7919 + bp.level, silent: true });
  state.shared = true;
  const character = createCharacter({ name: bp.name, portrait: bp.portrait, attributes: evenStats(bp.level) });
  state.character = character;
  gainXp(world, character, xpForLevel(bp.level));
  for (const each of bp.cards) playCard(world, state, each);
  const arms = Object.values(world.items)
    .filter((item) => item.slot === 'weapon' && (item.source === 'shop' || item.source === 'both') && (item.level ?? 1) <= bp.level)
    .sort((a, b) => (b.level ?? 1) - (a.level ?? 1))[0];
  for (const item of [...Object.values(bp.equipment).flatMap((id) => (id && world.items[id]) || []), ...(arms ? [arms] : [])]) {
    addItem(character, item.id);
    equipItem(world, character, item);
  }
  character.inventory = character.inventory.filter(({ itemId }) => Object.values(character.equipment).includes(itemId));
  character.hp.current = character.hp.max;
  return { name: bp.name, state, sent: 0, records: '', dirty: false, quiet: [], lost: 0, assist: true, offers: [], offerAt: 0, ignored: [], bot: true };
}

function buildAnomaly(world: World, bp: Blueprint): SyntheticAnomaly {
  const character = createCharacter({ name: bp.name });
  character.attributes = {
    might: 10 + bp.level,
    endurance: 10 + bp.level,
    precision: 8 + bp.level,
    agility: 8 + bp.level,
    wits: 6 + bp.level,
    resolve: 8 + bp.level,
  };
  character.level = bp.level;
  character.hp = { current: 20 + bp.level * 12, max: 20 + bp.level * 12 };
  character.cards = [...bp.cards];
  Object.assign(character.equipment, bp.equipment);
  addItem(character, COINS, bp.coins);
  for (const entry of bp.stock) addItem(character, entry.itemId, entry.qty);
  return {
    id: bp.id,
    name: bp.name,
    character,
    body: buildBody(world, bp),
    gone: 0,
    homeId: bp.homeId,
    bio: bp.bio,
  };
}

const MONEY = /^(\d+)\s*(?:cr|credits?|coins?|money)$/i;
const THING = /^(?:(\d+)\s+)?(?:(?:the|my|your|an?|some)\s+)?([a-z].*)$/i;

function itemWorth(item: ItemDefinition): number {
  return Math.max(1, buyPrice(item) || sellPrice(item) || item.value || 5);
}

/**
 * Player-modeled Synthetic Anomalies that step in when online player count is low,
 * supporting recruit, dismiss, and barter. A recruited one is in the group and fights. Nobody can attack one.
 */
export class SyntheticManager {
  readonly roster: SyntheticAnomaly[];

  constructor(world: World) {
    this.roster = BLUEPRINTS.map((bp) => buildAnomaly(world, bp));
  }

  static isName(key: string): boolean {
    return BLUEPRINTS.some((bp) => bp.name.toLowerCase() === key);
  }

  of(body: Player): SyntheticAnomaly | undefined {
    return this.roster.find((each) => each.body === body);
  }

  isLowPopulation(onlineCount: number): boolean {
    return onlineCount < LOW_PLAYER_THRESHOLD;
  }

  activeInRoom(roomId: LocationId, onlineCount: number): SyntheticAnomaly[] {
    const low = this.isLowPopulation(onlineCount);
    return this.roster.filter((each) => each.body.state.locationId === roomId && each.gone === 0 && (low || each.recruitedBy !== undefined));
  }

  findInRoom(name: string, roomId: LocationId, onlineCount: number): SyntheticAnomaly | undefined {
    const key = name.trim().toLowerCase();
    return this.activeInRoom(roomId, onlineCount).find((each) => each.name.toLowerCase() === key);
  }

  /** They go where whoever recruited them goes, out of a fight too. */
  follow(realm: Realm, playerName: string, locationId: LocationId): void {
    const key = playerName.toLowerCase();
    for (const each of this.roster) {
      if (each.recruitedBy !== key) continue;
      realm.standDown(each.body);
      each.body.state.locationId = locationId;
      // They start no fights: only yours brings them in.
      each.body.state.unseen = locationId;
    }
  }

  /** Back where it belongs, whole, and in nobody's group. */
  private sendHome(realm: Realm, each: SyntheticAnomaly, how: string): void {
    delete each.recruitedBy;
    realm.standDown(each.body);
    leaveParty(realm, each.body, how);
    const { state } = each.body;
    state.locationId = each.homeId;
    state.character.hp.current = state.character.hp.max;
    realm.touchAll();
  }

  /** Put out of the group by whoever leads it. */
  sendAway(realm: Realm, body: Player): void {
    const each = this.of(body);
    if (each) this.sendHome(realm, each, 'is put out of the group');
  }

  fell(realm: Realm, body: Player, room: LocationId): void {
    const each = this.of(body);
    if (!each) return;
    realm.tellRoom(room, `${each.name} falls, and is gone before you can reach them.`, [], undefined, 'death');
    this.sendHome(realm, each, 'has fallen');
    each.gone = BACK_AFTER;
  }

  /** What a fight left them is not theirs to keep. */
  tidy(body: Player): void {
    const { state } = body;
    const worn = Object.values(state.character.equipment);
    state.character.inventory = state.character.inventory.filter(({ itemId }) => worn.includes(itemId)).map((entry) => ({ ...entry, qty: 1 }));
    delete state.heldCards;
    delete state.newCards;
    delete state.corpse;
  }

  releaseAllFor(realm: Realm, playerName: string): void {
    const key = playerName.toLowerCase();
    for (const each of this.roster) if (each.recruitedBy === key) this.sendHome(realm, each, 'goes home');
  }

  describeRoom(roomId: LocationId, onlineCount: number): string[] {
    return this.activeInRoom(roomId, onlineCount).map(
      (each) =>
        `${each.name} (${casteTitle(each.character)}, level ${each.character.level}${each.recruitedBy ? `, with ${shownName(each.recruitedBy)}` : ''}) stands here as a Synthetic Anomaly.`,
    );
  }

  recruit(realm: Realm, player: Player, rest: string): boolean {
    const say = (text: string) => realm.tell(player, text, 'system');
    const online = realm.players.size;
    if (!this.isLowPopulation(online)) {
      say(`With ${online} players online, Synthetic Anomalies step back from recruitment.`);
      return true;
    }
    const name = rest.trim();
    const here = this.activeInRoom(player.state.locationId, online);
    if (!name) {
      if (here.length === 0) say('No Synthetic Anomaly is here right now.');
      else say(`Synthetics here: ${joinList(here.map((each) => `${each.name} (${casteTitle(each.character)}, level ${each.character.level})`))}. Type: recruit <name>.`);
      return true;
    }
    const target = this.findInRoom(name, player.state.locationId, online);
    if (!target) {
      say(`No Synthetic Anomaly called "${name}" is here.`);
      return true;
    }
    if (target.recruitedBy === player.name.toLowerCase()) {
      say(`${target.name} is already travelling with you.`);
      return true;
    }
    if (target.recruitedBy) {
      say(`${target.name} is already recruited by ${target.recruitedBy}.`);
      return true;
    }
    if (realm.fighting(player)) {
      say('Not in the middle of a fight.');
      return true;
    }
    if ((player.party?.size ?? 1) >= PARTY_LIMIT) {
      say(`A group holds ${PARTY_LIMIT} at most.`);
      return true;
    }
    target.recruitedBy = player.name.toLowerCase();
    (player.party ?? new Party(player)).add(target.body);
    realm.touchAll();
    say(`You recruit ${target.name} (${casteTitle(target.character)}, level ${target.character.level}). ${target.bio}`);
    realm.tellRoom(player.state.locationId, `${player.name} recruits ${target.name}.`, [player]);
    return true;
  }

  dismiss(realm: Realm, player: Player, rest: string): boolean {
    const say = (text: string) => realm.tell(player, text, 'system');
    const key = player.name.toLowerCase();
    const mine = this.roster.filter((each) => each.recruitedBy === key);
    if (mine.length === 0) {
      say('You have no recruited Synthetic Anomaly.');
      return true;
    }
    const name = rest.trim().toLowerCase();
    const targets = name ? mine.filter((each) => each.name.toLowerCase() === name) : mine;
    if (targets.length === 0) {
      say(`You have not recruited anyone called "${rest.trim()}".`);
      return true;
    }
    for (const each of targets) this.sendHome(realm, each, 'goes home');
    say(`You dismiss ${joinList(targets.map((each) => each.name))}.`);
    return true;
  }

  barter(realm: Realm, player: Player, rest: string): boolean {
    const say = (text: string) => realm.tell(player, text, 'system');
    const online = realm.players.size;
    if (!this.isLowPopulation(online)) {
      say(`With ${online} players online, Synthetic Anomalies are not bartering.`);
      return true;
    }
    if (realm.fighting(player)) {
      say('Not in the middle of a fight.');
      return true;
    }
    const trimmed = rest.trim();
    if (!trimmed) {
      const here = this.activeInRoom(player.state.locationId, online);
      say(
        here.length > 0
          ? `Type barter <name> to see stock, or barter <name> <your offer> for <their item>. Here: ${joinList(here.map((e) => e.name))}.`
          : 'No Synthetic Anomaly is here to barter with.',
      );
      return true;
    }
    const swap = /^(\S+)\s+(.+?)\s+for\s+(.+)$/i.exec(trimmed);
    const who = (swap?.[1] ?? trimmed.split(/\s+/)[0] ?? '').trim();
    const target = this.findInRoom(who, player.state.locationId, online);
    if (!target) {
      say(`No Synthetic Anomaly called "${who}" is here.`);
      return true;
    }
    if (!swap) {
      const wares = target.character.inventory
        .filter((entry) => entry.itemId !== COINS)
        .map((entry) => {
          const item = realm.world.items[entry.itemId];
          return item ? `${item.name}${entry.qty > 1 ? ` x${entry.qty}` : ''} (${money(itemWorth(item))})` : entry.itemId;
        });
      say(
        wares.length > 0
          ? `${target.name} offers for barter: ${wares.join('; ')}. Type: barter ${target.name} <your item or coins> for <item>.`
          : `${target.name} has nothing left to barter.`,
      );
      return true;
    }

    const [, , offerText, wantText] = swap;
    const wanted = resolveStock(realm.world, target.character, wantText!);
    if (typeof wanted === 'string') {
      say(`${target.name}: ${wanted}`);
      return true;
    }

    const offered = resolveOffer(realm.world, player.state.character, offerText!);
    if (typeof offered === 'string') {
      say(offered);
      return true;
    }

    const askValue = itemWorth(wanted.item) * wanted.qty;
    // What a shop would give, no more: or a new character's kit and quest things could be traded for goods.
    if (!('coins' in offered) && sellPrice(offered.item) === 0) {
      say(`${target.name} has no use for the ${offered.item.shortName}.`);
      return true;
    }
    const giveValue = 'coins' in offered ? offered.coins : sellPrice(offered.item) * offered.qty;
    if (giveValue < askValue) {
      say(`${target.name} shakes their head. "${wanted.item.name} is worth ${money(askValue)}, not ${money(giveValue)}."`);
      return true;
    }

    if ('coins' in offered) {
      removeItem(player.state.character, COINS, offered.coins);
      addItem(target.character, COINS, offered.coins);
    } else {
      removeItem(player.state.character, offered.item.id, offered.qty);
      addItem(target.character, offered.item.id, offered.qty);
    }
    removeItem(target.character, wanted.item.id, wanted.qty);
    addItem(player.state.character, wanted.item.id, wanted.qty);
    player.dirty = true;

    const gaveWords = 'coins' in offered ? money(offered.coins) : `${offered.qty > 1 ? `${offered.qty} × ` : ''}${offered.item.name}`;
    const gotWords = `${wanted.qty > 1 ? `${wanted.qty} × ` : ''}${wanted.item.name}`;
    say(`You barter ${gaveWords} with ${target.name} for ${gotWords}.`);
    return true;
  }
}

function resolveStock(
  world: World,
  holder: Character,
  words: string,
): { item: ItemDefinition; qty: number } | string {
  const [, num, name = words] = THING.exec(words.trim()) ?? [];
  const qty = Number(num ?? 1);
  if (!Number.isSafeInteger(qty) || qty < 1) return 'That is not a valid quantity.';
  const held = holder.inventory
    .filter((entry) => entry.itemId !== COINS)
    .flatMap((entry) => world.items[entry.itemId] ?? []);
  const labels = itemLabels(world, holder);
  const match = resolveTarget(name.toLowerCase(), held.map((each) => itemToTarget(each, labels.get(each.id))));
  if (match.status === 'ambiguous') return `Which: ${joinList(match.candidates.map((each) => each.name))}?`;
  if (match.status !== 'match') return `I am not carrying any "${name}".`;
  const item = world.items[match.target.ref.id]!;
  if (spareQty(holder, item) < qty) return `I only have ${spareQty(holder, item)} of ${item.shortName} to spare.`;
  return { item, qty };
}

function resolveOffer(
  world: World,
  character: Character,
  words: string,
): { coins: number } | { item: ItemDefinition; qty: number } | string {
  const trimmed = words.trim();
  const coinsMatch = MONEY.exec(trimmed);
  if (coinsMatch) {
    const coins = Number(coinsMatch[1]);
    if (!Number.isSafeInteger(coins) || coins < 1) return 'That is not a valid amount.';
    const have = character.inventory.find((entry) => entry.itemId === COINS)?.qty ?? 0;
    if (have < coins) return `You only have ${money(have)}.`;
    return { coins };
  }
  const [, num, name = trimmed] = THING.exec(trimmed) ?? [];
  const qty = Number(num ?? 1);
  if (!Number.isSafeInteger(qty) || qty < 1) return 'That is not a valid quantity.';
  const held = character.inventory
    .filter((entry) => entry.itemId !== COINS)
    .flatMap((entry) => world.items[entry.itemId] ?? []);
  const labels = itemLabels(world, character);
  const match = resolveTarget(name.toLowerCase(), held.map((each) => itemToTarget(each, labels.get(each.id))));
  if (match.status === 'ambiguous') return `Which: ${joinList(match.candidates.map((each) => each.name))}?`;
  if (match.status !== 'match') return `You are not carrying any "${name}".`;
  const item = world.items[match.target.ref.id]!;
  if (character.inventory.some((entry) => entry.itemId === item.id && entry.outcasteBound)) {
    return 'Outcaste-bound items can only be kept in your personal vault or destroyed.';
  }
  if (spareQty(character, item) < qty) {
    return spareQty(character, item) === 0 ? `You are using the ${item.shortName}. Remove it first.` : `You only have ${spareQty(character, item)} to spare.`;
  }
  return { item, qty };
}
