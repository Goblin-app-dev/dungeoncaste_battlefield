import { changeHealth } from '../models/progression';
import type { AchievementDefinition, GameState, MobRank, World } from '../models/types';
import {
  NUMBER_CARDS,
  achievementMax,
  cardWorth,
  cardsFromLevels,
  suitOf,
  suitText,
} from '../models/cards';
import { ROYAL_IDS, royalOf } from '../models/royals';
import { drawAt } from './chance';
import { tally } from './records';
import { log } from './state';

/** Percent chance an achievement is given when it comes true. Missed, it never comes again. */
export const ACHIEVEMENT_CHANCE = 10;

/** Cards found as loot, counted in `state.tally`. */
export const CARDS_FOUND = 'cards-found';

/** Percent chance that a kill leaves a card (pip or royal). */
export const CARD_DROP: Record<MobRank, number> = { training: 0, normal: 1, 'mini-boss': 12, boss: 100 };

/** Worked out from the kill count, so it never shifts the draws fights use. */
export function dropsCard(state: GameState, rank: MobRank): boolean {
  return drawAt(state.seed, 2_000_000 + (state.tally.kills ?? 0)) < CARD_DROP[rank];
}

/** Cards that achievements and levels have paid out, counted in `state.tally`. */
const CARDS_PAID = 'cards-paid';
const CARDS_DRAWN = 'cards-drawn';
/** Percent of non-mob found cards (e.g. chests) that are royal. */
const ROYAL_CHANCE = 10;
/** Percent of dropped cards from kills that are royal, by foe rank. */
export const ROYAL_CHANCE_BY_RANK: Record<MobRank, number> = {
  training: 2,
  normal: 10,
  'mini-boss': 45,
  boss: 80,
};

/** How many achievements have triggered at the level the player is on. */
export function achievedHere(state: GameState): number {
  return state.tally[`achieved:${state.character.level}`] ?? 0;
}

const missed = (state: GameState, id: string) => Boolean(state.tally[`missed:${id}`]);

/** Pools open as the player levels, and stay open. A missed one is gone, and opens what followed it. */
export function openAchievements(world: World, state: GameState): AchievementDefinition[] {
  return world.achievements.filter(
    (entry) =>
      entry.level <= state.character.level &&
      !missed(state, entry.id) &&
      (!entry.after || state.achievements.includes(entry.after) || missed(state, entry.after)),
  );
}

/** One draw for each character and achievement, apart from the draws fights use. */
export function isGiven(state: GameState, id: string): boolean {
  let at = 0;
  for (const letter of id) at = (at * 31 + letter.charCodeAt(0)) % 1_000_000;
  return drawAt(state.seed, 7_000_000 + at) < ACHIEVEMENT_CHANCE;
}

export function describeCard(card: string): string {
  const royal = royalOf(card);
  if (royal) return royal.skills.map((skill) => skill.name).join(', ');
  return suitText(suitOf(card), cardWorth(card));
}

export function playCard(world: World, state: GameState, card: string): void {
  const { character } = state;
  changeHealth(world, character, () => character.cards.push(card));
  log(state, 'system', `You use the ${card}: ${describeCard(card)}.`);
}

/** Into the deck, and shown to the player. */
export function takeCard(state: GameState, card: string): void {
  (state.heldCards ??= []).push(card);
  (state.newCards ??= []).push(card);
}

/** One particular card the player does not have, or nothing if none is left. */
function drawCard(state: GameState, from: string[]): string | undefined {
  const { cards, slots = [] } = state.character;
  const left = from.filter(
    (card) => !cards.includes(card) && !slots.includes(card) && !state.heldCards?.includes(card),
  );
  tally(state, CARDS_DRAWN);
  const draw = drawAt(state.seed, 3_000_000 + state.tally[CARDS_DRAWN]!);
  const card = left[Math.floor((draw / 100) * left.length)];
  if (card) takeCard(state, card);
  return card;
}

/** Loot, with royal odds scaled by foe rank (bosses have a high chance of dropping a royal). */
export function findCard(state: GameState, numbersOnly = false, rank?: MobRank): string | undefined {
  const royalChance = rank ? ROYAL_CHANCE_BY_RANK[rank] : ROYAL_CHANCE;
  const royal = !numbersOnly && drawAt(state.seed, 6_000_000 + (state.tally[CARDS_DRAWN] ?? 0)) < royalChance;
  const card =
    (royal ? drawCard(state, ROYAL_IDS) : undefined) ??
    drawCard(state, NUMBER_CARDS) ??
    (numbersOnly ? undefined : drawCard(state, ROYAL_IDS));
  if (card) tally(state, CARDS_FOUND);
  return card;
}

/** A jack the player does not have, if there is one. */
export function findJack(state: GameState): string | undefined {
  const card = drawCard(state, ROYAL_IDS.filter((id) => id.startsWith('jack')));
  if (card) tally(state, CARDS_FOUND);
  return card;
}

/** Pays the number cards owed for achievements and levels into the deck. */
function payCards(state: GameState): void {
  const { character } = state;
  // Saves from before this was counted: what they hold is what they were paid.
  state.tally[CARDS_PAID] ??= Math.max(
    0,
    character.cards.length + (state.heldCards?.length ?? 0) - (state.tally[CARDS_FOUND] ?? 0),
  );
  while (state.tally[CARDS_PAID]! < state.achievements.length + cardsFromLevels(character.level)) {
    tally(state, CARDS_PAID);
    const card = drawCard(state, NUMBER_CARDS);
    if (card) log(state, 'system', `You earn the ${card}: ${describeCard(card)}. It is in your deck until you use it.`);
  }
}

/** Run after anything happens: record what was just achieved and pay for it. */
export function settleCards(world: World, state: GameState): void {
  payCards(state);
  const next = () => {
    const full = achievedHere(state) >= achievementMax(state.character.level);
    return openAchievements(world, state).find(
      (entry) => (entry.sure || !full) && !state.achievements.includes(entry.id) && entry.done(state, world),
    );
  };
  // One at a time, because finishing a tier or gaining a level can open the next.
  for (let entry = next(); entry; entry = next()) {
    if (!entry.sure && !isGiven(state, entry.id)) {
      state.tally[`missed:${entry.id}`] = 1;
      continue;
    }
    state.achievements.push(entry.id);
    log(state, 'system', `Achievement: ${entry.name}.`);
    if (!entry.sure) tally(state, `achieved:${state.character.level}`);
    payCards(state);
  }
}
