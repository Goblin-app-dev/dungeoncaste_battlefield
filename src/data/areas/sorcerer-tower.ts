import type { Area } from '../../models/types';

/** Tower of the Sorcerer. */
export const sorcererTower: Area = {
  "title": "Tower of the Sorcerer",
  "terrain": "hall",
  "way": "up a stair of black glass from Redferne's cloud",
  "levels": [
    15,
    18
  ],
  "level": 15,
  "rooms": [
    {
      "id": "sorcerer-tower-base",
      "name": "Base of the Tower",
      "description": "Inside the base of the obsidian spire, the black walls slickly catch the light and hum with distant spellcraft from the upper floors. Outside, the pale cloud plateau of Redferne’s manor drifts beside the spire. An open stone archway leads east into a dark storeroom, while the heavy outer door stands sealed.",
      "lookText": "Inside the base of the obsidian spire, the black walls slickly catch the light and hum with distant spellcraft from the upper floors.",
      "ambience": "A cold static prickles along the black stone, and muted thunder rolls from the upper tower.",
      "keywords": [
        "base",
        "the",
        "tower"
      ],
      "objects": [],
      "mobs": [
        "sorcerer-apprentice"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-black",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "redfernes-residence-7900",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The stair of black glass leads back down to the cloud plateau before Redferne’s manor."
        }
      ],
      "map": {
        "x": 92,
        "y": 10
      }
    },
    {
      "id": "sorcerer-tower-black",
      "name": "Black Tower",
      "description": "You are in a small dark room in one of the lower levels of the black tower. It appears to be a store room for spell ingredients which line the shelves on the northern wall. An archway leads west to the tower entrance.",
      "lookText": "You are in a small dark room in one of the lower levels of the black tower.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "black",
        "tower"
      ],
      "objects": [
        "sorcerer-tower-door-black-candle",
        "sorcerer-tower-black-book"
      ],
      "mobs": [
        "sorcerer-apprentice~2"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-candle",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north.",
          "requires": [
            {
              "kind": "objectState",
              "id": "sorcerer-tower-door-black-candle.open",
              "op": "==",
              "value": true,
              "message": "The shelf is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "sorcerer-tower-base",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 93,
        "y": 10
      }
    },
    {
      "id": "sorcerer-tower-candle",
      "name": "Candle Room",
      "description": "Hundreds of tallow and beeswax candles of every colour and height crowd the ledges and floor, dripping thick rivulets of wax across the dark stone. A narrow archway leads west, and a heavy panelled door opens south.",
      "lookText": "Hundreds of tallow and beeswax candles of every colour and height crowd the ledges and floor, dripping thick rivulets of wax across the dark stone.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "candle",
        "room"
      ],
      "objects": [
        "sorcerer-tower-door-black-candle",
        "sorcerer-tower-candle-red-candle",
        "sorcerer-tower-candle-blue-candle",
        "sorcerer-tower-candle-green-candle"
      ],
      "mobs": [
        "sorcerer-candle-wisp"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-black",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south.",
          "requires": [
            {
              "kind": "objectState",
              "id": "sorcerer-tower-door-black-candle.open",
              "op": "==",
              "value": true,
              "message": "The shelf is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "sorcerer-tower-scroll",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 93,
        "y": 9
      }
    },
    {
      "id": "sorcerer-tower-scroll",
      "name": "Scroll Room",
      "description": "Dry cedar racks line this quiet chamber, stacked with bound parchment scrolls and sealed tubes of the sorcerer’s notes. A doorway leads east to the candle room, and a narrow spiral stair climbs up into the tower.",
      "lookText": "Dry cedar racks line this quiet chamber, stacked with bound parchment scrolls and sealed tubes of the sorcerer’s notes.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "scroll",
        "room"
      ],
      "objects": [
        "sorcerer-tower-scroll-scroll"
      ],
      "mobs": [
        "sorcerer-candle-wisp~2"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-candle",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "sorcerer-tower-potion",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "A spiral stair climbs toward the potion rooms.",
          "easy": true
        }
      ],
      "map": {
        "x": 92,
        "y": 9
      }
    },
    {
      "id": "sorcerer-tower-potion",
      "name": "Potion Store Room",
      "description": "Long slate benches and dusty shelves hold rows of glass phials, alembics, and stoppered bottles smelling faintly of bitter herbs. A doorway opens south, and a spiral stair descends down to the scroll room.",
      "lookText": "Long slate benches and dusty shelves hold rows of glass phials, alembics, and stoppered bottles smelling faintly of bitter herbs.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "potion",
        "store",
        "room"
      ],
      "objects": [],
      "mobs": [
        "sorcerer-phial-imp"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-spell",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "sorcerer-tower-scroll",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "A spiral stair descends to the scroll room.",
          "easy": true
        }
      ],
      "map": {
        "x": 94,
        "y": 9
      }
    },
    {
      "id": "sorcerer-tower-spell",
      "name": "Spell Room",
      "description": "Blackened scorch marks and cracked flagstones scar this testing chamber where fierce spells were loosed against the walls. A soot-stained doorway leads north, and a glowing stair rises up into the higher floors.",
      "lookText": "Blackened scorch marks and cracked flagstones scar this testing chamber where fierce spells were loosed against the walls.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "spell",
        "room"
      ],
      "objects": [
        "sorcerer-tower-spell-candlestick"
      ],
      "mobs": [
        "sorcerer-phial-imp~2"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-potion",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "sorcerer-tower-magical",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "A glowing stair rises into the upper tower.",
          "easy": true
        }
      ],
      "map": {
        "x": 94,
        "y": 10
      }
    },
    {
      "id": "sorcerer-tower-magical",
      "name": "Magical Item Storeroom",
      "description": "Empty iron-bound plinths line this vaulted storeroom, stripped bare to feed whatever working crackles at the crown of the spire. A doorway leads east toward a cold shadow-haunted chamber, and a glowing stair drops down to the spell room.",
      "lookText": "Empty iron-bound plinths line this vaulted storeroom, stripped bare to feed whatever working crackles at the crown of the spire.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "magical",
        "item",
        "storeroom"
      ],
      "objects": [
        "sorcerer-tower-magical-wand"
      ],
      "mobs": [
        "sorcerer-misfire"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-wraith",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "sorcerer-tower-spell",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "A glowing stair leads back down to the spell room.",
          "easy": true
        }
      ],
      "map": {
        "x": 95,
        "y": 10
      }
    },
    {
      "id": "sorcerer-tower-wraith",
      "name": "Wraith Room",
      "description": "You find yourself in the room where the Sorcerer keeps his undead creatures, in particular his pet Wraith, until he needs them. Exits lead north and west.",
      "lookText": "You find yourself in the room where the Sorcerer keeps his undead creatures, in particular his pet Wraith, until he needs them.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "wraith",
        "room"
      ],
      "objects": [],
      "mobs": [
        "sorcerer-tower-wraith"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-levitation",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "sorcerer-tower-magical",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 96,
        "y": 10
      }
    },
    {
      "id": "sorcerer-tower-levitation",
      "name": "Levitation Room",
      "description": "This bare, lightless shaft seems to swallow sound and shadow alike. Your feet lift lightly off the stone as a quiet upward current pulls toward an opening in the ceiling above; the only other doorway lies south. You can drift up through the shaft or step back south.",
      "lookText": "This bare, lightless shaft seems to swallow sound and shadow alike.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "levitation",
        "room"
      ],
      "objects": [],
      "mobs": [
        "sorcerer-misfire~2"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-wraith",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "sorcerer-tower-ante",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        }
      ],
      "map": {
        "x": 96,
        "y": 9
      }
    },
    {
      "id": "sorcerer-tower-ante",
      "name": "Sorcerer's Ante-room",
      "description": "Sharp sparks dance across the dark flagstones of the sorcerer’s ante-room, raising the hairs on your arms. An open shaft drops down to the levitation chamber, and a tall doorway leads east.",
      "lookText": "Sharp sparks dance across the dark flagstones of the sorcerer’s ante-room, raising the hairs on your arms.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "sorcerer",
        "ante",
        "room"
      ],
      "objects": [
        "sorcerer-tower-ante-sceptre"
      ],
      "mobs": [
        "sorcerer-spark-sentinel"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-sorcerer",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "sorcerer-tower-levitation",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 97,
        "y": 9
      }
    },
    {
      "id": "sorcerer-tower-sorcerer",
      "name": "Sorcerer's Room",
      "description": "You are in a very large and exceedingly magical room, devoted to the pursuit of magic in all its form. Flames dance over the walls to light the scene, although they are merely for effect as a permanent fire fountain erupts from the center of the room. Gargoyles wink at you from the walls and objects move quietly in complex patterns, getting on with the jobs they have been given. There is a door to the south, and a doorway leads west. A splendid arched window looks east across the world.",
      "lookText": "You are in a very large and exceedingly magical room, devoted to the pursuit of magic in all its form.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "sorcerer",
        "room"
      ],
      "objects": [
        "sorcerer-tower-door-sorcerer-treasure"
      ],
      "mobs": [
        "sorcerer-tower-shazareth",
        "sorcerer-tower-cat"
      ],
      "exits": [
        {
          "to": "sorcerer-tower-ledge",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "sorcerer-tower-treasure",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south.",
          "requires": [
            {
              "kind": "objectState",
              "id": "sorcerer-tower-door-sorcerer-treasure.open",
              "op": "==",
              "value": true,
              "message": "The door is shut. You would have to open it first."
            }
          ]
        },
        {
          "to": "sorcerer-tower-ante",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 98,
        "y": 9
      }
    },
    {
      "id": "sorcerer-tower-ledge",
      "name": "The Window Ledge",
      "description": "You are perched on a precarious window ledge looking down the black tower into the courtyard below. The safety (?) of the Sorcerer's Room is back west.",
      "lookText": "You are perched on a precarious window ledge looking down the black tower into the courtyard below.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "the",
        "window",
        "ledge"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "sorcerer-tower-sorcerer",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 99,
        "y": 9
      }
    },
    {
      "id": "sorcerer-tower-treasure",
      "name": "Treasure Chamber",
      "description": "A vaulted strongroom of fitted black stone, stacked with locked coffers, silver vessels, and arcane curiosities hoarded by the sorcerer. A heavy iron-studded door leads back north.",
      "lookText": "A vaulted strongroom of fitted black stone, stacked with locked coffers, silver vessels, and arcane curiosities hoarded by the sorcerer.",
      "ambience": "Ozone and old candle-wax linger in the cold black stone.",
      "keywords": [
        "treasure",
        "chamber"
      ],
      "objects": [
        "sorcerer-tower-door-sorcerer-treasure",
        "sorcerer-tower-treasure-coins",
        "sorcerer-tower-treasure-staff",
        "sorcerer-tower-treasure-orb",
        "sorcerer-tower-treasure-potion",
        "sorcerer-tower-treasure-crown"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "sorcerer-tower-sorcerer",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north.",
          "requires": [
            {
              "kind": "objectState",
              "id": "sorcerer-tower-door-sorcerer-treasure.open",
              "op": "==",
              "value": true,
              "message": "The door is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 98,
        "y": 10
      }
    }
  ],
  "objects": [
    {
      "id": "sorcerer-tower-door-black-candle",
      "name": "Shelf",
      "shortName": "shelf",
      "description": "The shelf fills the way from side to side.",
      "keywords": [
        "shelf",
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
      "id": "sorcerer-tower-door-sorcerer-treasure",
      "name": "Door",
      "shortName": "door",
      "description": "The door fills the way from side to side.",
      "keywords": [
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
      "id": "sorcerer-tower-black-book",
      "name": "Book",
      "shortName": "book",
      "description": "The book details the preparation of a potion of magical strength recovery. Ingredients: Bat's Wing Toad's Foot Lizard's Claw Four Pints of Blood Eagle's Egg Stir well and leave to simmer for at least 10 minutes.",
      "keywords": [
        "book"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-book"
    },
    {
      "id": "sorcerer-tower-candle-red-candle",
      "name": "Red Candle",
      "shortName": "red candle",
      "description": "A red candle burns here, emitting a soft flickering flame.",
      "keywords": [
        "red candle",
        "red",
        "candle"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-red-candle"
    },
    {
      "id": "sorcerer-tower-candle-blue-candle",
      "name": "Blue Candle",
      "shortName": "blue candle",
      "description": "A blue candle burns here, emitting a soft flickering flame.",
      "keywords": [
        "blue candle",
        "blue",
        "candle"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-blue-candle"
    },
    {
      "id": "sorcerer-tower-candle-green-candle",
      "name": "Green Candle",
      "shortName": "green candle",
      "description": "A green candle burns here, emitting a soft flickering flame.",
      "keywords": [
        "green candle",
        "green",
        "candle"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-green-candle"
    },
    {
      "id": "sorcerer-tower-scroll-scroll",
      "name": "Scroll",
      "shortName": "scroll",
      "description": "The scroll reads: 'Read the words in the true light and be amazed as you take flight'.",
      "keywords": [
        "scroll"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-scroll"
    },
    {
      "id": "sorcerer-tower-spell-candlestick",
      "name": "Candlestick",
      "shortName": "candlestick",
      "description": "The candlestick is very ornate, with fancy scrollwork and small figurines of dragons and knights locked in mortal combat.",
      "keywords": [
        "candlestick"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-candlestick"
    },
    {
      "id": "sorcerer-tower-magical-wand",
      "name": "Wand",
      "shortName": "wand",
      "description": "It seems to be discharged.",
      "keywords": [
        "wand"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-wand"
    },
    {
      "id": "sorcerer-tower-ante-sceptre",
      "name": "Sceptre",
      "shortName": "sceptre",
      "description": "The sceptre tapers to a narrow end, scarcely two inches in diameter, which seems scratched and worn away. Otherwise, the silver finish is perfect.",
      "keywords": [
        "sceptre"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-sceptre"
    },
    {
      "id": "sorcerer-tower-treasure-coins",
      "name": "Coins",
      "shortName": "coins",
      "description": "The coins are very tarnished, but seem to be silver. They could be valuable.",
      "keywords": [
        "coins"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-coins"
    },
    {
      "id": "sorcerer-tower-treasure-staff",
      "name": "Staff",
      "shortName": "staff",
      "description": "You attempt to decipher the runes. They seem to be some kind of protective spell, maybe against other magical items.",
      "keywords": [
        "staff"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-staff"
    },
    {
      "id": "sorcerer-tower-treasure-orb",
      "name": "Orb",
      "shortName": "orb",
      "description": "The orb is golden, and probably dates from the times of the good king Pippin.",
      "keywords": [
        "orb"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-orb"
    },
    {
      "id": "sorcerer-tower-treasure-potion",
      "name": "Potion",
      "shortName": "potion",
      "description": "The potion has a small label on it that reads: 'Restore Strength'.",
      "keywords": [
        "potion"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-potion"
    },
    {
      "id": "sorcerer-tower-treasure-crown",
      "name": "Crown",
      "shortName": "crown",
      "description": "The crown seems suitable for a king, since it is lavishly decorated with sparkling gems and has a silken lining. Wouldn't you want to be one?",
      "keywords": [
        "crown"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "sorcerer-tower-crown"
    }
  ]
};
