import type { Area } from '../../models/types';

/** The harbour, the reef and the sea-arch, as the Area 08 design document lays them out. */
export const saltreach: Area = {
  "title": "Saltreach",
  "terrain": "water",
  "levels": [
    5,
    8
  ],
  "way": "west through Haon-Dor",
  "level": 6,
  "rooms": [
    {
      "id": "saltreach-verge",
      "name": "The Salt-Bent Verge",
      "description": "The last oaks of Haon-Dor lean hard inland here, their seaward bark white with salt. Beyond them the wood gives up: first twisted scrub, then bracken, then sea grass running down to grey water. You can smell smoke and fish on the wind.",
      "lookText": "The last oaks of Haon-Dor lean hard inland here, their seaward bark white with salt. Beyond them the wood gives up: first twisted scrub, then bracken, then sea grass running down to grey water.",
      "ambience": "The air tastes sharply of kelp and cold spray.",
      "keywords": [
        "verge",
        "salt-bent verge",
        "bracken"
      ],
      "objects": [
        "bent-oaks"
      ],
      "exits": [
        {
          "to": "haon-fallen",
          "label": "east",
          "keywords": [
            "east",
            "fallen tree",
            "forest",
            "haon-dor"
          ],
          "description": "The dark canopy of Haon-Dor closes in to the east."
        },
        {
          "to": "saltreach-ridge",
          "label": "west",
          "keywords": [
            "west",
            "ridge",
            "coast"
          ],
          "description": "The track climbs out of the trees onto a bare granite ridge."
        }
      ],
      "map": {
        "x": 12,
        "y": 9
      },
      "mobs": []
    },
    {
      "id": "saltreach-ridge",
      "name": "The Coastal Ridge",
      "description": "A long back of granite, scoured bare by the wind, looks down on Saltreach: a handful of sod roofs, one thread of smoke, and a grey harbour with too few boats in it. The wood lies east. The path down to the village goes west.",
      "lookText": "A long back of granite, scoured bare by the wind, looks down on Saltreach: a handful of sod roofs, one thread of smoke, and a grey harbour with too few boats in it. The wood lies east.",
      "ambience": "Gulls wheel overhead, crying into the salt gale.",
      "keywords": [
        "ridge",
        "coastal ridge",
        "granite"
      ],
      "objects": [
        "cove-view"
      ],
      "mobs": [
        "kelp-stalker"
      ],
      "exits": [
        {
          "to": "saltreach-verge",
          "label": "east",
          "keywords": [
            "east",
            "verge",
            "forest"
          ],
          "description": "The wind-bent edge of Haon-Dor lies east."
        },
        {
          "to": "saltreach-square",
          "label": "west",
          "keywords": [
            "west",
            "village",
            "saltreach",
            "green"
          ],
          "description": "A stony lane drops down into Saltreach Village Green."
        }
      ],
      "map": {
        "x": 11,
        "y": 9
      }
    },
    {
      "id": "saltreach-square",
      "name": "Saltreach Village Green",
      "description": "The village green is a patch of salt-bitten grass with low sod-roofed cottages drawn up around it like cattle in the rain. Every shutter is bolted. A kelp fire smokes in the middle, and one old woman sits by it, mending a net as if nothing were wrong.",
      "lookText": "The village green is a patch of salt-bitten grass with low sod-roofed cottages drawn up around it like cattle in the rain. Every shutter is bolted.",
      "ambience": "Waves thump steadily against the sea-wall, and woodsmoke mixes with brine.",
      "keywords": [
        "green",
        "village green",
        "square",
        "saltreach"
      ],
      "objects": [
        "sod-cottages",
        "kelp-fire",
        "maren-netmender"
      ],
      "exits": [
        {
          "to": "saltreach-ridge",
          "label": "east",
          "keywords": [
            "east",
            "ridge",
            "forest"
          ],
          "description": "The stony lane climbs east up the ridge toward Haon-Dor."
        },
        {
          "to": "saltreach-cottages",
          "label": "north",
          "keywords": [
            "north",
            "cottages",
            "houses"
          ],
          "description": "A narrow cobbled lane winds north between the stone houses."
        },
        {
          "to": "saltreach-smokehouse",
          "label": "south",
          "keywords": [
            "south",
            "smokehouse",
            "shed"
          ],
          "description": "Pale alder smoke drifts from a low shed to the south."
        },
        {
          "to": "saltreach-slipway",
          "label": "west",
          "keywords": [
            "west",
            "slipway",
            "boats"
          ],
          "description": "Wet flagstones slope west toward the pulled-up boats and the surf."
        }
      ],
      "map": {
        "x": 10,
        "y": 9
      },
      "mobs": []
    },
    {
      "id": "saltreach-cottages",
      "name": "Among the Sod-Roof Cottages",
      "description": "Stone cabins crowd so close that their sod roofs nearly touch over the alley. The storm shutters are bolted from inside, and somebody has chalked a tally of days on one door. Barrels of brined herring line the walls, sweating salt.",
      "lookText": "Stone cabins crowd so close that their sod roofs nearly touch over the alley. The storm shutters are bolted from inside, and somebody has chalked a tally of days on one door.",
      "ambience": "A shutter knocks once against stone, then goes still.",
      "keywords": [
        "cottages",
        "houses",
        "lane"
      ],
      "objects": [
        "herring-barrels"
      ],
      "mobs": [
        "salt-crawler"
      ],
      "exits": [
        {
          "to": "saltreach-square",
          "label": "south",
          "keywords": [
            "south",
            "green",
            "square"
          ],
          "description": "The lane opens south onto Saltreach Village Green."
        },
        {
          "to": "saltreach-headland",
          "label": "north",
          "keywords": [
            "north",
            "north headland trail"
          ],
          "description": "The way north leads to the North Headland Trail."
        },
        {
          "to": "saltreach-nets",
          "label": "west",
          "keywords": [
            "west",
            "yard",
            "nets"
          ],
          "description": "Driftwood net-frames stand along the shingle to the west."
        }
      ],
      "map": {
        "x": 10,
        "y": 8
      }
    },
    {
      "id": "saltreach-headland",
      "name": "The North Headland Trail",
      "description": "Turf steps climb out of the village and along the bare headland. The sea is a long way down on one side, and the bracken on the other has been combed flat by the wind. A watchfire marks the cliff to the west.",
      "lookText": "Turf steps climb out of the village and along the bare headland. The sea is a long way down on one side, and the bracken on the other has been combed flat by the wind.",
      "keywords": [
        "north headland trail"
      ],
      "objects": [
        "headland-stairs"
      ],
      "mobs": [
        "kelp-stalker~3"
      ],
      "exits": [
        {
          "to": "saltreach-cottages",
          "label": "south",
          "keywords": [
            "south",
            "among the sod-roof cottages"
          ],
          "description": "The way south leads to Among the Sod-Roof Cottages."
        },
        {
          "to": "saltreach-watchfire",
          "label": "west",
          "keywords": [
            "west",
            "cliffside watchfire"
          ],
          "description": "The way west leads to the Cliffside Watchfire."
        }
      ],
      "map": {
        "x": 10,
        "y": 7
      }
    },
    {
      "id": "saltreach-smokehouse",
      "name": "The Smokehouse and Salt-Shed",
      "description": "The rafters are black with a hundred years of alder smoke. Racks of split fish swing over the salt bins, turning slowly, though you feel no draught. The green lies north. A low door opens west onto the sea-wall.",
      "lookText": "The rafters are black with a hundred years of alder smoke. Racks of split fish swing over the salt bins, turning slowly, though you feel no draught.",
      "ambience": "The smoke stings the eyes and smells of oakwood and salt.",
      "keywords": [
        "smokehouse",
        "salt-shed",
        "shed"
      ],
      "objects": [
        "smoke-racks",
        "saltreach-chest"
      ],
      "exits": [
        {
          "to": "saltreach-square",
          "label": "north",
          "keywords": [
            "north",
            "green",
            "square"
          ],
          "description": "Daylight and sea air pour through the doorway to the north."
        },
        {
          "to": "saltreach-causeway",
          "label": "west",
          "keywords": [
            "west",
            "tide-worn sea-wall"
          ],
          "description": "The way west leads to the Tide-Worn Sea-Wall."
        }
      ],
      "map": {
        "x": 10,
        "y": 10
      },
      "mobs": []
    },
    {
      "id": "saltreach-causeway",
      "name": "The Tide-Worn Sea-Wall",
      "description": "The old sea-wall is built of basalt blocks, each one larger than a cart, and worn round on the seaward side. Waves break against it and throw cold water over your boots. Something has left long parallel scratches in the weed, going up.",
      "lookText": "The old sea-wall is built of basalt blocks, each one larger than a cart, and worn round on the seaward side. Waves break against it and throw cold water over your boots.",
      "keywords": [
        "tide-worn sea-wall"
      ],
      "objects": [
        "mussel-wall"
      ],
      "mobs": [
        "salt-crawler~3",
        "salt-crawler~4"
      ],
      "exits": [
        {
          "to": "saltreach-smokehouse",
          "label": "east",
          "keywords": [
            "east",
            "smokehouse and salt-shed"
          ],
          "description": "The way east leads to the Smokehouse and Salt-Shed."
        },
        {
          "to": "saltreach-cave",
          "label": "north",
          "keywords": [
            "north",
            "tide-pool cave"
          ],
          "description": "The way north leads to the Tide-Pool Cave."
        }
      ],
      "map": {
        "x": 9,
        "y": 10
      }
    },
    {
      "id": "saltreach-nets",
      "name": "The Net-Drying Yard",
      "description": "Driftwood frames stand in rows across the mud, hung with hemp nets. They should be drying. Instead they hang in rags, torn from the bottom up, and the kelp rotting in them has been there for weeks.",
      "lookText": "Driftwood frames stand in rows across the mud, hung with hemp nets. They should be drying.",
      "ambience": "Tarred cordage creaks in the wind, dripping cold seawater onto the stones.",
      "keywords": [
        "yard",
        "net-drying yard",
        "nets",
        "shingle"
      ],
      "objects": [
        "torn-nets"
      ],
      "mobs": [
        "salt-crawler~2",
        "kelp-stalker~2"
      ],
      "exits": [
        {
          "to": "saltreach-cottages",
          "label": "east",
          "keywords": [
            "east",
            "cottages",
            "houses"
          ],
          "description": "The sod-roofed cottages shelter the lane to the east."
        },
        {
          "to": "saltreach-slipway",
          "label": "south",
          "keywords": [
            "south",
            "slipway",
            "boats"
          ],
          "description": "The broad stone slipway slopes south toward the boats."
        },
        {
          "to": "saltreach-jetty",
          "label": "west",
          "keywords": [
            "west",
            "jetty",
            "pier"
          ],
          "description": "Granite blocks run west out into the white surf."
        }
      ],
      "map": {
        "x": 9,
        "y": 8
      }
    },
    {
      "id": "saltreach-slipway",
      "name": "The Boat Slipway",
      "dig": {
        "text": "You pry beneath a loose flagstone at the tide mark. A tarnished silver fishing-token gleams in the wet gravel.",
        "coins": 28
      },
      "description": "Greased timber skids run down the shingle into the surf. The skiffs that should sit on them lie broken on the gravel instead, every hull stove in from below.",
      "lookText": "Greased timber skids run down the shingle into the surf. The skiffs that should sit on them lie broken on the gravel instead, every hull stove in from below.",
      "ambience": "Surf hisses up the stones and pulls back with a rattle of shingle.",
      "keywords": [
        "slipway",
        "boat slipway",
        "boats"
      ],
      "objects": [
        "fishing-boats"
      ],
      "mobs": [
        "reef-reaver"
      ],
      "exits": [
        {
          "to": "saltreach-square",
          "label": "east",
          "keywords": [
            "east",
            "green",
            "square"
          ],
          "description": "The cobbled lane climbs east to the village green."
        },
        {
          "to": "saltreach-nets",
          "label": "north",
          "keywords": [
            "north",
            "yard",
            "nets"
          ],
          "description": "The driftwood posts of the net-drying yard stand north."
        },
        {
          "to": "saltreach-cave",
          "label": "west",
          "keywords": [
            "west",
            "cave",
            "tide-pool"
          ],
          "description": "A dark sea-cave yawns under the western cliff."
        }
      ],
      "map": {
        "x": 9,
        "y": 9
      }
    },
    {
      "id": "saltreach-jetty",
      "name": "The Storm-Beaten Jetty",
      "description": "A granite pier runs out into deep water, and the waves go straight over it. Iron spikes jut from the edges where the boats once moored. Most are bent the same way: seaward, as though something had pulled.",
      "lookText": "A granite pier runs out into deep water, and the waves go straight over it. Iron spikes jut from the edges where the boats once moored.",
      "ambience": "Every seventh wave booms under the stones and rattles your teeth.",
      "keywords": [
        "jetty",
        "pier",
        "granite"
      ],
      "objects": [
        "jetty-spikes"
      ],
      "mobs": [
        "reef-reaver~2"
      ],
      "exits": [
        {
          "to": "saltreach-nets",
          "label": "east",
          "keywords": [
            "east",
            "yard",
            "nets"
          ],
          "description": "The net-drying yard and village roofs lie east."
        },
        {
          "to": "saltreach-watchfire",
          "label": "north",
          "keywords": [
            "north",
            "watchfire",
            "headland",
            "stair"
          ],
          "description": "Rough-cut steps climb north up the headland toward a smoking beacon."
        },
        {
          "to": "saltreach-reef",
          "label": "west",
          "keywords": [
            "west",
            "reef",
            "skerries"
          ],
          "description": "Black basalt rocks break the surf to the west."
        }
      ],
      "map": {
        "x": 8,
        "y": 8
      }
    },
    {
      "id": "saltreach-watchfire",
      "name": "The Cliffside Watchfire",
      "description": "High promontory overlooking the entire bay. An iron basket cradles an eternal watch-fire whose tarnished brass mounting ring bears the cold-stamped mark 10023.",
      "lookText": "High promontory overlooking the entire bay.",
      "ambience": "Sparks tear sideways off the brazier and vanish over the sea.",
      "keywords": [
        "watchfire",
        "headland",
        "cliff",
        "beacon"
      ],
      "objects": [
        "watch-brazier"
      ],
      "mobs": [
        "foam-hag"
      ],
      "exits": [
        {
          "to": "saltreach-headland",
          "label": "east",
          "keywords": [
            "east",
            "north headland trail"
          ],
          "description": "The way east leads to the North Headland Trail."
        },
        {
          "to": "saltreach-jetty",
          "label": "south",
          "keywords": [
            "south",
            "jetty",
            "steps"
          ],
          "description": "The rock-cut steps descend south to the storm-beaten jetty."
        }
      ],
      "map": {
        "x": 8,
        "y": 6
      }
    },
    {
      "id": "saltreach-cave",
      "name": "The Tide-Pool Cave",
      "description": "Submerged sea-grotto echoing with deep sucking tides and a faint, rhythmic low electrical hum vibrating through the basalt floor. Glowing anemones cling to overhead limestone.",
      "lookText": "Submerged sea-grotto echoing with deep sucking tides and a faint, rhythmic low electrical hum vibrating through the basalt floor.",
      "ambience": "Water drips steadily from the vault into cold black pools.",
      "keywords": [
        "cave",
        "tide-pool cave",
        "cavern"
      ],
      "objects": [
        "tide-pools"
      ],
      "mobs": [
        "tide-leech",
        "skerry-gulper"
      ],
      "exits": [
        {
          "to": "saltreach-slipway",
          "label": "east",
          "keywords": [
            "east",
            "slipway",
            "daylight"
          ],
          "description": "Grey daylight marks the mouth of the cave to the east."
        },
        {
          "to": "saltreach-causeway",
          "label": "south",
          "keywords": [
            "south",
            "tide-worn sea-wall"
          ],
          "description": "The way south leads to the Tide-Worn Sea-Wall."
        },
        {
          "to": "saltreach-arch",
          "label": "west",
          "keywords": [
            "west",
            "arch",
            "sea-arch"
          ],
          "description": "A slick granite ledge winds west toward the booming sea-arch."
        }
      ],
      "map": {
        "x": 8,
        "y": 9
      }
    },
    {
      "id": "saltreach-reef",
      "name": "The Breaker Reef",
      "description": "Black basalt teeth show between the surges and vanish again. The ribs of old ships are wedged among them, picked clean. Time your steps: the jetty is east, and south the water darkens under a great arch of stone.",
      "lookText": "Black basalt teeth show between the surges and vanish again. The ribs of old ships are wedged among them, picked clean.",
      "ambience": "Salt spray stings your cheeks as the tide surges over the rock.",
      "keywords": [
        "reef",
        "breaker reef",
        "basalt",
        "skerries"
      ],
      "objects": [
        "wrecked-ribs"
      ],
      "mobs": [
        "foam-hag~2",
        "skerry-gulper~2"
      ],
      "exits": [
        {
          "to": "saltreach-jetty",
          "label": "east",
          "keywords": [
            "east",
            "jetty",
            "pier"
          ],
          "description": "The storm-beaten jetty rises above the foam to the east."
        },
        {
          "to": "saltreach-arch",
          "label": "south",
          "keywords": [
            "south",
            "arch",
            "sea-arch"
          ],
          "description": "A natural arch of dark basalt frames a churning cauldron to the south."
        }
      ],
      "map": {
        "x": 7,
        "y": 8
      }
    },
    {
      "id": "saltreach-arch",
      "name": "The Sunken Sea-Arch",
      "description": "A basalt arch as high as a temple stands half drowned, and the sea goes in under it and does not seem to stop. Whale ribs lie cracked across the floor of the cave. Whatever broke them had a use for the marrow.",
      "lookText": "A basalt arch as high as a temple stands half drowned, and the sea goes in under it and does not seem to stop. Whale ribs lie cracked across the floor of the cave.",
      "ambience": "The whole arch shudders whenever a deep roller bursts beneath it.",
      "keywords": [
        "arch",
        "sea-arch",
        "sunken sea-arch",
        "cauldron"
      ],
      "objects": [
        "whale-bones"
      ],
      "mobs": [
        "brine-maw"
      ],
      "exits": [
        {
          "to": "saltreach-reef",
          "label": "north",
          "keywords": [
            "north",
            "reef",
            "skerries"
          ],
          "description": "Slick basalt ledges climb north onto the breaker reef."
        },
        {
          "to": "saltreach-cave",
          "label": "east",
          "keywords": [
            "east",
            "cave",
            "tide-pool"
          ],
          "description": "The echoing mouth of the tide-pool cave opens to the east."
        }
      ],
      "map": {
        "x": 7,
        "y": 9
      }
    }
  ],
  "objects": [
    {
      "id": "bent-oaks",
      "name": "Salt-Bent Oaks",
      "shortName": "oaks",
      "description": "Every branch leans inland away from the sea wind, crusted white with dried salt rime.",
      "keywords": [
        "oaks",
        "oak",
        "trees",
        "tree",
        "trunks",
        "leaves",
        "track",
        "rock",
        "bracken"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Through the rattle of stiff leaves comes the deep, steady boom of waves breaking on stone."
      }
    },
    {
      "id": "cove-view",
      "name": "Cove and Forest View",
      "shortName": "cove",
      "description": "Below, grey rock houses with green sod roofs cling to the granite above white surf. Behind you, the dark canopy of Haon-Dor stretches away inland.",
      "keywords": [
        "cove",
        "houses",
        "roofs",
        "roof",
        "wall",
        "track",
        "gulls",
        "tide"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Surf pounds the rocks below, answered by the thin cries of gulls."
      }
    },
    {
      "id": "sod-cottages",
      "name": "Sod-Roofed Cottages",
      "shortName": "cottages",
      "description": "Low houses stacked from beach granite, with thick living turf roofs held down by ropes and cobbles against winter gales.",
      "keywords": [
        "cottages",
        "houses",
        "rock",
        "roofs",
        "roof",
        "turf",
        "racks",
        "nets",
        "net",
        "gaffs",
        "treeline",
        "folk"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "kelp-fire",
      "name": "Kelp-Smoke Fire",
      "shortName": "fire",
      "description": "A stone-ringed hearth fed with driftwood and dried kelp, throwing sharp blue smoke over the green to keep the chill off the watch.",
      "keywords": [
        "fire",
        "smoke",
        "woodsmoke",
        "hearth",
        "stones"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "maren-netmender",
      "name": "Maren the Net-Mender",
      "shortName": "maren",
      "shortLook": "A broad-shouldered fisherwoman in an oiled wool jersey sits beside the fire, knotting tarred cord with scarred hands. Salt has bleached her braid almost white.",
      "description": "A broad-shouldered fisherwoman in an oiled wool jersey sits beside the fire, knotting tarred cord with scarred hands. Salt has bleached her braid almost white. A heavy iron boat-hook rests across her knees while her eyes keep flicking west toward the slipway.",
      "keywords": [
        "maren",
        "net-mender",
        "fisherwoman",
        "villager"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "npc",
      "fixed": true,
      "responses": {
        "listen": "\"Three nights running they have come over the jetty,\" Maren mutters as her wooden needle flashes through the mesh. \"Cut our nets, stove in two skiffs, and dragged old Torsten's traps straight into the sea-arch. Somebody with steel needs to clear the reef and kill whatever sits under that arch.\""
      },
      "greeting": "\"Keep your boots dry and your steel out of the brine. Three nights running they've come over the jetty—cut our nets, stove in two skiffs, and left pale scales tangled in every knot. Bring me twelve of those pale scales from their raiding waves, and I'll bind you a charm strong enough to face whatever coils under the sea-arch.\"",
      "topics": []
    },
    {
      "id": "herring-barrels",
      "name": "Salted Herring Barrels",
      "shortName": "barrels",
      "description": "Stout oak casks packed tight with brined herring and stamped with pine-pitch seals, stacked under the sod eaves beside coils of hemp.",
      "keywords": [
        "barrels",
        "barrel",
        "herring",
        "line",
        "rope",
        "shutters",
        "shutter",
        "houses",
        "roofs",
        "roof",
        "oaks",
        "stone",
        "eaves"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Nothing but salt-stiff herring, spare wooden net-floats, and a bundle of iron fish-hooks."
      }
    },
    {
      "id": "headland-stairs",
      "name": "Turf Stairs",
      "shortName": "stairs",
      "description": "Steps cut into the cliff turf, slick with spray.",
      "keywords": [
        "stairs",
        "steps",
        "turf"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "smoke-racks",
      "name": "Smokehouse Racks",
      "shortName": "racks",
      "description": "Rows of split cod and herring hang from blackened pine rafters, turning amber in the slow alder smoke.",
      "keywords": [
        "racks",
        "fish",
        "cod",
        "herring",
        "rafters",
        "smoke",
        "salt",
        "flagstones",
        "door"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "saltreach-chest",
      "name": "Iron-Bound Tackle Chest",
      "shortName": "chest",
      "difficulty": "average",
      "breakDifficulty": "average",
      "description": "A salt-scarred oak chest reinforced with tarred iron straps, bolted beside the smokehouse door to keep spare gear dry.",
      "keywords": [
        "chest",
        "tackle chest",
        "box",
        "lid"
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
        "tarred-oilskin",
        "salt-cured-boots"
      ],
      "hp": 34
    },
    {
      "id": "mussel-wall",
      "name": "Basalt Sea-Wall",
      "shortName": "wall",
      "description": "Dressed basalt slabs crusted with black mussels and bladderwrack.",
      "keywords": [
        "wall",
        "mussels",
        "breakwater"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "torn-nets",
      "name": "Torn Fishing Nets",
      "shortName": "nets",
      "description": "Heavy tarred hemp nets strung between driftwood posts. Long curved rents gape through the cordage where sea-beasts tore free, leaving pale scales caught in the knots.",
      "keywords": [
        "nets",
        "net",
        "posts",
        "post",
        "mesh",
        "scales",
        "claws",
        "pebbles",
        "shingle",
        "cordage"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Tangled in the torn mesh you find a broken shark-tooth and a fistful of pale, cold scales."
      }
    },
    {
      "id": "fishing-boats",
      "name": "Clinker-Built Fishing Boats",
      "shortName": "boats",
      "description": "Sturdy lapstrake skiffs hauled high onto the flagstones, their ribs smeared with dark pine pitch from Haon-Dor. Two hulls bear deep gouges from something with claws.",
      "keywords": [
        "boats",
        "boat",
        "skiffs",
        "hulls",
        "flagstones",
        "weed",
        "breakers",
        "stones",
        "shingle",
        "pitch"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Under a thwart lies a spare bailer and a coiled painter, both crusted with dried salt."
      }
    },
    {
      "id": "jetty-spikes",
      "name": "Lashed Iron Spikes",
      "shortName": "spikes",
      "description": "Villagers have wedged sharpened boat-hooks and iron spikes between the granite blocks to slow anything hauling itself up from the surf.",
      "keywords": [
        "spikes",
        "spike",
        "blocks",
        "block",
        "granite",
        "bladderwrack",
        "stones",
        "stair",
        "skerries"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "watch-brazier",
      "name": "Cliffside Brazier",
      "shortName": "brazier",
      "description": "A squat iron basket roaring with driftwood and pitch-soaked rags, throwing amber light across the cliff edge so the village can spot raiders in the surf.",
      "keywords": [
        "brazier",
        "fire",
        "driftwood",
        "rags",
        "rag",
        "sparks",
        "spark",
        "roofs",
        "roof",
        "steps",
        "step",
        "rock",
        "shelf"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Pitch crackles fiercely in the iron basket while the wind howls up the cliff face."
      }
    },
    {
      "id": "tide-pools",
      "name": "Deep Tide Pools",
      "shortName": "pools",
      "description": "Cold pools trapped in pockets of the cavern floor, ringed with white barnacles and littered with splintered oars.",
      "keywords": [
        "pools",
        "pool",
        "water",
        "barnacles",
        "oars",
        "ledge",
        "vault",
        "floor",
        "cavern"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Something pale and segmented darts under a rim of rock as soon as your shadow crosses the water."
      },
      "refusals": {
        "drink": "A mouthful of that brine would only leave you worse off than before."
      }
    },
    {
      "id": "wrecked-ribs",
      "name": "Shattered Boat Ribs",
      "shortName": "ribs",
      "description": "Splintered oak ribs and tarred net floats wedged deep into cracks in the black basalt, bleached by salt and foam.",
      "keywords": [
        "ribs",
        "rib",
        "boat",
        "floats",
        "kelp",
        "cracks",
        "crack",
        "ledges",
        "ledge",
        "rock",
        "foam"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "whale-bones",
      "name": "Gnawed Whalebones",
      "shortName": "bones",
      "description": "Curved pale ribs and bent iron harpoon heads lie scattered across the wet stone ledges—trophies of whatever rules this sea-arch.",
      "keywords": [
        "bones",
        "bone",
        "whalebones",
        "harpoon",
        "heads",
        "head",
        "ledges",
        "ledge",
        "rock",
        "water",
        "cauldron"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    }
  ]
};
