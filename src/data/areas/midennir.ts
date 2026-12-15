import type { Area } from '../../models/types';

/** The crossroads and the goblin warfront of Miden'Nir, as the Area 07 design document lays them out. */
export const midennir: Area = {
  "title": "The Plains and Miden'Nir",
  "terrain": "forest",
  "levels": [
    5,
    8
  ],
  "way": "out of the east gate",
  "level": 6,
  "rooms": [
    {
      "id": "plains-cross",
      "name": "The Grand Crossroads",
      "description": "Two old imperial roads meet here, and nobody has mended either since the empire. A tall signpost stands at the centre, grey with weather, its arms pointing to more places than you knew there were. The wind comes across the plains with nothing to stop it.",
      "lookText": "Two old imperial roads meet here, and nobody has mended either since the empire. A tall signpost stands at the centre, grey with weather, its arms pointing to more places than you knew there were.",
      "ambience": "The wind comes from all roads at once, carrying woodsmoke, cold snow-air, and warm desert dust.",
      "keywords": [
        "crossroads",
        "plains"
      ],
      "objects": [
        "plains-sign"
      ],
      "exits": [
        {
          "to": "mine-path",
          "label": "north",
          "keywords": [
            "north",
            "hills",
            "end of the path"
          ],
          "description": "The road climbs into the hills, toward a cave."
        },
        {
          "to": "desert-road",
          "label": "east",
          "keywords": [
            "east",
            "desert"
          ],
          "description": "The grass turns yellow, and then to sand."
        },
        {
          "to": "miden-trail",
          "label": "south",
          "keywords": [
            "south",
            "trail"
          ],
          "description": "A path goes down into the green."
        },
        {
          "to": "east-gate",
          "label": "west",
          "keywords": [
            "west",
            "east gate",
            "gate"
          ],
          "description": "The road runs west to the gates of Midgaard."
        },
        {
          "to": "gnome-entrance",
          "label": "gnome_village",
          "keywords": [
            "gnome_village"
          ]
        },
        {
          "to": "ylsrim-bazaar",
          "label": "ylsrim",
          "keywords": [
            "ylsrim"
          ],
          "description": "A sun-baked caravan track leads toward palm fronds and pale adobe walls."
        },
        {
          "to": "blizzard-pass-pass",
          "label": "blizzard pass",
          "keywords": [
            "blizzard pass",
            "blizzard",
            "pass"
          ],
          "description": "A steep track climbs into the snowline where a bitter wind howls."
        }
      ],
      "map": {
        "x": 24,
        "y": 9
      },
      "mobs": []
    },
    {
      "id": "miden-trail",
      "name": "The Rutted Path",
      "description": "You are in a light forest. A path leads south, but the passage to the east is easy enough. The sprawl of Midgaard can be seen over the plain to the northwest.",
      "lookText": "You are in a light forest.",
      "keywords": [
        "trail"
      ],
      "objects": [
        "goblin-stakes"
      ],
      "mobs": [
        "goblin-scout"
      ],
      "exits": [
        {
          "to": "plains-cross",
          "label": "north",
          "keywords": [
            "north",
            "crossroads",
            "plains"
          ],
          "description": "You see the open plain."
        },
        {
          "to": "watch-tower-ruin",
          "label": "west",
          "keywords": [
            "west",
            "fallen signal post"
          ],
          "description": "The way west leads to the Fallen Signal Post."
        },
        {
          "to": "miden-inn",
          "label": "east",
          "keywords": [
            "east",
            "inn",
            "woodsman"
          ],
          "description": "You see the Front of the Inn."
        },
        {
          "to": "miden-deep",
          "label": "south",
          "keywords": [
            "south",
            "miden'nir",
            "forest"
          ],
          "description": "You see the Miden'Nir."
        }
      ],
      "map": {
        "x": 24,
        "y": 10
      }
    },
    {
      "id": "watch-tower-ruin",
      "name": "The Fallen Signal Post",
      "description": "A timber signal tower has come down across the thorns, and the thorns have taken it. One long observation beam still points at the sky. From here a fire could once be seen from Midgaard's east gate. Nobody lit one.",
      "lookText": "A timber signal tower has come down across the thorns, and the thorns have taken it. One long observation beam still points at the sky.",
      "keywords": [
        "fallen signal post"
      ],
      "objects": [
        "fallen-beam"
      ],
      "mobs": [
        "goblin-scout~2"
      ],
      "exits": [
        {
          "to": "miden-trail",
          "label": "east",
          "keywords": [
            "east",
            "rutted path"
          ],
          "description": "The way east leads to the Rutted Path."
        },
        {
          "to": "canopy-walk",
          "label": "south",
          "keywords": [
            "south",
            "rope-bridge canopy"
          ],
          "description": "The way south leads to the Rope-Bridge Canopy."
        }
      ],
      "map": {
        "x": 23,
        "y": 10
      }
    },
    {
      "id": "miden-inn",
      "name": "The Burned Woodsman's Inn",
      "description": "You are standing on a well-worn path which opens into a clearing. An old, wooden building is here, burned out, with a little smoke still coming from its chimney. A painted sign is visible on the porch. The path goes back west.",
      "lookText": "You are standing on a well-worn path which opens into a clearing.",
      "ambience": "The smoke has been coming out for years.",
      "keywords": [
        "inn",
        "woodsman"
      ],
      "objects": [
        "inn-sign",
        "inn-barrel",
        "inn-hearth"
      ],
      "mobs": [
        "goblin-scout~3",
        "goblin-scout~4"
      ],
      "exits": [
        {
          "to": "miden-trail",
          "label": "west",
          "keywords": [
            "west",
            "trail"
          ],
          "description": "You see the Trail to Miden'Nir."
        },
        {
          "to": "inn-orchard",
          "label": "south",
          "keywords": [
            "south",
            "scorched apple orchard"
          ],
          "description": "The way south leads to the Scorched Apple Orchard."
        }
      ],
      "map": {
        "x": 25,
        "y": 10
      }
    },
    {
      "id": "inn-orchard",
      "name": "The Scorched Apple Orchard",
      "description": "Rows of apple trees stand black and dead in scorched earth, and every one of them is heavy with fruit. The apples are pale, perfect and cold to the touch. No bird has been at them.",
      "lookText": "Rows of apple trees stand black and dead in scorched earth, and every one of them is heavy with fruit. The apples are pale, perfect and cold to the touch.",
      "keywords": [
        "scorched apple orchard"
      ],
      "objects": [
        "pale-fruit"
      ],
      "mobs": [
        "plains-worg"
      ],
      "exits": [
        {
          "to": "miden-inn",
          "label": "north",
          "keywords": [
            "north",
            "burned woodsman's inn"
          ],
          "description": "The way north leads to the Burned Woodsman's Inn."
        },
        {
          "to": "miden-ambush",
          "label": "south",
          "keywords": [
            "south",
            "ambush point"
          ],
          "description": "The way south leads to the Ambush Point."
        }
      ],
      "map": {
        "x": 25,
        "y": 11
      }
    },
    {
      "id": "canopy-walk",
      "name": "The Rope-Bridge Canopy",
      "description": "Goblin rope-bridges sway between the high branches, braided from bark, hair and stolen harness. An archer up here could see the whole road and never be seen. The planks creak under your weight, which the goblins have certainly thought of.",
      "lookText": "Goblin rope-bridges sway between the high branches, braided from bark, hair and stolen harness. An archer up here could see the whole road and never be seen.",
      "keywords": [
        "rope-bridge canopy"
      ],
      "objects": [
        "rope-bridges"
      ],
      "mobs": [
        "goblin-archer"
      ],
      "exits": [
        {
          "to": "watch-tower-ruin",
          "label": "north",
          "keywords": [
            "north",
            "fallen signal post"
          ],
          "description": "The way north leads to the Fallen Signal Post."
        },
        {
          "to": "miden-deep",
          "label": "east",
          "keywords": [
            "east",
            "iron canopy"
          ],
          "description": "The way east leads to the Iron Canopy."
        },
        {
          "to": "worg-den",
          "label": "south",
          "keywords": [
            "south",
            "briar worg-kennels"
          ],
          "description": "The way south leads to the Briar Worg-Kennels."
        }
      ],
      "map": {
        "x": 23,
        "y": 11
      }
    },
    {
      "id": "miden-deep",
      "name": "The Iron Canopy",
      "description": "The forest is deep here and the wind blows through the trees and through your hair. To the north, the forest gets lighter. However, the southern path places you even deeper in the wood.",
      "lookText": "The forest is deep here and the wind blows through the trees and through your hair.",
      "keywords": [
        "miden'nir",
        "forest"
      ],
      "objects": [
        "deep-trees"
      ],
      "mobs": [
        "goblin-archer~2"
      ],
      "exits": [
        {
          "to": "miden-trail",
          "label": "north",
          "keywords": [
            "north",
            "trail"
          ],
          "description": "You see the Trail to Miden'Nir."
        },
        {
          "to": "canopy-walk",
          "label": "west",
          "keywords": [
            "west",
            "rope-bridge canopy"
          ],
          "description": "The way west leads to the Rope-Bridge Canopy."
        },
        {
          "to": "miden-crossroads",
          "label": "south",
          "keywords": [
            "south",
            "forest crossroads"
          ],
          "description": "You see a Crossroads in the Forest."
        }
      ],
      "map": {
        "x": 24,
        "y": 11
      }
    },
    {
      "id": "miden-crossroads",
      "name": "The Beating Clear",
      "description": "Here footworn paths meet, leading north, south and east. The trees seem to be closing in on you at this point, and you can barely see the sky through the thick branches above your head.",
      "lookText": "Here footworn paths meet, leading north, south and east.",
      "ambience": "A drum, far off. It is keeping time with your heart, and then it is leading.",
      "keywords": [
        "forest crossroads"
      ],
      "objects": [
        "foot-paths"
      ],
      "mobs": [
        "goblin-drummer"
      ],
      "exits": [
        {
          "to": "miden-deep",
          "label": "north",
          "keywords": [
            "north",
            "miden'nir",
            "forest"
          ],
          "description": "You see the Miden'Nir."
        },
        {
          "to": "worg-den",
          "label": "west",
          "keywords": [
            "west",
            "briar worg-kennels"
          ],
          "description": "The way west leads to the Briar Worg-Kennels."
        },
        {
          "to": "miden-ambush",
          "label": "east",
          "keywords": [
            "east",
            "ambush"
          ],
          "description": "You see the Ambush Point."
        },
        {
          "to": "miden-mud",
          "label": "south",
          "keywords": [
            "south",
            "mud"
          ],
          "description": "You see Some Muddy Ground."
        }
      ],
      "map": {
        "x": 24,
        "y": 12
      }
    },
    {
      "id": "worg-den",
      "name": "The Briar Worg-Kennels",
      "description": "Pens of sharpened briar and split rail crowd under the trees. The ground inside is trodden to paste and scattered with bones chewed to splinters. It stinks of wet fur, and the gates are tied from the outside with very good knots.",
      "lookText": "Pens of sharpened briar and split rail crowd under the trees. The ground inside is trodden to paste and scattered with bones chewed to splinters.",
      "keywords": [
        "briar worg-kennels"
      ],
      "objects": [
        "briar-pens"
      ],
      "mobs": [
        "plains-worg~2",
        "goblin-scout~5"
      ],
      "exits": [
        {
          "to": "canopy-walk",
          "label": "north",
          "keywords": [
            "north",
            "rope-bridge canopy"
          ],
          "description": "The way north leads to the Rope-Bridge Canopy."
        },
        {
          "to": "miden-crossroads",
          "label": "east",
          "keywords": [
            "east",
            "beating clear"
          ],
          "description": "The way east leads to the Beating Clear."
        },
        {
          "to": "mud-ford",
          "label": "south",
          "keywords": [
            "south",
            "sunken timber causeway"
          ],
          "description": "The way south leads to the Sunken Timber Causeway."
        }
      ],
      "map": {
        "x": 23,
        "y": 12
      }
    },
    {
      "id": "miden-ambush",
      "name": "The Ambush Point",
      "description": "This is an overgrown foot-trail. A number of bushes are trampled on and some medium sized branches have been knocked down. Obviously there has been a battle here rather recently. The trail goes west to the crossroads, and fresh hoof marks go east.",
      "lookText": "This is an overgrown foot-trail.",
      "keywords": [
        "ambush"
      ],
      "objects": [
        "trampled-bushes"
      ],
      "mobs": [
        "plains-worg~3"
      ],
      "exits": [
        {
          "to": "inn-orchard",
          "label": "north",
          "keywords": [
            "north",
            "scorched apple orchard"
          ],
          "description": "The way north leads to the Scorched Apple Orchard."
        },
        {
          "to": "miden-crossroads",
          "label": "west",
          "keywords": [
            "west",
            "forest crossroads"
          ],
          "description": "You see a Crossroads in the Forest."
        },
        {
          "to": "miden-dead-end",
          "label": "east",
          "keywords": [
            "east",
            "dead end"
          ],
          "description": "You see a Dead End Trail."
        },
        {
          "to": "wagon-graveyard",
          "label": "south",
          "keywords": [
            "south",
            "overturned convoy"
          ],
          "description": "The way south leads to the Overturned Convoy."
        }
      ],
      "map": {
        "x": 25,
        "y": 12
      }
    },
    {
      "id": "miden-dead-end",
      "name": "A Dead End Trail",
      "description": "The path comes to an abrupt end here, as the trees close around you and make any further exploration impossible. Fresh tracks cover the ground, and end right here. The horseman must be nearby.",
      "lookText": "The path comes to an abrupt end here, as the trees close around you and make any further exploration impossible.",
      "keywords": [
        "dead end"
      ],
      "objects": [
        "hoof-tracks"
      ],
      "mobs": [
        "dark-horseman"
      ],
      "exits": [
        {
          "to": "miden-ambush",
          "label": "west",
          "keywords": [
            "west",
            "ambush"
          ],
          "description": "You see the Ambush Point."
        },
        {
          "to": "ravine-ledge",
          "label": "south",
          "keywords": [
            "south",
            "mist-choked ravine rim"
          ],
          "description": "The way south leads to the Mist-Choked Ravine Rim."
        }
      ],
      "map": {
        "x": 26,
        "y": 12
      }
    },
    {
      "id": "wagon-graveyard",
      "name": "The Overturned Convoy",
      "description": "Supply wagons from Midgaard have been tipped over and dragged into a wall across the trail. Torn sacks and broken wheels fill the gaps. One wagon still rests on its axle, and something square and iron is pinned under it.",
      "lookText": "Supply wagons from Midgaard have been tipped over and dragged into a wall across the trail. Torn sacks and broken wheels fill the gaps.",
      "keywords": [
        "overturned convoy"
      ],
      "objects": [
        "axle-strongbox"
      ],
      "mobs": [
        "goblin-skirmisher",
        "goblin-archer~3"
      ],
      "exits": [
        {
          "to": "miden-ambush",
          "label": "north",
          "keywords": [
            "north",
            "ambush point"
          ],
          "description": "The way north leads to the Ambush Point."
        },
        {
          "to": "ravine-ledge",
          "label": "east",
          "keywords": [
            "east",
            "mist-choked ravine rim"
          ],
          "description": "The way east leads to the Mist-Choked Ravine Rim."
        },
        {
          "to": "miden-mud",
          "label": "west",
          "keywords": [
            "west",
            "some muddy ground"
          ],
          "description": "The way west leads to Some Muddy Ground."
        },
        {
          "to": "miden-carnage",
          "label": "south",
          "keywords": [
            "south",
            "carnage"
          ],
          "description": "The way south leads to the Carnage."
        }
      ],
      "map": {
        "x": 25,
        "y": 13
      }
    },
    {
      "id": "ravine-ledge",
      "name": "The Mist-Choked Ravine Rim",
      "description": "A damp shale shelf cloaked in heavy mist dropping from the horseman's clearing down to the convoy debris, completing a full circular route.",
      "lookText": "A damp shale shelf cloaked in heavy mist dropping from the horseman's clearing down to the convoy debris, completing a full circular route.",
      "keywords": [
        "mist-choked ravine rim"
      ],
      "objects": [
        "ravine-mist"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "miden-dead-end",
          "label": "north",
          "keywords": [
            "north",
            "dead end trail"
          ],
          "description": "The way north leads to a Dead End Trail."
        },
        {
          "to": "wagon-graveyard",
          "label": "west",
          "keywords": [
            "west",
            "overturned convoy"
          ],
          "description": "The way west leads to the Overturned Convoy."
        }
      ],
      "map": {
        "x": 26,
        "y": 13
      }
    },
    {
      "id": "miden-mud",
      "dig": {
        "text": "You grope about in the mud. Somebody lost a fistful of coins here, and a boot.",
        "coins": 28
      },
      "name": "Some Muddy Ground",
      "description": "The ground is quite muddy here and puddles are all around. Your boots make a disgusting SQUISH as you walk. You can go north, south or east from here. Hopefully, it will be dryer.",
      "lookText": "The ground is quite muddy here and puddles are all around.",
      "keywords": [
        "mud"
      ],
      "objects": [
        "mud-puddles"
      ],
      "mobs": [
        "plains-worg~4",
        "plains-worg~5"
      ],
      "exits": [
        {
          "to": "miden-crossroads",
          "label": "north",
          "keywords": [
            "north",
            "forest crossroads"
          ],
          "description": "You see a Crossroads in the Forest."
        },
        {
          "to": "mud-ford",
          "label": "west",
          "keywords": [
            "west",
            "sunken timber causeway"
          ],
          "description": "The way west leads to the Sunken Timber Causeway."
        },
        {
          "to": "wagon-graveyard",
          "label": "east",
          "keywords": [
            "east",
            "overturned convoy"
          ],
          "description": "The way east leads to the Overturned Convoy."
        },
        {
          "to": "miden-carnage",
          "label": "east",
          "keywords": [
            "east",
            "carnage"
          ],
          "description": "Something has been dragged that way."
        },
        {
          "to": "miden-dark",
          "label": "south",
          "keywords": [
            "south",
            "dark forest"
          ],
          "description": "You see the Dark Forest."
        }
      ],
      "map": {
        "x": 24,
        "y": 13
      }
    },
    {
      "id": "mud-ford",
      "name": "The Sunken Timber Causeway",
      "description": "A causeway of logs runs just under the surface of the black water. You cannot see it, only feel for it with your feet. The mountain rises to the south, and the goblins plainly use this way when they would rather not meet anyone.",
      "lookText": "A causeway of logs runs just under the surface of the black water. You cannot see it, only feel for it with your feet.",
      "keywords": [
        "sunken timber causeway"
      ],
      "objects": [
        "corduroy-logs"
      ],
      "mobs": [
        "goblin-archer~4"
      ],
      "exits": [
        {
          "to": "worg-den",
          "label": "north",
          "keywords": [
            "north",
            "briar worg-kennels"
          ],
          "description": "The way north leads to the Briar Worg-Kennels."
        },
        {
          "to": "miden-mud",
          "label": "east",
          "keywords": [
            "east",
            "some muddy ground"
          ],
          "description": "The way east leads to Some Muddy Ground."
        },
        {
          "to": "cave-cistern",
          "label": "south",
          "keywords": [
            "south",
            "subterranean cistern"
          ],
          "description": "The way south leads to the Subterranean Cistern."
        }
      ],
      "map": {
        "x": 23,
        "y": 13
      }
    },
    {
      "id": "miden-carnage",
      "name": "The Carnage",
      "description": "Here, you see a gruesome sight. Blood is everywhere, on the trees and soaked into the ground. Two carcasses lie in front of you, seeming to look up at you. The only way that is not blocked by the forest is back west.",
      "lookText": "Here, you see a gruesome sight.",
      "ambience": "A shadow goes over, and comes back.",
      "keywords": [
        "carnage"
      ],
      "objects": [
        "two-carcasses"
      ],
      "mobs": [
        "jagged-wyvern"
      ],
      "exits": [
        {
          "to": "miden-mud",
          "label": "west",
          "keywords": [
            "west",
            "mud"
          ],
          "description": "You see Some Muddy Ground."
        },
        {
          "to": "wagon-graveyard",
          "label": "north",
          "keywords": [
            "north",
            "overturned convoy"
          ],
          "description": "The way north leads to the Overturned Convoy."
        }
      ],
      "map": {
        "x": 25,
        "y": 14
      }
    },
    {
      "id": "miden-dark",
      "name": "The Dark Forest",
      "description": "The branches above you block out all direct sunlight, making the forest in this area rather dark. The forest continues north. To the south the ground rises, and a small tunnel has been dug into the mountainside.",
      "lookText": "The branches above you block out all direct sunlight, making the forest in this area rather dark.",
      "keywords": [
        "dark forest"
      ],
      "objects": [
        "goblin-tally"
      ],
      "mobs": [
        "goblin-archer~5",
        "goblin-archer~6"
      ],
      "exits": [
        {
          "to": "miden-mud",
          "label": "north",
          "keywords": [
            "north",
            "mud"
          ],
          "description": "You see Some Muddy Ground."
        },
        {
          "to": "miden-tunnel",
          "label": "south",
          "keywords": [
            "south",
            "tunnel"
          ],
          "description": "You see a Tunnel in the Mountains."
        }
      ],
      "map": {
        "x": 24,
        "y": 14
      }
    },
    {
      "id": "cave-cistern",
      "name": "The Subterranean Cistern",
      "description": "Water drips from the roof into a wide limestone basin, worn smooth by centuries of it. The daylight behind you ends at the mud causeway. Ahead, a tunnel runs east into the mountain, and you can hear marching feet to the south.",
      "lookText": "Water drips from the roof into a wide limestone basin, worn smooth by centuries of it. The daylight behind you ends at the mud causeway.",
      "keywords": [
        "subterranean cistern"
      ],
      "objects": [
        "cistern-basin"
      ],
      "mobs": [
        "goblin-lieutenant"
      ],
      "exits": [
        {
          "to": "mud-ford",
          "label": "north",
          "keywords": [
            "north",
            "sunken timber causeway"
          ],
          "description": "The way north leads to the Sunken Timber Causeway."
        },
        {
          "to": "miden-tunnel",
          "label": "east",
          "keywords": [
            "east",
            "tunnel in the mountains"
          ],
          "description": "The way east leads to a Tunnel in the Mountains."
        },
        {
          "to": "drill-yard",
          "label": "south",
          "keywords": [
            "south",
            "underground drill hall"
          ],
          "description": "The way south leads to the Underground Drill Hall."
        }
      ],
      "map": {
        "x": 23,
        "y": 14
      }
    },
    {
      "id": "miden-tunnel",
      "name": "A Tunnel in the Mountains",
      "description": "The walls of this tunnel were carved out many years ago by the goblins of this forest. The floor is well worn, and continues south, into the mountain, or back north out into the forest. A small alcove has been carved into the east wall.",
      "lookText": "The walls of this tunnel were carved out many years ago by the goblins of this forest.",
      "keywords": [
        "tunnel"
      ],
      "objects": [
        "tunnel-walls"
      ],
      "mobs": [
        "goblin-lieutenant~2"
      ],
      "exits": [
        {
          "to": "miden-dark",
          "label": "north",
          "keywords": [
            "north",
            "dark forest"
          ],
          "description": "You see the Dark Forest."
        },
        {
          "to": "cave-cistern",
          "label": "west",
          "keywords": [
            "west",
            "subterranean cistern"
          ],
          "description": "The way west leads to the Subterranean Cistern."
        },
        {
          "to": "miden-alcove",
          "label": "east",
          "keywords": [
            "east",
            "alcove"
          ],
          "description": "You see a Small Alcove."
        },
        {
          "to": "drill-yard",
          "label": "south",
          "keywords": [
            "south",
            "underground drill hall"
          ],
          "description": "The way south leads to the Underground Drill Hall."
        }
      ],
      "map": {
        "x": 24,
        "y": 15
      }
    },
    {
      "id": "miden-alcove",
      "name": "A Small Alcove",
      "description": "A small alcove has been carved out here. There are a bunch of twigs and leaves thrown into a pile, probably serving as a bed. A goblin has arranged its treasures around it in order of shininess.",
      "lookText": "A small alcove has been carved out here.",
      "keywords": [
        "alcove"
      ],
      "objects": [
        "twig-bed",
        "goblin-chest"
      ],
      "exits": [
        {
          "to": "miden-tunnel",
          "label": "west",
          "keywords": [
            "west",
            "tunnel"
          ],
          "description": "You see a Tunnel in the Mountains."
        },
        {
          "to": "miden-inn",
          "label": "crawlway",
          "keywords": [
            "crawlway",
            "burned woodsman's inn"
          ],
          "description": "The way crawlway leads to the Burned Woodsman's Inn."
        }
      ],
      "map": {
        "x": 25,
        "y": 15
      },
      "mobs": []
    },
    {
      "id": "drill-yard",
      "name": "The Underground Drill Hall",
      "description": "A wide subterranean cavern lit by iron sconces, paved in smooth flagging stone. A low electrical hum vibrates faintly through the rock floor.",
      "lookText": "A wide subterranean cavern lit by iron sconces, paved in smooth flagging stone.",
      "keywords": [
        "underground drill hall"
      ],
      "objects": [
        "drill-marks"
      ],
      "mobs": [
        "goblin-drummer~2",
        "goblin-skirmisher~2",
        "goblin-archer~7"
      ],
      "exits": [
        {
          "to": "miden-tunnel",
          "label": "north",
          "keywords": [
            "north",
            "tunnel in the mountains"
          ],
          "description": "The way north leads to a Tunnel in the Mountains."
        },
        {
          "to": "cave-cistern",
          "label": "northwest",
          "keywords": [
            "northwest",
            "subterranean cistern"
          ],
          "description": "The way northwest leads to the Subterranean Cistern."
        },
        {
          "to": "miden-hq",
          "label": "south",
          "keywords": [
            "south",
            "goblin headquarters"
          ],
          "description": "The way south leads to the Goblin Headquarters."
        }
      ],
      "map": {
        "x": 23,
        "y": 15
      }
    },
    {
      "id": "miden-hq",
      "name": "The Goblin Headquarters",
      "description": "The tunnel widens into a large (well, large for goblins) cavern that serves as the living quarters for the goblins of Miden'Nir. The bones of woodland creatures are strewn about the room, the remains of a recent meal. A second tunnel, newer and taller, has been broken through the south wall.",
      "lookText": "The tunnel widens into a large (well, large for goblins) cavern that serves as the living quarters for the goblins of Miden'Nir.",
      "ambience": "Somebody has chalked rows of small white crosses on the floor, for feet.",
      "keywords": [
        "headquarters",
        "cavern"
      ],
      "objects": [
        "goblin-map"
      ],
      "mobs": [
        "goblin-warlord"
      ],
      "exits": [
        {
          "to": "drill-yard",
          "label": "north",
          "keywords": [
            "north",
            "underground drill hall"
          ],
          "description": "The way north leads to the Underground Drill Hall."
        },
        {
          "to": "orc-barrier",
          "label": "south",
          "keywords": [
            "south",
            "barrier"
          ],
          "description": "A taller tunnel, smooth at the edges, with a forest at the far end."
        }
      ],
      "map": {
        "x": 23,
        "y": 16
      }
    }
  ],
  "objects": [
    {
      "id": "plains-sign",
      "name": "Tall Signpost",
      "shortName": "signpost",
      "description": "Four boards, in four different hands. WEST: MIDGAARD. SOUTH: MIDEN'NIR, goblins, from level 5, and the ORC ENCLAVE behind it, from 9. NORTH: THE OLD MINES, from 11, and THE DWARVES, from 13. EAST: THALOS, from 15. Under the last somebody has added a board that says only DOWN.",
      "keywords": [
        "signpost",
        "sign",
        "post",
        "roads"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "goblin-stakes",
      "name": "Sharpened Stakes",
      "shortName": "stakes",
      "description": "A row of sharpened stakes, each with a number painted on it. They go up to 9 and start again.",
      "keywords": [
        "stakes",
        "stake",
        "skulls"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "fallen-beam",
      "name": "Observation Beam",
      "shortName": "beam",
      "description": "A shattered beam that still climbs high enough to see the archer blinds in the wood.",
      "keywords": [
        "beam",
        "tower",
        "timber"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "inn-sign",
      "name": "Painted Sign",
      "shortName": "sign",
      "description": "The sign reads: THE WOODSMAN. Below it, in fresh paint: UNDER NEW MANAGEMENT. The paint is goblin work.",
      "keywords": [
        "sign",
        "porch",
        "inn"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "inn-barrel",
      "name": "Scorched Barrel",
      "shortName": "barrel",
      "description": "The only barrel that did not burst. The bung has been sealed with wax.",
      "keywords": [
        "barrel",
        "keg"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "state": {
        "open": false
      },
      "contents": [
        "small-purse"
      ],
      "responses": {
        "search": "You rock it. Something rattles that is not ale."
      }
    },
    {
      "id": "inn-hearth",
      "name": "Intact Hearthstone",
      "shortName": "hearth",
      "description": "The one thing the fire did not take. A good place to rest.",
      "keywords": [
        "hearth",
        "hearthstone",
        "stone"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "restful": 2
    },
    {
      "id": "pale-fruit",
      "name": "Pale Fruit",
      "shortName": "fruit",
      "description": "Unbruised apples on burned trees. None of them has a mark on it.",
      "keywords": [
        "fruit",
        "apples",
        "trees"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "rope-bridges",
      "name": "Rope Bridges",
      "shortName": "bridges",
      "description": "Braided goblin rope, strung at the height of an archer's perch.",
      "keywords": [
        "bridges",
        "rope",
        "catwalk"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "deep-trees",
      "name": "Deep Trees",
      "shortName": "trees",
      "description": "Every tree has a small platform in it, and a small rope ladder, drawn up.",
      "keywords": [
        "trees",
        "tree",
        "branches"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "A great many small things, holding their breath."
      }
    },
    {
      "id": "foot-paths",
      "name": "Footworn Paths",
      "shortName": "paths",
      "description": "The footprints are small and have been made in step.",
      "keywords": [
        "paths",
        "path",
        "footprints"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "briar-pens",
      "name": "Briar Pens",
      "shortName": "pens",
      "description": "Sharpened briar and split rail, with simple latches.",
      "keywords": [
        "pens",
        "latches",
        "kennels"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "trampled-bushes",
      "name": "Trampled Bushes",
      "shortName": "bushes",
      "description": "A cart went over here, and then people did. The cart is gone, with the wheels, the axle and the mule.",
      "keywords": [
        "bushes",
        "bush",
        "branches"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "A child's shoe, a tin cup, and one page of a ledger. It lists this attack, with the date, and the date is next month."
      }
    },
    {
      "id": "hoof-tracks",
      "name": "Fresh Tracks",
      "shortName": "tracks",
      "description": "One horse, shod with something smooth. The tracks do not turn round. They stop, and then there is grass.",
      "keywords": [
        "tracks",
        "track",
        "hoof marks"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "axle-strongbox",
      "name": "Strongbox Under an Axle",
      "shortName": "strongbox",
      "description": "A strongbox tucked beneath a broken axle.",
      "keywords": [
        "strongbox",
        "box",
        "axle"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "pick_lock",
        "unlock",
        "attack"
      ],
      "kind": "feature",
      "fixed": true,
      "state": {
        "locked": true,
        "open": false,
        "hp": 14
      },
      "hp": 14,
      "difficulty": "easy",
      "breakDifficulty": "average",
      "contents": [
        "plain-draught",
        "silver-purse"
      ]
    },
    {
      "id": "ravine-mist",
      "name": "Ravine Mist",
      "shortName": "mist",
      "description": "Heavy mist pours over the rim and down to the wreckage below.",
      "keywords": [
        "mist",
        "ravine",
        "rim"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "mud-puddles",
      "name": "Puddles",
      "shortName": "puddles",
      "description": "The sky in the puddles is a different colour from the sky.",
      "keywords": [
        "puddles",
        "puddle",
        "mud"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "corduroy-logs",
      "name": "Corduroy Logs",
      "shortName": "logs",
      "description": "Logs laid side by side, most of them under the black water.",
      "keywords": [
        "logs",
        "causeway",
        "water"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "two-carcasses",
      "name": "Two Carcasses",
      "shortName": "carcasses",
      "description": "They look as if they have been pierced by a large, jagged spear. Worse, the lips are a light shade of blue, hinting at poison.",
      "keywords": [
        "carcasses",
        "carcass",
        "bodies",
        "corpses"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "They had nothing on them. They are dressed in the uniform of a watch that Midgaard has never had."
      }
    },
    {
      "id": "goblin-tally",
      "name": "Tally Marks",
      "shortName": "marks",
      "description": "Somebody has been counting on the bark. Under the goblin marks there are older ones, in a much neater hand.",
      "keywords": [
        "marks",
        "tally",
        "bark"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "cistern-basin",
      "name": "Limestone Basin",
      "shortName": "basin",
      "description": "A dripping basin with sluices running off it into the dark.",
      "keywords": [
        "basin",
        "sluices",
        "water"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "tunnel-walls",
      "name": "Tunnel Walls",
      "shortName": "walls",
      "description": "The old part is clawed. The new part is cut, with corners.",
      "keywords": [
        "walls",
        "wall"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "twig-bed",
      "name": "Pile of Twigs",
      "shortName": "twigs",
      "description": "The twigs and leaves have all been piled together as a makeshift bed for some small humanoid.",
      "keywords": [
        "twigs",
        "leaves",
        "bed",
        "pile"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "A wooden horse with three legs, much chewed."
      }
    },
    {
      "id": "goblin-chest",
      "name": "Goblin Coffer",
      "difficulty": "easy",
      "breakDifficulty": "easy",
      "shortName": "coffer",
      "description": "A human strongbox, polished by small hands until the maker's name has gone.",
      "keywords": [
        "coffer",
        "chest",
        "box"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "pick_lock",
        "attack"
      ],
      "kind": "feature",
      "fixed": true,
      "state": {
        "locked": true,
        "open": false
      },
      "contents": [
        "drummer-belt",
        "small-purse"
      ],
      "hp": 29
    },
    {
      "id": "drill-marks",
      "name": "Scored Flagstones",
      "shortName": "flagstones",
      "description": "Ranks and files worn into the stone. Whoever taught this did not learn it from goblins. The floor hums.",
      "keywords": [
        "flagstones",
        "floor",
        "marks",
        "formations"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "goblin-map",
      "name": "Map on Hide",
      "shortName": "map",
      "description": "A map of Midgaard, drawn from above, by someone who has never been above it. The temple is marked with a circle, and the circle has been gone over many times.",
      "keywords": [
        "map",
        "hide",
        "wall map"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    }
  ]
};
