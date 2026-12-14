import { addItem, removeItem, spareQty } from '../models/character';
import { COINS, money } from '../models/gear';
import type { GameObject, GameState, InventoryEntry, ItemDefinition, World } from '../models/types';
import { visibleObjects } from '../models/world';
import { joinList } from './describe';
import { resolveTarget } from './keywords';
import { purse } from './shop';
import { itemToTarget } from './targets';
import { itemLabels } from './itemNames';

/**
 * Money and things put away with a teller, where dying cannot leave them behind.
 * A guild's bank moves by the same rules, so each movement is worked out here and
 * then done in one step, or not at all.
 */
export type BankVerb = 'deposit' | 'withdraw' | 'balance';

/** How many different things one character's bank holds. */
export const BANK_HOLDS = 30;

export interface Vault {
  coins: number;
  items: InventoryEntry[];
}

export const savings = (state: GameState) => state.character.bank ?? 0;
export const banked = (state: GameState): InventoryEntry[] => state.character.vault ?? [];

export function tellerHere(world: World, state: GameState): GameObject | undefined {
  return visibleObjects(world, state, state.locationId).find((object) => object.teller);
}

export type Movement = { coins: number } | { item: ItemDefinition; qty: number };

const MONEY_WORDS = '(?:coins?|cr|credits|money)';

/**
 * What the words after DEPOSIT or WITHDRAW ask for, if it is really there to move.
 * Otherwise, why not.
 */
export function movement(world: World, state: GameState, vault: Vault, verb: 'deposit' | 'withdraw', words: string, shared = false): Movement | string {
  const storing = verb === 'deposit';
  const asked = words.trim().replace(/^(?:the|my|an?|some)\s+/, '');
  if (!asked) return `How much? Type ${verb} 50, or ${verb} all. ${storing ? 'Name a thing to put it away.' : 'Name a thing to take it out.'}`;

  const sum = new RegExp(`^(\\d+)(?:\\s*${MONEY_WORDS})?$`).exec(asked);
  const all = new RegExp(`^(?:(?:all|everything)(?:\\s+${MONEY_WORDS})?|${MONEY_WORDS})$`).test(asked);
  if (sum || all) {
    const there = storing ? purse(state) : vault.coins;
    if (there === 0) return storing ? 'You have no money on you.' : 'There is no money in the bank.';
    const coins = sum ? Number(sum[1]) : there;
    if (!Number.isSafeInteger(coins) || coins < 1) return 'She does not deal in amounts like that.';
    if (coins > there) return `${storing ? 'You have' : 'There is'} only ${money(there)} ${storing ? 'on you' : 'in the bank'}.`;
    return { coins };
  }
  if (/^[-+.\d]/.test(asked) && !/^\d+\s+[a-z]/.test(asked)) return 'She does not deal in amounts like that.';

  const [, number, name = asked] = /^(\d+)\s+(.+)$/.exec(asked) ?? [];
  const qty = Number(number ?? 1);
  if (!Number.isSafeInteger(qty) || qty < 1) return 'She does not deal in amounts like that.';
  const held = (storing ? state.character.inventory : vault.items)
    .filter((entry) => entry.itemId !== COINS)
    .flatMap((entry) => world.items[entry.itemId] ?? []);
  const labels = storing ? itemLabels(world, state.character) : new Map<string, string>();
  const found = resolveTarget(name.replace(/^(?:the|my|an?)\s+/, ''), held.map((each) => itemToTarget(each, labels.get(each.id))));
  if (found.status === 'ambiguous') return `Which: ${joinList(found.candidates.map((each) => each.name))}?`;
  if (found.status !== 'match') return storing ? `You are not carrying any "${name}".` : `There is no "${name}" in the bank.`;
  const item = world.items[found.target.ref.id]!;
  if (storing) {
    if (item.keyFor) return 'She will not take keys. They are for carrying.';
    if (shared && state.character.inventory.some((entry) => entry.itemId === item.id && entry.outcasteBound)) {
      return 'Outcaste-bound items can only be kept in your personal vault or destroyed.';
    }
    const spare = spareQty(state.character, item);
    if (spare < qty) return spare === 0 ? `You are using the ${item.shortName}. Take it off first.` : `You have only ${spare} to spare.`;
  } else {
    const there = vault.items.find((entry) => entry.itemId === item.id)!.qty;
    if (there < qty) return `There ${there === 1 ? 'is' : 'are'} only ${there} in the bank.`;
  }
  return { item, qty };
}

/** Does a movement that `movement` allowed. Returns what moved, in words, or why not. */
export function move(
  state: GameState,
  vault: Vault,
  verb: 'deposit' | 'withdraw',
  what: Movement,
  most: number,
): { done: string } | string {
  const storing = verb === 'deposit';
  const { character } = state;
  if ('coins' in what) {
    if (storing && !Number.isSafeInteger(vault.coins + what.coins)) return 'The bank cannot count that high.';
    if (storing) removeItem(character, COINS, what.coins);
    else addItem(character, COINS, what.coins);
    vault.coins += storing ? what.coins : -what.coins;
    return { done: money(what.coins) };
  }
  const { item, qty } = what;
  const from = storing ? character.inventory : vault.items;
  const entry = from.find((each) => each.itemId === item.id)!;
  const kept: Partial<InventoryEntry> = {
    ...(entry.state ? { state: { ...entry.state } } : {}),
    ...(entry.outcasteBound ? { outcasteBound: true, ...(entry.boundOwner ? { boundOwner: entry.boundOwner } : {}) } : {}),
  };
  if (storing) {
    // One kind at a time, or a bound copy would be stored as an ordinary one.
    if (qty > entry.qty) return `Put away ${entry.qty} at a time: a bound one goes on its own.`;
    const there = !entry.outcasteBound ? vault.items.find((each) => each.itemId === item.id && !each.outcasteBound) : undefined;
    if (!there && vault.items.length >= most) return `The bank holds ${most} different things, and it has them.`;
    if (entry.outcasteBound) {
      entry.qty -= qty;
      if (entry.qty <= 0) character.inventory.splice(character.inventory.indexOf(entry), 1);
    } else {
      removeItem(character, item.id, qty);
    }
    if (there) there.qty += qty;
    else vault.items.push({ itemId: item.id, qty, ...kept });
  } else {
    const had = !entry.outcasteBound && character.inventory.some((each) => each.itemId === item.id && !each.outcasteBound);
    entry.qty -= qty;
    if (entry.qty <= 0) vault.items.splice(vault.items.indexOf(entry), 1);
    if (entry.outcasteBound) {
      character.inventory.push({ itemId: item.id, qty, ...kept });
    } else {
      addItem(character, item.id, qty);
      if (!had && kept.state) character.inventory.find((each) => each.itemId === item.id && !each.outcasteBound)!.state = kept.state;
    }
  }
  return { done: qty > 1 ? `${qty} × ${item.name}` : item.name };
}

export function vaultText(world: World, vault: Vault): string {
  const things = vault.items.map(({ itemId, qty }) => `${world.items[itemId]?.name ?? itemId}${qty > 1 ? ` x${qty}` : ''}`);
  return `${money(vault.coins)}${things.length > 0 ? `, and ${joinList(things)}` : ', and no things'}`;
}

export function bank(world: World, state: GameState, verb: BankVerb, words = ''): string {
  if (!tellerHere(world, state)) return 'There is no teller here. Tansy is in the market.';
  if (state.combat) return 'Not in the middle of a fight.';
  const vault: Vault = { coins: savings(state), items: banked(state).map((entry) => ({ ...entry })) };
  const both = () => `You have ${vaultText(world, vault)} in the bank, and ${money(purse(state))} on you.`;
  if (verb === 'balance') return both();

  const what = movement(world, state, vault, verb, words);
  if (typeof what === 'string') return what;
  const moved = move(state, vault, verb, what, BANK_HOLDS);
  if (typeof moved === 'string') return moved;
  state.character.bank = vault.coins;
  state.character.vault = vault.items;
  return `You ${verb} ${moved.done}. ${both()}`;
}
