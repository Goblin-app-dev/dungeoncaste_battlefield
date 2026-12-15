import { draughtShare } from '../models/rework';
import { addItem, inventoryQty, removeItem, skillRanks, spareQty } from '../models/character';
import { hiding, readBy } from './lore';
import { COINS, buyPrice, money, sellPrice } from '../models/gear';

/** Percent a haggler shaves off a price, or adds to what they are given. */
export const haggled = (state: GameState) => Math.min(20, skillRanks(state.character, 'haggling'));
const asks = (state: GameState, item: ItemDefinition) => Math.round(buyPrice(item) * (1 - haggled(state) / 100));
const offers = (state: GameState, item: ItemDefinition) => Math.round(sellPrice(item) * (1 + haggled(state) / 100));
import type { GameObject, GameState, ItemDefinition, World } from '../models/types';
import { visibleObjects } from '../models/world';
import { draughtKind, draughtPercent } from './combat';
import { gearText, joinList } from './describe';
import { resolveTarget } from './keywords';
import { itemToTarget } from './targets';
import { itemLabels } from './itemNames';

/** Buying and selling. Anyone in the world with a `shop` does it, and prices are in models/gear.ts. */
export type TradeVerb = 'buy' | 'sell' | 'value' | 'identify';

/** A quarter of what the piece is worth, and never less than ten; a haggler pays less. */
export const identifyFee = (state: GameState, item: ItemDefinition): number => Math.max(10, Math.round(asks(state, item) / 4));

/** How far above the buyer's level the gear on show goes, and how many pieces for each slot. */
const ABOVE = 2;
const EACH = 3;
const SORTS = ['light', 'medium', 'heavy', 'small', 'large'];
/** The most of one thing in one go. */
const MOST = 50;

export const purse = (state: GameState) => inventoryQty(state.character, COINS);

export function shopsHere(world: World, state: GameState): GameObject[] {
  return visibleObjects(world, state, state.locationId).filter((object) => object.shop);
}

/** Plain gear around the buyer's level, so a shop grows with them and is never a wall of old swords. */
export function shopStock(world: World, state: GameState, keeper: GameObject): ItemDefinition[] {
  const { level } = state.character;
  const goods = (keeper.shop?.goods ?? []).flatMap((id) => world.items[id] ?? []);
  // The two best tiers of each kind of draught (or other tiered goods) the buyer is near.
  const tiered = goods.filter((item) => item.level !== undefined && item.level <= level + ABOVE).sort((a, b) => a.level! - b.level!);
  const strengths = [...new Set(tiered.map((item) => draughtKind(item) ?? 'other'))].flatMap((kind) =>
    tiered.filter((item) => (draughtKind(item) ?? 'other') === kind).slice(-2),
  );
  const gear = (keeper.shop?.slots ?? []).flatMap((slot) => {
    const sold = Object.values(world.items)
      .filter((item) => item.slot === slot && (item.source === 'shop' || item.source === 'both'))
      .filter((item) => (item.level ?? 1) <= level + ABOVE)
      .sort((a, b) => (a.level ?? 1) - (b.level ?? 1));
    // Where there are kinds or sizes, the best of each; elsewhere the last few.
    const sorts = [...new Set(sold.flatMap((item) => item.kind ?? item.size ?? []))];
    const kinded = sorts.sort((a, b) => SORTS.indexOf(a) - SORTS.indexOf(b)).flatMap((sort) => sold.filter((item) => (item.kind ?? item.size) === sort).slice(-1));
    return [...kinded, ...sold.filter((item) => !item.kind && !item.size).slice(-EACH)];
  });
  return [...strengths, ...goods.filter((item) => item.level === undefined), ...gear];
}

/** True when this shopkeeper buys this kind of item. */
export function keeperBuys(world: World, keeper: GameObject, item: ItemDefinition): boolean {
  if (!keeper.shop || sellPrice(item) <= 0) return false;
  if (keeper.shop.cards && !keeper.shop.slots?.length && !keeper.shop.goods?.length) return false;
  const slots = keeper.shop.slots ?? [];
  const goods = keeper.shop.goods ?? [];
  if (item.slot && slots.includes(item.slot)) return true;
  if (goods.includes(item.id)) return true;
  const goodsItems = goods.flatMap((id) => world.items[id] ?? []);
  if (item.food && goodsItems.some((each) => each.food)) return true;
  if (item.draught && goodsItems.some((each) => each.draught)) return true;
  // A general outfitter (carries both goods and equipment slots) buys trinkets, rings, and general gear.
  if (goods.length > 0 && slots.length > 0 && (!item.slot || slots.includes(item.slot))) return true;
  return false;
}

/** What a player could sell here: spare, and worth something. */
export function sellable(world: World, state: GameState): ItemDefinition[] {
  return state.character.inventory
    .filter((entry) => !entry.outcasteBound)
    .flatMap((entry) => world.items[entry.itemId] ?? [])
    .filter((item) => sellPrice(item) > 0 && spareQty(state.character, item) > 0);
}

/** What something to eat or drink does, in a few words. Nothing for anything else. */
export function goodsText({ food, draught, drinks = 1 }: ItemDefinition): string | undefined {
  if (food) return `heal ${food.times} times as fast for ${food.beats} beats`;
  if (!draught) return undefined;
  const each = 'spirit' in draught
    ? `+${Math.round(draughtShare(draught.both ? 'combined' : 'spirit').spirit * 100)}% spirit${draught.both ? ' and health' : ''}`
    : `+${draughtPercent()}% health`;
  return drinks > 1 ? `${each}, ${drinks} drinks` : each;
}

/** "3 loaves" is three of them, and "loaf" is one. */
function counted(asked: string): [number, string] {
  const [, number, words] = /^(\d+) (.+)$/.exec(asked) ?? [];
  return words ? [Number(number), words] : [1, asked];
}

export function listGear(world: World, state: GameState, keeper: GameObject): string {
  const stock = shopStock(world, state, keeper).map(
    (item) => `${item.name} (${goodsText(item) ?? gearText(readBy(world, state.character, item))}), ${money(asks(state, item))}`,
  );
  return `${keeper.name} has: ${stock.join('; ')}.`;
}

function named(words: string, items: ItemDefinition[], labels = new Map<string, string>()): ItemDefinition | string {
  const found = resolveTarget(words, items.map((each) => itemToTarget(each, labels.get(each.id))));
  if (found.status === 'match') return items.find((item) => item.id === found.target.id)!;
  return found.status === 'ambiguous'
    ? `Which do you mean: ${joinList(found.candidates.map((each) => each.name))}?`
    : '';
}

export function trade(world: World, state: GameState, verb: TradeVerb, asked: string): string {
  const keepers = shopsHere(world, state);
  if (keepers.length === 0) return 'There is no shop here.';
  if (state.combat) return 'Not in the middle of a fight.';
  const { character } = state;
  const [count, words] = counted(asked);
  if (count < 1 || count > MOST) return `From 1 to ${MOST} at a time.`;
  const each = count > 1 ? `${count} of the` : 'the';

  if (verb === 'buy') {
    const item = named(words, keepers.flatMap((keeper) => shopStock(world, state, keeper)));
    if (typeof item === 'string') return item || `Nobody here sells "${words}". Type list to see what there is.`;
    const price = asks(state, item) * count;
    if (purse(state) < price) return `The price of ${each} ${item.shortName} is ${money(price)}, and you have ${money(purse(state))}.`;
    removeItem(character, COINS, price);
    addItem(character, item.id, count);
    const use = item.food ? 'eat' : item.draught ? 'drink' : item.slot === 'weapon' ? 'wield' : 'wear';
    return `You buy ${each} ${item.name} for ${money(price)}. Type ${use} ${item.shortName} to use it.`;
  }

  const carried = character.inventory.flatMap((entry) => world.items[entry.itemId] ?? []);
  const item = named(words, carried, itemLabels(world, state.character));
  if (typeof item === 'string') return item || `You are not carrying any "${words}".`;
  if (verb === 'sell' && character.inventory.some((entry) => entry.itemId === item.id && entry.outcasteBound)) {
    return 'Outcaste-bound items can only be kept in your personal vault or destroyed.';
  }
  if (verb === 'identify') {
    if (!hiding(world, character, item)) return `There is nothing more to learn about the ${item.shortName}.`;
    const fee = identifyFee(state, item);
    if (purse(state) < fee) return `To identify that costs ${money(fee)}, and you have ${money(purse(state))}.`;
    removeItem(character, COINS, fee);
    (character.identified ??= []).push(item.id);
    return `For ${money(fee)} it is looked over: ${item.name}: ${gearText(item)}.`;
  }
  const price = offers(state, item) * count;
  if (price === 0) return `Nobody here would give you anything for the ${item.shortName}.`;
  if (verb === 'sell' && !keepers.some((keeper) => keeperBuys(world, keeper, item))) {
    return `${keepers[0]!.name} does not buy ${item.name}.`;
  }
  if (verb === 'value') return `You would get ${money(price)} here for ${each} ${item.shortName}.`;
  if (spareQty(character, item) < 1) return `You are using the ${item.shortName}. Remove it first.`;
  if (spareQty(character, item) < count) return `You have only ${spareQty(character, item)} of the ${item.shortName} to sell.`;
  removeItem(character, item.id, count);
  addItem(character, COINS, price);
  return `You sell ${each} ${item.name} for ${money(price)}.`;
}
