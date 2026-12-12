import type { Area } from '../../models/types';

/**
 * The training yard, on the common square south of the market. Somewhere for a new
 * character to reach level 2 before the graveyard. Everything here has the `training`
 * rank, waits to be struck first, and comes back quickly.
 */
export const training: Area = {
  title: 'the training yard', terrain: 'street',
  levels: [1, 1],
  way: 'south of the market',
  sheltered: true, noWander: true,
  level: 1,
  rooms: [
    {
      id: 'training-yard',
      name: 'The Training Yard',
      description:
        'The common square has been fenced off and spread with sand. Practice posts stand in rows, hacked thin at the height of a neck. An animal pen is to the west, a grain store is to the east, the market square is north, and a gap in the south fence leads to the city dump.',
      lookText: 'Sand, practice posts, a pen to the west and a grain store to the east. The market square is north and the dump is south.',
      ambience: 'The sand is freshly raked. There is no rake.',
      keywords: ['training yard', 'yard', 'common square', 'sand'],
      objects: ['trainer', 'practice-posts', 'yard-notice'],
      mobs: ['straw-dummy'],
      exits: [
        {
          to: 'market',
          label: 'north',
          keywords: ['north', 'market', 'market square', 'back', 'out'],
          description: 'You see the market square.',
        },
        {
          to: 'training-pen',
          label: 'west',
          keywords: ['west', 'pen', 'animal pen'],
          description: 'A low gate stands open on an animal pen.',
        },
        {
          to: 'training-store',
          label: 'east',
          keywords: ['east', 'store', 'grain store'],
          description: 'The door of the grain store has been gnawed off at the bottom.',
        },
        {
          to: 'dump',
          label: 'south',
          keywords: ['south', 'dump', 'gap', 'fence'],
          description: 'A gap in the fence leads to the city dump.',
        },
      ],
      map: { x: 20, y: 11 },
    },
    {
      id: 'training-pen',
      name: 'The Animal Pen',
      description:
        'You are in a muddy pen with a trough along one side. Whatever was kept here has gone, and what moved in afterwards does not want company. The training yard is to the east.',
      lookText: 'Mud, a trough, and the training yard to the east.',
      ambience: 'Something hisses, and means it.',
      keywords: ['pen', 'animal pen', 'mud'],
      objects: ['pen-trough'],
      mobs: ['angry-goose', 'stray-dog'],
      exits: [
        {
          to: 'training-yard',
          label: 'east',
          keywords: ['east', 'yard', 'training yard', 'back', 'out'],
          description: 'You see the training yard.',
        },
      ],
      map: { x: 19, y: 11 },
    },
    {
      id: 'training-store',
      name: 'The Grain Store',
      description:
        'You are in a low store that smells of dust and old barley. Sacks are piled to the rafters, and most of them have been chewed open. The training yard is to the west.',
      lookText: 'Chewed sacks, spilled barley, and the training yard to the west.',
      ambience: 'Small feet run along a beam and stop when you look up.',
      keywords: ['store', 'grain store', 'barley'],
      objects: ['grain-sacks'],
      mobs: ['grain-rat', 'barley-beetle'],
      exits: [
        {
          to: 'training-yard',
          label: 'west',
          keywords: ['west', 'yard', 'training yard', 'back', 'out'],
          description: 'You see the training yard.',
        },
      ],
      map: { x: 21, y: 11 },
    },
  ],

  objects: [
    {
      id: 'practice-posts',
      name: 'Practice Posts',
      shortName: 'posts',
      description: 'Oak posts, cut by so many blades that they have waists. The newest cuts are still pale.',
      keywords: ['posts', 'post', 'practice posts', 'oak'],
      actions: ['examine'],
      kind: 'feature',
      fixed: true,
    },
    {
      id: 'yard-notice',
      name: 'Painted Notice',
      shortName: 'notice',
      description:
        'A painted board: "NEW ARMS TRAIN HERE. Nothing in this yard strikes first. Take one at a time, and rest between. Do not walk the graveyard road until you have your second level."',
      keywords: ['notice', 'board', 'painted notice', 'sign'],
      actions: ['examine'],
      kind: 'feature',
      fixed: true,
    },
    {
      id: 'pen-trough',
      name: 'Stone Trough',
      shortName: 'trough',
      description: 'A stone trough with a hand of green water in it, and one white feather going slowly round.',
      keywords: ['trough', 'stone trough', 'feather'],
      actions: ['examine', 'listen'],
      kind: 'feature',
      fixed: true,
      responses: { listen: "Water laps once at the stone. Something near by hisses, and means it." },
    },
    {
      id: 'grain-sacks',
      name: 'Grain Sacks',
      shortName: 'sacks',
      description: 'Barley, or it was. The sacks have been opened from the bottom by something patient.',
      keywords: ['sacks', 'sack', 'grain sacks'],
      actions: ['examine'],
      kind: 'feature',
      fixed: true,
    },
  ],
};
