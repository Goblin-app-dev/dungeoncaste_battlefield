import type { Area } from '../../models/types';

/**
 * Arachnos: the web-forest east of the graveyard road. Mist, silk and the
 * spiders that farm it, ruled by the Queen in the hollow at the far end.
 */
export const arachnos: Area = {
  title: 'the web-forest', terrain: 'forest',
  levels: [1, 5],
  way: 'east, past the graveyard',
  level: 4,
  rooms: [
    {
      id: 'arachnos-edge',
      name: 'The Edge of the Web-Forest',
      description:
        'The evergreens thin into something older and wetter. Mist hangs at the height of your chest between the trunks, and long strands of web run from tree to tree, sagging under the water they have caught.',
      lookText: 'Mist, wet strands strung between the trunks, and a path of trodden needles going deeper in.',
      ambience: 'Water ticks off the webs and lands somewhere out of sight.',
      keywords: ['arachnos', 'forest', 'web', 'mist', 'edge', 'trees'],
      objects: ['web-strands', 'silk-bundle'],
      mobs: [],
      exits: [
        {
          to: 'graveyard-road',
          label: 'west',
          keywords: ['west', 'out', 'road', 'back', 'graveyard'],
          description: 'The trees thin again toward the gravel road.',
        },
        {
          to: 'arachnos-threads',
          label: 'deeper in',
          keywords: ['deeper', 'east', 'in', 'forest', 'path'],
          description: 'The needle path goes deeper into the web.',
        },
      ],
      map: { x: 2, y: 10 },
    },
    {
      id: 'arachnos-threads',
      name: 'The Threaded Hollow',
      description:
        'The path opens into a hollow roofed entirely in web. The trees stand wrapped to their crowns, and shapes hang among them, spun tight in silk. Nothing is moving, which is worse than if something were.',
      lookText: 'A roof of web, wrapped trunks, and the shapes hanging in the silk.',
      ambience: 'Silk creaks the way rope creaks under load.',
      keywords: ['arachnos', 'hollow', 'web', 'silk', 'cocoons', 'threads'],
      objects: ['wrapped-trees', 'cocooned-shapes', 'cocoon-purse'],
      mobs: ['giant-spider', 'hollow-spider'],
      exits: [
        {
          to: 'arachnos-edge',
          label: 'west',
          keywords: ['west', 'back', 'out', 'edge'],
          description: 'The path back to the edge of the forest.',
        },
        {
          to: 'arachnos-pool',
          label: 'north',
          keywords: ['north', 'pool', 'water', 'mist'],
          description: 'Mist thickens to the north, where the ground turns wet.',
        },
        {
          to: 'arachnos-lair',
          label: 'east',
          keywords: ['east', 'deeper', 'lair', 'brood'],
          description: 'The web draws aside into a wider, darker hollow.',
        },
      ],
      map: { x: 3, y: 10 },
    },
    {
      id: 'arachnos-pool',
      name: 'The Still Pool',
      description:
        'A pool of black water fills the middle of this clearing, and the mist comes off it in slow coils. Webs are strung low over the water where the insects come to drink, and something has been drinking here that is not an insect.',
      lookText: 'Black water, coiled mist, and a web strung low over the surface.',
      ambience: 'The pool takes a long time to settle after a drip.',
      keywords: ['arachnos', 'pool', 'water', 'mist', 'clearing'],
      objects: ['still-pool', 'low-web', 'drowned-purse'],
      mobs: ['hunter-spider'],
      exits: [
        {
          to: 'arachnos-threads',
          label: 'south',
          keywords: ['south', 'back', 'hollow', 'threads'],
          description: 'The wet ground gives way to the needle path again.',
        },
      ],
      map: { x: 3, y: 9 },
    },
    {
      id: 'arachnos-lair',
      name: "The Queen's Lair",
      description:
        'The web opens into a hollow large enough to hold a barn. Brood sacs hang along the far wall, each one the size of a man\'s chest, and the floor is paved with the dry husks of everything that came here before you.',
      lookText: 'Brood sacs along the wall and a floor of dry husks, and something enormous at the back.',
      ambience: 'Something clicks, once, at the far edge of the light.',
      keywords: ['arachnos', 'lair', 'queen', 'brood', 'husks', 'web'],
      objects: ['egg-sac', 'amber-egg', 'bone-totem'],
      mobs: ['queen-spider'],
      exits: [
        {
          to: 'arachnos-threads',
          label: 'west',
          keywords: ['west', 'back', 'out', 'hollow'],
          description: 'The way back into the threaded hollow.',
        },
      ],
      map: { x: 4, y: 10 },
    },
  ],

  objects: [
    {
      id: 'wrapped-trees',
      name: 'Wrapped Trees',
      shortName: 'trees',
      description: "The trunks are wound to their crowns, and ropes of silk run from one to the next, tight as rigging.",
      keywords: ['trees', 'tree', 'trunks', 'rope', 'ropes', 'silk rope'],
      actions: ['examine', 'listen'],
      kind: 'feature',
      fixed: true,
      responses: { listen: 'The ropes creak as if something heavy had just shifted its weight on them.' },
      refusals: { climb: 'The silk takes your hand and does not want to give it back. You tear free, and leave the climbing to what lives here.' },
    },
    {
      id: 'web-strands',
      name: 'Strands Of Web',
      shortName: 'web',
      description:
        'Strands as thick as pack-cord, beaded with mist. They are not spun at random: they cross the path at the height of a tall mans shoulder and again at his knees.',
      keywords: ['web', 'web-strands', 'strands', 'silk', 'threads'],
      actions: ['examine', 'search', 'listen'],
      reveals: { search: ['silk-bundle'] },
      responses: {
        listen: 'The web hums, faintly, the way a fence wire hums in wind.',
      },
    },
    {
      id: 'silk-bundle',
      name: 'Silk-Wrapped Bundle',
      shortName: 'bundle',
      description:
        'A bundle no bigger than a fist, wound in silk so fine it looks like a cocoon for something small. It is warm, which it has no business being.',
      keywords: ['bundle', 'silk', 'package', 'cocoon'],
      hidden: true,
      discoveryText: 'Halfway up a strand, wound tight and pale, there is a bundle.',
      actions: ['examine', 'take', 'listen'],
      itemId: 'spider-silk',
      responses: { listen: 'Something inside it shifts, once, and stops.' },
    },
    {
      id: 'cocooned-shapes',
      name: 'Shapes In The Silk',
      shortName: 'shapes',
      description:
        'Men and animals, mostly, hung from the roof of the hollow and spun shut. They turn a little when the silk takes the wind, and the silk holds them without any noise at all.',
      keywords: ['shapes', 'cocoons', 'bodies', 'silk', 'hung'],
      actions: ['examine', 'search', 'listen', 'cut'],
      reveals: { search: ['cocoon-purse'] },
      responses: {
        listen:
          'The silk creaks. One of the shapes creaks back, a beat too late. Whatever is inside is still alive, and a blade would let it out.',
      },
      cutText:
        'Your blade goes into the silk and it gives with a wet snap. The bundle drops, splits, and unfolds into legs.',
      releases: 'hollow-spider',
    },
    {
      id: 'cocoon-purse',
      name: 'Purse Held Fast In Silk',
      shortName: 'purse',
      description:
        'A drawstring purse pushed through the silk of a cocoon at hip height, dropped by someone who had other things to think about.',
      keywords: ['purse', 'coins', 'money', 'silk'],
      hidden: true,
      discoveryText: 'Something heavy has worked loose from one of the cocoons and hangs in a knot of silk.',
      actions: ['examine', 'take'],
      itemId: 'silver-purse',
    },
    {
      id: 'still-pool',
      name: 'The Still Pool',
      shortName: 'pool',
      description:
        'Black water, so still that the mist sits on it without breaking. The bottom is somewhere far enough down to be a guess.',
      keywords: ['pool', 'water', 'black', 'still'],
      actions: ['examine', 'listen', 'search'],
      reveals: { search: ['drowned-purse'] },
      responses: {
        listen: 'Water moves under the surface, slowly, in more than one place.',
      },
    },
    {
      id: 'drowned-purse',
      name: 'Coins In The Shallows',
      shortName: 'coins',
      description:
        'A handful of green coins trodden into the mud at the edge of the pool, where somebody was dragged in and let go.',
      keywords: ['coins', 'money', 'mud', 'shallow'],
      hidden: true,
      discoveryText: 'At the rim of the pool, half a step into the mud, coins catch what light there is.',
      actions: ['examine', 'take'],
      itemId: 'grave-coins',
    },
    {
      id: 'low-web',
      name: 'Web Strung Over The Water',
      shortName: 'web',
      description:
        'A sheet of web slung low over the pool, anchored to two roots. It is strung to catch whatever comes down to drink, and it is currently empty.',
      keywords: ['web', 'silk', 'sheet', 'water'],
      actions: ['examine', 'pull', 'listen'],
      responses: {
        pull: 'You take hold and pull. The web comes away with a sound like a tearing sail, and stays stuck to your hand.',
        listen: 'The web takes the wind off the pool and shivers.',
      },
    },
    {
      id: 'egg-sac',
      name: 'Brood Sac',
      shortName: 'sac',
      description:
        'One of the sacs along the wall, drum-tight and moving very slightly, as though the thing inside were turning over in its sleep. There are more of them than you want to count.',
      keywords: ['sac', 'egg', 'brood', 'silk', 'wall'],
      actions: ['examine', 'search', 'listen'],
      reveals: { search: ['amber-egg'] },
      responses: {
        listen: 'The sac gives out a dry, papery rattle, and then is quiet again.',
      },
    },
    {
      id: 'amber-egg',
      name: 'Amber Egg',
      shortName: 'egg',
      description:
        'An egg the size of your fist, the colour of old honey, and heavy. Whatever is inside it knocks against the shell when you tilt it.',
      keywords: ['egg', 'amber', 'shell'],
      hidden: true,
      discoveryText: 'Tucked behind the sac, dry and amber-coloured, is an egg.',
      actions: ['examine', 'take', 'open'],
      itemId: 'amber-egg',
    },
    {
      id: 'bone-totem',
      name: 'Totem Of Bones',
      shortName: 'totem',
      description:
        'Bones lashed into a rough figure with silk, and hung about with small things taken from the people the Queen has eaten. It is a warning, or a larder, or both.',
      keywords: ['totem', 'bones', 'figure', 'offering'],
      actions: ['examine', 'push', 'listen'],
      responses: {
        push: 'You shove the totem. It rocks on its lashing and settles, and somewhere in the dark a great many legs shift.',
        listen: 'The bones knock together in the draught, softly, like someone counting.',
      },
    },
  ],
};
