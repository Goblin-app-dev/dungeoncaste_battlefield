import type { Area } from '../../models/types';

/** The pass, the switchbacks and the thawed valley, as the Area 11 design document lays them out. */
export const blizzardPass: Area = {
  "title": "Blizzard Pass",
  "terrain": "snow",
  "levels": [
    9,
    12
  ],
  "way": "from the crossroads on the plains",
  "level": 10,
  "rooms": [
    {
      "id": "blizzard-pass-pass",
      "name": "Blizzard Pass",
      "description": "Snowline threshold leading directly up from the warmer plains crossroads. A weathered cliffside window overlooks the frozen crags above.",
      "lookText": "Snowline threshold leading directly up from the warmer plains crossroads.",
      "ambience": "A raw mountain gale whistles down the pass, stinging your face with sleet.",
      "keywords": [
        "blizzard",
        "pass"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "plains-cross",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The steep snow-dusted track descends out of the mountains toward the plains."
        },
        {
          "to": "blizzard-pass-blizzard",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-pass2",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "blizzard-halls-window",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Cliff Window.",
          "difficulty": "simple"
        }
      ],
      "map": {
        "x": 69,
        "y": 10
      }
    },
    {
      "id": "blizzard-pass-blizzard",
      "name": "The Blizzard",
      "description": "A blinding wall of whiteout snowfall. Without active orientation, navigational cues repeat indefinitely.",
      "lookText": "A blinding wall of whiteout snowfall.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "blizzard"
      ],
      "objects": [],
      "mobs": [
        "ice-stalker"
      ],
      "exits": [
        {
          "to": "blizzard-pass-crevasse",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "blizzard-pass-pass",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "blizzard-pass-gate",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 69,
        "y": 9
      }
    },
    {
      "id": "blizzard-pass-gate",
      "name": "The Gate of Sorcerers",
      "description": "Twin ancient stone pillars bound together by unnatural rime-crusted ice lattices.",
      "lookText": "Twin ancient stone pillars bound together by unnatural rime-crusted ice lattices.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "gate",
        "sorcerers"
      ],
      "objects": [],
      "mobs": [
        "frost-wraith"
      ],
      "exits": [
        {
          "to": "blizzard-pass-blizzard",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 68,
        "y": 9
      }
    },
    {
      "id": "blizzard-pass-crevasse",
      "name": "The Crevasse",
      "description": "A jagged precipice overlooking a deep glacial trench. Disorienting gusts swirl continuously over the edge.",
      "lookText": "A jagged precipice overlooking a deep glacial trench.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "crevasse"
      ],
      "objects": [],
      "mobs": [
        "ice-stalker~2"
      ],
      "exits": [
        {
          "to": "blizzard-pass-blizzard",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-bottom",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 70,
        "y": 9
      }
    },
    {
      "id": "blizzard-pass-bottom",
      "name": "The Crevasse Bottom",
      "description": "Blue-tinted glacial trench floor carpeted with packed snow, angling east toward ancient subterranean masonries.",
      "lookText": "Blue-tinted glacial trench floor carpeted with packed snow, angling east toward ancient subterranean masonries.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "crevasse",
        "bottom"
      ],
      "objects": [],
      "mobs": [
        "crevasse-golem"
      ],
      "exits": [
        {
          "to": "blizzard-pass-crevasse",
          "label": "up",
          "keywords": [
            "up",
            "crevasse",
            "climb"
          ],
          "description": "A rough handhold-lined ledge climbs back up out of the crevasse."
        },
        {
          "to": "blizzard-pass-elemental",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 71,
        "y": 9
      }
    },
    {
      "id": "blizzard-pass-elemental",
      "name": "The Elemental Temple",
      "description": "Snowline threshold leading directly up from the warmer plains crossroads. A weathered cliffside window overlooks the frozen crags above.",
      "lookText": "Snowline threshold leading directly up from the warmer plains crossroads.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "elemental",
        "temple"
      ],
      "objects": [
        "blizzard-pass-elemental-talisman"
      ],
      "mobs": [
        "rime-archon"
      ],
      "exits": [
        {
          "to": "blizzard-pass-bottom",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 72,
        "y": 9
      }
    },
    {
      "id": "blizzard-pass-pass2",
      "name": "The Pass",
      "description": "Ascent along a narrow snowy trail winding past a snow-drifted cavern opening.",
      "lookText": "Ascent along a narrow snowy trail winding past a snow-drifted cavern opening.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "the",
        "pass"
      ],
      "objects": [],
      "mobs": [
        "blizzard-pass-yeti"
      ],
      "exits": [
        {
          "to": "blizzard-pass-pass",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-n-pass",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 69,
        "y": 11
      }
    },
    {
      "id": "blizzard-pass-n-pass",
      "name": "The Narrow Pass",
      "description": "Sheer vertical switchback flanked by frosted rock chimneys where crosswinds create dangerous footholds.",
      "lookText": "Sheer vertical switchback flanked by frosted rock chimneys where crosswinds create dangerous footholds.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "narrow",
        "pass"
      ],
      "objects": [],
      "mobs": [
        "ice-stalker~3",
        "frost-wraith~2"
      ],
      "exits": [
        {
          "to": "blizzard-pass-pass2",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-pass3",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 69,
        "y": 12
      }
    },
    {
      "id": "blizzard-pass-pass3",
      "name": "The Pass Fork",
      "description": "A broader junction buffeted by divergent winds, dividing the route toward the eastern ridge and southern decline.",
      "lookText": "A broader junction buffeted by divergent winds, dividing the route toward the eastern ridge and southern decline.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "the",
        "pass"
      ],
      "objects": [],
      "mobs": [
        "blizzard-pass-yeti~2"
      ],
      "exits": [
        {
          "to": "blizzard-pass-n-pass",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-ravine",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "blizzard-pass-s-pass",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 69,
        "y": 13
      }
    },
    {
      "id": "blizzard-pass-ravine",
      "name": "The Ravine",
      "description": "Sheltered alpine cut that shields travelers from upper drafts, lined with hardy mountain flora.",
      "lookText": "Sheltered alpine cut that shields travelers from upper drafts, lined with hardy mountain flora.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "ravine"
      ],
      "objects": [
        "blizzard-pass-ravine-wintergreen"
      ],
      "mobs": [
        "ice-stalker~4"
      ],
      "exits": [
        {
          "to": "blizzard-pass-pass3",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "blizzard-pass-snow-temple",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 70,
        "y": 13
      }
    },
    {
      "id": "blizzard-pass-snow-temple",
      "name": "The Snow Temple",
      "description": "Snowline threshold leading directly up from the warmer plains crossroads. A weathered cliffside window overlooks the frozen crags above.",
      "lookText": "Snowline threshold leading directly up from the warmer plains crossroads.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "snow",
        "temple"
      ],
      "objects": [
        "blizzard-pass-snow-temple-pick",
        "temple-brazier",
        "surveyor-halv"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-ravine",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "blizzard-pass-bridge",
          "label": "down",
          "keywords": [
            "down",
            "humpbacked bridge"
          ],
          "easy": true,
          "description": "The way down leads to the Humpbacked Bridge."
        }
      ],
      "map": {
        "x": 71,
        "y": 13
      }
    },
    {
      "id": "blizzard-pass-s-pass",
      "name": "The Southern Pass",
      "description": "Exposed ledge overlooking a sheer drop. The air here begins to fluctuate between biting cold and sudden warm thermal currents.",
      "lookText": "Exposed ledge overlooking a sheer drop.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "southern",
        "pass"
      ],
      "objects": [],
      "mobs": [
        "frost-wraith~3"
      ],
      "exits": [
        {
          "to": "blizzard-pass-pass3",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-e-pass",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 69,
        "y": 14
      }
    },
    {
      "id": "blizzard-pass-e-pass",
      "name": "The End of the Pass",
      "description": "Snowline threshold leading directly up from the warmer plains crossroads. A weathered cliffside window overlooks the frozen crags above.",
      "lookText": "Snowline threshold leading directly up from the warmer plains crossroads.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "the",
        "end",
        "pass"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-s-pass",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-valley",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 69,
        "y": 15
      }
    },
    {
      "id": "blizzard-pass-valley",
      "name": "The Valley",
      "description": "Broad meadow enclosed by rustling oak and pine branches, bathed in sheltered thermal valley warmth.",
      "lookText": "Broad meadow enclosed by rustling oak and pine branches, bathed in sheltered thermal valley warmth.",
      "ambience": "Warm air rises off the meadow, and the oaks rustle over the grass.",
      "keywords": [
        "the",
        "valley"
      ],
      "objects": [
        "blizzard-pass-valley-stick"
      ],
      "mobs": [
        "vale-prowler"
      ],
      "exits": [
        {
          "to": "blizzard-pass-e-pass",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "blizzard-pass-bridge",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "blizzard-pass-woods",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 70,
        "y": 15
      }
    },
    {
      "id": "blizzard-pass-bridge",
      "name": "The Humpbacked Bridge",
      "description": "Arched masonry spanning a brisk mountain stream fed by melting rime. The ice chute from the Snow Temple terminates into the embankment here.",
      "lookText": "Arched masonry spanning a brisk mountain stream fed by melting rime.",
      "ambience": "Meltwater chatters under the arch, thick with rime from the temple chute.",
      "keywords": [
        "the",
        "humpbacked",
        "bridge"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-valley",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "blizzard-pass-stream",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 71,
        "y": 15
      }
    },
    {
      "id": "blizzard-pass-stream",
      "name": "The Stream Bank",
      "description": "Silted gravel shore beside the bridge foundations where thermal energies warp the water surface.",
      "lookText": "Silted gravel shore beside the bridge foundations where thermal energies warp the water surface.",
      "ambience": "The water shivers over the gravel, warm in one hand's breadth and cold in the next.",
      "keywords": [
        "stream",
        "bank"
      ],
      "objects": [],
      "mobs": [
        "blizzard-pass-seamas"
      ],
      "exits": [
        {
          "to": "blizzard-pass-bridge",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 71,
        "y": 16
      }
    },
    {
      "id": "blizzard-pass-woods",
      "name": "In the Woods",
      "description": "Dense amber forest where unseasonal frost patches cling to the northern bark of massive oak trunks.",
      "lookText": "Dense amber forest where unseasonal frost patches cling to the northern bark of massive oak trunks.",
      "ambience": "Amber leaves drift down through the oaks, and frost ticks in the north-facing bark.",
      "keywords": [
        "the",
        "woods"
      ],
      "objects": [],
      "mobs": [
        "orc-forager"
      ],
      "exits": [
        {
          "to": "blizzard-pass-valley",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-waterfall",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "blizzard-pass-shady",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 70,
        "y": 16
      }
    },
    {
      "id": "blizzard-pass-waterfall",
      "name": "The Waterfall",
      "description": "A mist-shrouded cataract plunging into a rocky basin. The spray freezes in mid-air before splashing as warm water into the pool.",
      "lookText": "A mist-shrouded cataract plunging into a rocky basin.",
      "ambience": "The cataract roars, and frozen spray patters like hail into the warm pool.",
      "keywords": [
        "the",
        "waterfall"
      ],
      "objects": [],
      "mobs": [
        "frost-wraith~4",
        "vale-prowler~2"
      ],
      "exits": [
        {
          "to": "blizzard-pass-woods",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "blizzard-pass-r-land",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "blizzard-pass-grassy",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 72,
        "y": 16
      }
    },
    {
      "id": "blizzard-pass-r-land",
      "name": "Rough Land",
      "description": "Broken quarry mounds strewn with abandoned wooden scaffolding and an ancient village marker.",
      "lookText": "Broken quarry mounds strewn with abandoned wooden scaffolding and an ancient village marker.",
      "ambience": "Loose scaffolding creaks in the valley breeze.",
      "keywords": [
        "rough",
        "land"
      ],
      "objects": [
        "blizzard-pass-r-land-branch-village",
        "quarry-coffer"
      ],
      "mobs": [
        "orc-forager~2",
        "orc-forager~3"
      ],
      "exits": [
        {
          "to": "blizzard-pass-waterfall",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "blizzard-pass-woods3",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to in the Tall Woods."
        },
        {
          "to": "blizzard-pass-woods2",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to Deep in the Holly Woods."
        }
      ],
      "map": {
        "x": 73,
        "y": 16
      }
    },
    {
      "id": "blizzard-pass-grassy",
      "name": "A Grassy Clearing",
      "description": "A tranquil, spring-fed meadow ringed by tall grasses.",
      "lookText": "A tranquil, spring-fed meadow ringed by tall grasses.",
      "ambience": "Tall grass hisses in the warm wind, and the spring gurgles under it.",
      "keywords": [
        "grassy",
        "clearing"
      ],
      "objects": [],
      "mobs": [
        "vale-prowler~3"
      ],
      "exits": [
        {
          "to": "blizzard-pass-waterfall",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-shady",
          "label": "west",
          "keywords": [
            "west",
            "shady clearing"
          ],
          "description": "The way west leads to a Shady Clearing."
        }
      ],
      "map": {
        "x": 72,
        "y": 17
      }
    },
    {
      "id": "blizzard-pass-shady",
      "name": "A Shady Clearing",
      "description": "Sheltered grove surrounded by ancient holly and late-autumn brush, tucked quietly beneath the ridge overhang.",
      "lookText": "Sheltered grove surrounded by ancient holly and late-autumn brush, tucked quietly beneath the ridge overhang.",
      "ambience": "Holly leaves tick against the overhang, and the brush smells of late autumn.",
      "keywords": [
        "shady",
        "clearing"
      ],
      "objects": [
        "blizzard-pass-shady-garland",
        "blizzard-pass-shady-scimitar"
      ],
      "mobs": [
        "orc-forager~4"
      ],
      "exits": [
        {
          "to": "blizzard-pass-woods",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "blizzard-pass-grassy",
          "label": "east",
          "keywords": [
            "east",
            "grassy clearing"
          ],
          "description": "The way east leads to a Grassy Clearing."
        }
      ],
      "map": {
        "x": 70,
        "y": 17
      }
    },
    {
      "id": "blizzard-pass-woods2",
      "name": "Deep in the Holly Woods",
      "level": 10,
      "terrain": "forest",
      "description": "The trees creak and whisper in the wind, and there is no path at all. Holly bars the way on three sides, as dense as a wall and a good deal sharper. You can push back north to the rough land.",
      "lookText": "The trees creak and whisper in the wind, and there is no path at all. Holly bars the way on three sides, as dense as a wall and a good deal sharper.",
      "ambience": "A blackbird scolds you from inside the holly.",
      "keywords": [
        "holly",
        "woods"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-r-land",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to Rough Land."
        }
      ],
      "map": {
        "x": 73,
        "y": 17
      }
    },
    {
      "id": "blizzard-pass-woods3",
      "name": "In the Tall Woods",
      "level": 10,
      "terrain": "forest",
      "description": "Huge old trunks stand well apart here, with birds flitting between them and quarrelling about it. The rough land lies south. North through the trees you can see a painted sign and a thread of chimney smoke.",
      "lookText": "Huge old trunks stand well apart here, with birds flitting between them and quarrelling about it. The rough land lies south.",
      "ambience": "Birds flit from branch to branch, all talking at once.",
      "keywords": [
        "tall",
        "woods"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-r-land",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to Rough Land."
        },
        {
          "to": "blizzard-pass-store",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Woodside Store."
        }
      ],
      "map": {
        "x": 73,
        "y": 15
      }
    },
    {
      "id": "blizzard-pass-store",
      "name": "The Woodside Store",
      "level": 10,
      "terrain": "hall",
      "sheltered": true,
      "description": "Grain, herbs, dried fruit and a good many things of no known use fill the shelves of this little store. A bell on the door goes on ringing after it should have stopped. The woods are south, and a worn wooden floor leads north into another room.",
      "lookText": "Grain, herbs, dried fruit and a good many things of no known use fill the shelves of this little store. A bell on the door goes on ringing after it should have stopped.",
      "ambience": "The bell over the door gives one more ring, as if it had remembered something.",
      "keywords": [
        "woodside",
        "store"
      ],
      "objects": [
        "blizzard-pass-storekeeper"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-woods3",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to in the Tall Woods."
        },
        {
          "to": "blizzard-pass-training",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Training Center."
        }
      ],
      "map": {
        "x": 73,
        "y": 14
      }
    },
    {
      "id": "blizzard-pass-training",
      "name": "The Training Center",
      "level": 10,
      "terrain": "hall",
      "sheltered": true,
      "description": "The floor in front of the counter has been worn smooth by the boots of learners. Leather books with tired covers line the high shelves. A practice hall opens to the east, and the store is south.",
      "lookText": "The floor in front of the counter has been worn smooth by the boots of learners. Leather books with tired covers line the high shelves.",
      "ambience": "Somebody next door shouts a number, and something wooden breaks.",
      "keywords": [
        "training",
        "center"
      ],
      "objects": [
        "blizzard-pass-mortimer"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-store",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Woodside Store."
        },
        {
          "to": "blizzard-pass-practice",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Practice Hall."
        }
      ],
      "map": {
        "x": 73,
        "y": 13
      }
    },
    {
      "id": "blizzard-pass-practice",
      "name": "The Practice Hall",
      "level": 10,
      "terrain": "hall",
      "sheltered": true,
      "description": "Chalk circles cover the boards of this long, bare hall. A straw man stands in the biggest of them, with a patch on every place that matters. The counter is back to the west.",
      "lookText": "Chalk circles cover the boards of this long, bare hall. A straw man stands in the biggest of them, with a patch on every place that matters.",
      "ambience": "Chalk dust hangs in the light from the window.",
      "keywords": [
        "practice",
        "hall"
      ],
      "objects": [
        "blizzard-pass-practice-dummy"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-training",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Training Center."
        }
      ],
      "map": {
        "x": 74,
        "y": 13
      }
    }
  ],

  "objects": [
    {
      "id": "blizzard-pass-practice-dummy",
      "name": "The Patched Straw Man",
      "shortName": "straw man",
      "description": "The straw man has been stabbed, burned, frozen, and politely repaired. Somebody has sewn on a smile.",
      "keywords": [
        "straw man",
        "dummy",
        "straw"
      ],
      "actions": [
        "examine",
        "push"
      ],
      "fixed": true,
      "responses": {
        "push": "The straw man rocks back, rocks forward, and goes on smiling."
      }
    },
    {
      "id": "blizzard-pass-elemental-talisman",
      "name": "Talisman",
      "shortName": "talisman",
      "description": "A battered silver talisman has been dumped here.",
      "keywords": [
        "talisman"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-pass-talisman"
    },
    {
      "id": "blizzard-pass-ravine-wintergreen",
      "name": "Wintergreen",
      "shortName": "wintergreen",
      "description": "As you examine the sprig of wintergreen, you break a leaf, releasing the delicious aroma of fresh mint.",
      "keywords": [
        "wintergreen"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-pass-wintergreen"
    },
    {
      "id": "blizzard-pass-snow-temple-pick",
      "name": "Pick",
      "shortName": "pick",
      "description": "A small but well-made ice pick has been dropped here.",
      "keywords": [
        "pick"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-pass-pick"
    },
    {
      "id": "temple-brazier",
      "name": "Temple Brazier",
      "shortName": "brazier",
      "description": "An unquenchable brazier. A brittle March 1961 newspaper clipping is tucked in the niche behind it. A good place to rest.",
      "keywords": [
        "brazier",
        "niche",
        "clipping",
        "fire"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "restful": 2
    },
    {
      "id": "surveyor-halv",
      "name": "Surveyor Halv",
      "shortName": "halv",
      "description": "A frost-bearded surveyor leans on an ice pick. Their eyes never leave the pass. \"The thaw down there is not weather,\" they say. \"Three anchors hold it open.\"",
      "keywords": [
        "halv",
        "surveyor"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "npc",
      "fixed": true,
      "responses": {
        "listen": "\"Gate, stream, waterfall. Three anchors. Then the temple.\""
      },
      "topics": [],
      "shortLook": "A frost-bearded surveyor leans on an ice pick. Their eyes never leave the pass."
    },
    {
      "id": "blizzard-pass-valley-stick",
      "name": "Stick",
      "shortName": "stick",
      "description": "A burning stick lies on the ground.",
      "keywords": [
        "stick",
        "branch"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-pass-stick"
    },
    {
      "id": "blizzard-pass-r-land-branch-village",
      "name": "Branch",
      "shortName": "branch",
      "description": "A burning branch has been left here.",
      "keywords": [
        "branch",
        "village",
        "stick"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-pass-branch-village"
    },
    {
      "id": "quarry-coffer",
      "name": "Quarry Coffer",
      "shortName": "coffer",
      "description": "A locked coffer among the scaffolding.",
      "keywords": [
        "coffer",
        "quarry"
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
        "fat-purse",
        "good-draught"
      ]
    },
    {
      "id": "blizzard-pass-shady-garland",
      "name": "Garland",
      "shortName": "garland",
      "description": "You see written on it, in small flowing letters, the word... 'Judy'.",
      "keywords": [
        "garland"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-pass-garland"
    },
    {
      "id": "blizzard-pass-shady-scimitar",
      "name": "Scimitar",
      "shortName": "scimitar",
      "description": "This is a hefty and gruesome weapon, much favoured by orcs, who often use them for cutting cakes, trimming toe nails, and ripping out the insides of hobbits!",
      "keywords": [
        "scimitar",
        "sword"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-pass-scimitar"
    }
  ]
};
