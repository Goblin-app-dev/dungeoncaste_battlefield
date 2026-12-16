import type { Area } from '../../models/types';

/** The city of Midgaard and its Watch garrison, as the Area 02 and Area 03 design documents lay them out. */
export const midgaard: Area = {
  "title": "Midgaard",
  "terrain": "street",
  "levels": [
    1,
    3
  ],
  "sheltered": true,
  "noWander": true,
  "level": 1,
  "rooms": [
    {
      "id": "temple-square",
      "name": "The Temple Square",
      "description": "You are standing on the temple square. Huge marble steps lead up to the temple gate. The old Grunting Boar Inn is to the east. Just south of here you see the market square, the center of Midgaard. A large fountain carved from blue-streaked marble is here, bubbling merrily.",
      "lookText": "The temple square, with marble steps to the north, the Grunting Boar to the east, and the market square to the south. The fountain bubbles merrily.",
      "ambience": "Water falls into water. Under it, very faintly, something hums.",
      "keywords": [
        "square",
        "temple square",
        "midgaard",
        "city"
      ],
      "objects": [
        "fountain",
        "notice-board",
        "temple-steps",
        "grunting-boar",
        "market-square"
      ],
      "exits": [
        {
          "to": "temple",
          "label": "north",
          "keywords": [
            "north",
            "up",
            "temple",
            "gate",
            "steps",
            "stairs"
          ],
          "easy": true,
          "description": "Marble steps climb to the open temple gate."
        },
        {
          "to": "inn-hall",
          "label": "east",
          "keywords": [
            "east",
            "inn",
            "boar",
            "grunting boar"
          ],
          "description": "You see the good old Grunting Boar Inn."
        },
        {
          "to": "market",
          "label": "south",
          "keywords": [
            "south",
            "market",
            "market square"
          ],
          "description": "You see the Market Square."
        }
      ],
      "map": {
        "x": 20,
        "y": 7
      },
      "mobs": []
    },
    {
      "id": "temple",
      "name": "The Temple of Midgaard",
      "description": "You are in the southern end of the temple hall in the Temple of Midgaard. The temple has been constructed from giant marble blocks, eternal in appearance, and most of the walls are covered by ancient wall paintings picturing Gods, giants and peasants. Large steps lead down through the grand temple gate to the temple square below. Just inside the gate a scholar sits behind a table of cards.",
      "lookText": "Giant marble blocks, and old paintings from floor to roof. A scholar sits behind a table of cards. An altar stands at the north end of the hall, and steps lead down south to the square.",
      "ambience": "Your footsteps come back a moment before they should.",
      "keywords": [
        "temple",
        "temple hall"
      ],
      "objects": [
        "scholar",
        "wall-paintings",
        "temple-gate"
      ],
      "exits": [
        {
          "to": "temple-altar",
          "label": "north",
          "keywords": [
            "north",
            "altar"
          ],
          "description": "At the northern end of the temple hall is a statue and a huge altar."
        },
        {
          "to": "temple-square",
          "label": "south",
          "keywords": [
            "south",
            "down",
            "square",
            "steps",
            "stairs",
            "out"
          ],
          "easy": true,
          "description": "You look down the huge stone steps at the temple square below."
        }
      ],
      "map": {
        "x": 20,
        "y": 6
      },
      "mobs": []
    },
    {
      "id": "temple-altar",
      "name": "By the Temple Altar",
      "description": "Warm, dry exhaust air drifts off the polished white pedestal in the northern apse, beneath Odin's ten-foot stone gaze. Up close, the \"marble\" altar is an unmistakable piece of humming white-cased machinery with a glowing black-glass cradle waiting for Miniatures. Mother Ashlin stands beside it with a clean grey cloth, never looking at the statue behind her. The temple hall lies south, and an archway opens west onto the Ring of Portals.",
      "lookText": "Warm, dry exhaust air drifts off the polished white pedestal in the northern apse, beneath Odin's ten-foot stone gaze. South is the temple hall, and west is the Ring of Portals.",
      "ambience": "The air here is warm, as it is near something that has been running for a long time.",
      "keywords": [
        "altar room"
      ],
      "objects": [
        "priest",
        "altar",
        "odin-statue",
        "back-door"
      ],
      "exits": [
        {
          "to": "temple",
          "label": "south",
          "keywords": [
            "south",
            "hall",
            "back",
            "out"
          ],
          "description": "You see the southern end of the temple."
        },
        {
          "to": "portal-room",
          "label": "west",
          "keywords": [
            "west",
            "portals",
            "portal room",
            "ring",
            "chamber"
          ],
          "description": "An archway behind the altar opens on a ring of portals."
        }
      ],
      "map": {
        "x": 20,
        "y": 5
      },
      "mobs": []
    },
    {
      "id": "portal-room",
      "name": "The Ring of Portals",
      "description": "A round chamber behind the altar, ringed with standing arches, and each arch holds a view of somewhere else. A brass plate in the floor names them. The altar is back to the east.",
      "lookText": "Arches in a ring: training yard (2 to 3), the Western Marches (1 to 5), Haon-Dor (3 to 6), plains (5 to 8), sewers (7 to 10), orcs (9 to 12), mines (11 to 14), dwarves (13 to 16), Saltreach (5 to 8), gnomes (5 to 8), Ylsrim (7 to 10), Blizzard Pass (9 to 12), Elemental Canyon (11 to 14), Redferne (13 to 16), desert (15 to 18), sorcerer (15 to 18), drow (17 to 20), Gothic Temple (18 to 22), Mahn-Tor (17 to 30). The altar is east.",
      "ambience": "Each arch has its own weather, and none of it comes through.",
      "keywords": [
        "ring of portals",
        "portal room",
        "ring",
        "yard"
      ],
      "objects": [
        "portal-arches",
        "portal-plate"
      ],
      "exits": [
        {
          "to": "temple-altar",
          "label": "east",
          "keywords": [
            "east",
            "altar",
            "temple",
            "back"
          ],
          "description": "Back to the altar."
        },
        {
          "to": "training-yard",
          "label": "training portal",
          "keywords": [
            "training portal",
            "training",
            "yard"
          ],
          "description": "Through it, raked sand and practice posts. Levels 2 to 3.",
          "portal": true,
          "known": true
        },
        {
          "to": "gatehouse",
          "label": "western marches portal",
          "keywords": [
            "western marches portal",
            "marches portal",
            "gatehouse portal",
            "marches",
            "gatehouse"
          ],
          "description": "Through it, an ivy-choked stone gatehouse west of Midgaard. Levels 1 to 5.",
          "portal": true,
          "known": true
        },
        {
          "to": "haon-edge",
          "label": "haon-dor portal",
          "keywords": [
            "haon-dor portal",
            "haon-dor",
            "haon",
            "forest"
          ],
          "description": "Through it, the edge of an old forest. Levels 3 to 6.",
          "portal": true,
          "known": true
        },
        {
          "to": "plains-cross",
          "label": "plains portal",
          "keywords": [
            "plains portal",
            "plains",
            "crossroads"
          ],
          "description": "Through it, a crossroads in long grass. Levels 5 to 8.",
          "portal": true,
          "known": true
        },
        {
          "to": "sewer-junction",
          "label": "sewers portal",
          "keywords": [
            "sewers portal",
            "sewers",
            "sewer"
          ],
          "description": "Through it, brick tunnels and slow water. Levels 7 to 10.",
          "portal": true,
          "known": true
        },
        {
          "to": "orc-barrier",
          "label": "orc portal",
          "keywords": [
            "orc portal",
            "orcs",
            "orc"
          ],
          "description": "Through it, a crude barrier across a path. Levels 9 to 12.",
          "portal": true,
          "known": true
        },
        {
          "to": "mine-path",
          "label": "mines portal",
          "keywords": [
            "mines portal",
            "mines",
            "mine"
          ],
          "description": "Through it, a path up to old workings. Levels 11 to 14.",
          "portal": true,
          "known": true
        },
        {
          "to": "dwarf-gate",
          "label": "dwarves portal",
          "keywords": [
            "dwarves portal",
            "dwarves",
            "dwarf"
          ],
          "description": "Through it, a gate cut for people shorter than you. Levels 13 to 16.",
          "portal": true,
          "known": true
        },
        {
          "to": "desert-road",
          "label": "desert portal",
          "keywords": [
            "desert portal",
            "desert",
            "thalos"
          ],
          "description": "Through it, a road running out across sand. Levels 15 to 18.",
          "portal": true,
          "known": true
        },
        {
          "to": "drow-entrance",
          "label": "drow portal",
          "keywords": [
            "drow portal",
            "drow",
            "deep city"
          ],
          "description": "Through it, a dark that has been lit on purpose. Levels 17 to 20.",
          "portal": true,
          "known": true
        },
        {
          "to": "gothic-ledge",
          "label": "gothic portal",
          "keywords": [
            "gothic portal",
            "gothic temple",
            "gothic",
            "naga",
            "medusa"
          ],
          "description": "Through it, a black spire over a chasm, and statues that were not carved. Levels 18 to 22.",
          "portal": true,
          "known": true
        },
        {
          "to": "saltreach-verge",
          "label": "saltreach portal",
          "keywords": [
            "saltreach portal",
            "saltreach",
            "coast"
          ],
          "description": "Through it, grey surf and gulls over a shingle beach. Levels 5 to 8.",
          "portal": true,
          "known": true
        },
        {
          "to": "gnome-entrance",
          "label": "gnome portal",
          "keywords": [
            "gnome portal",
            "gnome village",
            "gnomes"
          ],
          "description": "Through it, a hillside of small round doors and ticking chimneys. Levels 5 to 8.",
          "portal": true,
          "known": true
        },
        {
          "to": "ylsrim-bazaar",
          "label": "ylsrim portal",
          "keywords": [
            "ylsrim portal",
            "ylsrim",
            "bazaar"
          ],
          "description": "Through it, awnings and hot light over a crowded bazaar. Levels 7 to 10.",
          "portal": true,
          "known": true
        },
        {
          "to": "blizzard-pass-pass",
          "label": "blizzard portal",
          "keywords": [
            "blizzard portal",
            "blizzard pass",
            "blizzard"
          ],
          "description": "Through it, snow blowing sideways across a mountain road. Levels 9 to 12.",
          "portal": true,
          "known": true
        },
        {
          "to": "elemental-canyon-9201",
          "label": "canyon portal",
          "keywords": [
            "canyon portal",
            "elemental canyon",
            "canyon"
          ],
          "description": "Through it, a dry canyon crackling with static. Levels 11 to 14.",
          "portal": true,
          "known": true
        },
        {
          "to": "redfernes-residence-7900",
          "label": "redferne portal",
          "keywords": [
            "redferne portal",
            "redferne's residence",
            "redferne",
            "residence"
          ],
          "description": "Through it, a great hall above the clouds. Levels 13 to 16.",
          "portal": true,
          "known": true
        },
        {
          "to": "sorcerer-tower-base",
          "label": "sorcerer portal",
          "keywords": [
            "sorcerer portal",
            "tower of the sorcerer",
            "sorcerer",
            "sorcerer tower"
          ],
          "description": "Through it, the foot of a black tower under a red sky. Levels 15 to 18.",
          "portal": true,
          "known": true
        },
        {
          "to": "mahn-tor-2300",
          "label": "mahn-tor portal",
          "keywords": [
            "mahn-tor portal",
            "mahn-tor",
            "keep"
          ],
          "description": "Through it, mist rolling over the walls of a mountain keep. Levels 17 to 30.",
          "portal": true,
          "known": true
        },
        {
          "to": "trollmoore-verge",
          "label": "trollmoore portal",
          "keywords": [
            "trollmoore portal",
            "trollmoore",
            "moore",
            "swamp"
          ],
          "description": "Through it, mist-draped hills and black peat bog where trolls roam. Levels 21 to 26.",
          "portal": true,
          "known": true
        },
        {
          "to": "waste-threshold",
          "label": "waste portal",
          "keywords": [
            "waste portal",
            "waste",
            "the waste",
            "chimeras"
          ],
          "description": "Through it, a bleached land stripped clean by failing code and ticking down to reset. Levels 27 to 32.",
          "portal": true,
          "known": true
        },
        {
          "to": "toymaker-dock",
          "label": "warehouse portal",
          "keywords": [
            "warehouse portal",
            "warehouse",
            "toymaker",
            "chunky"
          ],
          "description": "Through it, oil-scented toy crates and clanking assembly belts overrun by android dolls. Levels 33 to 38.",
          "portal": true,
          "known": true
        },
        {
          "to": "pale-descent",
          "label": "pale deep portal",
          "keywords": [
            "pale deep portal",
            "pale deep",
            "pale",
            "mushrooms"
          ],
          "description": "Through it, luminous subterranean mushroom forests haunted by fire-fearing Pale Ones. Levels 39 to 45.",
          "portal": true,
          "known": true
        },
        {
          "to": "iron-front-crater",
          "label": "iron front portal",
          "keywords": [
            "iron front portal",
            "iron front",
            "front",
            "bunkers"
          ],
          "description": "Through it, mud-choked shell craters, machine-gun bunkers, and subterranean command tunnels. Levels 46 to 50.",
          "portal": true,
          "known": true
        },
        {
          "to": "frostpeak-ledge",
          "label": "frostpeak portal",
          "keywords": [
            "frostpeak portal",
            "frostpeak",
            "citadel",
            "giants"
          ],
          "description": "Through it, a freezing mountain-top giant fortress where a prisoner awaits rescue. Levels 47 to 50.",
          "portal": true,
          "known": true
        }
      ],
      "map": {
        "x": 19,
        "y": 5
      },
      "mobs": []
    },
    {
      "id": "inn-hall",
      "name": "The Entrance Hall of the Grunting Boar Inn",
      "description": "You are standing in the entrance hall of the Grunting Boar Inn. The hall has been wisely decorated with simple, functional furniture. A small staircase leads up to the reception and the bar is to the east.",
      "lookText": "Simple, functional furniture. A small staircase goes up to the reception, the bar is east, and the square is west.",
      "ambience": "A floorboard creaks overhead, then the same floorboard again.",
      "keywords": [
        "inn",
        "entrance hall"
      ],
      "objects": [
        "inn-furniture",
        "inn-staircase"
      ],
      "exits": [
        {
          "to": "inn-bar",
          "label": "east",
          "keywords": [
            "east",
            "bar"
          ],
          "description": "Surprise! You see the bar."
        },
        {
          "to": "temple-square",
          "label": "west",
          "keywords": [
            "west",
            "square",
            "out"
          ],
          "description": "You see the temple square."
        },
        {
          "to": "inn-reception",
          "label": "up",
          "keywords": [
            "up",
            "stairs",
            "staircase",
            "reception",
            "upstairs"
          ],
          "description": "The small wooden staircase climbs up to the reception landing.",
          "easy": true
        }
      ],
      "map": {
        "x": 21,
        "y": 7
      },
      "mobs": []
    },
    {
      "id": "inn-reception",
      "name": "The Reception of the Grunting Boar Inn",
      "description": "You stand on the timber landing above the entrance hall. A scarred oak reception desk sits against the far wall with an open guest register and a brass bell. A row of narrow numbered doors lines the corridor, and the small staircase leads back down to the entrance hall.",
      "lookText": "A scarred oak reception desk with a guest register, a row of quiet guest doors, and the staircase leading down.",
      "ambience": "Warm hearth smoke drifts up from the bar below, smelling of cedar and roast.",
      "keywords": [
        "reception",
        "upstairs",
        "landing",
        "inn upstairs"
      ],
      "objects": [
        "inn-register",
        "inn-doors"
      ],
      "exits": [
        {
          "to": "inn-hall",
          "label": "down",
          "keywords": [
            "down",
            "stairs",
            "staircase",
            "hall",
            "entrance hall"
          ],
          "description": "The small wooden staircase descends back to the entrance hall.",
          "easy": true
        }
      ],
      "map": {
        "x": 21,
        "y": 6
      },
      "mobs": []
    },
    {
      "id": "inn-bar",
      "name": "The Grunting Boar",
      "description": "You are standing in the bar. The bar is set against the northern wall, old archaic writing, carvings and symbols cover its top. A fireplace is built into the western wall, and through the southeastern windows you can see the temple square. This place makes you feel like home. A small sign with big letters is fastened to the bar.",
      "lookText": "The carved bar, a small sign, a lit fireplace, and a table covered with maps. The entrance hall is west.",
      "ambience": "The fire crackles and never burns down.",
      "keywords": [
        "bar room",
        "taproom"
      ],
      "objects": [
        "mapmaker",
        "carved-bar",
        "bar-sign",
        "bar-fireplace"
      ],
      "exits": [
        {
          "to": "inn-hall",
          "label": "west",
          "keywords": [
            "west",
            "entrance hall",
            "hall",
            "out"
          ],
          "description": "You see the exit to the entrance hall."
        }
      ],
      "map": {
        "x": 22,
        "y": 7
      },
      "mobs": []
    },
    {
      "id": "market",
      "name": "Market Square",
      "description": "Cobblestones fan outward from a cracked limestone plinth in the center of Market Square, where an incongruous steel computer terminal hums beside a glowing glass scanner tray. Open shopfronts angle inward at the four corners—weapons to the northeast, general supplies southeast, armor southwest, and warm bread northwest—while four broad avenues run north, east, south, and west. Nobody in the square gives the terminal a second glance.",
      "lookText": "Cobblestones fan outward from a cracked limestone plinth in the center of Market Square, where an incongruous steel computer terminal hums beside a glowing glass scanner tray.",
      "ambience": "Somewhere a shutter bangs. There is no wind.",
      "keywords": [
        "market",
        "market square"
      ],
      "objects": [
        "teller"
      ],
      "exits": [
        {
          "to": "temple-square",
          "label": "north",
          "keywords": [
            "north",
            "temple square",
            "temple"
          ],
          "description": "You see the temple square."
        },
        {
          "to": "street-east",
          "label": "east",
          "keywords": [
            "east",
            "east street",
            "general store",
            "weapon shop"
          ],
          "description": "Main Street leads east, past the general store and the weapon shop."
        },
        {
          "to": "training-yard",
          "label": "south",
          "keywords": [
            "south",
            "training yard",
            "yard",
            "training",
            "common square"
          ],
          "description": "You see the training yard, where new arms learn to fight."
        },
        {
          "to": "street-west",
          "label": "west",
          "keywords": [
            "west",
            "main street",
            "street",
            "bakery",
            "armory"
          ],
          "description": "Main Street leads west, past the bakery and the armory."
        },
        {
          "to": "weapon-shop",
          "label": "northeast",
          "keywords": [
            "northeast",
            "weapon shop"
          ],
          "description": "The way northeast leads to the Weapon Shop."
        },
        {
          "to": "general-store",
          "label": "southeast",
          "keywords": [
            "southeast",
            "general store"
          ],
          "description": "The way southeast leads to the General Store."
        },
        {
          "to": "armory",
          "label": "southwest",
          "keywords": [
            "southwest",
            "armory"
          ],
          "description": "The way southwest leads to the Armory."
        },
        {
          "to": "bakery",
          "label": "northwest",
          "keywords": [
            "northwest",
            "bakery"
          ],
          "description": "The way northwest leads to the Bakery."
        }
      ],
      "map": {
        "x": 20,
        "y": 8
      },
      "mobs": []
    },
    {
      "id": "weapon-shop",
      "name": "The Weapon Shop",
      "description": "Racks of oiled steel line stone walls beside a cold forge whose coals glow without smoke. Weapons hang by range and weight—daggers, longswords, pikes, and recurve bows—while an empty brass hook sits conspicuously bare near the counter. The open door southwest leads back to Market Square.",
      "lookText": "Racks of oiled steel line stone walls beside a cold forge whose coals glow without smoke. Market Square is southwest.",
      "ambience": "The blades on the ceiling turn a little on their strings.",
      "keywords": [
        "weapon shop",
        "smithy"
      ],
      "objects": [
        "weaponsmith",
        "weapon-racks"
      ],
      "exits": [
        {
          "to": "market",
          "label": "southwest",
          "keywords": [
            "southwest",
            "market square"
          ],
          "description": "The way southwest leads to Market Square."
        }
      ],
      "map": {
        "x": 23,
        "y": 7
      },
      "mobs": []
    },
    {
      "id": "general-store",
      "name": "The General Store",
      "description": "Shelves of stoppered Minor and Standard draughts crowd alongside canvas packs, rope, and a brass magnifying rig bolted to the counter. Everything smells faintly of cedar oil and static ozone. The street door northwest opens onto Market Square.",
      "lookText": "Shelves of stoppered Minor and Standard draughts crowd alongside canvas packs, rope, and a brass magnifying rig bolted to the counter. Market Square is northwest.",
      "ambience": "Something on a high shelf is ticking.",
      "keywords": [
        "general store",
        "store",
        "shop"
      ],
      "objects": [
        "outfitter",
        "store-shelves"
      ],
      "exits": [
        {
          "to": "market",
          "label": "northwest",
          "keywords": [
            "northwest",
            "market square"
          ],
          "description": "The way northwest leads to Market Square."
        }
      ],
      "map": {
        "x": 21,
        "y": 9
      },
      "mobs": []
    },
    {
      "id": "armory",
      "name": "The Armory",
      "description": "Brigandines, mail hauberks, and kite shields stand on iron mannequins facing the northeast archway. One empty helm on the top shelf turns slowly toward the door whenever footsteps cross the threshold.",
      "lookText": "Brigandines, mail hauberks, and kite shields stand on iron mannequins facing the northeast archway.",
      "ambience": "One of the empty helmets has been turned to face the door.",
      "keywords": [
        "armory",
        "armoury"
      ],
      "objects": [
        "armourer",
        "armory-displays"
      ],
      "exits": [
        {
          "to": "market",
          "label": "northeast",
          "keywords": [
            "northeast",
            "market square"
          ],
          "description": "The way northeast leads to Market Square."
        }
      ],
      "map": {
        "x": 19,
        "y": 9
      },
      "mobs": []
    },
    {
      "id": "bakery",
      "name": "The Bakery",
      "description": "Sweet yeast and toasted sugar spill onto the northwest cobblestones from brick ovens that tick as if cooling, though their iron doors stay hot around the clock. Loaves sit in identical, unbroken rows along wooden racks. The doorway southeast leads back to Market Square.",
      "lookText": "Sweet yeast and toasted sugar spill onto the northwest cobblestones from brick ovens that tick as if cooling, though their iron doors stay hot around the clock. Market Square is southeast.",
      "ambience": "The oven ticks as it cools, although it never cools.",
      "keywords": [
        "bakery"
      ],
      "objects": [
        "bakery-oven",
        "baker",
        "bakery-shelves"
      ],
      "exits": [
        {
          "to": "market",
          "label": "southeast",
          "keywords": [
            "southeast",
            "market square"
          ],
          "description": "The way southeast leads to Market Square."
        }
      ],
      "map": {
        "x": 19,
        "y": 7
      },
      "mobs": []
    },
    {
      "id": "street-west",
      "name": "Main Street West",
      "description": "You are on the main street passing through the City of Midgaard toward the West Gate. Stone arches to the south open onto the Midgaard Fighting Arena, and the market square lies east.",
      "lookText": "Main Street runs east to the market and west toward the West Gate. The Midgaard Fighting Arena is south.",
      "ambience": "Warm bread on one side and hammering on the other.",
      "keywords": [
        "main street",
        "street",
        "west street"
      ],
      "objects": [
        "street-cobbles"
      ],
      "exits": [
        {
          "to": "market",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see the market square."
        },
        {
          "to": "street-west-end",
          "label": "west",
          "keywords": [
            "west",
            "west end",
            "end of main street"
          ],
          "description": "You see Main Street, by the West Gate."
        },
        {
          "to": "midgaard-arena",
          "label": "south",
          "keywords": [
            "south",
            "arena",
            "pit",
            "fighting"
          ],
          "description": "Stone arches open south into the sunken sands of the Midgaard Fighting Arena."
        }
      ],
      "map": {
        "x": 19,
        "y": 8
      },
      "mobs": []
    },
    {
      "id": "street-west-end",
      "name": "Main Street, by the West Gate",
      "description": "You are at the end of the main street of Midgaard. The street continues east towards the market square. A low door with a lantern over it is to the south, and to the west is the city gate.",
      "lookText": "Main Street runs east. The Grubby Inn is south, and the west gate stands open.",
      "ambience": "The lantern over the low door is lit, at every hour.",
      "keywords": [
        "west end",
        "end of main street"
      ],
      "objects": [
        "gate-lamp"
      ],
      "exits": [
        {
          "to": "street-west",
          "label": "east",
          "keywords": [
            "east",
            "main street",
            "street"
          ],
          "description": "You see Main Street West."
        },
        {
          "to": "grubby-inn",
          "label": "south",
          "keywords": [
            "south",
            "grubby inn",
            "tavern"
          ],
          "description": "You see the Grubby Inn."
        },
        {
          "to": "west-gate",
          "label": "west",
          "keywords": [
            "west",
            "west gate",
            "gate"
          ],
          "description": "The gate stands open on the fields."
        }
      ],
      "map": {
        "x": 18,
        "y": 8
      },
      "mobs": []
    },
    {
      "id": "grubby-inn",
      "name": "The Grubby Inn",
      "description": "You are inside the old Grubby Inn. This place has not been cleaned for several decades; vile smells make you dizzy. A curtain to the south hangs over a back room.",
      "lookText": "A dirty room and dirtier tables. Somebody old sits in the corner. Main Street is north, and a curtain hangs over the back room to the south.",
      "ambience": "Nobody here is talking, and they all stopped when you came in.",
      "keywords": [
        "grubby inn",
        "tavern"
      ],
      "objects": [
        "old-warden",
        "innkeeper",
        "grubby-tables"
      ],
      "exits": [
        {
          "to": "street-west-end",
          "label": "north",
          "keywords": [
            "north",
            "west end",
            "end of main street"
          ],
          "description": "You see Main Street, by the West Gate."
        },
        {
          "to": "grubby-back",
          "label": "south",
          "keywords": [
            "south",
            "curtain",
            "back room",
            "back"
          ],
          "description": "Behind the curtain is a back room, and it is darker."
        }
      ],
      "map": {
        "x": 18,
        "y": 9
      },
      "mobs": []
    },
    {
      "id": "grubby-back",
      "name": "The Back Room of the Grubby Inn",
      "description": "Barrels stand along the walls of a low back room. In the middle of the floor, where no barrel has been put, is a heavy trapdoor leading down. The bar is north, through the curtain.",
      "lookText": "Barrels, and a trapdoor going down in the floor. The bar is north.",
      "ambience": "Something knocks under the floor, three times and politely.",
      "keywords": [
        "back room"
      ],
      "objects": [
        "inn-barrels",
        "inn-trapdoor"
      ],
      "exits": [
        {
          "to": "grubby-inn",
          "label": "north",
          "keywords": [
            "north",
            "curtain",
            "bar",
            "inn",
            "out"
          ],
          "description": "You see the Grubby Inn."
        },
        {
          "to": "grubby-cellar",
          "label": "down",
          "keywords": [
            "down",
            "trapdoor",
            "hatch",
            "cellar",
            "descend"
          ],
          "easy": true,
          "description": "Steps go down into a cellar. The sewers beyond are for levels 7 to 10.",
          "requires": [
            {
              "kind": "objectState",
              "id": "inn-trapdoor.open",
              "op": "==",
              "value": true,
              "message": "The trapdoor is shut."
            }
          ]
        }
      ],
      "map": {
        "x": 18,
        "y": 10
      },
      "mobs": []
    },
    {
      "id": "grubby-cellar",
      "name": "Filthy's Cellar",
      "description": "You are in a brick cellar under the inn. The south wall was bricked up once, and has since been taken down from the other side, with the bricks in a neat stack. A sewer pipe runs on south through the gap. Steps go up to the trapdoor.",
      "lookText": "A cellar, a neat stack of bricks, and a gap in the south wall that opens on the sewers. Steps go up.",
      "ambience": "The air from the gap is cold and wet, and it comes and goes like breath.",
      "keywords": [
        "cellar"
      ],
      "objects": [
        "cellar-bricks"
      ],
      "exits": [
        {
          "to": "grubby-back",
          "label": "up",
          "keywords": [
            "up",
            "steps",
            "trapdoor",
            "back room"
          ],
          "easy": true,
          "description": "Steps go up to the back room of the inn."
        },
        {
          "to": "sewer-mud",
          "label": "south",
          "keywords": [
            "south",
            "gap",
            "sewer",
            "sewers",
            "pipe"
          ],
          "description": "Through the gap is a muddy sewer pipe. The sewers are for levels 7 to 10."
        }
      ],
      "map": {
        "x": 19,
        "y": 11
      },
      "mobs": []
    },
    {
      "id": "west-gate",
      "name": "Outside the West Gate",
      "description": "You are just outside the west gate of Midgaard, where two small towers are built into the city wall. To the west, a dusty road leads past a ruined stone gatehouse toward the forest of Haon-Dor. Main Street lies through the gate to the east.",
      "lookText": "The gate is east. West runs the road past the ruined watchtower gatehouse toward the dark line of the forest.",
      "ambience": "Wind comes over the fields, with a smell of pine and something older.",
      "keywords": [
        "west gate",
        "gate"
      ],
      "objects": [
        "west-guard",
        "west-wall"
      ],
      "exits": [
        {
          "to": "street-west-end",
          "label": "east",
          "keywords": [
            "east",
            "west end",
            "end of main street"
          ],
          "description": "Through the gate you see Main Street."
        },
        {
          "to": "gatehouse",
          "label": "west",
          "keywords": [
            "west",
            "gatehouse",
            "watchtower",
            "tower",
            "road",
            "forest"
          ],
          "description": "A dusty road leads west to the ruined watchtower gatehouse before the forest of Haon-Dor. Levels 1 to 5."
        }
      ],
      "map": {
        "x": 17,
        "y": 8
      },
      "mobs": []
    },
    {
      "id": "street-east",
      "name": "Main Street East",
      "description": "You are on the main street crossing through town toward the East Gate. To the north is the general store, a reeking alley south leads to the city dump, and the market place lies west. Set into the cobblestones, a heavy iron drain grate opens down into the Weeping Warrens.",
      "lookText": "The general store is north, the city dump is south, and an iron drain grate leads down. Main Street runs west to the market and east toward the gate.",
      "ambience": "Water runs somewhere under the cobbles, deeper than a drain should go.",
      "keywords": [
        "east street"
      ],
      "objects": [
        "street-drain"
      ],
      "exits": [
        {
          "to": "market",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see the market square."
        },
        {
          "to": "street-east-end",
          "label": "east",
          "keywords": [
            "east",
            "east end"
          ],
          "description": "You see Main Street, by the East Gate."
        },
        {
          "to": "dump",
          "label": "south",
          "keywords": [
            "south",
            "dump",
            "alley",
            "refuse"
          ],
          "description": "A narrow alley leads south into the city dump."
        },
        {
          "to": "war-01",
          "label": "down",
          "keywords": [
            "down",
            "grate",
            "drain",
            "warrens",
            "weeping warrens"
          ],
          "easy": true,
          "description": "An iron ladder descends through the street grate into the Weeping Warrens. Levels 3 to 10."
        }
      ],
      "map": {
        "x": 21,
        "y": 8
      },
      "mobs": []
    },
    {
      "id": "street-east-end",
      "name": "Main Street, by the East Gate",
      "description": "The main street. To the north is the weapon shop, and along the far side a door has been nailed shut. To the east you leave town and to the west the street leads to the market square.",
      "lookText": "The weapon shop is north. Main Street runs west, and the east gate is ahead.",
      "ambience": "Steel on steel, three blows and a pause.",
      "keywords": [
        "east end"
      ],
      "objects": [
        "swordsmen-door"
      ],
      "exits": [
        {
          "to": "street-east",
          "label": "west",
          "keywords": [
            "west",
            "east street"
          ],
          "description": "You see Main Street East."
        },
        {
          "to": "east-gate",
          "label": "east",
          "keywords": [
            "east",
            "east gate",
            "gate"
          ],
          "description": "The gate stands open on the plains."
        }
      ],
      "map": {
        "x": 22,
        "y": 8
      },
      "mobs": []
    },
    {
      "id": "east-gate",
      "name": "Outside the East Gate",
      "description": "You are just outside the east gate of Midgaard, where two small towers are built into the city wall. A wide road runs east toward the plains of Miden'Nir. Main Street lies through the gate to the west.",
      "lookText": "The gate is west. The road runs east over open country.",
      "ambience": "Far off, a thin line of smoke goes straight up and then stops, as if cut.",
      "keywords": [
        "east gate",
        "gate"
      ],
      "objects": [
        "east-guard",
        "east-wall"
      ],
      "exits": [
        {
          "to": "street-east-end",
          "label": "west",
          "keywords": [
            "west",
            "east end"
          ],
          "description": "Through the gate you see Main Street."
        },
        {
          "to": "plains-cross",
          "label": "east",
          "keywords": [
            "east",
            "crossroads",
            "plains"
          ],
          "description": "A wide road runs east over the plains to a crossroads."
        }
      ],
      "map": {
        "x": 23,
        "y": 8
      },
      "mobs": []
    },
    {
      "id": "training-yard",
      "name": "The Training Yard",
      "description": "The common square is fenced off and spread with pale, freshly raked sand, though no rake rests against any post. Oak practice posts stand in neat rows, every one hacked thin at the exact same neck height. An animal pen opens to the west, the Watch Barracks lie to the east, and the market square is north.",
      "lookText": "The common square is fenced off and spread with pale, freshly raked sand, though no rake rests against any post.",
      "ambience": "The sand is freshly raked. There is no rake.",
      "keywords": [
        "training yard",
        "yard",
        "common square",
        "sand"
      ],
      "objects": [
        "trainer",
        "practice-posts",
        "yard-notice"
      ],
      "mobs": [
        "straw-dummy",
        "watch-recruit",
        "watch-recruit~2"
      ],
      "exits": [
        {
          "to": "market",
          "label": "north",
          "keywords": [
            "north",
            "market",
            "market square",
            "back",
            "out"
          ],
          "description": "You see the market square."
        },
        {
          "to": "training-pen",
          "label": "west",
          "keywords": [
            "west",
            "pen",
            "animal pen"
          ],
          "description": "A low gate stands open on an animal pen."
        },
        {
          "to": "training-barracks",
          "label": "east",
          "keywords": [
            "east",
            "watch barracks"
          ],
          "description": "The way east leads to the Watch Barracks."
        }
      ],
      "map": {
        "x": 20,
        "y": 9
      }
    },
    {
      "id": "training-pen",
      "name": "The Animal Pen",
      "description": "Muddy earth churns around a green-scummed stone trough where a single white feather circles without a breeze. Beyond the low gate, an angry goose hisses flat-necked while a rib-thin stray dog guards the water's edge. The training yard lies back to the east, and the grain store is south.",
      "lookText": "Muddy earth churns around a green-scummed stone trough where a single white feather circles without a breeze.",
      "ambience": "Something hisses, and means it.",
      "keywords": [
        "pen",
        "animal pen",
        "mud"
      ],
      "objects": [
        "pen-trough"
      ],
      "mobs": [
        "angry-goose",
        "stray-dog"
      ],
      "exits": [
        {
          "to": "training-yard",
          "label": "east",
          "keywords": [
            "east",
            "yard",
            "training yard",
            "back",
            "out"
          ],
          "description": "You see the training yard."
        },
        {
          "to": "training-store",
          "label": "south",
          "keywords": [
            "south",
            "grain store"
          ],
          "description": "The way south leads to the Grain Store."
        }
      ],
      "map": {
        "x": 22,
        "y": 9
      }
    },
    {
      "id": "training-store",
      "name": "The Grain Store",
      "description": "Dust and warm, dry barley hang thick beneath low rafters, where split sacks spill pale grain across the boards. Small feet skitter along an overhead beam and freeze the instant you look up, while a plate-broad beetle braces its legs in the spill. The animal pen is north.",
      "lookText": "Dust and warm, dry barley hang thick beneath low rafters, where split sacks spill pale grain across the boards.",
      "ambience": "Small feet run along a beam and stop when you look up.",
      "keywords": [
        "store",
        "grain store",
        "barley"
      ],
      "objects": [
        "grain-sacks"
      ],
      "mobs": [
        "grain-rat",
        "barley-beetle"
      ],
      "exits": [
        {
          "to": "training-pen",
          "label": "north",
          "keywords": [
            "north",
            "animal pen"
          ],
          "description": "The way north leads to the Animal Pen."
        }
      ],
      "map": {
        "x": 22,
        "y": 10
      }
    },
    {
      "id": "training-barracks",
      "name": "The Watch Barracks",
      "description": "Rows of narrow iron cots stand neatly made beneath racks of blunted ashwood pikes and dented kite shields. A ledger sits open on the duty desk, its ink fresh despite the dust on the windowsill. The training yard opens west back outside.",
      "lookText": "Rows of narrow iron cots stand neatly made beneath racks of blunted ashwood pikes and dented kite shields. The training yard is west.",
      "keywords": [
        "watch barracks"
      ],
      "objects": [
        "training-locker",
        "watch-roster",
        "rest-bench"
      ],
      "mobs": [
        "watch-shieldbearer",
        "watch-pikeman"
      ],
      "exits": [
        {
          "to": "training-yard",
          "label": "west",
          "keywords": [
            "west",
            "training yard"
          ],
          "description": "The way west leads to the Training Yard."
        }
      ],
      "map": {
        "x": 23,
        "y": 9
      }
    },
    {
      "id": "dump",
      "name": "The Dump",
      "description": "The dump, shifted to the southeastern edge of the city where Midgaard drops its refuse. Through the garbage you can see a large junction of pipes leading down into the sewer system. North lies Main Street East.",
      "lookText": "Heaps of what the city did not want, a sewer grate leading down in the ground, and Main Street East north.",
      "ambience": "A heap settles. Water drips somewhere beneath the pipes.",
      "keywords": [
        "dump",
        "refuse"
      ],
      "objects": [
        "gleaner",
        "refuse-heap",
        "sewer-grate"
      ],
      "exits": [
        {
          "to": "street-east",
          "label": "north",
          "keywords": [
            "north",
            "street",
            "main street"
          ],
          "description": "You see Main Street East."
        },
        {
          "to": "sewer-junction",
          "label": "down",
          "keywords": [
            "down",
            "junction",
            "pipes"
          ],
          "easy": true,
          "description": "Rungs go down into the dark, through the garbage."
        }
      ],
      "map": {
        "x": 21,
        "y": 10
      },
      "mobs": []
    },
    {
      "id": "midgaard-arena",
      "name": "The Midgaard Fighting Arena",
      "terrain": "ruins",
      "sheltered": false,
      "noWander": true,
      "description": "A sunken oval pit of raked pale sand sits in the southwestern quarter of Midgaard, ringed by weathered limestone tiers and a heavy iron challenger's gate. A brass Arena Bell hangs beside the sand — pull it to face five progressively harder, level-matched waves with no rest between rounds for arena loot. Stone arches north lead back out to Main Street.",
      "lookText": "A sunken sand-floored fighting arena ringed by limestone tiers and a brass challenger's bell. Main Street is north.",
      "ambience": "Spectators murmur from the upper tiers, waiting for the brass bell to ring.",
      "keywords": [
        "arena",
        "pit",
        "fighting",
        "colosseum"
      ],
      "objects": [
        "arena-bell",
        "arena-board"
      ],
      "exits": [
        {
          "to": "street-west",
          "label": "north",
          "keywords": [
            "north",
            "street",
            "main street",
            "out"
          ],
          "description": "Main Street lies back to the north."
        }
      ],
      "map": {
        "x": 19,
        "y": 10
      },
      "mobs": []
    }
  ],
  "objects": [
    {
      "id": "fountain",
      "restful": 2,
      "name": "Large Fountain",
      "shortName": "fountain",
      "description": "It is a well crafted fountain, carved from a single piece of very beautiful white marble shot through with electric blue streaks that look almost like lightning dancing along the sides of the fountain. It seems to be enchanted in some manner, as the water level seems to never lower.",
      "keywords": [
        "fountain",
        "water",
        "marble",
        "blue",
        "streaked"
      ],
      "actions": [
        "examine",
        "drink",
        "listen",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "drink": "You drink from your cupped hands. The water is cold and clean, and the level does not drop.",
        "listen": "The water bubbles merrily. It is the same few notes, over and over, in the same order.",
        "search": "You trail a hand through the basin. There is nothing in it but water."
      }
    },
    {
      "id": "notice-board",
      "name": "Notice Board",
      "shortName": "board",
      "description": "FOR NEW ARRIVALS. You have no cards yet, so hit things. What you kill leaves a miniature: offer it on the altar in the temple, or you learn nothing. Now and then a kill leaves a card. Number cards are used once, for good. A king, a queen and a jack can be SLOTTED, one of each, and do nothing until you LOCK them. Then they bring skills, and it takes an unlock to get one out. You begin with one unlock and gain one every ten levels. HELP ROYAL CARDS says more, and HELP START says the rest. Below that, in another hand: \"It was me. I wrote this. I do not remember arriving.\"",
      "keywords": [
        "notice board",
        "board",
        "notice",
        "notices",
        "sign"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "temple-steps",
      "name": "Marble Steps",
      "shortName": "steps",
      "description": "Huge marble steps lead up to the temple gate, which stands open.",
      "keywords": [
        "steps",
        "stairs",
        "marble steps"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "grunting-boar",
      "name": "Grunting Boar Inn",
      "shortName": "inn",
      "description": "You see the good old Grunting Boar Inn. The door is on the latch.",
      "keywords": [
        "inn",
        "grunting boar",
        "boar",
        "grunting"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "No voices, no cups, and one pen, scratching."
      }
    },
    {
      "id": "market-square",
      "name": "Market Square",
      "shortName": "market",
      "description": "You see the Market Square, the center of Midgaard. Something large stands in the middle of it.",
      "keywords": [
        "market",
        "market square"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "wall-paintings",
      "name": "Wall Paintings",
      "shortName": "paintings",
      "description": "The paintings are numerous in style and quality. But, they all have the same surreal quality that tugs at the mind to become lost in their depth and detail. Several of the peasants have one finger too many.",
      "keywords": [
        "paintings",
        "painting",
        "wall",
        "ancient",
        "gods",
        "giants",
        "peasants"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "temple-gate",
      "name": "Temple Gate",
      "shortName": "gate",
      "description": "The grand temple gate stands open above the huge mound upon which the temple is built.",
      "keywords": [
        "gate",
        "temple gate"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "refusals": {
        "attack": "The gate has stood longer than the city. Your blows ring on it and leave nothing behind."
      }
    },
    {
      "id": "altar",
      "name": "Marble Altar",
      "shortName": "altar",
      "description": "Even though the altar is more than ten feet long it appears to be made from a single block of white marble. Small shapes are worn into the top, as if many little things had been left on it.",
      "keywords": [
        "altar",
        "marble",
        "block"
      ],
      "actions": [
        "examine",
        "listen",
        "offer"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "You lay an ear to the marble. Deep inside, something hums, and it is the hum under the fountain."
      }
    },
    {
      "id": "odin-statue",
      "name": "Statue of Odin",
      "shortName": "statue",
      "description": "The statue represents the one-eyed Odin sitting on his throne. He has long, gray hair and beard and a strict look on his face. On top of the throne, just above his shoulders, his two ravens Hugin and Munin are sitting and at his feet are his wolves Gere and Freke.",
      "keywords": [
        "statue",
        "odin",
        "king",
        "god",
        "throne",
        "ravens",
        "wolves"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "back-door",
      "name": "Back Door",
      "shortName": "door",
      "description": "A plain door at the back of the temple, toward the countryside. It is bricked up from the outside.",
      "keywords": [
        "door",
        "back door",
        "north",
        "countryside"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "refusals": {
        "attack": "You put your shoulder to it. It does not even rattle.",
        "move": "The back door of the temple is bricked up from the outside.",
        "open": "The door opens on fresh brick."
      },
      "responses": {
        "knock": "You knock. Brick answers, flat and close."
      }
    },
    {
      "id": "portal-arches",
      "name": "Standing Arches",
      "shortName": "arches",
      "description": "Plain stone arches, each holding a view of somewhere far off. You can step through any of them. None of them brings you back: RECALL does that, to the fountain.",
      "keywords": [
        "arches",
        "arch",
        "standing arches",
        "portals",
        "portal"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "portal-plate",
      "name": "Brass Plate",
      "shortName": "plate",
      "description": "TRAINING YARD, 2 to 3. WESTERN MARCHES, 1 to 5. HAON-DOR, 3 to 6. PLAINS, 5 to 8. SEWERS, 7 to 10. ORCS, 9 to 12. MINES, 11 to 14. DWARVES, 13 to 16. DESERT, 15 to 18. DROW, 17 to 20. SALTREACH, 5 to 8. GNOMES, 5 to 8. YLSRIM, 7 to 10. BLIZZARD PASS, 9 to 12. ELEMENTAL CANYON, 11 to 14. REDFERNE, 13 to 16. SORCERER, 15 to 18. MAHN-TOR, 17 to 20.",
      "keywords": [
        "plate",
        "brass plate",
        "brass",
        "names"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "inn-furniture",
      "name": "Functional Furniture",
      "shortName": "furniture",
      "description": "Two benches, a table and a row of pegs with no coats on them. All of it is simple, and all of it works.",
      "keywords": [
        "furniture",
        "benches",
        "table",
        "pegs"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "inn-staircase",
      "name": "Small Staircase",
      "shortName": "staircase",
      "description": "A small wooden staircase climbs cleanly up to the reception landing above.",
      "keywords": [
        "staircase",
        "stairs",
        "reception",
        "up"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "One floorboard creaks softly on the landing above."
      }
    },
    {
      "id": "inn-register",
      "name": "Guest Register",
      "shortName": "register",
      "description": "A thick leather-bound ledger lies open on the scarred oak desk beside a tarnished brass bell. Columns of weathered ink record travellers from years ago; the last neat entry reads: \"Room 4 — paid in copper, left before dawn.\"",
      "keywords": [
        "register",
        "ledger",
        "book",
        "desk",
        "bell"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "inn-doors",
      "name": "Numbered Guest Doors",
      "shortName": "doors",
      "description": "Four narrow pine doors line the upper corridor, each marked with a faded brass numeral. Every latch is bolted shut from inside or sealed with dust.",
      "keywords": [
        "doors",
        "door",
        "rooms",
        "corridor",
        "guest rooms"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Nothing moves behind the bolted pine doors—only the quiet settling of old timber."
      }
    },
    {
      "id": "carved-bar",
      "name": "Carved Bar",
      "shortName": "bar",
      "description": "Old archaic writing, carvings and symbols cover its top. Although it is very hard to understand, you think it looks a lot like beer, poems about beer, and small beer-mugs.",
      "keywords": [
        "bar",
        "writing",
        "carvings",
        "carving",
        "symbols",
        "poems"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "bar-sign",
      "name": "Small Sign",
      "shortName": "sign",
      "description": "The sign reads: \"Free instructions provided by the Grunting Boar Inn.\" The instructions are to buy something from the bartender. There is no bartender. The one person here is drawing a map of the room.",
      "keywords": [
        "sign",
        "letters",
        "instructions"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "bar-fireplace",
      "name": "Fireplace",
      "shortName": "fireplace",
      "description": "A good fire, built into the western wall. There is no woodpile, and no ash under the grate.",
      "keywords": [
        "fireplace",
        "fire",
        "hearth"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Crackle, crackle, pop. Crackle, crackle, pop."
      }
    },
    {
      "id": "weapon-racks",
      "name": "Racks of Weapons",
      "shortName": "racks",
      "description": "A tag on each gives its level and its price. One hook is empty, and has a tag with your name on it and no price.",
      "keywords": [
        "racks",
        "rack",
        "weapons",
        "ceiling",
        "blades"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "store-shelves",
      "name": "Small Note",
      "shortName": "note",
      "description": "The note reads: LIST shows what is in the store. BUY an item. VALUE, and the shopkeeper will (free of charge) tell how much they will pay for your item. SELL an item.",
      "keywords": [
        "note",
        "shelves",
        "shelf",
        "counter",
        "ticking"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Something on a high shelf is ticking. You cannot find it, and it does not hurry."
      }
    },
    {
      "id": "armory-displays",
      "name": "Suits of Armor",
      "shortName": "suits",
      "description": "A card on the largest reads: WE DON'T GIVE CREDIT; WE DON'T EXPECT TO RECEIVE CREDIT! NO HAGGLING.",
      "keywords": [
        "suits",
        "armor display",
        "helmets",
        "displays",
        "walls"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "bakery-oven",
      "name": "Brick Oven",
      "shortName": "oven",
      "description": "A brick oven with an iron door, too warm to touch. The ashes under it are cold.",
      "keywords": [
        "oven",
        "brick oven",
        "stove"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Tick. Tick. It is the sound of something cooling, and it has not cooled in all the time you have known it."
      }
    },
    {
      "id": "bakery-shelves",
      "name": "Shelves of Bread",
      "shortName": "shelves",
      "description": "Every loaf has the same crack in the crust, in the same place. They are still delicious.",
      "keywords": [
        "shelves",
        "bread",
        "danish",
        "pastry",
        "loaves"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Crust crackling as it settles. Behind the shelves the oven ticks, and ticks."
      }
    },
    {
      "id": "street-cobbles",
      "name": "Cobbles",
      "shortName": "cobbles",
      "description": "The stones are worn in two lines by cart wheels. There are no carts, and the lines are fresh.",
      "keywords": [
        "cobbles",
        "street",
        "stones"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "gate-lamp",
      "name": "Lantern",
      "shortName": "lantern",
      "description": "A green glass lantern. The flame leans toward the gate, against the wind.",
      "keywords": [
        "lantern",
        "lamp",
        "light"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "It hums, as the fountain does."
      }
    },
    {
      "id": "grubby-tables",
      "name": "Grubby Tables",
      "shortName": "tables",
      "description": "Names have been cut into every board. A good many of them are cut twice, by different hands, with different dates of death.",
      "keywords": [
        "tables",
        "table",
        "benches"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "inn-barrels",
      "name": "Barrels",
      "shortName": "barrels",
      "description": "A dozen barrels of the same beer. Each is marked with a year, and none of the years has happened.",
      "keywords": [
        "barrels",
        "barrel",
        "beer"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "The beer is moving a little, as if somebody had just set it down."
      }
    },
    {
      "id": "inn-trapdoor",
      "name": "Heavy Trapdoor",
      "shortName": "trapdoor",
      "description": "A trapdoor of thick oak with an iron ring. The bolt is on this side, and somebody has oiled it.",
      "keywords": [
        "trapdoor",
        "hatch",
        "ring",
        "floor"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "listen"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Knock, knock, knock. Then it waits for you to answer."
      }
    },
    {
      "id": "cellar-bricks",
      "name": "Stack of Bricks",
      "shortName": "bricks",
      "description": "Every brick of the old wall, cleaned and stacked by size. Whoever did it was in no hurry.",
      "keywords": [
        "bricks",
        "brick",
        "stack",
        "wall",
        "gap"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Water drips in the pipe beyond."
      }
    },
    {
      "id": "west-wall",
      "name": "City Wall",
      "shortName": "wall",
      "description": "It is built from large gray rocks that have been fastened to each other with some kind of mortar. It is far too high to climb.",
      "keywords": [
        "wall",
        "city wall",
        "towers",
        "tower",
        "footbridge"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "street-drain",
      "name": "Street Drain",
      "shortName": "drain",
      "description": "An iron grating, too narrow for anything but a hand. Warm air comes up through it.",
      "keywords": [
        "drain",
        "grating",
        "water"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Water, a long way down, and under it a voice reading out numbers."
      }
    },
    {
      "id": "swordsmen-door",
      "name": "Nailed Door",
      "shortName": "door",
      "description": "Crossed swords are carved over it, and somebody has chiselled out the name of the guild. The nails were driven in from the inside.",
      "keywords": [
        "door",
        "nailed door",
        "south",
        "nails"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "refusals": {
        "attack": "Somebody used a great many nails, and long ones. It will not give.",
        "move": "The door is nailed shut, from the inside.",
        "open": "The nails hold."
      },
      "responses": {
        "knock": "You knock. The lunge-and-step inside stops, and nobody comes. Then it starts again.",
        "listen": "Feet on sand. Lunge, step, lunge. They do not get tired."
      }
    },
    {
      "id": "east-wall",
      "name": "City Wall",
      "shortName": "wall",
      "description": "It is built from large gray rocks that have been fastened to each other with some kind of mortar. On this side, something has sharpened its claws on it, higher than you can reach.",
      "keywords": [
        "wall",
        "city wall",
        "towers",
        "tower",
        "footbridge"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "practice-posts",
      "name": "Practice Posts",
      "shortName": "posts",
      "description": "Oak posts, cut by so many blades that they have waists. The newest cuts are still pale.",
      "keywords": [
        "posts",
        "post",
        "practice posts",
        "oak"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "yard-notice",
      "name": "Painted Notice",
      "shortName": "notice",
      "description": "A painted board: \"NEW ARMS TRAIN HERE. Nothing in this yard strikes first. Take one at a time, and rest between. Do not walk the graveyard road until you have your second level.\"",
      "keywords": [
        "notice",
        "board",
        "painted notice",
        "sign"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "pen-trough",
      "name": "Stone Trough",
      "shortName": "trough",
      "description": "A stone trough with a hand of green water in it, and one white feather going slowly round.",
      "keywords": [
        "trough",
        "stone trough",
        "feather"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Water laps once at the stone. Something near by hisses, and means it."
      }
    },
    {
      "id": "grain-sacks",
      "name": "Grain Sacks",
      "shortName": "sacks",
      "description": "Barley, or it was. The sacks have been opened from the bottom by something patient.",
      "keywords": [
        "sacks",
        "sack",
        "grain sacks"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "training-locker",
      "name": "Quartermaster's Footlocker",
      "shortName": "footlocker",
      "description": "An iron-banded footlocker. The brass lockplate is stamped BATCH // 10023-QM underneath.",
      "keywords": [
        "footlocker",
        "locker",
        "chest",
        "lockplate"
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
        "hp": 12
      },
      "hp": 12,
      "difficulty": "easy",
      "breakDifficulty": "average",
      "contents": [
        "heavy-purse"
      ]
    },
    {
      "id": "watch-roster",
      "name": "Watch Duty Roster",
      "shortName": "roster",
      "description": "The patrol logs repeat the same three names and never go past March 1961. A brittle newspaper clipping is folded in behind them.",
      "keywords": [
        "roster",
        "duty",
        "clipping",
        "newspaper",
        "board",
        "ledger"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "rest-bench",
      "name": "Stone Rest Bench",
      "shortName": "bench",
      "description": "A stone bench worn smooth. A good place to get your breath back.",
      "keywords": [
        "bench",
        "stone",
        "rest"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "restful": 2
    },
    {
      "id": "refuse-heap",
      "name": "Heap of Refuse",
      "shortName": "heap",
      "description": "Broken crockery, bent nails, one good boot. On top lies a monocle with a cracked lens, and when you look again it does not.",
      "keywords": [
        "heap",
        "heaps",
        "refuse",
        "rubbish",
        "garbage",
        "trash"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "You turn over a good deal of it. Everything in here has been thrown away twice."
      }
    },
    {
      "id": "sewer-grate",
      "name": "Iron Grate",
      "shortName": "grate",
      "description": "A round iron grate, as wide as a cart, pushed to one side. Rungs go down into the dark.",
      "keywords": [
        "grate",
        "grating",
        "iron grate",
        "sewer",
        "down"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Dripping, and a slow dragging that keeps time with it."
      },
      "refusals": {
        "attack": "Iron as thick as your thumb, set in stone. You would break first."
      }
    },
    {
      "id": "arena-bell",
      "name": "Brass Arena Bell",
      "shortName": "bell",
      "description": "A heavy brass pit-bell bolted to a scarred oak post. Pull the bell rope to begin a five-wave, level-matched gauntlet with no rest between waves.",
      "keywords": [
        "bell",
        "rope",
        "arena bell",
        "gong"
      ],
      "actions": [
        "examine",
        "pull"
      ],
      "fixed": true
    },
    {
      "id": "arena-board",
      "name": "Arena Rules Plaque",
      "shortName": "plaque",
      "description": "Chiseled into weathered limestone: \"FIVE WAVES — NO REST. Wave 1 starts below your level; Wave 5 rises above it. Survive all five to claim arena champion loot.\"",
      "keywords": [
        "plaque",
        "board",
        "rules",
        "sign"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    }
  ]
};
