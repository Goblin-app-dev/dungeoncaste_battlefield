import type { Area } from '../../models/types';

/** Gnome Village. */
export const gnomeVillage: Area = {
  "title": "Gnome Village",
  "terrain": "forest",
  "way": "from the crossroads on the plains",
  "levels": [
    5,
    8
  ],
  "level": 5,
  "rooms": [
    {
      "id": "gnome-village-1501",
      "name": "Entrance to Gnome Village",
      "description": "A dusty lane climbs off the open plains toward a hillside hamlet of round-roofed cottages. Behind you, the road drops back out to the crossroads on the plains; to the east, chimney smoke and lively chatter drift from Gnome Village.",
      "lookText": "A dusty lane climbs off the open plains toward a hillside hamlet of round-roofed cottages.",
      "ambience": "Grass rustles behind you on the plains while hearth-smoke curls from the village ahead.",
      "keywords": [
        "entrance",
        "gnome",
        "village"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1502",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a dusty path."
        },
        {
          "to": "plains-cross",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The dusty lane drops back out to the crossroads on the plains."
        }
      ],
      "map": {
        "x": 52,
        "y": 10
      }
    },
    {
      "id": "gnome-village-1502",
      "name": "A Dusty Path",
      "description": "This is a path leading into the village. It continues east and west and there is a small house to the north.",
      "lookText": "This is a path leading into the village.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "dusty",
        "path"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1509",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a small house."
        },
        {
          "to": "gnome-village-1503",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1501",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 53,
        "y": 10
      }
    },
    {
      "id": "gnome-village-1509",
      "name": "A Small Gnome House",
      "description": "This is a small suburban house made from quality wood. You can see the expert workmanship that went into making it, but it lacks creativity. A narrow path leads south.",
      "lookText": "This is a small suburban house made from quality wood.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "small",
        "gnome",
        "house"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1500",
        "gnome-village-1501"
      ],
      "exits": [
        {
          "to": "gnome-village-1502",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 53,
        "y": 9
      }
    },
    {
      "id": "gnome-village-1503",
      "name": "A Road in the Village",
      "description": "This road runs north and south through the center of the village. There are a few people moving around, but not many. Village lanes continue east and west.",
      "lookText": "This road runs north and south through the center of the village.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "road",
        "the",
        "village"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1502"
      ],
      "exits": [
        {
          "to": "gnome-village-1505",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1504",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a path."
        },
        {
          "to": "gnome-village-1507",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1502",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a road."
        }
      ],
      "map": {
        "x": 54,
        "y": 10
      }
    },
    {
      "id": "gnome-village-1505",
      "name": "A Road in the Village",
      "description": "This road runs north and south through the center of the village. There are a few people moving around, but not many. Village lanes continue east and west.",
      "lookText": "This road runs north and south through the center of the village.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "road",
        "the",
        "village"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1502~2"
      ],
      "exits": [
        {
          "to": "gnome-village-1506",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1511",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a house."
        },
        {
          "to": "gnome-village-1503",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1510",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a house."
        }
      ],
      "map": {
        "x": 54,
        "y": 9
      }
    },
    {
      "id": "gnome-village-1504",
      "name": "A Dusty Path",
      "description": "You are on a dusty path on the far side of the village. Houses are to the north and south, while the path continues east. There is a sign here. A narrow path leads west.",
      "lookText": "You are on a dusty path on the far side of the village.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "dusty",
        "path"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1512",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a house."
        },
        {
          "to": "gnome-village-1559",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a path."
        },
        {
          "to": "gnome-village-1513",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a house."
        },
        {
          "to": "gnome-village-1503",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a road."
        }
      ],
      "map": {
        "x": 55,
        "y": 10
      }
    },
    {
      "id": "gnome-village-1507",
      "name": "A Road in the Village",
      "description": "This road runs north and south through the center of the village. There are a few people moving around, but not many. A narrow path leads west.",
      "lookText": "This road runs north and south through the center of the village.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "road",
        "the",
        "village"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1503",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1508",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1514",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a shop."
        }
      ],
      "map": {
        "x": 54,
        "y": 11
      }
    },
    {
      "id": "gnome-village-1506",
      "name": "A Road in the Village",
      "description": "This road runs north and south through the center of the village. There are a few people moving around, but not many.",
      "lookText": "This road runs north and south through the center of the village.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "road",
        "the",
        "village"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1502~3"
      ],
      "exits": [
        {
          "to": "gnome-village-1526",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1505",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a road."
        }
      ],
      "map": {
        "x": 54,
        "y": 8
      }
    },
    {
      "id": "gnome-village-1511",
      "name": "A Small Gnome House",
      "description": "This is a small suburban house made from quality wood. You can see the expert workmanship that went into making it, but it lacks creativity. A narrow path leads west.",
      "lookText": "This is a small suburban house made from quality wood.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "small",
        "gnome",
        "house"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1500~2",
        "gnome-village-1501~2"
      ],
      "exits": [
        {
          "to": "gnome-village-1505",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 55,
        "y": 9
      }
    },
    {
      "id": "gnome-village-1510",
      "name": "A Small Gnome House",
      "description": "This is a small suburban house made from quality wood. You can see the expert workmanship that went into making it, but it lacks creativity. A narrow path leads east.",
      "lookText": "This is a small suburban house made from quality wood.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "small",
        "gnome",
        "house"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1500~3",
        "gnome-village-1501~3"
      ],
      "exits": [
        {
          "to": "gnome-village-1505",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 56,
        "y": 9
      }
    },
    {
      "id": "gnome-village-1512",
      "name": "A Small Gnome House",
      "description": "This is a small suburban house made from quality wood. You can see the expert workmanship that went into making it, but it lacks creativity. A narrow path leads south.",
      "lookText": "This is a small suburban house made from quality wood.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "small",
        "gnome",
        "house"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1504",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 57,
        "y": 9
      }
    },
    {
      "id": "gnome-village-1559",
      "name": "The Unused Path",
      "description": "You are now on a fairly unused path that leads east out of the village. You wonder what could be out this way. A narrow path leads west.",
      "lookText": "You are now on a fairly unused path that leads east out of the village.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "the",
        "unused",
        "path"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1560",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a path."
        },
        {
          "to": "gnome-village-1504",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 56,
        "y": 10
      }
    },
    {
      "id": "gnome-village-1513",
      "name": "A Small Gnome House",
      "description": "This is a small suburban house made from quality wood. You can see the expert workmanship that went into making it, but it lacks creativity. A narrow path leads north.",
      "lookText": "This is a small suburban house made from quality wood.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "small",
        "gnome",
        "house"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1503"
      ],
      "exits": [
        {
          "to": "gnome-village-1504",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 55,
        "y": 11
      }
    },
    {
      "id": "gnome-village-1508",
      "name": "A Road in the Village",
      "description": "This road runs north and south through the center of the village. There are a few people moving around, but not many. Village lanes continue east and west.",
      "lookText": "This road runs north and south through the center of the village.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "road",
        "the",
        "village"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1507",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1516",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a shop."
        },
        {
          "to": "gnome-village-1517",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a small path."
        },
        {
          "to": "gnome-village-1515",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a shop."
        }
      ],
      "map": {
        "x": 54,
        "y": 12
      }
    },
    {
      "id": "gnome-village-1514",
      "name": "A Gnome Shop",
      "description": "You are in one of the several shops of this fine town. The wares look fine, but unfortunately the gnomes don't do business with outsiders. A narrow path leads east.",
      "lookText": "You are in one of the several shops of this fine town.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "gnome",
        "shop"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1503~2"
      ],
      "exits": [
        {
          "to": "gnome-village-1507",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a road."
        }
      ],
      "map": {
        "x": 53,
        "y": 11
      }
    },
    {
      "id": "gnome-village-1526",
      "name": "A Dusty Path",
      "description": "You are on a well traveled path that leads in many directions. To the north is a large house, and to the west is a fortress. A narrow path leads south.",
      "lookText": "You are on a well traveled path that leads in many directions.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "dusty",
        "path"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1558",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a large white house."
        },
        {
          "to": "gnome-village-1506",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1527",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see the gateway to a large fortress."
        }
      ],
      "map": {
        "x": 54,
        "y": 7
      }
    },
    {
      "id": "gnome-village-1560",
      "name": "The Overgrown Path",
      "description": "As the path continues on, the grass grows higher. You can't imagine what could possibly be out this way. Village lanes continue east and west.",
      "lookText": "As the path continues on, the grass grows higher.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "the",
        "overgrown",
        "path"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1561",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a clearing."
        },
        {
          "to": "gnome-village-1559",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 57,
        "y": 10
      }
    },
    {
      "id": "gnome-village-1516",
      "name": "A Gnome Shop",
      "description": "You are in one of the several shops of this fine town. The wares look fine, but unfortunately the gnomes don't do business with outsiders. A narrow path leads west.",
      "lookText": "You are in one of the several shops of this fine town.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "gnome",
        "shop"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1508",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a road."
        }
      ],
      "map": {
        "x": 55,
        "y": 12
      }
    },
    {
      "id": "gnome-village-1517",
      "name": "Path by a Stream",
      "description": "You are on a small path leading north and west, that is surrounded on the other two sides by a small stream. The water looks mighty cold. A narrow path leads south.",
      "lookText": "You are on a small path leading north and west, that is surrounded on the other two sides by a small stream.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "path",
        "stream"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1508",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a road."
        },
        {
          "to": "gnome-village-1520",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see the stream."
        },
        {
          "to": "gnome-village-1518",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a small path."
        }
      ],
      "map": {
        "x": 54,
        "y": 13
      }
    },
    {
      "id": "gnome-village-1515",
      "name": "A Gnome Shop",
      "description": "You are in one of the several shops of this fine town. The wares look fine, but unfortunately the gnomes don't do business with outsiders. A narrow path leads east.",
      "lookText": "You are in one of the several shops of this fine town.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "gnome",
        "shop"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1503~3"
      ],
      "exits": [
        {
          "to": "gnome-village-1508",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a road."
        }
      ],
      "map": {
        "x": 53,
        "y": 12
      }
    },
    {
      "id": "gnome-village-1558",
      "name": "The Chief's House",
      "description": "You enter into a large and luxurious house. The floor is coated with carpets and the walls are covered in paintings. You feel privileged just for stepping inside. A narrow path leads south.",
      "lookText": "You enter into a large and luxurious house.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "the",
        "chief",
        "house"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1505"
      ],
      "exits": [
        {
          "to": "gnome-village-1526",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 54,
        "y": 6
      }
    },
    {
      "id": "gnome-village-1527",
      "name": "The Iron Gateway",
      "description": "You stand at the entrance to the gnome fortress. The place seems to be well fortified. Village lanes continue east and west.",
      "lookText": "You stand at the entrance to the gnome fortress.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "the",
        "iron",
        "gateway"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1504"
      ],
      "exits": [
        {
          "to": "gnome-village-1526",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a small path."
        },
        {
          "to": "gnome-village-1528",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a long hallway."
        }
      ],
      "map": {
        "x": 53,
        "y": 7
      }
    },
    {
      "id": "gnome-village-1561",
      "name": "The Clearing",
      "description": "Your progress is suddenly stopped by mountains on all sides. The path leads back to the west, and there appears to be an old mine shaft to the north.",
      "lookText": "Your progress is suddenly stopped by mountains on all sides.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "the",
        "clearing"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1562",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a mine shaft."
        },
        {
          "to": "gnome-village-1560",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a path."
        }
      ],
      "map": {
        "x": 58,
        "y": 10
      }
    },
    {
      "id": "gnome-village-1520",
      "name": "On the Stream",
      "description": "The stream is cold and frigid, yet it supports plenty of life beneath its surface. The current trickles west and there is a field to the south. A narrow path leads north.",
      "lookText": "The stream is cold and frigid, yet it supports plenty of life beneath its surface.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "the",
        "stream"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1517",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a small path."
        },
        {
          "to": "gnome-village-1522",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see a grassy field."
        },
        {
          "to": "gnome-village-1521",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a small stream."
        }
      ],
      "map": {
        "x": 54,
        "y": 14
      }
    },
    {
      "id": "gnome-village-1518",
      "name": "Path by a Stream",
      "description": "You are on a small east-west path. The path shows new grass, as if it has stopped being used sometime in the recent past. A river is to the south, and a small hut is to the west.",
      "lookText": "You are on a small east-west path.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "path",
        "stream"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1517",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a small path."
        },
        {
          "to": "gnome-village-1521",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see the stream."
        },
        {
          "to": "gnome-village-1519",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a small hut that is starting to fall apart."
        }
      ],
      "map": {
        "x": 53,
        "y": 13
      }
    },
    {
      "id": "gnome-village-1528",
      "name": "A Long Hallway",
      "description": "You stand inside the fortress corridor, its stone walls and flagstones scrubbed clean. Heavy barred doors seal the side chambers, leaving only the passage back east.",
      "lookText": "You stand inside the fortress corridor, its stone walls and flagstones scrubbed clean.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "long",
        "hallway"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1527",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see the gateway."
        }
      ],
      "map": {
        "x": 52,
        "y": 7
      }
    },
    {
      "id": "gnome-village-1562",
      "name": "Entrance to the Mine Shaft",
      "description": "As you enter the mine shaft, you get a sudden fear of the walls closing in on you. You are surprised to notice that you don't need a light. A narrow path leads south.",
      "lookText": "As you enter the mine shaft, you get a sudden fear of the walls closing in on you.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "entrance",
        "the",
        "mine",
        "shaft"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1561",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You see the clearing."
        }
      ],
      "map": {
        "x": 58,
        "y": 9
      }
    },
    {
      "id": "gnome-village-1522",
      "name": "The Field of Mice's Dreams",
      "description": "This is a large green field of waist high grass. You feel something scurry over your feet. A collapsed burrow lies along the far edge, and the trail leads back north.",
      "lookText": "This is a large green field of waist high grass.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "the",
        "field",
        "mice",
        "dreams"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1508"
      ],
      "exits": [
        {
          "to": "gnome-village-1520",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a small stream."
        }
      ],
      "map": {
        "x": 54,
        "y": 15
      }
    },
    {
      "id": "gnome-village-1521",
      "name": "On the Stream",
      "description": "The current here flows from the east, but a logjam blocks you from continuing onward. A narrow path leads north.",
      "lookText": "The current here flows from the east, but a logjam blocks you from continuing onward.",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "the",
        "stream"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-village-1518",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a small path."
        },
        {
          "to": "gnome-village-1520",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a small stream."
        }
      ],
      "map": {
        "x": 53,
        "y": 14
      }
    },
    {
      "id": "gnome-village-1519",
      "name": "A Small Hut",
      "description": "The hut is a mess! Blood has stained the grass walls into a dark rich crimson color. Torn clothes and trash lie all around, and you think you see a skeleton in the corner. A narrow path leads east.",
      "lookText": "The hut is a mess!",
      "ambience": "Woodsmoke and the distant clink of small hammers drift across the hillside.",
      "keywords": [
        "small",
        "hut"
      ],
      "objects": [],
      "mobs": [
        "gnome-village-1504~2"
      ],
      "exits": [
        {
          "to": "gnome-village-1518",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a small path."
        }
      ],
      "map": {
        "x": 52,
        "y": 13
      }
    }
  ],
  "objects": []
};
