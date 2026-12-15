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
      "description": "The road from the crossroads climbs out of brown grass and into snow, all in the space of a few steps. Frozen crags hang overhead. Someone has cut a window in the cliff beside the road. North, the air is solid white. South, the pass goes on.",
      "lookText": "The road from the crossroads climbs out of brown grass and into snow, all in the space of a few steps. Frozen crags hang overhead.",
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
      "description": "Everything is white: the ground, the air, your own hands. You walk ten steps and find your own tracks in front of you. Keep hold of which way you came, because the snow will not help you.",
      "lookText": "Everything is white: the ground, the air, your own hands. You walk ten steps and find your own tracks in front of you.",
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
      "description": "Two ancient pillars stand alone in the storm with nothing on either side of them. Between them hangs a lattice of ice, fine as lace, and no wind has broken it. The snow does not fall within an arm's length of the gate.",
      "lookText": "Two ancient pillars stand alone in the storm with nothing on either side of them. Between them hangs a lattice of ice, fine as lace, and no wind has broken it.",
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
      "description": "The snow simply stops, and so does the ground. A blue-black crack drops away at your feet, deeper than the light goes. The wind swirls back over the edge and pushes at you from every side. There are handholds, going down.",
      "lookText": "The snow simply stops, and so does the ground. A blue-black crack drops away at your feet, deeper than the light goes.",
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
      "description": "Walls of blue ice rise on both sides to a thin line of sky. The snow on the floor is packed hard, as if by feet. To the east the ice gives way to cut stone, the corner of something very old that the glacier has not managed to crush.",
      "lookText": "Walls of blue ice rise on both sides to a thin line of sky. The snow on the floor is packed hard, as if by feet.",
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
      "description": "The glacier is the roof of this temple, and the light comes through it blue. Four great carvings cover the walls: a flame, a wave, a mountain and a whirlwind. The floor between them is worn in a ring. The only way out is west.",
      "lookText": "The glacier is the roof of this temple, and the light comes through it blue. Four great carvings cover the walls: a flame, a wave, a mountain and a whirlwind.",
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
      "description": "The trail narrows and climbs, with the rock on one side and white air on the other. It passes the mouth of a cave half filled with drifted snow. Something has been going in and out, and the prints are longer than your forearm.",
      "lookText": "The trail narrows and climbs, with the rock on one side and white air on the other. It passes the mouth of a cave half filled with drifted snow.",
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
      "description": "The pass squeezes between two chimneys of frosted rock and goes up in tight switchbacks. The wind comes through in gusts that could take you off your feet. You learn to wait for one to end and climb before the next.",
      "lookText": "The pass squeezes between two chimneys of frosted rock and goes up in tight switchbacks. The wind comes through in gusts that could take you off your feet.",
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
      "description": "The pass opens out and divides. One way bends east toward a sheltered ravine, the other drops south along the open face of the mountain. Snow blows across both and fills your tracks behind you.",
      "lookText": "The pass opens out and divides. One way bends east toward a sheltered ravine, the other drops south along the open face of the mountain.",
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
      "description": "The walls of the ravine cut off the wind as if someone had shut a door. In the quiet, small hardy plants grow out of the rock, and wintergreen shows dark against the snow. A little temple stands at the eastern end.",
      "lookText": "The walls of the ravine cut off the wind as if someone had shut a door. In the quiet, small hardy plants grow out of the rock, and wintergreen shows dark against the snow.",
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
      "description": "A small open temple of snow-covered stone clings to the mountainside. A brazier stands in the middle of it, and a surveyor has set up camp against one pillar, pick and all. At the back a chute of smooth ice drops away toward the valley. It looks like a one-way trip.",
      "lookText": "A small open temple of snow-covered stone clings to the mountainside. A brazier stands in the middle of it, and a surveyor has set up camp against one pillar, pick and all.",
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
      "description": "The path is a ledge here, with a sheer drop beside it. Bitter cold comes down from the heights, and then, between one breath and the next, a wave of warm air comes up from below. The snow at the edge has begun to drip.",
      "lookText": "The path is a ledge here, with a sheer drop beside it. Bitter cold comes down from the heights, and then, between one breath and the next, a wave of warm air comes up from below.",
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
      "description": "The snow thins, turns to slush and gives way to wet green grass. Below you to the east lies a valley of oaks in full leaf, with warm mist over it. Behind you the pass is still deep in winter. There is no spring in between.",
      "lookText": "The snow thins, turns to slush and gives way to wet green grass. Below you to the east lies a valley of oaks in full leaf, with warm mist over it.",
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
      "description": "A broad meadow lies between oaks and pines, as warm as early summer. Snow stands on the peaks all round and does not come down here. A humpbacked bridge crosses a stream to the east, and the woods begin to the south.",
      "lookText": "A broad meadow lies between oaks and pines, as warm as early summer. Snow stands on the peaks all round and does not come down here.",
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
      "description": "Silt and gravel slope down to the stream beside the footings of the bridge. Warm water and cold run side by side here without mixing, and the surface bends where they meet, so that the stones beneath seem to move.",
      "lookText": "Silt and gravel slope down to the stream beside the footings of the bridge. Warm water and cold run side by side here without mixing, and the surface bends where they meet, so that the stones beneath seem to move.",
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
      "description": "The leaves are amber and the ground is thick with them. It might be any autumn wood, but for the frost: it clings to the north side of every oak, hard as glass, in air that is quite warm.",
      "lookText": "The leaves are amber and the ground is thick with them. It might be any autumn wood, but for the frost: it clings to the north side of every oak, hard as glass, in air that is quite warm.",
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
      "description": "A waterfall drops out of the mist into a basin of rock. Halfway down the spray freezes and falls as ice. Then it meets the pool, which is warm, and melts again. The noise is like glass breaking, for ever.",
      "lookText": "A waterfall drops out of the mist into a basin of rock. Halfway down the spray freezes and falls as ice.",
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
      "description": "Someone once quarried here and left in a hurry. The scaffolding still stands against the broken mounds of stone, and a coffer lies among the tools. An old marker names a village that is not on any map you have seen.",
      "lookText": "Someone once quarried here and left in a hurry. The scaffolding still stands against the broken mounds of stone, and a coffer lies among the tools.",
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
      "description": "A spring rises quietly in the middle of the clearing and keeps the grass green and tall all round it. The air is mild, and the only sound is water. It takes you a moment to notice how strange that feels.",
      "lookText": "A spring rises quietly in the middle of the clearing and keeps the grass green and tall all round it. The air is mild, and the only sound is water.",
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
      "description": "Ancient holly closes round a small grove under the overhang of the ridge. Somebody has hung a garland here and laid a scimitar beneath it, with care. It is a grave, or a promise.",
      "lookText": "Ancient holly closes round a small grove under the overhang of the ridge. Somebody has hung a garland here and laid a scimitar beneath it, with care.",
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
