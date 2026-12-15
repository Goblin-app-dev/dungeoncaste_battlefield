import type { Area } from '../../models/types';

/** The pipes under Midgaard, as the Area 10 design document lays them out. */
export const sewers: Area = {
  "title": "the sewers",
  "terrain": "dungeon",
  "levels": [
    7,
    10
  ],
  "way": "under the dump",
  "level": 8,
  "rooms": [
    {
      "id": "sewer-junction",
      "name": "The Junction Under the Dump",
      "description": "The shaft from the dump opens into a round concrete junction, warmer than the street above and far wetter. Pipes lead off on three sides, each with its own smell. A metal ladder is bolted to the wall for anyone who thinks better of it.",
      "lookText": "The shaft from the dump opens into a round concrete junction, warmer than the street above and far wetter. Pipes lead off on three sides, each with its own smell.",
      "ambience": "The concrete is warmer than the air.",
      "keywords": [
        "junction",
        "pipes"
      ],
      "objects": [
        "steel-ladder"
      ],
      "mobs": [
        "pale-lemure"
      ],
      "exits": [
        {
          "to": "dump",
          "label": "up",
          "keywords": [
            "up",
            "dump",
            "refuse"
          ],
          "easy": true,
          "description": "The ladder goes up to the dump."
        },
        {
          "to": "sewer-well",
          "label": "east",
          "keywords": [
            "east",
            "old well"
          ],
          "description": "You see the Old Well."
        },
        {
          "to": "sewer-grand",
          "label": "south",
          "keywords": [
            "south",
            "grand sewer"
          ],
          "description": "You see the Grand Sewer."
        },
        {
          "to": "sewer-quiet",
          "label": "west",
          "keywords": [
            "west",
            "ordinary junction"
          ],
          "description": "You see the Ordinary Junction."
        }
      ],
      "map": {
        "x": 20,
        "y": 13
      }
    },
    {
      "id": "sewer-quiet",
      "name": "The Ordinary Junction",
      "description": "Three pipes meet in a chamber of plain concrete. It is the quiet that stops you. The water moves without a sound, and your own footsteps end the moment you make them, as if the wall were listening and did not want to miss anything.",
      "lookText": "Three pipes meet in a chamber of plain concrete. It is the quiet that stops you.",
      "keywords": [
        "ordinary junction"
      ],
      "objects": [
        "ordinary-wall"
      ],
      "mobs": [
        "blackwater-snake"
      ],
      "exits": [
        {
          "to": "sewer-junction",
          "label": "east",
          "keywords": [
            "east",
            "junction",
            "pipes"
          ],
          "description": "You see the Junction Under the Dump."
        },
        {
          "to": "sewer-mud",
          "label": "west",
          "keywords": [
            "west",
            "muddy intersection"
          ],
          "description": "You see a Muddy Intersection."
        }
      ],
      "map": {
        "x": 19,
        "y": 13
      }
    },
    {
      "id": "sewer-mud",
      "name": "A Muddy Intersection",
      "description": "The sludge comes up to your thighs and does not want to give them back. Rotten refuse turns slowly on top. A shaft to the north lets down a smell of stale beer: the cellar of the Grubby Inn.",
      "lookText": "The sludge comes up to your thighs and does not want to give them back. Rotten refuse turns slowly on top.",
      "keywords": [
        "muddy intersection"
      ],
      "objects": [
        "sewer-mud-thing"
      ],
      "mobs": [
        "pale-lemure~2"
      ],
      "exits": [
        {
          "to": "grubby-cellar",
          "label": "north",
          "keywords": [
            "north",
            "cellar",
            "gap"
          ],
          "description": "Through the gap you see a brick cellar."
        },
        {
          "to": "sewer-quiet",
          "label": "east",
          "keywords": [
            "east",
            "ordinary junction"
          ],
          "description": "You see the Ordinary Junction."
        },
        {
          "to": "sewer-mudhole",
          "label": "south",
          "keywords": [
            "south",
            "mudhole"
          ],
          "description": "You see the Mudhole."
        }
      ],
      "map": {
        "x": 18,
        "y": 13
      }
    },
    {
      "id": "sewer-mudhole",
      "name": "The Mudhole",
      "description": "The channel dies here in a wide basin of mud. An enormous drainpipe sticks out of the wall, bent out of true, and coughs up grey water every few breaths. The mud settles again behind each one, not quite the same shape as before.",
      "lookText": "The channel dies here in a wide basin of mud. An enormous drainpipe sticks out of the wall, bent out of true, and coughs up grey water every few breaths.",
      "keywords": [
        "mudhole"
      ],
      "objects": [
        "drain-pipe"
      ],
      "mobs": [
        "drain-beetle"
      ],
      "exits": [
        {
          "to": "sewer-mud",
          "label": "north",
          "keywords": [
            "north",
            "muddy intersection"
          ],
          "description": "You see a Muddy Intersection."
        },
        {
          "to": "sewer-weir",
          "label": "east",
          "keywords": [
            "east",
            "overflow weir"
          ],
          "description": "The way east leads to the Overflow Weir."
        }
      ],
      "map": {
        "x": 18,
        "y": 14
      }
    },
    {
      "id": "sewer-weir",
      "name": "The Overflow Weir",
      "description": "Black water slides over a long stone weir and drops into the channel below with a steady roar. A narrow catwalk crosses above it, rusted through in places. The mudhole lies west, and the water runs away east to a pool.",
      "lookText": "Black water slides over a long stone weir and drops into the channel below with a steady roar. A narrow catwalk crosses above it, rusted through in places.",
      "keywords": [
        "overflow weir"
      ],
      "objects": [
        "weir-catwalk"
      ],
      "mobs": [
        "blackwater-snake~3"
      ],
      "exits": [
        {
          "to": "sewer-mudhole",
          "label": "west",
          "keywords": [
            "west",
            "mudhole"
          ],
          "description": "The way west leads to the Mudhole."
        },
        {
          "to": "sewer-pool",
          "label": "east",
          "keywords": [
            "east",
            "pool in the sewer"
          ],
          "description": "The way east leads to the Pool in the Sewer."
        }
      ],
      "map": {
        "x": 18,
        "y": 15
      }
    },
    {
      "id": "sewer-pool",
      "name": "The Pool in the Sewer",
      "description": "Four pipes empty into a round reservoir, and the water goes round and round it, waist deep and bitterly cold. Scum rides the surface in rings. Now and then a ring breaks where nothing has touched it.",
      "lookText": "Four pipes empty into a round reservoir, and the water goes round and round it, waist deep and bitterly cold. Scum rides the surface in rings.",
      "ambience": "Somebody is singing with their mouth full.",
      "keywords": [
        "pool"
      ],
      "objects": [
        "waist-water"
      ],
      "mobs": [
        "drain-hag"
      ],
      "exits": [
        {
          "to": "sewer-weir",
          "label": "west",
          "keywords": [
            "west",
            "overflow weir"
          ],
          "description": "The way west leads to the Overflow Weir."
        },
        {
          "to": "sewer-grand",
          "label": "east",
          "keywords": [
            "east",
            "grand sewer"
          ],
          "description": "You see the Grand Sewer."
        }
      ],
      "map": {
        "x": 19,
        "y": 14
      }
    },
    {
      "id": "sewer-well",
      "name": "The Old Well",
      "description": "The brickwork stops at a shaft cut by hand through solid rock, centuries older than anything around it. Clean water trickles down the worn stone. Somebody built a whole sewer round this well and took care not to damage it.",
      "lookText": "The brickwork stops at a shaft cut by hand through solid rock, centuries older than anything around it. Clean water trickles down the worn stone.",
      "keywords": [
        "old well"
      ],
      "objects": [
        "old-well"
      ],
      "mobs": [
        "blackwater-snake~2"
      ],
      "exits": [
        {
          "to": "sewer-junction",
          "label": "west",
          "keywords": [
            "west",
            "junction",
            "pipes"
          ],
          "description": "You see the Junction Under the Dump."
        },
        {
          "to": "sewer-store",
          "label": "south",
          "keywords": [
            "south",
            "store room"
          ],
          "description": "You see the Sewer Store Room."
        }
      ],
      "map": {
        "x": 21,
        "y": 13
      }
    },
    {
      "id": "sewer-store",
      "name": "The Sewer Store Room",
      "description": "A dry masonry room, and the first in this place that does not smell. One torch burns on an iron plate. It has no fuel and shows no sign of going out. A steel locker stands against the far wall.",
      "lookText": "A dry masonry room, and the first in this place that does not smell. One torch burns on an iron plate.",
      "ambience": "The torch was lit recently. There is dust on the handle.",
      "keywords": [
        "store room"
      ],
      "objects": [
        "wall-torch",
        "store-locker"
      ],
      "exits": [
        {
          "to": "sewer-well",
          "label": "north",
          "keywords": [
            "north",
            "old well"
          ],
          "description": "You see the Old Well."
        },
        {
          "to": "sewer-dry-cistern",
          "label": "south",
          "keywords": [
            "south",
            "dry maintenance cistern"
          ],
          "description": "The way south leads to the Dry Maintenance Cistern."
        }
      ],
      "map": {
        "x": 21,
        "y": 14
      },
      "mobs": []
    },
    {
      "id": "sewer-dry-cistern",
      "name": "The Dry Maintenance Cistern",
      "description": "The cistern was drained long ago, and its floor is cracked and pale as old bone. Steam pipes run round the walls, hot enough to keep it dry, and they knock every so often: three, then a pause, then three.",
      "lookText": "The cistern was drained long ago, and its floor is cracked and pale as old bone. Steam pipes run round the walls, hot enough to keep it dry, and they knock every so often: three, then a pause, then three.",
      "keywords": [
        "dry maintenance cistern"
      ],
      "objects": [
        "steam-pipes"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "sewer-store",
          "label": "north",
          "keywords": [
            "north",
            "sewer store room"
          ],
          "description": "The way north leads to the Sewer Store Room."
        },
        {
          "to": "sewer-watery",
          "label": "south",
          "keywords": [
            "south",
            "watery sewer bend"
          ],
          "description": "The way south leads to the Watery Sewer Bend."
        }
      ],
      "map": {
        "x": 21,
        "y": 16
      }
    },
    {
      "id": "sewer-watery",
      "name": "The Watery Sewer Bend",
      "description": "The tunnel makes a tight turn, and all the rain that falls on Midgaard seems to come round it at once. The water is up to your hips, murky and cold, and it pushes. You cannot see what brushes past your legs.",
      "lookText": "The tunnel makes a tight turn, and all the rain that falls on Midgaard seems to come round it at once. The water is up to your hips, murky and cold, and it pushes.",
      "keywords": [
        "watery sewer"
      ],
      "objects": [
        "murky-water"
      ],
      "mobs": [
        "grey-wanderer~2"
      ],
      "exits": [
        {
          "to": "sewer-dry-cistern",
          "label": "north",
          "keywords": [
            "north",
            "dry maintenance cistern"
          ],
          "description": "The way north leads to the Dry Maintenance Cistern."
        },
        {
          "to": "sewer-passage",
          "label": "west",
          "keywords": [
            "west",
            "dark passageway"
          ],
          "description": "You see the Dark Passageway."
        }
      ],
      "map": {
        "x": 21,
        "y": 15
      }
    },
    {
      "id": "sewer-grand",
      "name": "The Grand Sewer",
      "description": "This is the great drain under the middle of Midgaard, a vault so high that the roof is lost in the dark. One vast pipe feeds it from above. Smaller pipes open north and west, and a black passage goes on to the south.",
      "lookText": "This is the great drain under the middle of Midgaard, a vault so high that the roof is lost in the dark. One vast pipe feeds it from above.",
      "keywords": [
        "grand sewer"
      ],
      "objects": [
        "grand-pipe"
      ],
      "mobs": [
        "two-headed-jones"
      ],
      "exits": [
        {
          "to": "sewer-junction",
          "label": "north",
          "keywords": [
            "north",
            "junction",
            "pipes"
          ],
          "description": "You see the Junction Under the Dump."
        },
        {
          "to": "sewer-pool",
          "label": "west",
          "keywords": [
            "west",
            "pool"
          ],
          "description": "You see the Pool in the Sewer."
        },
        {
          "to": "sewer-passage",
          "label": "south",
          "keywords": [
            "south",
            "dark passageway"
          ],
          "description": "You see the Dark Passageway."
        }
      ],
      "map": {
        "x": 20,
        "y": 14
      }
    },
    {
      "id": "sewer-passage",
      "name": "The Dark Passageway",
      "description": "The roof comes down until you have to stoop, then crawl. Every surface is slick with something that is not quite water. No light gets in from either end. You find the next turn with your hands.",
      "lookText": "The roof comes down until you have to stoop, then crawl. Every surface is slick with something that is not quite water.",
      "keywords": [
        "dark passageway"
      ],
      "objects": [
        "passage-ground"
      ],
      "mobs": [
        "grey-wanderer"
      ],
      "exits": [
        {
          "to": "sewer-grand",
          "label": "north",
          "keywords": [
            "north",
            "grand sewer"
          ],
          "description": "You see the Grand Sewer."
        },
        {
          "to": "sewer-watery",
          "label": "east",
          "keywords": [
            "east",
            "watery sewer"
          ],
          "description": "You see the Watery Sewer Bend."
        },
        {
          "to": "sewer-ledge",
          "label": "south",
          "keywords": [
            "south",
            "ledge"
          ],
          "description": "You see a Ledge by a Dark Pool."
        }
      ],
      "map": {
        "x": 20,
        "y": 15
      }
    },
    {
      "id": "sewer-ledge",
      "name": "A Ledge by a Dark Pool",
      "description": "The tunnel ends at a shelf of wet stone, and the sewer goes over the edge in one long curtain. Far below is a dark pool. You do not hear the water land. A fissure beside the fall leads down.",
      "lookText": "The tunnel ends at a shelf of wet stone, and the sewer goes over the edge in one long curtain. Far below is a dark pool.",
      "keywords": [
        "ledge"
      ],
      "objects": [
        "dark-pool"
      ],
      "mobs": [
        "pipe-homunculus"
      ],
      "exits": [
        {
          "to": "sewer-passage",
          "label": "north",
          "keywords": [
            "north",
            "dark passageway"
          ],
          "description": "You see the Dark Passageway."
        },
        {
          "to": "sewer-valves",
          "label": "down",
          "keywords": [
            "down",
            "fissure",
            "valves"
          ],
          "easy": true,
          "description": "A fissure, big enough to hold a few people."
        }
      ],
      "map": {
        "x": 20,
        "y": 16
      }
    },
    {
      "id": "sewer-valves",
      "name": "The Fissure Under the Ledge",
      "description": "The fissure opens into a chamber the size of a church, and one wall of it is all iron and brass: valves, wheels, gauges, pipes as thick as trees. It is polished. Somebody still keeps this, and it is far too much machine for a sewer. The only way out is back up.",
      "lookText": "The fissure opens into a chamber the size of a church, and one wall of it is all iron and brass: valves, wheels, gauges, pipes as thick as trees. It is polished.",
      "ambience": "A wheel turns a quarter, by itself, and under the city something answers.",
      "keywords": [
        "fissure",
        "valves"
      ],
      "objects": [
        "brass-valves",
        "keeper-box"
      ],
      "mobs": [
        "valve-keeper"
      ],
      "exits": [
        {
          "to": "sewer-ledge",
          "label": "up",
          "keywords": [
            "up",
            "ledge"
          ],
          "easy": true,
          "description": "The ledge is above you."
        }
      ],
      "map": {
        "x": 20,
        "y": 17
      }
    }
  ],
  "objects": [
    {
      "id": "steel-ladder",
      "name": "Metal Ladder",
      "shortName": "ladder",
      "description": "It looks as if it is made of stainless steel, and it would function as a club of considerable power, but it is firmly set into the concrete wall. Stamped on each rung is a small 10023.",
      "keywords": [
        "ladder",
        "rungs",
        "wall"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "ordinary-wall",
      "name": "Ordinary Wall",
      "shortName": "wall",
      "description": "It is the most ordinary wall you have ever seen. You have the feeling that a good deal of work went into that.",
      "keywords": [
        "wall",
        "pipe",
        "pipes"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Nothing. Not even the nothing that there usually is."
      }
    },
    {
      "id": "sewer-mud-thing",
      "name": "Thick Mud",
      "shortName": "mud",
      "description": "It is as dark as tar and looks like something out of a toilet. On top of that, the smell is absolutely overwhelming.",
      "keywords": [
        "mud",
        "trail"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "You put an arm in. Something takes your hand, shakes it, and lets go."
      }
    },
    {
      "id": "drain-pipe",
      "name": "Enormous Drainpipe",
      "shortName": "drainpipe",
      "description": "A pipe as thick as a horse, with a grille across it. The grille is bent outward.",
      "keywords": [
        "drainpipe",
        "pipe",
        "drain"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Small things, running. They are all going the same way."
      }
    },
    {
      "id": "weir-catwalk",
      "name": "Narrow Catwalk",
      "shortName": "catwalk",
      "description": "A slick dry ledge along the spillway, above the rushing filth.",
      "keywords": [
        "catwalk",
        "spillway",
        "weir"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "waist-water",
      "name": "Cold Water",
      "shortName": "water",
      "description": "Things bump against your knees, and apologise.",
      "keywords": [
        "water",
        "pool"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "A comb. It has long green hairs in it, and they curl round your finger."
      }
    },
    {
      "id": "old-well",
      "name": "Worn Well",
      "shortName": "well",
      "description": "The stones are older than the pipes, and the pipes were built round them with great care, at some expense.",
      "keywords": [
        "well",
        "bars",
        "down"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "refusals": {
        "move": "The bars have been cut off below the second one. There is no way down.",
        "climb": "The bars have been cut off below the second one."
      },
      "responses": {
        "listen": "The hum. It is much louder here, and it has words in it, and you are glad you cannot make them out."
      }
    },
    {
      "id": "wall-torch",
      "name": "Single Torch",
      "shortName": "torch",
      "description": "It burns without getting shorter, like the fire in the Grunting Boar.",
      "keywords": [
        "torch",
        "light",
        "wall"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "store-locker",
      "name": "Steel Locker",
      "difficulty": "average",
      "breakDifficulty": "average",
      "shortName": "locker",
      "description": "The last whole one. A label on the door says PROPERTY OF THE SECTOR. RETURN AFTER RESET.",
      "keywords": [
        "locker",
        "lockers",
        "steel locker"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "pick_lock",
        "disarm",
        "attack"
      ],
      "kind": "feature",
      "fixed": true,
      "state": {
        "locked": true,
        "open": false
      },
      "contents": [
        "sector-visor",
        "heavy-purse"
      ],
      "trap": {
        "skill": "lockpicking",
        "difficulty": "average",
        "description": "A glass vial is clipped behind the lock plate, with a small hammer over it.",
        "triggerText": "Glass breaks behind the plate. The air tastes of metal, and your eyes stream.",
        "disarmText": "You ease the vial out of its clip and set it on the floor, a long way from your feet.",
        "failText": "The hammer ticks back a notch. The vial is whole, and so are you, for now."
      },
      "hp": 35
    },
    {
      "id": "steam-pipes",
      "name": "Steam Pipes",
      "shortName": "pipes",
      "description": "Clean, dry steam ticks through pipes along the baseboards. A good place to rest.",
      "keywords": [
        "pipes",
        "steam",
        "bricks"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "restful": 2
    },
    {
      "id": "murky-water",
      "name": "Murky Water",
      "shortName": "water",
      "description": "It looks dark and murky, and emanates a foul stench.",
      "keywords": [
        "water",
        "arch"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "grand-pipe",
      "name": "Grand Pipe",
      "shortName": "pipe",
      "description": "The joints are so fine that you cannot get a nail in. Nobody in Midgaard can make this, and nobody in Midgaard remembers asking for it.",
      "keywords": [
        "pipe",
        "sewer",
        "walls"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "passage-ground",
      "name": "Wet Ground",
      "shortName": "ground",
      "description": "There is one set of footprints, and it is yours, and you have not walked there yet.",
      "keywords": [
        "ground",
        "floor",
        "water"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "dark-pool",
      "name": "Dark Pool",
      "shortName": "pool",
      "description": "The water drops, like a waterfall, into the pool far down. You cannot hear it land.",
      "keywords": [
        "pool",
        "water",
        "drop",
        "waterfall"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "You count to sixty. Nothing lands."
      }
    },
    {
      "id": "brass-valves",
      "name": "Wall of Valves",
      "shortName": "valves",
      "description": "Each wheel has an enamel plate. FOUNTAIN. HEARTH, INN. WEATHER. BREAD. One of the plates is blank, and that wheel is turned all the way off.",
      "keywords": [
        "valves",
        "valve",
        "wheels",
        "wheel",
        "wall"
      ],
      "actions": [
        "examine",
        "listen",
        "push"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Every one of them hums, and together they make the note you hear in the square.",
        "push": "You lean on the blank one. It will not move, and far above you, for a moment, a dog stops barking."
      }
    },
    {
      "id": "keeper-box",
      "name": "Keeper's Toolbox",
      "difficulty": "average",
      "breakDifficulty": "average",
      "shortName": "toolbox",
      "description": "A long steel box. The tools on top are worn to the shape of a hand that has seven fingers.",
      "keywords": [
        "toolbox",
        "box",
        "tools"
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
        "valve-wrench",
        "heavy-purse"
      ],
      "hp": 35
    }
  ]
};
