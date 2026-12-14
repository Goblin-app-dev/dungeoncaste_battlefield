import { attributeValue, hasItem, miniatureXp } from '../models/character';
import { NUMBER_CARDS } from '../models/cards';
import { xpForLevel } from '../models/progression';
import { areas } from '../data/areas';
import { unlocksLeft } from '../models/arts';
import { ATTRIBUTE_LABELS, statsLeft } from '../models/stats';
import type { AttributeId, GameState, LocationId, World } from '../models/types';
import { itemsInside } from '../models/world';
import { inCombat, mobsHere } from './combat';
import { findJack } from './cards';
import { helpOn } from '../data/help';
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

/** What is waiting to be spent, or nothing. */
export function unspent(state: GameState): string | undefined {
  const { character } = state;
  const points = statsLeft(character.attributes, character.level, character.traded);
  const unlocks = unlocksLeft(character);
  const waiting = [
    ...(points > 0 ? [`${points} stat point${points === 1 ? '' : 's'} (type train and a stat, such as train might)`] : []),
    ...(unlocks > 0 ? [`${unlocks} combat skill unlock${unlocks === 1 ? '' : 's'} (see the Skills tab)`] : []),
  ];
  return waiting.length > 0 ? `You have ${waiting.join(' and ')} to spend.` : undefined;
}

type Area = (typeof areas)[number];

/** How to get to an area from here, in words. */
function route(world: World, state: GameState, area: Area): string {
  if (area.rooms.some((room) => room.id === state.locationId)) return 'You are there now.';
  const way = area.rooms.map((room) => wayTo(world, state, room.id)).find(Boolean);
  return `It is ${area.way}.${way ? ` Start with: go ${way}.` : ''}`;
}

const span = ([low, high]: [number, number]) => (low === high ? `level ${low}` : `levels ${low} to ${high}`);

/** The areas HELP AREAS gives away that this world has and that hold monsters. */
const known = (world: World) =>
  areas.filter((area) => area.way && area.rooms.some((room) => world.locations[room.id]) && area.rooms.some((room) => room.mobs?.length));

/** What to do now, for someone past the first lessons. */
function advice(world: World, state: GameState): string[] {
  const { character } = state;
  const said: string[] = [];
  const points = unspent(state);
  if (points) said.push(points);
  if (miniatureXp(world, character) > 0) {
    said.push('You carry miniatures. Offer them at the temple altar: that is the only way to gain experience.');
  }
  if (character.hp.current < character.hp.max * 0.5) said.push('You are badly hurt. Type rest before you fight again.');
  const fit = known(world)
    .filter((area) => area.levels[0] <= character.level && character.level <= area.levels[1])
    .sort((a, b) => b.levels[0] - a.levels[0])
    .slice(0, 2);
  if (fit.length === 0) said.push('I know of no hunting ground made for your level. Type help areas, and take the highest.');
  for (const area of fit) said.push(`Hunt in ${area.title}, ${span(area.levels)}. ${route(world, state, area)}`);
  return said;
}

/** Answers a question from the areas, the character and the help pages. */
function answer(world: World, state: GameState, asked: string): string[] {
  const words = asked.toLowerCase().replace(/[?!.,]/g, '');
  const area = known(world).find((each) => words.includes(each.title.toLowerCase().replace(/^the /, '')));
  if (area) return [`${area.title}, ${span(area.levels)}. ${route(world, state, area)}`];
  if (/\b(next|now|where|what should|stuck|go)\b/.test(words)) return advice(world, state);
  if (/\b(point|points|unspent|spend|train)\b/.test(words)) {
    return [unspent(state) ?? 'You have nothing waiting to be spent. You get more with each level.'];
  }
  const stat = (Object.keys(ATTRIBUTE_LABELS) as AttributeId[]).find((id) => words.split(/\s+/).includes(id));
  // The longest word that has a page, so "how do I rest" finds rest and not a filler word.
  const topic = [words, ...words.split(/\s+/).filter((word) => word.length > 2).sort((a, b) => b.length - a.length)]
    .map((word) => helpOn(word))
    .find(Boolean);
  const own = stat ? [`Your ${ATTRIBUTE_LABELS[stat]} is ${attributeValue(world, state.character, stat)}.`] : [];
  if (topic) return [...topic.text, ...own];
  return own.length > 0 ? own : ['I do not know that one. Ask me what to do next, about an area by name, or about a word in help.'];
}

/** GUIDE, GUIDE OFF, GUIDE ON and GUIDE with a question. */
export function guide(world: World, state: GameState, asked?: string): string[] {
  if (asked === 'off') {
    state.guide = 'off';
    return ['You will find your own way. Type guide on to have it back.'];
  }
  if (asked === 'on') delete state.guide;
  else if (asked) return answer(world, state, asked);
  const step = guideStep(world, state);
  if (step) return [`${step.number} of ${step.of}: ${step.text}${step.command ? ` Next: ${step.command}.` : ''}`];
  return advice(world, state);
}
