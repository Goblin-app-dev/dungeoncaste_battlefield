import type { Area } from '../../models/types';

/**
 * The Weeping Warrens (WAR_01–WAR_56), Levels 3–10: subterranean chalk drains,
 * hand-smoothed clay galleries, brine sumps, ossuary looms, and the Silver Mirror-Vat.
 */
export const weepingWarrens: Area = {
  "title": "The Weeping Warrens",
  "terrain": "cave",
  "levels": [
    3,
    10
  ],
  "way": "down through the iron drain grate on Main Street East",
  "level": 3,
  "rooms": [
    {
      "id": "war-01",
      "name": "Market-Gate Iron Grate",
      "terrain": "dungeon",
      "description": "Directly beneath the heavy iron grate set into the cobblestones between Market Square and Midgaard’s East Gate. Damp brick walls weep chalky white condensation while cart rumbles and boots echo faintly overhead.",
      "lookText": "Directly beneath the heavy iron grate set into the cobblestones between Market Square and Midgaard’s East Gate.",
      "ambience": "Footsteps pass directly across the iron grate between Market Square and the East Gate above, unaware of the pale, featureless shapes waiting in the dark below.",
      "keywords": [
        "war-01",
        "market-gate iron grate"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank"
      ],
      "exits": [
        {
          "to": "street-east",
          "label": "up",
          "keywords": [
            "up",
            "street",
            "grate",
            "midgaard",
            "out"
          ],
          "description": "An iron ladder climbs up to the street grate on Main Street East in Midgaard."
        },
        {
          "to": "war-02",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-03",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 135,
        "y": 10
      },
      "noWander": true
    },
    {
      "id": "war-02",
      "name": "Weeping Masonry",
      "terrain": "dungeon",
      "description": "Lukewarm moisture beads along calcified mortar lines. A smooth, putty-pale humanoid stands motionless in the corner—completely hairless and poreless, with no eyes, mouth, breasts, or genitalia.",
      "lookText": "Lukewarm moisture beads along calcified mortar lines.",
      "ambience": "A distant scream echoes faintly through the stone shafts below before dying into wet stillness.",
      "keywords": [
        "war-02",
        "weeping masonry"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank~2"
      ],
      "exits": [
        {
          "to": "war-01",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-06",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-04",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 135,
        "y": 11
      }
    },
    {
      "id": "war-03",
      "name": "Silt-Choked Sluice",
      "terrain": "dungeon",
      "description": "Gray silt and mineral runoff pool ankle-to-knee deep across a narrow drainage channel. Smooth, featureless silhouettes shift beneath the murky water.",
      "lookText": "Gray silt and mineral runoff pool ankle-to-knee deep across a narrow drainage channel.",
      "ambience": "A thin, mournful moan drifts from the culvert bend ahead.",
      "keywords": [
        "war-03",
        "silt-choked sluice"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank~3",
        "tunnel-crawler"
      ],
      "exits": [
        {
          "to": "war-01",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-04",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-05",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 136,
        "y": 10
      }
    },
    {
      "id": "war-04",
      "name": "Collapsed Shoring",
      "terrain": "dungeon",
      "description": "Rotting oak crossbeams and broken chalk slabs litter the passage floor. Gaps between fallen timbers open toward a cramped side alcove.",
      "lookText": "Rotting oak crossbeams and broken chalk slabs litter the passage floor.",
      "ambience": "Somewhere deep beneath the collapsed timber, a muffled scream reverberates along the stone.",
      "keywords": [
        "war-04",
        "collapsed shoring"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank~4",
        "tunnel-crawler~2"
      ],
      "exits": [
        {
          "to": "war-03",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-02",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-07",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 136,
        "y": 11
      }
    },
    {
      "id": "war-05",
      "name": "Surveyor’s Mud-Locked Cache",
      "terrain": "dungeon",
      "description": "A dry pocket behind the eastern sluice where an old municipal iron box sits half-buried in dried white chalk.",
      "lookText": "A dry pocket behind the eastern sluice where an old municipal iron box sits half-buried in dried white chalk.",
      "ambience": "A faint, hollow moan filters through a hairline crack in the eastern wall.",
      "keywords": [
        "war-05",
        "surveyor’s mud-locked cache"
      ],
      "objects": [],
      "mobs": [
        "tunnel-crawler~3"
      ],
      "exits": [
        {
          "to": "war-03",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        }
      ],
      "map": {
        "x": 137,
        "y": 10
      },
      "noWander": true
    },
    {
      "id": "war-06",
      "name": "The Scraper’s Bend",
      "terrain": "dungeon",
      "description": "Parallel vertical grooves are dragged waist-high along soft chalky limestone. Every figure here lacks facial features, breasts, and genitalia.",
      "lookText": "Parallel vertical grooves are dragged waist-high along soft chalky limestone.",
      "ambience": "Smooth, blank heads turn toward your light without eyes or ears to guide them.",
      "keywords": [
        "war-06",
        "the scraper’s bend"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank~5",
        "tunnel-crawler~4"
      ],
      "exits": [
        {
          "to": "war-02",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-07",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-08",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 135,
        "y": 12
      }
    },
    {
      "id": "war-07",
      "name": "Dripstone Cistern",
      "terrain": "dungeon",
      "description": "A shallow catch-basin fed by mineral seepage from the ceiling. Several featureless pale humanoids stand knee-deep in the quiet water.",
      "lookText": "A shallow catch-basin fed by mineral seepage from the ceiling.",
      "ambience": "A low, vibrating groan rises from the water’s edge.",
      "keywords": [
        "war-07",
        "dripstone cistern"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank~6",
        "tunnel-crawler~5"
      ],
      "exits": [
        {
          "to": "war-04",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-06",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-09",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-10",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 136,
        "y": 12
      }
    },
    {
      "id": "war-08",
      "name": "Narrow Pipe-Crawl",
      "terrain": "dungeon",
      "description": "A tight stone-and-brick conduit that forces single-file movement and close-quarters strikes.",
      "lookText": "A tight stone-and-brick conduit that forces single-file movement and close-quarters strikes.",
      "ambience": "A distant scream echoes down the tight conduit as if right behind your shoulder.",
      "keywords": [
        "war-08",
        "narrow pipe-crawl"
      ],
      "objects": [],
      "mobs": [
        "tunnel-crawler~6"
      ],
      "exits": [
        {
          "to": "war-06",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-11",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 135,
        "y": 13
      }
    },
    {
      "id": "war-09",
      "name": "Discard Pit",
      "terrain": "dungeon",
      "description": "A sunken heap of smooth, chalk-white humanoids—all featureless, sexless, and unblinking—tangled together in the dimness.",
      "lookText": "A sunken heap of smooth, chalk-white humanoids—all featureless, sexless, and unblinking—tangled together in the dimness.",
      "ambience": "Part of the pale pile shifts and rises with a hollow, mournful moan.",
      "keywords": [
        "war-09",
        "discard pit"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank~7",
        "tunnel-crawler~7"
      ],
      "exits": [
        {
          "to": "war-07",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-11",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 136,
        "y": 13
      }
    },
    {
      "id": "war-10",
      "name": "Calcified Stair",
      "terrain": "dungeon",
      "description": "White mineral crust coats steep stone steps descending steadily toward warmer air below.",
      "lookText": "White mineral crust coats steep stone steps descending steadily toward warmer air below.",
      "ambience": "A faint scream echoes up from the lower stairwell.",
      "keywords": [
        "war-10",
        "calcified stair"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank~8",
        "tunnel-crawler~8"
      ],
      "exits": [
        {
          "to": "war-07",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-12",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 137,
        "y": 12
      }
    },
    {
      "id": "war-11",
      "name": "Echoing Valve Room",
      "terrain": "dungeon",
      "description": "A heavy iron sluice wheel sits crusted in white scale beside a rigged pressure-release latch.",
      "lookText": "A heavy iron sluice wheel sits crusted in white scale beside a rigged pressure-release latch.",
      "ambience": "The dark chamber holds a heavy, unnatural silence broken only by a distant groan.",
      "keywords": [
        "war-11",
        "echoing valve room"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank~9",
        "tunnel-crawler~9"
      ],
      "exits": [
        {
          "to": "war-08",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-09",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-12",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 135,
        "y": 14
      }
    },
    {
      "id": "war-12",
      "name": "Threshold of Clay",
      "terrain": "dungeon",
      "description": "Rough brick and chalk give way cleanly to hand-smoothed, pale clay walls. The air grows warmer and carries a faint sweet-metallic scent.",
      "lookText": "Rough brick and chalk give way cleanly to hand-smoothed, pale clay walls.",
      "ambience": "Beyond the clay threshold, a thin whimper drifts out of the dark.",
      "keywords": [
        "war-12",
        "threshold of clay"
      ],
      "objects": [],
      "mobs": [
        "unfinished-blank~10",
        "niche-lurker"
      ],
      "exits": [
        {
          "to": "war-10",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-11",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The passage leads up."
        },
        {
          "to": "war-13",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-14",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 137,
        "y": 13
      }
    },
    {
      "id": "war-13",
      "name": "Gallery of Hollows",
      "terrain": "cave",
      "description": "Upright, human-sized recesses are carved into smooth clay walls. Pale, featureless bodies stand inside several hollows.",
      "lookText": "Upright, human-sized recesses are carved into smooth clay walls.",
      "ambience": "Smooth, blank heads swivel toward your footsteps in eerie synchronization.",
      "keywords": [
        "war-13",
        "gallery of hollows"
      ],
      "objects": [],
      "mobs": [
        "niche-lurker~2",
        "husk-striker"
      ],
      "exits": [
        {
          "to": "war-12",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-15",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-16",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 137,
        "y": 14
      }
    },
    {
      "id": "war-14",
      "name": "Whisperless Crossroads",
      "terrain": "cave",
      "description": "Four clay-lined corridors meet beneath a vaulted dome. Printless, smooth-soled tracks cross the floor in every direction.",
      "lookText": "Four clay-lined corridors meet beneath a vaulted dome.",
      "ambience": "A distant scream echoes down one of the side galleries before fading.",
      "keywords": [
        "war-14",
        "whisperless crossroads"
      ],
      "objects": [],
      "mobs": [
        "niche-lurker~3",
        "husk-striker~2"
      ],
      "exits": [
        {
          "to": "war-12",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-17",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-18",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 138,
        "y": 13
      }
    },
    {
      "id": "war-15",
      "name": "The Waxen Chapel",
      "terrain": "cave",
      "description": "Rows of smooth, sexless figures kneel facing a blank stone altar. None have eyes, mouths, breasts, or genitalia.",
      "lookText": "Rows of smooth, sexless figures kneel facing a blank stone altar.",
      "ambience": "A low, hollow moan rises from the kneeling row as one figure sways.",
      "keywords": [
        "war-15",
        "the waxen chapel"
      ],
      "objects": [],
      "mobs": [
        "niche-lurker~4",
        "husk-striker~3",
        "calcified-warden"
      ],
      "exits": [
        {
          "to": "war-13",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-19",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 137,
        "y": 15
      }
    },
    {
      "id": "war-16",
      "name": "Pressing Room",
      "terrain": "cave",
      "description": "Low-ceilinged clay bays where smooth, muscular blanks stand shoulder-to-shoulder in cramped quarters.",
      "lookText": "Low-ceilinged clay bays where smooth, muscular blanks stand shoulder-to-shoulder in cramped quarters.",
      "ambience": "A muffled, wet whimper echoes against the low clay ceiling.",
      "keywords": [
        "war-16",
        "pressing room"
      ],
      "objects": [],
      "mobs": [
        "husk-striker~4",
        "niche-lurker~5"
      ],
      "exits": [
        {
          "to": "war-13",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-19",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-20",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 138,
        "y": 14
      }
    },
    {
      "id": "war-17",
      "name": "Clay Pit",
      "terrain": "cave",
      "description": "A broad depression filled with warm, pale clay slurry that clings heavily to boots.",
      "lookText": "A broad depression filled with warm, pale clay slurry that clings heavily to boots.",
      "ambience": "A distant scream rings out somewhere deeper below the clay floor.",
      "keywords": [
        "war-17",
        "clay pit"
      ],
      "objects": [],
      "mobs": [
        "husk-striker~5",
        "calcified-warden~2"
      ],
      "exits": [
        {
          "to": "war-14",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-21",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 139,
        "y": 13
      }
    },
    {
      "id": "war-18",
      "name": "Blind Watchpost",
      "terrain": "cave",
      "description": "A raised clay shelf overlooks the gallery approach where chalk-armored figures keep silent vigil.",
      "lookText": "A raised clay shelf overlooks the gallery approach where chalk-armored figures keep silent vigil.",
      "ambience": "A mournful moan rolls down from the upper gallery.",
      "keywords": [
        "war-18",
        "blind watchpost"
      ],
      "objects": [],
      "mobs": [
        "calcified-warden~3",
        "husk-striker~6"
      ],
      "exits": [
        {
          "to": "war-14",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-22",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-19",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        }
      ],
      "map": {
        "x": 139,
        "y": 14
      }
    },
    {
      "id": "war-19",
      "name": "The Uncarved Hall",
      "terrain": "cave",
      "description": "Tall pale columns resemble smooth, head-and-limb-less torsos rising into the gloom.",
      "lookText": "Tall pale columns resemble smooth, head-and-limb-less torsos rising into the gloom.",
      "ambience": "A quiet, eerie whimper echoes around the smooth stone pillars.",
      "keywords": [
        "war-19",
        "the uncarved hall"
      ],
      "objects": [],
      "mobs": [
        "calcified-warden~4",
        "niche-lurker~6",
        "husk-striker~7"
      ],
      "exits": [
        {
          "to": "war-15",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-16",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-18",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-23",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 138,
        "y": 15
      }
    },
    {
      "id": "war-20",
      "name": "Sunken Anteroom",
      "terrain": "cave",
      "description": "Shallow water covers the lower steps before a heavy brass bulkhead door.",
      "lookText": "Shallow water covers the lower steps before a heavy brass bulkhead door.",
      "ambience": "A distant scream vibrates through the brass door from the chambers beyond.",
      "keywords": [
        "war-20",
        "sunken anteroom"
      ],
      "objects": [],
      "mobs": [
        "husk-striker~8",
        "niche-lurker~7"
      ],
      "exits": [
        {
          "to": "war-16",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-24",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 140,
        "y": 14
      }
    },
    {
      "id": "war-21",
      "name": "Surveyor’s Last Camp",
      "terrain": "cave",
      "description": "A torn canvas pack and cold lantern rest beside a note warning that the pale figures have no faces yet track every sound.",
      "lookText": "A torn canvas pack and cold lantern rest beside a note warning that the pale figures have no faces yet track every sound.",
      "ambience": "A soft, hollow whimper seems to come from right beside the abandoned pack.",
      "keywords": [
        "war-21",
        "surveyor’s last camp"
      ],
      "objects": [],
      "mobs": [
        "niche-lurker~8"
      ],
      "exits": [
        {
          "to": "war-17",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-25",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 141,
        "y": 14
      }
    },
    {
      "id": "war-22",
      "name": "Spiral Clay Ramp",
      "terrain": "cave",
      "description": "A long, sweeping ramp winds downward through smooth clay walls toward warmer air.",
      "lookText": "A long, sweeping ramp winds downward through smooth clay walls toward warmer air.",
      "ambience": "A low groan echoes up the spiral ramp.",
      "keywords": [
        "war-22",
        "spiral clay ramp"
      ],
      "objects": [],
      "mobs": [
        "calcified-warden~5",
        "husk-striker~9"
      ],
      "exits": [
        {
          "to": "war-18",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-26",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 139,
        "y": 15
      }
    },
    {
      "id": "war-23",
      "name": "The Quiet Nursery",
      "terrain": "cave",
      "description": "Small clay troughs line the walls, each holding lukewarm gray fluid and smooth, unformed shapes.",
      "lookText": "Small clay troughs line the walls, each holding lukewarm gray fluid and smooth, unformed shapes.",
      "ambience": "A thin whimper rises from one of the clay troughs.",
      "keywords": [
        "war-23",
        "the quiet nursery"
      ],
      "objects": [],
      "mobs": [
        "niche-lurker~9",
        "husk-striker~10"
      ],
      "exits": [
        {
          "to": "war-19",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-24",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-25",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 138,
        "y": 16
      }
    },
    {
      "id": "war-24",
      "name": "Choke-Bridge",
      "terrain": "cave",
      "description": "A narrow stone bridge spans a deep fissure where calcified blanks guard the crossing.",
      "lookText": "A narrow stone bridge spans a deep fissure where calcified blanks guard the crossing.",
      "ambience": "A distant scream echoes up from the fissure below the bridge.",
      "keywords": [
        "war-24",
        "choke-bridge"
      ],
      "objects": [],
      "mobs": [
        "calcified-warden~6",
        "husk-striker~11"
      ],
      "exits": [
        {
          "to": "war-20",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-23",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-26",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 140,
        "y": 15
      }
    },
    {
      "id": "war-25",
      "name": "Mineral Seep",
      "terrain": "cave",
      "description": "Saline crusts coat the lower walls as brackish warmth rises from beneath the floor.",
      "lookText": "Saline crusts coat the lower walls as brackish warmth rises from beneath the floor.",
      "ambience": "A low, hollow moan drifts up through the salt-crusted cracks.",
      "keywords": [
        "war-25",
        "mineral seep"
      ],
      "objects": [],
      "mobs": [
        "calcified-warden~7",
        "niche-lurker~10"
      ],
      "exits": [
        {
          "to": "war-21",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-23",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-26",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 141,
        "y": 15
      }
    },
    {
      "id": "war-26",
      "name": "The Split Seam",
      "terrain": "cave",
      "description": "A wide vertical split in the floor vents warm, salty steam from the Brine Sumps below.",
      "lookText": "A wide vertical split in the floor vents warm, salty steam from the Brine Sumps below.",
      "ambience": "A sharp shriek echoes up out of the steam vent below.",
      "keywords": [
        "war-26",
        "the split seam"
      ],
      "objects": [],
      "mobs": [
        "calcified-warden~8",
        "husk-striker~12"
      ],
      "exits": [
        {
          "to": "war-22",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-25",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-27",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The passage leads down."
        }
      ],
      "map": {
        "x": 139,
        "y": 16
      }
    },
    {
      "id": "war-27",
      "name": "Upper Brine Landing",
      "terrain": "dungeon",
      "description": "Slick stone steps descend into warm brackish pools. Here, smooth, featureless humanoids appear with jagged pale crab claws erupted from their arms.",
      "lookText": "Slick stone steps descend into warm brackish pools.",
      "ambience": "A ragged shriek echoes across the brine pools, sharp and hollow.",
      "keywords": [
        "war-27",
        "upper brine landing"
      ],
      "objects": [],
      "mobs": [
        "pincer-born-faceless",
        "marrow-spitter"
      ],
      "exits": [
        {
          "to": "war-26",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The passage leads up."
        },
        {
          "to": "war-28",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-29",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 139,
        "y": 18
      }
    },
    {
      "id": "war-28",
      "name": "Tidal Runnel",
      "terrain": "dungeon",
      "description": "A warm, stinging current flows between low stone ledges coated in pale mineral scum.",
      "lookText": "A warm, stinging current flows between low stone ledges coated in pale mineral scum.",
      "ambience": "A heavy, low moan rises from the steaming runnel.",
      "keywords": [
        "war-28",
        "tidal runnel"
      ],
      "objects": [],
      "mobs": [
        "pincer-born-faceless~2",
        "marrow-spitter~2"
      ],
      "exits": [
        {
          "to": "war-27",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-30",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-32",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 139,
        "y": 19
      }
    },
    {
      "id": "war-29",
      "name": "Shell-Midden Cavern",
      "terrain": "dungeon",
      "description": "Piles of shed, chalk-white shell fragments lie mixed with smooth, featureless humanoid skins.",
      "lookText": "Piles of shed, chalk-white shell fragments lie mixed with smooth, featureless humanoid skins.",
      "ambience": "A distant shriek echoes through the shell-strewn cavern.",
      "keywords": [
        "war-29",
        "shell-midden cavern"
      ],
      "objects": [],
      "mobs": [
        "pincer-born-faceless~3",
        "marrow-spitter~3"
      ],
      "exits": [
        {
          "to": "war-27",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-31",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-33",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 140,
        "y": 18
      }
    },
    {
      "id": "war-30",
      "name": "The Boil",
      "terrain": "dungeon",
      "description": "Geothermal vents churn milky brine into thick steam clouds that obscure sightlines.",
      "lookText": "Geothermal vents churn milky brine into thick steam clouds that obscure sightlines.",
      "ambience": "Through the boiling steam comes a ragged, distant scream.",
      "keywords": [
        "war-30",
        "the boil"
      ],
      "objects": [],
      "mobs": [
        "marrow-spitter~4",
        "pincer-born-faceless~4"
      ],
      "exits": [
        {
          "to": "war-28",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-34",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 139,
        "y": 20
      }
    },
    {
      "id": "war-31",
      "name": "Barnacle Vault",
      "terrain": "dungeon",
      "description": "Calcified white nodules crust the ceiling overhead, dripping thick fluid onto the cavern floor.",
      "lookText": "Calcified white nodules crust the ceiling overhead, dripping thick fluid onto the cavern floor.",
      "ambience": "A low, hollow moan echoes beneath the crusted vault.",
      "keywords": [
        "war-31",
        "barnacle vault"
      ],
      "objects": [],
      "mobs": [
        "marrow-spitter~5",
        "pincer-born-faceless~5"
      ],
      "exits": [
        {
          "to": "war-29",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-32",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-35",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 141,
        "y": 19
      }
    },
    {
      "id": "war-32",
      "name": "Scuttling Trough",
      "terrain": "dungeon",
      "description": "An open subterranean basin where claw-armed and spit-chested Faceless stalk across wet rock.",
      "lookText": "An open subterranean basin where claw-armed and spit-chested Faceless stalk across wet rock.",
      "ambience": "A sharp shriek reverberates off the wet walls of the trough.",
      "keywords": [
        "war-32",
        "scuttling trough"
      ],
      "objects": [],
      "mobs": [
        "pincer-born-faceless~6",
        "marrow-spitter~6",
        "carapace-hulk"
      ],
      "exits": [
        {
          "to": "war-28",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-31",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-36",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 140,
        "y": 19
      }
    },
    {
      "id": "war-33",
      "name": "The Half-Cast Grotto",
      "terrain": "dungeon",
      "description": "Smooth, featureless torsos protrude waist-deep from calcified limestone while mutated limbs swipe blindly.",
      "lookText": "Smooth, featureless torsos protrude waist-deep from calcified limestone while mutated limbs swipe blindly.",
      "ambience": "A low groan rises from the stone-bound figures around you.",
      "keywords": [
        "war-33",
        "the half-cast grotto"
      ],
      "objects": [],
      "mobs": [
        "pincer-born-faceless~7",
        "carapace-hulk~2"
      ],
      "exits": [
        {
          "to": "war-29",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-37",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 141,
        "y": 18
      }
    },
    {
      "id": "war-34",
      "name": "Brine Lock",
      "terrain": "dungeon",
      "description": "A rusted iron bulkhead guards a deeper sump passage, rigged with a corroded spring-wire.",
      "lookText": "A rusted iron bulkhead guards a deeper sump passage, rigged with a corroded spring-wire.",
      "ambience": "A distant scream echoes faintly behind the rusted bulkhead.",
      "keywords": [
        "war-34",
        "brine lock"
      ],
      "objects": [],
      "mobs": [
        "pincer-born-faceless~8",
        "marrow-spitter~7"
      ],
      "exits": [
        {
          "to": "war-30",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-36",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 140,
        "y": 20
      }
    },
    {
      "id": "war-35",
      "name": "Sunken Reliquary",
      "terrain": "dungeon",
      "description": "A half-flooded stone alcove holding a sealed iron chest above the brine line.",
      "lookText": "A half-flooded stone alcove holding a sealed iron chest above the brine line.",
      "ambience": "A faint, hollow moan drifts from the flooded corner.",
      "keywords": [
        "war-35",
        "sunken reliquary"
      ],
      "objects": [],
      "mobs": [
        "marrow-spitter~8"
      ],
      "exits": [
        {
          "to": "war-31",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-37",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 142,
        "y": 20
      },
      "noWander": true
    },
    {
      "id": "war-36",
      "name": "The Chitinous Spine",
      "terrain": "dungeon",
      "description": "A raised walkway arches over the brine like a giant pale rib-spine.",
      "lookText": "A raised walkway arches over the brine like a giant pale rib-spine.",
      "ambience": "A piercing shriek echoes up from the brine below the spine.",
      "keywords": [
        "war-36",
        "the chitinous spine"
      ],
      "objects": [],
      "mobs": [
        "carapace-hulk~3",
        "pincer-born-faceless~9"
      ],
      "exits": [
        {
          "to": "war-32",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-34",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-38",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-37",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        }
      ],
      "map": {
        "x": 141,
        "y": 20
      }
    },
    {
      "id": "war-37",
      "name": "Gestation Pool Alpha",
      "terrain": "dungeon",
      "description": "Milky brine churns around heavy, shell-plated blanks and extra-limbed horrors emerging from the depths.",
      "lookText": "Milky brine churns around heavy, shell-plated blanks and extra-limbed horrors emerging from the depths.",
      "ambience": "A low, heavy groan rolls across the milky surface of the pool.",
      "keywords": [
        "war-37",
        "gestation pool alpha"
      ],
      "objects": [],
      "mobs": [
        "carapace-hulk~4",
        "pincer-born-faceless~10",
        "marrow-spitter~9"
      ],
      "exits": [
        {
          "to": "war-33",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-35",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-36",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-39",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 142,
        "y": 19
      }
    },
    {
      "id": "war-38",
      "name": "Salt-Crust Alcove",
      "terrain": "dungeon",
      "description": "A dry, salt-crusted recess tucked behind a stone pillar where the air is still and dry.",
      "lookText": "A dry, salt-crusted recess tucked behind a stone pillar where the air is still and dry.",
      "ambience": "Even in the quiet alcove, a faint distant scream reaches your ears from far below.",
      "keywords": [
        "war-38",
        "salt-crust alcove"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "war-36",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-40",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 141,
        "y": 21
      },
      "noWander": true
    },
    {
      "id": "war-39",
      "name": "Pincer Ambush",
      "terrain": "dungeon",
      "description": "Narrow stone ledges overhang a tight passage where claw-mutated Faceless wait in stillness.",
      "lookText": "Narrow stone ledges overhang a tight passage where claw-mutated Faceless wait in stillness.",
      "ambience": "A sudden shriek echoes through the narrow ledge passage.",
      "keywords": [
        "war-39",
        "pincer ambush"
      ],
      "objects": [],
      "mobs": [
        "pincer-born-faceless~11",
        "carapace-hulk~5"
      ],
      "exits": [
        {
          "to": "war-37",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-40",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-41",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 143,
        "y": 20
      }
    },
    {
      "id": "war-40",
      "name": "The Weeping Weir",
      "terrain": "dungeon",
      "description": "Warm mineral water spills over a calcified lip into a lower dark shaft.",
      "lookText": "Warm mineral water spills over a calcified lip into a lower dark shaft.",
      "ambience": "A low, hollow moan blends with the steady rush of the weir.",
      "keywords": [
        "war-40",
        "the weeping weir"
      ],
      "objects": [],
      "mobs": [
        "carapace-hulk~6",
        "marrow-spitter~10"
      ],
      "exits": [
        {
          "to": "war-38",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-39",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-41",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 142,
        "y": 21
      }
    },
    {
      "id": "war-41",
      "name": "Chitin-Scraped Descent",
      "terrain": "dungeon",
      "description": "Deep parallel claw-gouges score the descending stone toward a lattice of pale bone.",
      "lookText": "Deep parallel claw-gouges score the descending stone toward a lattice of pale bone.",
      "ambience": "A distant scream echoes up from the bone-lined depths below.",
      "keywords": [
        "war-41",
        "chitin-scraped descent"
      ],
      "objects": [],
      "mobs": [
        "carapace-hulk~7",
        "pincer-born-faceless~12"
      ],
      "exits": [
        {
          "to": "war-39",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-40",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-42",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The passage leads down."
        }
      ],
      "map": {
        "x": 143,
        "y": 21
      }
    },
    {
      "id": "war-42",
      "name": "Bone-Lattice Entry",
      "terrain": "cave",
      "description": "Arches of fused pale bone and white cartilage frame the passage. Smooth, featureless horrors with extra limbs prowl the ribs.",
      "lookText": "Arches of fused pale bone and white cartilage frame the passage.",
      "ambience": "A low, layered groan reverberates through the bone lattice like a dirge.",
      "keywords": [
        "war-42",
        "bone-lattice entry"
      ],
      "objects": [],
      "mobs": [
        "graft-limb-skirmisher",
        "carapace-hulk~8"
      ],
      "exits": [
        {
          "to": "war-41",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The passage leads up."
        },
        {
          "to": "war-43",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-44",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 143,
        "y": 23
      }
    },
    {
      "id": "war-43",
      "name": "The Twitching Corridor",
      "terrain": "cave",
      "description": "Pale membrane linings pulse gently along the walls as three-armed skirmishers dart between shadows.",
      "lookText": "Pale membrane linings pulse gently along the walls as three-armed skirmishers dart between shadows.",
      "ambience": "A sharp shriek echoes down the pulsing corridor.",
      "keywords": [
        "war-43",
        "the twitching corridor"
      ],
      "objects": [],
      "mobs": [
        "graft-limb-skirmisher~2",
        "twin-claw-abomination"
      ],
      "exits": [
        {
          "to": "war-42",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-46",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-45",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 143,
        "y": 24
      }
    },
    {
      "id": "war-44",
      "name": "Calcified Cradle",
      "terrain": "cave",
      "description": "Translucent sacs hang from bone ribs, holding smooth, blank-headed shapes beside extra jointed limbs.",
      "lookText": "Translucent sacs hang from bone ribs, holding smooth, blank-headed shapes beside extra jointed limbs.",
      "ambience": "A low chorus of moans hums faintly through the hanging sacs.",
      "keywords": [
        "war-44",
        "calcified cradle"
      ],
      "objects": [],
      "mobs": [
        "graft-limb-skirmisher~3",
        "carapace-hulk~9"
      ],
      "exits": [
        {
          "to": "war-42",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-45",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        },
        {
          "to": "war-47",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 144,
        "y": 23
      }
    },
    {
      "id": "war-45",
      "name": "Bridge of Vertebrae",
      "terrain": "cave",
      "description": "A slick, curved span of fused vertebrae crosses a dark hollow.",
      "lookText": "A slick, curved span of fused vertebrae crosses a dark hollow.",
      "ambience": "A distant scream echoes out of the hollow beneath the vertebrae.",
      "keywords": [
        "war-45",
        "bridge of vertebrae"
      ],
      "objects": [],
      "mobs": [
        "graft-limb-skirmisher~4",
        "twin-claw-abomination~2"
      ],
      "exits": [
        {
          "to": "war-43",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-44",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-48",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 144,
        "y": 24
      }
    },
    {
      "id": "war-46",
      "name": "The Twin-Claw Pen",
      "terrain": "cave",
      "description": "A wide bone-walled pen where featureless giants with twin heavy crab crushers guard the southern approach.",
      "lookText": "A wide bone-walled pen where featureless giants with twin heavy crab crushers guard the southern approach.",
      "ambience": "A heavy, overlapping groan shakes the bone ribs around the pen.",
      "keywords": [
        "war-46",
        "the twin-claw pen"
      ],
      "objects": [],
      "mobs": [
        "twin-claw-abomination~3",
        "graft-limb-skirmisher~5"
      ],
      "exits": [
        {
          "to": "war-43",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-48",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-49",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 143,
        "y": 25
      }
    },
    {
      "id": "war-47",
      "name": "Sinew Loom",
      "terrain": "cave",
      "description": "Thick pale cords stretch across the chamber like strung wires anchored into calcified posts.",
      "lookText": "Thick pale cords stretch across the chamber like strung wires anchored into calcified posts.",
      "ambience": "A sharp shriek rings out somewhere beyond the stretched cords.",
      "keywords": [
        "war-47",
        "sinew loom"
      ],
      "objects": [],
      "mobs": [
        "graft-limb-skirmisher~6",
        "brood-matriarch"
      ],
      "exits": [
        {
          "to": "war-44",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-48",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 145,
        "y": 23
      }
    },
    {
      "id": "war-48",
      "name": "Alabaster Sanctum",
      "terrain": "cave",
      "description": "A quiet bone-and-stone chamber holding an old calibration tablet describing blank templates awaiting imprint.",
      "lookText": "A quiet bone-and-stone chamber holding an old calibration tablet describing blank templates awaiting imprint.",
      "ambience": "A low, mournful chorus drifts through the sanctum.",
      "keywords": [
        "war-48",
        "alabaster sanctum"
      ],
      "objects": [],
      "mobs": [
        "twin-claw-abomination~4",
        "brood-matriarch~2"
      ],
      "exits": [
        {
          "to": "war-45",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-46",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-47",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-50",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 144,
        "y": 25
      }
    },
    {
      "id": "war-49",
      "name": "The Brood Sump",
      "terrain": "cave",
      "description": "A warm nutrient basin where a four-legged, blank-faced Brood Matriarch looms amidst churning mist.",
      "lookText": "A warm nutrient basin where a four-legged, blank-faced Brood Matriarch looms amidst churning mist.",
      "ambience": "A deep, overlapping groan rises from the warm sump.",
      "keywords": [
        "war-49",
        "the brood sump"
      ],
      "objects": [],
      "mobs": [
        "brood-matriarch~3",
        "twin-claw-abomination~5"
      ],
      "exits": [
        {
          "to": "war-46",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-50",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-51",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 143,
        "y": 26
      }
    },
    {
      "id": "war-50",
      "name": "Marrow-Slick Stair",
      "terrain": "cave",
      "description": "Steep steps slick with clear fluid wind downward toward a faint metallic sheen.",
      "lookText": "Steep steps slick with clear fluid wind downward toward a faint metallic sheen.",
      "ambience": "A distant scream echoes up the slick stairwell.",
      "keywords": [
        "war-50",
        "marrow-slick stair"
      ],
      "objects": [],
      "mobs": [
        "twin-claw-abomination~6",
        "graft-limb-skirmisher~7"
      ],
      "exits": [
        {
          "to": "war-48",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-49",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-52",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 144,
        "y": 26
      }
    },
    {
      "id": "war-51",
      "name": "Quicksilver Conduit",
      "terrain": "cave",
      "description": "A narrow channel carries a thin, gleaming stream of liquid quicksilver alongside bone ribs.",
      "lookText": "A narrow channel carries a thin, gleaming stream of liquid quicksilver alongside bone ribs.",
      "ambience": "A low chorus of moans echoes along the metallic channel.",
      "keywords": [
        "war-51",
        "quicksilver conduit"
      ],
      "objects": [],
      "mobs": [
        "brood-matriarch~4",
        "twin-claw-abomination~7"
      ],
      "exits": [
        {
          "to": "war-49",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-52",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        }
      ],
      "map": {
        "x": 143,
        "y": 27
      }
    },
    {
      "id": "war-52",
      "name": "The Blank Antechamber",
      "terrain": "cave",
      "description": "A smooth circular chamber just before the heavy lock into the Silver Mirror-Vat. Smooth, featureless silhouettes stand motionless by the door.",
      "lookText": "A smooth circular chamber just before the heavy lock into the Silver Mirror-Vat.",
      "ambience": "A hollow, unearthly wail echoes through the sealed door ahead.",
      "keywords": [
        "war-52",
        "the blank antechamber"
      ],
      "objects": [],
      "mobs": [
        "brood-matriarch~5"
      ],
      "exits": [
        {
          "to": "war-50",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-51",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        },
        {
          "to": "war-53",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 144,
        "y": 27
      },
      "noWander": true
    },
    {
      "id": "war-53",
      "name": "Calibration Airlock",
      "terrain": "cave",
      "description": "A heavy metal bulkhead with a narrow viewing slit opens toward the reflection gallery.",
      "lookText": "A heavy metal bulkhead with a narrow viewing slit opens toward the reflection gallery.",
      "ambience": "Through the slit, a hollow wail drifts from the silvered chamber beyond.",
      "keywords": [
        "war-53",
        "calibration airlock"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "war-52",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-54",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The passage leads east."
        },
        {
          "to": "war-55",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 144,
        "y": 28
      },
      "noWander": true
    },
    {
      "id": "war-54",
      "name": "The Preparation Nook",
      "terrain": "cave",
      "description": "A small rack holds plain, unenchanted iron blades, wooden staves, and simple shields—normal white steel and wood.",
      "lookText": "A small rack holds plain, unenchanted iron blades, wooden staves, and simple shields—normal white steel and wood.",
      "ambience": "A distant scream echoes faintly through the stone walls.",
      "keywords": [
        "war-54",
        "the preparation nook"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "war-53",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The passage leads west."
        }
      ],
      "map": {
        "x": 145,
        "y": 28
      },
      "noWander": true
    },
    {
      "id": "war-55",
      "name": "The Reflection Gallery",
      "terrain": "cave",
      "description": "Polished silvered panels line both walls, reflecting smooth, featureless silhouettes that shift slightly out of step.",
      "lookText": "Polished silvered panels line both walls, reflecting smooth, featureless silhouettes that shift slightly out of step.",
      "ambience": "A hollow wail echoes off the silvered walls.",
      "keywords": [
        "war-55",
        "the reflection gallery"
      ],
      "objects": [],
      "mobs": [
        "twin-claw-abomination~8",
        "brood-matriarch~6"
      ],
      "exits": [
        {
          "to": "war-53",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        },
        {
          "to": "war-56",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The passage leads south."
        }
      ],
      "map": {
        "x": 144,
        "y": 29
      }
    },
    {
      "id": "war-56",
      "name": "The Silver Mirror-Vat",
      "terrain": "cave",
      "description": "A vast circular rotunda centered on a pool of gleaming quicksilver. Blank Mirror-Vessels stand ready to imprint each member of your party—copying your skills, stats, and every filled gear slot as normal white copies without potions.",
      "lookText": "A vast circular rotunda centered on a pool of gleaming quicksilver.",
      "ambience": "A long, hollow wail echoes across the quicksilver as smooth faces stretch into replicas of your party—armed with normal white copies of your equipped slots and no potions.",
      "keywords": [
        "war-56",
        "the silver mirror-vat"
      ],
      "objects": [],
      "mobs": [
        "waxen-echo"
      ],
      "exits": [
        {
          "to": "war-55",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The passage leads north."
        }
      ],
      "map": {
        "x": 144,
        "y": 30
      },
      "noWander": true
    }
  ],
  "objects": []
};
