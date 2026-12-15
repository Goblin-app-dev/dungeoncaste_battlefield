/**
 * Quests are read off what has already been done: every kill and every thing examined is in the tally,
 * so a quest needs no accepting and nothing of its own to save but whether it has been paid. Pay is given
 * at the temple altar, where all experience is given.
 */
import { quests, type Quest, type QuestStage } from '../data/quests';
import { COINS, money } from '../models/gear';
import { addItem } from '../models/character';
import { gainXp } from '../models/progression';
import type { GameState, World } from '../models/types';
import { pieceOf } from './gearGen';

/** Where quests are paid: the temple, and the altar at the end of the calibration wing. */
export const ALTARS = ['temple-altar', 'calib-vestibule'];

export const stageDone = (state: GameState, stage: QuestStage): boolean =>
  (stage.kill ?? []).every((kind) => (state.tally[`kill:${kind}`] ?? 0) > 0) &&
  (stage.seen ?? []).every((id) => (state.tally[`seen:${id}`] ?? 0) > 0) &&
  (!stage.points ||
    Object.entries(stage.points.worth).reduce((sum, [kind, worth]) => sum + worth * (state.tally[`kill:${kind}`] ?? 0), 0) >= stage.points.need);

/** Shut for good: another choice was taken, or somebody it needed alive is not. */
const closed = (state: GameState, quest: Quest): boolean =>
  Boolean(quest.excludes?.some((id) => state.character.questsDone?.includes(id))) ||
  Boolean(quest.spare?.some((kind) => (state.tally[`kill:${kind}`] ?? 0) > 0));

export const questDone = (state: GameState, quest: Quest): boolean =>
  !closed(state, quest) &&
  (!quest.after || Boolean(state.character.questsDone?.includes(quest.after))) &&
  quest.stages.every((stage) => stageDone(state, stage));

export const questPaid = (state: GameState, quest: Quest): boolean => Boolean(state.character.questsDone?.includes(quest.id));

const begun = (state: GameState, quest: Quest): boolean => quest.stages.some((stage) => stageDone(state, stage));

/** Those worth telling this character about: anything under way, and what is near their level. */
export const openQuests = (state: GameState): Quest[] =>
  quests.filter((quest) => !questPaid(state, quest) && !closed(state, quest) && (begun(state, quest) || quest.level <= state.character.level + 3));

export const waitingPay = (state: GameState): Quest[] => quests.filter((quest) => !questPaid(state, quest) && questDone(state, quest));

/** A rare piece of this level. The same character and quest always find the same one. */
function rarePiece(level: number, quest: string): string {
  const seed = [...quest].reduce((sum, letter) => sum * 31 + letter.charCodeAt(0), 7) % 100000;
  return pieceOf(level, seed, 'rare');
}

/** Pays everything finished and unpaid, and says what was given. */
export function claimQuests(world: World, state: GameState): string[] {
  const paid: string[] = [];
  // Asked again after each payment: one quest can open the next, or shut its rival.
  for (let quest = waitingPay(state)[0]; quest; quest = waitingPay(state)[0]) paid.push(pay(world, state, quest));
  return paid;
}

function pay(world: World, state: GameState, quest: Quest): string {
    (state.character.questsDone ??= []).push(quest.id);
    const { xp, coins, gear } = quest.reward;
    const given = [`${xp} experience`];
    if (coins > 0) {
      addItem(state.character, COINS, coins);
      given.push(money(coins));
    }
    if (gear) {
      const id = rarePiece(gear, quest.id);
      addItem(state.character, id);
      given.push(world.items[id]!.name);
    }
    const levels = gainXp(world, state.character, xp);
    return `Quest done: ${quest.name}. The altar gives you ${given.join(', ')}.${levels.length ? ` You reach level ${levels.at(-1)}.` : ''}`;
}

export function questLog(state: GameState): string[] {
  const open = openQuests(state);
  const paid = quests.filter((quest) => questPaid(state, quest)).map((quest) => quest.name);
  return [
    ...(open.length ? [] : ['No quests are open to you yet.']),
    ...open.flatMap((quest) => [
      `${quest.name} (level ${quest.level}, ${quest.area}). ${quest.giver}`,
      ...quest.stages.map((stage) => `  ${stageDone(state, stage) ? '[x]' : '[ ]'} ${stage.text}`),
      ...(questDone(state, quest) ? ['  Done. Offer at the temple altar, or type claim there.'] : []),
    ]),
    ...(paid.length ? [`Finished: ${paid.join(', ')}.`] : []),
  ];
}
