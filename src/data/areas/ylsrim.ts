import type { Area } from '../../models/types';

/** The caravan town and its sand-pit, as the Area 09 design document lays them out. */
export const ylsrim: Area = {
  "title": "Ylsrim",
  "terrain": "desert",
  "levels": [
    7,
    10
  ],
  "way": "from the crossroads on the plains",
  "level": 8,
  "rooms": [
    {
      "id": "ylsrim-bazaar",
      "name": "The Central Bazaar",
      "description": "A broad plaza shaded by weathered saffron canvas awnings, anchored by a deep oasis cistern. Caravan merchants rest beasts of burden near the stone basin.",
      "lookText": "A broad plaza shaded by weathered saffron canvas awnings, anchored by a deep oasis cistern.",
      "ambience": "Voices, clinking brass, and warm wind off the dunes fill the square.",
      "keywords": [
        "the",
        "central",
        "bazaar",
        "ylsrim"
      ],
      "objects": [
        "oasis-well"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "plains-cross",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The sun-baked caravan track runs back out to the crossroads on the plains."
        },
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
          "to": "ylsrim-weaponry",
          "label": "weaponry",
          "keywords": [
            "weaponry"
          ],
          "description": "Enter the weaponry."
        },
        {
          "to": "ylsrim-armory",
          "label": "armory",
          "keywords": [
            "armory"
          ],
          "description": "Enter the armory."
        }
      ],
      "map": {
        "x": 64,
        "y": 10
      }
    },
    {
      "id": "ylsrim-s-bazaar",
      "name": "The South Bazaar",
      "description": "An open-air dining patio filled with rough-hewn date-palm tables, scented with cumin, mutton fat, and fermented goat milk.",
      "lookText": "An open-air dining patio filled with rough-hewn date-palm tables, scented with cumin, mutton fat, and fermented goat milk.",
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
      "name": "The Ylsrim Armory",
      "description": "A sandstone depot fronted by heavy bronze grates. Leather gambesons and bronze-plated cuirasses hang along sturdy wooden racks near bundles of desert equipment.",
      "lookText": "A sandstone depot fronted by heavy bronze grates. Leather gambesons and bronze-plated cuirasses hang along sturdy wooden racks near bundles of desert equipment.",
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
      "name": "The Ylsrim Weaponry",
      "description": "A forge-room cooled by drafting vents. Scimitars, weighted maces, and recurve bows line the limestone walls, freshly oiled against desert grit.",
      "lookText": "A forge-room cooled by drafting vents. Scimitars, weighted maces, and recurve bows line the limestone walls, freshly oiled against desert grit.",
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
      "id": "ylsrim-kaliid4",
      "name": "Kaliid Road North of the Bazaar",
      "description": "The primary thoroughfare of Ylsrim, paved with dry sandstone blocks worn smooth by desert boots and pack dromedaries.",
      "lookText": "The primary thoroughfare of Ylsrim, paved with dry sandstone blocks worn smooth by desert boots and pack dromedaries.",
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
          "to": "ylsrim-adv-hall",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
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
          "to": "ylsrim-kaliid3",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "ylsrim-kaliid5",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 64,
        "y": 9
      }
    },
    {
      "id": "ylsrim-kaliid3",
      "name": "Kaliid Road by the Church",
      "description": "Fine desert grit accumulates against the southern building foundations along the stone masonry outside the heavy cedar doors of the church.",
      "lookText": "Fine desert grit accumulates against the southern building foundations along the stone masonry outside the heavy cedar doors of the church.",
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
      "id": "ylsrim-church",
      "name": "Ylsrim Church",
      "description": "A cool, vaulted stone hall lit by beeswax tapers. The scent of bitter myrrh hangs over simple stone benches facing an altar of polished desert basalt. Beneath the solid flagstones, a subtle, low electrical hum faintly vibrates underfoot.",
      "lookText": "A cool, vaulted stone hall lit by beeswax tapers. The scent of bitter myrrh hangs over simple stone benches facing an altar of polished desert basalt. Beneath the solid flagstones, a subtle, low electrical hum faintly vibrates underfoot.",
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
      "id": "ylsrim-adv-hall",
      "name": "The Adventurers' Hall",
      "description": "A wide circular administrative rotunda displaying municipal postings, regional bounties, and caravan safety declarations.",
      "lookText": "A wide circular administrative rotunda displaying municipal postings, regional bounties, and caravan safety declarations.",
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
          "to": "ylsrim-kaliid4",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "ylsrim-tower",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        }
      ],
      "map": {
        "x": 64,
        "y": 8
      }
    },
    {
      "id": "ylsrim-tower",
      "name": "Ylsrim Tower",
      "description": "A fortified observation platform exposed to the desert wind, looking out across the scrub toward the distant plains. In the center rests the Tower Stargate Astrolabe (ylsrim-tower-stargate), a bronze and slate navigational wheel.",
      "lookText": "A fortified observation platform exposed to the desert wind, looking out across the scrub toward the distant plains. In the center rests the Tower Stargate Astrolabe (ylsrim-tower-stargate), a bronze and slate navigational wheel.",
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
      "id": "ylsrim-kaliid5",
      "name": "Kaliid Road near the Fighters' Hall",
      "description": "The road widens beneath dried-palm banners. The thud of wooden practice staves and rhythmic combat shouting drift over the northern parapet.",
      "lookText": "The road widens beneath dried-palm banners. The thud of wooden practice staves and rhythmic combat shouting drift over the northern parapet.",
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
      "id": "ylsrim-fighter-hall",
      "name": "The Hall of Fighters",
      "description": "A bustling guild facility constructed around limestone pillars. Weapon racks, medicine benches, and sign-in ledgers cover the perimeter.",
      "lookText": "A bustling guild facility constructed around limestone pillars. Weapon racks, medicine benches, and sign-in ledgers cover the perimeter.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "the",
        "hall",
        "fighters"
      ],
      "objects": [
        "roshd-ledger"
      ],
      "mobs": [
        "ylsrim-roshd"
      ],
      "exits": [
        {
          "to": "ylsrim-kaliid5",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "ylsrim-fighter",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "ylsrim-arena-pit",
          "label": "down",
          "keywords": [
            "down",
            "sunken sand-pit"
          ],
          "easy": true,
          "description": "The way down leads to the Sunken Sand-Pit."
        }
      ],
      "map": {
        "x": 63,
        "y": 8
      }
    },
    {
      "id": "ylsrim-fighter",
      "name": "The Fighters' Sanctuary",
      "description": "A quiet dressing and recuperation hall behind the main ring. Gear left hanging on pegs retains pristine durability, shielded from environmental decay.",
      "lookText": "A quiet dressing and recuperation hall behind the main ring. Gear left hanging on pegs retains pristine durability, shielded from environmental decay.",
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
        "ylsrim-segata",
        "dojo-disciple",
        "dojo-disciple~2"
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
      "id": "ylsrim-arena-pit",
      "name": "The Sunken Sand-Pit",
      "description": "A circular pit sunk seven feet into the native bedrock, covered with fine crimson sand to absorb spilled blood. A steady, faint electrical hum resonates through the bedrock floor. Tiered stone balconies ring the pit above.",
      "lookText": "A circular pit sunk seven feet into the native bedrock, covered with fine crimson sand to absorb spilled blood. A steady, faint electrical hum resonates through the bedrock floor. Tiered stone balconies ring the pit above.",
      "keywords": [
        "sunken sand-pit"
      ],
      "objects": [
        "crimson-sand"
      ],
      "mobs": [
        "kael",
        "desert-cutthroat",
        "desert-cutthroat~2",
        "bramm",
        "pit-pikeman",
        "pit-pikeman~2",
        "zahara",
        "kiln-guard",
        "kiln-guard~2"
      ],
      "exits": [
        {
          "to": "ylsrim-fighter-hall",
          "label": "up",
          "keywords": [
            "up",
            "hall of fighters"
          ],
          "easy": true,
          "description": "The way up leads to the Hall of Fighters."
        },
        {
          "to": "ylsrim-pit-tunnel",
          "label": "west",
          "keywords": [
            "west",
            "gladiator tunnel"
          ],
          "description": "The way west leads to the Gladiator Tunnel."
        }
      ],
      "map": {
        "x": 67,
        "y": 10
      }
    },
    {
      "id": "ylsrim-kaliid6",
      "name": "Kaliid Road South of the Bank",
      "description": "Flanked by the heavy, reinforced mud-brick walls of the civic vault. Dust devils curl along the curb.",
      "lookText": "Flanked by the heavy, reinforced mud-brick walls of the civic vault. Dust devils curl along the curb.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "kaliid",
        "road",
        "south",
        "the",
        "bank"
      ],
      "objects": [
        "courier-box"
      ],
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
      "id": "ylsrim-kaliid7",
      "name": "The Western Edge of Ylsrim",
      "description": "The cobblestone breaks down into packed caliche and drifting sand. The western mud-brick wall is partially collapsed, exposing the open wilderness.",
      "lookText": "The cobblestone breaks down into packed caliche and drifting sand. The western mud-brick wall is partially collapsed, exposing the open wilderness.",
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
      "id": "ylsrim-sand-room",
      "name": "A Sandy Desert Outside Ylsrim",
      "description": "Rolling, windswept dunes stretching beneath the blinding sun. Footprints wash away quickly in the moving grit.",
      "lookText": "Rolling, windswept dunes stretching beneath the blinding sun. Footprints wash away quickly in the moving grit.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "sandy",
        "desert",
        "outside",
        "ylsrim"
      ],
      "objects": [],
      "mobs": [
        "sand-viper"
      ],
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
      "name": "A Dark Hole in the Sand",
      "description": "A collapsed natural sinkhole that cuts through the surface crust into cool, hollow caliche bedrock. Shaded from the heat.",
      "lookText": "A collapsed natural sinkhole that cuts through the surface crust into cool, hollow caliche bedrock. Shaded from the heat.",
      "ambience": "Hot desert air rattles the canvas awnings and carries the scent of dust and spice.",
      "keywords": [
        "dark",
        "hole",
        "the",
        "sand"
      ],
      "objects": [
        "smuggler-trunk"
      ],
      "mobs": [
        "dune-bandit"
      ],
      "exits": [
        {
          "to": "ylsrim-sand-room",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        },
        {
          "to": "ylsrim-pit-tunnel",
          "label": "east",
          "keywords": [
            "east",
            "gladiator tunnel"
          ],
          "description": "The way east leads to the Gladiator Tunnel."
        }
      ],
      "map": {
        "x": 66,
        "y": 9
      }
    },
    {
      "id": "ylsrim-pit-tunnel",
      "name": "The Gladiator Tunnel",
      "description": "A low, vaulted subterranean passage reinforced with rough-hewn tamarisk timbers. Runs beneath the foundation of Kaliid Road, serving as a staging chute directly into the sunken arena.",
      "lookText": "A low, vaulted subterranean passage reinforced with rough-hewn tamarisk timbers. Runs beneath the foundation of Kaliid Road, serving as a staging chute directly into the sunken arena.",
      "keywords": [
        "gladiator tunnel"
      ],
      "objects": [
        "tamarisk-timbers"
      ],
      "mobs": [
        "dune-bandit~2"
      ],
      "exits": [
        {
          "to": "ylsrim-sand-hole",
          "label": "west",
          "keywords": [
            "west",
            "dark hole in the sand"
          ],
          "description": "The way west leads to a Dark Hole in the Sand."
        },
        {
          "to": "ylsrim-arena-pit",
          "label": "east",
          "keywords": [
            "east",
            "sunken sand-pit"
          ],
          "description": "The way east leads to the Sunken Sand-Pit."
        }
      ],
      "map": {
        "x": 67,
        "y": 9
      }
    }
  ],
  "objects": [
    {
      "id": "oasis-well",
      "name": "Oasis Well",
      "shortName": "well",
      "description": "A deep stone cistern under saffron awnings. A good place to rest.",
      "keywords": [
        "well",
        "cistern",
        "basin",
        "water"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "restful": 2
    },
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
      "id": "roshd-ledger",
      "name": "Sign-in Ledger",
      "shortName": "ledger",
      "description": "Names, weights and bouts. A yellowed newspaper clipping dated March 1961, all sports scores, is folded inside.",
      "keywords": [
        "ledger",
        "slate",
        "clipping",
        "newspaper"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "ylsrim-fighter-cask",
      "name": "A wooden cask",
      "shortName": "wooden cask",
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
    },
    {
      "id": "crimson-sand",
      "name": "Crimson Sand",
      "shortName": "sand",
      "description": "Fine red sand over bedrock that hums. Balconies of shouting spectators look down.",
      "keywords": [
        "sand",
        "balconies",
        "floor"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "courier-box",
      "name": "Courier Box",
      "shortName": "box",
      "description": "An iron-banded courier box set into the alley wall.",
      "keywords": [
        "box",
        "courier"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "kind": "feature",
      "fixed": true,
      "state": {
        "open": false
      },
      "contents": [
        "twin-draught"
      ]
    },
    {
      "id": "smuggler-trunk",
      "name": "Smuggler's Trunk",
      "shortName": "trunk",
      "description": "A trunk tucked behind a rock overhang.",
      "keywords": [
        "trunk",
        "smuggler's"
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
        "hp": 16
      },
      "hp": 16,
      "difficulty": "average",
      "breakDifficulty": "average",
      "contents": [
        "silver-purse",
        "good-draught"
      ]
    },
    {
      "id": "tamarisk-timbers",
      "name": "Tamarisk Timbers",
      "shortName": "timbers",
      "description": "Rough-hewn props holding up the road overhead.",
      "keywords": [
        "timbers",
        "props",
        "tunnel"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    }
  ]
};
