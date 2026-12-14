import { joinList } from '../../src/engine/describe';
import { resolveTarget } from '../../src/engine/keywords';
import { itemToTarget } from '../../src/engine/targets';
import { itemLabels } from '../../src/engine/itemNames';
import { addItem, removeItem, spareQty } from '../../src/models/character';
import { COINS, money } from '../../src/models/gear';
import type { ItemId } from '../../src/models/types';
import type { Player, Realm } from '../realm';

/**
 * GIVE hands something over at once. TRADE is a single offer that says both sides in full, and one answer to
 * it, so there is no window in which either side can be changed. Everything is checked again when it is taken up.
 */
type Bundle = Map<ItemId, number>;

const MONEY = /^(\d+)(?:\s*(?:cr|credits?|coins?|money|crypto))?$/;
const ALL_MONEY = /^all(?:\s+(?:cr|credits?|coins?|money|crypto))$/;
const THING = /^(?:(\d+) )?(?:(?:the|my|your|an?|some) )?([a-z].*)$/;

const usage = 'To trade, type: trade <name> <your thing> for <their thing>. Either can be a sum: trade ann sword for 50 coins.';

/** What someone has that answers to the words, or why not. */
function bundle(realm: Realm, owner: Player, words: string, whose: string): Bundle | string {
  const { character } = owner.state;
  const found: Bundle = new Map();
  for (const part of words.toLowerCase().split(/\s*(?:,|\band\b)\s*/).filter(Boolean)) {
    const allMoney = ALL_MONEY.test(part);
    const coins = MONEY.exec(part);
    const [, number, name = ''] = THING.exec(part) ?? [];
    if (!allMoney && !coins && !name) return `${whose} no "${part}".`;
    const coinItem = realm.world.items[COINS];
    const qty = allMoney ? (coinItem ? spareQty(character, coinItem) : 0) : Number(coins?.[1] ?? number ?? 1);
    if (!Number.isSafeInteger(qty) || qty < 1) return allMoney ? `${whose} no money.` : 'That is not a number of things.';
    let id: ItemId = COINS;
    if (!allMoney && !coins) {
      const held = character.inventory.flatMap((entry) => realm.world.items[entry.itemId] ?? []);
      const labels = itemLabels(realm.world, character);
      const match = resolveTarget(name, held.map((each) => itemToTarget(each, labels.get(each.id))));
      if (match.status === 'ambiguous') return `Which: ${joinList(match.candidates.map((each) => each.name))}?`;
      if (match.status !== 'match') return `${whose} no "${name}".`;
      id = match.target.ref.id;
    }
    found.set(id, (found.get(id) ?? 0) + qty);
  }
  if (found.size === 0) return usage;
  return lacking(realm, owner, found, whose) ?? found;
}

/** Things in use are not for giving. */
function lacking(realm: Realm, owner: Player, things: Bundle, whose: string): string | undefined {
  for (const [id, qty] of things) {
    const item = realm.world.items[id];
    if (owner.state.character.inventory.some((entry) => entry.itemId === id && entry.outcasteBound)) {
      return `${whose === 'You have' ? 'You cannot transfer' : `${owner.name} cannot transfer`} ${item?.name ?? id}: Outcaste-bound items can only be kept in your personal vault or destroyed.`;
    }
    const spare = item ? spareQty(owner.state.character, item) : 0;
    if (spare < qty && id === COINS) return `${whose} less money than that.`;
    if (spare < qty) return `${whose} ${spare === 0 ? 'no' : `only ${spare}`} spare ${item?.name ?? id}.`;
  }
  return undefined;
}

function inWords(realm: Realm, things: Bundle): string {
  return joinList(
    [...things].map(([id, qty]) => {
      if (id === COINS) return money(qty);
      const name = realm.world.items[id]?.name ?? id;
      return qty > 1 ? `${qty} × ${name}` : name;
    }),
  );
}

/** Checked first, so this cannot fail halfway. */
function hand(from: Player, to: Player, things: Bundle): void {
  for (const [id, qty] of things) {
    const entry = from.state.character.inventory.find((each) => each.itemId === id);
    const had = to.state.character.inventory.some((each) => each.itemId === id);
    removeItem(from.state.character, id, qty);
    addItem(to.state.character, id, qty);
    if (entry?.state && !had) to.state.character.inventory.at(-1)!.state = { ...entry.state };
  }
  from.dirty = to.dirty = true;
}

/** Why these two cannot hand each other anything now. */
function apart(realm: Realm, player: Player, other: Player): string | undefined {
  if (other === player) return 'You pass it from hand to hand.';
  if (realm.players.get(other.name.toLowerCase()) !== other || other.state.locationId !== player.state.locationId) {
    return `${other.name} is not here.`;
  }
  if (!other.send) return `${other.name} has lost their connection.`;
  if (realm.fighting(player) || realm.fighting(other)) return 'Not in the middle of a fight.';
  return realm.deaf(other, player);
}

export function give(realm: Realm, player: Player, rest: string): boolean | void {
  const say = (text: string) => realm.tell(player, text, 'system');
  // GIVE ANN SWORD, GIVE SWORD TO ANN, and GIVE 50 CR ANN all work (grouped or ungrouped).
  const [, toThings, toName] = /^(.+) to (\S+)$/i.exec(rest) ?? [];
  const [, first = '', more = ''] = /^(\S+)\s+(.+)$/.exec(rest) ?? [];
  const [, tailThings, tailName] = /^(.+?)\s+(\S+)$/.exec(rest) ?? [];
  const here = realm.inRoom(player.state.locationId);
  let name = toName ?? first;
  let things = toThings ?? more;
  let other = realm.find(name, here);
  if (typeof other === 'string' && !toName && tailName && tailThings) {
    const atEnd = realm.find(tailName, here);
    if (typeof atEnd !== 'string') {
      other = atEnd;
      name = tailName;
      things = tailThings;
    }
  }
  if (typeof other === 'string') {
    const elsewhere = toName ? realm.find(toName) : (tailName && typeof realm.find(tailName) !== 'string' ? realm.find(tailName) : other);
    // The engine knows who else could be meant, such as the priest.
    return typeof elsewhere === 'string' ? false : say(`${elsewhere.name} is not here.`);
  }
  const trouble = apart(realm, player, other);
  if (trouble) return say(trouble);
  const given = bundle(realm, player, things, 'You have');
  if (typeof given === 'string') return say(given);
  hand(player, other, given);
  const what = inWords(realm, given);
  say(`You give ${other.name}: ${what}.`);
  realm.tell(other, `${player.name} gives you: ${what}.`, 'system');
  realm.tellRoom(player.state.locationId, `${player.name} gives something to ${other.name}.`, [player, other]);
}

export function trade(realm: Realm, player: Player, rest: string): boolean | void {
  const say = (text: string) => realm.tell(player, text, 'system');
  // TRADE FOR a card is the scholar's business.
  if (/^for\b/i.test(rest)) return false;
  if (/^(?:cancel|stop|off)$/i.test(rest)) {
    return say(withdraw(realm, player) ? 'You take your offer back.' : 'You have made no offer.');
  }
  const [, name, mine, theirs] = /^(?:with )?(\S+)\s+(.+?)\s+for\s+(.+)$/i.exec(rest) ?? [];
  if (!name || !mine || !theirs) return say(usage);
  const other = realm.find(name, realm.inRoom(player.state.locationId));
  if (typeof other === 'string') return say(`Nobody called ${name} is here.`);
  const trouble = apart(realm, player, other);
  if (trouble) return say(trouble);
  const gives = bundle(realm, player, mine, 'You have');
  if (typeof gives === 'string') return say(gives);
  const wants = bundle(realm, other, theirs, `${other.name} has`);
  if (typeof wants === 'string') return say(wants);

  const [offered, asked] = [inWords(realm, gives), inWords(realm, wants)];
  withdraw(realm, player);
  realm.offer(other, {
    kind: 'trade',
    from: player.name,
    text: `${player.name} would trade. You get: ${offered}. You give: ${asked}.`,
    accept: () => {
      const trouble =
        apart(realm, other, player) ??
        lacking(realm, player, gives, `${player.name} has`) ??
        lacking(realm, other, wants, 'You have');
      if (trouble) {
        realm.tell(player, `Your trade with ${other.name} falls through.`, 'system');
        return trouble;
      }
      hand(player, other, gives);
      hand(other, player, wants);
      realm.tell(player, `${other.name} accepts. You give: ${offered}. You get: ${asked}.`, 'system');
      realm.tell(other, `You trade with ${player.name}. You get: ${offered}. You give: ${asked}.`, 'system');
      realm.tellRoom(player.state.locationId, `${player.name} and ${other.name} make a trade.`, [player, other]);
    },
    decline: () => realm.tell(player, `${other.name} will not trade.`, 'system'),
  });
  say(`You offer ${other.name}: ${offered}. In return for: ${asked}. Type trade cancel to take it back.`);
}

/** Anyone has at most one trade on offer, so nothing can be promised twice. */
function withdraw(realm: Realm, player: Player): boolean {
  let found = false;
  for (const other of realm.players.values()) {
    const left = other.offers.filter((offer) => offer.kind !== 'trade' || offer.from !== player.name);
    if (left.length === other.offers.length) continue;
    found = true;
    realm.setOffers(other, left);
    realm.tell(other, `${player.name} takes back the offer of a trade.`, 'system');
  }
  return found;
}
