/**
 * The few things a new player is told, each once, in a pop-up. Like the guide, each is read off
 * the state. Which have been seen is for the page to remember.
 */
import { miniatureXp } from '../models/character';
import { COINS } from '../models/gear';
import { xpForLevel } from '../models/progression';
import { statsLeft } from '../models/stats';
import type { GameState, World } from '../models/types';
import { purse } from './shop';

export interface Tip {
  id: string;
  title: string;
  lines: string[];
}

const UNTIL = 3;

interface Rule {
  id: string;
  when: (world: World, state: GameState) => boolean;
  tip: (world: World, state: GameState) => Omit<Tip, 'id'>;
}

const inWing = (state: GameState) => state.locationId.startsWith('calib-');
const miniature = (world: World, state: GameState) =>
  state.character.inventory.map((entry) => world.items[entry.itemId]).find((item) => item?.miniature);

const RULES: Rule[] = [
  {
    id: 'wake',
    when: (_, state) => state.locationId === 'calib-cell' && !state.objectStates['calib-crate']?.looted,
    tip: () => ({
      title: 'First steps',
      lines: [
        'Open the crate. The buttons by the command box offer the next thing to do.',
        'If you know this game already, type recall to leave for the city now.',
      ],
    }),
  },
  {
    id: 'cards',
    when: (_, state) => state.objectStates['calib-crate']?.looted === true && inWing(state),
    tip: () => ({
      title: 'The pipe and your first card',
      lines: [
        'Take the pipe and wield it: it hits harder than your dagger. Tap anything in your inventory to see its numbers.',
        'A number card, once used, helps in every fight for good. Clubs add damage, diamonds take some off what hits you, spades make you harder to hit, hearts add health.',
        'To fight, tap a creature. Right-click it, or press and hold, for your other choices. Nothing here strikes first.',
      ],
    }),
  },
  {
    id: 'miniature',
    when: (world, state) => miniature(world, state) !== undefined,
    tip: (world, state) => ({
      title: 'Wait. What is that?',
      lines: [
        `Where the creature fell there is only this: ${miniature(world, state)!.name}.`,
        miniature(world, state)!.description,
        'A kill teaches you nothing by itself. Offer miniatures on an altar for experience, or eat one to mend.',
      ],
    }),
  },
  {
    id: 'coins',
    when: (_, state) => purse(state) > 0,
    tip: (world) => ({
      title: world.items[COINS]!.name,
      lines: [
        world.items[COINS]!.description,
        'This is money, counted in CR. Shops take it, and a bank will keep it. Tap the amount in your inventory to read this again.',
      ],
    }),
  },
  {
    id: 'altar',
    when: (world, state) =>
      inWing(state) && state.character.level === 1 && state.character.xp + miniatureXp(world, state.character) >= xpForLevel(2),
    tip: () => ({
      title: 'Enough for level 2',
      lines: [
        'Take your miniatures to the altar at the north end and offer them.',
        'The way out is north of the altar. It leads to the temple in the city, and there is no way back.',
      ],
    }),
  },
  {
    id: 'points',
    when: (_, state) => state.character.level > 1 && statsLeft(state.character.attributes, state.character.level, state.character.traded) > 0,
    tip: () => ({
      title: 'A new level',
      lines: ['You have points to spend. Use the + buttons on the Character tab, or type train and a stat.'],
    }),
  },
  {
    id: 'city',
    when: (_, state) => !inWing(state) && state.locationId === 'temple-altar',
    tip: () => ({
      title: 'The city',
      lines: [
        'This altar takes miniatures. The fountain, south of the temple, is where you wake if you die, and resting beside it heals fastest.',
        'Type help areas for where to go, and use Log out to leave the game with everything kept.',
      ],
    }),
  },
];

/** The first thing worth saying now that has not been said. */
export function dueTip(world: World, state: GameState, seen: ReadonlySet<string>): Tip | undefined {
  if (state.guide === 'off' || state.character.level >= UNTIL) return undefined;
  const rule = RULES.find((each) => !seen.has(each.id) && each.when(world, state));
  return rule && { id: rule.id, ...rule.tip(world, state) };
}
