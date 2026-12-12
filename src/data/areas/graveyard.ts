import type { Area } from '../../models/types';

/**
 * The Graveyard south of the watchtower. Room text is taken verbatim from the
 * DikuMUD cemetery (zone 34, rooms 3400-3405, Seifert69/DikuMUD); the undead
 * that walk it are ours, since the original zone places none.
 */
export const graveyard: Area = {
  title: 'the graveyard', terrain: 'ruins',
  levels: [1, 5],
  way: 'south of the old watchtower',
  level: 3,
  rooms: [
    {
      id: 'graveyard-north',
      dig: { text: 'You scrape at the soil between the graves. Roots, a button, and nothing you would keep.' },
      name: 'A Gravel Road on the Graveyard',
      description:
        'You are on a well-kept gravel road that runs south through the graveyard. On both sides of the road grow dark evergreen trees. An iron grate bars the way ahead.',
      lookText: 'Gravel underfoot, evergreens leaning in, and the iron grate behind you.',
      ambience: 'The evergreens creak, and something moves in the grass that is not the wind.',
      keywords: ['graveyard', 'road', 'gravel', 'north', 'grate'],
      objects: ['iron-grate', 'evergreens'],
      mobs: [],
      exits: [
        {
          to: 'gatehouse',
          label: 'grate',
          keywords: ['grate', 'gate', 'north', 'back', 'gatehouse'],
          description: 'An iron grate, and the gatehouse beyond it.',
        },
        {
          to: 'graveyard-road',
          label: 'south',
          keywords: ['south', 'road', 'onwards', 'deeper'],
          description: 'The gravel road continues southwards.',
        },
      ],
      map: { x: 0, y: 9 },
    },
    {
      id: 'graveyard-road',
      dig: { text: 'You dig at the foot of a leaning stone. Somebody buried their savings before somebody buried them.', coins: 12 },
      name: 'A Gravel Road on the Graveyard',
      description:
        'You are on a well-kept gravel road that leads north-south through the graveyard. On both sides of the road grow dark evergreen trees.',
      lookText: 'Gravel, evergreens, and graves showing between the trees.',
      ambience: 'A loose stone tips somewhere behind you and settles.',
      keywords: ['graveyard', 'road', 'gravel', 'graves'],
      objects: ['evergreens', 'graves', 'grave-goods'],
      mobs: ['skeleton', 'zombie'],
      exits: [
        {
          to: 'graveyard-north',
          label: 'north',
          keywords: ['north', 'back', 'road'],
          description: 'The gravel road continues northwards.',
        },
        {
          to: 'graveyard-end',
          label: 'south',
          keywords: ['south', 'road', 'onwards', 'chapel'],
          description: 'The gravel road continues southwards, toward a small building.',
        },
        {
          to: 'arachnos-edge',
          label: 'east',
          keywords: ['east', 'forest', 'trees', 'web', 'mist', 'arachnos'],
          description: 'Between the evergreens, a needle path leads east into mist.',
        },
      ],
      map: { x: 0, y: 10 },
    },
    {
      id: 'graveyard-end',
      name: 'In front of the Chapel',
      description:
        'You are on an open space before a small chapel. A gravel road leads north through the graveyard and the chapel entrance stands ahead.',
      lookText: 'An open space, a small chapel, and the road behind you.',
      ambience: 'The chapel windows hold no light at all.',
      keywords: ['graveyard', 'chapel', 'open space', 'entrance'],
      objects: ['chapel-door'],
      mobs: [],
      exits: [
        {
          to: 'graveyard-road',
          label: 'north',
          keywords: ['north', 'back', 'road'],
          description: 'The gravel road continues northwards.',
        },
        {
          to: 'chapel',
          label: 'chapel door',
          keywords: ['chapel', 'door', 'south', 'in', 'inside', 'entrance'],
          description: 'The chapel door is made of dark wood.',
          requires: [
            {
              kind: 'objectState',
              id: 'chapel-door.open',
              op: '==',
              value: true,
              message: 'The chapel door is shut. You would have to open it first.',
            },
          ],
        },
      ],
      map: { x: 0, y: 13 },
    },
    {
      id: 'chapel',
      name: 'Inside the Chapel',
      description:
        'You are in a small, dark chapel. The dark brown glass in the tiny windows do not let much light through. A few rows of worn wooden benches stand here.',
      lookText: 'Worn benches, brown glass, and dust turning slowly in the air.',
      ambience: 'Someone keeps this room cleaner than the rest of the graveyard.',
      keywords: ['chapel', 'inside', 'benches', 'windows'],
      objects: ['benches', 'chapel-windows', 'candlestick'],
      mobs: ['ghoul'],
      exits: [
        {
          to: 'graveyard-end',
          label: 'chapel door',
          keywords: ['door', 'north', 'out', 'outside'],
          description: 'The chapel door, and the graveyard beyond it.',
        },
      ],
      map: { x: 0, y: 14 },
    },
  ],

  objects: [
    {
      id: 'iron-grate',
      name: 'Iron Grate',
      shortName: 'grate',
      description:
        'Solid iron bars, rusted at the joints, set into the wall between the graveyard and the gatehouse. It swings on one hinge and is not locked.',
      keywords: ['grate', 'gate', 'bars', 'iron', 'north'],
      actions: ['examine', 'listen', 'push', 'open'],
      refusals: { attack: 'Rust flakes off under your blows, and there is plenty of iron beneath it.' },
    },
    {
      id: 'evergreens',
      name: 'Dark Evergreen Trees',
      difficulty: 'easy',
      shortName: 'evergreens',
      description:
        'Dark evergreens crowd both sides of the road, thick enough to hold the daylight out. Their needles are dry and their branches hang low.',
      keywords: ['evergreens', 'trees', 'pines', 'dark', 'trees'],
      actions: ['examine', 'search', 'listen', 'climb'],
    },
    {
      id: 'graves',
      name: 'Graves Among The Trees',
      shortName: 'graves',
      description:
        'Graves stand between the evergreens, most of them worn past reading. A few names survive: WARDEN, and below it, smaller, a child.',
      keywords: ['graves', 'headstones', 'stones', 'tombstones', 'names'],
      actions: ['examine', 'search', 'listen'],
      reveals: { search: ['grave-goods'] },
    },
    {
      id: 'grave-goods',
      name: 'Grave Goods',
      shortName: 'grave goods',
      description: 'A handful of coins and a rusted buckle, left for someone who never came back for them.',
      keywords: ['coins', 'buckle', 'grave goods', 'offering'],
      hidden: true,
      actions: ['examine', 'take'],
      itemId: 'grave-coins',
    },
    {
      id: 'chapel-door',
      name: 'Chapel Door',
      breakDifficulty: 'simple',
      shortName: 'chapel door',
      description: 'Dark wood, banded with iron, and shut. The handle is cold enough to sting.',
      keywords: ['door', 'chapel door', 'wood', 'entrance'],
      actions: ['examine', 'open', 'close', 'push', 'listen', 'attack'],
      state: { open: false },
      hp: 20,
      responses: { knock: 'You knock on the cold wood. Inside, something stops chewing.' },
    },
    {
      id: 'benches',
      name: 'Rows Of Worn Wooden Benches',
      shortName: 'benches',
      description: 'A few rows of worn wooden benches, polished by people who are no longer here to sit on them.',
      keywords: ['benches', 'rows', 'seats', 'wood'],
      actions: ['examine', 'search', 'listen'],
    },
    {
      id: 'chapel-windows',
      name: 'Tiny Windows',
      shortName: 'windows',
      description:
        'Tiny windows of dark brown glass. They do not let much light through, and what does get through is the colour of old tea.',
      keywords: ['windows', 'glass', 'light'],
      actions: ['examine', 'listen'],
    },
    {
      id: 'candlestick',
      name: 'Brass Candlestick',
      shortName: 'candlestick',
      description: 'A heavy brass candlestick, bent at the base where something gripped it too hard.',
      keywords: ['candlestick', 'brass', 'candle', 'holder'],
      actions: ['examine', 'take', 'listen'],
      itemId: 'chapel-candlestick',
    },
  ],
};
