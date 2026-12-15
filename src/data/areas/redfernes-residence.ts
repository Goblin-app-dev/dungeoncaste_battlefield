import type { Area } from '../../models/types';

/** Redferne's Residence. */
export const redfernesResidence: Area = {
  "title": "Redferne's Residence",
  "terrain": "hall",
  "way": "at the end of the mine path",
  "levels": [
    13,
    16
  ],
  "level": 13,
  "rooms": [
    {
      "id": "redfernes-residence-7900",
      "name": "Outside Redferne's residence",
      "description": "A dense, sunlit cloud forms a firm plateau high above the northern hills. Through breaks in the mist below, you can make out the mine ridge and the distant roofs of Midgaard, while the massive iron chain drops back down and out to the hillside path. Directly north stands the wrought-iron gate of Redferne’s manor, and to the east a narrow stair of black glass climbs from the cloud to a tall obsidian spire.",
      "lookText": "A dense, sunlit cloud forms a firm plateau high above the northern hills.",
      "ambience": "No wind stirs on the cloud, though the iron anchor chain groans faintly below.",
      "keywords": [
        "outside",
        "redferne",
        "residence"
      ],
      "objects": [
        "redfernes-residence-door-7900-7901"
      ],
      "mobs": [
        "redfernes-residence-7900"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7901",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see a HUGE arched gate leading into this magnificent building.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7900-7901.open",
              "op": "==",
              "value": true,
              "message": "The gate is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "redfernes-residence-7918",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "You see a Huge Chain that anchors the Mansion of Naris to the ground.",
          "easy": true
        },
        {
          "to": "sorcerer-tower-base",
          "label": "east",
          "keywords": ["east", "stair", "tower", "sorcerer", "spire"],
          "description": "A narrow stair of black glass climbs from the cloud's far edge to the obsidian spire of the Sorcerer. Levels 15 to 18."
        },
        {
          "to": "mine-path",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The massive iron chain leads back down to the end of the mine path."
        }
      ],
      "map": {
        "x": 87,
        "y": 10
      }
    },
    {
      "id": "redfernes-residence-7901",
      "name": "The Southern end of the hall",
      "description": "You are standing in a vast hall that is dimly lit, but wherefrom the light comes, is a mystery. The walls seem to radiate warmth and give the pleasant feeling of being welcome here. A large portrait is hanging on one of the walls. A large wooden staircase leads up into the tower. To the east there is a high passage away from the hall. This ends shortly after by a tall oak door. The enormous hall extends further north from here. To the south you can see a huge, and VERY heavy- looking iron-wrought door. It looks like this is the only exit from this magnificent old house. To the west you can see a large ashen door.",
      "lookText": "You are standing in a vast hall that is dimly lit, but wherefrom the light comes, is a mystery.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "southern",
        "end",
        "hall"
      ],
      "objects": [
        "redfernes-residence-door-7900-7901",
        "redfernes-residence-door-7901-7910",
        "redfernes-residence-door-7901-7902"
      ],
      "mobs": [
        "redferne-hall-armour"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7904",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The hallway continues that way. You can see more doorways under the wooden staircase in that direction."
        },
        {
          "to": "redfernes-residence-7910",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see there a tall oak door. It looks quite tightly closed to you. On it little runes are chiselled into the wood.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7901-7910.open",
              "op": "==",
              "value": true,
              "message": "The oak door is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "redfernes-residence-7900",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "Here you see a REAL door. It would be more proper to call this a \"GATE\", rather than a \"door\". It's really HUGE! On it hangs a large sign with very large letters spelling : \"EMERGENCY EXIT\".",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7900-7901.open",
              "op": "==",
              "value": true,
              "message": "The gate is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "redfernes-residence-7902",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "This looks like a \"door\" in the meaning of the word. The ashen wood is painted in a peculiar yellow colour. Small letters are written with black on it.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7901-7902.open",
              "op": "==",
              "value": true,
              "message": "The ashen door is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "redfernes-residence-7909",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "You see the staircase extending upwards into the very high tower. It ends in what seems like a large bedroom up there.",
          "easy": true
        }
      ],
      "map": {
        "x": 87,
        "y": 9
      }
    },
    {
      "id": "redfernes-residence-7918",
      "name": "The Mighty Chain of Naris",
      "description": "The whole countryside lies spread out below you, small and bright. A great light shines down through the clouds and opens the way up, to the Mansion of Naris, the Residence of the Greater God Redferne. Beneath you the chain is already fading into the cloud.",
      "lookText": "The whole countryside lies spread out below you, small and bright. A great light shines down through the clouds and opens the way up, to the Mansion of Naris, the Residence of the Greater God Redferne.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "mighty",
        "chain",
        "naris"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "redfernes-residence-7900",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "You see the sunny top of the clouds. Beyond these, the Mansion towers before your eyes. Beautiful!!",
          "easy": true
        }
      ],
      "map": {
        "x": 88,
        "y": 10
      }
    },
    {
      "id": "redfernes-residence-7904",
      "name": "The Northern end of the hall",
      "description": "You are standing in the northern end of the huge hall. This part is under the grand wooden staircase so the light seems a little less bright here, but this doesn't bother your sight at all. To the north lies the kitchen. To the south lies the Southern end of the hall. To the east there is a huge metal door. To the west there is a large aspenwood door.",
      "lookText": "You are standing in the northern end of the huge hall.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "northern",
        "end",
        "hall"
      ],
      "objects": [
        "redfernes-residence-door-7904-7913",
        "redfernes-residence-door-7904-7905"
      ],
      "mobs": [
        "redferne-hall-armour~2"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7906",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "redfernes-residence-7913",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You see a huge metal door. From it a foul stench emanates. The smell is the most awful experience in your entire life. A thought seeps through this terrible stench and into your mind : \"Monsters\", you feel BAD about opening that door.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7904-7913.open",
              "op": "==",
              "value": true,
              "message": "The steel door is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "redfernes-residence-7901",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The rest of the hall lies in that direction, and so does the exit."
        },
        {
          "to": "redfernes-residence-7905",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The door has \"SITTING ROOM\" written on it. It is made from Aspenwood and is beautifully carven with small elves as main issue of sculpture.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7904-7905.open",
              "op": "==",
              "value": true,
              "message": "The aspen door is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 87,
        "y": 8
      }
    },
    {
      "id": "redfernes-residence-7910",
      "name": "The Treasure room",
      "description": "The treasure room is darker and smaller than you had imagined. A wooden chest stands alone in the middle of the floor, with clear space all round it. The oak door to the west is the only way in, and the only way out.",
      "lookText": "The treasure room is darker and smaller than you had imagined. A wooden chest stands alone in the middle of the floor, with clear space all round it.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "treasure",
        "room"
      ],
      "objects": [
        "redfernes-residence-door-7901-7910",
        "redfernes-residence-7910-7910"
      ],
      "mobs": [
        "redferne-hoard-keeper"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7901",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "You see a tall oak door.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7901-7910.open",
              "op": "==",
              "value": true,
              "message": "The oak door is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 88,
        "y": 9
      }
    },
    {
      "id": "redfernes-residence-7902",
      "name": "Redferne's Library",
      "description": "This is truly a magnificent place! Books and scrolls lie together on every shelf. A large globe, with the map of the world upon it, stands in the dimly lit far corner of the room. Two large and comfortable leather arm-chairs adorn the center of the library together with a huge oak desk. Dim light radiates from an enormous crystal chandelier hanging down from the ceiling approximately 10 feet off the floor. To the east there is a great old ashen door, and a tall glass window overlooks the clouds.",
      "lookText": "This is truly a magnificent place!",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "redferne",
        "library"
      ],
      "objects": [
        "redfernes-residence-door-7901-7902"
      ],
      "mobs": [
        "redferne-portrait-shade~2"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7901",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "You can see an old ashen door, painted in a peculiar yellow colour.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7901-7902.open",
              "op": "==",
              "value": true,
              "message": "The ashen door is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 86,
        "y": 9
      }
    },
    {
      "id": "redfernes-residence-7909",
      "name": "On the stairs",
      "description": "You can see up and down the stairway. It seems to take forever, either going up OR down. It's just a seemingly insurmountable climb, either way. Up is the bedroom of Redferne, and Down leads to the Southern end of the hall.",
      "lookText": "You can see up and down the stairway.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "stairs"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "redfernes-residence-7911",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        },
        {
          "to": "redfernes-residence-7901",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 89,
        "y": 9
      }
    },
    {
      "id": "redfernes-residence-7906",
      "name": "The Kitchen of Naris",
      "description": "This must be the place of food and drink. You can hear the faint noise of rats feasting on meat and bread from somewhere undeterminable. The sound makes you feel the agony of HUNGER. The only visible exit is south to the Northern end of the hall. To the north there is a larder, and to the east is the cold cellar.",
      "lookText": "This must be the place of food and drink.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "kitchen",
        "naris"
      ],
      "objects": [
        "redfernes-residence-door-7906-7907",
        "redfernes-residence-door-7906-7908"
      ],
      "mobs": [
        "redferne-larder-rat~2"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7907",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "It's dark in there, but the sounds from there are unmistakably from rats.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7906-7907.open",
              "op": "==",
              "value": true,
              "message": "The larder is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "redfernes-residence-7908",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "A heavy door to the east keeps the cold cellar cold. Drinks are stacked all over in there.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7906-7908.open",
              "op": "==",
              "value": true,
              "message": "The cellar door is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "redfernes-residence-7904",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "You can see the northern end of the hall."
        }
      ],
      "map": {
        "x": 87,
        "y": 7
      }
    },
    {
      "id": "redfernes-residence-7913",
      "name": "The Monster Pen",
      "description": "Deep claw-gouges score the thick stone walls and iron bars of this heavy pen, as though something large and fierce once paced here in the dark. The scarred iron door leads back west into the hall.",
      "lookText": "Deep claw-gouges score the thick stone walls and iron bars of this heavy pen, as though something large and fierce once paced here in the dark.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "monster",
        "pen"
      ],
      "objects": [
        "redfernes-residence-door-7904-7913"
      ],
      "mobs": [
        "redferne-pen-thing"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7904",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "This looks like the only exit from here.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7904-7913.open",
              "op": "==",
              "value": true,
              "message": "The steel door is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 88,
        "y": 8
      }
    },
    {
      "id": "redfernes-residence-7905",
      "name": "The Sitting room of Naris",
      "description": "You are standing in the middle of a really comfortable place. The walls are decorated with paintings of smiling Kings and Queens. The most attractive picture is one of a Prince in shiny armour. By one of the walls there is an old arm-chair. The only exit is through the aspenwood door to the east.",
      "lookText": "You are standing in the middle of a really comfortable place.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "sitting",
        "room",
        "naris"
      ],
      "objects": [
        "redfernes-residence-door-7904-7905"
      ],
      "mobs": [
        "redferne-portrait-shade"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7904",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The door seems to be a very HEAVY door, carved completely from the trunk of an Aspen tree.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7904-7905.open",
              "op": "==",
              "value": true,
              "message": "The aspen door is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 86,
        "y": 8
      }
    },
    {
      "id": "redfernes-residence-7911",
      "name": "Redferne's Bedroom",
      "description": "A broad, quiet bedchamber warmed by a stone hearth burning steadily along the far wall. A vast four-poster bed draped in dark velvet dominates the center of the room. A wide wooden staircase descends down to the main hall, and double doors open south onto a stone balcony.",
      "lookText": "A broad, quiet bedchamber warmed by a stone hearth burning steadily along the far wall.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "redferne",
        "bedroom"
      ],
      "objects": [
        "redfernes-residence-door-7911-7912"
      ],
      "mobs": [
        "redferne-host"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7912",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The sun seems to shine out there, warmly and comforting.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7911-7912.open",
              "op": "==",
              "value": true,
              "message": "The doors are shut. You would have to open them first."
            }
          ]
        },
        {
          "to": "redfernes-residence-7909",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 90,
        "y": 9
      }
    },
    {
      "id": "redfernes-residence-7907",
      "name": "The Larder",
      "description": "Shelves and stone bins sag under sacks of grain, cured hams, and stacked provisions, while bold rats rustle through the shadows. The doorway leads south back to the kitchen.",
      "lookText": "Shelves and stone bins sag under sacks of grain, cured hams, and stacked provisions, while bold rats rustle through the shadows.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "larder"
      ],
      "objects": [
        "redfernes-residence-door-7906-7907"
      ],
      "mobs": [
        "redferne-larder-rat"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7906",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7906-7907.open",
              "op": "==",
              "value": true,
              "message": "The larder is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 87,
        "y": 6
      }
    },
    {
      "id": "redfernes-residence-7908",
      "name": "The Cold Cellar",
      "description": "A chill, frost-rimmed cellar stacked floor to ceiling with casks of ale, dark wine bottles, and pitchers of cold spring water. The heavy door leads west back into the kitchen.",
      "lookText": "A chill, frost-rimmed cellar stacked floor to ceiling with casks of ale, dark wine bottles, and pitchers of cold spring water.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "cold",
        "cellar"
      ],
      "objects": [
        "redfernes-residence-door-7906-7908"
      ],
      "mobs": [
        "redferne-larder-rat~3"
      ],
      "exits": [
        {
          "to": "redfernes-residence-7906",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7906-7908.open",
              "op": "==",
              "value": true,
              "message": "The cellar door is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 88,
        "y": 7
      }
    },
    {
      "id": "redfernes-residence-7912",
      "name": "The Balcony of Redferne's Residence",
      "description": "You see a splendid view of most of this world. The distant valleys stretch as far as the eye reaches from here. Down below you can see the entrance of this magnificent building. To the north are the doors to Redferne's Bedroom.",
      "lookText": "You see a splendid view of most of this world.",
      "ambience": "High above the clouds, the hall hums with a strange, warm hush.",
      "keywords": [
        "the",
        "balcony",
        "redferne",
        "residence"
      ],
      "objects": [
        "redfernes-residence-door-7911-7912"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "redfernes-residence-7911",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "You see the comfortable bedroom of Naris, the mansion of Redferne the Greater God.",
          "requires": [
            {
              "kind": "objectState",
              "id": "redfernes-residence-door-7911-7912.open",
              "op": "==",
              "value": true,
              "message": "The doors are shut. You would have to open them first."
            }
          ]
        }
      ],
      "map": {
        "x": 90,
        "y": 10
      }
    }
  ],
  "objects": [
    {
      "id": "redfernes-residence-door-7900-7901",
      "name": "Gate",
      "shortName": "gate",
      "description": "The gate fills the way from side to side.",
      "keywords": [
        "gate",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "redfernes-residence-door-7901-7910",
      "name": "Oak",
      "shortName": "oak",
      "description": "The oak fills the way from side to side.",
      "keywords": [
        "oak",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "redfernes-residence-door-7901-7902",
      "name": "Ashen",
      "shortName": "ashen",
      "description": "The ashen fills the way from side to side.",
      "keywords": [
        "ashen",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "redfernes-residence-door-7904-7913",
      "name": "Steel",
      "shortName": "steel",
      "description": "The steel fills the way from side to side.",
      "keywords": [
        "steel",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "redfernes-residence-door-7904-7905",
      "name": "Aspen",
      "shortName": "aspen",
      "description": "The aspen fills the way from side to side.",
      "keywords": [
        "aspen",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "redfernes-residence-door-7906-7907",
      "name": "Larder",
      "shortName": "larder",
      "description": "The larder fills the way from side to side.",
      "keywords": [
        "larder",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "redfernes-residence-door-7906-7908",
      "name": "Cold Cellar Door",
      "shortName": "cellar door",
      "description": "A thick, iron-banded door, cold to the touch, fills the way from side to side.",
      "keywords": [
        "cellar",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "redfernes-residence-door-7911-7912",
      "name": "Doors",
      "shortName": "doors",
      "description": "The doors fills the way from side to side.",
      "keywords": [
        "doors",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "state": {
        "open": false
      },
      "kind": "feature",
      "fixed": true
    },
    {
      "id": "redfernes-residence-7910-7910",
      "name": "A wooden chest",
      "shortName": "wooden chest",
      "description": "A wooden chest stands in the corner.",
      "keywords": [
        "chest"
      ],
      "actions": [
        "examine",
        "take",
        "open"
      ],
      "state": {
        "open": false
      },
      "itemId": "redfernes-residence-7910"
    }
  ]
};
