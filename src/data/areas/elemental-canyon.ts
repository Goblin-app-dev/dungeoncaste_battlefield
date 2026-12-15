import type { Area } from '../../models/types';
import { canyonChamberObjects, canyonChamberRooms } from './elemental-canyon-chambers';

/** The canyon, its four wings and the caldera, as the Area 12 (Elemental Canyon) design document lays them out. */
export const elementalCanyon: Area = {
  "title": "Elemental Canyon",
  "terrain": "canyon",
  "levels": [
    11,
    16
  ],
  "way": "by the orc barrier",
  "level": 12,
  "rooms": [
    {
      "id": "elemental-canyon-9201",
      "name": "A Mountain Path",
      "description": "A steep gravel switchback climbs jagged scree eastward from orc-barrier, bordered by jagged limestone ribs that funnel cold canyon winds. Loose pebbles clatter down the dry ravine with every step as the scent of scorched mineral dust drifts from the heights above.",
      "lookText": "A steep gravel switchback climbs jagged scree eastward from orc-barrier, bordered by jagged limestone ribs that funnel cold canyon winds.",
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
          "to": "orc-barrier",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The rocky trail descends back out to the charred posts of the orc barrier."
        },
        {
          "to": "elemental-canyon-9202",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        }
      ],
      "map": {
        "x": 75,
        "y": 10
      }
    },
    {
      "id": "elemental-canyon-9202",
      "name": "The Winding Ledge",
      "description": "Narrow, wind-scraped shelf hugs the sheer cliffside above a dizzying drop into the basin. Thin air carries a sharp tang of sulfur mingled with biting frost, coating the pale rock with treacherous dusting.",
      "lookText": "Narrow, wind-scraped shelf hugs the sheer cliffside above a dizzying drop into the basin.",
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
          "to": "elemental-canyon-9201",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        },
        {
          "to": "elemental-canyon-9203",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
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
      "name": "The Mountainside Tombs",
      "description": "Weathered stone cairns stand silent in the cold shadow of the mountain peak, surrounding centuries of dry, exposed skeletal remains. A weathered vendor leans against a stack of crates, his brass counter scale glinting dully under the pale mountain sky.",
      "lookText": "Weathered stone cairns stand silent in the cold shadow of the mountain peak, surrounding centuries of dry, exposed skeletal remains.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "mountainside",
        "tombs"
      ],
      "objects": [
        "elixir-vendor"
      ],
      "mobs": [
        "elemental-canyon-9201~3"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9202",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        },
        {
          "to": "elemental-canyon-9204",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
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
      "name": "Blind Cyclops Curve",
      "description": "The ascending track bends sharply around a looming overhang of crumbly shale, choking the path down to a single file. Heavy, guttural breathing echoes off the close canyon walls as iron-studded timber scrapes the grit.",
      "lookText": "The ascending track bends sharply around a looming overhang of crumbly shale, choking the path down to a single file.",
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
          "to": "elemental-canyon-9203",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        },
        {
          "to": "elemental-canyon-9205",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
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
      "name": "The Vista",
      "description": "A sweeping stone precipice opens up an unobstructed panorama of the vast canyon basin sprawling beneath churning multicolored vapor clouds. Down below, fiery glows, bubbling green channels, dark cavern mouths, and wind-whipped plateaus demarcate four elemental territories.",
      "lookText": "A sweeping stone precipice opens up an unobstructed panorama of the vast canyon basin sprawling beneath churning multicolored vapor clouds.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "vista"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "elemental-canyon-9204",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        },
        {
          "to": "elemental-canyon-9206",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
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
      "description": "Carved deep into granite bedrock, this sheltered wind-break holds a glowing surveyor's iron brazier that radiates restorative warmth. The howling winds of the canyon soften here to a gentle whisper, providing total safety from roaming beasts.",
      "lookText": "Carved deep into granite bedrock, this sheltered wind-break holds a glowing surveyor's iron brazier that radiates restorative warmth.",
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
      "name": "The Entrance to Elemental Canyon",
      "description": "Immense sandstone pillars flank the descending mouth where the mountain trail spills onto the canyon basin floor. The air thickens noticeably, vibrating with competing currents of dry desert heat and bitter frost.",
      "lookText": "Immense sandstone pillars flank the descending mouth where the mountain trail spills onto the canyon basin floor.",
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
          "to": "elemental-canyon-9206",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        },
        {
          "to": "elemental-canyon-9209",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 80,
        "y": 9
      }
    },
    {
      "id": "elemental-canyon-9209",
      "name": "The Elemental Gateway",
      "description": "A grand four-way junction marked by fractured stone archways worn smooth by relentless cross-winds. Churned colored dust marks intersecting trails leading into the elemental quarters of the basin.",
      "lookText": "A grand four-way junction marked by fractured stone archways worn smooth by relentless cross-winds.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "elemental",
        "gateway"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9204~2",
        "elemental-canyon-9232",
        "elemental-canyon-9205~2"
      ],
      "exits": [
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
          "to": "elemental-canyon-9212",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 80,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9208",
      "name": "The Basalt Threshold",
      "description": "Dark basalt flagging underfoot bears spiderweb fissures glowing with subterranean magma heat. The air smells sharply of brimstone, shimmering in thermal waves that blur the western horizon.",
      "lookText": "Dark basalt flagging underfoot bears spiderweb fissures glowing with subterranean magma heat.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203",
        "elemental-canyon-9232~2"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9209",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9211",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 79,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9210",
      "name": "The Lodestone Verge",
      "description": "Dark, iron-flecked sands crunch underfoot, pulling with a subtle magnetic drag on metal buckles and greaves. Low hums reverberate out of the dark cave openings yawning directly to the east.",
      "lookText": "Dark, iron-flecked sands crunch underfoot, pulling with a subtle magnetic drag on metal buckles and greaves.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203~2",
        "elemental-canyon-9223"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9209",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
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
        }
      ],
      "map": {
        "x": 81,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9211",
      "name": "The Slag-Glass Flats",
      "description": "Vitrified obsidian stone mirrors the crimson haze hanging above the western fire fissure. Heat ripples warp the air into dizzying waves that crackle with dry, superheated static.",
      "lookText": "Vitrified obsidian stone mirrors the crimson haze hanging above the western fire fissure.",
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
          "to": "elemental-canyon-9208",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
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
          "to": "elemental-canyon-9214",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 79,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9212",
      "name": "The Resonant Crossroads",
      "description": "Central flags meet at the basin's true geometric heart, scored with four intersecting leyline grooves that pulse with subtle light. A rhythmic, low-frequency hum vibrates steadily through the soles of delvers' boots.",
      "lookText": "Central flags meet at the basin's true geometric heart, scored with four intersecting leyline grooves that pulse with subtle light.",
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
          "to": "elemental-canyon-9215",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 80,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9213",
      "name": "The Brine-Mist Crossing",
      "description": "Dense, acrid mist drifts inland from the frothing riverbank to the east, coating nearby boulders in a chalky mineral glaze. The sharp, alkaline sting of chemical vapor prickles the eyes and throat.",
      "lookText": "Dense, acrid mist drifts inland from the frothing riverbank to the east, coating nearby boulders in a chalky mineral glaze.",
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
        },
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
        }
      ],
      "map": {
        "x": 81,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9214",
      "name": "The Cinder-Ash Basin",
      "description": "Thick gray ash drifts down like quiet snow from the gaping western rock cleft, burying boot tracks within seconds. Pockets of smoldering embers burst with sudden pops under pressure, releasing scorching drafts of smoke.",
      "lookText": "Thick gray ash drifts down like quiet snow from the gaping western rock cleft, burying boot tracks within seconds.",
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
          "to": "elemental-canyon-9211",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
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
          "to": "elemental-canyon-9217",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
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
      "id": "elemental-canyon-9215",
      "name": "The Quartz Wind-Corridor",
      "description": "Lofty natural columns of fluted quartz sing with haunting harmonics as brisk canyon gusts roar between them. Prismatic sunbeams scatter blinding light across polished stone flags.",
      "lookText": "Lofty natural columns of fluted quartz sing with haunting harmonics as brisk canyon gusts roar between them.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203~3",
        "elemental-canyon-9203~4"
      ],
      "exits": [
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
          "to": "elemental-canyon-9218",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 80,
        "y": 6
      }
    },
    {
      "id": "elemental-canyon-9216",
      "name": "The Frost-Rime Hollow",
      "description": "Frigid subterranean updrafts encrust the shaded limestone canyon hollow in brittle white rime. Every intake of breath burns the chest like shattered glass amidst the muffled quiet.",
      "lookText": "Frigid subterranean updrafts encrust the shaded limestone canyon hollow in brittle white rime.",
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
        },
        {
          "to": "elemental-canyon-9219",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 81,
        "y": 6
      }
    },
    {
      "id": "elemental-canyon-9217",
      "name": "The Scorched Escalade",
      "description": "Gigantic slabs of charred sandstone form massive, uneven terrace steps ascending steeply toward the western rim of the high mesa. Hot updrafts buffet climbers as they rise out of the canyon basin floor.",
      "lookText": "Gigantic slabs of charred sandstone form massive, uneven terrace steps ascending steeply toward the western rim of the high mesa.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203~5",
        "elemental-canyon-9203~6"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9214",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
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
          "to": "elemental-canyon-9253",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 79,
        "y": 5
      }
    },
    {
      "id": "elemental-canyon-9218",
      "name": "The Rainbow Cult Camp",
      "description": "Tattered silken tents dyed in four clashing elemental hues cluster around a cracked stone platform. Smoldering braziers release resinous incense while robed cultists watch approach routes with drawn daggers.",
      "lookText": "Tattered silken tents dyed in four clashing elemental hues cluster around a cracked stone platform.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9207",
        "elemental-canyon-9233",
        "elemental-canyon-9205~3",
        "elemental-canyon-9207~2"
      ],
      "exits": [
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
        },
        {
          "to": "elemental-canyon-9219",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 80,
        "y": 5
      }
    },
    {
      "id": "elemental-canyon-9219",
      "name": "The Wind-Carved Narrows",
      "description": "A deeply furrowed gorge narrows between curving walls of wind-polished sandstone that funnel screeching gusts. Static electricity prickles the skin as steps lead sharply up toward Mesa East.",
      "lookText": "A deeply furrowed gorge narrows between curving walls of wind-polished sandstone that funnel screeching gusts.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "floor",
        "canyon"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9203~7",
        "elemental-canyon-9203~8"
      ],
      "exits": [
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
        },
        {
          "to": "elemental-canyon-9254",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 81,
        "y": 5
      }
    },
    {
      "id": "elemental-canyon-9237",
      "name": "The Cinder Approach",
      "description": "Molten slag churns in open rock troughs that run alongside a narrow, blistered stone catwalk. Choking plumes of sulfurous gas billow out of jagged vents, scorching leather gear with every step.",
      "lookText": "Molten slag churns in open rock troughs that run alongside a narrow, blistered stone catwalk.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "fiery",
        "pathway"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9236~3",
        "elemental-canyon-9220"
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
      "id": "elemental-canyon-9238",
      "name": "The Blue Flame's Crucible",
      "description": "The path ends in a bowl of black glass, melted smooth and still warm underfoot. This is the crucible of the Blue Flame. Everything here leans away from the middle of the floor, even the stone. The catwalk is north, and to the west a garden is on fire.",
      "lookText": "The path ends in a bowl of black glass, melted smooth and still warm underfoot. This is the crucible of the Blue Flame.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "fiery",
        "pathway"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9226",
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
        },
        {
          "to": "elemental-canyon-9242",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Burning Gardens."
        }
      ],
      "map": {
        "x": 78,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9228",
      "name": "By the Brine River",
      "description": "Foaming, mineral-heavy acid-brine rushes violently over slick limestone boulders, splashing corrosive yellow droplets against the bank. The biting stench of vinegar and salt fills the humid corridor.",
      "lookText": "Foaming, mineral-heavy acid-brine rushes violently over slick limestone boulders, splashing corrosive yellow droplets against the bank.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "river"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9219",
        "elemental-canyon-9236~4"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9213",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "elemental-canyon-9229",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 82,
        "y": 7
      }
    },
    {
      "id": "elemental-canyon-9229",
      "name": "In the Ford",
      "description": "Waist-deep icy brine tears at delvers' footing as they wade across the slippery limestone ford. Caustic currents hiss against armor joints while floating mineral cakes scrape past legs.",
      "lookText": "Waist-deep icy brine tears at delvers' footing as they wade across the slippery limestone ford.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "the",
        "river"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9219~2",
        "elemental-canyon-9219~3"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9228",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9230",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 82,
        "y": 6
      }
    },
    {
      "id": "elemental-canyon-9230",
      "name": "The Elemental Bay",
      "description": "A subterranean limestone basin holds a swirling emerald pool of concentrated mineral acid and glacial brine. Anchored in the depths, a massive Water Leyline Pylon radiates pulsing azure energy across the churning surface.",
      "lookText": "A subterranean limestone basin holds a swirling emerald pool of concentrated mineral acid and glacial brine.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "elemental",
        "bay"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9234",
        "elemental-canyon-9214",
        "elemental-canyon-9234~2"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9229",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9231",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to Walking on the Bay."
        },
        {
          "to": "elemental-canyon-9233",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Green Shallows."
        }
      ],
      "map": {
        "x": 82,
        "y": 5
      }
    },
    {
      "id": "elemental-canyon-9220",
      "name": "The Dark Cave",
      "description": "Damp, pitch-black rock walls press in closely, dripping with cold, iron-saturated water. Magnetic stones pull persistently at weapons and shield bosses with an unsettling unseen drag.",
      "lookText": "Damp, pitch-black rock walls press in closely, dripping with cold, iron-saturated water.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "dark",
        "cave"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9220~2",
        "elemental-canyon-9236~5"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9210",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "elemental-canyon-9221",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 82,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9221",
      "name": "The Lodestone Junction",
      "description": "A yawning split cavern whose mineral veins hum with palpable electrical tension that raises the hair on delvers' necks. Loose iron filings dance in swirling eddies across the slick stone floor.",
      "lookText": "A yawning split cavern whose mineral veins hum with palpable electrical tension that raises the hair on delvers' necks.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "darker",
        "caves"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9217",
        "elemental-canyon-9223~2"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9220",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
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
        }
      ],
      "map": {
        "x": 83,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9223",
      "name": "The Dust-Choked Cavern",
      "description": "A low side cavern is choked with sandstone powder that billows up at every step. Abandoned pickaxes and broken props lie half buried in the grit. The way north is the one the miners used, and they seem to have had no time for the darker ones, south and east.",
      "lookText": "A low side cavern is choked with sandstone powder that billows up at every step. Abandoned pickaxes and broken props lie half buried in the grit.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "darker",
        "caves"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9217~2",
        "elemental-canyon-9224",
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
        },
        {
          "to": "elemental-canyon-9224",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Root of the Mountain."
        },
        {
          "to": "elemental-canyon-9225",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Darkest Caves."
        }
      ],
      "map": {
        "x": 83,
        "y": 9
      }
    },
    {
      "id": "elemental-canyon-9222",
      "name": "The Magneto's Vault",
      "description": "Monolithic lodestone pillars surround an enormous stone chamber vibrating with a deep, low electrical thrum that rumbles in delvers' teeth. At the center rises a monolithic Earth Leyline Pylon bound in magnetic iron bands.",
      "lookText": "Monolithic lodestone pillars surround an enormous stone chamber vibrating with a deep, low electrical thrum that rumbles in delvers' teeth.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "darker",
        "caves"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9227",
        "elemental-canyon-9221",
        "elemental-canyon-9205~4"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9221",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "elemental-canyon-9224",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Root of the Mountain."
        }
      ],
      "map": {
        "x": 84,
        "y": 8
      }
    },
    {
      "id": "elemental-canyon-9253",
      "name": "Mesa West",
      "description": "High, wind-scoured limestone ridge exposed to screaming gales that threaten to sweep delvers over the precipice. Ozone crackles sharply in the air while charred dragon claw gouges score the northern bedrock.",
      "lookText": "High, wind-scoured limestone ridge exposed to screaming gales that threaten to sweep delvers over the precipice.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "mesa",
        "west"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9233~2",
        "elemental-canyon-9224~2",
        "elemental-canyon-9223~3"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9217",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "elemental-canyon-9254",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "elemental-canyon-9255",
          "label": "north",
          "keywords": [
            "north",
            "dragon's caldera"
          ],
          "description": "The way north leads to the Dragon's Caldera."
        },
        {
          "to": "elemental-canyon-9246",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Electric Path."
        }
      ],
      "map": {
        "x": 79,
        "y": 4
      }
    },
    {
      "id": "elemental-canyon-9254",
      "name": "Mesa East",
      "description": "An isolated limestone spire juts high into roaring cloud banks, crackling violently with blue atmospheric static. In the center, an Air Leyline Pylon channels howling gale currents directly down into the bedrock conduits.",
      "lookText": "An isolated limestone spire juts high into roaring cloud banks, crackling violently with blue atmospheric static.",
      "ambience": "A dry crackle of static hangs in the canyon air.",
      "keywords": [
        "mesa",
        "east"
      ],
      "objects": [],
      "mobs": [
        "elemental-canyon-9204",
        "elemental-canyon-9222~2",
        "elemental-canyon-9206~2"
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
        },
        {
          "to": "elemental-canyon-9255",
          "label": "north",
          "keywords": [
            "north",
            "dragon's caldera"
          ],
          "description": "The way north leads to the Dragon's Caldera."
        }
      ],
      "map": {
        "x": 81,
        "y": 4
      }
    },
    {
      "id": "elemental-canyon-9255",
      "name": "The Dragon's Caldera",
      "description": "A sunken, colossal crater of vitrified basalt crowns the highest summit, where four luminescent leyline troughs converge beneath the cracked bedrock. A constant, heavy electrical hum reverberates through the stone, making teeth ache as acrid ozone hangs thick in the air. The massive scaled bulk of the Elemental Dragon coils atop the apex junction, eyes burning with elemental fury.",
      "lookText": "A sunken, colossal crater of vitrified basalt crowns the highest summit, where four luminescent leyline troughs converge beneath the cracked bedrock.",
      "keywords": [
        "dragon's caldera"
      ],
      "objects": [
        "leyline-conduits"
      ],
      "mobs": [
        "elemental-dragon"
      ],
      "exits": [
        {
          "to": "elemental-canyon-9253",
          "label": "south",
          "keywords": [
            "south",
            "mesa west"
          ],
          "description": "The way south leads to Mesa West."
        },
        {
          "to": "elemental-canyon-9254",
          "label": "southeast",
          "keywords": [
            "southeast",
            "mesa east"
          ],
          "description": "The way southeast leads to Mesa East."
        },
        {
          "to": "elemental-canyon-9256",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to Floating over the Mesa."
        },
        {
          "to": "elemental-canyon-9257",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to Floating over the Caldera."
        }
      ],
      "map": {
        "x": 80,
        "y": 3
      }
    },
    ...canyonChamberRooms
  ],
  "objects": [
    ...canyonChamberObjects,
    {
      "id": "leyline-conduits",
      "name": "Leyline Conduits",
      "shortName": "conduits",
      "description": "Four troughs of light, one for each element, running up into the scales of the thing on the junction.",
      "keywords": [
        "conduits",
        "leylines",
        "troughs"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    }
  ]
};
