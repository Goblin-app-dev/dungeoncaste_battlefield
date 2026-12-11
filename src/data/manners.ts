import type { GameLocation, GameObject } from '../models/types';

/**
 * What the description scan turned up, kept in one place: how things answer the obvious command,
 * and the things a room mentions that a player is sure to look at. Laid over the areas in `world.ts`.
 */
type Manner = Partial<Pick<GameObject, 'refusals' | 'responses' | 'find' | 'rings' | 'drinkHeals' | 'difficulty'>> & {
  actions?: GameObject['actions'];
  keywords?: string[];
};

const stands = (what: string): Manner => ({ refusals: { open: `The ${what} open already.` } });
const think: Manner = { refusals: { drink: 'You look at it, and think better of it.' } };
const sits: Manner = { actions: ['rest'] };

export const OBJECT_MANNERS: Record<string, Manner> = {
  'temple-gate': stands('gate stands'),
  'calib-door': stands('iron door stands'),
  'calib-exit-gate': stands('exit gate stands'),
  'dwarf-door': stands('great door stands'),
  'rusted-gates': { refusals: { open: 'The gates were forced open long ago, and have rusted that way.' } },
  'black-gate': stands('black gate stands'),
  'temple-doors': stands('doors stand'),
  'steel-door': { refusals: { open: 'It was torn open. There is nothing left to open.' } },
  'sewer-grate': { refusals: { open: 'It is already pushed to one side.' } },
  'calib-grate': { refusals: { open: 'It is wedged fast into the scale.' } },
  'store-shelves': { refusals: { take: 'The note is pinned up for everyone. Reading it will have to do.' } },
  'calib-jug': { refusals: { take: 'The mud will not give it up.' } },

  'calib-valve': { responses: { turn: 'You lean on the wheel. The spindle is seized, and it does not move.' } },
  'calib-winch': { responses: { turn: 'The winch is locked solid with scale.' } },
  'brass-valves': { responses: { turn: 'You think of what each one feeds, and take your hand away.' } },

  ivy: { refusals: { climb: 'The ivy is not strong enough to hold you.' } },
  bell: { rings: true, responses: { ring: 'You haul on the frayed rope. The bell booms out over the moor.' } },

  well: {
    actions: ['drink'],
    keywords: ['bucket'],
    drinkHeals: 1,
    responses: { drink: 'You drink from the bucket. The water is cold and clean.' },
    find: {
      verbs: ['lift', 'lower'],
      text: 'You haul up the bucket. There is clear water in it, good enough to drink.',
      again: 'The bucket stands full on the rim.',
    },
  },
  'fallen-tree': {
    keywords: ['hole', 'log'],
    find: {
      verbs: ['reach', 'search'],
      text: 'You reach in up to the shoulder. Your fingers close on a few coins.',
      again: 'There is only smooth wood in there now.',
      itemId: 'coins',
      qty: 6,
    },
  },

  'pen-trough': { actions: ['drink'], responses: { drink: 'It tastes of feathers.' } },
  'still-pool': think,
  'waist-water': think,
  'murky-water': think,
  'dark-pool': think,
  'old-well': think,

  benches: sits,
  'orc-throne-chair': sits,
  'hospital-beds': sits,
  'barrack-beds': sits,
  'toppled-benches': sits,
  'straw-beds': sits,
  'steel-ladder': { actions: ['climb'], difficulty: 'simple' },
};

interface RoomManner {
  /** Said after the description, so that no way out goes untold. */
  also?: string;
  details?: GameLocation['details'];
  /** What there is to say from up a tree here. */
  treeText?: string;
  /** More words that take an exit, by its label. */
  ways?: Record<string, string[]>;
}

const seen = (words: string, text: string) => ({ words: words.split(' '), text });

export const ROOM_MANNERS: Record<string, RoomManner> = {
  'sewer-junction': { ways: { up: ['ladder'] } },
  'miden-deep': {
    treeText: 'You climb as far as one of the small platforms. The ladder is coiled on it, and somebody has only just left.',
  },

  gatehouse: { also: 'A track goes south to the graveyard, and the road runs east to the city.' },
  'graveyard-road': { also: 'To the east the trees close into mist.' },
  'arachnos-edge': { also: 'The way back is west.' },
  'arachnos-threads': { also: 'Ways lead west, north and east between the trunks.' },
  'arachnos-pool': { also: 'The way back is south.' },
  'arachnos-lair': { also: 'The only way out is west.' },
  'haon-cabin': { also: 'The door is to the south.' },
  'haon-oak': { also: 'You could climb up.' },
  'haon-oak-top': { also: 'The only way is back down.' },
  'miden-dead-end': { also: 'The only way back is west.' },
  'miden-alcove': { also: 'The tunnel is to the west.' },
  'sewer-grand': { also: 'Other pipes open north and west.' },
  'sewer-valves': { also: 'The only way out is back up.' },
  'orc-barrier': { also: 'The goblin tunnel is to the north.' },
  'mine-hole': { also: 'The hole leads down.' },
  'mine-chamber': { also: 'The hole leads back up.' },
  'thalos-gate': { also: 'The city lies east, and the desert west.' },
  'thalos-street': { also: 'The street leads back west.' },
  'thalos-tower': { also: 'A way leads back down.' },

  'weapon-shop': {
    details: [seen('note counter', 'A small note on the counter: LIST shows what is for sale. BUY, SELL and VALUE do the rest.')],
  },
  'calib-cell': { details: [seen('moss glow', 'A grey-green moss. It gives just enough light to see that something has been scraping at it.')] },
  'east-gate': { details: [seen('smoke line', 'A thin line of smoke goes straight up, and stops. The top of it does not drift.')] },
  dump: {
    also: 'A way leads down among the pipes.',
    details: [seen('monocle lens', 'A monocle with a cracked lens. You look away to be sure of it, and it is not there.')],
  },
  bakery: { details: [seen('axe', 'A very good axe, hung high over the oven. There is dough dried on the edge, and under the dough a nick.')] },
  'grubby-inn': { details: [seen('club', 'A short club on two nails under the bar. The grip is worn pale.')] },
  'miden-hq': {
    also: 'The first tunnel leads back north.',
    details: [seen('crosses chalk', 'Rows of small white crosses, spaced for something much bigger than a goblin to stand on.')],
  },
  'orc-sick': { details: [seen('orcs orc', 'They lie on their pallets with their eyes open. One of them has too many joints in one arm.')] },
  'orc-theatre': {
    details: [
      seen('equipment tools instruments ledge lid', 'Saws, hooks and fine needles laid out in order of size under a clear lid. All of them are clean.'),
      seen('drain', 'The floor slopes to it from every side.'),
    ],
  },
  'mine-bones': { details: [seen('pile corner', 'Bones of several sizes, picked clean and stacked. Whoever stacked them was tidy.')] },
  'dwarf-hospital': { details: [seen('patients patient', 'Dwarves of grey stone under the blankets. One of them still has a spoon half way to the mouth.')] },
  'dwarf-queen': { details: [seen('courtiers courtier eye hats', 'Granite from the boots to the hats they are holding. One eye follows you.')] },
  'drow-house': { details: [seen('statues statue', 'Drow in black stone, posed as though greeting a guest. None of them looks pleased about it.')] },
  'drow-hall': { details: [seen('weapons weapon wall walls', 'Every weapon you have ever seen, each on its own pegs. None of them will come away.')] },
  'drow-slaves': { details: [seen('whip', 'A drover’s whip, jammed in the hinge side of the door to hold it. Somebody wants this door to stay open.')] },
};
