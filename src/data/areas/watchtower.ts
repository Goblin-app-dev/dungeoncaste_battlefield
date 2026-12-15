import type { Area } from '../../models/types';

/** The watchtower, the cemetery and the web-forest as one circuit, as the Area 04 design document lays it out. */
export const watchtower: Area = {
  "title": "The Western Marches",
  "terrain": "hall",
  "levels": [
    1,
    5
  ],
  "way": "west of the temple square",
  "level": 2,
  "rooms": [
    {
      "id": "gatehouse",
      "name": "Ruined Gatehouse",
      "description": "Thorn and thick ivy swallow a low stone gatehouse at the end of the west road, its iron-banded oak door shut fast. Above the lintel, empty upper windows stare out across the weathered approach. Wind stirs the ivy with a dry, papery rustle.",
      "lookText": "Thorn and thick ivy swallow a low stone gatehouse at the end of the west road, its iron-banded oak door shut fast.",
      "ambience": "Wind moves through the ivy with a dry, papery sound.",
      "keywords": [
        "gatehouse",
        "outside",
        "road",
        "entrance"
      ],
      "objects": [
        "wooden-door",
        "ivy",
        "rusted-hook",
        "rubble",
        "signpost"
      ],
      "exits": [
        {
          "to": "hall",
          "label": "door",
          "keywords": [
            "door",
            "north",
            "in",
            "inside",
            "tower",
            "gate"
          ],
          "description": "The gatehouse door, and the tower beyond it.",
          "requires": [
            {
              "kind": "objectState",
              "id": "wooden-door.open",
              "op": "==",
              "value": true,
              "message": "The door is shut fast. You would have to open it first."
            }
          ]
        },
        {
          "to": "west-gate",
          "label": "east",
          "keywords": [
            "east",
            "city",
            "midgaard",
            "west gate",
            "gate",
            "back"
          ],
          "description": "The road runs east, back to Midgaard's West Gate."
        },
        {
          "to": "haon-edge",
          "label": "west",
          "keywords": [
            "west",
            "forest",
            "forest edge",
            "haon-dor",
            "edge"
          ],
          "description": "The dusty road continues west to the edge of Haon-Dor Forest. Levels 3 to 6."
        },
        {
          "to": "watchtower-pond",
          "label": "northeast",
          "keywords": [
            "northeast",
            "watchtower pond"
          ],
          "description": "The way northeast leads to Watchtower Pond."
        },
        {
          "to": "graveyard-north",
          "label": "south",
          "keywords": [
            "south",
            "graveyard",
            "graves",
            "road",
            "track",
            "outside"
          ],
          "description": "A gravel track runs south between dark trees, into the graveyard."
        }
      ],
      "map": {
        "x": 0,
        "y": 7
      },
      "mobs": [],
      "level": 1
    },
    {
      "id": "hall",
      "name": "Watchtower Ground Floor",
      "description": "Dust coats a circular flagstone hall open to the rafters, broken by fresh bootprints leading toward a rusted suit of plate armor. Crows watch from the spiral staircase with bright, unblinking eyes beside a cold stone hearth.",
      "lookText": "Dust coats a circular flagstone hall open to the rafters, broken by fresh bootprints leading toward a rusted suit of plate armor.",
      "ambience": "Somewhere above, a loose shutter taps against stone.",
      "keywords": [
        "hall",
        "tower",
        "ground floor",
        "room"
      ],
      "objects": [
        "chest",
        "armor",
        "armor-cavity",
        "staircase",
        "footprints",
        "damaged-wall",
        "sealed-letter",
        "hearth",
        "trapdoor"
      ],
      "exits": [
        {
          "to": "gatehouse",
          "label": "door",
          "keywords": [
            "door",
            "south",
            "out",
            "outside",
            "gatehouse"
          ]
        },
        {
          "to": "warden-alcove",
          "label": "west",
          "keywords": [
            "west",
            "wardens' vigil alcove"
          ],
          "description": "The way west leads to Wardens' Vigil Alcove."
        },
        {
          "to": "mezzanine-landing",
          "label": "staircase",
          "keywords": [
            "staircase",
            "mezzanine landing"
          ],
          "description": "The way staircase leads to Mezzanine Landing."
        },
        {
          "to": "cellar",
          "label": "trapdoor",
          "difficulty": "simple",
          "keywords": [
            "trapdoor",
            "hatch",
            "down",
            "cellar",
            "descend"
          ],
          "hidden": true,
          "revealedBy": "trapdoor",
          "requires": [
            {
              "kind": "objectState",
              "id": "trapdoor.open",
              "op": "==",
              "value": true,
              "message": "The trapdoor is closed. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 1,
        "y": 7
      },
      "mobs": [
        "tower-crow",
        "tower-crow~2"
      ],
      "level": 1
    },
    {
      "id": "warden-alcove",
      "name": "Wardens' Vigil Alcove",
      "description": "A recessed stone alcove behind a collapsed archway holds a small bronze brazier burning with steady, smokeless warmth. Seven empty pegs line the oak rack above a worn bench, each peg numbered cleanly beneath two remaining cloak hooks.",
      "lookText": "A recessed stone alcove behind a collapsed archway holds a small bronze brazier burning with steady, smokeless warmth.",
      "keywords": [
        "wardens' vigil alcove"
      ],
      "objects": [
        "vigil-brazier",
        "vigil-ledger"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "hall",
          "label": "east",
          "keywords": [
            "east",
            "watchtower ground floor"
          ],
          "description": "The way east leads to Watchtower Ground Floor."
        }
      ],
      "map": {
        "x": 2,
        "y": 7
      }
    },
    {
      "id": "mezzanine-landing",
      "name": "Mezzanine Landing",
      "description": "Narrow arrow slits cut this mid-stair landing, admitting pale light across the steps. A heavy-shouldered echo in salt-stained Watch mail blocks the spiral turn, dragging a notched broadsword across the stone.",
      "lookText": "Narrow arrow slits cut this mid-stair landing, admitting pale light across the steps.",
      "keywords": [
        "mezzanine landing"
      ],
      "objects": [
        "arrow-slits"
      ],
      "mobs": [
        "warden-echo"
      ],
      "exits": [
        {
          "to": "hall",
          "label": "down",
          "keywords": [
            "down",
            "watchtower ground floor"
          ],
          "easy": true,
          "description": "The way down leads to Watchtower Ground Floor."
        },
        {
          "to": "upper",
          "label": "staircase",
          "keywords": [
            "staircase",
            "watchtower belfry"
          ],
          "description": "The way staircase leads to Watchtower Belfry."
        }
      ],
      "map": {
        "x": 3,
        "y": 7
      }
    },
    {
      "id": "upper",
      "name": "Watchtower Belfry",
      "description": "Broken windows ring the high belfry, letting in a cold draft that never moves the dust on the beams. Beneath a great bronze bell whose rope sways in still air, a towering Warden in dented plate stands motionless until your boot touches the top step.",
      "ambience": "The bell rope sways without being touched.",
      "keywords": [
        "upper",
        "top",
        "tower",
        "room",
        "floor"
      ],
      "objects": [
        "bell",
        "nest",
        "raven-feather",
        "window"
      ],
      "exits": [
        {
          "to": "mezzanine-landing",
          "label": "down",
          "keywords": [
            "down",
            "mezzanine landing"
          ],
          "easy": true,
          "description": "The way down leads to Mezzanine Landing."
        }
      ],
      "map": {
        "x": 5,
        "y": 7
      },
      "lookText": "Broken windows ring the high belfry, letting in a cold draft that never moves the dust on the beams.",
      "mobs": [
        "hollow-bell-warden",
        "tower-crow~3"
      ],
      "level": 1
    },
    {
      "id": "cellar",
      "name": "Watchtower Cellar",
      "description": "Wet limestone and soured wine hang heavy in the low cellar beneath the trapdoor, accompanied by a faint, steady electrical hum thrumming deep beneath the flagstones. A mangy rust-hound scavenges among stacked casks, growling as iron teeth catch the gloom.",
      "ambience": "Drip. Drip. Drip.",
      "keywords": [
        "cellar",
        "basement",
        "under",
        "room"
      ],
      "objects": [
        "barrels",
        "well",
        "strongbox"
      ],
      "exits": [
        {
          "to": "hall",
          "label": "trapdoor",
          "keywords": [
            "trapdoor",
            "hatch",
            "up",
            "stairs",
            "climb"
          ],
          "difficulty": "simple"
        }
      ],
      "map": {
        "x": 4,
        "y": 7
      },
      "lookText": "Wet limestone and soured wine hang heavy in the low cellar beneath the trapdoor, accompanied by a faint, steady electrical hum thrumming deep beneath the flagstones.",
      "mobs": [
        "rust-hound"
      ],
      "level": 1
    },
    {
      "id": "watchtower-pond",
      "name": "Watchtower Pond",
      "description": "Dark water collects in a reed-choked hollow beside the gatehouse wall, reflecting the Watchtower's empty windows without a ripple. Thick, mist-hung evergreens crowd the eastern shore where a damp trail winds toward the Web-Forest's still pool.",
      "lookText": "Dark water collects in a reed-choked hollow beside the gatehouse wall, reflecting the Watchtower's empty windows without a ripple.",
      "keywords": [
        "watchtower pond"
      ],
      "objects": [
        "pond-water"
      ],
      "mobs": [
        "rust-hound~2"
      ],
      "exits": [
        {
          "to": "gatehouse",
          "label": "west",
          "keywords": [
            "west",
            "ruined gatehouse"
          ],
          "description": "The way west leads to Ruined Gatehouse."
        },
        {
          "to": "arachnos-pool",
          "label": "east",
          "keywords": [
            "east",
            "still pool"
          ],
          "description": "The way east leads to the Still Pool."
        }
      ],
      "map": {
        "x": 1,
        "y": 6
      },
      "terrain": "forest"
    },
    {
      "id": "cemetery-nw",
      "name": "Old Oak Grove",
      "description": "Massive gnarled old oak trees heave cracked gravestones toward the gray sky, their massive root systems splitting ancient soil as skeletal knuckles scrape against weathered granite.",
      "lookText": "Massive gnarled old oak trees heave cracked gravestones toward the gray sky, their massive root systems splitting ancient soil as skeletal knuckles scrape against weathered granite.",
      "keywords": [
        "old oak grove"
      ],
      "objects": [
        "oak-roots"
      ],
      "mobs": [
        "skeleton~3"
      ],
      "exits": [
        {
          "to": "graveyard-north",
          "label": "east",
          "keywords": [
            "east",
            "iron grate and north path"
          ],
          "description": "The way east leads to Iron Grate and North Path."
        },
        {
          "to": "cemetery-w",
          "label": "south",
          "keywords": [
            "south",
            "sunken family tombs"
          ],
          "description": "The way south leads to Sunken Family Tombs."
        }
      ],
      "map": {
        "x": -1,
        "y": 8
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "graveyard-north",
      "dig": {
        "text": "You scrape at the soil between the graves. Roots, a button, and nothing you would keep."
      },
      "name": "Iron Grate and North Path",
      "description": "A gravel road dips southward through an iron gate hanging crookedly from granite pillars, framed by towering evergreens and old oaks leading into the silent cemetery.",
      "lookText": "A gravel road dips southward through an iron gate hanging crookedly from granite pillars, framed by towering evergreens and old oaks leading into the silent cemetery.",
      "ambience": "The evergreens creak, and something moves in the grass that is not the wind.",
      "keywords": [
        "graveyard",
        "road",
        "gravel",
        "north",
        "grate"
      ],
      "objects": [
        "iron-grate",
        "evergreens"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "gatehouse",
          "label": "grate",
          "keywords": [
            "grate",
            "gate",
            "north",
            "back",
            "gatehouse"
          ],
          "description": "An iron grate, and the gatehouse beyond it."
        },
        {
          "to": "cemetery-nw",
          "label": "west",
          "keywords": [
            "west",
            "old oak grove"
          ],
          "description": "The way west leads to Old Oak Grove."
        },
        {
          "to": "cemetery-ne",
          "label": "east",
          "keywords": [
            "east",
            "mossy headstone slope"
          ],
          "description": "The way east leads to Mossy Headstone Slope."
        },
        {
          "to": "graveyard-road",
          "label": "south",
          "keywords": [
            "south",
            "road",
            "onwards",
            "deeper"
          ],
          "description": "The gravel road continues southwards."
        }
      ],
      "map": {
        "x": 0,
        "y": 8
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "cemetery-ne",
      "name": "Mossy Headstone Slope",
      "description": "Weathered headstones lean into choked thistle along a gentle rise, draped in damp moss as a slow-moving corpse drags through the dirt.",
      "lookText": "Weathered headstones lean into choked thistle along a gentle rise, draped in damp moss as a slow-moving corpse drags through the dirt.",
      "keywords": [
        "mossy headstone slope"
      ],
      "objects": [],
      "mobs": [
        "zombie~3"
      ],
      "exits": [
        {
          "to": "graveyard-north",
          "label": "west",
          "keywords": [
            "west",
            "iron grate and north path"
          ],
          "description": "The way west leads to Iron Grate and North Path."
        },
        {
          "to": "cemetery-e",
          "label": "south",
          "keywords": [
            "south",
            "east wall and needle gate"
          ],
          "description": "The way south leads to East Wall and Needle Gate."
        }
      ],
      "map": {
        "x": 1,
        "y": 8
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "cemetery-w",
      "name": "Sunken Family Tombs",
      "description": "Half-sunken limestone family tombs with cracked marble lintels sag into marshy hollows under decaying branches, sheltering restless dead who stir at the sound of intruding steps.",
      "lookText": "Half-sunken limestone family tombs with cracked marble lintels sag into marshy hollows under decaying branches, sheltering restless dead who stir at the sound of intruding steps.",
      "keywords": [
        "sunken family tombs"
      ],
      "objects": [
        "tomb-grate"
      ],
      "mobs": [
        "skeleton~2",
        "zombie~2"
      ],
      "exits": [
        {
          "to": "cemetery-nw",
          "label": "north",
          "keywords": [
            "north",
            "old oak grove"
          ],
          "description": "The way north leads to Old Oak Grove."
        },
        {
          "to": "graveyard-road",
          "label": "east",
          "keywords": [
            "east",
            "central gravel crossing"
          ],
          "description": "The way east leads to Central Gravel Crossing."
        },
        {
          "to": "cemetery-sw",
          "label": "south",
          "keywords": [
            "south",
            "root-split crypts"
          ],
          "description": "The way south leads to Root-Split Crypts."
        }
      ],
      "map": {
        "x": -1,
        "y": 9
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "graveyard-road",
      "dig": {
        "text": "You dig at the foot of a leaning stone. Somebody buried their savings before somebody buried them.",
        "coins": 12
      },
      "name": "Central Gravel Crossing",
      "description": "A central gravel four-way crossing is ringed by toppled gravestones and watchful old oak trees. Rotted hands and bleached bone jut from freshly disturbed graves across the path.",
      "lookText": "A central gravel four-way crossing is ringed by toppled gravestones and watchful old oak trees.",
      "ambience": "A loose stone tips somewhere behind you and settles.",
      "keywords": [
        "graveyard",
        "road",
        "gravel",
        "graves"
      ],
      "objects": [
        "evergreens",
        "graves",
        "grave-goods"
      ],
      "mobs": [
        "skeleton",
        "zombie"
      ],
      "exits": [
        {
          "to": "graveyard-north",
          "label": "north",
          "keywords": [
            "north",
            "back",
            "road"
          ],
          "description": "The gravel road continues northwards."
        },
        {
          "to": "cemetery-w",
          "label": "west",
          "keywords": [
            "west",
            "sunken family tombs"
          ],
          "description": "The way west leads to Sunken Family Tombs."
        },
        {
          "to": "cemetery-e",
          "label": "east",
          "keywords": [
            "east",
            "east wall and needle gate"
          ],
          "description": "The way east leads to East Wall and Needle Gate."
        },
        {
          "to": "graveyard-end",
          "label": "south",
          "keywords": [
            "south",
            "road",
            "onwards",
            "chapel"
          ],
          "description": "The gravel road continues southwards, toward a small building."
        }
      ],
      "map": {
        "x": 0,
        "y": 9
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "cemetery-e",
      "name": "East Wall and Needle Gate",
      "description": "A broken perimeter wall stands beneath ancient spreading oaks and tilted gravestones, opening east where dense pine needle beds and heavy spider webs engulf the tree line.",
      "lookText": "A broken perimeter wall stands beneath ancient spreading oaks and tilted gravestones, opening east where dense pine needle beds and heavy spider webs engulf the tree line.",
      "keywords": [
        "east wall and needle gate"
      ],
      "objects": [
        "broken-wall"
      ],
      "mobs": [
        "skeleton~4"
      ],
      "exits": [
        {
          "to": "cemetery-ne",
          "label": "north",
          "keywords": [
            "north",
            "mossy headstone slope"
          ],
          "description": "The way north leads to Mossy Headstone Slope."
        },
        {
          "to": "graveyard-road",
          "label": "west",
          "keywords": [
            "west",
            "central gravel crossing"
          ],
          "description": "The way west leads to Central Gravel Crossing."
        },
        {
          "to": "cemetery-se",
          "label": "south",
          "keywords": [
            "south",
            "collapsed mausoleum"
          ],
          "description": "The way south leads to Collapsed Mausoleum."
        },
        {
          "to": "arachnos-edge",
          "label": "east",
          "keywords": [
            "east",
            "web-forest edge"
          ],
          "description": "The way east leads to Web-Forest Edge."
        }
      ],
      "map": {
        "x": 1,
        "y": 9
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "cemetery-sw",
      "name": "Root-Split Crypts",
      "description": "Subterranean oak roots burst through flagstone floors and split stone tombs apart. Two putrid corpses linger over open graves, dull eyes unmoving until footfalls vibrate through the moss.",
      "lookText": "Subterranean oak roots burst through flagstone floors and split stone tombs apart.",
      "keywords": [
        "root-split crypts"
      ],
      "objects": [
        "split-crypts"
      ],
      "mobs": [
        "zombie~4",
        "zombie~5"
      ],
      "exits": [
        {
          "to": "cemetery-w",
          "label": "north",
          "keywords": [
            "north",
            "sunken family tombs"
          ],
          "description": "The way north leads to Sunken Family Tombs."
        },
        {
          "to": "graveyard-end",
          "label": "east",
          "keywords": [
            "east",
            "chapel forecourt"
          ],
          "description": "The way east leads to Chapel Forecourt."
        }
      ],
      "map": {
        "x": -1,
        "y": 10
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "graveyard-end",
      "name": "Chapel Forecourt",
      "description": "An open gravel forecourt flanked by weeping old oaks and twin tombs dead-ends before an ivy-choked stone chapel whose reinforced oak door remains sealed against the encroaching graveyard silence.",
      "lookText": "An open gravel forecourt flanked by weeping old oaks and twin tombs dead-ends before an ivy-choked stone chapel whose reinforced oak door remains sealed against the encroaching graveyard silence.",
      "ambience": "The chapel windows hold no light at all.",
      "keywords": [
        "graveyard",
        "chapel",
        "open space",
        "entrance"
      ],
      "objects": [
        "chapel-door"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "graveyard-road",
          "label": "north",
          "keywords": [
            "north",
            "back",
            "road"
          ],
          "description": "The gravel road continues northwards."
        },
        {
          "to": "cemetery-sw",
          "label": "west",
          "keywords": [
            "west",
            "root-split crypts"
          ],
          "description": "The way west leads to Root-Split Crypts."
        },
        {
          "to": "cemetery-se",
          "label": "east",
          "keywords": [
            "east",
            "collapsed mausoleum"
          ],
          "description": "The way east leads to Collapsed Mausoleum."
        },
        {
          "to": "chapel",
          "label": "chapel door",
          "keywords": [
            "chapel",
            "door",
            "south",
            "in",
            "inside",
            "entrance"
          ],
          "description": "The chapel door is made of dark wood.",
          "requires": [
            {
              "kind": "objectState",
              "id": "chapel-door.open",
              "op": "==",
              "value": true,
              "message": "The chapel door is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 0,
        "y": 10
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "cemetery-se",
      "name": "Collapsed Mausoleum",
      "description": "A caved-in granite tomb sits beneath a hollow old oak and shattered gravestones, sheltering armored undead among collapsed masonry and bone-strewn niches.",
      "lookText": "A caved-in granite tomb sits beneath a hollow old oak and shattered gravestones, sheltering armored undead among collapsed masonry and bone-strewn niches.",
      "keywords": [
        "collapsed mausoleum"
      ],
      "objects": [
        "ossuary-niche"
      ],
      "mobs": [
        "skeleton~5",
        "zombie~6"
      ],
      "exits": [
        {
          "to": "cemetery-e",
          "label": "north",
          "keywords": [
            "north",
            "east wall and needle gate"
          ],
          "description": "The way north leads to East Wall and Needle Gate."
        },
        {
          "to": "graveyard-end",
          "label": "west",
          "keywords": [
            "west",
            "chapel forecourt"
          ],
          "description": "The way west leads to Chapel Forecourt."
        }
      ],
      "map": {
        "x": 1,
        "y": 10
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "chapel",
      "name": "Desecrated Chapel",
      "description": "Mildewed pews and tarnished brass candlesticks stand scattered within the shadowy chapel walls amidst fallen plaster and rotting timber. Crouched near the altar, a bloated ghoul raises bloodied talons as the hinges groan.",
      "lookText": "Mildewed pews and tarnished brass candlesticks stand scattered within the shadowy chapel walls amidst fallen plaster and rotting timber.",
      "ambience": "Someone keeps this room cleaner than the rest of the graveyard.",
      "keywords": [
        "chapel",
        "inside",
        "benches",
        "windows"
      ],
      "objects": [
        "benches",
        "chapel-windows",
        "candlestick"
      ],
      "mobs": [
        "ghoul"
      ],
      "exits": [
        {
          "to": "graveyard-end",
          "label": "chapel door",
          "keywords": [
            "door",
            "north",
            "out",
            "outside"
          ],
          "description": "The chapel door, and the graveyard beyond it."
        }
      ],
      "map": {
        "x": 2,
        "y": 10
      },
      "terrain": "ruins",
      "level": 3
    },
    {
      "id": "arachnos-edge",
      "name": "Web-Forest Edge",
      "description": "Pine branches droop under heavy curtains of sticky white gossamer as the forest closes in, muffling all woodland sounds into deadened stillness.",
      "lookText": "Pine branches droop under heavy curtains of sticky white gossamer as the forest closes in, muffling all woodland sounds into deadened stillness.",
      "ambience": "Water ticks off the webs and lands somewhere out of sight.",
      "keywords": [
        "arachnos",
        "forest",
        "web",
        "mist",
        "edge",
        "trees"
      ],
      "objects": [
        "web-strands",
        "silk-bundle"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "cemetery-e",
          "label": "west",
          "keywords": [
            "west",
            "east wall and needle gate"
          ],
          "description": "The way west leads to East Wall and Needle Gate."
        },
        {
          "to": "arachnos-threads",
          "label": "deeper in",
          "keywords": [
            "deeper",
            "east",
            "in",
            "forest",
            "path"
          ],
          "description": "The needle path goes deeper into the web."
        }
      ],
      "map": {
        "x": 7,
        "y": 7
      },
      "terrain": "forest",
      "level": 4
    },
    {
      "id": "arachnos-threads",
      "name": "Tangled Threads",
      "description": "Thick cables of gray silk span the gap between ancient trunks like tripwires. Chittering mandibles clack above the canopy as bloated arachnids scuttle across trembling strands.",
      "lookText": "Thick cables of gray silk span the gap between ancient trunks like tripwires.",
      "ambience": "Silk creaks the way rope creaks under load.",
      "keywords": [
        "arachnos",
        "hollow",
        "web",
        "silk",
        "cocoons",
        "threads"
      ],
      "objects": [
        "wrapped-trees",
        "cocooned-shapes",
        "cocoon-purse"
      ],
      "mobs": [
        "giant-spider",
        "hollow-spider"
      ],
      "exits": [
        {
          "to": "arachnos-edge",
          "label": "west",
          "keywords": [
            "west",
            "back",
            "out",
            "edge"
          ],
          "description": "The path back to the edge of the forest."
        },
        {
          "to": "arachnos-pool",
          "label": "north",
          "keywords": [
            "north",
            "pool",
            "water",
            "mist"
          ],
          "description": "Mist thickens to the north, where the ground turns wet."
        },
        {
          "to": "arachnos-lair",
          "label": "east",
          "keywords": [
            "east",
            "deeper",
            "lair",
            "brood"
          ],
          "description": "The web draws aside into a wider, darker hollow."
        }
      ],
      "map": {
        "x": 6,
        "y": 7
      },
      "terrain": "forest",
      "level": 4
    },
    {
      "id": "arachnos-pool",
      "name": "The Still Pool",
      "description": "Black water rests glass-smooth beneath a dense dome of woven web. A slow drip falls from the silk canopy above, disturbing the surface before ripples break gently against the muddy margin.",
      "lookText": "Black water rests glass-smooth beneath a dense dome of woven web.",
      "ambience": "The pool takes a long time to settle after a drip.",
      "keywords": [
        "arachnos",
        "pool",
        "water",
        "mist",
        "clearing"
      ],
      "objects": [
        "still-pool",
        "low-web",
        "drowned-purse"
      ],
      "mobs": [
        "hunter-spider"
      ],
      "exits": [
        {
          "to": "arachnos-threads",
          "label": "south",
          "keywords": [
            "south",
            "back",
            "hollow",
            "threads"
          ],
          "description": "The wet ground gives way to the needle path again."
        },
        {
          "to": "watchtower-pond",
          "label": "west",
          "keywords": [
            "west",
            "watchtower pond"
          ],
          "description": "The way west leads to Watchtower Pond."
        }
      ],
      "map": {
        "x": 2,
        "y": 6
      },
      "terrain": "forest",
      "level": 4
    },
    {
      "id": "arachnos-lair",
      "name": "The Web-Lair",
      "description": "A cavernous cocoon of sheet-web suspends calcified prey and hollowed armor plates above the forest floor. In the center of the web ceiling, multiple crimson eyes burn through the gloom as an enormous arachnid descends with unnerving grace.",
      "lookText": "A cavernous cocoon of sheet-web suspends calcified prey and hollowed armor plates above the forest floor.",
      "ambience": "Something clicks, once, at the far edge of the light.",
      "keywords": [
        "arachnos",
        "lair",
        "queen",
        "brood",
        "husks",
        "web"
      ],
      "objects": [
        "egg-sac",
        "amber-egg",
        "bone-totem"
      ],
      "mobs": [
        "queen-spider"
      ],
      "exits": [
        {
          "to": "arachnos-threads",
          "label": "west",
          "keywords": [
            "west",
            "back",
            "out",
            "hollow"
          ],
          "description": "The way back into the threaded hollow."
        }
      ],
      "map": {
        "x": 8,
        "y": 7
      },
      "terrain": "forest",
      "level": 4
    }
  ],
  "objects": [
    {
      "id": "wooden-door",
      "name": "Wooden Door",
      "difficulty": "easy",
      "shortName": "door",
      "description": "The door is banded with iron gone orange with rust. The lock is old, but stubborn.",
      "keywords": [
        "door",
        "wooden",
        "gate",
        "entrance",
        "oak"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "unlock",
        "pick_lock",
        "listen",
        "push",
        "pull"
      ],
      "state": {
        "open": false,
        "locked": true
      },
      "kind": "feature",
      "fixed": true,
      "responses": {
        "knock": "You knock. The sound goes up the tower and does not come back down. Then, very late, one knock.",
        "examine": "Scratches cluster around the keyhole, as though someone tried the lock often and without success. The hinges are on the inside.",
        "listen": "Beyond the door, something creaks — slow and deliberate, like a rope in the wind.",
        "push": "You push. The door holds fast in its frame.",
        "pull": "You haul on the iron ring. The hinges groan, but the door is barred from the far side."
      },
      "refusals": {
        "attack": "The oak is a hand thick and bound with iron. Only the lock will move it."
      },
      "level": 1
    },
    {
      "id": "ivy",
      "name": "Thick Ivy",
      "shortName": "ivy",
      "description": "Ivy climbs the gatehouse wall, thick as a man's arm in places.",
      "keywords": [
        "ivy",
        "vine",
        "vines",
        "creeper",
        "growth"
      ],
      "actions": [
        "examine",
        "search",
        "pull"
      ],
      "kind": "feature",
      "fixed": true,
      "reveals": {
        "search": [
          "rusted-hook"
        ]
      },
      "responses": {
        "search": "You part the ivy with both hands. Something glints on a rusted hook behind it, and the leaves sigh shut again.",
        "pull": "You pull a strand of ivy free. It comes away with a sound like tearing paper."
      },
      "level": 1
    },
    {
      "id": "rusted-hook",
      "name": "Rusted Hook",
      "shortName": "hook",
      "description": "A rusted hook, and a small iron key hanging from it.",
      "keywords": [
        "hook",
        "key",
        "iron",
        "rusty"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "iron-key",
      "hidden": true,
      "discoveryText": "A rusted hook behind the ivy holds a small iron key.",
      "level": 1
    },
    {
      "id": "rubble",
      "name": "Heap of Rubble",
      "shortName": "rubble",
      "description": "Broken stone from the fallen parapet, heaped against the wall.",
      "keywords": [
        "rubble",
        "stones",
        "debris",
        "rocks"
      ],
      "actions": [
        "examine",
        "search",
        "push"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "You shift a few stones. Beetles, dust, and nothing worth carrying.",
        "push": "The heap shifts and settles with a dry rattle."
      },
      "level": 1
    },
    {
      "id": "signpost",
      "name": "Weathered Signpost",
      "shortName": "sign",
      "description": "A leaning post with a carved board. The paint has gone; the letters are cut deep: THE WATCHTOWER.",
      "keywords": [
        "sign",
        "signpost",
        "post",
        "marker",
        "board"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "level": 1
    },
    {
      "id": "chest",
      "name": "Iron-Bound Chest",
      "difficulty": "easy",
      "breakDifficulty": "easy",
      "shortName": "chest",
      "description": "An iron-bound chest against the far wall. The lock is bright where hands have worried at it.",
      "keywords": [
        "chest",
        "box",
        "container",
        "wooden",
        "lid"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "pick_lock",
        "unlock",
        "search",
        "attack"
      ],
      "state": {
        "locked": true,
        "open": false,
        "hp": 8
      },
      "hp": 8,
      "contents": [
        "silver-locket",
        "journal-page"
      ],
      "responses": {
        "listen": "You put your ear to the chest. Nothing moves inside.",
        "examine": "An iron-bound chest, older than the tower it sits in. The lid is carved with a tower and a bell."
      },
      "level": 1
    },
    {
      "id": "armor",
      "name": "Suit of Plate Armor",
      "breakDifficulty": "simple",
      "shortName": "armor",
      "description": "A suit of plate armor stands against the wall on a wooden frame. The visor is closed. Dust lies on its shoulders like snow.",
      "keywords": [
        "armor",
        "armour",
        "suit",
        "knight",
        "statue",
        "plate"
      ],
      "actions": [
        "examine",
        "search",
        "listen",
        "attack",
        "push",
        "pull"
      ],
      "state": {
        "hp": 8
      },
      "hp": 8,
      "kind": "feature",
      "fixed": true,
      "reveals": {
        "search": [
          "armor-cavity"
        ]
      },
      "responses": {
        "examine": "The armor is empty — you think. Its gauntlets are clenched. The breastplate is dented in one place, as if something struck it from inside.",
        "listen": "You listen at the visor. Silence, then a faint tick of metal cooling.",
        "push": "The armor rocks on its frame and settles. Something inside it shifts with a dull clank.",
        "pull": "You take the gauntlet and pull. The arm comes up an inch, then jams against the stand.",
        "search": "You work the breastplate loose. It is hollow, and a brass key lies in the dark inside it."
      },
      "level": 1
    },
    {
      "id": "armor-cavity",
      "name": "Armor Cavity",
      "shortName": "cavity",
      "description": "A hollow space behind the breastplate. A brass key lies within.",
      "keywords": [
        "cavity",
        "hollow",
        "inside",
        "armor",
        "key",
        "brass"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "brass-key",
      "hidden": true,
      "discoveryText": "The breastplate is hollow, and a brass key rests inside it.",
      "level": 1
    },
    {
      "id": "staircase",
      "name": "Spiral Staircase",
      "difficulty": "simple",
      "shortName": "staircase",
      "description": "A spiral staircase climbs the inner wall. Several steps are cracked.",
      "keywords": [
        "staircase",
        "stairs",
        "steps",
        "spiral",
        "up"
      ],
      "actions": [
        "examine",
        "climb",
        "listen",
        "descend"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "The stairs creak, though no one is on them.",
        "examine": "The treads are worn hollow in the middle. Near the top, one step has cracked clean through."
      },
      "level": 1
    },
    {
      "id": "footprints",
      "name": "Bare Footprints",
      "difficulty": "simple",
      "shortName": "footprints",
      "description": "Bare footprints cross the dust, small and bare, leading toward the far wall and stopping at nothing.",
      "keywords": [
        "footprints",
        "tracks",
        "prints",
        "marks",
        "trail"
      ],
      "actions": [
        "examine",
        "follow",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "reveals": {
        "follow": [
          "trapdoor"
        ],
        "search": [
          "trapdoor"
        ]
      },
      "responses": {
        "follow": "You crouch low. The prints are a child's, and they end at a seam in the flagstones — a trapdoor, half-hidden by dust.",
        "examine": "Small bare feet, walking a straight line to the wall and then simply stopping. No prints come back."
      },
      "level": 1
    },
    {
      "id": "damaged-wall",
      "name": "Damaged Wall",
      "difficulty": "easy",
      "breakDifficulty": "easy",
      "shortName": "wall",
      "description": "A section of the wall has slumped inward, held up by little more than habit.",
      "keywords": [
        "wall",
        "damage",
        "damaged",
        "crack",
        "cracks",
        "stones"
      ],
      "actions": [
        "examine",
        "push",
        "attack",
        "search"
      ],
      "state": {
        "hp": 6
      },
      "hp": 6,
      "kind": "feature",
      "fixed": true,
      "reveals": {
        "push": [
          "sealed-letter"
        ],
        "search": [
          "sealed-letter"
        ]
      },
      "responses": {
        "examine": "The mortar is crumbling. Behind the loose stones there is a dark gap, and something pale wedged in it.",
        "push": "You set your shoulder to the wall and heave. The stones shift, but hold.",
        "search": "You work a loose stone free. The gap behind it runs deeper than it looks, and whatever is wedged there slides forward."
      },
      "level": 1
    },
    {
      "id": "sealed-letter",
      "name": "Sealed Letter",
      "shortName": "letter",
      "description": "A sealed letter, wedged in the gap behind the stones. The wax is a tower.",
      "keywords": [
        "letter",
        "sealed",
        "envelope",
        "paper",
        "note"
      ],
      "actions": [
        "examine",
        "take",
        "open",
        "close"
      ],
      "itemId": "sealed-letter",
      "state": {
        "open": false
      },
      "hidden": true,
      "discoveryText": "A sealed letter falls from the gap in the wall.",
      "level": 1
    },
    {
      "id": "hearth",
      "name": "Cold Hearth",
      "shortName": "hearth",
      "description": "A cold hearth, choked with ash and the ends of burnt sticks.",
      "keywords": [
        "hearth",
        "fireplace",
        "chimney",
        "ashes",
        "fire"
      ],
      "actions": [
        "examine",
        "search",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "You rake the ashes with your fingers. A child's wooden soldier, half burnt. Nothing else.",
        "listen": "The chimney sighs with wind. Far above, a shutter taps."
      },
      "level": 1
    },
    {
      "id": "trapdoor",
      "name": "Trapdoor",
      "difficulty": "simple",
      "shortName": "trapdoor",
      "description": "A square trapdoor in the flagstones, its iron ring furred with rust.",
      "keywords": [
        "trapdoor",
        "hatch",
        "cellar",
        "floor"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "descend",
        "climb",
        "listen"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true,
      "hidden": true,
      "discoveryText": "A trapdoor lies half-hidden in the dust of the flagstones.",
      "responses": {
        "listen": "From below comes the slow drip of water into water.",
        "examine": "The hinges are sound. The ring is cold enough to bite."
      },
      "level": 1
    },
    {
      "id": "vigil-brazier",
      "name": "Wardens' Vigil Brazier",
      "shortName": "brazier",
      "description": "A small bronze brazier burning with steady, smokeless warmth, a worn bench beside it. A good place to rest.",
      "keywords": [
        "brazier",
        "bench",
        "shrine",
        "pegs",
        "vigil"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "restful": 2
    },
    {
      "id": "vigil-ledger",
      "name": "Wardens' Vigil Ledger",
      "shortName": "ledger",
      "description": "Nine Warden signatures. A carefully folded, yellowed newspaper clipping from March 1961, about an electrical substation, is tucked between the pages.",
      "keywords": [
        "ledger",
        "roster",
        "signatures",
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
      "id": "arrow-slits",
      "name": "Arrow Slits",
      "shortName": "slits",
      "description": "Narrow openings that look back over the approach, and on toward Midgaard.",
      "keywords": [
        "slits",
        "arrow",
        "window"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "bell",
      "name": "Bronze Bell",
      "breakDifficulty": "simple",
      "shortName": "bell",
      "description": "A great bronze bell hangs from the ceiling beam, green with age. A frayed rope hangs from its clapper.",
      "keywords": [
        "bell",
        "bronze",
        "rope",
        "chime"
      ],
      "actions": [
        "examine",
        "attack",
        "push",
        "pull",
        "listen"
      ],
      "state": {
        "hp": 6
      },
      "hp": 6,
      "kind": "feature",
      "fixed": true,
      "responses": {
        "examine": "The bell is older than the tower. Something is scratched into its lip: a line of small, careful letters.",
        "listen": "You hear only wind through the broken windows.",
        "pull": "You haul on the rope. The bell answers once — a low note that goes on too long.",
        "push": "The bell swings a hand's width and tolls, soft and sour."
      },
      "level": 1
    },
    {
      "id": "nest",
      "name": "Raven's Nest",
      "shortName": "nest",
      "description": "A raven's nest wedged in the corner of a window frame, built of twigs and wire.",
      "keywords": [
        "nest",
        "raven",
        "bird",
        "twigs"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "reveals": {
        "search": [
          "raven-feather"
        ]
      },
      "responses": {
        "search": "You reach into the nest. Twigs, wire, a bottle cap, and one long black feather, still glossy."
      },
      "level": 1
    },
    {
      "id": "raven-feather",
      "name": "Raven's Feather",
      "shortName": "feather",
      "description": "A black feather, longer than your hand, still glossy.",
      "keywords": [
        "feather",
        "raven",
        "black",
        "bird"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "raven-feather",
      "hidden": true,
      "discoveryText": "A long black feather lies in the nest.",
      "level": 1
    },
    {
      "id": "window",
      "name": "Broken Window",
      "shortName": "window",
      "description": "The glass is gone. Below, the moor rolls away in grey waves, and the road you came by is a thin brown line.",
      "keywords": [
        "window",
        "windows",
        "view",
        "moor",
        "glass"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Wind, and far off, the sea. Nothing else."
      },
      "level": 1
    },
    {
      "id": "barrels",
      "name": "Stack of Barrels",
      "shortName": "barrels",
      "description": "Three barrels against the wall, two split and dry, one still hooped.",
      "keywords": [
        "barrel",
        "barrels",
        "cask",
        "casks"
      ],
      "actions": [
        "examine",
        "search",
        "open",
        "push"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Behind the barrels you find a nest of straw and a few small bones. Something lived here, once.",
        "open": "You pry the lid off the sound barrel. It is empty, and smells of vinegar.",
        "push": "The barrels scrape across the stone and settle."
      },
      "level": 1
    },
    {
      "id": "well",
      "name": "Stone Well",
      "shortName": "well",
      "description": "A stone well opens in the floor. The rope is gone; the bucket is not. Water echoes far below.",
      "keywords": [
        "well",
        "shaft",
        "water",
        "hole"
      ],
      "actions": [
        "examine",
        "listen",
        "pull"
      ],
      "kind": "feature",
      "fixed": true,
      "refusals": {
        "climb": "You put a boot on the rim. The stones are slick with seep and there is nowhere to set your weight. Only the bucket goes down there.",
        "descend": "You swing a leg over the rim and stop. The shaft is too narrow and the stones too slick to trust.",
        "move": "The well is a shaft, not a passage. The rope would not hold you, and the bucket is the only thing it carries."
      },
      "responses": {
        "listen": "Far below, water moves. Or something moves in the water.",
        "pull": "You haul on the old rope. The bucket rises a hand’s width, then the rope frays and it drops back with a distant splash.",
        "examine": "The stones are slick. The bucket hangs by a thread of old rope, and it is full."
      },
      "level": 1
    },
    {
      "id": "strongbox",
      "name": "Iron Strongbox",
      "difficulty": "average",
      "breakDifficulty": "average",
      "shortName": "strongbox",
      "description": "A small iron strongbox, heavier than it looks.",
      "keywords": [
        "strongbox",
        "box",
        "chest",
        "safe",
        "iron"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "pick_lock",
        "unlock",
        "listen",
        "disarm",
        "attack"
      ],
      "state": {
        "locked": true,
        "open": false,
        "hp": 10
      },
      "contents": [
        "silver-purse"
      ],
      "trap": {
        "skill": "lockpicking",
        "difficulty": "average",
        "description": "A needle sits in the lock plate, wired to the lid. It is very fine, and it is very much loaded.",
        "triggerText": "The lid lifts a hair and the needle snaps up into your fingers. Your hand goes numb to the wrist.",
        "disarmText": "You hold the needle down with one nail and slip its wire off the pin. The lid is yours.",
        "failText": "The wire twitches under your nail and you snatch your hand back. It is still armed."
      },
      "responses": {
        "listen": "Something shifts inside when you lift it.",
        "examine": "The lock is new. The box is old. Someone has been here since the tower emptied."
      },
      "hp": 10,
      "level": 1
    },
    {
      "id": "pond-water",
      "name": "Dark Water",
      "shortName": "water",
      "description": "It reflects the tower's empty windows without a ripple. Something with many legs has walked the eastern bank.",
      "keywords": [
        "water",
        "pond",
        "reeds",
        "tracks",
        "bank"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "oak-roots",
      "name": "Knotted Roots",
      "shortName": "roots",
      "description": "Roots thick as your leg, split round the stones. Something small and silver is caught in them.",
      "keywords": [
        "roots",
        "knotted"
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
        "silver-ring"
      ],
      "level": 3
    },
    {
      "id": "iron-grate",
      "name": "Iron Grate",
      "shortName": "grate",
      "description": "Solid iron bars, rusted at the joints, set into the wall between the graveyard and the gatehouse. It swings on one hinge and is not locked.",
      "keywords": [
        "grate",
        "gate",
        "bars",
        "iron",
        "north"
      ],
      "actions": [
        "examine",
        "listen",
        "push",
        "open"
      ],
      "refusals": {
        "attack": "Rust flakes off under your blows, and there is plenty of iron beneath it."
      },
      "level": 3
    },
    {
      "id": "evergreens",
      "name": "Dark Evergreen Trees",
      "difficulty": "easy",
      "shortName": "evergreens",
      "description": "Dark evergreens crowd both sides of the road, thick enough to hold the daylight out. Their needles are dry and their branches hang low.",
      "keywords": [
        "evergreens",
        "trees",
        "pines",
        "dark",
        "trees"
      ],
      "actions": [
        "examine",
        "search",
        "listen",
        "climb"
      ],
      "level": 3
    },
    {
      "id": "grave-goods",
      "name": "Grave Goods",
      "shortName": "grave goods",
      "description": "A handful of coins and a rusted buckle, left for someone who never came back for them.",
      "keywords": [
        "coins",
        "buckle",
        "grave goods",
        "offering"
      ],
      "hidden": true,
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "grave-coins",
      "level": 3
    },
    {
      "id": "tomb-grate",
      "name": "Rusted Tomb Grate",
      "shortName": "grate",
      "description": "A rusted grate across a sunken family tomb.",
      "keywords": [
        "grate",
        "rusted",
        "tomb"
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
        "thin-draught"
      ],
      "level": 3
    },
    {
      "id": "graves",
      "name": "Graves Among The Trees",
      "shortName": "graves",
      "description": "Graves stand between the evergreens, most of them worn past reading. A few names survive: WARDEN, and below it, smaller, a child.",
      "keywords": [
        "graves",
        "headstones",
        "stones",
        "tombstones",
        "names"
      ],
      "actions": [
        "examine",
        "search",
        "listen"
      ],
      "reveals": {
        "search": [
          "grave-goods"
        ]
      },
      "level": 3
    },
    {
      "id": "broken-wall",
      "name": "Perimeter Wall",
      "shortName": "wall",
      "description": "Broken along most of its length. East of it the pines are bound together with web.",
      "keywords": [
        "wall",
        "gap",
        "perimeter"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "level": 3
    },
    {
      "id": "split-crypts",
      "name": "Split Crypts",
      "shortName": "crypts",
      "description": "Oak roots have burst the flagstones and split the tombs from below.",
      "keywords": [
        "crypts",
        "tombs",
        "roots",
        "graves"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "level": 3
    },
    {
      "id": "chapel-door",
      "name": "Chapel Door",
      "breakDifficulty": "simple",
      "shortName": "chapel door",
      "description": "Dark wood, banded with iron, and shut. The handle is cold enough to sting.",
      "keywords": [
        "door",
        "chapel door",
        "wood",
        "entrance"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "push",
        "listen",
        "attack"
      ],
      "state": {
        "open": false
      },
      "hp": 20,
      "responses": {
        "knock": "You knock on the cold wood. Inside, something stops chewing."
      },
      "level": 3
    },
    {
      "id": "ossuary-niche",
      "name": "Ossuary Niche",
      "shortName": "niche",
      "description": "A niche heaped with old bone. Somebody was laid here with more than a shroud.",
      "keywords": [
        "niche",
        "ossuary"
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
        "grave-coins"
      ],
      "level": 3
    },
    {
      "id": "benches",
      "name": "Rows Of Worn Wooden Benches",
      "shortName": "benches",
      "description": "A few rows of worn wooden benches, polished by people who are no longer here to sit on them.",
      "keywords": [
        "benches",
        "rows",
        "seats",
        "wood"
      ],
      "actions": [
        "examine",
        "search",
        "listen"
      ],
      "level": 3
    },
    {
      "id": "chapel-windows",
      "name": "Tiny Windows",
      "shortName": "windows",
      "description": "Tiny windows of dark brown glass. They do not let much light through, and what does get through is the colour of old tea.",
      "keywords": [
        "windows",
        "glass",
        "light"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "level": 3
    },
    {
      "id": "candlestick",
      "name": "Brass Candlestick",
      "shortName": "candlestick",
      "description": "A heavy brass candlestick, bent at the base where something gripped it too hard.",
      "keywords": [
        "candlestick",
        "brass",
        "candle",
        "holder"
      ],
      "actions": [
        "examine",
        "take",
        "listen"
      ],
      "itemId": "chapel-candlestick",
      "level": 3
    },
    {
      "id": "web-strands",
      "name": "Strands Of Web",
      "shortName": "web",
      "description": "Strands as thick as pack-cord, beaded with mist. They are not spun at random: they cross the path at the height of a tall mans shoulder and again at his knees.",
      "keywords": [
        "web",
        "web-strands",
        "strands",
        "silk",
        "threads"
      ],
      "actions": [
        "examine",
        "search",
        "listen"
      ],
      "reveals": {
        "search": [
          "silk-bundle"
        ]
      },
      "responses": {
        "listen": "The web hums, faintly, the way a fence wire hums in wind."
      },
      "level": 4
    },
    {
      "id": "silk-bundle",
      "name": "Silk-Wrapped Bundle",
      "shortName": "bundle",
      "description": "A bundle no bigger than a fist, wound in silk so fine it looks like a cocoon for something small. It is warm, which it has no business being.",
      "keywords": [
        "bundle",
        "silk",
        "package",
        "cocoon"
      ],
      "hidden": true,
      "discoveryText": "Halfway up a strand, wound tight and pale, there is a bundle.",
      "actions": [
        "examine",
        "take",
        "listen"
      ],
      "itemId": "spider-silk",
      "responses": {
        "listen": "Something inside it shifts, once, and stops."
      },
      "level": 4
    },
    {
      "id": "wrapped-trees",
      "name": "Wrapped Trees",
      "shortName": "trees",
      "description": "The trunks are wound to their crowns, and ropes of silk run from one to the next, tight as rigging.",
      "keywords": [
        "trees",
        "tree",
        "trunks",
        "rope",
        "ropes",
        "silk rope"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "The ropes creak as if something heavy had just shifted its weight on them."
      },
      "refusals": {
        "climb": "The silk takes your hand and does not want to give it back. You tear free, and leave the climbing to what lives here."
      },
      "level": 4
    },
    {
      "id": "cocooned-shapes",
      "name": "Shapes In The Silk",
      "shortName": "shapes",
      "description": "Men and animals, mostly, hung from the roof of the hollow and spun shut. They turn a little when the silk takes the wind, and the silk holds them without any noise at all.",
      "keywords": [
        "shapes",
        "cocoons",
        "bodies",
        "silk",
        "hung"
      ],
      "actions": [
        "examine",
        "search",
        "listen",
        "cut"
      ],
      "reveals": {
        "search": [
          "cocoon-purse"
        ]
      },
      "responses": {
        "listen": "The silk creaks. One of the shapes creaks back, a beat too late. Whatever is inside is still alive, and a blade would let it out."
      },
      "cutText": "Your blade goes into the silk and it gives with a wet snap. The bundle drops, splits, and unfolds into legs.",
      "releases": "hollow-spider",
      "level": 4
    },
    {
      "id": "cocoon-purse",
      "name": "Purse Held Fast In Silk",
      "shortName": "purse",
      "description": "A drawstring purse pushed through the silk of a cocoon at hip height, dropped by someone who had other things to think about.",
      "keywords": [
        "purse",
        "coins",
        "money",
        "silk"
      ],
      "hidden": true,
      "discoveryText": "Something heavy has worked loose from one of the cocoons and hangs in a knot of silk.",
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "silver-purse",
      "level": 4
    },
    {
      "id": "still-pool",
      "name": "The Still Pool",
      "shortName": "pool",
      "description": "Black water, so still that the mist sits on it without breaking. The bottom is somewhere far enough down to be a guess.",
      "keywords": [
        "pool",
        "water",
        "black",
        "still"
      ],
      "actions": [
        "examine",
        "listen",
        "search"
      ],
      "reveals": {
        "search": [
          "drowned-purse"
        ]
      },
      "responses": {
        "listen": "Water moves under the surface, slowly, in more than one place."
      },
      "level": 4
    },
    {
      "id": "low-web",
      "name": "Web Strung Over The Water",
      "shortName": "web",
      "description": "A sheet of web slung low over the pool, anchored to two roots. It is strung to catch whatever comes down to drink, and it is currently empty.",
      "keywords": [
        "web",
        "silk",
        "sheet",
        "water"
      ],
      "actions": [
        "examine",
        "pull",
        "listen"
      ],
      "responses": {
        "pull": "You take hold and pull. The web comes away with a sound like a tearing sail, and stays stuck to your hand.",
        "listen": "The web takes the wind off the pool and shivers."
      },
      "level": 4
    },
    {
      "id": "drowned-purse",
      "name": "Coins In The Shallows",
      "shortName": "coins",
      "description": "A handful of green coins trodden into the mud at the edge of the pool, where somebody was dragged in and let go.",
      "keywords": [
        "coins",
        "money",
        "mud",
        "shallow"
      ],
      "hidden": true,
      "discoveryText": "At the rim of the pool, half a step into the mud, coins catch what light there is.",
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "grave-coins",
      "level": 4
    },
    {
      "id": "egg-sac",
      "name": "Brood Sac",
      "shortName": "sac",
      "description": "One of the sacs along the wall, drum-tight and moving very slightly, as though the thing inside were turning over in its sleep. There are more of them than you want to count.",
      "keywords": [
        "sac",
        "egg",
        "brood",
        "silk",
        "wall"
      ],
      "actions": [
        "examine",
        "search",
        "listen"
      ],
      "reveals": {
        "search": [
          "amber-egg"
        ]
      },
      "responses": {
        "listen": "The sac gives out a dry, papery rattle, and then is quiet again."
      },
      "level": 4
    },
    {
      "id": "amber-egg",
      "name": "Amber Egg",
      "shortName": "egg",
      "description": "An egg the size of your fist, the colour of old honey, and heavy. Whatever is inside it knocks against the shell when you tilt it.",
      "keywords": [
        "egg",
        "amber",
        "shell"
      ],
      "hidden": true,
      "discoveryText": "Tucked behind the sac, dry and amber-coloured, is an egg.",
      "actions": [
        "examine",
        "take",
        "open"
      ],
      "itemId": "amber-egg",
      "level": 4
    },
    {
      "id": "bone-totem",
      "name": "Totem Of Bones",
      "shortName": "totem",
      "description": "Bones lashed into a rough figure with silk, and hung about with small things taken from the people the Queen has eaten. It is a warning, or a larder, or both.",
      "keywords": [
        "totem",
        "bones",
        "figure",
        "offering"
      ],
      "actions": [
        "examine",
        "push",
        "listen"
      ],
      "responses": {
        "push": "You shove the totem. It rocks on its lashing and settles, and somewhere in the dark a great many legs shift.",
        "listen": "The bones knock together in the draught, softly, like someone counting."
      },
      "level": 4
    },
    {
      "id": "corpse",
      "name": "Your Corpse",
      "shortName": "corpse",
      "description": "It is you, down to the scar on the thumb, and a little smaller than you expected. Nobody should have to see this.",
      "keywords": [
        "corpse",
        "body",
        "remains"
      ],
      "actions": [
        "examine"
      ],
      "state": {
        "open": true
      },
      "contents": [],
      "kind": "feature",
      "fixed": true,
      "level": 1
    }
  ]
};
