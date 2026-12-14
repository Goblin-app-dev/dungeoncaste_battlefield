import { hasItem, miniatureXp } from '../models/character';
import { NUMBER_CARDS } from '../models/cards';
import { xpForLevel } from '../models/progression';
import { statsLeft } from '../models/stats';
import type { GameState, LocationId, World } from '../models/types';
import { itemsInside } from '../models/world';
import { inCombat, mobsHere } from './combat';
import { findJack } from './cards';
import { hasTried, markTried } from './search';
import { wayTo } from './way';

/**
 * The first ten minutes, one thing at a time. Each step is read off the state, so it can be done
 * early, late or by accident, and nothing has to be undone. A new character is first walked
 * through the Calibration Wing. It is over by level 3.
 */
export interface GuideStep {
  /** Counted from 1. */
  number: number;
  of: number;
  text: string;
  /** The next thing to type. */
  command?: string;
}

/** What to do, where, and the command once there. */
type Task = [text: string, room: LocationId, command: string];

interface Lesson {
  done: (state: GameState) => boolean;
  task: (world: World, state: GameState) => Task;
}

const UNTIL = 3;
const YARD = ['training-yard', 'training-pen', 'training-store'];

const WING = [
  'calib-cell', 'calib-cistern', 'calib-aqueduct', 'calib-gallery',
  'calib-sump', 'calib-sluice', 'calib-vault', 'calib-vestibule',
];
const CRATE = 'calib-crate';
const PIPE = 'rusted-iron-pipe';

const offered = (state: GameState) => (state.tally.offered ?? 0) > 0;
const opened = (state: GameState) => state.objectStates[CRATE]?.looted === true;
const inCrate = (state: GameState) => itemsInside(state, CRATE).length > 0;
const unused = (state: GameState) => state.heldCards?.find((card) => NUMBER_CARDS.includes(card));

/** Something in these rooms that is still standing, here if possible. */
function prey(world: World, state: GameState, rooms = YARD): [room: LocationId, command: string] {
  const standing = (room: LocationId) => mobsHere(world, { ...state, locationId: room })[0];
  const room = [...rooms.filter((id) => id === state.locationId), ...rooms].find(standing);
  return room ? [room, `attack ${standing(room)!.def.shortName}`] : [rooms[0]!, 'wait'];
}

/** The wing where a new character wakes. */
const CALIBRATION: Lesson[] = [
  {
    done: opened,
    task: () => ['Open the crate. If you know this game already, type recall to leave for the city now.', 'calib-cell', 'open crate'],
  },
  {
    done: (state) => state.character.equipment.weapon === PIPE || (!inCrate(state) && !hasItem(state.character, PIPE)),
    task: (_, state) =>
      inCrate(state)
        ? ['Take what is in the crate.', 'calib-cell', 'get all crate']
        : ['Wield the pipe. It hits harder than your dagger.', state.locationId, 'wield pipe'],
  },
  {
    done: (state) => !unused(state),
    task: (_, state) => ['Use your card. It helps in every fight from then on.', state.locationId, `use ${unused(state)}`],
  },
  {
    done: (state) => (state.tally.kills ?? 0) > 0,
    task: (world, state) => ['Win a fight. Nothing here strikes first. Right-click a creature, or press and hold it, to see your choices.', ...prey(world, state, WING)],
  },
  {
    done: offered,
    task: (world, state) => {
      // Enough for level 2 is worth the walk; until then, fight on.
      const carried = miniatureXp(world, state.character);
      return carried > 0 && state.character.xp + carried >= xpForLevel(2)
        ? ['Offer your miniatures on the altar at the north end. A kill alone gives no experience.', 'calib-vestibule', 'offer miniatures']
        : ['Fight your way north. Each creature leaves a miniature. Rest when you are hurt.', ...prey(world, state, WING)];
    },
  },
  {
    done: () => false,
    task: () => ['The way out is north of the altar. It leads to the city, and there is no way back.', 'calib-vestibule', 'go north'],
  },
];

const LESSONS: Lesson[] = [
  {
    done: (state) => hasTried(state, 'gift', 'scholar'),
    task: () => ['The scholar in the temple, just south of the altar, has a card for you.', 'temple', 'talk to scholar'],
  },
  {
    done: (state) => hasTried(state, 'drink', 'fountain'),
    task: () => ['Drink from the fountain. You wake here if you die, and resting beside it heals you fastest.', 'temple-square', 'drink from fountain'],
  },
  {
    done: (state) => hasTried(state, 'ask-miniatures', 'priest') || offered(state),
    task: () => ['Ask Mother Ashlin about miniatures. She is at the altar, in the temple north of the fountain.', 'temple-altar', 'ask ashlin about miniatures'],
  },
  {
    done: (state) => (state.tally.kills ?? 0) > 0,
    task: (world, state) => ['Win a fight. Nothing in the training yard, south of the market, strikes first.', ...prey(world, state)],
  },
  {
    done: offered,
    task: (world, state) =>
      miniatureXp(world, state.character) > 0
        ? ['Take the miniature to the altar in the temple, and offer it. A kill alone gives no experience.', 'temple-altar', 'offer miniatures']
        : ['You have no miniature to offer. Win another fight in the training yard.', ...prey(world, state)],
  },
  {
    done: (state) => state.character.level > 1,
    task: (world, state) =>
      state.character.xp + miniatureXp(world, state.character) >= xpForLevel(2)
        ? ['You are carrying enough to reach level 2. Offer it at the temple altar.', 'temple-altar', 'offer miniatures']
        : ['Reach level 2. Fight, rest when you are hurt, and offer what they leave.', ...prey(world, state)],
  },
  {
    done: (state) => statsLeft(state.character.attributes, state.character.level, state.character.traded) === 0,
    task: (_, state) => ['You have points to spend. Use the + buttons on the Character tab, or type train and a stat.', state.locationId, 'character'],
  },
  {
    done: (state) => hasTried(state, 'help', 'areas'),
    task: (_, state) => ['Shops are on Main Street, and camp leaves the game with everything kept. This says where to go next.', state.locationId, 'help areas'],
  },
];

/** What the scholar says on giving a random jack, the first time anyone talks to them. */
export function scholarGift(state: GameState): string | undefined {
  if (hasTried(state, 'gift', 'scholar')) return undefined;
  markTried(state, 'gift', 'scholar');
  const jack = findJack(state);
  return jack
    ? `"You lasted. Most do not. I never sell royals, but this one has been asking for you." The scholar gives you the ${jack}. Type slot ${jack}, then lock ${jack}, to use it. "And the altar just north of me takes your miniatures, whenever you have more."`
    : '"You lasted. I had a jack put by for you, but I see you have them all."';
}

export function guideStep(world: World, state: GameState): GuideStep | undefined {
  if (state.guide === 'off' || state.character.level >= UNTIL) return undefined;
  const lessons = WING.includes(state.locationId) ? CALIBRATION : LESSONS;
  const index = lessons.findIndex((lesson) => !lesson.done(state));
  if (index < 0) return undefined;
  const [text, room, command] = lessons[index]!.task(world, state);
  return { number: index + 1, of: lessons.length, text, command: nextCommand(world, state, room, command) };
}

function nextCommand(world: World, state: GameState, room: LocationId, command: string): string | undefined {
  if (inCombat(world, state)) return undefined;
  if (state.locationId !== room) {
    const way = wayTo(world, state, room);
    return way && `go ${way}`;
  }
  const { hp } = state.character;
  // Someone brand new is told to rest sooner.
  const enough = hp.max * (WING.includes(state.locationId) ? 0.75 : 0.5);
  if (!command.startsWith('attack') || hp.current >= enough) return command;
  return state.resting ? undefined : 'rest';
}

/** GUIDE, GUIDE OFF and GUIDE ON. */
export function guide(world: World, state: GameState, setting?: string): string {
  if (setting === 'off') {
    state.guide = 'off';
    return 'You will find your own way. Type guide on to have it back.';
  }
  if (setting === 'on') delete state.guide;
  const step = guideStep(world, state);
  if (step) return `${step.number} of ${step.of}: ${step.text}${step.command ? ` Next: ${step.command}.` : ''}`;
  return state.guide === 'off'
    ? 'The guide is off. Type guide on to have it back.'
    : 'You know the way by now. Type help for anything else, and help areas for where to go.';
}
