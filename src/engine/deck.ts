import { NUMBER_CARDS, cardTier } from '../models/cards';
import { addItem, removeItem } from '../models/character';
import { COINS, money } from '../models/gear';
import { ROYAL_KITS } from '../data/skills';
import { arcanaOf, aspectNamed, lockedCards, royalOf, sameRank, unlocksLeft } from '../models/royals';
import type { GameState, World } from '../models/types';
import { describeCard, playCard, takeCard } from './cards';
import { drawAt } from './chance';
import { ASPECT_LEVEL } from './royalFight';
import { purse, shopsHere } from './shop';

/**
 * What a player does with the cards in their deck. Number cards are used, for good;
 * royal cards are slotted to look at, and locked to work. An unlock frees a locked one. A flagged card cannot be lost.
 */
export type CardVerb = 'use' | 'unslot' | 'lock' | 'unlock' | 'flag' | 'unflag' | 'buy' | 'sell' | 'trade' | 'drop';

const STOCK = 4;

export const unlocksText = (count: number) => `You have ${count} ${count === 1 ? 'unlock' : 'unlocks'} left.`;

export const isFlagged = (state: GameState, card: string) => Boolean(state.flagged?.includes(card));
export const slotted = (state: GameState) => state.character.slots ?? [];

export function atScholar(world: World, state: GameState): boolean {
  return shopsHere(world, state).some((keeper) => keeper.shop?.cards);
}

/** A random handful of number cards, new at each level. What you own is never for sale. */
export function scholarStock(state: GameState): string[] {
  const place = 4_000_000 + state.character.level * 100;
  const sold = state.sold?.level === state.character.level ? state.sold.cards : [];
  return NUMBER_CARDS.map((card, index) => ({ card, order: drawAt(state.seed, place + index) }))
    .sort((a, b) => a.order - b.order)
    .slice(0, STOCK)
    .map(({ card }) => card)
    .filter((card) => !sold.includes(card) && !ownsCard(state, card));
}

/** For the very card you want, with five others of its tier or better. Low, middling and high. */
const FEES = [50, 250, 1000];
/** Cards given up for one of your choosing. */
export const TRADE_CARDS = 5;

export function tradeFee(card: string): number {
  return FEES[cardTier(card) - 1]!;
}

/** For one the scholar happens to have. */
export function cardPrice(card: string): number {
  return tradeFee(card) / 2;
}

export function cardOffer(card: string): number {
  return royalOf(card) ? 40 : 5 * cardTier(card);
}

/** The five that would go: the lowest that will do, and never a flagged one. */
export function tradeCards(state: GameState, wanted: string): string[] {
  return (state.heldCards ?? [])
    .filter((card) => !royalOf(card) && !isFlagged(state, card) && cardTier(card) >= cardTier(wanted))
    .sort((a, b) => parseInt(a, 10) - parseInt(b, 10))
    .slice(0, TRADE_CARDS);
}

export const ownsCard = (state: GameState, card: string) =>
  state.character.cards.includes(card) || Boolean(state.heldCards?.includes(card));

export function listCards(state: GameState): string {
  const stock = scholarStock(state);
  if (stock.length === 0) return `"Nothing left. Come back when you have grown."`;
  return `The scholar fans out some cards: ${stock
    .map((card) => `${card} (${describeCard(card)}), ${money(cardPrice(card))}`)
    .join('; ')}. For any other, bring ${TRADE_CARDS} you do not need and type trade for and its name.`;
}

/** Gives a slotted card one of its two Aspects. */
export function chooseAspect(state: GameState, words: string): string {
  const found = aspectNamed(words);
  if (!found) return 'There is no Aspect of that name. The royal card help lists them all: type royals.';
  const { card, index } = found;
  const { name } = ROYAL_KITS[card]!.aspects[index]!;
  if (state.combat) return 'Not in the middle of a fight.';
  if (!slotted(state).includes(card)) return `Slot the ${card} first. ${name} is one of its two.`;
  if (state.character.level < ASPECT_LEVEL) return `Aspects wait for level ${ASPECT_LEVEL}.`;
  if (state.character.aspects?.[card] === index) return `The ${card} already has the ${name}.`;
  state.character.aspects = { ...state.character.aspects, [card]: index };
  return `The ${card} takes the ${name}.`;
}

export function cardCommand(world: World, state: GameState, verb: CardVerb, card: string): string {
  const { character } = state;
  const held = (state.heldCards ??= []);
  const take = () => held.splice(held.indexOf(card), 1);

  if (state.combat && (['unslot', 'lock', 'unlock'].includes(verb) || (verb === 'use' && royalOf(card)))) {
    return 'Not in the middle of a fight.';
  }
  if (verb === 'flag') {
    if (isFlagged(state, card)) return `The ${card} is already flagged.`;
    (state.flagged ??= []).push(card);
    return `You flag the ${card}. If you have it or find it, you cannot drop or sell it.`;
  }
  if (verb === 'unflag') {
    if (!isFlagged(state, card)) return `The ${card} is not flagged.`;
    state.flagged = state.flagged!.filter((each) => each !== card);
    return `The ${card} is no longer flagged.`;
  }
  if (verb === 'buy') {
    if (!atScholar(world, state)) return 'Nobody here is selling cards.';
    if (!scholarStock(state).includes(card)) return `The scholar does not have the ${card}.`;
    const price = cardPrice(card);
    if (purse(state) < price) return `The ${card} costs ${money(price)}, and you have ${money(purse(state))}.`;
    removeItem(character, COINS, price);
    takeCard(state, card);
    return `You buy the ${card} for ${money(price)}. It goes into your deck.`;
  }
  if (verb === 'trade') {
    if (!atScholar(world, state)) return 'Nobody here trades cards.';
    if (royalOf(card)) return 'The scholar trades number cards only. Royal cards are found.';
    if (ownsCard(state, card)) return `You already have the ${card}.`;
    const given = tradeCards(state, card);
    if (given.length < TRADE_CARDS) {
      return `For the ${card} the scholar wants ${TRADE_CARDS} unused number cards as high or higher, not flagged. You have ${given.length}.`;
    }
    const fee = tradeFee(card);
    if (purse(state) < fee) return `The fee for the ${card} is ${money(fee)}, and you have ${money(purse(state))}.`;
    removeItem(character, COINS, fee);
    state.heldCards = held.filter((each) => !given.includes(each));
    takeCard(state, card);
    return `You give up the ${given.join(', the ')} and ${money(fee)}. The scholar turns over the ${card}, and it is yours.`;
  }
  const locked = lockedCards(character).includes(card);
  if (verb === 'lock') {
    if (!royalOf(card)) return 'Only royal cards are locked. A number card works once you use it.';
    if (!slotted(state).includes(card)) return `Slot the ${card} first.`;
    if (locked) return `The ${card} is already locked.`;
    character.locked = [...lockedCards(character), card];
    return `The ${card} locks into place, and works from now on. ${unlocksText(unlocksLeft(character))}`;
  }
  if (verb === 'unlock') {
    if (!locked) return `The ${card} is not locked.`;
    if (unlocksLeft(character) === 0) {
      return `You have no unlocks left. The next comes at level ${(Math.floor(character.level / 10) + 1) * 10}.`;
    }
    character.unlocksUsed = (character.unlocksUsed ?? 0) + 1;
    character.locked = lockedCards(character).filter((each) => each !== card);
    return `The ${card} comes loose. It does nothing until you lock a card there again. ${unlocksText(unlocksLeft(character))}`;
  }
  if (verb === 'unslot') {
    if (!slotted(state).includes(card)) return `The ${card} is not slotted.`;
    if (locked) return `The ${card} is locked in place. Unlock it first. ${unlocksText(unlocksLeft(character))}`;
    character.slots = slotted(state).filter((each) => each !== card);
    held.push(card);
    return `The ${card} goes back into your deck.`;
  }

  if (character.cards.includes(card)) return `The ${card} is already in use, and stays in use.`;
  if (slotted(state).includes(card)) {
    return verb === 'use' ? `The ${card} is already slotted.${locked ? '' : ' Lock it to make it work.'}` : `Unslot the ${card} first.`;
  }
  if (!held.includes(card)) return `You do not have the ${card}.`;

  if (verb === 'use') {
    if (royalOf(card)) {
      const taken = sameRank(slotted(state), card);
      if (taken) {
        return `You can slot one king, one queen and one jack. ${lockedCards(character).includes(taken) ? 'Unlock and unslot' : 'Unslot'} the ${taken} first.`;
      }
      take();
      character.slots = [...slotted(state), card];
      const arcana = arcanaOf(character.slots);
      return `You slot the ${card}. It is only a preview until you lock it: lock ${card}.${arcana ? ` Together your three cards make ${arcana.title}.` : ''}`;
    }
    take();
    playCard(world, state, card);
    return '';
  }

  if (isFlagged(state, card)) return `The ${card} is flagged, so you keep it. Unflag it first.`;
  if (verb === 'sell') {
    if (!atScholar(world, state)) return 'Nobody here is buying cards.';
    take();
    const { level } = character;
    const sold = state.sold?.level === level ? state.sold.cards : [];
    state.sold = { level, cards: [...sold, card] };
    addItem(character, COINS, cardOffer(card));
    return `The scholar gives you ${money(cardOffer(card))} for the ${card}.`;
  }
  take();
  return `You let the ${card} fall. It is gone before it lands.`;
}
