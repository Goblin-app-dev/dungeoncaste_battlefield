import type { Area } from '../../models/types';
import { CORPSE_ID } from '../../models/world';

/** The ruined watchtower, west of Midgaard: the gatehouse, the hall, the upper floor and the cellar. */
export const watchtower: Area = {
  title: 'the watchtower', terrain: 'hall',
  levels: [1, 5],
  way: 'west of the temple square',
  level: 1,
  rooms: [
    {
      id: 'gatehouse',
      name: 'Ruined Gatehouse',
      description:
        'The road ends at a gatehouse half-swallowed by thorn and ivy. The watchtower rises behind it, its upper windows empty of glass. A heavy wooden door is set into the gatehouse wall, and rubble lies heaped against the stone.',
      lookText:
        'Ivy, rubble, a leaning signpost, and the door. The tower waits behind it all.',
      ambience: 'Wind moves through the ivy with a dry, papery sound.',
      keywords: ['gatehouse', 'outside', 'road', 'entrance'],
      objects: ['wooden-door', 'ivy', 'rusted-hook', 'rubble', 'signpost'],
      exits: [
        {
          to: 'hall',
          label: 'door',
          keywords: ['door', 'north', 'in', 'inside', 'tower', 'gate'],
          description: 'The gatehouse door, and the tower beyond it.',
          requires: [
            {
              kind: 'objectState',
              id: 'wooden-door.open',
              op: '==',
              value: true,
              message: 'The door is shut fast. You would have to open it first.',
            },
          ],
        },
        {
          to: 'graveyard-north',
          label: 'south',
          keywords: ['south', 'graveyard', 'graves', 'road', 'track', 'outside'],
          description: 'A gravel track runs south between dark trees, into the graveyard.',
        },
        {
          to: 'temple-square',
          label: 'east',
          keywords: ['east', 'city', 'midgaard', 'square', 'back'],
          description: 'The road runs east, back to the city of Midgaard.',
        },
      ],
      map: { x: 0, y: 7 },
    },
    {
      id: 'hall',
      name: 'Watchtower Ground Floor',
      description:
        "The tower's ground floor is a single round room, open to the rafters. A staircase spirals up the inner wall. Dust lies thick on the flagstones, and an iron-bound chest sits against the far wall beneath a suit of armor that has not moved in a very long time.",
      lookText:
        'Chest, armor, hearth, staircase, and dust that has been undisturbed for years — until the footprints.',
      ambience: 'Somewhere above, a loose shutter taps against stone.',
      keywords: ['hall', 'tower', 'ground floor', 'room'],
      objects: [
        'chest',
        'armor',
        'armor-cavity',
        'staircase',
        'footprints',
        'damaged-wall',
        'sealed-letter',
        'hearth',
        'trapdoor',
      ],
      exits: [
        {
          to: 'gatehouse',
          label: 'door',
          keywords: ['door', 'south', 'out', 'outside', 'gatehouse'],
        },
        {
          to: 'upper',
          label: 'staircase',
          keywords: ['stairs', 'staircase', 'up', 'climb', 'spiral'],
          difficulty: 'simple',
        },
        {
          to: 'cellar',
          label: 'trapdoor',
          difficulty: 'simple',
          keywords: ['trapdoor', 'hatch', 'down', 'cellar', 'descend'],
          hidden: true,
          revealedBy: 'trapdoor',
          requires: [
            {
              kind: 'objectState',
              id: 'trapdoor.open',
              op: '==',
              value: true,
              message: 'The trapdoor is closed. You would have to open it first.',
            },
          ],
        },
      ],
      map: { x: 0, y: 6 },
    },
    {
      id: 'upper',
      name: 'Watchtower Upper Floor',
      description:
        "The upper floor is a ring of broken windows. Wind moves freely through them. A great bronze bell hangs from the ceiling beam, and a raven's nest is wedged in the corner of a window frame.",
      lookText: 'A ring of broken windows, the great bronze bell, and a nest in one window frame. The staircase leads back down.',
      ambience: 'The bell rope sways without being touched.',
      keywords: ['upper', 'top', 'tower', 'room', 'floor'],
      objects: ['bell', 'nest', 'raven-feather', 'window'],
      exits: [
        {
          to: 'hall',
          label: 'staircase',
          difficulty: 'simple',
          keywords: ['stairs', 'staircase', 'down', 'descend'],
        },
      ],
      map: { x: 0, y: 5 },
    },
    {
      id: 'cellar',
      name: 'Watchtower Cellar',
      description:
        'The cellar smells of wet stone and old wine. Barrels stand along one wall, and a stone well opens in the floor. Water echoes far below.',
      lookText: 'Wet stone, a row of barrels and a stone well. The trapdoor leads back up.',
      ambience: 'Drip. Drip. Drip.',
      keywords: ['cellar', 'basement', 'under', 'room'],
      objects: ['barrels', 'well', 'strongbox'],
      exits: [
        {
          to: 'hall',
          label: 'trapdoor',
          keywords: ['trapdoor', 'hatch', 'up', 'stairs', 'climb'],
          difficulty: 'simple',
        },
      ],
      map: { x: 1, y: 6 },
    },
  ],

  objects: [
    {
      id: CORPSE_ID,
      name: 'Your Corpse',
      shortName: 'corpse',
      description:
        'It is you, down to the scar on the thumb, and a little smaller than you expected. Nobody should have to see this.',
      keywords: ['corpse', 'body', 'remains'],
      actions: ['examine'],
      state: { open: true },
      contents: [],
      kind: 'feature',
      fixed: true,
    },
    /* ---------------------------------------------------- ruined gatehouse */
    {
      id: 'wooden-door',
      name: 'Wooden Door',
      difficulty: 'easy',
      shortName: 'door',
      description:
        'The door is banded with iron gone orange with rust. The lock is old, but stubborn.',
      keywords: ['door', 'wooden', 'gate', 'entrance', 'oak'],
      actions: ['examine', 'open', 'close', 'unlock', 'pick_lock', 'listen', 'push', 'pull'],
      state: { open: false, locked: true },
      kind: 'feature',
      fixed: true,
      responses: { knock: 'You knock. The sound goes up the tower and does not come back down. Then, very late, one knock.',
        examine:
          'Scratches cluster around the keyhole, as though someone tried the lock often and without success. The hinges are on the inside.',
        listen: 'Beyond the door, something creaks — slow and deliberate, like a rope in the wind.',
        push: 'You push. The door holds fast in its frame.',
        pull: 'You haul on the iron ring. The hinges groan, but the door is barred from the far side.',
      },
      refusals: { attack: 'The oak is a hand thick and bound with iron. Only the lock will move it.' },
    },
    {
      id: 'ivy',
      name: 'Thick Ivy',
      shortName: 'ivy',
      description: "Ivy climbs the gatehouse wall, thick as a man's arm in places.",
      keywords: ['ivy', 'vine', 'vines', 'creeper', 'growth'],
      actions: ['examine', 'search', 'pull'],
      kind: 'feature',
      fixed: true,
      reveals: { search: ['rusted-hook'] },
      responses: {
        search:
          'You part the ivy with both hands. Something glints on a rusted hook behind it, and the leaves sigh shut again.',
        pull: 'You pull a strand of ivy free. It comes away with a sound like tearing paper.',
      },
    },
    {
      id: 'rusted-hook',
      name: 'Rusted Hook',
      shortName: 'hook',
      description: 'A rusted hook, and a small iron key hanging from it.',
      keywords: ['hook', 'key', 'iron', 'rusty'],
      actions: ['examine', 'take'],
      itemId: 'iron-key',
      hidden: true,
      discoveryText: 'A rusted hook behind the ivy holds a small iron key.',
    },
    {
      id: 'rubble',
      name: 'Heap of Rubble',
      shortName: 'rubble',
      description: 'Broken stone from the fallen parapet, heaped against the wall.',
      keywords: ['rubble', 'stones', 'debris', 'rocks'],
      actions: ['examine', 'search', 'push'],
      kind: 'feature',
      fixed: true,
      responses: {
        search: 'You shift a few stones. Beetles, dust, and nothing worth carrying.',
        push: 'The heap shifts and settles with a dry rattle.',
      },
    },
    {
      id: 'signpost',
      name: 'Weathered Signpost',
      shortName: 'sign',
      description:
        'A leaning post with a carved board. The paint has gone; the letters are cut deep: THE WATCHTOWER.',
      keywords: ['sign', 'signpost', 'post', 'marker', 'board'],
      actions: ['examine'],
      kind: 'feature',
      fixed: true,
    },

    /* ------------------------------------------------------- ground floor */
    {
      id: 'chest',
      name: 'Iron-Bound Chest',
      difficulty: 'easy',
      breakDifficulty: 'easy',
      shortName: 'chest',
      description:
        'An iron-bound chest against the far wall. The lock is bright where hands have worried at it.',
      keywords: ['chest', 'box', 'container', 'wooden', 'lid'],
      actions: ['examine', 'open', 'close', 'pick_lock', 'unlock', 'search', 'attack'],
      state: { locked: true, open: false, hp: 8 },
      hp: 8,
      contents: ['silver-locket', 'journal-page'],
      responses: {
        listen: 'You put your ear to the chest. Nothing moves inside.',
        examine:
          'An iron-bound chest, older than the tower it sits in. The lid is carved with a tower and a bell.',
      },
    },
    {
      id: 'armor',
      name: 'Suit of Plate Armor',
      breakDifficulty: 'simple',
      shortName: 'armor',
      description:
        'A suit of plate armor stands against the wall on a wooden frame. The visor is closed. Dust lies on its shoulders like snow.',
      keywords: ['armor', 'armour', 'suit', 'knight', 'statue', 'plate'],
      actions: ['examine', 'search', 'listen', 'attack', 'push', 'pull'],
      state: { hp: 8 },
      hp: 8,
      kind: 'feature',
      fixed: true,
      reveals: { search: ['armor-cavity'] },
      responses: {
        examine:
          'The armor is empty — you think. Its gauntlets are clenched. The breastplate is dented in one place, as if something struck it from inside.',
        listen: 'You listen at the visor. Silence, then a faint tick of metal cooling.',
        push: 'The armor rocks on its frame and settles. Something inside it shifts with a dull clank.',
        pull: 'You take the gauntlet and pull. The arm comes up an inch, then jams against the stand.',
        search:
          'You work the breastplate loose. It is hollow, and a brass key lies in the dark inside it.',
      },
    },
    {
      id: 'armor-cavity',
      name: 'Armor Cavity',
      shortName: 'cavity',
      description: 'A hollow space behind the breastplate. A brass key lies within.',
      keywords: ['cavity', 'hollow', 'inside', 'armor', 'key', 'brass'],
      actions: ['examine', 'take'],
      itemId: 'brass-key',
      hidden: true,
      discoveryText: 'The breastplate is hollow, and a brass key rests inside it.',
    },
    {
      id: 'staircase',
      name: 'Spiral Staircase',
      difficulty: 'simple',
      shortName: 'staircase',
      description: 'A spiral staircase climbs the inner wall. Several steps are cracked.',
      keywords: ['staircase', 'stairs', 'steps', 'spiral', 'up'],
      actions: ['examine', 'climb', 'listen', 'descend'],
      kind: 'feature',
      fixed: true,
      responses: {
        listen: 'The stairs creak, though no one is on them.',
        examine:
          'The treads are worn hollow in the middle. Near the top, one step has cracked clean through.',
      },
    },
    {
      id: 'footprints',
      name: 'Bare Footprints',
      difficulty: 'simple',
      shortName: 'footprints',
      description:
        'Bare footprints cross the dust, small and bare, leading toward the far wall and stopping at nothing.',
      keywords: ['footprints', 'tracks', 'prints', 'marks', 'trail'],
      actions: ['examine', 'follow', 'search'],
      kind: 'feature',
      fixed: true,
      reveals: { follow: ['trapdoor'], search: ['trapdoor'] },
      responses: {
        follow:
          'You crouch low. The prints are a child\'s, and they end at a seam in the flagstones — a trapdoor, half-hidden by dust.',
        examine:
          'Small bare feet, walking a straight line to the wall and then simply stopping. No prints come back.',
      },
    },
    {
      id: 'damaged-wall',
      name: 'Damaged Wall',
      difficulty: 'easy',
      breakDifficulty: 'easy',
      shortName: 'wall',
      description:
        'A section of the wall has slumped inward, held up by little more than habit.',
      keywords: ['wall', 'damage', 'damaged', 'crack', 'cracks', 'stones'],
      actions: ['examine', 'push', 'attack', 'search'],
      state: { hp: 6 },
      hp: 6,
      kind: 'feature',
      fixed: true,
      reveals: { push: ['sealed-letter'], search: ['sealed-letter'] },
      responses: {
        examine:
          'The mortar is crumbling. Behind the loose stones there is a dark gap, and something pale wedged in it.',
        push: 'You set your shoulder to the wall and heave. The stones shift, but hold.',
        search:
          'You work a loose stone free. The gap behind it runs deeper than it looks, and whatever is wedged there slides forward.',
      },
    },
    {
      id: 'sealed-letter',
      name: 'Sealed Letter',
      shortName: 'letter',
      description:
        'A sealed letter, wedged in the gap behind the stones. The wax is a tower.',
      keywords: ['letter', 'sealed', 'envelope', 'paper', 'note'],
      actions: ['examine', 'take', 'open', 'close'],
      itemId: 'sealed-letter',
      state: { open: false },
      hidden: true,
      discoveryText: 'A sealed letter falls from the gap in the wall.',
    },
    {
      id: 'hearth',
      name: 'Cold Hearth',
      shortName: 'hearth',
      description: 'A cold hearth, choked with ash and the ends of burnt sticks.',
      keywords: ['hearth', 'fireplace', 'chimney', 'ashes', 'fire'],
      actions: ['examine', 'search', 'listen'],
      kind: 'feature',
      fixed: true,
      responses: {
        search:
          "You rake the ashes with your fingers. A child's wooden soldier, half burnt. Nothing else.",
        listen: 'The chimney sighs with wind. Far above, a shutter taps.',
      },
    },
    {
      id: 'trapdoor',
      name: 'Trapdoor',
      difficulty: 'simple',
      shortName: 'trapdoor',
      description:
        'A square trapdoor in the flagstones, its iron ring furred with rust.',
      keywords: ['trapdoor', 'hatch', 'cellar', 'floor'],
      actions: ['examine', 'open', 'close', 'descend', 'climb', 'listen'],
      state: { open: false },
      kind: 'feature',
      fixed: true,
      hidden: true,
      discoveryText: 'A trapdoor lies half-hidden in the dust of the flagstones.',
      responses: {
        listen: 'From below comes the slow drip of water into water.',
        examine: 'The hinges are sound. The ring is cold enough to bite.',
      },
    },

    /* ---------------------------------------------------------- upper floor */
    {
      id: 'bell',
      name: 'Bronze Bell',
      breakDifficulty: 'simple',
      shortName: 'bell',
      description:
        'A great bronze bell hangs from the ceiling beam, green with age. A frayed rope hangs from its clapper.',
      keywords: ['bell', 'bronze', 'rope', 'chime'],
      actions: ['examine', 'attack', 'push', 'pull', 'listen'],
      state: { hp: 6 },
      hp: 6,
      kind: 'feature',
      fixed: true,
      responses: {
        examine:
          'The bell is older than the tower. Something is scratched into its lip: a line of small, careful letters.',
        listen: 'You hear only wind through the broken windows.',
        pull: 'You haul on the rope. The bell answers once — a low note that goes on too long.',
        push: "The bell swings a hand's width and tolls, soft and sour.",
      },
    },
    {
      id: 'nest',
      name: "Raven's Nest",
      shortName: 'nest',
      description:
        'A raven\'s nest wedged in the corner of a window frame, built of twigs and wire.',
      keywords: ['nest', 'raven', 'bird', 'twigs'],
      actions: ['examine', 'search'],
      kind: 'feature',
      fixed: true,
      reveals: { search: ['raven-feather'] },
      responses: {
        search:
          'You reach into the nest. Twigs, wire, a bottle cap, and one long black feather, still glossy.',
      },
    },
    {
      id: 'raven-feather',
      name: "Raven's Feather",
      shortName: 'feather',
      description: 'A black feather, longer than your hand, still glossy.',
      keywords: ['feather', 'raven', 'black', 'bird'],
      actions: ['examine', 'take'],
      itemId: 'raven-feather',
      hidden: true,
      discoveryText: 'A long black feather lies in the nest.',
    },
    {
      id: 'window',
      name: 'Broken Window',
      shortName: 'window',
      description:
        'The glass is gone. Below, the moor rolls away in grey waves, and the road you came by is a thin brown line.',
      keywords: ['window', 'windows', 'view', 'moor', 'glass'],
      actions: ['examine', 'listen'],
      kind: 'feature',
      fixed: true,
      responses: {
        listen: 'Wind, and far off, the sea. Nothing else.',
      },
    },

    /* --------------------------------------------------------------- cellar */
    {
      id: 'barrels',
      name: 'Stack of Barrels',
      shortName: 'barrels',
      description: 'Three barrels against the wall, two split and dry, one still hooped.',
      keywords: ['barrel', 'barrels', 'cask', 'casks'],
      actions: ['examine', 'search', 'open', 'push'],
      kind: 'feature',
      fixed: true,
      responses: {
        search:
          'Behind the barrels you find a nest of straw and a few small bones. Something lived here, once.',
        open: 'You pry the lid off the sound barrel. It is empty, and smells of vinegar.',
        push: 'The barrels scrape across the stone and settle.',
      },
    },
    {
      id: 'well',
      name: 'Stone Well',
      shortName: 'well',
      description:
        'A stone well opens in the floor. The rope is gone; the bucket is not. Water echoes far below.',
      keywords: ['well', 'shaft', 'water', 'hole'],
      actions: ['examine', 'listen', 'pull'],
      kind: 'feature',
      fixed: true,
      refusals: {
        climb:
          'You put a boot on the rim. The stones are slick with seep and there is nowhere to set your weight. Only the bucket goes down there.',
        descend:
          'You swing a leg over the rim and stop. The shaft is too narrow and the stones too slick to trust.',
        move: 'The well is a shaft, not a passage. The rope would not hold you, and the bucket is the only thing it carries.',
      },
      responses: {
        listen: 'Far below, water moves. Or something moves in the water.',
        pull: 'You haul on the old rope. The bucket rises a hand’s width, then the rope frays and it drops back with a distant splash.',
        examine: 'The stones are slick. The bucket hangs by a thread of old rope, and it is full.',
      },
    },
    {
      id: 'strongbox',
      name: 'Iron Strongbox',
      difficulty: 'average',
      breakDifficulty: 'average',
      shortName: 'strongbox',
      description: 'A small iron strongbox, heavier than it looks.',
      keywords: ['strongbox', 'box', 'chest', 'safe', 'iron'],
      actions: ['examine', 'open', 'close', 'pick_lock', 'unlock', 'listen', 'disarm', 'attack'],
      state: { locked: true, open: false, hp: 12 },
      contents: ['silver-purse'],
      trap: {
        skill: 'lockpicking',
        difficulty: 'average',
        description:
          'A needle sits in the lock plate, wired to the lid. It is very fine, and it is very much loaded.',
        triggerText:
          'The lid lifts a hair and the needle snaps up into your fingers. Your hand goes numb to the wrist.',
        disarmText:
          'You hold the needle down with one nail and slip its wire off the pin. The lid is yours.',
        failText: 'The wire twitches under your nail and you snatch your hand back. It is still armed.',
      },
      responses: {
        listen: 'Something shifts inside when you lift it.',
        examine: 'The lock is new. The box is old. Someone has been here since the tower emptied.',
      },
      hp: 12,
    },
  ],
};
