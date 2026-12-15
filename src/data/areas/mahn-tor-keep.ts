import type { GameLocation, GameObject } from '../../models/types';

/**
 * The rest of the Keep of Mahn-Tor, from the original Merc and ROM area by Chris: the shore and its portal, the
 * ogre village, the frozen wastes, the minotaur city and the keep. The first import stopped at thirty rooms.
 * Each part has its own levels, rising from 17 on the shore to 30 in the keep.
 */
export const mahnTorKeepRooms: GameLocation[] = [
  {
    "id": "mahn-tor-2320",
    "name": "The Rocky Shore",
    "levels": [
      17,
      20
    ],
    "level": 18,
    "description": "You stand on broken shingle at the foot of the hills. The shore runs east, and to the south the sea drags at the stones. Out to the southeast an altar by the water glows with an eerie blue light. A path climbs back up into the hills.",
    "lookText": "You stand on broken shingle at the foot of the hills. The shore runs east, and to the south the sea drags at the stones.",
    "ambience": "Cold salt spray blows in off the sea.",
    "keywords": [
      "rocky",
      "shore"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2317",
        "label": "up",
        "keywords": [
          "up"
        ],
        "description": "The way climbs up to the hills above the shore.",
        "easy": true
      },
      {
        "to": "mahn-tor-2321",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the rocky shoreline."
      },
      {
        "to": "mahn-tor-2323",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Edge of the Sea."
      }
    ],
    "map": {
      "x": 101,
      "y": 18
    }
  },
  {
    "id": "mahn-tor-2322",
    "name": "The Rocky Shore",
    "levels": [
      17,
      20
    ],
    "level": 18,
    "description": "The hills come down to meet the sea here in a slope of wet grey boulders. The shore runs west, and the water lies to the south. An altar to the southwest throws a blue light across the rocks. A path climbs back up into the hills.",
    "lookText": "The hills come down to meet the sea here in a slope of wet grey boulders. The shore runs west, and the water lies to the south.",
    "ambience": "Cold salt spray blows in off the sea.",
    "keywords": [
      "rocky",
      "shore"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2319",
        "label": "up",
        "keywords": [
          "up"
        ],
        "description": "The way climbs up to the hills above the shoreline.",
        "easy": true
      },
      {
        "to": "mahn-tor-2321",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the rocky shoreline."
      },
      {
        "to": "mahn-tor-2325",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Edge of the Sea."
      }
    ],
    "map": {
      "x": 103,
      "y": 18
    }
  },
  {
    "id": "mahn-tor-2323",
    "name": "The Edge of the Sea",
    "levels": [
      17,
      20
    ],
    "level": 18,
    "description": "You walk along the waterline, and the size of the ocean makes you feel about as tall as a pebble. To the east a small altar glows blue. The shore runs north, away from the surf.",
    "lookText": "You walk along the waterline, and the size of the ocean makes you feel about as tall as a pebble. To the east a small altar glows blue.",
    "ambience": "Cold salt spray blows in off the sea.",
    "keywords": [
      "edge",
      "sea"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2320",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Rocky Shore."
      },
      {
        "to": "mahn-tor-2324",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Blood Sea Portal."
      }
    ],
    "map": {
      "x": 101,
      "y": 19
    }
  },
  {
    "id": "mahn-tor-2324",
    "name": "The Blood Sea Portal",
    "levels": [
      17,
      20
    ],
    "level": 18,
    "description": "A low stone altar stands on the shore with its feet in the sea. Above it hangs a portal of swirling blue light, just wide enough to walk into, and cold air pours out of it from the south. Small letters are cut into the rock at its base. The shore runs north, east and west.",
    "lookText": "A low stone altar stands on the shore with its feet in the sea. Above it hangs a portal of swirling blue light, just wide enough to walk into, and cold air pours out of it from the south.",
    "ambience": "Cold salt spray blows in off the sea.",
    "keywords": [
      "blood",
      "sea",
      "portal"
    ],
    "objects": [
      "mahn-tor-blue-portal",
      "mahn-tor-inscription"
    ],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2321",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the rocky shoreline."
      },
      {
        "to": "mahn-tor-2325",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Edge of the Sea."
      },
      {
        "to": "mahn-tor-2326",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the blue light."
      },
      {
        "to": "mahn-tor-2323",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Edge of the Sea."
      }
    ],
    "map": {
      "x": 102,
      "y": 19
    }
  },
  {
    "id": "mahn-tor-2325",
    "name": "The Edge of the Sea",
    "levels": [
      17,
      20
    ],
    "level": 18,
    "description": "The tide has come up over the rocks here and left them slick with weed. You slip and slide with every step. The altar glows blue to the west, and the shore runs north, away from the water.",
    "lookText": "The tide has come up over the rocks here and left them slick with weed. You slip and slide with every step.",
    "ambience": "Cold salt spray blows in off the sea.",
    "keywords": [
      "edge",
      "sea"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2322",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Rocky Shore."
      },
      {
        "to": "mahn-tor-2324",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Blood Sea Portal."
      }
    ],
    "map": {
      "x": 103,
      "y": 19
    }
  },
  {
    "id": "mahn-tor-2326",
    "name": "Floating in Blue Light",
    "levels": [
      22,
      24
    ],
    "level": 18,
    "description": "You hang weightless in blue light, tumbling head over heels until you find which way is up. Two windows float in the blue. The one to the north shows a rocky shore, and the one to the south shows a plain of snow.",
    "lookText": "You hang weightless in blue light, tumbling head over heels until you find which way is up. Two windows float in the blue.",
    "ambience": "There is no sound at all, not even yours.",
    "noWander": true,
    "keywords": [
      "blue",
      "light"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2324",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Blood Sea Portal."
      },
      {
        "to": "mahn-tor-2353",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Glacier Temple."
      }
    ],
    "map": {
      "x": 102,
      "y": 20
    }
  },
  {
    "id": "mahn-tor-2334",
    "name": "Lost in the Mist",
    "levels": [
      17,
      20
    ],
    "level": 19,
    "description": "You peer into the mist and see nothing but more of it. It slides around you and leaves your coat wet, and it swallows every sound you make. The ground feels firmer to the west and to the south.",
    "lookText": "You peer into the mist and see nothing but more of it. It slides around you and leaves your coat wet, and it swallows every sound you make.",
    "ambience": "Something giggles in the mist, and then something else does.",
    "keywords": [
      "mist"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2332",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies more mist."
      },
      {
        "to": "mahn-tor-2336",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies more mist."
      }
    ],
    "map": {
      "x": 110,
      "y": 13
    }
  },
  {
    "id": "mahn-tor-2336",
    "name": "Lost in the Mist",
    "levels": [
      17,
      20
    ],
    "level": 19,
    "description": "You have walked for what feels like an hour when the shapes of trees and hills come up out of the grey to the east. The mist is thin on that side and thick on every other. Dim tracks lead north, south and west back into it.",
    "lookText": "You have walked for what feels like an hour when the shapes of trees and hills come up out of the grey to the east. The mist is thin on that side and thick on every other.",
    "ambience": "Something giggles in the mist, and then something else does.",
    "keywords": [
      "mist"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2306"
    ],
    "exits": [
      {
        "to": "mahn-tor-2334",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies more mist."
      },
      {
        "to": "mahn-tor-2339",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Solid Path."
      },
      {
        "to": "mahn-tor-2338",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies more mist."
      },
      {
        "to": "mahn-tor-2333",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies more mist."
      }
    ],
    "map": {
      "x": 110,
      "y": 14
    }
  },
  {
    "id": "mahn-tor-2338",
    "name": "Lost in the Mist",
    "levels": [
      17,
      20
    ],
    "level": 19,
    "description": "The mist turns you round until you would not swear to your own name. A line of footprints crosses the mud in front of you. They are yours. Tracks lead north and west.",
    "lookText": "The mist turns you round until you would not swear to your own name. A line of footprints crosses the mud in front of you.",
    "ambience": "Something giggles in the mist, and then something else does.",
    "keywords": [
      "mist"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2336",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies more mist."
      },
      {
        "to": "mahn-tor-2337",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies more mist."
      }
    ],
    "map": {
      "x": 110,
      "y": 15
    }
  },
  {
    "id": "mahn-tor-2339",
    "name": "The Solid Path",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "forest",
    "description": "A path of packed earth rises out of the swamp and goes north under the trees. There is light here, and air, and a sky you can see. The bank of mist stands to the west like a wall.",
    "lookText": "A path of packed earth rises out of the swamp and goes north under the trees. There is light here, and air, and a sky you can see.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "solid",
      "path"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2340",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies a Forested Path."
      },
      {
        "to": "mahn-tor-2336",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies more mist."
      }
    ],
    "map": {
      "x": 111,
      "y": 14
    }
  },
  {
    "id": "mahn-tor-2340",
    "name": "A Forested Path",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "forest",
    "description": "The path runs north through thick forest, with high bushes crowding both sides. A thin line of smoke rises over the trees ahead, above what looks like a wooden gate. South, the ground goes soft and grey.",
    "lookText": "The path runs north through thick forest, with high bushes crowding both sides. A thin line of smoke rises over the trees ahead, above what looks like a wooden gate.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "forested",
      "path"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2341",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Gate of the Ogre Village."
      },
      {
        "to": "mahn-tor-2339",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Solid Path."
      }
    ],
    "map": {
      "x": 111,
      "y": 13
    }
  },
  {
    "id": "mahn-tor-2341",
    "name": "The Gate of the Ogre Village",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "forest",
    "description": "Two huge, crude gates of split logs stand open in front of you. Through them you can see huts, and very large people walking about between the huts. They are ogres. The gate is north, and the forest is south.",
    "lookText": "Two huge, crude gates of split logs stand open in front of you. Through them you can see huts, and very large people walking about between the huts.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "gate",
      "ogre",
      "village"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2309"
    ],
    "exits": [
      {
        "to": "mahn-tor-2343",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the ogre village."
      },
      {
        "to": "mahn-tor-2340",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies a Forested Path."
      }
    ],
    "map": {
      "x": 111,
      "y": 12
    }
  },
  {
    "id": "mahn-tor-2342",
    "name": "Among the Crude Huts",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "forest",
    "description": "The huts here are whole tree trunks leaned together and roofed with turf. The ogres cut this village out of the heart of the forest and hunt the swamp beside it, and the bones are stacked neatly by size. Small paths lead north and east.",
    "lookText": "The huts here are whole tree trunks leaned together and roofed with turf. The ogres cut this village out of the heart of the forest and hunt the swamp beside it, and the bones are stacked neatly by size.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "crude",
      "huts"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2308"
    ],
    "exits": [
      {
        "to": "mahn-tor-2345",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Gathering Place."
      },
      {
        "to": "mahn-tor-2343",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the ogre village."
      }
    ],
    "map": {
      "x": 110,
      "y": 11
    }
  },
  {
    "id": "mahn-tor-2343",
    "name": "Inside the Gates",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "forest",
    "description": "You stand just inside the village, among huts and cooking fires. North of you lies a huge fire pit with a long building behind it. Small paths lead east and west between the huts, and the gates are south.",
    "lookText": "You stand just inside the village, among huts and cooking fires. North of you lies a huge fire pit with a long building behind it.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "gates"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2307"
    ],
    "exits": [
      {
        "to": "mahn-tor-2346",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Firepit before the Lodge."
      },
      {
        "to": "mahn-tor-2344",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies a row of crude huts."
      },
      {
        "to": "mahn-tor-2341",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Gate of the Ogre Village."
      },
      {
        "to": "mahn-tor-2342",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies a row of crude huts."
      }
    ],
    "map": {
      "x": 111,
      "y": 11
    }
  },
  {
    "id": "mahn-tor-2344",
    "name": "Among the Crude Huts",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "forest",
    "description": "Small huts of wood and thatch lean over the path. Grunts and snarls come out of them, and a smell that makes your eyes water. Small paths lead north and west.",
    "lookText": "Small huts of wood and thatch lean over the path. Grunts and snarls come out of them, and a smell that makes your eyes water.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "crude",
      "huts"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2307~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2347",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Village Dump."
      },
      {
        "to": "mahn-tor-2343",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the ogre village."
      }
    ],
    "map": {
      "x": 112,
      "y": 11
    }
  },
  {
    "id": "mahn-tor-2345",
    "name": "The Gathering Place",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "forest",
    "description": "The ogres meet in this wide clearing. A mound rises in the middle with a rough throne on top, and the ground in front of it has been worn bare by people kneeling. Small paths lead east and south.",
    "lookText": "The ogres meet in this wide clearing. A mound rises in the middle with a rough throne on top, and the ground in front of it has been worn bare by people kneeling.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "gathering",
      "place"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2307~3"
    ],
    "exits": [
      {
        "to": "mahn-tor-2346",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Firepit before the Lodge."
      },
      {
        "to": "mahn-tor-2342",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies a row of crude huts."
      }
    ],
    "map": {
      "x": 110,
      "y": 10
    }
  },
  {
    "id": "mahn-tor-2346",
    "name": "The Firepit before the Lodge",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "forest",
    "description": "You stand at the edge of a fire pit big enough to roast a horse, and the embers make you sweat. The spits above it are empty, and they are about your length. A great lodge stands to the north. Paths lead east, west and south into the village.",
    "lookText": "You stand at the edge of a fire pit big enough to roast a horse, and the embers make you sweat. The spits above it are empty, and they are about your length.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "firepit",
      "lodge"
    ],
    "objects": [
      "mahn-tor-firepit"
    ],
    "mobs": [
      "mahn-tor-2308~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2348",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Entry to the Lodge."
      },
      {
        "to": "mahn-tor-2347",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Village Dump."
      },
      {
        "to": "mahn-tor-2343",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the ogre village."
      },
      {
        "to": "mahn-tor-2345",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Gathering Place."
      }
    ],
    "map": {
      "x": 111,
      "y": 10
    }
  },
  {
    "id": "mahn-tor-2347",
    "name": "The Village Dump",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "forest",
    "description": "The smell hits you like a plank. Everything the village did not finish has been thrown here: bones, rotten food, and a number of boots with the owners still partly in them. Paths lead south and west toward better air.",
    "lookText": "The smell hits you like a plank. Everything the village did not finish has been thrown here: bones, rotten food, and a number of boots with the owners still partly in them.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "village",
      "dump"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2308~3"
    ],
    "exits": [
      {
        "to": "mahn-tor-2344",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies a row of crude huts."
      },
      {
        "to": "mahn-tor-2346",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Firepit before the Lodge."
      }
    ],
    "map": {
      "x": 112,
      "y": 10
    }
  },
  {
    "id": "mahn-tor-2348",
    "name": "The Entry to the Lodge",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "hall",
    "description": "Animal pelts and other trophies cover the walls of this entry hall, and a few of the trophies wore armour. A padlocked chest sits on each side of the door. The lodge goes on to the north, and the way out to the village is south.",
    "lookText": "Animal pelts and other trophies cover the walls of this entry hall, and a few of the trophies wore armour. A padlocked chest sits on each side of the door.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "lodge"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2309~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2349",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Ogre Throne Room."
      },
      {
        "to": "mahn-tor-2346",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Firepit before the Lodge."
      }
    ],
    "map": {
      "x": 111,
      "y": 9
    }
  },
  {
    "id": "mahn-tor-2349",
    "name": "The Ogre Throne Room",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "hall",
    "description": "A huge throne trimmed with skulls sits against the west wall, facing a bloodstained altar on the east. Torch smoke crawls along the ceiling. Long strings of beads hang in a doorway to the north, and the entry hall is south.",
    "lookText": "A huge throne trimmed with skulls sits against the west wall, facing a bloodstained altar on the east. Torch smoke crawls along the ceiling.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "keywords": [
      "ogre",
      "throne",
      "room"
    ],
    "objects": [
      "mahn-tor-skull-throne"
    ],
    "mobs": [
      "mahn-tor-2310"
    ],
    "exits": [
      {
        "to": "mahn-tor-2350",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Chieftain's Room."
      },
      {
        "to": "mahn-tor-2348",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Entry to the Lodge."
      }
    ],
    "map": {
      "x": 111,
      "y": 8
    }
  },
  {
    "id": "mahn-tor-2350",
    "name": "The Chieftain's Room",
    "levels": [
      20,
      23
    ],
    "level": 21,
    "terrain": "hall",
    "description": "A hill of furs fills the far corner, and padlocked chests fill most of the rest. The walls are hung with the swords and shields of people who came here before you. For an ogre it is almost elegant. The beaded doorway is south.",
    "lookText": "A hill of furs fills the far corner, and padlocked chests fill most of the rest. The walls are hung with the swords and shields of people who came here before you.",
    "ambience": "Woodsmoke hangs under the trees, and a deep voice is shouting about supper.",
    "noWander": true,
    "keywords": [
      "chieftain",
      "room"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2311"
    ],
    "exits": [
      {
        "to": "mahn-tor-2349",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Ogre Throne Room."
      }
    ],
    "map": {
      "x": 111,
      "y": 7
    }
  },
  {
    "id": "mahn-tor-2353",
    "name": "The Glacier Temple",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "You are in a small temple built entirely of ice, its walls frosted as white as milk. A blue portal turns slowly in the north wall. Through the open doorway to the south there is only blowing snow and hard light.",
    "lookText": "You are in a small temple built entirely of ice, its walls frosted as white as milk. A blue portal turns slowly in the north wall.",
    "ambience": "The ice ticks and creaks as if it were thinking.",
    "noWander": true,
    "keywords": [
      "glacier",
      "temple"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2326",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the blue light."
      },
      {
        "to": "mahn-tor-2351",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Frigid Wastelands."
      }
    ],
    "map": {
      "x": 102,
      "y": 21
    }
  },
  {
    "id": "mahn-tor-2351",
    "name": "The Frigid Wastelands",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "Snow and wind come at you from every side at once, and your breath freezes on your collar. The doorway of an ice temple is a dark notch to the north. The waste goes on east, west and south.",
    "lookText": "Snow and wind come at you from every side at once, and your breath freezes on your collar. The doorway of an ice temple is a dark notch to the north.",
    "ambience": "The wind never drops. It only changes its mind.",
    "keywords": [
      "frigid",
      "wastelands"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2312"
    ],
    "exits": [
      {
        "to": "mahn-tor-2353",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Glacier Temple."
      },
      {
        "to": "mahn-tor-2352",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2355",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2354",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Frigid Wastelands."
      }
    ],
    "map": {
      "x": 102,
      "y": 22
    }
  },
  {
    "id": "mahn-tor-2352",
    "name": "The Frigid Wastelands",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "Something has ploughed a trench through the snow here, wider than a cart and perfectly round. The edges have already begun to freeze. The waste goes on west and south.",
    "lookText": "Something has ploughed a trench through the snow here, wider than a cart and perfectly round. The edges have already begun to freeze.",
    "ambience": "The wind never drops. It only changes its mind.",
    "keywords": [
      "frigid",
      "wastelands"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2314"
    ],
    "exits": [
      {
        "to": "mahn-tor-2357",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2351",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Frigid Wastelands."
      }
    ],
    "map": {
      "x": 103,
      "y": 22
    }
  },
  {
    "id": "mahn-tor-2354",
    "name": "The Frigid Wastelands",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "A ring of hides and ribs marks an old camp, with the snow drifted over everything but the tent poles. Someone still keeps the fire pit clear. The waste goes on east and south.",
    "lookText": "A ring of hides and ribs marks an old camp, with the snow drifted over everything but the tent poles. Someone still keeps the fire pit clear.",
    "ambience": "The wind never drops. It only changes its mind.",
    "keywords": [
      "frigid",
      "wastelands"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2312~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2351",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2356",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Frigid Wastelands."
      }
    ],
    "map": {
      "x": 101,
      "y": 22
    }
  },
  {
    "id": "mahn-tor-2355",
    "name": "The Frigid Wastelands",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "The snow blows flat across the ground here, and you cannot see your own feet. Only the slope tells you anything: it falls away to the south. The waste goes on in every direction.",
    "lookText": "The snow blows flat across the ground here, and you cannot see your own feet. Only the slope tells you anything: it falls away to the south.",
    "ambience": "The wind never drops. It only changes its mind.",
    "keywords": [
      "frigid",
      "wastelands"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2313"
    ],
    "exits": [
      {
        "to": "mahn-tor-2351",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2357",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2358",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2356",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Frigid Wastelands."
      }
    ],
    "map": {
      "x": 102,
      "y": 23
    }
  },
  {
    "id": "mahn-tor-2356",
    "name": "The Frigid Wastelands",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "Blue ice shows through the snow, smooth as glass, and there is a shadow a long way down inside it. The shadow is not always in the same place. The waste goes on north, east and south.",
    "lookText": "Blue ice shows through the snow, smooth as glass, and there is a shadow a long way down inside it. The shadow is not always in the same place.",
    "ambience": "The wind never drops. It only changes its mind.",
    "keywords": [
      "frigid",
      "wastelands"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2314~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2354",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2355",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2359",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Frigid Wastelands."
      }
    ],
    "map": {
      "x": 101,
      "y": 23
    }
  },
  {
    "id": "mahn-tor-2357",
    "name": "The Frigid Wastelands",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "Tall drifts have frozen into waves, and tufts of white hair are caught on their edges. The wind has cut the hollows into something like caves. The waste goes on north and west.",
    "lookText": "Tall drifts have frozen into waves, and tufts of white hair are caught on their edges. The wind has cut the hollows into something like caves.",
    "ambience": "The wind never drops. It only changes its mind.",
    "keywords": [
      "frigid",
      "wastelands"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2313~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2352",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2355",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Frigid Wastelands."
      }
    ],
    "map": {
      "x": 103,
      "y": 23
    }
  },
  {
    "id": "mahn-tor-2358",
    "name": "The Frigid Wastelands",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "The wind eases for a moment, and you see a dark line to the south that might be a cliff. Then the snow closes over it again. The waste goes on north and west.",
    "lookText": "The wind eases for a moment, and you see a dark line to the south that might be a cliff. Then the snow closes over it again.",
    "ambience": "The wind never drops. It only changes its mind.",
    "keywords": [
      "frigid",
      "wastelands"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2313~3"
    ],
    "exits": [
      {
        "to": "mahn-tor-2355",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2360",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the foot of the cliff."
      },
      {
        "to": "mahn-tor-2359",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Frigid Wastelands."
      }
    ],
    "map": {
      "x": 102,
      "y": 24
    }
  },
  {
    "id": "mahn-tor-2359",
    "name": "The Frigid Wastelands",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "A line of cairns crosses the snow, each one topped with a horned skull. Whoever set them up wanted people to turn round. The waste goes on north and east.",
    "lookText": "A line of cairns crosses the snow, each one topped with a horned skull. Whoever set them up wanted people to turn round.",
    "ambience": "The wind never drops. It only changes its mind.",
    "keywords": [
      "frigid",
      "wastelands"
    ],
    "objects": [
      "mahn-tor-horned-cairn"
    ],
    "mobs": [
      "mahn-tor-2312~3"
    ],
    "exits": [
      {
        "to": "mahn-tor-2356",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2358",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Frigid Wastelands."
      }
    ],
    "map": {
      "x": 101,
      "y": 24
    }
  },
  {
    "id": "mahn-tor-2360",
    "name": "The Edge of the Frigid Wastes",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "snow",
    "description": "The snow falls lightly here, in the shelter of a steep black cliff. Iron pegs have been driven into the rock, spaced for legs longer than yours, and they go up out of sight. The wastes stretch away to the north.",
    "lookText": "The snow falls lightly here, in the shelter of a steep black cliff. Iron pegs have been driven into the rock, spaced for legs longer than yours, and they go up out of sight.",
    "ambience": "The wind never drops. It only changes its mind.",
    "keywords": [
      "edge",
      "frigid",
      "wastes"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2358",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Frigid Wastelands."
      },
      {
        "to": "mahn-tor-2361",
        "label": "up",
        "keywords": [
          "up"
        ],
        "description": "The way climbs up to the cliffside.",
        "easy": true
      }
    ],
    "map": {
      "x": 102,
      "y": 25
    }
  },
  {
    "id": "mahn-tor-2361",
    "name": "On the Cliffside",
    "levels": [
      22,
      24
    ],
    "level": 23,
    "terrain": "canyon",
    "description": "You cling to the side of the cliff and make the mistake of looking down. The pegs climb on above you into cloud. Nothing up there can be seen from here, though now and then you hear a horn.",
    "lookText": "You cling to the side of the cliff and make the mistake of looking down. The pegs climb on above you into cloud.",
    "ambience": "The wind never drops. It only changes its mind.",
    "noWander": true,
    "keywords": [
      "cliffside"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2362",
        "label": "up",
        "keywords": [
          "up"
        ],
        "description": "The way climbs up to the gates of Mahn-Tor.",
        "easy": true
      },
      {
        "to": "mahn-tor-2360",
        "label": "down",
        "keywords": [
          "down"
        ],
        "description": "The way climbs down to the foot of the cliff.",
        "easy": true
      }
    ],
    "map": {
      "x": 103,
      "y": 25
    }
  },
  {
    "id": "mahn-tor-2362",
    "name": "Before the Gates of Mahn-Tor",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "snow",
    "description": "You stand at the top of the cliff before a pair of enormous gates cut almost entirely out of ice. Through them you can make out the lights of a city, and a keep standing over it. The gates are south. The pegs go back down the cliff.",
    "lookText": "You stand at the top of the cliff before a pair of enormous gates cut almost entirely out of ice. Through them you can make out the lights of a city, and a keep standing over it.",
    "ambience": "Hooves ring on icy cobbles somewhere out of sight.",
    "keywords": [
      "gates",
      "mahn-tor"
    ],
    "objects": [
      "mahn-tor-ice-gates"
    ],
    "mobs": [
      "mahn-tor-2316"
    ],
    "exits": [
      {
        "to": "mahn-tor-2364",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the city gate.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-ice-gates.open",
            "op": "==",
            "value": true,
            "message": "The gates of ice are shut. You would have to open them first."
          }
        ]
      },
      {
        "to": "mahn-tor-2361",
        "label": "down",
        "keywords": [
          "down"
        ],
        "description": "The way climbs down to the cliffside.",
        "easy": true
      }
    ],
    "map": {
      "x": 104,
      "y": 25
    }
  },
  {
    "id": "mahn-tor-2364",
    "name": "Inside the Gates of Mahn-Tor",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "snow",
    "description": "You stand just inside a city cut from the rock of the mountain. Sheet ice covers everything but the most trodden paths, and the doorways are all nine feet high. Small streets lead east and west, and the main road runs south. The gates are north.",
    "lookText": "You stand just inside a city cut from the rock of the mountain. Sheet ice covers everything but the most trodden paths, and the doorways are all nine feet high.",
    "ambience": "Hooves ring on icy cobbles somewhere out of sight.",
    "keywords": [
      "gates",
      "mahn-tor"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2315"
    ],
    "exits": [
      {
        "to": "mahn-tor-2362",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the gates of Mahn-Tor."
      },
      {
        "to": "mahn-tor-2365",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the City Streets of Mahn-Tor."
      },
      {
        "to": "mahn-tor-2367",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Square of Mahn-Tor."
      },
      {
        "to": "mahn-tor-2363",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the City Streets of Mahn-Tor."
      }
    ],
    "map": {
      "x": 104,
      "y": 26
    }
  },
  {
    "id": "mahn-tor-2363",
    "name": "The City Streets of Mahn-Tor",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "snow",
    "description": "Shops and homes stand shoulder to shoulder under the snow, with their doors shut and their windows lit. A curtain moves as you go by. Small streets lead south and east.",
    "lookText": "Shops and homes stand shoulder to shoulder under the snow, with their doors shut and their windows lit. A curtain moves as you go by.",
    "ambience": "Hooves ring on icy cobbles somewhere out of sight.",
    "keywords": [
      "city",
      "streets",
      "mahn-tor"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2315~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2364",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the city gate."
      },
      {
        "to": "mahn-tor-2366",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the City Streets of Mahn-Tor."
      }
    ],
    "map": {
      "x": 103,
      "y": 26
    }
  },
  {
    "id": "mahn-tor-2365",
    "name": "The City Streets of Mahn-Tor",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "snow",
    "description": "The cobbles here are glazed with ice, and the locals have scattered ash where they mean to walk. Window light throws long horned shadows over the street. Small streets lead west and south.",
    "lookText": "The cobbles here are glazed with ice, and the locals have scattered ash where they mean to walk. Window light throws long horned shadows over the street.",
    "ambience": "Hooves ring on icy cobbles somewhere out of sight.",
    "keywords": [
      "city",
      "streets",
      "mahn-tor"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2315~3"
    ],
    "exits": [
      {
        "to": "mahn-tor-2368",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Streets of Mahn-Tor."
      },
      {
        "to": "mahn-tor-2364",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the city gate."
      }
    ],
    "map": {
      "x": 105,
      "y": 26
    }
  },
  {
    "id": "mahn-tor-2366",
    "name": "The City Streets of Mahn-Tor",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "snow",
    "description": "Warm light and the noise of a crowd spill out of a tavern to the south. The sign over its door shows a horn, broken off short. Small streets lead north and east.",
    "lookText": "Warm light and the noise of a crowd spill out of a tavern to the south. The sign over its door shows a horn, broken off short.",
    "ambience": "Hooves ring on icy cobbles somewhere out of sight.",
    "keywords": [
      "city",
      "streets",
      "mahn-tor"
    ],
    "objects": [
      "mahn-tor-inn-sign"
    ],
    "mobs": [
      "mahn-tor-2316~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2363",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the City Streets of Mahn-Tor."
      },
      {
        "to": "mahn-tor-2367",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Square of Mahn-Tor."
      },
      {
        "to": "mahn-tor-2369",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Inn of the Broken Horn."
      }
    ],
    "map": {
      "x": 103,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2367",
    "name": "The Square of Mahn-Tor",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "snow",
    "description": "A great fountain stands in the middle of the main square, frozen in the act, with its water hanging in arcs of clear ice. The city gates are north, and a shop with a small sign is south. Streets lead east and west.",
    "lookText": "A great fountain stands in the middle of the main square, frozen in the act, with its water hanging in arcs of clear ice. The city gates are north, and a shop with a small sign is south.",
    "ambience": "Hooves ring on icy cobbles somewhere out of sight.",
    "keywords": [
      "square",
      "mahn-tor"
    ],
    "objects": [
      "mahn-tor-frozen-fountain"
    ],
    "mobs": [
      "mahn-tor-2317"
    ],
    "exits": [
      {
        "to": "mahn-tor-2364",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the city gate."
      },
      {
        "to": "mahn-tor-2368",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Streets of Mahn-Tor."
      },
      {
        "to": "mahn-tor-2370",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Mahn-Tor Equipment Shop."
      },
      {
        "to": "mahn-tor-2366",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the City Streets of Mahn-Tor."
      }
    ],
    "map": {
      "x": 104,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2368",
    "name": "The Streets of Mahn-Tor",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "snow",
    "description": "Snow drifts against the house fronts, and the wind comes down the street as if it lived here. A steep road climbs east toward something very large. An empty shop stands to the south, and streets lead north and west.",
    "lookText": "Snow drifts against the house fronts, and the wind comes down the street as if it lived here. A steep road climbs east toward something very large.",
    "ambience": "Hooves ring on icy cobbles somewhere out of sight.",
    "keywords": [
      "streets",
      "mahn-tor"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2316~3"
    ],
    "exits": [
      {
        "to": "mahn-tor-2365",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the City Streets of Mahn-Tor."
      },
      {
        "to": "mahn-tor-2375",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Road to the Keep of Mahn-Tor."
      },
      {
        "to": "mahn-tor-2371",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Mahn-Tor General Store."
      },
      {
        "to": "mahn-tor-2367",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Square of Mahn-Tor."
      }
    ],
    "map": {
      "x": 105,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2369",
    "name": "The Inn of the Broken Horn",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "hall",
    "description": "You come into the warm. Fireplaces roar at both ends of a long room full of small tables, and at the tables sit minotaurs of every size. They stop talking, look you over, and start again. The door to the street is north.",
    "lookText": "You come into the warm. Fireplaces roar at both ends of a long room full of small tables, and at the tables sit minotaurs of every size.",
    "ambience": "Dice rattle, and somebody loses more than they meant to.",
    "sheltered": true,
    "noWander": true,
    "keywords": [
      "inn",
      "broken",
      "horn"
    ],
    "objects": [
      "mahn-tor-innkeeper"
    ],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2366",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the City Streets of Mahn-Tor."
      }
    ],
    "map": {
      "x": 103,
      "y": 28
    }
  },
  {
    "id": "mahn-tor-2370",
    "name": "The Mahn-Tor Equipment Shop",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "hall",
    "description": "Racks of arms and harness fill this shop, most of it made for people a good deal wider than you. The smaller racks are at the front and are dusted more often. A big desk stands at the back between two fires. The square is north.",
    "lookText": "Racks of arms and harness fill this shop, most of it made for people a good deal wider than you. The smaller racks are at the front and are dusted more often.",
    "ambience": "A whetstone turns behind the desk.",
    "sheltered": true,
    "noWander": true,
    "keywords": [
      "mahn-tor",
      "equipment",
      "shop"
    ],
    "objects": [
      "mahn-tor-outfitter"
    ],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2367",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Square of Mahn-Tor."
      }
    ],
    "map": {
      "x": 104,
      "y": 28
    }
  },
  {
    "id": "mahn-tor-2371",
    "name": "The Mahn-Tor General Store",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "hall",
    "description": "This was a shop once. Old shelves line the walls with nothing on them, and snow has blown in across the stone floor. The last prices are still chalked up by the door. The only way out is north.",
    "lookText": "This was a shop once. Old shelves line the walls with nothing on them, and snow has blown in across the stone floor.",
    "ambience": "The wind hums in the empty shelves.",
    "noWander": true,
    "keywords": [
      "mahn-tor",
      "general",
      "store"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2368",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Streets of Mahn-Tor."
      }
    ],
    "map": {
      "x": 105,
      "y": 28
    }
  },
  {
    "id": "mahn-tor-2375",
    "name": "The Road to the Keep of Mahn-Tor",
    "levels": [
      24,
      26
    ],
    "level": 25,
    "terrain": "snow",
    "description": "The road climbs steeply east, cut into steps for hooves. A huge keep stands at the top of it, half building and half mountain. The lights of the city are behind you to the west.",
    "lookText": "The road climbs steeply east, cut into steps for hooves. A huge keep stands at the top of it, half building and half mountain.",
    "ambience": "Hooves ring on icy cobbles somewhere out of sight.",
    "keywords": [
      "road",
      "keep",
      "mahn-tor"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2377",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the front of the keep."
      },
      {
        "to": "mahn-tor-2368",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Streets of Mahn-Tor."
      }
    ],
    "map": {
      "x": 106,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2377",
    "name": "Before the Keep of Mahn-Tor",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "snow",
    "description": "You stand before a keep carved into the side of the mountain. Tall wooden gates, black with age and banded with iron, close the way east. Small guard houses stand north and south, both with smoking chimneys. The city lies down the road to the west.",
    "lookText": "You stand before a keep carved into the side of the mountain. Tall wooden gates, black with age and banded with iron, close the way east.",
    "ambience": "The wind moans across the face of the keep.",
    "keywords": [
      "keep",
      "mahn-tor"
    ],
    "objects": [
      "mahn-tor-keep-gates"
    ],
    "mobs": [
      "mahn-tor-2318"
    ],
    "exits": [
      {
        "to": "mahn-tor-2376",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the North Guard House."
      },
      {
        "to": "mahn-tor-2379",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Entry to the Keep of Mahn-Tor.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-keep-gates.open",
            "op": "==",
            "value": true,
            "message": "The gates of the keep are locked. The Gatekeeper carries the key."
          }
        ]
      },
      {
        "to": "mahn-tor-2378",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the South Guard House."
      },
      {
        "to": "mahn-tor-2375",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Road to the Keep of Mahn-Tor."
      }
    ],
    "map": {
      "x": 107,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2376",
    "name": "The North Guard House",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "A huge fire keeps this guard house warm, and thick rugs and curtains keep the draught out. A card game has been left on the table halfway through a hand. Somebody was winning. The door is south.",
    "lookText": "A huge fire keeps this guard house warm, and thick rugs and curtains keep the draught out. A card game has been left on the table halfway through a hand.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "keywords": [
      "north",
      "guard",
      "house"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2317~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2377",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the front of the keep."
      }
    ],
    "map": {
      "x": 107,
      "y": 26
    }
  },
  {
    "id": "mahn-tor-2378",
    "name": "The South Guard House",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "Deep rugs cover the floor of this warm little guard house, and the beds along the wall look better than yours at home. Outside, the wind roars at the shutters. The door is north.",
    "lookText": "Deep rugs cover the floor of this warm little guard house, and the beds along the wall look better than yours at home. Outside, the wind roars at the shutters.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "keywords": [
      "south",
      "guard",
      "house"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2317~3"
    ],
    "exits": [
      {
        "to": "mahn-tor-2377",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the front of the keep."
      }
    ],
    "map": {
      "x": 107,
      "y": 28
    }
  },
  {
    "id": "mahn-tor-2379",
    "name": "The Entry to the Keep of Mahn-Tor",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "Stone pillars rise from the floor to a vaulted ceiling so high that the torchlight gives up on the way. The work looks dwarven, and older than the people who live here. The gates are west, and a wide hall leads east.",
    "lookText": "Stone pillars rise from the floor to a vaulted ceiling so high that the torchlight gives up on the way. The work looks dwarven, and older than the people who live here.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "keywords": [
      "keep",
      "mahn-tor"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2319"
    ],
    "exits": [
      {
        "to": "mahn-tor-2380",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Hall."
      },
      {
        "to": "mahn-tor-2377",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the front of the keep."
      }
    ],
    "map": {
      "x": 108,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2380",
    "name": "The Hall",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "Tapestries cover the walls of this long hall, and statues stand in rows between them. No two are by the same hand, and several were clearly taken from somewhere else. Bright light and voices lie to the east. The entry is west.",
    "lookText": "Tapestries cover the walls of this long hall, and statues stand in rows between them. No two are by the same hand, and several were clearly taken from somewhere else.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "keywords": [
      "hall"
    ],
    "objects": [
      "mahn-tor-tapestries"
    ],
    "mobs": [
      "mahn-tor-2319~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2381",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Grand Hall."
      },
      {
        "to": "mahn-tor-2379",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Entry to the Keep of Mahn-Tor."
      }
    ],
    "map": {
      "x": 109,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2381",
    "name": "The Grand Hall",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "The main hall of the keep is a lake of polished marble, shining in the light of the torches. To the east you can see the arm of an enormous golden throne. The hall stretches south, and a smaller one leads west.",
    "lookText": "The main hall of the keep is a lake of polished marble, shining in the light of the torches. To the east you can see the arm of an enormous golden throne.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "keywords": [
      "grand",
      "hall"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2383",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the golden throne."
      },
      {
        "to": "mahn-tor-2382",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Great Hall."
      },
      {
        "to": "mahn-tor-2380",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Hall."
      }
    ],
    "map": {
      "x": 110,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2382",
    "name": "The Great Hall",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "Pillars as thick as houses hold up the roof of the great hall. Your footsteps come back to you from a long way off. The hall goes on north and east, and a narrower one leads south into the deep of the keep.",
    "lookText": "Pillars as thick as houses hold up the roof of the great hall. Your footsteps come back to you from a long way off.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "keywords": [
      "great",
      "hall"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2320"
    ],
    "exits": [
      {
        "to": "mahn-tor-2381",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Grand Hall."
      },
      {
        "to": "mahn-tor-2384",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Great Hall."
      },
      {
        "to": "mahn-tor-2387",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Guard Post."
      }
    ],
    "map": {
      "x": 110,
      "y": 28
    }
  },
  {
    "id": "mahn-tor-2383",
    "name": "Before the Throne",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "The throne of Mahn-Tor fills the whole east wall, gold from the floor to the rafters. Nobody could sit in it and reach the armrests. It is there to be looked at, which is a good way to stop people looking at anything else. The hall leads south and west.",
    "lookText": "The throne of Mahn-Tor fills the whole east wall, gold from the floor to the rafters. Nobody could sit in it and reach the armrests.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "keywords": [
      "throne"
    ],
    "objects": [
      "mahn-tor-golden-throne",
      "mahn-tor-throne-door"
    ],
    "mobs": [
      "mahn-tor-2320~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2384",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Great Hall."
      },
      {
        "to": "mahn-tor-2381",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Grand Hall."
      },
      {
        "to": "mahn-tor-2385",
        "label": "east",
        "keywords": [
          "east",
          "secret door",
          "passage"
        ],
        "description": "A door in the side of the throne opens east into a hidden passage.",
        "hidden": true,
        "revealedBy": "mahn-tor-throne-door"
      }
    ],
    "map": {
      "x": 111,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2384",
    "name": "The Great Hall",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "Torches as long as spears burn along the walls, and the marble throws their light back up at you. A golden throne towers to the north. The hall goes on to the west.",
    "lookText": "Torches as long as spears burn along the walls, and the marble throws their light back up at you. A golden throne towers to the north.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "keywords": [
      "great",
      "hall"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2383",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the golden throne."
      },
      {
        "to": "mahn-tor-2382",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Great Hall."
      }
    ],
    "map": {
      "x": 111,
      "y": 28
    }
  },
  {
    "id": "mahn-tor-2385",
    "name": "The Secret Hallway",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "A short, torchlit passage runs from the back of a golden panel in the west to a heavy stone door in the east. The floor is worn in two lines, where guards have stood for a very long time.",
    "lookText": "A short, torchlit passage runs from the back of a golden panel in the west to a heavy stone door in the east. The floor is worn in two lines, where guards have stood for a very long time.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "noWander": true,
    "keywords": [
      "secret",
      "hallway"
    ],
    "objects": [
      "mahn-tor-stone-door"
    ],
    "mobs": [
      "mahn-tor-2321"
    ],
    "exits": [
      {
        "to": "mahn-tor-2386",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Entry to the Royal Chambers.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-stone-door.open",
            "op": "==",
            "value": true,
            "message": "The stone door is locked, and there are runes around the keyhole. The elite guard carry the key."
          }
        ]
      },
      {
        "to": "mahn-tor-2383",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the golden throne."
      }
    ],
    "map": {
      "x": 112,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2386",
    "name": "The Entry to the Royal Chambers",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "Your boots sink into a deep rug. Candles burn overhead, and a huge fire warms the room. Beaded doorways lead south and east, and a stone door stands in the west wall.",
    "lookText": "Your boots sink into a deep rug. Candles burn overhead, and a huge fire warms the room.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "noWander": true,
    "keywords": [
      "royal",
      "chambers"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2321~2"
    ],
    "exits": [
      {
        "to": "mahn-tor-2395",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Living Room."
      },
      {
        "to": "mahn-tor-2393",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Chamber of Furs."
      },
      {
        "to": "mahn-tor-2385",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Secret Hallway."
      }
    ],
    "map": {
      "x": 113,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2393",
    "name": "The Chamber of Furs",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "Heaped furs and low couches fill this dim, warm room, where the lord of the keep receives the few people he likes. Music plays quietly from somewhere you cannot find. Beaded doorways lead north and east.",
    "lookText": "Heaped furs and low couches fill this dim, warm room, where the lord of the keep receives the few people he likes. Music plays quietly from somewhere you cannot find.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "noWander": true,
    "keywords": [
      "chamber",
      "furs"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2386",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Entry to the Royal Chambers."
      },
      {
        "to": "mahn-tor-2396",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the Master Bedroom."
      }
    ],
    "map": {
      "x": 113,
      "y": 28
    }
  },
  {
    "id": "mahn-tor-2395",
    "name": "The Living Room",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "The furniture here is stone, carved and gilded, with cushions on it. Furs and tapestries soften the walls, and every candle is the same height as the next. Beaded doorways lead south and west.",
    "lookText": "The furniture here is stone, carved and gilded, with cushions on it. Furs and tapestries soften the walls, and every candle is the same height as the next.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "noWander": true,
    "keywords": [
      "living",
      "room"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2323"
    ],
    "exits": [
      {
        "to": "mahn-tor-2396",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the Master Bedroom."
      },
      {
        "to": "mahn-tor-2386",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Entry to the Royal Chambers."
      }
    ],
    "map": {
      "x": 114,
      "y": 27
    }
  },
  {
    "id": "mahn-tor-2396",
    "name": "The Master Bedroom",
    "levels": [
      28,
      30
    ],
    "level": 30,
    "terrain": "hall",
    "description": "A bed the size of a barge fills the middle of this room, under a hill of furs. Candles stand on everything, and a great fire burns in the hearth. An axe rack is bolted to the wall, and it is empty. Beaded doorways lead north and west.",
    "lookText": "A bed the size of a barge fills the middle of this room, under a hill of furs. Candles stand on everything, and a great fire burns in the hearth.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "noWander": true,
    "keywords": [
      "master",
      "bedroom"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2333"
    ],
    "exits": [
      {
        "to": "mahn-tor-2395",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Living Room."
      },
      {
        "to": "mahn-tor-2393",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the Chamber of Furs."
      }
    ],
    "map": {
      "x": 114,
      "y": 28
    }
  },
  {
    "id": "mahn-tor-2387",
    "name": "The Guard Post",
    "levels": [
      26,
      30
    ],
    "level": 27,
    "terrain": "hall",
    "description": "The hall narrows here into a guard post with a stone counter and slits for crossbows. It would be easy to hold, so something behind it must be worth holding. A small hall leads south, and the great hall is north.",
    "lookText": "The hall narrows here into a guard post with a stone counter and slits for crossbows. It would be easy to hold, so something behind it must be worth holding.",
    "ambience": "Torches hiss, and a long way off a heavy door closes.",
    "noWander": true,
    "keywords": [
      "guard",
      "post"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2324"
    ],
    "exits": [
      {
        "to": "mahn-tor-2382",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Great Hall."
      },
      {
        "to": "mahn-tor-2388",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the guarded hall."
      }
    ],
    "map": {
      "x": 110,
      "y": 29
    }
  },
  {
    "id": "mahn-tor-2388",
    "name": "The Guarded Hall: Red and Yellow",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "A quiet, torchlit hall has been cut out of solid stone. There is a red door in the west wall and a yellow door in the east, each with a name painted on it. The hall leads north and south.",
    "lookText": "A quiet, torchlit hall has been cut out of solid stone. There is a red door in the west wall and a yellow door in the east, each with a name painted on it.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "guarded",
      "hall",
      "red",
      "yellow"
    ],
    "objects": [
      "mahn-tor-red-door",
      "mahn-tor-yellow-door"
    ],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2387",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the Guard Post."
      },
      {
        "to": "mahn-tor-2390",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies Sumaron's Sanctum.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-yellow-door.open",
            "op": "==",
            "value": true,
            "message": "The yellow door is locked. The Ring-Keeper at the guard post has keys to all of these."
          }
        ]
      },
      {
        "to": "mahn-tor-2389",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the guarded hall."
      },
      {
        "to": "mahn-tor-2372",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies Gorak's Training Room.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-red-door.open",
            "op": "==",
            "value": true,
            "message": "The red door is locked. The Ring-Keeper at the guard post has keys to all of these."
          }
        ]
      }
    ],
    "map": {
      "x": 110,
      "y": 30
    }
  },
  {
    "id": "mahn-tor-2389",
    "name": "The Guarded Hall: Black and Maroon",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "The hall goes on, quiet and torchlit. There is a black door in the west wall and a maroon door in the east, each with a name painted on it. The hall leads north and south.",
    "lookText": "The hall goes on, quiet and torchlit. There is a black door in the west wall and a maroon door in the east, each with a name painted on it.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "guarded",
      "hall",
      "black",
      "maroon"
    ],
    "objects": [
      "mahn-tor-black-door",
      "mahn-tor-maroon-door"
    ],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2388",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the guarded hall."
      },
      {
        "to": "mahn-tor-2391",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies Amyrok's Arcane Study.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-maroon-door.open",
            "op": "==",
            "value": true,
            "message": "The maroon door is locked. The Ring-Keeper at the guard post has keys to all of these."
          }
        ]
      },
      {
        "to": "mahn-tor-2392",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the guarded hall."
      },
      {
        "to": "mahn-tor-2373",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies Darkoth's Dark Study.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-black-door.open",
            "op": "==",
            "value": true,
            "message": "The black door is locked. The Ring-Keeper at the guard post has keys to all of these."
          }
        ]
      }
    ],
    "map": {
      "x": 110,
      "y": 31
    }
  },
  {
    "id": "mahn-tor-2392",
    "name": "The Guarded Hall: White and Green",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "The walls of the hall are wet here, and the torches spit. There is a white door in the west wall and a green door in the east, each with a name painted on it. The hall leads north and south.",
    "lookText": "The walls of the hall are wet here, and the torches spit. There is a white door in the west wall and a green door in the east, each with a name painted on it.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "guarded",
      "hall",
      "white",
      "green"
    ],
    "objects": [
      "mahn-tor-white-door",
      "mahn-tor-green-door"
    ],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2389",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the guarded hall."
      },
      {
        "to": "mahn-tor-2394",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies Nasturn's Humble Abode.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-green-door.open",
            "op": "==",
            "value": true,
            "message": "The green door is locked. The Ring-Keeper at the guard post has keys to all of these."
          }
        ]
      },
      {
        "to": "mahn-tor-2397",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "South lies the guarded hall."
      },
      {
        "to": "mahn-tor-2374",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies Tyrgoth's Inner Sanctum.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-white-door.open",
            "op": "==",
            "value": true,
            "message": "The white door is locked. The Ring-Keeper at the guard post has keys to all of these."
          }
        ]
      }
    ],
    "map": {
      "x": 110,
      "y": 32
    }
  },
  {
    "id": "mahn-tor-2397",
    "name": "The Guarded Hall: Brown and Grey",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "The hall comes to an end at a blank stone wall. There is a brown door in the west wall and a grey door in the east, each with a name painted on it. The only other way is north, back along the rows of doors.",
    "lookText": "The hall comes to an end at a blank stone wall. There is a brown door in the west wall and a grey door in the east, each with a name painted on it.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "guarded",
      "hall",
      "brown",
      "grey"
    ],
    "objects": [
      "mahn-tor-brown-door",
      "mahn-tor-grey-door"
    ],
    "mobs": [],
    "exits": [
      {
        "to": "mahn-tor-2392",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "North lies the guarded hall."
      },
      {
        "to": "mahn-tor-2398",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies Dorgar's Dismal Domicile.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-grey-door.open",
            "op": "==",
            "value": true,
            "message": "The grey door is locked. The Ring-Keeper at the guard post has keys to all of these."
          }
        ]
      },
      {
        "to": "mahn-tor-2399",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies Belrak's Green Room.",
        "requires": [
          {
            "kind": "objectState",
            "id": "mahn-tor-brown-door.open",
            "op": "==",
            "value": true,
            "message": "The brown door is locked. The Ring-Keeper at the guard post has keys to all of these."
          }
        ]
      }
    ],
    "map": {
      "x": 110,
      "y": 33
    }
  },
  {
    "id": "mahn-tor-2372",
    "name": "Gorak's Training Room",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "Weapons of every kind hang on these walls, between the cuts and dents they have made in them. Old targets and the stuffing of practice dummies litter the floor. The red door is east.",
    "lookText": "Weapons of every kind hang on these walls, between the cuts and dents they have made in them. Old targets and the stuffing of practice dummies litter the floor.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "gorak",
      "training",
      "room"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2325"
    ],
    "exits": [
      {
        "to": "mahn-tor-2388",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the guarded hall."
      }
    ],
    "map": {
      "x": 109,
      "y": 30
    }
  },
  {
    "id": "mahn-tor-2373",
    "name": "Darkoth's Dark Study",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "This room reeks of blood. Signs you would rather not read have been painted on the floor around a small altar, and the altar is wet. The black door is east.",
    "lookText": "This room reeks of blood. Signs you would rather not read have been painted on the floor around a small altar, and the altar is wet.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "darkoth",
      "dark",
      "study"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2326"
    ],
    "exits": [
      {
        "to": "mahn-tor-2389",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the guarded hall."
      }
    ],
    "map": {
      "x": 109,
      "y": 31
    }
  },
  {
    "id": "mahn-tor-2374",
    "name": "Tyrgoth's Inner Sanctum",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "Everything here is white: the furniture, the hangings, and the rows of small idols to every god who ever did anybody any good. It is very peaceful. The white door is east.",
    "lookText": "Everything here is white: the furniture, the hangings, and the rows of small idols to every god who ever did anybody any good. It is very peaceful.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "tyrgoth",
      "inner",
      "sanctum"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2327"
    ],
    "exits": [
      {
        "to": "mahn-tor-2392",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the guarded hall."
      }
    ],
    "map": {
      "x": 109,
      "y": 32
    }
  },
  {
    "id": "mahn-tor-2399",
    "name": "Belrak's Green Room",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "Somebody has brought a forest indoors. The furniture is green, the rugs are moss, and the air smells of pine. Arrow marks score the far wall in a very tight group. The brown door is east.",
    "lookText": "Somebody has brought a forest indoors. The furniture is green, the rugs are moss, and the air smells of pine.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "belrak",
      "green",
      "room"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2331"
    ],
    "exits": [
      {
        "to": "mahn-tor-2397",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "East lies the guarded hall."
      }
    ],
    "map": {
      "x": 109,
      "y": 33
    }
  },
  {
    "id": "mahn-tor-2390",
    "name": "Sumaron's Sanctum",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "A small altar stands here among the relics of a dozen religions, all labelled in a neat hand. This is the room of someone who believes in doing the reading. The yellow door is west.",
    "lookText": "A small altar stands here among the relics of a dozen religions, all labelled in a neat hand. This is the room of someone who believes in doing the reading.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "sumaron",
      "sanctum"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2329"
    ],
    "exits": [
      {
        "to": "mahn-tor-2388",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the guarded hall."
      }
    ],
    "map": {
      "x": 111,
      "y": 30
    }
  },
  {
    "id": "mahn-tor-2391",
    "name": "Amyrok's Arcane Study",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "Shelves of jars climb the walls, and a pentagram takes up the whole of the floor. The air is thick with smoke and incense. One jar is knocking on its own lid. The maroon door is west.",
    "lookText": "Shelves of jars climb the walls, and a pentagram takes up the whole of the floor. The air is thick with smoke and incense.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "amyrok",
      "arcane",
      "study"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2328"
    ],
    "exits": [
      {
        "to": "mahn-tor-2389",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the guarded hall."
      }
    ],
    "map": {
      "x": 111,
      "y": 31
    }
  },
  {
    "id": "mahn-tor-2394",
    "name": "Nasturn's Humble Abode",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "Trees and flowers grow here in great stone pots, in a room with no window, on the coldest mountain in the world. They are all in bloom. The green door is west.",
    "lookText": "Trees and flowers grow here in great stone pots, in a room with no window, on the coldest mountain in the world. They are all in bloom.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "nasturn",
      "humble",
      "abode"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2330"
    ],
    "exits": [
      {
        "to": "mahn-tor-2392",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the guarded hall."
      }
    ],
    "map": {
      "x": 111,
      "y": 32
    }
  },
  {
    "id": "mahn-tor-2398",
    "name": "Dorgar's Dismal Domicile",
    "levels": [
      28,
      30
    ],
    "level": 28,
    "terrain": "hall",
    "noWander": true,
    "description": "Odds and ends are heaped to the ceiling: spoons, saddles, one oar, a great many purses. It looks as though nothing that came into this room has ever left it. The grey door is west.",
    "lookText": "Odds and ends are heaped to the ceiling: spoons, saddles, one oar, a great many purses. It looks as though nothing that came into this room has ever left it.",
    "ambience": "The stone here is so thick that you hear only yourself.",
    "keywords": [
      "dorgar",
      "dismal",
      "domicile"
    ],
    "objects": [],
    "mobs": [
      "mahn-tor-2332"
    ],
    "exits": [
      {
        "to": "mahn-tor-2397",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "West lies the guarded hall."
      }
    ],
    "map": {
      "x": 111,
      "y": 33
    }
  }
];

export const mahnTorKeepObjects: GameObject[] = [
  {
    "id": "mahn-tor-blue-portal",
    "name": "The Blue Portal",
    "shortName": "portal",
    "description": "A disc of blue light turns slowly above the altar. Things move on the far side of it, white on white. It is safe to walk into, if you go south.",
    "keywords": [
      "portal",
      "blue portal",
      "light"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "mahn-tor-inscription",
    "name": "Small Inscription",
    "shortName": "inscription",
    "description": "The letters are small and deep. \"Enter, all who wish to join the Brotherhood!\" Somebody has added, with a knife, \"Dress warm.\"",
    "keywords": [
      "inscription",
      "inscriptions",
      "letters",
      "writing"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "mahn-tor-firepit",
    "name": "The Firepit",
    "shortName": "fire pit",
    "description": "The embers are knee deep and never allowed to go out. Each spit has a leather loop at both ends, at ankle and wrist.",
    "keywords": [
      "firepit",
      "fire pit",
      "embers",
      "spits",
      "spit"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "mahn-tor-skull-throne",
    "name": "The Skull Throne",
    "shortName": "throne",
    "description": "The skulls are mostly human, with some dwarves along the arms where they fit better. The seat has been polished by a great deal of sitting.",
    "keywords": [
      "throne",
      "skull throne",
      "skulls"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "mahn-tor-horned-cairn",
    "name": "A Horned Cairn",
    "shortName": "cairn",
    "description": "Flat stones, stacked to your chest, with a horned skull on top. The horns have been capped with bronze. This was somebody who mattered, left where everyone coming to the city would see.",
    "keywords": [
      "cairn",
      "cairns",
      "skull",
      "horns"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "mahn-tor-ice-gates",
    "name": "The Gate of Ice",
    "shortName": "gate",
    "description": "The gates are almost all ice, clear enough to see lights through. Creatures half man and half bull are carved across them, marching. They are not locked.",
    "keywords": [
      "gates",
      "gate",
      "ice gates",
      "ice"
    ],
    "actions": [
      "examine",
      "open",
      "close"
    ],
    "fixed": true,
    "state": {
      "open": false
    }
  },
  {
    "id": "mahn-tor-inn-sign",
    "name": "The Inn Sign",
    "shortName": "sign",
    "description": "The board shows a horn snapped off near the root. Under it: \"The Inn of the Broken Horn. Wipe your hooves.\"",
    "keywords": [
      "sign",
      "inn sign"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "mahn-tor-frozen-fountain",
    "name": "The Frozen Fountain",
    "shortName": "fountain",
    "description": "The water froze in mid-air one night, and the city liked it better that way. If you look closely, there are coins in the ice, all of them still falling.",
    "keywords": [
      "fountain",
      "frozen fountain"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "mahn-tor-keep-gates",
    "name": "The Keep Gate",
    "shortName": "keep gate",
    "description": "Black oak, banded with iron and taller than a house. There is one keyhole, set at the height of a minotaur's chest. The Gatekeeper has the key.",
    "keywords": [
      "keep gate",
      "keep gates",
      "gates",
      "gate",
      "door"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  },
  {
    "id": "mahn-tor-tapestries",
    "name": "The Tapestries",
    "shortName": "tapestries",
    "description": "They tell one story the length of the hall: a people with horns crossing a red sea, then a wasteland, then a mountain, with one huge figure walking in front and carrying an axe.",
    "keywords": [
      "tapestries",
      "tapestry",
      "statues"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "mahn-tor-golden-throne",
    "name": "The Golden Throne",
    "shortName": "golden throne",
    "description": "The throne takes up the whole wall. Close to, one side of it is scratched at about the height of a hand, and there is no dust in the crack beside the scratches.",
    "keywords": [
      "golden throne",
      "throne",
      "gold"
    ],
    "actions": [
      "examine",
      "search",
      "push",
      "pull"
    ],
    "fixed": true,
    "kind": "feature",
    "difficulty": "simple",
    "reveals": {
      "search": [
        "mahn-tor-throne-door"
      ]
    },
    "responses": {
      "search": "You run your fingers down the crack until something clicks. The side of the throne is a door.",
      "push": "You lean on the scratched gold, and something behind it gives a little and springs back. There is a catch here somewhere. Search for it.",
      "pull": "You get your fingers into the crack and pull, and feel a catch holding it. Search for the way to loose it."
    }
  },
  {
    "id": "mahn-tor-throne-door",
    "name": "The Door in the Throne",
    "shortName": "throne door",
    "description": "A door, gilded to match the throne, standing ajar. A torchlit passage runs east behind it.",
    "keywords": [
      "throne door",
      "secret door",
      "door"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true,
    "hidden": true,
    "kind": "feature"
  },
  {
    "id": "mahn-tor-stone-door",
    "name": "The Stone Door",
    "shortName": "stone door",
    "description": "A very formidable door, one slab of stone, with runes cut around the keyhole. The elite guard carry the key to it.",
    "keywords": [
      "stone door",
      "door",
      "runes"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  },
  {
    "id": "mahn-tor-red-door",
    "name": "The Red Door",
    "shortName": "red door",
    "description": "A solid red door with the name \"Gorak\" painted on it. The Ring-Keeper has the key.",
    "keywords": [
      "red door",
      "red",
      "door"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  },
  {
    "id": "mahn-tor-yellow-door",
    "name": "The Yellow Door",
    "shortName": "yellow door",
    "description": "A solid yellow door with the name \"Sumaron\" painted on it. The Ring-Keeper has the key.",
    "keywords": [
      "yellow door",
      "yellow",
      "door"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  },
  {
    "id": "mahn-tor-black-door",
    "name": "The Black Door",
    "shortName": "black door",
    "description": "A solid black door with the name \"Darkoth\" painted on it. The Ring-Keeper has the key.",
    "keywords": [
      "black door",
      "black",
      "door"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  },
  {
    "id": "mahn-tor-maroon-door",
    "name": "The Maroon Door",
    "shortName": "maroon door",
    "description": "A solid maroon door with the name \"Amyrok\" painted on it. The Ring-Keeper has the key.",
    "keywords": [
      "maroon door",
      "maroon",
      "door"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  },
  {
    "id": "mahn-tor-white-door",
    "name": "The White Door",
    "shortName": "white door",
    "description": "A solid white door with the name \"Tyrgoth\" painted on it. The Ring-Keeper has the key.",
    "keywords": [
      "white door",
      "white",
      "door"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  },
  {
    "id": "mahn-tor-green-door",
    "name": "The Green Door",
    "shortName": "green door",
    "description": "A solid green door with the name \"Nasturn\" painted on it. The Ring-Keeper has the key.",
    "keywords": [
      "green door",
      "green",
      "door"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  },
  {
    "id": "mahn-tor-brown-door",
    "name": "The Brown Door",
    "shortName": "brown door",
    "description": "A solid brown door with the name \"Belrak\" painted on it. The Ring-Keeper has the key.",
    "keywords": [
      "brown door",
      "brown",
      "door"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  },
  {
    "id": "mahn-tor-grey-door",
    "name": "The Grey Door",
    "shortName": "grey door",
    "description": "A solid grey door with the name \"Dorgar\" painted on it. The Ring-Keeper has the key.",
    "keywords": [
      "grey door",
      "grey",
      "door"
    ],
    "actions": [
      "examine",
      "open",
      "close",
      "unlock"
    ],
    "fixed": true,
    "state": {
      "locked": true,
      "open": false
    }
  }
];
