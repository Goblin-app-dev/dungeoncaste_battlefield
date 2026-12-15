import type { Area } from '../../models/types';

/** The gnome village, its stream and its mine, as the Area 06 design document lays it out. */
export const gnomeVillage: Area = {
  "title": "Gnome Village",
  "terrain": "forest",
  "levels": [
    5,
    8
  ],
  "way": "from the crossroads on the plains",
  "level": 6,
  "rooms": [
    {
      "id": "gnome-entrance",
      "name": "Entrance to Gnome Village",
      "description": "A dusty lane climbs from the crossroads between round-roofed cottages, every one the same size, the same shape and the same exact distance from the next. The village green lies north. Somewhere ahead a great many small hammers are keeping time.",
      "lookText": "A dusty lane climbs from the crossroads between round-roofed cottages, every one the same size, the same shape and the same exact distance from the next. The village green lies north.",
      "keywords": [
        "entrance to gnome village"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "plains-cross",
          "label": "south",
          "keywords": [
            "south"
          ]
        },
        {
          "to": "village-green",
          "label": "north",
          "keywords": [
            "north",
            "village green"
          ],
          "description": "The way north leads to the Village Green."
        }
      ],
      "map": {
        "x": 54,
        "y": 16
      }
    },
    {
      "id": "village-green",
      "name": "The Village Green",
      "description": "A tarnished brass sundial stands in the middle of the green, and all the round-roofed cottages face it. Elder Nissa keeps it company. If you bend close you can make out a number stamped small in the base: 10023. The shadow on the dial is not where the sun says it should be.",
      "lookText": "A tarnished brass sundial stands in the middle of the green, and all the round-roofed cottages face it. Elder Nissa keeps it company.",
      "keywords": [
        "village green"
      ],
      "objects": [
        "brass-sundial",
        "elder-nissa"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-entrance",
          "label": "south",
          "keywords": [
            "south",
            "entrance to gnome village"
          ],
          "description": "The way south leads to Entrance to Gnome Village."
        },
        {
          "to": "stream-path",
          "label": "southeast",
          "keywords": [
            "southeast",
            "path by the stream"
          ],
          "description": "The way southeast leads to Path by the Stream."
        },
        {
          "to": "gnome-commons",
          "label": "west",
          "keywords": [
            "west",
            "gnome commons"
          ],
          "description": "The way west leads to the Gnome Commons."
        },
        {
          "to": "tinker-workshop",
          "label": "east",
          "keywords": [
            "east",
            "tinker's workshop"
          ],
          "description": "The way east leads to the Tinker's Workshop."
        },
        {
          "to": "iron-gateway",
          "label": "north",
          "keywords": [
            "north",
            "iron gateway"
          ],
          "description": "The way north leads to the Iron Gateway."
        }
      ],
      "map": {
        "x": 54,
        "y": 15
      }
    },
    {
      "id": "gnome-commons",
      "name": "The Gnome Commons",
      "description": "The commons of the village, where round-roofed cottages lean in over a plank floor laid for dancing. One board sits higher than the rest.",
      "lookText": "The commons of the village, where round-roofed cottages lean in over a plank floor laid for dancing.",
      "keywords": [
        "gnome commons"
      ],
      "objects": [
        "loose-plank"
      ],
      "mobs": [
        "gnome-skirmisher",
        "clockwork-sentry"
      ],
      "exits": [
        {
          "to": "village-green",
          "label": "east",
          "keywords": [
            "east",
            "village green"
          ],
          "description": "The way east leads to the Village Green."
        },
        {
          "to": "overgrown-path",
          "label": "north",
          "keywords": [
            "north",
            "overgrown path"
          ],
          "description": "The way north leads to the Overgrown Path."
        }
      ],
      "map": {
        "x": 53,
        "y": 15
      }
    },
    {
      "id": "tinker-workshop",
      "name": "The Tinker's Workshop",
      "description": "A workshop crowded with bellows, copper coil and a bench humming with something overcharged. A surveyor's ledger sits level on a folded newspaper.",
      "lookText": "A workshop crowded with bellows, copper coil and a bench humming with something overcharged.",
      "keywords": [
        "tinker's workshop"
      ],
      "objects": [
        "grimbottle",
        "surveyor-ledger"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "village-green",
          "label": "west",
          "keywords": [
            "west",
            "village green"
          ],
          "description": "The way west leads to the Village Green."
        }
      ],
      "map": {
        "x": 55,
        "y": 15
      }
    },
    {
      "id": "stream-path",
      "name": "Path by the Stream",
      "description": "A path follows the stream below the village. The water runs very clear over stones laid in a pattern. The air smells of struck flint.",
      "lookText": "A path follows the stream below the village. The water runs very clear over stones laid in a pattern.",
      "keywords": [
        "path by the stream"
      ],
      "objects": [],
      "mobs": [
        "gnome-tinker-hexer"
      ],
      "exits": [
        {
          "to": "village-green",
          "label": "northwest",
          "keywords": [
            "northwest",
            "village green"
          ],
          "description": "The way northwest leads to the Village Green."
        },
        {
          "to": "stream-crossing",
          "label": "south",
          "keywords": [
            "south",
            "on the stream"
          ],
          "description": "The way south leads to On the Stream."
        }
      ],
      "map": {
        "x": 55,
        "y": 16
      }
    },
    {
      "id": "stream-crossing",
      "name": "On the Stream",
      "description": "An old weir crosses the stream in a broken line, its stones slick and some of them missing. A small roof shows through the trees on the western side. To the east the ground opens into a field that rustles.",
      "lookText": "An old weir crosses the stream in a broken line, its stones slick and some of them missing. A small roof shows through the trees on the western side.",
      "keywords": [
        "on the stream"
      ],
      "objects": [],
      "mobs": [
        "clockwork-sentry~2"
      ],
      "exits": [
        {
          "to": "stream-path",
          "label": "north",
          "keywords": [
            "north",
            "path by the stream"
          ],
          "description": "The way north leads to Path by the Stream."
        },
        {
          "to": "hermit-hut",
          "label": "west",
          "keywords": [
            "west",
            "small hermit hut"
          ],
          "description": "The way west leads to a Small Hermit Hut."
        },
        {
          "to": "mouse-meadow",
          "label": "east",
          "keywords": [
            "east",
            "field of mice's dreams"
          ],
          "description": "The way east leads to the Field of Mice's Dreams."
        }
      ],
      "map": {
        "x": 55,
        "y": 17
      }
    },
    {
      "id": "hermit-hut",
      "name": "A Small Hermit Hut",
      "description": "The hut is one room, and most of it is workbench. Springs, files and half-made things lie in neat rows, and there is only one stool. A reinforced strongbox has been pushed as far under the bench as it will go.",
      "lookText": "The hut is one room, and most of it is workbench. Springs, files and half-made things lie in neat rows, and there is only one stool.",
      "keywords": [
        "small hermit hut"
      ],
      "objects": [
        "tinker-strongbox"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "stream-crossing",
          "label": "east",
          "keywords": [
            "east",
            "on the stream"
          ],
          "description": "The way east leads to On the Stream."
        }
      ],
      "map": {
        "x": 54,
        "y": 17
      }
    },
    {
      "id": "mouse-meadow",
      "name": "The Field of Mice's Dreams",
      "description": "The Field of Mice's Dreams. The long grass moves in a hundred places at once, and something in the middle of it wears a crown.",
      "lookText": "The Field of Mice's Dreams.",
      "keywords": [
        "field of mice's dreams"
      ],
      "objects": [],
      "mobs": [
        "field-mouse",
        "field-mouse~2",
        "field-mouse~3",
        "mouse-king"
      ],
      "exits": [
        {
          "to": "stream-crossing",
          "label": "west",
          "keywords": [
            "west",
            "on the stream"
          ],
          "description": "The way west leads to On the Stream."
        }
      ],
      "map": {
        "x": 56,
        "y": 17
      }
    },
    {
      "id": "iron-gateway",
      "name": "The Iron Gateway",
      "description": "An iron gateway closes the road above the village. Clockwork stands on each side of it, polished, upright and perfectly still, until you notice that both heads have turned to keep you in view.",
      "lookText": "An iron gateway closes the road above the village. Clockwork stands on each side of it, polished, upright and perfectly still, until you notice that both heads have turned to keep you in view.",
      "keywords": [
        "iron gateway"
      ],
      "objects": [],
      "mobs": [
        "clockwork-sentry~3",
        "clockwork-sentry~4",
        "gnome-tinker-hexer~2"
      ],
      "exits": [
        {
          "to": "village-green",
          "label": "south",
          "keywords": [
            "south",
            "village green"
          ],
          "description": "The way south leads to the Village Green."
        },
        {
          "to": "chief-hall",
          "label": "north",
          "keywords": [
            "north",
            "chief's hall"
          ],
          "description": "The way north leads to the Chief's Hall."
        }
      ],
      "map": {
        "x": 54,
        "y": 14
      }
    },
    {
      "id": "overgrown-path",
      "name": "The Overgrown Path",
      "description": "Old garden terraces climb the hill behind the gateway, steep and choked with bramble. Nobody has used this way for years, and the thorns have had time to plan. Through them to the northwest you can hear dripping water.",
      "lookText": "Old garden terraces climb the hill behind the gateway, steep and choked with bramble. Nobody has used this way for years, and the thorns have had time to plan.",
      "keywords": [
        "overgrown path"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "gnome-commons",
          "label": "south",
          "keywords": [
            "south",
            "gnome commons"
          ],
          "description": "The way south leads to the Gnome Commons."
        },
        {
          "to": "flooded-seam",
          "label": "northwest",
          "keywords": [
            "northwest",
            "flooded copper seam"
          ],
          "description": "The way northwest leads to the Flooded Copper Seam."
        }
      ],
      "map": {
        "x": 53,
        "y": 14
      }
    },
    {
      "id": "chief-hall",
      "name": "The Chief's Hall",
      "description": "The chief's hall: a low timbered room with a long table covered in drawings of the shaft, each sealing it a different way.",
      "lookText": "The chief's hall: a low timbered room with a long table covered in drawings of the shaft, each sealing it a different way.",
      "keywords": [
        "chief's hall"
      ],
      "objects": [
        "shaft-drawings"
      ],
      "mobs": [
        "chief-tinker-pipwick"
      ],
      "exits": [
        {
          "to": "iron-gateway",
          "label": "south",
          "keywords": [
            "south",
            "iron gateway"
          ],
          "description": "The way south leads to the Iron Gateway."
        },
        {
          "to": "mine-adit",
          "label": "north",
          "keywords": [
            "north",
            "timbered adit"
          ],
          "description": "The way north leads to the Timbered Adit."
        }
      ],
      "map": {
        "x": 54,
        "y": 13
      }
    },
    {
      "id": "mine-adit",
      "name": "The Timbered Adit",
      "description": "Damp cedar timbers hold up the mouth of the mine, and a pair of iron rails runs in over wet slate. The air smells of rain and lightning. Passages lead off west, north and east.",
      "lookText": "Damp cedar timbers hold up the mouth of the mine, and a pair of iron rails runs in over wet slate. The air smells of rain and lightning.",
      "keywords": [
        "timbered adit"
      ],
      "objects": [],
      "mobs": [
        "gnome-skirmisher~2",
        "clockwork-sentry~5"
      ],
      "exits": [
        {
          "to": "chief-hall",
          "label": "south",
          "keywords": [
            "south",
            "chief's hall"
          ],
          "description": "The way south leads to the Chief's Hall."
        },
        {
          "to": "drainage-sump",
          "label": "west",
          "keywords": [
            "west",
            "drainage sump"
          ],
          "description": "The way west leads to the Drainage Sump."
        },
        {
          "to": "ore-gallery",
          "label": "north",
          "keywords": [
            "north",
            "copper-seam gallery"
          ],
          "description": "The way north leads to the Copper-Seam Gallery."
        },
        {
          "to": "slag-switchback",
          "label": "east",
          "keywords": [
            "east",
            "slag-cart switchback"
          ],
          "description": "The way east leads to the Slag-Cart Switchback."
        }
      ],
      "map": {
        "x": 54,
        "y": 12
      }
    },
    {
      "id": "drainage-sump",
      "name": "The Drainage Sump",
      "description": "Rust-red water stands ankle deep over brass gratings, and copper pipes suck at it with a steady thrum. The gnomes built this to run for ever, and it is running. They did not plan for the colour of the water.",
      "lookText": "Rust-red water stands ankle deep over brass gratings, and copper pipes suck at it with a steady thrum. The gnomes built this to run for ever, and it is running.",
      "keywords": [
        "drainage sump"
      ],
      "objects": [],
      "mobs": [
        "gnome-tinker-hexer~3"
      ],
      "exits": [
        {
          "to": "mine-adit",
          "label": "east",
          "keywords": [
            "east",
            "timbered adit"
          ],
          "description": "The way east leads to the Timbered Adit."
        },
        {
          "to": "flooded-seam",
          "label": "down",
          "keywords": [
            "down",
            "flooded copper seam"
          ],
          "easy": true,
          "description": "The way down leads to the Flooded Copper Seam."
        },
        {
          "to": "ventilation-shaft",
          "label": "north",
          "keywords": [
            "north",
            "air-bellows drift"
          ],
          "description": "The way north leads to the Air-Bellows Drift."
        }
      ],
      "map": {
        "x": 52,
        "y": 12
      }
    },
    {
      "id": "flooded-seam",
      "name": "The Flooded Copper Seam",
      "description": "Ore carts lie half drowned among ledges of slick slate. A vein of copper green runs through the rock all round you, and it glows, faintly, in time with something. The water is quite still except where the light touches it.",
      "lookText": "Ore carts lie half drowned among ledges of slick slate. A vein of copper green runs through the rock all round you, and it glows, faintly, in time with something.",
      "keywords": [
        "flooded copper seam"
      ],
      "objects": [],
      "mobs": [
        "field-mouse~4",
        "field-mouse~5",
        "clockwork-sentry~6"
      ],
      "exits": [
        {
          "to": "drainage-sump",
          "label": "up",
          "keywords": [
            "up",
            "drainage sump"
          ],
          "easy": true,
          "description": "The way up leads to the Drainage Sump."
        },
        {
          "to": "ventilation-shaft",
          "label": "north",
          "keywords": [
            "north",
            "air-bellows drift"
          ],
          "description": "The way north leads to the Air-Bellows Drift."
        },
        {
          "to": "overgrown-path",
          "label": "southeast",
          "keywords": [
            "southeast",
            "overgrown path"
          ],
          "description": "The way southeast leads to the Overgrown Path."
        }
      ],
      "map": {
        "x": 52,
        "y": 13
      }
    },
    {
      "id": "ventilation-shaft",
      "name": "The Air-Bellows Drift",
      "description": "A narrow catwalk runs above a row of bellows, leather and brass, each taller than you. They rise and fall with unhurried clacks and push the air down into the dark. Someone left in a hurry and dropped a satchel on the way.",
      "lookText": "A narrow catwalk runs above a row of bellows, leather and brass, each taller than you. They rise and fall with unhurried clacks and push the air down into the dark.",
      "keywords": [
        "air-bellows drift"
      ],
      "objects": [
        "bellows-satchel"
      ],
      "mobs": [
        "gnome-tinker-hexer~4"
      ],
      "exits": [
        {
          "to": "drainage-sump",
          "label": "south",
          "keywords": [
            "south",
            "drainage sump"
          ],
          "description": "The way south leads to the Drainage Sump."
        },
        {
          "to": "flooded-seam",
          "label": "southwest",
          "keywords": [
            "southwest",
            "flooded copper seam"
          ],
          "description": "The way southwest leads to the Flooded Copper Seam."
        },
        {
          "to": "ore-gallery",
          "label": "east",
          "keywords": [
            "east",
            "copper-seam gallery"
          ],
          "description": "The way east leads to the Copper-Seam Gallery."
        },
        {
          "to": "hoist-platform",
          "label": "north",
          "keywords": [
            "north",
            "winch and hoist platform"
          ],
          "description": "The way north leads to the Winch and Hoist Platform."
        }
      ],
      "map": {
        "x": 53,
        "y": 12
      }
    },
    {
      "id": "ore-gallery",
      "name": "The Copper-Seam Gallery",
      "description": "Two lines of cart rails cross a vaulted gallery of granite, and every axle on the abandoned carts is stamped with the same number: 10023. Veins of copper green run through the walls. They hum, low and electric, and you feel it in your teeth.",
      "lookText": "Two lines of cart rails cross a vaulted gallery of granite, and every axle on the abandoned carts is stamped with the same number: 10023. Veins of copper green run through the walls.",
      "keywords": [
        "copper-seam gallery"
      ],
      "objects": [],
      "mobs": [
        "gnome-tinker-hexer~5",
        "clockwork-sentry~7"
      ],
      "exits": [
        {
          "to": "mine-adit",
          "label": "south",
          "keywords": [
            "south",
            "timbered adit"
          ],
          "description": "The way south leads to the Timbered Adit."
        },
        {
          "to": "ventilation-shaft",
          "label": "west",
          "keywords": [
            "west",
            "air-bellows drift"
          ],
          "description": "The way west leads to the Air-Bellows Drift."
        },
        {
          "to": "blasting-locker",
          "label": "east",
          "keywords": [
            "east",
            "powder and assay alcove"
          ],
          "description": "The way east leads to the Powder and Assay Alcove."
        },
        {
          "to": "hoist-platform",
          "label": "north",
          "keywords": [
            "north",
            "winch and hoist platform"
          ],
          "description": "The way north leads to the Winch and Hoist Platform."
        }
      ],
      "map": {
        "x": 54,
        "y": 11
      }
    },
    {
      "id": "slag-switchback",
      "name": "The Slag-Cart Switchback",
      "description": "The track climbs through crushed granite in short, steep turns, past barrows of slag tipped on their sides. Rusted hooks line the wall where the lanterns hung. Somebody took the lanterns, and left the hooks bent.",
      "lookText": "The track climbs through crushed granite in short, steep turns, past barrows of slag tipped on their sides. Rusted hooks line the wall where the lanterns hung.",
      "keywords": [
        "slag-cart switchback"
      ],
      "objects": [],
      "mobs": [
        "gnome-skirmisher~3",
        "gnome-tinker-hexer~6"
      ],
      "exits": [
        {
          "to": "mine-adit",
          "label": "west",
          "keywords": [
            "west",
            "timbered adit"
          ],
          "description": "The way west leads to the Timbered Adit."
        },
        {
          "to": "blasting-locker",
          "label": "north",
          "keywords": [
            "north",
            "powder and assay alcove"
          ],
          "description": "The way north leads to the Powder and Assay Alcove."
        }
      ],
      "map": {
        "x": 55,
        "y": 12
      }
    },
    {
      "id": "blasting-locker",
      "name": "The Powder and Assay Alcove",
      "description": "The alcove is lined with slate so that a spark cannot start here. Kegs of blasting powder stand sealed with wax, next to brass scales fine enough to weigh a hair and an assay chest. Walk softly, and think twice about fire.",
      "lookText": "The alcove is lined with slate so that a spark cannot start here. Kegs of blasting powder stand sealed with wax, next to brass scales fine enough to weigh a hair and an assay chest.",
      "keywords": [
        "powder and assay alcove"
      ],
      "objects": [
        "assay-chest"
      ],
      "mobs": [
        "clockwork-sentry~8"
      ],
      "exits": [
        {
          "to": "slag-switchback",
          "label": "south",
          "keywords": [
            "south",
            "slag-cart switchback"
          ],
          "description": "The way south leads to the Slag-Cart Switchback."
        },
        {
          "to": "ore-gallery",
          "label": "west",
          "keywords": [
            "west",
            "copper-seam gallery"
          ],
          "description": "The way west leads to the Copper-Seam Gallery."
        },
        {
          "to": "hoist-platform",
          "label": "north",
          "keywords": [
            "north",
            "winch and hoist platform"
          ],
          "description": "The way north leads to the Winch and Hoist Platform."
        }
      ],
      "map": {
        "x": 55,
        "y": 11
      }
    },
    {
      "id": "hoist-platform",
      "name": "The Winch and Hoist Platform",
      "description": "Iron cables run over great winches toward the Bore-Chamber to the north, and a timber catwalk hangs out over the drop. From up here you can see what waits there before it sees you. If you go quietly, the first blow could be yours.",
      "lookText": "Iron cables run over great winches toward the Bore-Chamber to the north, and a timber catwalk hangs out over the drop. From up here you can see what waits there before it sees you.",
      "keywords": [
        "winch and hoist platform"
      ],
      "objects": [],
      "mobs": [
        "clockwork-sentry~9"
      ],
      "exits": [
        {
          "to": "ventilation-shaft",
          "label": "west",
          "keywords": [
            "west",
            "air-bellows drift"
          ],
          "description": "The way west leads to the Air-Bellows Drift."
        },
        {
          "to": "ore-gallery",
          "label": "south",
          "keywords": [
            "south",
            "copper-seam gallery"
          ],
          "description": "The way south leads to the Copper-Seam Gallery."
        },
        {
          "to": "blasting-locker",
          "label": "east",
          "keywords": [
            "east",
            "powder and assay alcove"
          ],
          "description": "The way east leads to the Powder and Assay Alcove."
        },
        {
          "to": "mine-shaft",
          "label": "north",
          "keywords": [
            "north",
            "bore-chamber"
          ],
          "description": "The way north leads to the Bore-Chamber."
        }
      ],
      "map": {
        "x": 53,
        "y": 11
      }
    },
    {
      "id": "mine-shaft",
      "name": "The Bore-Chamber",
      "description": "The whole chamber hums, and the hum comes up through your boots. This is where the gnomes brought their bore-golem, iron and stone, to dig for them. The seam it was digging has got into it. Along the far wall the rock rises and falls, as if it breathed.",
      "lookText": "The whole chamber hums, and the hum comes up through your boots. This is where the gnomes brought their bore-golem, iron and stone, to dig for them.",
      "keywords": [
        "bore-chamber"
      ],
      "objects": [
        "breathing-seam"
      ],
      "mobs": [
        "corrupted-bore-golem",
        "gnome-tinker-hexer~7"
      ],
      "exits": [
        {
          "to": "hoist-platform",
          "label": "south",
          "keywords": [
            "south",
            "winch and hoist platform"
          ],
          "description": "The way south leads to the Winch and Hoist Platform."
        }
      ],
      "map": {
        "x": 53,
        "y": 10
      }
    }
  ],
  "objects": [
    {
      "id": "brass-sundial",
      "name": "Tarnished Sundial",
      "shortName": "sundial",
      "description": "A brass sundial with a tiny 10023 stamped on its base. The village rests around it.",
      "keywords": [
        "sundial",
        "tarnished"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "restful": 2
    },
    {
      "id": "elder-nissa",
      "name": "Elder Nissa",
      "shortName": "nissa",
      "description": "An old gnome sits with her back to the sundial. She is watching the floorboards. She has the look of someone who has been waiting for help and has stopped expecting it.",
      "keywords": [
        "nissa",
        "elder"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "npc",
      "fixed": true,
      "responses": {
        "listen": "\"Pipwick wants the shaft bricked up; Grimbottle wants to wire it to the sundial. Meanwhile, the mice are chewing through the floorboards and the sundial base has some foreign batch stamp etched into it.\""
      },
      "topics": [],
      "shortLook": "An old gnome sits with her back to the sundial. She is watching the floorboards."
    },
    {
      "id": "loose-plank",
      "name": "Loose Plank",
      "shortName": "plank",
      "description": "One plank sits higher than its neighbours.",
      "keywords": [
        "plank",
        "loose"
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
      "id": "grimbottle",
      "name": "Master Scientist Grimbottle",
      "shortName": "grimbottle",
      "description": "A gnome surveyor hunches over a ledger. His fingers are black with ink and grit. He has been measuring the same crack all morning and likes it less each time.",
      "keywords": [
        "grimbottle",
        "master",
        "scientist"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "npc",
      "fixed": true,
      "responses": {
        "listen": "\"Seal it? That seam's been warming my bellows for a month—pure electrical hum under the rock! Bring me the Bore-Golem's core and I'll forge you something that remembers what real iron weighed. And if Pipwick stands in the way, well.\""
      },
      "topics": [],
      "shortLook": "A gnome surveyor hunches over a ledger. His fingers are black with ink and grit."
    },
    {
      "id": "surveyor-ledger",
      "name": "Surveyor's Ledger",
      "shortName": "ledger",
      "description": "Columns of seam depths, each deeper than the last. A folded March 1961 newspaper clipping is wedged under one corner to keep it level.",
      "keywords": [
        "ledger",
        "clipping",
        "newspaper",
        "bench",
        "workbench"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "tinker-strongbox",
      "name": "Tinker's Strongbox",
      "shortName": "strongbox",
      "description": "A reinforced strongbox with a gnome-made lock.",
      "keywords": [
        "strongbox",
        "box",
        "chest"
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
        "silver-purse"
      ]
    },
    {
      "id": "shaft-drawings",
      "name": "Drawings of the Shaft",
      "shortName": "drawings",
      "description": "Every sheet bricks the shaft up a different way. Across the top one, in a firm hand: \"Something under the hill has started breathing cold air and metal into our water. Help me break the Bore-Golem and brick it up.\" It is signed Pipwick.",
      "keywords": [
        "drawings",
        "plans",
        "table"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "bellows-satchel",
      "name": "Satchel on the Catwalk",
      "shortName": "satchel",
      "description": "A healer's satchel hangs from a catwalk post.",
      "keywords": [
        "satchel",
        "on",
        "the",
        "catwalk"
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
        "good-draught"
      ]
    },
    {
      "id": "assay-chest",
      "name": "Assay Chest",
      "shortName": "chest",
      "description": "A slate-lined chest under the brass scales.",
      "keywords": [
        "chest",
        "assay",
        "scales"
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
      "difficulty": "easy",
      "breakDifficulty": "average",
      "contents": [
        "fat-purse"
      ]
    },
    {
      "id": "breathing-seam",
      "name": "The Breathing Seam",
      "shortName": "seam",
      "description": "Cold air comes out of the rock here, and goes back in. It hums.",
      "keywords": [
        "seam",
        "rock",
        "hum",
        "breach"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    }
  ]
};
