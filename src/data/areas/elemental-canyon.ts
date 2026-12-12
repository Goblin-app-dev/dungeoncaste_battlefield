import type { Area } from '../../models/types';

/** Elemental Canyon. */
export const elementalCanyon: Area = {
  "title": "Elemental Canyon",
  "terrain": "canyon",
  "way": "by the orc barrier",
  "levels": [
    11,
    14
  ],
  "level": 11,
  "rooms": [
    {
      "id": "elemental-canyon-9201",
      "name": "A Mountain Path",
      "description": "A steep gravel switchback climbs away from the charred posts and woodsmoke of the orc barrier back out below. Ahead, the path rises up toward a jagged canyon rim where the air hums with dry static.",
      "lookText": "A steep gravel switchback climbs away from the charred posts and woodsmoke of the orc barrier back out below.",
      "ambience": "Warm updrafts from the canyon mingle with the sharp smell of ozone.",
      "keywords": [
        "mountain",
        "path"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9201"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9202",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        },
        {
          "to": "orc-barrier",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The rocky trail descends back out to the charred posts of the orc barrier."
        }
      ],
      "map": {
        "x": 75,
        "y": 10
      }
    },
    {
      "id": "elemental-canyon-9202",
      "name": "A Mountain Path",
      "description": "You are on a rocky mountain path leading up and around a steep mountainside. You sense a glow from the area beyond the mountain, which you cannot see yet. A rocky path winds down.",
      "lookText": "You are on a rocky mountain path leading up and around a steep mountainside.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "mountain",
        "path"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9201~2",
        "elemental-canyon-9236"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9203",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        },
        {
          "to": "elemental-canyon-9201",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 76,
        "y": 10
      }
    },
    {
      "id": "elemental-canyon-9203",
      "name": "Mountainside Tombs",
      "description": "There are a few stone heaps here and there, the tombs of those who did not last the arduous journey up the mountain. Curiously you notice a few uncovered bodies which don't seem to have died of exhaustion. The path climbs up and winds down around the mountain.",
      "lookText": "There are a few stone heaps here and there, the tombs of those who did not last the arduous journey up the mountain.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "mountainside",
        "tombs"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9201~3",
        "elemental-canyon-9238"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9204",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        },
        {
          "to": "elemental-canyon-9202",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 77,
        "y": 10
      }
    },
    {
      "id": "elemental-canyon-9204",
      "name": "A Blind Curve on the Mountain Path",
      "description": "This looks like a normal mountain path, but it is NOT! This section of the path is habitated by a huge (and of course, man-eating) Cyclops. The path makes its final ascent to an overlook. Broken canyon trails branch up and down.",
      "lookText": "This looks like a normal mountain path, but it is NOT!",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "blind",
        "curve",
        "the",
        "mountain",
        "path"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9202"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9205",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        },
        {
          "to": "elemental-canyon-9203",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 78,
        "y": 10
      }
    },
    {
      "id": "elemental-canyon-9205",
      "name": "Vista",
      "description": "A broad stone shelf overlooks the expanse of Elemental Canyon. A weathered marker warns travellers of the rift below, where fire leaps from distant pits, the air shimmers with strange light, and a bright river cuts past a cave mouth in the canyon wall. The trail descends north to a lower overlook and drops down the slope.",
      "lookText": "A broad stone shelf overlooks the expanse of Elemental Canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "vista"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "elemental-canyon-9206",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9204",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 79,
        "y": 10
      }
    },
    {
      "id": "elemental-canyon-9206",
      "name": "The Overlook",
      "description": "You see various elemental servants wandering around the canyon. The noise of humming coming from the canyon gets louder. The path makes a steep descent into the canyon here. Broken canyon trails branch south and down.",
      "lookText": "You see various elemental servants wandering around the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "overlook"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "elemental-canyon-9205",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9207",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 79,
        "y": 9
      }
    },
    {
      "id": "elemental-canyon-9207",
      "name": "Entrance to Elemental Canyon",
      "description": "You are awed by the sounds and sights of great powers at works here. Elemental servants bustle back and forth doing the biddings of the elemental rulers. You see a sort of cross roads to the north, and you can climb up to the overlook here.",
      "lookText": "You are awed by the sounds and sights of great powers at works here.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "entrance",
        "elemental",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9205",
        "elemental-canyon-9236~2"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9209",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9206",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        }
      ],
      "map": {
        "x": 80,
        "y": 9
      }
    },
    {
      "id": "elemental-canyon-9209",
      "name": "Elemental Gateway",
      "description": "To the west a path dips and winds among some flowing firepits. To the northeast a path goes toward the river. Beyond toward the northeast and northwest are outcrops which rise up from the canyon floor. To the east there is a cave mouth which leads into the canyon wall. And to the south the path leads up, away, and out of the canyon. Various pure and cross-breeds of elemental forms wander the canyon floor, which extends in a wide swath northwards.",
      "lookText": "To the west a path dips and winds among some flowing firepits.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "elemental",
        "gateway"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9204",
        "elemental-canyon-9205~2",
        "elemental-canyon-9207",
        "elemental-canyon-9232"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9212",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9210",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9207",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9208",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 80,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9212",
      "name": "The Floor of the Canyon",
      "description": "Restless elemental shapes drift across the cracked stone floor of the canyon, some circling slowly and others darting between vents of steam and spark. A low, incessant hum vibrates through the rock. Open trails cross the canyon floor north, east, south, and west.",
      "lookText": "Restless elemental shapes drift across the cracked stone floor of the canyon, some circling slowly and others darting between vents of steam and spark.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9206",
        "elemental-canyon-9216"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9215",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9213",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9209",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9211",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 80,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9210",
      "name": "The Floor of the Canyon",
      "description": "Various elemental forms wander the floor of the canyon. Some seem to be going about their business, while others seem to have no business at all. In general, it is calm, yet there is always an incessant buzz of things going on about. The canyon floor extends north and west. There is a cave mouth set into the canyon wall to the east.",
      "lookText": "Various elemental forms wander the floor of the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203",
        "elemental-canyon-9223"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9213",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9220",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9209",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 81,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9208",
      "name": "The Floor of the Canyon",
      "description": "Various elemental forms wander the floor of the canyon. Some seem to be going about their business, while others seem to have no business at all. In general, it is calm, yet there is always an incessant buzz of things going on about. The canyon continues north and east.",
      "lookText": "Various elemental forms wander the floor of the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203~2",
        "elemental-canyon-9232~2"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9211",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9209",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 79,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9215",
      "name": "The Floor of the Canyon",
      "description": "Restless elemental shapes drift across the cracked stone floor of the canyon, some circling slowly and others darting between vents of steam and spark. A low, incessant hum vibrates through the rock. Open trails cross the canyon floor north, east, south, and west.",
      "lookText": "Restless elemental shapes drift across the cracked stone floor of the canyon, some circling slowly and others darting between vents of steam and spark.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203~3"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9218",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9216",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9212",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9214",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 80,
        "y": 6
      }
    },
    {
      "id": "elemental-canyon-9213",
      "name": "The Floor of the Canyon",
      "description": "Various elemental forms wander the floor of the canyon. Some seem to be going about their business, while others seem to have no business at all. In general, it is calm, yet there is always an incessant buzz of things going on about. The canyon floor extends north, south, and west. A path follows a stream to the east.",
      "lookText": "Various elemental forms wander the floor of the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9222"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9216",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9228",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9210",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9212",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 81,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9211",
      "name": "The Floor of the Canyon",
      "description": "Various elemental forms wander the floor of the canyon. Some seem to be going about their business, while others seem to have no business at all. In general, it is calm, yet there is always an incessant buzz of things going on about. The canyon floor extends off to the north, east, and south.",
      "lookText": "Various elemental forms wander the floor of the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9231"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9214",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9212",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9208",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 79,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9220",
      "name": "Dark Cave",
      "description": "You notice a path winding east among some huge boulders. You feel a powerful source of energy from that direction. A rocky path winds west.",
      "lookText": "You notice a path winding east among some huge boulders.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "dark",
        "cave"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9236~3",
        "elemental-canyon-9220"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9221",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9210",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 82,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9218",
      "name": "The Floor of the Canyon",
      "description": "Various elemental forms wander the floor of the canyon. Some seem to be going about their business, while others seem to have no business at all. In general, it is calm, yet there is always an incessant buzz of things going on about. The canyon floor extends east, south, and west.",
      "lookText": "Various elemental forms wander the floor of the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203~4",
        "elemental-canyon-9205~3",
        "elemental-canyon-9207~2",
        "elemental-canyon-9233"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9219",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9215",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9217",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 80,
        "y": 5
      }
    },
    {
      "id": "elemental-canyon-9216",
      "name": "The Floor of the Canyon",
      "description": "Various elemental forms wander the floor of the canyon. Some seem to be going about their business, while others seem to have no business at all. In general, it is calm, yet there is always an incessant buzz of things going on about. The Canyon floor extends north, south and west.",
      "lookText": "Various elemental forms wander the floor of the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9231~2"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9219",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9213",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9215",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 81,
        "y": 6
      }
    },
    {
      "id": "elemental-canyon-9214",
      "name": "The Floor of the Canyon",
      "description": "Various elemental forms wander the floor of the canyon. Some seem to be going about their business, while others seem to have no business at all. In general, it is calm, yet there is always an incessant buzz of things going on about. The canyon floor extends north, east, and south. To the west a garden is on fire.",
      "lookText": "Various elemental forms wander the floor of the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "elemental-canyon-9217",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9215",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9211",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9237",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 79,
        "y": 6
      }
    },
    {
      "id": "elemental-canyon-9228",
      "name": "By the River",
      "description": "The water in the river seems to bubble and froth with magic. Though it splashes playfully on you, it does not seem wet. The path leads north closer to the water. To the west you see a T-intersection.",
      "lookText": "The water in the river seems to bubble and froth with magic.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "river"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9236~4",
        "elemental-canyon-9219"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9229",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9213",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 82,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9221",
      "name": "Darker Caves",
      "description": "Even with a light, the black rock swallows every ray. A deep vibration hums through the stone around you, and rough cave tunnels branch south, east, and west in the dark.",
      "lookText": "Even with a light, the black rock swallows every ray.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "darker",
        "caves"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9217",
        "elemental-canyon-9220~2",
        "elemental-canyon-9223~2"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9222",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9223",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9220",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 83,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9219",
      "name": "The Floor of the Canyon",
      "description": "Various elemental forms wander the floor of the canyon. Some seem to be going about their business, while others seem to have no business at all. In general, it is calm, yet there is always an incessant buzz of things going on about. The canyon floor extends south and west. You can climb a rise in the canyon floor to the north.",
      "lookText": "Various elemental forms wander the floor of the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203~5"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9254",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9216",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9218",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 81,
        "y": 5
      }
    },
    {
      "id": "elemental-canyon-9217",
      "name": "The Floor of the Canyon",
      "description": "Various elemental forms wander the floor of the canyon. Some seem to be going about their business, while others seem to have no business at all. In general, it is calm, yet there is always an incessant buzz of things going on about. The canyon floor extends east and south. You can climb a rise in the canyon floor to the north.",
      "lookText": "Various elemental forms wander the floor of the canyon.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203~6"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9253",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9218",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9214",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 79,
        "y": 5
      }
    },
    {
      "id": "elemental-canyon-9237",
      "name": "A Fiery Pathway",
      "description": "You tread carefully along a path which dips and turns among geysers of fire. Miniature volcanoes spew lava in rivers. The fire is hot but not altogether dangerous. The path extends east and south.",
      "lookText": "You tread carefully along a path which dips and turns among geysers of fire.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "fiery",
        "pathway"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9236~5"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9214",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9238",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 78,
        "y": 6
      }
    },
    {
      "id": "elemental-canyon-9229",
      "name": "In the River",
      "description": "To continue you had to walk right in the river. Though you walk along in water up to your knees, you do not seem to get wet. A bay stretches out to the north and the river goes south.",
      "lookText": "To continue you had to walk right in the river.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "river"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9219~2"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9230",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "elemental-canyon-9228",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 82,
        "y": 6
      }
    },
    {
      "id": "elemental-canyon-9222",
      "name": "Darker Caves",
      "description": "You can barely see your way even with a light source. The rocks of the cave are even darker than the darkness. You hear a powerful humming all around you. A narrow cave path leads west, while tumbled rock blocks the other side.",
      "lookText": "You can barely see your way even with a light source.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "darker",
        "caves"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9205~4",
        "elemental-canyon-9217~2",
        "elemental-canyon-9221",
        "elemental-canyon-9224"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9221",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 84,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9223",
      "name": "Darker Caves",
      "description": "You can barely see your way even with a light source. The rocks of the cave are even darker than the darkness. You hear a powerful humming all around you. The only open cave path leads back north.",
      "lookText": "You can barely see your way even with a light source.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "darker",
        "caves"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9217~3"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9221",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 83,
        "y": 9
      }
    },
    {
      "id": "elemental-canyon-9254",
      "name": "Mesa East",
      "description": "A sheer drop bars the far edge of the ridge. The mesa continues to the west, or you can climb down to the canyon floor to the south.",
      "lookText": "A sheer drop bars the far edge of the ridge.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "mesa",
        "east"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9206~2",
        "elemental-canyon-9222~2"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9219",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9253",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 81,
        "y": 4
      }
    },
    {
      "id": "elemental-canyon-9253",
      "name": "Mesa West",
      "description": "Cracked stone blocks the far edge of the ridge. The mesa continues to the east, or you can climb down to the canyon floor to the south.",
      "lookText": "Cracked stone blocks the far edge of the ridge.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "mesa",
        "west"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9233~2",
        "elemental-canyon-9223~3"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9254",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9217",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 79,
        "y": 4
      }
    },
    {
      "id": "elemental-canyon-9238",
      "name": "A Fiery Pathway",
      "description": "You tread carefully along a path which dips and turns among pits of fire and beds of coals. Beyond a wall of heat, a distant garden glows with an everlasting fire. The safe trail leads back north.",
      "lookText": "You tread carefully along a path which dips and turns among pits of fire and beds of coals.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "fiery",
        "pathway"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9226",
        "elemental-canyon-9227",
        "elemental-canyon-9234",
        "elemental-canyon-9219~3",
        "elemental-canyon-9220~3"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9237",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 78,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9230",
      "name": "Elemental Bay",
      "description": "The water of the bay is glass-clear, revealing pale stones thirty feet below, yet its surface bears your weight as firmly as ice. Cold ripples spread from each footstep without wetting your boots. The shoreline trail leads back south.",
      "lookText": "The water of the bay is glass-clear, revealing pale stones thirty feet below, yet its surface bears your weight as firmly as ice.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "elemental",
        "bay"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9234~2",
        "elemental-canyon-9214"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9229",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 82,
        "y": 5
      }
    }
  ],
  "objects": []
};
