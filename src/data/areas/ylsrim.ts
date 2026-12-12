import type { Area } from '../../models/types';

/** Ylsrim. */
export const ylsrim: Area = {
  "title": "Ylsrim",
  "terrain": "desert",
  "way": "from the crossroads on the plains",
  "levels": [
    7,
    10
  ],
  "level": 7,
  "rooms": [
    {
      "id": "ylsrim-bazaar",
      "name": "The central bazaar of Ylsrim",
      "description": "Stalls and shaded awnings crowd the central bazaar of Ylsrim, where desert traders haggle over woven cloth and spiced goods. Behind you, the caravan track leads out toward the pale green edge of the Midgaard plains. Kaliid Road crosses just north of you, the armory and weaponry open on either side, and the bazaar continues south.",
      "lookText": "Stalls and shaded awnings crowd the central bazaar of Ylsrim, where desert traders haggle over woven cloth and spiced goods.",
      "ambience": "Voices, clinking brass, and warm wind off the dunes fill the square.",
      "keywords": [
        "the",
        "central",
        "bazaar",
        "ylsrim"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-kaliid4",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "ylsrim-s-bazaar",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "ylsrim-armory",
          "label": "armory",
          "keywords": [
            "armory"
          ],
          "description": "Enter the armory."
        },
        {
          "to": "ylsrim-weaponry",
          "label": "weaponry",
          "keywords": [
            "weaponry"
          ],
          "description": "Enter the weaponry."
        },
        {
          "to": "plains-cross",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The sun-baked caravan track runs back out to the crossroads on the plains."
        }
      ],
      "map": {
        "x": 64,
        "y": 10
      }
    },
    {
      "id": "ylsrim-kaliid4",
      "name": "Kaliid Road north of the bazaar",
      "description": "Kaliid Road stretches as far as you can see east and west across Ylsrim. South, Kaliid opens up into the central bazaar where vendors sell goods day and night. on the opposite side of the road is the entrance to the local adventurers' hall. A dusty doorway leads north.",
      "lookText": "Kaliid Road stretches as far as you can see east and west across Ylsrim.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "kaliid",
        "road",
        "north",
        "the",
        "bazaar"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-kaliid3",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "ylsrim-bazaar",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "ylsrim-kaliid5",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "ylsrim-adv-hall",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 64,
        "y": 9
      }
    },
    {
      "id": "ylsrim-s-bazaar",
      "name": "The south end of the Ylsrim Bazaar",
      "description": "Along this end of the Ylsrim Bazaar stands a restaurant and a pub. The central area of the Bazaar is just north of here.",
      "lookText": "Along this end of the Ylsrim Bazaar stands a restaurant and a pub.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "the",
        "south",
        "end",
        "ylsrim",
        "bazaar"
      ],
      "objects": [],
      "mobs": [
        "ylsrim-traveler"
      ],
      "exits": [
        {
          "to": "ylsrim-bazaar",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 64,
        "y": 11
      }
    },
    {
      "id": "ylsrim-armory",
      "name": "The Ylsrim armory",
      "description": "the Ylsrim armory. The air is quiet here, carrying the faint chill of the surrounding passage. A dusty doorway leads west.",
      "lookText": "the Ylsrim armory.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "the",
        "ylsrim",
        "armory"
      ],
      "objects": [],
      "mobs": [
        "ylsrim-max"
      ],
      "exits": [
        {
          "to": "ylsrim-bazaar",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 65,
        "y": 10
      }
    },
    {
      "id": "ylsrim-weaponry",
      "name": "The Ylsrim weaponry",
      "description": "the Ylsrim weaponry. The air is quiet here, carrying the faint chill of the surrounding passage. A dusty doorway leads east.",
      "lookText": "the Ylsrim weaponry.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "the",
        "ylsrim",
        "weaponry"
      ],
      "objects": [],
      "mobs": [
        "ylsrim-shiela"
      ],
      "exits": [
        {
          "to": "ylsrim-bazaar",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 66,
        "y": 10
      }
    },
    {
      "id": "ylsrim-kaliid3",
      "name": "Kaliid Road by the Church",
      "description": "Kaliid Road runs through the desert town of Ylsrim, growing sandier where the dunes swallow its far end. On the northern side of the road stands a door belonging to the local church, and the road continues west. Next to the door sits a huge button.",
      "lookText": "Kaliid Road runs through the desert town of Ylsrim, growing sandier where the dunes swallow its far end.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "kaliid",
        "road",
        "the",
        "church"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-church",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "ylsrim-kaliid4",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 65,
        "y": 9
      }
    },
    {
      "id": "ylsrim-kaliid5",
      "name": "Kaliid Road near the Fighters' Hall",
      "description": "Kaliid Road stretches as far as you can see east and west across Ylsrim. Along the north side of this stretch of road sits the local Fighters' Hall. Immediately inside the entrance you notice a recruitment area where novice seekers of fortune decide to make their ways as fighters.",
      "lookText": "Kaliid Road stretches as far as you can see east and west across Ylsrim.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "kaliid",
        "road",
        "near",
        "the",
        "fighters",
        "hall"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-kaliid4",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "ylsrim-kaliid6",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "ylsrim-fighter-hall",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 63,
        "y": 9
      }
    },
    {
      "id": "ylsrim-adv-hall",
      "name": "The adventurer's hall",
      "description": "A bulletin board sits in the middle of this circular room where adventurers from all over gather to meet one another. Kaliid Road lies to the south. Stairs lead up to the tower.",
      "lookText": "A bulletin board sits in the middle of this circular room where adventurers from all over gather to meet one another.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "the",
        "adventurer",
        "hall"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-tower",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        },
        {
          "to": "ylsrim-kaliid4",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 64,
        "y": 8
      }
    },
    {
      "id": "ylsrim-church",
      "name": "Ylsrim Church",
      "description": "Dim candles create more than enough light to fill this very humble church of the Dalin religion. Dalites come here to pray, and others come to convert to Dalin. A dusty doorway leads south.",
      "lookText": "Dim candles create more than enough light to fill this very humble church of the Dalin religion.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "ylsrim",
        "church"
      ],
      "objects": [],
      "mobs": [
        "ylsrim-priest"
      ],
      "exits": [
        {
          "to": "ylsrim-kaliid3",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 65,
        "y": 8
      }
    },
    {
      "id": "ylsrim-kaliid6",
      "name": "Kaliid Road south of the bank",
      "description": "Kaliid Road stretches east and west across Ylsrim. Across the street rises the distinctive adobe wall of the Bank of Ylsrim, and the road continues in both directions.",
      "lookText": "Kaliid Road stretches east and west across Ylsrim.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "kaliid",
        "road",
        "south",
        "the",
        "bank"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-kaliid5",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "ylsrim-kaliid7",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 62,
        "y": 9
      }
    },
    {
      "id": "ylsrim-fighter-hall",
      "name": "The Hall of Fighters",
      "description": "The Great Hall of Fighters was constructed many ages ago to act as a meeting place for all the fighters who come through Ylsrim. In addition, it serves as a place to recruit new fighters into the fold. A magnificent oak door stands north. A dusty doorway leads south.",
      "lookText": "The Great Hall of Fighters was constructed many ages ago to act as a meeting place for all the fighters who come through Ylsrim.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "the",
        "hall",
        "fighters"
      ],
      "objects": [],
      "mobs": [
        "ylsrim-roshd"
      ],
      "exits": [
        {
          "to": "ylsrim-fighter",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "ylsrim-kaliid5",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 63,
        "y": 8
      }
    },
    {
      "id": "ylsrim-tower",
      "name": "Ylsrim Tower",
      "description": "From the high adobe tower you can look out over Kaliid Road, the bustling bazaar, and the pale plains far beyond the town. A tight spiral staircase winds down into the adventurer’s hall.",
      "lookText": "From the high adobe tower you can look out over Kaliid Road, the bustling bazaar, and the pale plains far beyond the town.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "ylsrim",
        "tower"
      ],
      "objects": [
        "ylsrim-tower-stargate"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-adv-hall",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 66,
        "y": 8
      }
    },
    {
      "id": "ylsrim-kaliid7",
      "name": "The western edge of Ylsrim",
      "description": "Kaliid Road comes to its western end here as Ylsrim disappears into the desert. Not too far east of here you see where the local bank rests.",
      "lookText": "Kaliid Road comes to its western end here as Ylsrim disappears into the desert.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "the",
        "western",
        "edge",
        "ylsrim"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-kaliid6",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "ylsrim-sand-room",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 61,
        "y": 9
      }
    },
    {
      "id": "ylsrim-fighter",
      "name": "The interior chamber of the Hall of Fighters",
      "description": "Fighters gather here to drink, boast, and train. They also leave helpful weapons and items here for each other, because they know this is a sanctuary from the loss of objects when the world renews itself. A dusty doorway leads south.",
      "lookText": "Fighters gather here to drink, boast, and train.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "the",
        "interior",
        "chamber",
        "hall",
        "fighters"
      ],
      "objects": [
        "ylsrim-fighter-cask"
      ],
      "mobs": [
        "ylsrim-segata"
      ],
      "exits": [
        {
          "to": "ylsrim-fighter-hall",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 63,
        "y": 7
      }
    },
    {
      "id": "ylsrim-sand-room",
      "name": "A sandy desert outside of Ylsrim",
      "description": "a sandy desert outside of Ylsrim. The air is quiet here, carrying the faint chill of the surrounding passage. Sun-baked passages open east and down.",
      "lookText": "a sandy desert outside of Ylsrim.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "sandy",
        "desert",
        "outside",
        "ylsrim"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-kaliid7",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "ylsrim-sand-hole",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 60,
        "y": 9
      }
    },
    {
      "id": "ylsrim-sand-hole",
      "name": "A dark hole in the sand",
      "description": "You are in a very dark, sandy hole in the desert. A dusty doorway leads up.",
      "lookText": "You are in a very dark, sandy hole in the desert.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "dark",
        "hole",
        "the",
        "sand"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "ylsrim-sand-room",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        }
      ],
      "map": {
        "x": 66,
        "y": 9
      }
    }
  ],
  "objects": [
    {
      "id": "ylsrim-tower-stargate",
      "name": "Stargate",
      "shortName": "stargate",
      "description": "Stargate, worn from long use in these parts.",
      "keywords": [
        "stargate"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "ylsrim-stargate"
    },
    {
      "id": "ylsrim-fighter-cask",
      "name": "A wooden cask",
      "shortName": "a wooden cask",
      "description": "A large wooden cask for containing fluids.",
      "keywords": [
        "cask",
        "wooden"
      ],
      "actions": [
        "examine",
        "take",
        "open"
      ],
      "state": {
        "open": false
      },
      "itemId": "ylsrim-cask"
    }
  ]
};
