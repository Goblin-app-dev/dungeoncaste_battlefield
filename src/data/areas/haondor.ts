import type { Area } from '../../models/types';

/** The light forest west of the city, as the Area 05 design document lays it out. */
export const haondor: Area = {
  "title": "Haon-Dor",
  "terrain": "forest",
  "levels": [
    3,
    6
  ],
  "way": "out of the west gate",
  "level": 4,
  "rooms": [
    {
      "id": "haon-edge",
      "name": "The Edge of the Forest",
      "description": "You are standing at the end of a dusty road, near the eastern edge of the large forest of Haon-Dor. To the east you see the road heading back to the walled city, Midgaard, and to the west is a narrow trail leading through the forest.",
      "lookText": "You are standing at the end of a dusty road, near the eastern edge of the large forest of Haon-Dor.",
      "ambience": "Behind you the road is warm. In front of you it is not.",
      "keywords": [
        "forest edge",
        "edge"
      ],
      "objects": [
        "carved-tree"
      ],
      "mobs": [
        "mad-hare"
      ],
      "exits": [
        {
          "to": "gatehouse",
          "label": "east",
          "keywords": [
            "east",
            "gatehouse",
            "watchtower",
            "west gate",
            "gate"
          ],
          "description": "You see the road heading east past the ruined gatehouse toward Midgaard."
        },
        {
          "to": "haon-trail",
          "label": "west",
          "keywords": [
            "west",
            "trail",
            "light forest"
          ],
          "description": "You see a Trail Through the Light Forest."
        }
      ],
      "map": {
        "x": 16,
        "y": 9
      }
    },
    {
      "id": "haon-trail",
      "name": "A Trail Through the Light Forest",
      "description": "You are on a narrow trail winding east and west through the forest. To the west, the forest gradually becomes more dense. A small forest path leads off to the south.",
      "lookText": "You are on a narrow trail winding east and west through the forest.",
      "ambience": "The birds stop, one at a time, from the left.",
      "keywords": [
        "trail",
        "light forest"
      ],
      "objects": [
        "young-trees"
      ],
      "mobs": [
        "grey-fox"
      ],
      "exits": [
        {
          "to": "haon-edge",
          "label": "east",
          "keywords": [
            "east",
            "forest edge",
            "edge"
          ],
          "description": "You see the Edge of the Forest."
        },
        {
          "to": "haon-path",
          "label": "south",
          "keywords": [
            "south",
            "small path"
          ],
          "description": "You see a Small Path Through the Light Forest."
        },
        {
          "to": "haon-dense",
          "label": "west",
          "keywords": [
            "west",
            "dense forest"
          ],
          "description": "You see a Path in the Dense Forest."
        }
      ],
      "map": {
        "x": 15,
        "y": 9
      }
    },
    {
      "id": "haon-path",
      "name": "A Small Path Through the Light Forest",
      "description": "You are on a small path through the light forest. Young trees stand tall and slender on either side, close enough to touch, and the light comes down green between them. The path runs north to a trail and south to a clearing.",
      "lookText": "You are on a small path through the light forest. Young trees stand tall and slender on either side, close enough to touch, and the light comes down green between them.",
      "keywords": [
        "small path"
      ],
      "objects": [
        "young-trees"
      ],
      "mobs": [
        "mad-hare~2"
      ],
      "exits": [
        {
          "to": "haon-trail",
          "label": "north",
          "keywords": [
            "north",
            "trail",
            "light forest"
          ],
          "description": "You see a Trail Through the Light Forest."
        },
        {
          "to": "haon-clearing",
          "label": "south",
          "keywords": [
            "south",
            "clearing"
          ],
          "description": "You see the Forest Clearing."
        }
      ],
      "map": {
        "x": 15,
        "y": 10
      }
    },
    {
      "id": "haon-clearing",
      "name": "The Forest Clearing",
      "description": "You are in a clearing in the forest. Lots of fresh stumps of varying sizes protrude from the ground and heavy logs are stacked neatly in a big pile supported by stakes set into the ground. Paths lead north and east.",
      "lookText": "You are in a clearing in the forest.",
      "ambience": "Chop. Chop. The sound comes from no one.",
      "keywords": [
        "clearing"
      ],
      "objects": [
        "log-pile"
      ],
      "mobs": [
        "stranger-woodcutter"
      ],
      "exits": [
        {
          "to": "haon-path",
          "label": "north",
          "keywords": [
            "north",
            "small path"
          ],
          "description": "You see a Small Path Through the Light Forest."
        },
        {
          "to": "haon-cabin-yard",
          "label": "east",
          "keywords": [
            "east",
            "cabin yard",
            "outside"
          ],
          "description": "You see outside a Small Cabin."
        },
        {
          "to": "haon-field",
          "label": "southwest",
          "keywords": [
            "southwest",
            "grassy field"
          ],
          "description": "The way southwest leads to a Grassy Field."
        }
      ],
      "map": {
        "x": 15,
        "y": 11
      }
    },
    {
      "id": "haon-cabin-yard",
      "name": "Outside a Small Cabin",
      "description": "You are outside a small cabin built entirely from heavy logs. There is a wooden door to the north, standing open, and a small path leads west through the trees.",
      "lookText": "You are outside a small cabin built entirely from heavy logs.",
      "keywords": [
        "cabin yard",
        "outside"
      ],
      "objects": [
        "cabin-logs"
      ],
      "exits": [
        {
          "to": "haon-cabin",
          "label": "north",
          "keywords": [
            "north",
            "cabin",
            "inside"
          ],
          "description": "The door stands open."
        },
        {
          "to": "haon-clearing",
          "label": "west",
          "keywords": [
            "west",
            "clearing"
          ],
          "description": "You see the Forest Clearing."
        }
      ],
      "map": {
        "x": 16,
        "y": 11
      },
      "mobs": []
    },
    {
      "id": "haon-cabin",
      "name": "Inside the Cabin",
      "description": "You are inside a small one-room cabin made entirely from heavy logs. It is very sparsely furnished, containing only the most basic housekeeping equipment, such as a bed, a chair and a table. The table is laid for two, and both plates have been used by the same hand.",
      "lookText": "You are inside a small one-room cabin made entirely from heavy logs.",
      "ambience": "The bed is warm.",
      "keywords": [
        "cabin",
        "inside"
      ],
      "objects": [
        "cabin-table",
        "cabin-chest",
        "cabin-hearth",
        "cabin-skillet"
      ],
      "exits": [
        {
          "to": "haon-cabin-yard",
          "label": "south",
          "keywords": [
            "south",
            "cabin yard",
            "outside"
          ],
          "description": "You see the path outside."
        }
      ],
      "map": {
        "x": 16,
        "y": 10
      },
      "mobs": []
    },
    {
      "id": "haon-dense",
      "dig": {
        "text": "You turn over the leaf mould. A rotten purse comes up, still holding a little.",
        "coins": 16
      },
      "name": "A Path in the Dense Forest",
      "description": "You are on a small path leading through the dense forest. The crowns of the old trees leave the forest in an unreal twilight illumination. The path continues east and west.",
      "lookText": "You are on a small path leading through the dense forest.",
      "keywords": [
        "dense forest"
      ],
      "objects": [
        "dark-crowns"
      ],
      "mobs": [
        "old-buck"
      ],
      "exits": [
        {
          "to": "haon-trail",
          "label": "east",
          "keywords": [
            "east",
            "trail",
            "light forest"
          ],
          "description": "You see a Trail Through the Light Forest."
        },
        {
          "to": "haon-fallen",
          "label": "west",
          "keywords": [
            "west",
            "fallen tree"
          ],
          "description": "You see at the Fallen Tree."
        }
      ],
      "map": {
        "x": 14,
        "y": 9
      }
    },
    {
      "id": "haon-fallen",
      "dig": {
        "text": "You dig under the roots the tree tore up. There is nothing but beetles, who are offended."
      },
      "name": "At the Fallen Tree",
      "description": "You are standing in a small clearing, beside a large fallen tree. A large amount of the tree has already decomposed, but some pieces remain, scattered about the clearing. A sharp tang of salt drifts in on the breeze, and a rutted track winds west toward the distant boom of waves; paths also leave the clearing to the east and south.",
      "lookText": "You are standing in a small clearing, beside a large fallen tree.",
      "ambience": "Between gusts in the canopy, you hear surf breaking far to the west.",
      "keywords": [
        "fallen tree"
      ],
      "objects": [
        "fallen-tree",
        "root-cache"
      ],
      "mobs": [
        "log-badger"
      ],
      "exits": [
        {
          "to": "haon-dense",
          "label": "east",
          "keywords": [
            "east",
            "dense forest"
          ],
          "description": "You see a Path in the Dense Forest."
        },
        {
          "to": "haon-field",
          "label": "south",
          "keywords": [
            "south",
            "field",
            "grass"
          ],
          "description": "You see a Grassy Field."
        },
        {
          "to": "saltreach-verge",
          "label": "west",
          "keywords": [
            "west",
            "coast",
            "verge",
            "saltreach",
            "sea"
          ],
          "description": "A salt-scented track winds west through wind-bent oaks toward the coast."
        }
      ],
      "map": {
        "x": 13,
        "y": 9
      }
    },
    {
      "id": "haon-field",
      "name": "A Grassy Field",
      "description": "You are in a grass covered field somewhere in the forest. The tall grass nearly reaches your waist, and the surrounding oaks and beeches form an almost wall-like thicket. Small paths lead north and south, and to the west you can see a small lake.",
      "lookText": "You are in a grass covered field somewhere in the forest.",
      "ambience": "The grass parts in a line, some way off, and closes again.",
      "keywords": [
        "field",
        "grass"
      ],
      "objects": [
        "tall-grass"
      ],
      "mobs": [
        "carrion-vulture"
      ],
      "exits": [
        {
          "to": "haon-fallen",
          "label": "north",
          "keywords": [
            "north",
            "fallen tree"
          ],
          "description": "You see at the Fallen Tree."
        },
        {
          "to": "haon-oak",
          "label": "south",
          "keywords": [
            "south",
            "oak",
            "large tree"
          ],
          "description": "You see Near a Large Tree."
        },
        {
          "to": "haon-lake",
          "label": "west",
          "keywords": [
            "west",
            "lake"
          ],
          "description": "You see Beside the Lake."
        },
        {
          "to": "haon-clearing",
          "label": "northeast",
          "keywords": [
            "northeast",
            "forest clearing"
          ],
          "description": "The way northeast leads to the Forest Clearing."
        }
      ],
      "map": {
        "x": 13,
        "y": 10
      }
    },
    {
      "id": "haon-lake",
      "name": "Beside the Lake",
      "description": "The grass stops shortly before the lake, replaced by mud covered in tracks from the local animals. When you come close many animals scatter into the tall grass. The field continues to the east.",
      "lookText": "The grass stops shortly before the lake, replaced by mud covered in tracks from the local animals.",
      "ambience": "When the breeze shifts from the west, the water carries a faint tang of brine.",
      "keywords": [
        "lake"
      ],
      "objects": [
        "forest-lake"
      ],
      "mobs": [
        "old-buck~2"
      ],
      "exits": [
        {
          "to": "haon-field",
          "label": "east",
          "keywords": [
            "east",
            "field",
            "grass"
          ],
          "description": "You see a Grassy Field."
        }
      ],
      "map": {
        "x": 12,
        "y": 10
      }
    },
    {
      "id": "haon-oak",
      "name": "Near a Large Tree",
      "description": "You are at the end of a small path leading through the dense forest. This rough clearing is dominated by a very large oak tree, probably the largest in this part of the forest. Its lower branches are in reach. The path leads back to the north, and another goes west, toward a smell.",
      "lookText": "You are at the end of a small path leading through the dense forest.",
      "keywords": [
        "oak",
        "large tree"
      ],
      "objects": [
        "great-oak"
      ],
      "mobs": [
        "grey-fox~2"
      ],
      "exits": [
        {
          "to": "haon-field",
          "label": "north",
          "keywords": [
            "north",
            "field",
            "grass"
          ],
          "description": "You see a Grassy Field."
        },
        {
          "to": "haon-cave",
          "label": "west",
          "keywords": [
            "west",
            "cave"
          ],
          "description": "A dark hole under a bank of earth, and a smell."
        },
        {
          "to": "haon-oak-top",
          "label": "up",
          "keywords": [
            "up",
            "oak top",
            "branches"
          ],
          "easy": true,
          "description": "The branches would hold you. Something is pacing up there."
        }
      ],
      "map": {
        "x": 13,
        "y": 11
      }
    },
    {
      "id": "haon-oak-top",
      "name": "High in the Large Oak",
      "description": "The tree top gently sways in the salt-edged wind, and you think you are as high as you can safely go in the tree. The limbs here show evidence of a small battle, with ripped bark and loose feathers scattered everywhere. Looking out over the canopy, you see the forest giving way toward the distant slate-grey sea and the sod roofs of a fishing village huddled on the rocks.",
      "lookText": "The tree top gently sways in the salt-edged wind, and you think you are as high as you can safely go in the tree.",
      "ambience": "From here the edge of the forest breaks off straight against the rocky coast.",
      "keywords": [
        "oak top",
        "branches"
      ],
      "objects": [
        "forest-view",
        "bird-nest"
      ],
      "mobs": [
        "oak-bobcat"
      ],
      "exits": [
        {
          "to": "haon-oak",
          "label": "down",
          "keywords": [
            "down",
            "oak",
            "large tree"
          ],
          "easy": true,
          "description": "The ground is a long way down."
        }
      ],
      "map": {
        "x": 14,
        "y": 12
      }
    },
    {
      "id": "haon-cave",
      "name": "Inside the Cave",
      "description": "You are in a natural cave. Various sorts of debris cover the stone floor, emitting a rather unpleasant smell that makes the air thick and hard to breathe. The only obvious exit is east.",
      "lookText": "You are in a natural cave.",
      "keywords": [
        "cave"
      ],
      "objects": [
        "cave-debris"
      ],
      "mobs": [
        "brown-bear"
      ],
      "exits": [
        {
          "to": "haon-oak",
          "label": "east",
          "keywords": [
            "east",
            "oak",
            "large tree"
          ],
          "description": "You see daylight."
        }
      ],
      "map": {
        "x": 12,
        "y": 11
      }
    }
  ],
  "objects": [
    {
      "id": "carved-tree",
      "name": "Carved Tree",
      "shortName": "tree",
      "description": "On one of the trees, crude letters forming the word 'Haon-Dor' have been carved into the bark. The next tree has the same letters, and the same slip of the knife.",
      "keywords": [
        "tree",
        "trees",
        "letters",
        "bark"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "young-trees",
      "name": "Young Trees",
      "shortName": "trees",
      "description": "The trees are fairly young, not much more than a hundred years or so. They stand at very even distances.",
      "keywords": [
        "trees",
        "tree",
        "leaves",
        "birds"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "log-pile",
      "name": "Pile of Logs",
      "shortName": "logs",
      "description": "There are more logs than stumps. Somebody has been cutting down trees that were not here.",
      "keywords": [
        "logs",
        "log",
        "pile",
        "stumps",
        "stump",
        "stakes"
      ],
      "actions": [
        "examine",
        "search",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Chop. Chop. It comes from the logs, or from just behind them. There is nobody on either side.",
        "search": "You shift a few logs. One of them has an axe sunk in it to the eye, and no handle."
      }
    },
    {
      "id": "cabin-logs",
      "name": "Small Cabin",
      "shortName": "cabin",
      "description": "It looks simple but comfortable, and the slender trees make the whole place seem pretty idyllic. There is one pair of boots by the door, and two sets of footprints, the same size.",
      "keywords": [
        "cabin",
        "logs",
        "door"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Somebody inside is humming. When you put your head round the door there is nobody inside."
      }
    },
    {
      "id": "cabin-table",
      "name": "Heavy Table",
      "shortName": "table",
      "description": "A heavy table that does not even appear to rock. Under one plate somebody has scratched: HE IS NOT ME.",
      "keywords": [
        "table",
        "plates",
        "chair",
        "bed",
        "carving"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "cabin-chest",
      "name": "Woodcutter's Chest",
      "difficulty": "easy",
      "breakDifficulty": "easy",
      "shortName": "chest",
      "description": "A plain pine chest with a good lock, at the foot of the bed.",
      "keywords": [
        "chest",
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
        "cutter-gloves",
        "small-purse"
      ],
      "hp": 23
    },
    {
      "id": "cabin-hearth",
      "name": "Warm Hearth",
      "shortName": "hearth",
      "description": "A stone hearth, still warm. With an ear to it there is a low electrical hum, and a folded newspaper clipping from March 1961 is wedged behind the mantel. A good place to rest.",
      "keywords": [
        "hearth",
        "mantel",
        "clipping",
        "newspaper",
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
      "id": "cabin-skillet",
      "name": "Iron Skillet",
      "shortName": "skillet",
      "description": "A cast-iron skillet with a small batch stamp on the underside: 10023.",
      "keywords": [
        "skillet",
        "cookware",
        "pan",
        "stamp"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "dark-crowns",
      "name": "Dark Crowns",
      "shortName": "crowns",
      "description": "The trees are mostly old beeches and oaks. The light between them does not come from anywhere.",
      "keywords": [
        "crowns",
        "trees",
        "tree",
        "twilight"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "Leaves, and something large that breathes in when you do."
      }
    },
    {
      "id": "fallen-tree",
      "name": "Fallen Tree",
      "shortName": "fallen tree",
      "description": "The tree has mostly rotted away, providing nourishment to many small plants. Under one log is a hole, worn smooth at the edges, and it goes back further than your arm.",
      "keywords": [
        "fallen tree",
        "log",
        "tree",
        "den",
        "hole"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "refusals": {
        "climb": "You get a foot up on the trunk and go through it to the ankle. There is not enough of it left to climb."
      }
    },
    {
      "id": "root-cache",
      "name": "Root Hollow",
      "shortName": "hollow",
      "description": "A dry hollow under the root ball, where somebody has put something by.",
      "keywords": [
        "hollow",
        "roots",
        "cache",
        "rootball"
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
      ]
    },
    {
      "id": "tall-grass",
      "name": "Tall Grass",
      "shortName": "grass",
      "description": "The tall grass makes a nice hiding place for animals.",
      "keywords": [
        "grass",
        "thicket"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "You part the grass. It has been lain in, in the shape of a person, and the stalks are standing up again as you watch."
      }
    },
    {
      "id": "forest-lake",
      "name": "Small Lake",
      "shortName": "lake",
      "description": "Animals from all around come here to drink. The tracks go in, and fewer of them come out.",
      "keywords": [
        "lake",
        "water",
        "reeds",
        "tracks",
        "mud"
      ],
      "actions": [
        "examine",
        "drink"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "drink": "It is cold, and tastes of leaves. Your reflection drinks a little after you do."
      }
    },
    {
      "id": "great-oak",
      "name": "Large Oak",
      "shortName": "oak",
      "description": "It has some lower branches that you could reach if you stretched. There is an animal shape pacing on one of the highest, and it has not made up its mind about you.",
      "keywords": [
        "oak",
        "branches",
        "limbs",
        "shape"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "forest-view",
      "name": "View",
      "shortName": "view",
      "description": "To the east you see Midgaard. Beyond the eastern plains there are mountains, and a smear of yellow that must be the desert. To the west the treetops break off at a rocky coast, where the sod roofs of Saltreach huddle beside slate-grey water.",
      "keywords": [
        "view",
        "forest",
        "midgaard",
        "horizon",
        "mountain",
        "sea",
        "coast",
        "roofs",
        "roof",
        "rocks",
        "rock",
        "saltreach",
        "village",
        "canopy"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "bird-nest",
      "name": "Empty Nest",
      "shortName": "nest",
      "description": "A broad nest of twigs, emptied in a hurry.",
      "keywords": [
        "nest",
        "feathers"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "You tip it up. Feathers, eggshell, and a brass collar button."
      }
    },
    {
      "id": "cave-debris",
      "name": "Debris",
      "shortName": "debris",
      "description": "It consists mostly of gnawed bones mixed with small pieces of torn fur. Some of the bones have been put in order of size.",
      "keywords": [
        "debris",
        "bones",
        "fur"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Bones, fur, half a boot, and a great deal of patience."
      }
    }
  ]
};
