import type { Area } from '../../models/types';

/** The orcs' cave and Elstar's laboratory, as the Area 12 design document lays them out. */
export const orcs: Area = {
  "title": "The Orc Enclave",
  "terrain": "cave",
  "levels": [
    9,
    12
  ],
  "way": "beyond the goblins",
  "level": 10,
  "rooms": [
    {
      "id": "orc-barrier",
      "name": "By the Barrier",
      "description": "Heavy boundary wall constructed from spiked lumber and wire. The skull-poles hum with a high, sharp resonance; strangely, every severed skull faces inward toward the enclave rather than outward toward intruders.",
      "lookText": "Heavy boundary wall constructed from spiked lumber and wire.",
      "keywords": [
        "barrier"
      ],
      "objects": [
        "skull-poles"
      ],
      "mobs": [
        "orc-hunter"
      ],
      "exits": [
        {
          "to": "miden-hq",
          "label": "north",
          "keywords": [
            "north",
            "headquarters",
            "cavern"
          ],
          "description": "The tunnel leads back into the goblins' cavern."
        },
        {
          "to": "orc-clearing",
          "label": "south",
          "keywords": [
            "south",
            "orc clearing"
          ],
          "description": "You see a Clearing in the Forest."
        },
        {
          "to": "elemental-canyon-9201",
          "label": "elemental canyon",
          "keywords": [
            "elemental canyon",
            "elemental",
            "canyon"
          ],
          "description": "A rocky trail climbs toward a shimmering rift humming with elemental energy."
        }
      ],
      "map": {
        "x": 24,
        "y": 18
      }
    },
    {
      "id": "orc-clearing",
      "name": "A Clearing in the Forest",
      "description": "Heavy boundary wall constructed from spiked lumber and wire. The skull-poles hum with a high, sharp resonance; strangely, every severed skull faces inward toward the enclave rather than outward toward intruders.",
      "lookText": "Heavy boundary wall constructed from spiked lumber and wire.",
      "keywords": [
        "orc clearing"
      ],
      "objects": [
        "cloven-prints"
      ],
      "mobs": [
        "orc-digger"
      ],
      "exits": [
        {
          "to": "orc-barrier",
          "label": "north",
          "keywords": [
            "north",
            "barrier"
          ],
          "description": "You see by the Barrier."
        },
        {
          "to": "orc-rock",
          "label": "east",
          "keywords": [
            "east",
            "rock clearing"
          ],
          "description": "You see a Small Clearing."
        },
        {
          "to": "orc-cave-mouth",
          "label": "south",
          "keywords": [
            "south",
            "cave entrance"
          ],
          "description": "You see a Cave Entrance."
        }
      ],
      "map": {
        "x": 24,
        "y": 19
      }
    },
    {
      "id": "orc-rock",
      "name": "A Small Clearing",
      "description": "The clearing ends at a jagged rock, taller than two orcs and streaked rust-red down one side. The stain is old iron, you tell yourself. The grass round its foot has been worn away by a great many knees.",
      "lookText": "The clearing ends at a jagged rock, taller than two orcs and streaked rust-red down one side. The stain is old iron, you tell yourself.",
      "keywords": [
        "rock clearing"
      ],
      "objects": [
        "blood-rock"
      ],
      "mobs": [
        "orc-hunter~2"
      ],
      "exits": [
        {
          "to": "orc-clearing",
          "label": "west",
          "keywords": [
            "west",
            "orc clearing"
          ],
          "description": "You see a Clearing in the Forest."
        }
      ],
      "map": {
        "x": 25,
        "y": 19
      }
    },
    {
      "id": "orc-cave-mouth",
      "name": "A Cave Entrance",
      "description": "A crack in the hillside yawns wide enough for a cart. Heaps of broken stone stand on either side of it, fresh from digging, and the barrow tracks all lead out full and go back empty. The dark inside smells of lamp oil.",
      "lookText": "A crack in the hillside yawns wide enough for a cart. Heaps of broken stone stand on either side of it, fresh from digging, and the barrow tracks all lead out full and go back empty.",
      "keywords": [
        "cave entrance"
      ],
      "objects": [
        "spoil-heap"
      ],
      "mobs": [
        "orc-digger~2"
      ],
      "exits": [
        {
          "to": "orc-clearing",
          "label": "north",
          "keywords": [
            "north",
            "orc clearing"
          ],
          "description": "You see a Clearing in the Forest."
        },
        {
          "to": "orc-fork",
          "label": "south",
          "keywords": [
            "south",
            "fork"
          ],
          "description": "You see a Tunnel Forking."
        }
      ],
      "map": {
        "x": 24,
        "y": 20
      }
    },
    {
      "id": "orc-fork",
      "name": "A Tunnel Forking",
      "description": "The limestone path splits sharply into natural caverns to the west and unnervingly squared masonry to the east. Painted crudely upon the rock face are warning-signs displaying a stick figure of a smiling man with unnaturally pinpoint eyes.",
      "lookText": "The limestone path splits sharply into natural caverns to the west and unnervingly squared masonry to the east.",
      "keywords": [
        "fork"
      ],
      "objects": [
        "warning-signs"
      ],
      "mobs": [
        "orc-shaman"
      ],
      "exits": [
        {
          "to": "orc-cave-mouth",
          "label": "north",
          "keywords": [
            "north",
            "cave entrance"
          ],
          "description": "You see a Cave Entrance."
        },
        {
          "to": "orc-hall",
          "label": "west",
          "keywords": [
            "west",
            "orc cave"
          ],
          "description": "You see a Cave of Sleepers."
        },
        {
          "to": "orc-smooth",
          "label": "east",
          "keywords": [
            "east",
            "smooth tunnel"
          ],
          "description": "You see a Smooth Tunnel."
        },
        {
          "to": "orc-shrine",
          "label": "south",
          "keywords": [
            "south",
            "collapsed watch-niche"
          ],
          "description": "The way south leads to the Collapsed Watch-Niche."
        }
      ],
      "map": {
        "x": 24,
        "y": 21
      }
    },
    {
      "id": "orc-shrine",
      "name": "The Collapsed Watch-Niche",
      "description": "The roof of this guard post fell in long ago, and nobody dug it out. Somebody has cleared the corner, though, and set a stone basin there. The water in it is fresh. Whoever comes here comes alone, and does not want the others to know.",
      "lookText": "The roof of this guard post fell in long ago, and nobody dug it out. Somebody has cleared the corner, though, and set a stone basin there.",
      "keywords": [
        "collapsed watch-niche"
      ],
      "objects": [
        "watch-basin"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "orc-fork",
          "label": "north",
          "keywords": [
            "north",
            "tunnel forking"
          ],
          "description": "The way north leads to a Tunnel Forking."
        }
      ],
      "map": {
        "x": 24,
        "y": 22
      }
    },
    {
      "id": "orc-hall",
      "name": "A Cave of Sleepers",
      "description": "Orcs lie in long rows on the floor of the cave, all on their backs, all breathing together. Dim lanterns hang over them. Not one stirs at your step. This is not how orcs sleep. It is how something kept would be put away for the night.",
      "lookText": "Orcs lie in long rows on the floor of the cave, all on their backs, all breathing together. Dim lanterns hang over them.",
      "ambience": "Every sleeper breathes out together.",
      "keywords": [
        "orc cave"
      ],
      "objects": [
        "fat-lanterns"
      ],
      "mobs": [
        "twisted-orc"
      ],
      "exits": [
        {
          "to": "orc-fork",
          "label": "east",
          "keywords": [
            "east",
            "fork"
          ],
          "description": "You see a Tunnel Forking."
        },
        {
          "to": "orc-sick",
          "label": "south",
          "keywords": [
            "south",
            "sickroom"
          ],
          "description": "You see the Orc Sickroom."
        }
      ],
      "map": {
        "x": 23,
        "y": 21
      }
    },
    {
      "id": "orc-sick",
      "name": "The Orc Sickroom",
      "description": "Sleeping pallets fill the cave from wall to wall, the straw stained yellow and stinking of medicine. Used bandages and empty glass ampoules lie where they were dropped. Nobody here was being made well.",
      "lookText": "Sleeping pallets fill the cave from wall to wall, the straw stained yellow and stinking of medicine. Used bandages and empty glass ampoules lie where they were dropped.",
      "keywords": [
        "sickroom"
      ],
      "objects": [
        "sick-pallets"
      ],
      "mobs": [
        "twisted-orc~2"
      ],
      "exits": [
        {
          "to": "orc-hall",
          "label": "north",
          "keywords": [
            "north",
            "orc cave"
          ],
          "description": "You see a Cave of Sleepers."
        },
        {
          "to": "orc-throne",
          "label": "west",
          "keywords": [
            "west",
            "chief's cave",
            "throne"
          ],
          "description": "You see the Chief's Cave."
        }
      ],
      "map": {
        "x": 23,
        "y": 22
      }
    },
    {
      "id": "orc-throne",
      "name": "The Chief's Cave",
      "description": "A wide chamber piled high with plundered salvage, scrap armor, and a mound of tarnished coins. An imposing seat carved from bedrock overlooks the arena floor.",
      "lookText": "A wide chamber piled high with plundered salvage, scrap armor, and a mound of tarnished coins.",
      "keywords": [
        "chief's cave",
        "throne"
      ],
      "objects": [
        "orc-throne-chair",
        "copper-pile"
      ],
      "mobs": [
        "orc-chief"
      ],
      "exits": [
        {
          "to": "orc-sick",
          "label": "east",
          "keywords": [
            "east",
            "sickroom"
          ],
          "description": "You see the Orc Sickroom."
        },
        {
          "to": "orc-crawlway",
          "label": "southeast",
          "keywords": [
            "southeast",
            "drainage crawlway"
          ],
          "description": "The way southeast leads to the Drainage Crawlway."
        }
      ],
      "map": {
        "x": 22,
        "y": 22
      }
    },
    {
      "id": "orc-crawlway",
      "name": "The Drainage Crawlway",
      "description": "A tight, mud-slick drainage culvert linking the waste trenches of the western chieftain cave to the drainage grates of the eastern surgical theatre.",
      "lookText": "A tight, mud-slick drainage culvert linking the waste trenches of the western chieftain cave to the drainage grates of the eastern surgical theatre.",
      "keywords": [
        "drainage crawlway"
      ],
      "objects": [
        "drain-grates"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "orc-throne",
          "label": "northwest",
          "keywords": [
            "northwest",
            "chief's cave"
          ],
          "description": "The way northwest leads to the Chief's Cave."
        },
        {
          "to": "orc-theatre",
          "label": "southeast",
          "keywords": [
            "southeast",
            "operating theatre"
          ],
          "description": "The way southeast leads to the Operating Theatre."
        }
      ],
      "map": {
        "x": 23,
        "y": 23
      }
    },
    {
      "id": "orc-smooth",
      "name": "A Smooth Tunnel",
      "description": "The cave walls give way to perfectly bored, semi-vitrified subterranean hallways. A buckled, heavy steel-door hangs ruptured on its hinges, bent outward by violent mechanical force.",
      "lookText": "The cave walls give way to perfectly bored, semi-vitrified subterranean hallways.",
      "keywords": [
        "smooth tunnel"
      ],
      "objects": [
        "steel-door"
      ],
      "mobs": [
        "broken-thing"
      ],
      "exits": [
        {
          "to": "orc-fork",
          "label": "west",
          "keywords": [
            "west",
            "fork"
          ],
          "description": "You see a Tunnel Forking."
        },
        {
          "to": "orc-lab",
          "label": "south",
          "keywords": [
            "south",
            "laboratory"
          ],
          "description": "You see the Laboratory."
        }
      ],
      "map": {
        "x": 25,
        "y": 21
      }
    },
    {
      "id": "orc-lab",
      "name": "The Laboratory",
      "description": "Slate benches run the length of the room under racks of clean glass. Everything is labelled in one small, neat hand. In the middle, under the brightest lamp, stands a long metal table with a drain at each corner.",
      "lookText": "Slate benches run the length of the room under racks of clean glass. Everything is labelled in one small, neat hand.",
      "ambience": "Something cries out in a crackling voice, and something else writes it down.",
      "keywords": [
        "laboratory"
      ],
      "objects": [
        "lab-table"
      ],
      "mobs": [
        "broken-thing~2"
      ],
      "exits": [
        {
          "to": "orc-smooth",
          "label": "north",
          "keywords": [
            "north",
            "smooth tunnel"
          ],
          "description": "You see a Smooth Tunnel."
        },
        {
          "to": "orc-cage",
          "label": "east",
          "keywords": [
            "east",
            "cage"
          ],
          "description": "You see a Cage."
        },
        {
          "to": "orc-theatre",
          "label": "south",
          "keywords": [
            "south",
            "theatre"
          ],
          "description": "You see the Operating Theatre."
        }
      ],
      "map": {
        "x": 25,
        "y": 22
      }
    },
    {
      "id": "orc-cage",
      "name": "A Cage",
      "description": "An iron cage hangs from the roof on one chain, high enough that its floor never touches the ground. There is a prisoner in it. Buckets stand underneath, and a chair, set close, where somebody has been sitting to watch.",
      "lookText": "An iron cage hangs from the roof on one chain, high enough that its floor never touches the ground. There is a prisoner in it.",
      "keywords": [
        "cage"
      ],
      "objects": [
        "caged-scribe",
        "cage-buckets"
      ],
      "exits": [
        {
          "to": "orc-lab",
          "label": "west",
          "keywords": [
            "west",
            "laboratory"
          ],
          "description": "You see the Laboratory."
        }
      ],
      "map": {
        "x": 26,
        "y": 22
      },
      "mobs": []
    },
    {
      "id": "orc-theatre",
      "name": "The Operating Theatre",
      "description": "Steps go down on every side to a round pit, with room on them for forty to stand and look. At the bottom is an operating table fitted with leather straps and chain. The straps are worn. The chain is for something stronger than an orc.",
      "lookText": "Steps go down on every side to a round pit, with room on them for forty to stand and look. At the bottom is an operating table fitted with leather straps and chain.",
      "keywords": [
        "theatre"
      ],
      "objects": [
        "restraints"
      ],
      "mobs": [
        "caged-terror"
      ],
      "exits": [
        {
          "to": "orc-lab",
          "label": "north",
          "keywords": [
            "north",
            "laboratory"
          ],
          "description": "You see the Laboratory."
        },
        {
          "to": "orc-crawlway",
          "label": "northwest",
          "keywords": [
            "northwest",
            "drainage crawlway"
          ],
          "description": "The way northwest leads to the Drainage Crawlway."
        },
        {
          "to": "orc-study",
          "label": "south",
          "keywords": [
            "south",
            "study"
          ],
          "description": "You see Elstar's Study."
        }
      ],
      "map": {
        "x": 25,
        "y": 23
      }
    },
    {
      "id": "orc-study",
      "name": "Elstar's Study",
      "description": "You step out of the cave and into a gentleman's study. The walls are panelled in dark mahogany, the carpet is good, and a desk of notes waits under a shaded lamp. Only the damp, creeping up the panels, knows it is underground.",
      "lookText": "You step out of the cave and into a gentleman's study. The walls are panelled in dark mahogany, the carpet is good, and a desk of notes waits under a shaded lamp.",
      "ambience": "It smells of lavender, and under the lavender it does not.",
      "keywords": [
        "study"
      ],
      "objects": [
        "study-desk",
        "study-cabinet"
      ],
      "mobs": [
        "elstar"
      ],
      "exits": [
        {
          "to": "orc-theatre",
          "label": "north",
          "keywords": [
            "north",
            "theatre"
          ],
          "description": "You see the Operating Theatre."
        }
      ],
      "map": {
        "x": 25,
        "y": 24
      }
    }
  ],
  "objects": [
    {
      "id": "skull-poles",
      "name": "Poles with Skulls",
      "shortName": "skulls",
      "description": "Demi-human, from the size. On a hunch, you check one of the feet of a torched body. Cloven, like a pig's. The barrier was not built to keep anybody out. The bodies are all on the inside.",
      "keywords": [
        "skulls",
        "skull",
        "poles",
        "posts",
        "bodies",
        "barrier"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "The posts are still humming. It is the hum under the fountain, a little sharp."
      }
    },
    {
      "id": "cloven-prints",
      "name": "Footprints",
      "shortName": "footprints",
      "description": "Cloven hoofs, two feet. They walk erect, whatever they are, and lately they have been walking in rows.",
      "keywords": [
        "footprints",
        "footprint",
        "prints"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "blood-rock",
      "name": "Large Rock",
      "shortName": "rock",
      "description": "There is dried blood on it. There is also a hollow worn in the top, the size of a forehead.",
      "keywords": [
        "rock",
        "boulder",
        "blood"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Behind it are hundreds of twists of grass, each tied round a tooth. Somebody has been praying, with what they had."
      }
    },
    {
      "id": "spoil-heap",
      "name": "Spoil Heap",
      "shortName": "spoil",
      "description": "Fresh earth, carried out in hats. They have been digging day and night, and they have been digging away from the sickroom.",
      "keywords": [
        "spoil",
        "heap",
        "earth",
        "digging"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Earth, a broken antler, and a square brass plate with a number on it, rubbed until it is nearly gone."
      }
    },
    {
      "id": "warning-signs",
      "name": "Warning Signs",
      "shortName": "signs",
      "description": "They are orcish, and you could swear they were all warning symbols. The largest is a smiling man with very small eyes.",
      "keywords": [
        "signs",
        "sign",
        "painting",
        "symbols"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "watch-basin",
      "name": "Stone Basin",
      "shortName": "basin",
      "description": "Clean ground water pools in a hollow among old timber bulkheads, out of reach of the hum. A good place to rest.",
      "keywords": [
        "basin",
        "water",
        "timbers"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "restful": 2
    },
    {
      "id": "fat-lanterns",
      "name": "Dim Lanterns",
      "shortName": "lanterns",
      "description": "The sleepers are not all asleep. Some of them were dragged here so that they would not be alone.",
      "keywords": [
        "lanterns",
        "lantern",
        "food",
        "bodies"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "sick-pallets",
      "name": "Sleeping Pallets",
      "shortName": "pallets",
      "description": "Each has a numbered tag on a wire. The numbers are in the same small, happy hand.",
      "keywords": [
        "pallets",
        "pallet",
        "orcs",
        "beds"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "One of them is saying a word over and over. It is the orcish for \"before\"."
      }
    },
    {
      "id": "orc-throne-chair",
      "name": "Timeworn Armchair",
      "shortName": "armchair",
      "description": "A human armchair with a burst cushion. It has been brushed, and there are wild flowers in the hole.",
      "keywords": [
        "armchair",
        "chair",
        "throne"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Down the side of the cushion you find a thimble, a button and a fishbone, all wrapped in cloth."
      }
    },
    {
      "id": "copper-pile",
      "name": "Pile of Coppers",
      "shortName": "coppers",
      "description": "A pile of worthless coins, polished until they shine like gold, in a cooking pot with a lid.",
      "keywords": [
        "coppers",
        "copper",
        "treasure",
        "pile"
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
        "oakleaf-torc",
        "heavy-purse"
      ]
    },
    {
      "id": "drain-grates",
      "name": "Drainage Grates",
      "shortName": "grates",
      "description": "Rusted grates over a channel of slow mud.",
      "keywords": [
        "grates",
        "culvert",
        "mud"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "steel-door",
      "name": "Torn Door",
      "shortName": "door",
      "description": "Four inches of steel, folded like a letter. The scratches on the inside begin at the height of a child.",
      "keywords": [
        "door",
        "steel door",
        "hinges"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true,
      "refusals": {
        "attack": "Whatever tore this door was far stronger than you. The steel will not bend again."
      }
    },
    {
      "id": "lab-table",
      "name": "Metal Table",
      "shortName": "table",
      "description": "The outlines in the dust are of nine books. Eight are ledgers, from the shape, and one was a children's alphabet.",
      "keywords": [
        "table",
        "dust",
        "cages",
        "books"
      ],
      "actions": [
        "examine",
        "listen"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "listen": "You put your ear to the metal. A crackling voice, very far off, and the scratch of a pen taking it down."
      }
    },
    {
      "id": "cage-buckets",
      "name": "Buckets",
      "shortName": "buckets",
      "description": "The towel has been folded very neatly. The folds are the only thing in the room that anybody chose.",
      "keywords": [
        "buckets",
        "bucket",
        "towel"
      ],
      "actions": [
        "examine"
      ],
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "restraints",
      "name": "Operating Table",
      "shortName": "table",
      "description": "There are six straps. They have been moved, many times, to fit things with other numbers of limbs.",
      "keywords": [
        "table",
        "restraints",
        "equipment",
        "drain",
        "lid"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Under the clear lid, each knife has a name on a label. They are pet names."
      }
    },
    {
      "id": "study-desk",
      "name": "Desk of Notes",
      "shortName": "desk",
      "description": "\"Subject 212 remembers its village. Subject 213 remembers a village that was never there. WHY DO ONLY SOME OF THEM REMEMBER?\" The last line is underlined until the pen went through.",
      "keywords": [
        "desk",
        "notes",
        "papers"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "kind": "feature",
      "fixed": true,
      "responses": {
        "search": "Under the notes is a letter, sealed with an eye. \"Continue. The sector will be reset when you are finished. You will not.\""
      }
    },
    {
      "id": "study-cabinet",
      "name": "Oak Cabinet",
      "difficulty": "average",
      "breakDifficulty": "average",
      "shortName": "cabinet",
      "description": "The drawers are cut from one living oak. It has put out a leaf.",
      "keywords": [
        "cabinet",
        "drawers",
        "chest"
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
        "elstar-signet",
        "heavy-purse"
      ],
      "trap": {
        "skill": "lockpicking",
        "difficulty": "average",
        "description": "A thorn as long as your finger is folded back in the keyhole, wet at the tip.",
        "triggerText": "The thorn comes out of the keyhole and through your glove. Your arm goes cold to the shoulder.",
        "disarmText": "You hold a splinter in front of the thorn, and it strikes that. The cabinet seems disappointed.",
        "failText": "The thorn twitches. You leave it alone, and it leaves you alone."
      },
      "hp": 41
    }
  ]
};
