import type { GameLocation, GameObject } from '../../models/types';

/**
 * The rest of the Elemental Canyon, from the original Merc and ROM area by Raff: the deep caves, the bay, the burning
 * gardens, the electric playground and the sky, with a ruler at the end of each. The first import left them out.
 */
export const canyonChamberRooms: GameLocation[] = [
  {
    "id": "elemental-canyon-9224",
    "name": "The Root of the Mountain",
    "levels": [
      13,
      16
    ],
    "level": 13,
    "terrain": "cave",
    "description": "The cave floor drops here, a little at a time, until you notice that your ears have popped. The walls are packed with stones that look like sleeping faces. Ways lead north, west and south, and the one to the south is darker than it ought to be.",
    "lookText": "The cave floor drops here, a little at a time, until you notice that your ears have popped. The walls are packed with stones that look like sleeping faces.",
    "ambience": "Stone shifts somewhere in the wall, like somebody turning over in bed.",
    "keywords": [
      "root",
      "mountain"
    ],
    "objects": [
      "elemental-canyon-stone-faces"
    ],
    "mobs": [
      "elemental-canyon-9217~4"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9222",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "The way leads north to the Magneto's Vault."
      },
      {
        "to": "elemental-canyon-9223",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the Dust-Choked Cavern."
      },
      {
        "to": "elemental-canyon-9226",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "The way leads south to Before the Earth Chamber."
      }
    ],
    "map": {
      "x": 84,
      "y": 9
    }
  },
  {
    "id": "elemental-canyon-9225",
    "name": "The Darkest Caves",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "cave",
    "description": "Your light does not seem to work properly here. It reaches about a foot in front of you and then gives up. You can feel something very large and very patient, a little way off to the east.",
    "lookText": "Your light does not seem to work properly here. It reaches about a foot in front of you and then gives up.",
    "ambience": "The dark is so thick that it seems to have a sound.",
    "keywords": [
      "darkest",
      "caves"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9221~2"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9223",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "The way leads north to the Dust-Choked Cavern."
      },
      {
        "to": "elemental-canyon-9226",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to Before the Earth Chamber."
      }
    ],
    "map": {
      "x": 83,
      "y": 10
    }
  },
  {
    "id": "elemental-canyon-9226",
    "name": "Before the Earth Chamber",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "cave",
    "description": "The dark thins out enough to show a tall opening to the east, with no door in it. Nothing has ever been carried in or out of there, to judge by the dust. Caves lead north and west.",
    "lookText": "The dark thins out enough to show a tall opening to the east, with no door in it. Nothing has ever been carried in or out of there, to judge by the dust.",
    "ambience": "A slow beat comes up through your boots, perhaps once a minute.",
    "keywords": [
      "earth",
      "chamber"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9217~5",
      "elemental-canyon-9229"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9224",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "The way leads north to the Root of the Mountain."
      },
      {
        "to": "elemental-canyon-9225",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the Darkest Caves."
      },
      {
        "to": "elemental-canyon-9227",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the Earth Chamber."
      }
    ],
    "map": {
      "x": 84,
      "y": 10
    }
  },
  {
    "id": "elemental-canyon-9227",
    "name": "The Earth Chamber",
    "levels": [
      13,
      16
    ],
    "level": 15,
    "terrain": "cave",
    "description": "The chamber is as round as the inside of an egg, and no tool ever touched it. Roots of crystal run down every wall and meet in a heap of boulders at the back. After a moment you see that the heap is sitting on a throne, and that the throne is also the heap.",
    "lookText": "The chamber is as round as the inside of an egg, and no tool ever touched it. Roots of crystal run down every wall and meet in a heap of boulders at the back.",
    "ambience": "The mountain breathes in, very slowly, and does not breathe out.",
    "keywords": [
      "earth",
      "chamber"
    ],
    "objects": [
      "elemental-canyon-earth-seat"
    ],
    "mobs": [
      "elemental-canyon-9208"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9226",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to Before the Earth Chamber."
      }
    ],
    "map": {
      "x": 85,
      "y": 10
    }
  },
  {
    "id": "elemental-canyon-9231",
    "name": "Walking on the Bay",
    "levels": [
      13,
      16
    ],
    "level": 13,
    "terrain": "canyon",
    "description": "You can see the bottom of the bay, thirty feet down, as clearly as the floor of a room. Then it comes to you that you are standing on the water. It holds you up, it ripples at each step, and it does not so much as wet your boots.",
    "lookText": "You can see the bottom of the bay, thirty feet down, as clearly as the floor of a room. Then it comes to you that you are standing on the water.",
    "ambience": "Small waves go out from your feet and come back again.",
    "keywords": [
      "walking",
      "bay"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9214~2"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9230",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the Elemental Bay."
      },
      {
        "to": "elemental-canyon-9232",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the Cold Corner of the Bay."
      },
      {
        "to": "elemental-canyon-9234",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "The way leads north to the Middle of the Bay."
      }
    ],
    "map": {
      "x": 83,
      "y": 5
    }
  },
  {
    "id": "elemental-canyon-9232",
    "name": "The Cold Corner of the Bay",
    "levels": [
      13,
      16
    ],
    "level": 13,
    "terrain": "canyon",
    "description": "Plates of ice float on the water here, and creak as they rub together. The bay ends in a wall of frost to the south and east. The walking is no harder than it was, only colder, and your reflection is a step behind you.",
    "lookText": "Plates of ice float on the water here, and creak as they rub together. The bay ends in a wall of frost to the south and east.",
    "ambience": "Ice creaks, and something below it knocks twice.",
    "keywords": [
      "cold",
      "corner",
      "bay"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9228"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9231",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to Walking on the Bay."
      },
      {
        "to": "elemental-canyon-9235",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "The way leads north to Above the White Stones."
      }
    ],
    "map": {
      "x": 84,
      "y": 5
    }
  },
  {
    "id": "elemental-canyon-9233",
    "name": "The Green Shallows",
    "levels": [
      13,
      16
    ],
    "level": 13,
    "terrain": "canyon",
    "description": "The water is green here, and so clear that you flinch from the rocks under it. Fish hang in the air below your feet and take no interest in you. You can walk east and south across the surface.",
    "lookText": "The water is green here, and so clear that you flinch from the rocks under it. Fish hang in the air below your feet and take no interest in you.",
    "ambience": "A fish rises, bumps its nose on the sole of your boot, and goes down again.",
    "keywords": [
      "green",
      "shallows"
    ],
    "objects": [],
    "mobs": [],
    "exits": [
      {
        "to": "elemental-canyon-9230",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "The way leads south to the Elemental Bay."
      },
      {
        "to": "elemental-canyon-9234",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the Middle of the Bay."
      }
    ],
    "map": {
      "x": 82,
      "y": 4
    }
  },
  {
    "id": "elemental-canyon-9234",
    "name": "The Middle of the Bay",
    "levels": [
      13,
      16
    ],
    "level": 13,
    "terrain": "canyon",
    "description": "You stand in the middle of the bay, with nothing under you but light. Far below, a ring of white stones has been laid out on the sand. It looks like a landing place, and it is a long way down for one.",
    "lookText": "You stand in the middle of the bay, with nothing under you but light. Far below, a ring of white stones has been laid out on the sand.",
    "ambience": "The whole bay rises an inch, and sinks an inch, like a chest.",
    "keywords": [
      "middle",
      "bay"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9214~3"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9231",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "The way leads south to Walking on the Bay."
      },
      {
        "to": "elemental-canyon-9233",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the Green Shallows."
      },
      {
        "to": "elemental-canyon-9235",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to Above the White Stones."
      }
    ],
    "map": {
      "x": 83,
      "y": 4
    }
  },
  {
    "id": "elemental-canyon-9235",
    "name": "Above the White Stones",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "canyon",
    "description": "The ring of white stones lies straight below you, and the water over it turns slowly. If you stepped into the middle you would go down, and you have the feeling that you would go down gently. The open bay lies west and south.",
    "lookText": "The ring of white stones lies straight below you, and the water over it turns slowly. If you stepped into the middle you would go down, and you have the feeling that you would go down gently.",
    "ambience": "The water turns, and hums a note as it goes round.",
    "keywords": [
      "above",
      "white",
      "stones"
    ],
    "objects": [
      "elemental-canyon-white-stones"
    ],
    "mobs": [
      "elemental-canyon-9222~3"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9232",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "The way leads south to the Cold Corner of the Bay."
      },
      {
        "to": "elemental-canyon-9234",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the Middle of the Bay."
      },
      {
        "to": "elemental-canyon-9236",
        "label": "down",
        "keywords": [
          "down"
        ],
        "description": "The way leads down to the Water Chamber.",
        "easy": true
      }
    ],
    "map": {
      "x": 84,
      "y": 4
    }
  },
  {
    "id": "elemental-canyon-9236",
    "name": "The Water Chamber",
    "levels": [
      13,
      16
    ],
    "level": 15,
    "terrain": "cave",
    "description": "This hall stands on the floor of the bay, with walls of clear water that nothing holds up. You can breathe, which is a relief, and you are quite dry, which is a surprise. Fish look in at you through the walls, as people do at a window.",
    "lookText": "This hall stands on the floor of the bay, with walls of clear water that nothing holds up. You can breathe, which is a relief, and you are quite dry, which is a surprise.",
    "ambience": "The walls ripple, and the light goes over the floor in nets.",
    "keywords": [
      "water",
      "chamber"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9212"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9235",
        "label": "up",
        "keywords": [
          "up"
        ],
        "description": "The way leads up to Above the White Stones.",
        "easy": true
      }
    ],
    "map": {
      "x": 85,
      "y": 4
    }
  },
  {
    "id": "elemental-canyon-9242",
    "name": "The Burning Gardens",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "canyon",
    "description": "Everything in this garden is on fire, and nothing in it is burning down. The hedges burn, the roses burn, and the air burns a little at the edges. A path leads east between the fire pits, and west to a tall red arch.",
    "lookText": "Everything in this garden is on fire, and nothing in it is burning down. The hedges burn, the roses burn, and the air burns a little at the edges.",
    "ambience": "A burning bird sings two notes from a burning tree.",
    "keywords": [
      "burning",
      "gardens"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9215",
      "elemental-canyon-9215~2"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9238",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the Blue Flame's Crucible."
      },
      {
        "to": "elemental-canyon-9245",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the Fire Chamber."
      }
    ],
    "map": {
      "x": 77,
      "y": 7
    }
  },
  {
    "id": "elemental-canyon-9245",
    "name": "The Fire Chamber",
    "levels": [
      13,
      16
    ],
    "level": 15,
    "terrain": "canyon",
    "description": "A throne of blue flame stands at the end of this chamber, as high as a house. Little flames dance up and down the floor in time, for the entertainment of whoever is sitting there. They all stop when you come in.",
    "lookText": "A throne of blue flame stands at the end of this chamber, as high as a house. Little flames dance up and down the floor in time, for the entertainment of whoever is sitting there.",
    "ambience": "The little flames whisper together, and one of them giggles.",
    "keywords": [
      "fire",
      "chamber"
    ],
    "objects": [
      "elemental-canyon-fire-throne"
    ],
    "mobs": [
      "elemental-canyon-9209",
      "elemental-canyon-9215~3"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9242",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the Burning Gardens."
      }
    ],
    "map": {
      "x": 76,
      "y": 7
    }
  },
  {
    "id": "elemental-canyon-9246",
    "name": "The Electric Path",
    "levels": [
      13,
      16
    ],
    "level": 13,
    "terrain": "canyon",
    "description": "The path glows and hums underfoot, and it is surprisingly kind to tired feet. Your hair stands up to see where you are going. The mesa lies east, and a wide hollow opens to the north.",
    "lookText": "The path glows and hums underfoot, and it is surprisingly kind to tired feet. Your hair stands up to see where you are going.",
    "ambience": "The hum goes up a little when you walk faster.",
    "keywords": [
      "electric",
      "path"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9218"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9253",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to Mesa West."
      },
      {
        "to": "elemental-canyon-9248",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "The way leads north to the South Playground."
      }
    ],
    "map": {
      "x": 78,
      "y": 4
    }
  },
  {
    "id": "elemental-canyon-9247",
    "name": "The West Playground",
    "levels": [
      13,
      16
    ],
    "level": 13,
    "terrain": "canyon",
    "description": "Sparks chase each other round this hollow, and it takes you a moment to see that there are rules. One of them is always it. The playground runs on to the north and the east.",
    "lookText": "Sparks chase each other round this hollow, and it takes you a moment to see that there are rules. One of them is always it.",
    "ambience": "Something very small says \"got you\", and there is a snap.",
    "keywords": [
      "west",
      "playground"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9218~2"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9248",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the South Playground."
      },
      {
        "to": "elemental-canyon-9249",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "The way leads north to the North Playground."
      }
    ],
    "map": {
      "x": 77,
      "y": 3
    }
  },
  {
    "id": "elemental-canyon-9248",
    "name": "The South Playground",
    "levels": [
      13,
      16
    ],
    "level": 13,
    "terrain": "canyon",
    "description": "A low bowl of blue glass has been worn smooth here by things that slide. It all seems carefree enough, and yet you keep looking over your shoulder. The playground runs north and west, and the humming path goes south.",
    "lookText": "A low bowl of blue glass has been worn smooth here by things that slide. It all seems carefree enough, and yet you keep looking over your shoulder.",
    "ambience": "A hundred tiny feet patter past, and you see nobody.",
    "keywords": [
      "south",
      "playground"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9218~3"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9246",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "The way leads south to the Electric Path."
      },
      {
        "to": "elemental-canyon-9247",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the West Playground."
      },
      {
        "to": "elemental-canyon-9250",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "The way leads north to the East Playground."
      }
    ],
    "map": {
      "x": 78,
      "y": 3
    }
  },
  {
    "id": "elemental-canyon-9249",
    "name": "The North Playground",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "canyon",
    "description": "Somebody has piled up glass balls here, and knocked them down, and piled them up again. The tooth marks on them are the size of your hand. The playground goes on to the south and the east.",
    "lookText": "Somebody has piled up glass balls here, and knocked them down, and piled them up again. The tooth marks on them are the size of your hand.",
    "ambience": "A glass ball rolls up to your foot, and something waits to see what you will do.",
    "keywords": [
      "north",
      "playground"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9235"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9247",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "The way leads south to the West Playground."
      },
      {
        "to": "elemental-canyon-9250",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the East Playground."
      }
    ],
    "map": {
      "x": 77,
      "y": 2
    }
  },
  {
    "id": "elemental-canyon-9250",
    "name": "The East Playground",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "canyon",
    "description": "The sparks keep away from this corner, and the glass underfoot is cracked in long forks. The game does not come here. A causeway leads east toward something that flashes, and the playground is south and west.",
    "lookText": "The sparks keep away from this corner, and the glass underfoot is cracked in long forks. The game does not come here.",
    "ambience": "A flash, and you count: one, two, and then the thunder.",
    "keywords": [
      "east",
      "playground"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9218~4"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9248",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "The way leads south to the South Playground."
      },
      {
        "to": "elemental-canyon-9249",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the North Playground."
      },
      {
        "to": "elemental-canyon-9251",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the Lightning Causeway."
      }
    ],
    "map": {
      "x": 78,
      "y": 2
    }
  },
  {
    "id": "elemental-canyon-9251",
    "name": "The Lightning Causeway",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "canyon",
    "description": "Steps have been cut up the side of a hill here, and the hill is flashing. Each flash shows you the steps a little nearer than you thought they were. A steady hum comes down from the top, and the playground is back to the west.",
    "lookText": "Steps have been cut up the side of a hill here, and the hill is flashing. Each flash shows you the steps a little nearer than you thought they were.",
    "ambience": "The thunder comes at the same moment as the flash now.",
    "keywords": [
      "lightning",
      "causeway"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9223~4"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9250",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the East Playground."
      },
      {
        "to": "elemental-canyon-9252",
        "label": "up",
        "keywords": [
          "up"
        ],
        "description": "The way leads up to the Lightning Chamber.",
        "easy": true
      }
    ],
    "map": {
      "x": 79,
      "y": 2
    }
  },
  {
    "id": "elemental-canyon-9252",
    "name": "The Lightning Chamber",
    "levels": [
      13,
      16
    ],
    "level": 15,
    "terrain": "canyon",
    "description": "A board of copper levers covers one wall, and a wide window looks out over the whole canyon. Somebody sits here and decides where it is going to strike. One of the levers is worn much more than the others, and the label on it says JUST FOR FUN.",
    "lookText": "A board of copper levers covers one wall, and a wide window looks out over the whole canyon. Somebody sits here and decides where it is going to strike.",
    "ambience": "Every lever on the board ticks over by one.",
    "keywords": [
      "lightning",
      "chamber"
    ],
    "objects": [
      "elemental-canyon-control-panel"
    ],
    "mobs": [
      "elemental-canyon-9211"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9251",
        "label": "down",
        "keywords": [
          "down"
        ],
        "description": "The way leads down to the Lightning Causeway.",
        "easy": true
      }
    ],
    "map": {
      "x": 79,
      "y": 1
    }
  },
  {
    "id": "elemental-canyon-9256",
    "name": "Floating over the Mesa",
    "levels": [
      13,
      16
    ],
    "level": 13,
    "terrain": "canyon",
    "description": "The ground is a hundred feet below you, and you are not standing on anything. The wind says in your ear that this is perfectly all right. It has a pleasant voice, and you decide not to think about it. A doorway of some sort hangs in the sky to the north.",
    "lookText": "The ground is a hundred feet below you, and you are not standing on anything. The wind says in your ear that this is perfectly all right.",
    "ambience": "The wind says something kind that you do not quite catch.",
    "keywords": [
      "floating",
      "mesa"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9225"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9255",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the Dragon's Caldera."
      },
      {
        "to": "elemental-canyon-9258",
        "label": "north",
        "keywords": [
          "north"
        ],
        "description": "The way leads north to the Door in the Sky."
      }
    ],
    "map": {
      "x": 81,
      "y": 3
    }
  },
  {
    "id": "elemental-canyon-9257",
    "name": "Floating over the Caldera",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "canyon",
    "description": "Straight down below your boots is the dragon's crater, small and round and glowing like the end of a pipe. It is best seen from here. The wind holds you up by the collar, like a kitten, and a doorway hangs in the air to the east.",
    "lookText": "Straight down below your boots is the dragon's crater, small and round and glowing like the end of a pipe. It is best seen from here.",
    "ambience": "Warm air comes up from the crater and lifts you a foot or so.",
    "keywords": [
      "floating",
      "caldera"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9225~2",
      "elemental-canyon-9235~2"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9255",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "The way leads south to the Dragon's Caldera."
      },
      {
        "to": "elemental-canyon-9258",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the Door in the Sky."
      }
    ],
    "map": {
      "x": 80,
      "y": 2
    }
  },
  {
    "id": "elemental-canyon-9258",
    "name": "The Door in the Sky",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "canyon",
    "description": "A tall stone doorway hangs here in the empty air, with the sky on both sides of it. It casts a shadow on a cloud. Through it, to the east, you can see the inside of a tunnel, which is not there if you look round the edge.",
    "lookText": "A tall stone doorway hangs here in the empty air, with the sky on both sides of it. It casts a shadow on a cloud.",
    "ambience": "Air pours steadily out of the doorway, as out of a mouth.",
    "keywords": [
      "door",
      "sky"
    ],
    "objects": [
      "elemental-canyon-sky-door"
    ],
    "mobs": [
      "elemental-canyon-9225~3"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9256",
        "label": "south",
        "keywords": [
          "south"
        ],
        "description": "The way leads south to Floating over the Mesa."
      },
      {
        "to": "elemental-canyon-9257",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to Floating over the Caldera."
      },
      {
        "to": "elemental-canyon-9259",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the Windy Tunnel."
      }
    ],
    "map": {
      "x": 81,
      "y": 2
    }
  },
  {
    "id": "elemental-canyon-9259",
    "name": "The Windy Tunnel",
    "levels": [
      13,
      16
    ],
    "level": 14,
    "terrain": "cave",
    "description": "The wind in this tunnel comes at you as if somebody were pushing it. You have to lean on it to get along. Everything loose was blown out of here long ago, and you are the next loosest thing. The tunnel leads east, and the door to the sky is west.",
    "lookText": "The wind in this tunnel comes at you as if somebody were pushing it. You have to lean on it to get along.",
    "ambience": "The wind drops for a moment, and you nearly fall on your face.",
    "keywords": [
      "windy",
      "tunnel"
    ],
    "objects": [],
    "mobs": [
      "elemental-canyon-9225~4",
      "elemental-canyon-9230"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9258",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the Door in the Sky."
      },
      {
        "to": "elemental-canyon-9260",
        "label": "east",
        "keywords": [
          "east"
        ],
        "description": "The way leads east to the Air Chamber."
      }
    ],
    "map": {
      "x": 82,
      "y": 2
    }
  },
  {
    "id": "elemental-canyon-9260",
    "name": "The Air Chamber",
    "levels": [
      13,
      16
    ],
    "level": 15,
    "terrain": "cave",
    "description": "Little whirlwinds dance across the floor of this high white room, and bow to each other, and part. At the back stands a huge throne made of turning cloud. You can see weather going on inside it.",
    "lookText": "Little whirlwinds dance across the floor of this high white room, and bow to each other, and part. At the back stands a huge throne made of turning cloud.",
    "ambience": "A whirlwind the size of a cat winds round your ankles.",
    "keywords": [
      "air",
      "chamber"
    ],
    "objects": [
      "elemental-canyon-cloud-throne"
    ],
    "mobs": [
      "elemental-canyon-9210"
    ],
    "exits": [
      {
        "to": "elemental-canyon-9259",
        "label": "west",
        "keywords": [
          "west"
        ],
        "description": "The way leads west to the Windy Tunnel."
      }
    ],
    "map": {
      "x": 83,
      "y": 2
    }
  },
];

export const canyonChamberObjects: GameObject[] = [
  {
    "id": "elemental-canyon-stone-faces",
    "name": "Stone Faces",
    "shortName": "faces",
    "description": "They are only stones. You look at one until you are sure of it, and when you look back at the first, its mouth is open.",
    "keywords": [
      "faces",
      "stones",
      "stone"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "elemental-canyon-earth-seat",
    "name": "The Heap of Boulders",
    "shortName": "boulders",
    "description": "You cannot find the place where the rock stops and the Earth Ruler begins. It may not matter to him either.",
    "keywords": [
      "boulders",
      "heap",
      "throne",
      "seat"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "elemental-canyon-white-stones",
    "name": "The Ring of White Stones",
    "shortName": "white stones",
    "description": "Thirty feet down, laid out in a perfect ring. There is one gap in it, and the water turns in through the gap.",
    "keywords": [
      "white stones",
      "stones",
      "ring"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "elemental-canyon-fire-throne",
    "name": "The Throne of Blue Flame",
    "shortName": "throne",
    "description": "It is the sort of chair that nobody else would ask to try. The seat is white, the arms are blue, and there is a cushion, also on fire.",
    "keywords": [
      "throne",
      "flame",
      "blue flame"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "elemental-canyon-control-panel",
    "name": "The Lightning Board",
    "shortName": "board",
    "description": "Copper levers in rows, each with a neat label: MESA. TREES. TALL PEOPLE. Something has been pushed behind the board to stop it rattling.",
    "keywords": [
      "board",
      "panel",
      "levers",
      "lever",
      "control panel"
    ],
    "actions": [
      "examine",
      "search",
      "pull"
    ],
    "fixed": true,
    "responses": {
      "pull": "You pull the one marked TREES. Outside, a long way off, there is a flash and a small cloud of surprised birds."
    },
    "find": {
      "verbs": [
        "search"
      ],
      "text": "You work the thing out from behind the board. It is a purse, slightly melted.",
      "again": "The board rattles now.",
      "itemId": "fat-purse"
    }
  },
  {
    "id": "elemental-canyon-sky-door",
    "name": "The Stone Doorway",
    "shortName": "doorway",
    "description": "A plain stone doorway, with a worn step, hanging a hundred feet up with nothing to hold it. Somebody has put down a doormat.",
    "keywords": [
      "doorway",
      "door",
      "portal"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
  {
    "id": "elemental-canyon-cloud-throne",
    "name": "The Throne of Cloud",
    "shortName": "throne",
    "description": "A throne of slow grey cloud. It is raining on the left arm, and there is a very small rainbow over the right.",
    "keywords": [
      "throne",
      "cloud",
      "clouds"
    ],
    "actions": [
      "examine"
    ],
    "fixed": true
  },
];
