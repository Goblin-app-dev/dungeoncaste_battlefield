import type { Area } from '../../models/types';

/**
 * The inside of the mountain over Blizzard Pass, from the original AberMUD and Dyrt zone: the ruined temple, the
 * crypt, the dungeons, the guardrooms and the halls of fire. The first import brought in only the pass outside.
 * The way in is the cliff window above the pass.
 */
export const blizzardHalls: Area = {
  title: 'Under Blizzard Pass',
  terrain: 'dungeon',
  levels: [12, 16],
  way: 'up the cliff from Blizzard Pass, and in at the window',
  level: 14,
  rooms: [
    {
      "id": "blizzard-halls-window",
      "name": "The Cliff Window",
      "level": 12,
      "terrain": "snow",
      "description": "You cling to a cliff beside a window cut in the living rock. Far below, the pass sways back and forth, or else you do. The window opens west into the mountain, and a crack above you might be climbed.",
      "lookText": "You cling to a cliff beside a window cut in the living rock. Far below, the pass sways back and forth, or else you do.",
      "ambience": "Wind moans across the window like breath over a bottle.",
      "keywords": [
        "cliff",
        "window"
      ],
      "objects": [
        "blizzard-halls-garlic"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-pass",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to Blizzard Pass.",
          "difficulty": "simple"
        },
        {
          "to": "blizzard-halls-chamber",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Stonewalled Chamber."
        },
        {
          "to": "blizzard-halls-treravine",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Treacherous Ravine.",
          "difficulty": "simple"
        }
      ],
      "map": {
        "x": 71,
        "y": -2
      }
    },
    {
      "id": "blizzard-halls-treravine",
      "name": "The Treacherous Ravine",
      "level": 12,
      "terrain": "snow",
      "description": "You crawl along a ravine barely wider than your shoulders, with ice on both sides of it. It runs east toward level ground and daylight. Behind you it simply ends, and the cliff window is straight down.",
      "lookText": "You crawl along a ravine barely wider than your shoulders, with ice on both sides of it. It runs east toward level ground and daylight.",
      "ambience": "Pebbles rattle away under you and take a long time to land.",
      "keywords": [
        "treacherous",
        "ravine"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-window",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the Cliff Window.",
          "difficulty": "simple"
        },
        {
          "to": "blizzard-halls-pasture",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Hidden Pasture."
        }
      ],
      "map": {
        "x": 71,
        "y": -3
      }
    },
    {
      "id": "blizzard-halls-pasture",
      "name": "The Hidden Pasture",
      "level": 12,
      "terrain": "snow",
      "description": "A small field lies shut in by cliffs, its thick grass dusted with snow. Nothing has grazed here for years, and yet the grass is short. An old hut leans against the rock to the north.",
      "lookText": "A small field lies shut in by cliffs, its thick grass dusted with snow. Nothing has grazed here for years, and yet the grass is short.",
      "ambience": "It is quite still here, and the snow falls straight down.",
      "keywords": [
        "hidden",
        "pasture"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-treravine",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Treacherous Ravine."
        },
        {
          "to": "blizzard-halls-hut",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Hermit's Hut."
        }
      ],
      "map": {
        "x": 72,
        "y": -3
      }
    },
    {
      "id": "blizzard-halls-hut",
      "name": "The Hermit's Hut",
      "level": 12,
      "terrain": "hall",
      "description": "The hut is one damp room, and most of it is rubbish. Some of the rubbish was once part of something living, and some of it you cannot name. A narrow door leads south into better air.",
      "lookText": "The hut is one damp room, and most of it is rubbish. Some of the rubbish was once part of something living, and some of it you cannot name.",
      "ambience": "Something in the heap shifts and settles.",
      "keywords": [
        "hermits",
        "hut"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-hermit"
      ],
      "exits": [
        {
          "to": "blizzard-halls-pasture",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Hidden Pasture."
        }
      ],
      "map": {
        "x": 72,
        "y": -4
      }
    },
    {
      "id": "blizzard-halls-chamber",
      "name": "The Stonewalled Chamber",
      "level": 12,
      "terrain": "hall",
      "description": "Grey light falls through a broken window into a small stone room. Snow has blown in and lies in a neat line along the floor. A darker room opens north, and a doorway south leads into deep shadow.",
      "lookText": "Grey light falls through a broken window into a small stone room. Snow has blown in and lies in a neat line along the floor.",
      "ambience": "Wind moans across the window like breath over a bottle.",
      "keywords": [
        "stonewalled",
        "chamber"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-window",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Cliff Window."
        },
        {
          "to": "blizzard-halls-gloomy",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Gloomy Room."
        },
        {
          "to": "blizzard-halls-passage",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Dark Passage."
        }
      ],
      "map": {
        "x": 70,
        "y": -2
      }
    },
    {
      "id": "blizzard-halls-gloomy",
      "name": "The Gloomy Room",
      "level": 12,
      "terrain": "hall",
      "description": "The window next door lights one wall of this room and leaves you to guess at the rest. Somebody camped here, packed in a hurry and did not pack everything. The only way out is south.",
      "lookText": "The window next door lights one wall of this room and leaves you to guess at the rest. Somebody camped here, packed in a hurry and did not pack everything.",
      "ambience": "Wind moans across the window like breath over a bottle.",
      "keywords": [
        "gloomy",
        "room"
      ],
      "objects": [
        "blizzard-halls-rations"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-chamber",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Stonewalled Chamber."
        }
      ],
      "map": {
        "x": 70,
        "y": -3
      }
    },
    {
      "id": "blizzard-halls-passage",
      "name": "The Dark Passage",
      "level": 12,
      "terrain": "dungeon",
      "description": "A dark passage meets another here in the shape of a T. The dust on the floor is thick and smooth, and the only footprints in it are yours. The ways lead north toward light, and east and west into the dark.",
      "lookText": "A dark passage meets another here in the shape of a T. The dust on the floor is thick and smooth, and the only footprints in it are yours.",
      "ambience": "Somewhere far off, stone settles on stone.",
      "keywords": [
        "dark",
        "passage"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-gargoyle"
      ],
      "exits": [
        {
          "to": "blizzard-halls-chamber",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Stonewalled Chamber."
        },
        {
          "to": "blizzard-halls-stonewalled",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Stonewalled Passage."
        },
        {
          "to": "blizzard-halls-crypt",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Crypt."
        }
      ],
      "map": {
        "x": 70,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-stonewalled",
      "name": "The Stonewalled Passage",
      "level": 12,
      "terrain": "dungeon",
      "description": "The passage runs wide and straight through the mountain, wall after wall of fitted stone. A marble sorcerer stands against the south side with his face knocked off. A doorway opens north into a smaller room.",
      "lookText": "The passage runs wide and straight through the mountain, wall after wall of fitted stone. A marble sorcerer stands against the south side with his face knocked off.",
      "ambience": "Somewhere far off, stone settles on stone.",
      "keywords": [
        "stonewalled",
        "passage"
      ],
      "objects": [
        "blizzard-halls-statue",
        "blizzard-halls-statue-hole"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-passage",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Dark Passage."
        },
        {
          "to": "blizzard-halls-robing",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Robing Room."
        },
        {
          "to": "blizzard-halls-dark",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Dark Room."
        },
        {
          "to": "blizzard-halls-secret",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the Low Secret Passage.",
          "easy": true,
          "hidden": true,
          "revealedBy": "blizzard-halls-statue-hole"
        }
      ],
      "map": {
        "x": 69,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-robing",
      "name": "The Robing Room",
      "level": 12,
      "terrain": "hall",
      "description": "Rows of pegs line the walls of this narrow room, and nearly all of them are empty. The benches are dusty, but the floor in front of them is worn to a shine. A corridor passes the door to the south.",
      "lookText": "Rows of pegs line the walls of this narrow room, and nearly all of them are empty. The benches are dusty, but the floor in front of them is worn to a shine.",
      "ambience": "A peg creaks, as if something had just been taken off it.",
      "keywords": [
        "robing",
        "room"
      ],
      "objects": [
        "blizzard-halls-scarlet-robe",
        "blizzard-halls-black-robe",
        "blizzard-halls-silver-key"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-stonewalled",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Stonewalled Passage."
        }
      ],
      "map": {
        "x": 69,
        "y": -2
      }
    },
    {
      "id": "blizzard-halls-dark",
      "name": "The Dark Room",
      "level": 12,
      "terrain": "dungeon",
      "description": "This is a large, dark, empty room, and it makes your footsteps sound like somebody else's. Passages lead east and west. Broken steps plunge down into the shadows.",
      "lookText": "This is a large, dark, empty room, and it makes your footsteps sound like somebody else's. Passages lead east and west.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "dark",
        "room"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-zombie-guard"
      ],
      "exits": [
        {
          "to": "blizzard-halls-stonewalled",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Stonewalled Passage."
        },
        {
          "to": "blizzard-halls-corridor",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Short Corridor."
        },
        {
          "to": "blizzard-halls-landing",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the Landing.",
          "easy": true
        }
      ],
      "map": {
        "x": 68,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-corridor",
      "name": "The Short Corridor",
      "level": 12,
      "terrain": "dungeon",
      "description": "A few paces of corridor join a dark room in the east to a great hall in the west. A dim little room opens to the north. Somebody has swept in here, and recently.",
      "lookText": "A few paces of corridor join a dark room in the east to a great hall in the west. A dim little room opens to the north.",
      "ambience": "The scrape of a broom stops as you listen for it.",
      "keywords": [
        "short",
        "corridor"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-dark",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Dark Room."
        },
        {
          "to": "blizzard-halls-storage",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Store Room."
        },
        {
          "to": "blizzard-halls-pentacle",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Pentacle Hall."
        }
      ],
      "map": {
        "x": 67,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-storage",
      "name": "The Store Room",
      "level": 12,
      "terrain": "hall",
      "description": "This was a store room once, and it is a dirty one now. The shelves hold nothing but rings where the jars stood. A cake of soap sits on the sill, unused, which explains a good deal.",
      "lookText": "This was a store room once, and it is a dirty one now. The shelves hold nothing but rings where the jars stood.",
      "ambience": "Somewhere far off, stone settles on stone.",
      "keywords": [
        "store",
        "room"
      ],
      "objects": [
        "blizzard-halls-broom"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-corridor",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Short Corridor."
        }
      ],
      "map": {
        "x": 67,
        "y": -2
      }
    },
    {
      "id": "blizzard-halls-pentacle",
      "name": "The Pentacle Hall",
      "level": 13,
      "terrain": "hall",
      "description": "Pillars as thick as oaks hold a mountain off your head. Stone gargoyles lean out from every one of them, and every one of them is looking at the middle of the floor. A great pattern is cut there, and it is the only thing in the hall without dust on it.",
      "lookText": "Pillars as thick as oaks hold a mountain off your head. Stone gargoyles lean out from every one of them, and every one of them is looking at the middle of the floor.",
      "ambience": "One of the gargoyles may have moved. It is hard to be sure which.",
      "keywords": [
        "pentacle",
        "hall"
      ],
      "objects": [
        "blizzard-halls-symbols"
      ],
      "mobs": [
        "blizzard-halls-gargoyle~2"
      ],
      "exits": [
        {
          "to": "blizzard-halls-corridor",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Short Corridor."
        }
      ],
      "map": {
        "x": 66,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-crypt",
      "name": "The Crypt",
      "level": 13,
      "terrain": "dungeon",
      "description": "Dark drapes hang between the pillars of a crypt that smells of old meat. The air is cold and does not move. An ornate coffin stands in the middle of the floor, and ways lead west, east and south.",
      "lookText": "Dark drapes hang between the pillars of a crypt that smells of old meat. The air is cold and does not move.",
      "ambience": "The drapes stir, and there is no draught.",
      "keywords": [
        "crypt"
      ],
      "objects": [
        "blizzard-halls-coffin"
      ],
      "mobs": [
        "blizzard-halls-ghoul"
      ],
      "exits": [
        {
          "to": "blizzard-halls-passage",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Dark Passage."
        },
        {
          "to": "blizzard-halls-entrance",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Library Entrance."
        },
        {
          "to": "blizzard-halls-large-cavern",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Large Cavern."
        }
      ],
      "map": {
        "x": 71,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-entrance",
      "name": "The Library Entrance",
      "level": 14,
      "terrain": "hall",
      "description": "Two high arches face each other across this small chamber, north and south. The floor between them is worn, except for two patches the size and shape of very large feet. The library is to the south.",
      "lookText": "Two high arches face each other across this small chamber, north and south. The floor between them is worn, except for two patches the size and shape of very large feet.",
      "ambience": "Somewhere far off, stone settles on stone.",
      "keywords": [
        "library",
        "entrance"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-figure"
      ],
      "exits": [
        {
          "to": "blizzard-halls-crypt",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Crypt."
        },
        {
          "to": "blizzard-halls-library",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Library."
        }
      ],
      "map": {
        "x": 71,
        "y": 0
      }
    },
    {
      "id": "blizzard-halls-library",
      "name": "The Library",
      "level": 13,
      "terrain": "hall",
      "description": "Hundreds of bookcases stand here in rows, and not one of them holds a book. They are eaten through like old cheese. Dust lies on the shelves in the shape of everything that was there.",
      "lookText": "Hundreds of bookcases stand here in rows, and not one of them holds a book. They are eaten through like old cheese.",
      "ambience": "From somewhere between the shelves comes a small, steady chewing.",
      "keywords": [
        "library"
      ],
      "objects": [
        "blizzard-halls-bookcases"
      ],
      "mobs": [
        "blizzard-halls-bookworm"
      ],
      "exits": [
        {
          "to": "blizzard-halls-entrance",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Library Entrance."
        }
      ],
      "map": {
        "x": 71,
        "y": 1
      }
    },
    {
      "id": "blizzard-halls-large-cavern",
      "name": "The Large Cavern",
      "level": 13,
      "terrain": "cave",
      "description": "Stalagmites have grown up almost to the roof of this cavern, and some have met what was growing down. A low stone wall rings a well in the middle of the floor. A hall opens south, and a bad smell comes from the west.",
      "lookText": "Stalagmites have grown up almost to the roof of this cavern, and some have met what was growing down. A low stone wall rings a well in the middle of the floor.",
      "ambience": "Water drips, and the drip is answered from further in.",
      "keywords": [
        "large",
        "cavern"
      ],
      "objects": [
        "blizzard-halls-well"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-crypt",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Crypt."
        },
        {
          "to": "blizzard-halls-well",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the Dried-Up Well.",
          "easy": true
        },
        {
          "to": "blizzard-halls-pillared",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Pillared Hall."
        }
      ],
      "map": {
        "x": 72,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-well",
      "name": "The Dried-Up Well",
      "level": 13,
      "terrain": "cave",
      "description": "You stand at the bottom of a narrow well with dry stones under your feet. The walls are rough enough to climb, so getting out should be only a little harder than falling in. One stretch of the east wall is set with smaller stones than the rest.",
      "lookText": "You stand at the bottom of a narrow well with dry stones under your feet. The walls are rough enough to climb, so getting out should be only a little harder than falling in.",
      "ambience": "A circle of dim light hangs above you, about the size of a coin.",
      "keywords": [
        "dried",
        "up",
        "well"
      ],
      "objects": [
        "blizzard-halls-well-wall",
        "blizzard-halls-well-gap"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-large-cavern",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Large Cavern.",
          "easy": true
        },
        {
          "to": "blizzard-halls-secret-chamber",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Secret Chamber.",
          "hidden": true,
          "revealedBy": "blizzard-halls-well-gap"
        }
      ],
      "map": {
        "x": 73,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-secret-chamber",
      "name": "The Secret Chamber",
      "level": 13,
      "terrain": "cave",
      "description": "A low, musty room is hidden down here behind the wall of the well. Somebody went to great trouble to have a place to put things. They do not seem to have come back for them.",
      "lookText": "A low, musty room is hidden down here behind the wall of the well. Somebody went to great trouble to have a place to put things.",
      "ambience": "Water drips, and the drip is answered from further in.",
      "keywords": [
        "secret",
        "chamber"
      ],
      "objects": [
        "blizzard-halls-platinum"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-well",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Dried-Up Well."
        }
      ],
      "map": {
        "x": 74,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-pillared",
      "name": "The Pillared Hall",
      "level": 13,
      "terrain": "hall",
      "description": "The shields of forgotten heroes hang on every pillar of this enormous hall. Some have crests, some have names, and most have holes. Ways lead between the pillars to the north, east and south.",
      "lookText": "The shields of forgotten heroes hang on every pillar of this enormous hall. Some have crests, some have names, and most have holes.",
      "ambience": "A shield swings on its nail and taps the stone, twice.",
      "keywords": [
        "pillared",
        "hall"
      ],
      "objects": [
        "blizzard-halls-shield"
      ],
      "mobs": [
        "blizzard-halls-zombie-guard~2"
      ],
      "exits": [
        {
          "to": "blizzard-halls-large-cavern",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Large Cavern."
        },
        {
          "to": "blizzard-halls-rune-cave",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Cave of Runes."
        },
        {
          "to": "blizzard-halls-lava-cavern",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Lava Cavern."
        }
      ],
      "map": {
        "x": 72,
        "y": 0
      }
    },
    {
      "id": "blizzard-halls-rune-cave",
      "name": "The Cave of Runes",
      "level": 13,
      "terrain": "cave",
      "description": "Deep, angular runes are cut into every wall of this rough cave, from the floor to higher than you can reach. They are nothing you can read. Whoever cut them pressed harder toward the end.",
      "lookText": "Deep, angular runes are cut into every wall of this rough cave, from the floor to higher than you can reach. They are nothing you can read.",
      "ambience": "The runes seem to be in a different order when you look back.",
      "keywords": [
        "cave",
        "runes"
      ],
      "objects": [
        "blizzard-halls-runes"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-pillared",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Pillared Hall."
        }
      ],
      "map": {
        "x": 73,
        "y": 0
      }
    },
    {
      "id": "blizzard-halls-lava-cavern",
      "name": "The Lava Cavern",
      "level": 14,
      "terrain": "cave",
      "description": "The walls of this huge cavern pulse red with light from below. A slow river of lava slides west along the southern side, and now and then it bursts with a noise like a door being kicked in. A path goes down beside it.",
      "lookText": "The walls of this huge cavern pulse red with light from below. A slow river of lava slides west along the southern side, and now and then it bursts with a noise like a door being kicked in.",
      "ambience": "The rock ticks as it heats, and the air tastes of metal.",
      "keywords": [
        "lava",
        "cavern"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-salamander"
      ],
      "exits": [
        {
          "to": "blizzard-halls-pillared",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Pillared Hall."
        },
        {
          "to": "blizzard-halls-lava-path",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the Lava Path.",
          "easy": true
        }
      ],
      "map": {
        "x": 72,
        "y": 1
      }
    },
    {
      "id": "blizzard-halls-lava-path",
      "name": "The Lava Path",
      "level": 14,
      "terrain": "cave",
      "description": "The path runs much too close to the lava for comfort. The heat comes at you in blows, and the haze hides where the path goes next. It leads east along the bank, and a steep climb goes back up.",
      "lookText": "The path runs much too close to the lava for comfort. The heat comes at you in blows, and the haze hides where the path goes next.",
      "ambience": "The rock ticks as it heats, and the air tastes of metal.",
      "keywords": [
        "lava",
        "path"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-lava-cavern",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Lava Cavern.",
          "easy": true
        },
        {
          "to": "blizzard-halls-lava-bank",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the End of the Lava Path."
        }
      ],
      "map": {
        "x": 72,
        "y": 2
      }
    },
    {
      "id": "blizzard-halls-lava-bank",
      "name": "The End of the Lava Path",
      "level": 14,
      "terrain": "cave",
      "description": "The path ends here at a wall of cooled black rock. The lava is further off, but the red glow still reaches you, and so does the heat. Pieces of rock glass lie about, each with a small red light in it.",
      "lookText": "The path ends here at a wall of cooled black rock. The lava is further off, but the red glow still reaches you, and so does the heat.",
      "ambience": "The rock ticks as it heats, and the air tastes of metal.",
      "keywords": [
        "lava",
        "path"
      ],
      "objects": [
        "blizzard-halls-obsidian"
      ],
      "mobs": [
        "blizzard-halls-salamander~2"
      ],
      "exits": [
        {
          "to": "blizzard-halls-lava-path",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Lava Path."
        }
      ],
      "map": {
        "x": 73,
        "y": 2
      }
    },
    {
      "id": "blizzard-halls-secret",
      "name": "The Low Secret Passage",
      "level": 13,
      "terrain": "dungeon",
      "description": "You have to stoop in this low passage, and it smells of candles. Niches cut in the north wall make a ladder up to a hole in the roof. To the south it opens into a dark, pillared room.",
      "lookText": "You have to stoop in this low passage, and it smells of candles. Niches cut in the north wall make a ladder up to a hole in the roof.",
      "ambience": "Your own breathing comes back to you from both ends.",
      "keywords": [
        "low",
        "secret",
        "passage"
      ],
      "objects": [
        "blizzard-halls-statuette"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-stonewalled",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Stonewalled Passage.",
          "easy": true
        },
        {
          "to": "blizzard-halls-ruined",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Ruined Temple Hall."
        }
      ],
      "map": {
        "x": 63,
        "y": -1
      }
    },
    {
      "id": "blizzard-halls-ruined",
      "name": "The Ruined Temple Hall",
      "level": 13,
      "terrain": "ruins",
      "description": "Enormous pillars hold up the roof of a dark temple, and their shadows do not quite keep still. The altar in the middle has been broken across, with great care, by somebody who knew where to hit it. It sits on a flat platform, a little crooked.",
      "lookText": "Enormous pillars hold up the roof of a dark temple, and their shadows do not quite keep still. The altar in the middle has been broken across, with great care, by somebody who knew where to hit it.",
      "ambience": "Shadows slide round the pillars, always one pillar ahead of you.",
      "keywords": [
        "ruined",
        "temple",
        "hall"
      ],
      "objects": [
        "blizzard-halls-altar",
        "blizzard-halls-platform"
      ],
      "mobs": [
        "blizzard-halls-bone-priest"
      ],
      "exits": [
        {
          "to": "blizzard-halls-secret",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Low Secret Passage."
        },
        {
          "to": "blizzard-halls-under-ruined",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to Under the Ruined Temple.",
          "easy": true,
          "hidden": true,
          "revealedBy": "blizzard-halls-platform"
        }
      ],
      "map": {
        "x": 63,
        "y": 0
      }
    },
    {
      "id": "blizzard-halls-under-ruined",
      "name": "Under the Ruined Temple",
      "level": 13,
      "terrain": "dungeon",
      "description": "The air under the temple has not been breathed for several centuries, and you can tell. Steps lead back up to the platform. More steps go down to the south, into narrower and older passages.",
      "lookText": "The air under the temple has not been breathed for several centuries, and you can tell. Steps lead back up to the platform.",
      "ambience": "Somewhere far off, stone settles on stone.",
      "keywords": [
        "ruined",
        "temple"
      ],
      "objects": [
        "blizzard-halls-tablet"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-ruined",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Ruined Temple Hall.",
          "easy": true
        },
        {
          "to": "blizzard-halls-catacomb-south",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the South Catacombs.",
          "easy": true
        }
      ],
      "map": {
        "x": 64,
        "y": 0
      }
    },
    {
      "id": "blizzard-halls-catacomb-south",
      "name": "The South Catacombs",
      "level": 13,
      "terrain": "dungeon",
      "description": "Shelves of bones line the walls, packed as tightly as firewood. Dark openings lead off in every direction, and all but two of them end in more bones. The ways that go anywhere lead north and west.",
      "lookText": "Shelves of bones line the walls, packed as tightly as firewood. Dark openings lead off in every direction, and all but two of them end in more bones.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "south",
        "catacombs"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-bone-digger"
      ],
      "exits": [
        {
          "to": "blizzard-halls-under-ruined",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to Under the Ruined Temple.",
          "easy": true
        },
        {
          "to": "blizzard-halls-catacomb-cross",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Catacombs."
        }
      ],
      "map": {
        "x": 64,
        "y": 1
      }
    },
    {
      "id": "blizzard-halls-catacomb-cross",
      "name": "The Catacombs",
      "level": 13,
      "terrain": "dungeon",
      "description": "Passages cross here between walls made wholly of skulls. Every one of them faces the crossing, so that you feel you have interrupted a meeting. Ways lead east, west and south.",
      "lookText": "Passages cross here between walls made wholly of skulls. Every one of them faces the crossing, so that you feel you have interrupted a meeting.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "catacombs"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-bone-digger~2"
      ],
      "exits": [
        {
          "to": "blizzard-halls-catacomb-south",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the South Catacombs."
        },
        {
          "to": "blizzard-halls-catacomb-end",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to a Dead End in the Catacombs."
        },
        {
          "to": "blizzard-halls-priests",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Priests' Room."
        }
      ],
      "map": {
        "x": 63,
        "y": 1
      }
    },
    {
      "id": "blizzard-halls-catacomb-end",
      "name": "A Dead End in the Catacombs",
      "level": 13,
      "terrain": "dungeon",
      "description": "The catacombs stop here at an empty shelf. It is swept clean, and it is about your length. The only passage leads east.",
      "lookText": "The catacombs stop here at an empty shelf. It is swept clean, and it is about your length.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "dead",
        "catacombs"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-catacomb-cross",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Catacombs."
        }
      ],
      "map": {
        "x": 62,
        "y": 1
      }
    },
    {
      "id": "blizzard-halls-priests",
      "name": "The Priests' Room",
      "level": 14,
      "terrain": "dungeon",
      "description": "The walls of this deep room are carved with creatures, and none of them was ever finished. You find you are grateful for that. A carved doorway leads north.",
      "lookText": "The walls of this deep room are carved with creatures, and none of them was ever finished. You find you are grateful for that.",
      "ambience": "The unfinished faces are worse at the edge of your eye.",
      "keywords": [
        "priests",
        "room"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-bone-priest~2"
      ],
      "exits": [
        {
          "to": "blizzard-halls-catacomb-cross",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Catacombs."
        }
      ],
      "map": {
        "x": 63,
        "y": 2
      }
    },
    {
      "id": "blizzard-halls-landing",
      "name": "The Landing",
      "level": 13,
      "terrain": "dungeon",
      "description": "Steep stairs lead up and down from a narrow landing. In the faint light below you can just make out several men standing in rows, quite still. A doorway opens to the east.",
      "lookText": "Steep stairs lead up and down from a narrow landing. In the faint light below you can just make out several men standing in rows, quite still.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "landing"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-dark",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Dark Room.",
          "easy": true
        },
        {
          "to": "blizzard-halls-shattered",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Shattered Hall."
        },
        {
          "to": "blizzard-halls-guard-west",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the West Guard Room.",
          "easy": true
        }
      ],
      "map": {
        "x": 60,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-shattered",
      "name": "The Shattered Hall",
      "level": 13,
      "terrain": "ruins",
      "description": "A great deal of magic was used in this hall, and all of it at once. The walls are burned in rings, and pieces as big as carts have been blown out of them. A crack too wide to jump has split the floor, and the way east lies on the far side.",
      "lookText": "A great deal of magic was used in this hall, and all of it at once. The walls are burned in rings, and pieces as big as carts have been blown out of them.",
      "ambience": "Grit trickles down into the crack and is not heard again.",
      "keywords": [
        "shattered",
        "hall"
      ],
      "objects": [
        "blizzard-halls-pillar",
        "blizzard-halls-pillar-bridge"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-landing",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Landing."
        },
        {
          "to": "blizzard-halls-narrow",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Narrow Corridor.",
          "hidden": true,
          "revealedBy": "blizzard-halls-pillar-bridge"
        }
      ],
      "map": {
        "x": 61,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-narrow",
      "name": "The Narrow Corridor",
      "level": 13,
      "terrain": "dungeon",
      "description": "The corridor is so low that its roof is worn smooth by other people's hats. A small chamber lies to the south, and the passage widens to the east. West, a fallen pillar crosses a great crack in the floor.",
      "lookText": "The corridor is so low that its roof is worn smooth by other people's hats. A small chamber lies to the south, and the passage widens to the east.",
      "ambience": "Somewhere far off, stone settles on stone.",
      "keywords": [
        "narrow",
        "corridor"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-shattered",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Shattered Hall."
        },
        {
          "to": "blizzard-halls-rest-chamber",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Rest Chamber."
        },
        {
          "to": "blizzard-halls-dark-cave",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Dark Cave."
        }
      ],
      "map": {
        "x": 62,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-rest-chamber",
      "name": "The Rest Chamber",
      "level": 13,
      "terrain": "dungeon",
      "description": "Stone couches stand round the walls of what must have been a quiet place to sit. There is a great deal of dried blood on the floor, and the marks of sorcery over the top of it. A narrow corridor leads north.",
      "lookText": "Stone couches stand round the walls of what must have been a quiet place to sit. There is a great deal of dried blood on the floor, and the marks of sorcery over the top of it.",
      "ambience": "A couch creaks, as if somebody had got up from it.",
      "keywords": [
        "rest",
        "chamber"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-prisoner"
      ],
      "exits": [
        {
          "to": "blizzard-halls-narrow",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Narrow Corridor."
        }
      ],
      "map": {
        "x": 62,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-dark-cave",
      "name": "The Dark Cave",
      "level": 13,
      "terrain": "cave",
      "description": "Earth walls close in under a low roof, with roots hanging out of it like wet hair. The earth gives way to worked stone to the east and west. There are claw marks in the soft part, and they are old.",
      "lookText": "Earth walls close in under a low roof, with roots hanging out of it like wet hair. The earth gives way to worked stone to the east and west.",
      "ambience": "Water drips, and the drip is answered from further in.",
      "keywords": [
        "dark",
        "cave"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-narrow",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Narrow Corridor."
        },
        {
          "to": "blizzard-halls-shadowy",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Shadowy Corridor."
        }
      ],
      "map": {
        "x": 63,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-shadowy",
      "name": "The Shadowy Corridor",
      "level": 13,
      "terrain": "dungeon",
      "description": "A corridor joins two caves here, running east and west. An iron-bound door stands in the south wall, scorched on this side. The scorch is in the shape of a person with one hand up.",
      "lookText": "A corridor joins two caves here, running east and west. An iron-bound door stands in the south wall, scorched on this side.",
      "ambience": "Water drips, and the drip is answered from further in.",
      "keywords": [
        "shadowy",
        "corridor"
      ],
      "objects": [
        "blizzard-halls-lab-door"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-dark-cave",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Dark Cave."
        },
        {
          "to": "blizzard-halls-laboratory",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Old Laboratory.",
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-lab-door.open",
              "op": "==",
              "value": true,
              "message": "The iron-bound door is locked. A small silver key would fit it."
            }
          ]
        },
        {
          "to": "blizzard-halls-limestone",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Limestone Grotto."
        }
      ],
      "map": {
        "x": 64,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-laboratory",
      "name": "The Old Laboratory",
      "level": 14,
      "terrain": "dungeon",
      "description": "Long benches stand bare in what was a sorcerer's workroom. Everything that mattered has been carried away, leaving clean shapes in the dust. One long red wand still lies in its own shape, as if nobody liked to touch it.",
      "lookText": "Long benches stand bare in what was a sorcerer's workroom. Everything that mattered has been carried away, leaving clean shapes in the dust.",
      "ambience": "A glass ring hums on the bench when you walk past it.",
      "keywords": [
        "old",
        "laboratory"
      ],
      "objects": [
        "blizzard-halls-red-wand",
        "blizzard-halls-lab-door"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-shadowy",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Shadowy Corridor.",
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-lab-door.open",
              "op": "==",
              "value": true,
              "message": "The iron-bound door is locked. A small silver key would fit it."
            }
          ]
        }
      ],
      "map": {
        "x": 64,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-limestone",
      "name": "The Limestone Grotto",
      "level": 13,
      "terrain": "cave",
      "description": "This cave is the most beautiful thing in the mountain. Stone hangs from the roof in curtains of rose, green and gold, and the floor answers it point for point. A worked corridor leads west, and a mouldy passage winds south.",
      "lookText": "This cave is the most beautiful thing in the mountain. Stone hangs from the roof in curtains of rose, green and gold, and the floor answers it point for point.",
      "ambience": "Water drips, and the drip is answered from further in.",
      "keywords": [
        "limestone",
        "grotto"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-slime"
      ],
      "exits": [
        {
          "to": "blizzard-halls-shadowy",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Shadowy Corridor."
        },
        {
          "to": "blizzard-halls-moldy",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Mouldy Passage."
        }
      ],
      "map": {
        "x": 65,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-moldy",
      "name": "The Mouldy Passage",
      "level": 13,
      "terrain": "dungeon",
      "description": "Mould covers the walls and the floor of this low passage, and it is soft, and it is warm. Walking here takes care. A fine cave lies north, and the mould thickens to the south.",
      "lookText": "Mould covers the walls and the floor of this low passage, and it is soft, and it is warm. Walking here takes care.",
      "ambience": "The mould gives a little sigh wherever you lift your foot.",
      "keywords": [
        "mouldy",
        "passage"
      ],
      "objects": [
        "blizzard-halls-tripwire"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-limestone",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Limestone Grotto."
        },
        {
          "to": "blizzard-halls-dungeon",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Dungeon Corridor."
        }
      ],
      "map": {
        "x": 65,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-dungeon",
      "name": "The Dungeon Corridor",
      "level": 14,
      "terrain": "dungeon",
      "description": "A low arched corridor runs through the dungeons, dank and thick with old misery. Open rooms lie south and west, and neither looks any kinder. A heavy door stands in the east wall.",
      "lookText": "A low arched corridor runs through the dungeons, dank and thick with old misery. Open rooms lie south and west, and neither looks any kinder.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "dungeon",
        "corridor"
      ],
      "objects": [
        "blizzard-halls-cell-door"
      ],
      "mobs": [
        "blizzard-halls-zombie-guard~3"
      ],
      "exits": [
        {
          "to": "blizzard-halls-moldy",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Mouldy Passage."
        },
        {
          "to": "blizzard-halls-dark-chamber",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Dark Chamber."
        },
        {
          "to": "blizzard-halls-messy",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Messy Chamber."
        },
        {
          "to": "blizzard-halls-stone-cell",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Stone Cell.",
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-cell-door.open",
              "op": "==",
              "value": true,
              "message": "The cell door is locked. A small silver key would fit it."
            }
          ]
        }
      ],
      "map": {
        "x": 65,
        "y": 5
      }
    },
    {
      "id": "blizzard-halls-dark-chamber",
      "name": "The Dark Chamber",
      "level": 14,
      "terrain": "dungeon",
      "description": "This room smells of old blood. Pale squares on the floor show where the equipment was bolted down, and the drain in the middle shows why. The only doorway leads east.",
      "lookText": "This room smells of old blood. Pale squares on the floor show where the equipment was bolted down, and the drain in the middle shows why.",
      "ambience": "The drain makes a small sound, like a swallow.",
      "keywords": [
        "dark",
        "chamber"
      ],
      "objects": [
        "blizzard-halls-knife"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-dungeon",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Dungeon Corridor."
        }
      ],
      "map": {
        "x": 64,
        "y": 5
      }
    },
    {
      "id": "blizzard-halls-messy",
      "name": "The Messy Chamber",
      "level": 14,
      "terrain": "dungeon",
      "description": "Several wooden gallows stand across the damp ceiling, all of one careful make. The floor below them was never cleaned. A low arch leads north, and you may want to use it.",
      "lookText": "Several wooden gallows stand across the damp ceiling, all of one careful make. The floor below them was never cleaned.",
      "ambience": "A rope creaks as it turns.",
      "keywords": [
        "messy",
        "chamber"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-prisoner~2"
      ],
      "exits": [
        {
          "to": "blizzard-halls-dungeon",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Dungeon Corridor."
        }
      ],
      "map": {
        "x": 65,
        "y": 6
      }
    },
    {
      "id": "blizzard-halls-stone-cell",
      "name": "The Stone Cell",
      "level": 14,
      "terrain": "dungeon",
      "description": "The cell is cold, bare and four paces long. Scratches cover the walls in rows of five, and the rows go on for a very long time. The door is to the west, and a slab in the east wall stands open on darkness.",
      "lookText": "The cell is cold, bare and four paces long. Scratches cover the walls in rows of five, and the rows go on for a very long time.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "stone",
        "cell"
      ],
      "objects": [
        "blizzard-halls-scratches",
        "blizzard-halls-cell-door"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-dungeon",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Dungeon Corridor.",
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-cell-door.open",
              "op": "==",
              "value": true,
              "message": "The cell door is locked. A small silver key would fit it."
            }
          ]
        },
        {
          "to": "blizzard-halls-fissure",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Fissure."
        }
      ],
      "map": {
        "x": 66,
        "y": 5
      }
    },
    {
      "id": "blizzard-halls-fissure",
      "name": "The Fissure",
      "level": 14,
      "terrain": "cave",
      "description": "You stand on a ledge in a crack in the world, so wide that the far wall is lost in the dark. The bottom is a horrible way down, but it can just about be climbed. A hidden passage leads west, and a thinner ledge creeps off to the south.",
      "lookText": "You stand on a ledge in a crack in the world, so wide that the far wall is lost in the dark. The bottom is a horrible way down, but it can just about be climbed.",
      "ambience": "Cold air pours up out of the dark, steadily, like breath.",
      "keywords": [
        "fissure"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-stone-cell",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Stone Cell."
        },
        {
          "to": "blizzard-halls-fissure-bottom",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the Bottom of the Fissure.",
          "difficulty": "simple"
        },
        {
          "to": "blizzard-halls-narrow-ledge",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Narrow Ledge."
        }
      ],
      "map": {
        "x": 67,
        "y": 5
      }
    },
    {
      "id": "blizzard-halls-narrow-ledge",
      "name": "The Narrow Ledge",
      "level": 14,
      "terrain": "cave",
      "description": "The ledge is as wide as your foot, and it is the only thing here that is not a drop. Another traveller came this way, and their pack is still hooked on a spur of rock. The only way back is north.",
      "lookText": "The ledge is as wide as your foot, and it is the only thing here that is not a drop. Another traveller came this way, and their pack is still hooked on a spur of rock.",
      "ambience": "A pebble leaves the ledge, and you hear nothing after it.",
      "keywords": [
        "narrow",
        "ledge"
      ],
      "objects": [
        "blizzard-halls-ledge-pack"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-fissure",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Fissure."
        }
      ],
      "map": {
        "x": 67,
        "y": 6
      }
    },
    {
      "id": "blizzard-halls-fissure-bottom",
      "name": "The Bottom of the Fissure",
      "level": 14,
      "terrain": "cave",
      "description": "The walls of the fissure rise on both sides of you and seem to lean together at the top. A ribbon of grey light lies along the floor. The crack goes on to the south, beyond what you can see.",
      "lookText": "The walls of the fissure rise on both sides of you and seem to lean together at the top. A ribbon of grey light lies along the floor.",
      "ambience": "Water drips, and the drip is answered from further in.",
      "keywords": [
        "bottom",
        "fissure"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-slime~2"
      ],
      "exits": [
        {
          "to": "blizzard-halls-fissure",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Fissure.",
          "difficulty": "simple"
        },
        {
          "to": "blizzard-halls-crack",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Narrow Crack."
        }
      ],
      "map": {
        "x": 68,
        "y": 5
      }
    },
    {
      "id": "blizzard-halls-crack",
      "name": "The Narrow Crack",
      "level": 14,
      "terrain": "cave",
      "description": "The walls lean in at mad angles, and you have to take them one shoulder at a time. A boulder has rolled against one side. A hole to the east shows a glimmer of carved stone, and the crack runs back north.",
      "lookText": "The walls lean in at mad angles, and you have to take them one shoulder at a time. A boulder has rolled against one side.",
      "ambience": "Somewhere far off, stone settles on stone.",
      "keywords": [
        "narrow",
        "crack"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-fissure-bottom",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Bottom of the Fissure."
        },
        {
          "to": "blizzard-halls-gallery",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Gallery."
        }
      ],
      "map": {
        "x": 68,
        "y": 6
      }
    },
    {
      "id": "blizzard-halls-gallery",
      "name": "The Gallery",
      "level": 14,
      "terrain": "hall",
      "description": "An ornate gallery looks down on a wide guardroom. From here you can count the men standing below, and none of them has looked up. Steps curve down to them, and there is a ragged hole in the west wall.",
      "lookText": "An ornate gallery looks down on a wide guardroom. From here you can count the men standing below, and none of them has looked up.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "gallery"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-crack",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Narrow Crack."
        },
        {
          "to": "blizzard-halls-guard-east",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the East Guard Room.",
          "easy": true
        }
      ],
      "map": {
        "x": 69,
        "y": 6
      }
    },
    {
      "id": "blizzard-halls-guard-west",
      "name": "The West Guard Room",
      "level": 14,
      "terrain": "dungeon",
      "description": "Rank after rank of guardsmen fills this long stone room. They still have their uniforms, and not all of them still have their faces. Stairs lead up to a landing, and another guardroom lies to the east.",
      "lookText": "Rank after rank of guardsmen fills this long stone room. They still have their uniforms, and not all of them still have their faces.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "west",
        "guard",
        "room"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-zombie-guard~4",
        "blizzard-halls-zombie-guard~5"
      ],
      "exits": [
        {
          "to": "blizzard-halls-landing",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Landing.",
          "easy": true
        },
        {
          "to": "blizzard-halls-guard-east",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the East Guard Room."
        }
      ],
      "map": {
        "x": 68,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-guard-east",
      "name": "The East Guard Room",
      "level": 14,
      "terrain": "dungeon",
      "description": "A red glow from the east lights this large guardroom. Stone steps curve up to a gallery, and the racks along the wall hold weapons that nobody has come back for. The west guardroom is full of people who are not moving.",
      "lookText": "A red glow from the east lights this large guardroom. Stone steps curve up to a gallery, and the racks along the wall hold weapons that nobody has come back for.",
      "ambience": "Something shuffles, and stops when you stop.",
      "keywords": [
        "east",
        "guard",
        "room"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-ogre"
      ],
      "exits": [
        {
          "to": "blizzard-halls-gallery",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Gallery.",
          "easy": true
        },
        {
          "to": "blizzard-halls-guard-west",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the West Guard Room."
        },
        {
          "to": "blizzard-halls-flickering",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Flickering Passage."
        }
      ],
      "map": {
        "x": 69,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-flickering",
      "name": "The Flickering Passage",
      "level": 14,
      "terrain": "dungeon",
      "description": "Red light jumps on the walls of this wide passage, and your shadow jumps with it. The glow comes from the cave to the east. A large cavern lies north, and a guardroom west.",
      "lookText": "Red light jumps on the walls of this wide passage, and your shadow jumps with it. The glow comes from the cave to the east.",
      "ambience": "The rock ticks as it heats, and the air tastes of metal.",
      "keywords": [
        "flickering",
        "passage"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-guard-east",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the East Guard Room."
        },
        {
          "to": "blizzard-halls-huge-cavern",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Huge Cavern."
        },
        {
          "to": "blizzard-halls-fire-gate",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Fire Gate."
        }
      ],
      "map": {
        "x": 70,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-huge-cavern",
      "name": "The Huge Cavern",
      "level": 14,
      "terrain": "cave",
      "description": "You stand at one end of a cavern that could hold a town. Steep steps have been cut down into a canyon, and faint light shivers off water at the bottom. The cave runs on to the east, and a red passage leads south.",
      "lookText": "You stand at one end of a cavern that could hold a town. Steep steps have been cut down into a canyon, and faint light shivers off water at the bottom.",
      "ambience": "Water drips, and the drip is answered from further in.",
      "keywords": [
        "huge",
        "cavern"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-ogre~2"
      ],
      "exits": [
        {
          "to": "blizzard-halls-flickering",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Flickering Passage."
        },
        {
          "to": "blizzard-halls-rocky",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Rocky Cavern."
        },
        {
          "to": "blizzard-halls-canyon",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the Canyon.",
          "easy": true
        }
      ],
      "map": {
        "x": 70,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-rocky",
      "name": "The Rocky Cavern",
      "level": 14,
      "terrain": "cave",
      "description": "From the raised end of the great cavern you can look back almost the whole length of it. The far wall is only a difference in the dark. Anything coming would be seen long before it arrived, which is perhaps why somebody has been sitting here.",
      "lookText": "From the raised end of the great cavern you can look back almost the whole length of it. The far wall is only a difference in the dark.",
      "ambience": "Water drips, and the drip is answered from further in.",
      "keywords": [
        "rocky",
        "cavern"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-huge-cavern",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Huge Cavern."
        }
      ],
      "map": {
        "x": 71,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-canyon",
      "name": "The Canyon",
      "level": 14,
      "terrain": "cave",
      "description": "A narrow canyon has been cut through the rock by a patient little stream. Steps wind steeply up behind you to the cavern. The water is no more than knee deep, and can be waded to the east.",
      "lookText": "A narrow canyon has been cut through the rock by a patient little stream. Steps wind steeply up behind you to the cavern.",
      "ambience": "The stream talks to itself over the stones.",
      "keywords": [
        "canyon"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-huge-cavern",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Huge Cavern.",
          "easy": true
        },
        {
          "to": "blizzard-halls-rocky-canyon",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Rocky Canyon."
        }
      ],
      "map": {
        "x": 72,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-rocky-canyon",
      "name": "The Rocky Canyon",
      "level": 14,
      "terrain": "cave",
      "description": "A deep blue stream runs along the side of this stony canyon. It can be waded to the west. A crack in the eastern wall leads into a dripping, shadowy cave.",
      "lookText": "A deep blue stream runs along the side of this stony canyon. It can be waded to the west.",
      "ambience": "The stream talks to itself over the stones.",
      "keywords": [
        "rocky",
        "canyon"
      ],
      "objects": [
        "blizzard-halls-scroll-tube"
      ],
      "mobs": [
        "blizzard-halls-slime~3"
      ],
      "exits": [
        {
          "to": "blizzard-halls-canyon",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Canyon."
        },
        {
          "to": "blizzard-halls-damp",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Large Damp Cave."
        }
      ],
      "map": {
        "x": 73,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-damp",
      "name": "The Large Damp Cave",
      "level": 14,
      "terrain": "cave",
      "description": "Water drips steadily from a roof thick with moss and weed. A round pit opens in the middle of the floor, and its edges shine. A pillared hall lies to the east, and a canyon to the west.",
      "lookText": "Water drips steadily from a roof thick with moss and weed. A round pit opens in the middle of the floor, and its edges shine.",
      "ambience": "Water drips, and the drip is answered from further in.",
      "keywords": [
        "large",
        "damp",
        "cave"
      ],
      "objects": [
        "blizzard-halls-slime-pit"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-rocky-canyon",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Rocky Canyon."
        },
        {
          "to": "blizzard-halls-slime-pit",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the Slime Pit.",
          "easy": true
        },
        {
          "to": "blizzard-halls-fan-hall",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Fan-Vaulted Hall."
        }
      ],
      "map": {
        "x": 74,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-slime-pit",
      "name": "The Slime Pit",
      "level": 14,
      "terrain": "cave",
      "description": "The pit used to be full of slime. The slime has left, the smell has not, and your stomach would like a word with you about both. The sides are sticky enough to climb.",
      "lookText": "The pit used to be full of slime. The slime has left, the smell has not, and your stomach would like a word with you about both.",
      "ambience": "Something overhead drips, and it is not quite water.",
      "keywords": [
        "slime",
        "pit"
      ],
      "objects": [
        "blizzard-halls-pointed-hat"
      ],
      "mobs": [
        "blizzard-halls-slime~4"
      ],
      "exits": [
        {
          "to": "blizzard-halls-damp",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Large Damp Cave.",
          "easy": true
        }
      ],
      "map": {
        "x": 74,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-fan-hall",
      "name": "The Fan-Vaulted Hall",
      "level": 15,
      "terrain": "hall",
      "description": "Stone ribs spread across the roof of this hall like the fingers of an opened hand. It would do credit to any cathedral, and it is under a mountain, where nobody sees it. Ways lead north, east and west.",
      "lookText": "Stone ribs spread across the roof of this hall like the fingers of an opened hand. It would do credit to any cathedral, and it is under a mountain, where nobody sees it.",
      "ambience": "Somewhere far off, stone settles on stone.",
      "keywords": [
        "fan",
        "vaulted",
        "hall"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-ogre~3"
      ],
      "exits": [
        {
          "to": "blizzard-halls-damp",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Large Damp Cave."
        },
        {
          "to": "blizzard-halls-grille-room",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Grille Room."
        },
        {
          "to": "blizzard-halls-throne",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Throne Hall."
        }
      ],
      "map": {
        "x": 75,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-grille-room",
      "name": "The Grille Room",
      "level": 15,
      "terrain": "hall",
      "description": "This small stone room is empty, apart from a heavy grille set flat in the floor. Something glints a long way down between the bars. The pillared hall is to the west.",
      "lookText": "This small stone room is empty, apart from a heavy grille set flat in the floor. Something glints a long way down between the bars.",
      "ambience": "A breath of cold air comes up through the bars.",
      "keywords": [
        "grille",
        "room"
      ],
      "objects": [
        "blizzard-halls-grille"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-fan-hall",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Fan-Vaulted Hall."
        },
        {
          "to": "blizzard-halls-treasure",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down to the Treasure Chamber.",
          "easy": true,
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-grille.open",
              "op": "==",
              "value": true,
              "message": "The grille is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 76,
        "y": 3
      }
    },
    {
      "id": "blizzard-halls-treasure",
      "name": "The Treasure Chamber",
      "level": 15,
      "terrain": "hall",
      "description": "A thief could get into this room, and no thief could get out of it without a friend. The walls are as smooth as glass. Somebody has left a knotted rope hanging from the grille, which is the kindest thing in this mountain.",
      "lookText": "A thief could get into this room, and no thief could get out of it without a friend. The walls are as smooth as glass.",
      "ambience": "The rope turns slowly, all by itself.",
      "keywords": [
        "treasure",
        "chamber"
      ],
      "objects": [
        "blizzard-halls-necklace",
        "blizzard-halls-treasure-chest"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-grille-room",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up to the Grille Room.",
          "easy": true,
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-grille.open",
              "op": "==",
              "value": true,
              "message": "The grille is shut. You would have to open it first."
            }
          ]
        }
      ],
      "map": {
        "x": 76,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-throne",
      "name": "The Throne Hall",
      "level": 15,
      "terrain": "hall",
      "description": "Every wall of this magnificent hall is painted with beasts and powers from some other world. The throne itself is gone, and four deep dents in the floor show how heavy it was. Dark velvet curtains hang across the whole of the north end.",
      "lookText": "Every wall of this magnificent hall is painted with beasts and powers from some other world. The throne itself is gone, and four deep dents in the floor show how heavy it was.",
      "ambience": "The curtains swell and sink, very slowly, like a sleeper's side.",
      "keywords": [
        "throne",
        "hall"
      ],
      "objects": [
        "blizzard-halls-curtains"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-fan-hall",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Fan-Vaulted Hall."
        },
        {
          "to": "blizzard-halls-rough",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Low Rough Passage.",
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-curtains.open",
              "op": "==",
              "value": true,
              "message": "The curtains are drawn. You would have to open them first."
            }
          ]
        }
      ],
      "map": {
        "x": 75,
        "y": 2
      }
    },
    {
      "id": "blizzard-halls-rough",
      "name": "The Low Rough Passage",
      "level": 15,
      "terrain": "cave",
      "description": "This low passage winds about like something dug by a person in a great hurry to be elsewhere. A wooden sign is nailed to the rock. The sound of snoring comes from the north, and the curtains are to the south.",
      "lookText": "This low passage winds about like something dug by a person in a great hurry to be elsewhere. A wooden sign is nailed to the rock.",
      "ambience": "The whole passage shakes a little, and is still, and shakes a little.",
      "keywords": [
        "low",
        "rough",
        "passage"
      ],
      "objects": [
        "blizzard-halls-warning-sign",
        "blizzard-halls-curtains"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-throne",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Throne Hall.",
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-curtains.open",
              "op": "==",
              "value": true,
              "message": "The curtains are drawn. You would have to open them first."
            }
          ]
        },
        {
          "to": "blizzard-halls-glittering",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the Glittering Cave."
        }
      ],
      "map": {
        "x": 75,
        "y": 1
      }
    },
    {
      "id": "blizzard-halls-glittering",
      "name": "The Glittering Cave",
      "level": 16,
      "terrain": "cave",
      "description": "Millions of tiny crystals throw your light back at you in every colour there is. At the far end a flight of steps goes up, each step as tall as you are. Nobody but a giant could use them, and there is one here.",
      "lookText": "Millions of tiny crystals throw your light back at you in every colour there is. At the far end a flight of steps goes up, each step as tall as you are.",
      "ambience": "The crystals ring faintly in time with the snoring.",
      "keywords": [
        "glittering",
        "cave"
      ],
      "objects": [
        "blizzard-halls-golden-harp"
      ],
      "mobs": [
        "blizzard-halls-storm-giant"
      ],
      "exits": [
        {
          "to": "blizzard-halls-rough",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Low Rough Passage."
        }
      ],
      "map": {
        "x": 75,
        "y": 0
      }
    },
    {
      "id": "blizzard-halls-fire-gate",
      "name": "The Fire Gate",
      "level": 15,
      "terrain": "cave",
      "description": "A thundering roar fills this cave and gets into your teeth. A deep channel of lava runs straight across it, and a huge gateway stands on the other side. An iron drawbridge is all that could take you east.",
      "lookText": "A thundering roar fills this cave and gets into your teeth. A deep channel of lava runs straight across it, and a huge gateway stands on the other side.",
      "ambience": "The rock ticks as it heats, and the air tastes of metal.",
      "keywords": [
        "fire",
        "gate"
      ],
      "objects": [
        "blizzard-halls-drawbridge"
      ],
      "mobs": [
        "blizzard-halls-salamander~3"
      ],
      "exits": [
        {
          "to": "blizzard-halls-flickering",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Flickering Passage."
        },
        {
          "to": "blizzard-halls-hall-of-fire",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Hall of Fire.",
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-drawbridge.open",
              "op": "==",
              "value": true,
              "message": "The drawbridge is up, with a river of lava under it. Something with a bridge on it might bring it down."
            }
          ]
        }
      ],
      "map": {
        "x": 71,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-hall-of-fire",
      "name": "The Hall of Fire",
      "level": 15,
      "terrain": "hall",
      "description": "The walls of this hall glow as if the rock itself were alight. A red pentacle burns on one of them, beside a carving of a bridge half open. A lever stands by the drawbridge in the west, and a passage leads east.",
      "lookText": "The walls of this hall glow as if the rock itself were alight. A red pentacle burns on one of them, beside a carving of a bridge half open.",
      "ambience": "The rock ticks as it heats, and the air tastes of metal.",
      "keywords": [
        "hall",
        "fire"
      ],
      "objects": [
        "blizzard-halls-lever",
        "blizzard-halls-drawbridge"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-fire-gate",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Fire Gate.",
          "requires": [
            {
              "kind": "objectState",
              "id": "blizzard-halls-drawbridge.open",
              "op": "==",
              "value": true,
              "message": "The drawbridge is up, with a river of lava under it. Something with a bridge on it might bring it down."
            }
          ]
        },
        {
          "to": "blizzard-halls-lava-ledge",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the North Lava Ledge."
        }
      ],
      "map": {
        "x": 72,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-lava-ledge",
      "name": "The North Lava Ledge",
      "level": 15,
      "terrain": "cave",
      "description": "A wide ledge looks down on a pool of bubbling lava. A bridge of clear crystal runs south across it to another ledge. You can see straight through the bridge, and you would prefer not to.",
      "lookText": "A wide ledge looks down on a pool of bubbling lava. A bridge of clear crystal runs south across it to another ledge.",
      "ambience": "The rock ticks as it heats, and the air tastes of metal.",
      "keywords": [
        "north",
        "lava",
        "ledge"
      ],
      "objects": [],
      "mobs": [
        "blizzard-halls-salamander~4"
      ],
      "exits": [
        {
          "to": "blizzard-halls-hall-of-fire",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Hall of Fire."
        },
        {
          "to": "blizzard-halls-south-ledge",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the South Lava Ledge."
        }
      ],
      "map": {
        "x": 73,
        "y": 4
      }
    },
    {
      "id": "blizzard-halls-south-ledge",
      "name": "The South Lava Ledge",
      "level": 15,
      "terrain": "cave",
      "description": "This ledge faces its twin across a wide pit of fire, with a crystal bridge running north between them. The crystal is quite cool to the touch. A passage leads south, and a voice is singing at the end of it.",
      "lookText": "This ledge faces its twin across a wide pit of fire, with a crystal bridge running north between them. The crystal is quite cool to the touch.",
      "ambience": "A woman's voice rises and falls somewhere to the south.",
      "keywords": [
        "south",
        "lava",
        "ledge"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-lava-ledge",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the North Lava Ledge."
        },
        {
          "to": "blizzard-halls-temple",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south to the Temple of Riatha."
        }
      ],
      "map": {
        "x": 73,
        "y": 5
      }
    },
    {
      "id": "blizzard-halls-temple",
      "name": "The Temple of Riatha",
      "level": 16,
      "terrain": "hall",
      "description": "A great fire burns at the end of this temple, on nothing at all. Shapes reach out of the air toward you and turn back into shadows when you look. It is like standing in front of somebody very important who has not yet decided about you.",
      "lookText": "A great fire burns at the end of this temple, on nothing at all. Shapes reach out of the air toward you and turn back into shadows when you look.",
      "ambience": "The fire roars softly, without any wood to burn.",
      "keywords": [
        "temple",
        "riatha"
      ],
      "objects": [
        "blizzard-halls-temple-fire"
      ],
      "mobs": [
        "blizzard-halls-riatha"
      ],
      "exits": [
        {
          "to": "blizzard-halls-south-ledge",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north to the South Lava Ledge."
        },
        {
          "to": "blizzard-halls-workroom",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east to the Sorcerer's Workroom."
        }
      ],
      "map": {
        "x": 73,
        "y": 6
      }
    },
    {
      "id": "blizzard-halls-workroom",
      "name": "The Sorcerer's Workroom",
      "level": 16,
      "terrain": "hall",
      "description": "The workroom is round, so that nothing can stand in a corner of it. Firelight flickers in through the western door and moves about on the benches. Whoever worked here made one thing over and over, and kept only the last.",
      "lookText": "The workroom is round, so that nothing can stand in a corner of it. Firelight flickers in through the western door and moves about on the benches.",
      "ambience": "The firelight jumps, and every shadow in the room points at you.",
      "keywords": [
        "sorcerers",
        "workroom"
      ],
      "objects": [
        "blizzard-halls-moonstone"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-halls-temple",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west to the Temple of Riatha."
        }
      ],
      "map": {
        "x": 74,
        "y": 6
      }
    },
  ],
  objects: [
    {
      "id": "blizzard-halls-garlic",
      "name": "A String of Garlic",
      "shortName": "garlic",
      "description": "Fresh garlic, hung from a nail just inside the window. Somebody in here was worried about somebody else in here.",
      "keywords": [
        "garlic",
        "string"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-rations",
      "name": "Abandoned Camp",
      "shortName": "camp",
      "description": "A bedroll, a cold fire and a tin of rations that even the rats have signed for. Something was pushed down inside the bedroll.",
      "keywords": [
        "camp",
        "rations",
        "food",
        "bedroll"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "fixed": true,
      "find": {
        "verbs": [
          "search"
        ],
        "text": "You shake out the bedroll, and a bottle rolls across the floor.",
        "again": "The bedroll is only a bedroll now.",
        "itemId": "good-draught"
      }
    },
    {
      "id": "blizzard-halls-statue",
      "name": "The Faceless Sorcerer",
      "shortName": "statue",
      "description": "A huge marble sorcerer, with his features knocked off by passing adventurers. The floor beside his base is scraped in a curve, as if he were sometimes moved.",
      "keywords": [
        "statue",
        "sorcerer",
        "marble",
        "sorceror"
      ],
      "actions": [
        "examine",
        "search",
        "push"
      ],
      "fixed": true,
      "difficulty": "simple",
      "reveals": {
        "search": [
          "blizzard-halls-statue-hole"
        ],
        "push": [
          "blizzard-halls-statue-hole"
        ]
      },
      "responses": {
        "search": "You follow the scrape in the floor, find the place where the base pivots, and lean. The statue swings aside over a hole.",
        "push": "You put your shoulder to the marble, and the statue grinds along the scrape in the floor."
      }
    },
    {
      "id": "blizzard-halls-statue-hole",
      "name": "The Hole Under the Statue",
      "shortName": "hole",
      "description": "A square hole where the statue stood, with niches cut down one side of it for your feet.",
      "keywords": [
        "hole",
        "niches"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true,
      "hidden": true
    },
    {
      "id": "blizzard-halls-scarlet-robe",
      "name": "A Scarlet Robe",
      "shortName": "scarlet robe",
      "description": "A scarlet robe, neatly folded on the bench and left there.",
      "keywords": [
        "scarlet robe",
        "robe",
        "scarlet"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-halls-scarlet-robe"
    },
    {
      "id": "blizzard-halls-black-robe",
      "name": "A Black Robe with Silver Bolts",
      "shortName": "black robe",
      "description": "A black robe with two silver lightning bolts down the back. It is hard to say what the owner thought of himself, but he thought it quite loudly.",
      "keywords": [
        "black robe",
        "robe",
        "black"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-halls-black-robe"
    },
    {
      "id": "blizzard-halls-silver-key",
      "name": "A Small Silver Key",
      "shortName": "silver key",
      "description": "A small silver key, hanging on the last peg by the door.",
      "keywords": [
        "silver key",
        "key",
        "silver"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-halls-silver-key"
    },
    {
      "id": "blizzard-halls-broom",
      "name": "An Old Broom",
      "shortName": "broom",
      "description": "An old broom that looks as if it has been ridden too hard and kicked too often. It is warm, as though somebody had just put it down.",
      "keywords": [
        "broom",
        "soap"
      ],
      "actions": [
        "examine",
        "pull"
      ],
      "fixed": true,
      "responses": {
        "pull": "It pulls back."
      }
    },
    {
      "id": "blizzard-halls-symbols",
      "name": "The Pattern in the Floor",
      "shortName": "pattern",
      "description": "Five points, five circles, and five small drains. The gargoyles are not here to guard it. They are here to watch what comes out of it.",
      "keywords": [
        "pattern",
        "symbols",
        "pentacle",
        "floor"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-coffin",
      "name": "An Ornate Coffin",
      "shortName": "coffin",
      "description": "The word MIST has been scratched on the lid, from the inside.",
      "keywords": [
        "coffin",
        "lid"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "fixed": true,
      "kind": "feature",
      "state": {
        "open": false,
        "locked": false
      },
      "contents": [
        "fat-purse",
        "strong-draught"
      ]
    },
    {
      "id": "blizzard-halls-bookcases",
      "name": "Empty Bookcases",
      "shortName": "bookcases",
      "description": "You look for a secret passage behind the bookcases, because anybody would. There is only more bookcase.",
      "keywords": [
        "bookcases",
        "bookcase",
        "shelves",
        "books"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-well",
      "name": "A Low-Walled Well",
      "shortName": "well",
      "description": "The well is dry, and not very deep. Yes, thank you, and you?",
      "keywords": [
        "well",
        "wall"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-well-wall",
      "name": "The East Side of the Well",
      "shortName": "east wall",
      "description": "The stones here are smaller than the others, and the mortar is a different colour. It was patched by somebody who hoped nobody would come down and look.",
      "keywords": [
        "east wall",
        "wall",
        "stones",
        "small stones"
      ],
      "actions": [
        "examine",
        "search",
        "push"
      ],
      "fixed": true,
      "difficulty": "simple",
      "reveals": {
        "search": [
          "blizzard-halls-well-gap"
        ],
        "push": [
          "blizzard-halls-well-gap"
        ]
      },
      "responses": {
        "search": "You pick at the odd mortar, and three stones come away in your hand. There is a room behind them.",
        "push": "You set your back to the wall of the well and shove at the small stones."
      }
    },
    {
      "id": "blizzard-halls-well-gap",
      "name": "The Gap in the Well",
      "shortName": "gap",
      "description": "A gap in the stones, wide enough for somebody who breathes out first.",
      "keywords": [
        "gap",
        "opening"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true,
      "hidden": true
    },
    {
      "id": "blizzard-halls-platinum",
      "name": "A Pile of Dust and Coins",
      "shortName": "dust",
      "description": "A heap of dust with a dull shine in it.",
      "keywords": [
        "dust",
        "coins",
        "pile",
        "platinum"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "fixed": true,
      "find": {
        "verbs": [
          "search"
        ],
        "text": "You sift the dust, and come up with a purse of small platinum coins.",
        "again": "Only dust is left.",
        "itemId": "fat-purse"
      }
    },
    {
      "id": "blizzard-halls-shield",
      "name": "A Heavy Painted Shield",
      "shortName": "painted shield",
      "description": "One shield has fallen from its nail. The paint shows a hero holding this shield, on which there is a smaller hero.",
      "keywords": [
        "painted shield",
        "shield",
        "painted"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-halls-shield"
    },
    {
      "id": "blizzard-halls-runes",
      "name": "Deep Runes",
      "shortName": "runes",
      "description": "Deep, angular letters, row over row. You cannot read them. They look like instructions, and the last line looks like a warning about the instructions.",
      "keywords": [
        "runes",
        "writing",
        "rune"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-obsidian",
      "name": "Rock Glass",
      "shortName": "obsidian",
      "description": "Gleaming lumps of black glass, and some pumice that weighs nothing at all. Under one of the lumps is something that is not glass.",
      "keywords": [
        "obsidian",
        "glass",
        "rock",
        "pumice"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "fixed": true,
      "find": {
        "verbs": [
          "search"
        ],
        "text": "You turn the lumps over with your boot, and find a purse somebody had to drop and run from.",
        "again": "The rest of it is glass.",
        "itemId": "fat-purse"
      }
    },
    {
      "id": "blizzard-halls-statuette",
      "name": "A Small Gold Statuette",
      "shortName": "statuette",
      "description": "A small gold figure of a priest, with both hands over his own eyes.",
      "keywords": [
        "statuette",
        "gold",
        "effigy"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-halls-statuette"
    },
    {
      "id": "blizzard-halls-altar",
      "name": "The Broken Altar",
      "shortName": "altar",
      "description": "The altar has been cracked across and then put back, but not quite straight. There is a pale strip of platform along one side, where it used to sit. It looks as if it could be moved.",
      "keywords": [
        "altar",
        "broken altar",
        "brick"
      ],
      "actions": [
        "examine",
        "search",
        "push"
      ],
      "fixed": true,
      "difficulty": "simple",
      "reveals": {
        "search": [
          "blizzard-halls-platform"
        ],
        "push": [
          "blizzard-halls-platform"
        ]
      },
      "responses": {
        "search": "You find a loose brick in the platform and press it. The altar slides aside by itself, over a flight of steps.",
        "push": "You lean on the broken altar, and it grates across the platform."
      }
    },
    {
      "id": "blizzard-halls-platform",
      "name": "The Opening in the Platform",
      "shortName": "opening",
      "description": "A square opening in the platform, with steps going down into stale air.",
      "keywords": [
        "opening",
        "platform",
        "steps"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true,
      "hidden": true
    },
    {
      "id": "blizzard-halls-tablet",
      "name": "An Ancient Tablet",
      "shortName": "tablet",
      "description": "The tablet explains how to make light. A later hand has added underneath: \"Learn basic spells cheap! Ask at the Woodside Store.\"",
      "keywords": [
        "tablet",
        "stone"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-pillar",
      "name": "A Leaning Pillar",
      "shortName": "pillar",
      "description": "One huge pillar leans out over the crack, held up by very little. It is longer than the crack is wide. Somebody ought to push it, and there is only you.",
      "keywords": [
        "pillar",
        "stone pillar"
      ],
      "actions": [
        "examine",
        "search",
        "push"
      ],
      "fixed": true,
      "difficulty": "simple",
      "reveals": {
        "search": [
          "blizzard-halls-pillar-bridge"
        ],
        "push": [
          "blizzard-halls-pillar-bridge"
        ]
      },
      "responses": {
        "search": "You look for what is holding the pillar up. It was that stone, the one now in your hand, and the pillar comes down across the gap.",
        "push": "You heave at the pillar, and it groans and tips toward the gap."
      }
    },
    {
      "id": "blizzard-halls-pillar-bridge",
      "name": "The Fallen Pillar",
      "shortName": "fallen pillar",
      "description": "The pillar lies across the crack from one side to the other. It makes quite a good bridge, if you look at the pillar and not at the crack.",
      "keywords": [
        "fallen pillar",
        "bridge"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true,
      "hidden": true
    },
    {
      "id": "blizzard-halls-lab-door",
      "name": "The Laboratory Door",
      "shortName": "laboratory door",
      "description": "An iron-bound door with a small silver lock. It has been scorched, and then scrubbed, and then scorched again.",
      "keywords": [
        "laboratory door",
        "lab door",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "unlock"
      ],
      "fixed": true,
      "state": {
        "locked": true,
        "open": false
      }
    },
    {
      "id": "blizzard-halls-cell-door",
      "name": "The Cell Door",
      "shortName": "cell door",
      "description": "A heavy door with a small silver lock and no handle on the cell side.",
      "keywords": [
        "cell door",
        "door"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "unlock"
      ],
      "fixed": true,
      "state": {
        "locked": true,
        "open": false
      }
    },
    {
      "id": "blizzard-halls-grille",
      "name": "The Floor Grille",
      "shortName": "grille",
      "description": "A heavy iron grille, hinged along one edge, with a ring to lift it by.",
      "keywords": [
        "grille",
        "bars"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "fixed": true,
      "state": {
        "locked": false,
        "open": false
      }
    },
    {
      "id": "blizzard-halls-curtains",
      "name": "The Velvet Curtains",
      "shortName": "curtains",
      "description": "Velvet of the best quality, and so heavy that it hangs like wet stone. You can feel cold air coming round the edges.",
      "keywords": [
        "curtains",
        "curtain",
        "velvet"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "fixed": true,
      "state": {
        "locked": false,
        "open": false
      }
    },
    {
      "id": "blizzard-halls-drawbridge",
      "name": "The Iron Drawbridge",
      "shortName": "drawbridge",
      "description": "A huge iron drawbridge with no chains and no windlass. A bridge of fire is etched into its edge, half open, and beside it is a round hole as wide as a wand.",
      "keywords": [
        "drawbridge",
        "bridge"
      ],
      "actions": [
        "examine",
        "open",
        "close",
        "unlock"
      ],
      "fixed": true,
      "state": {
        "locked": true,
        "open": false
      }
    },
    {
      "id": "blizzard-halls-red-wand",
      "name": "A Long Red Wand",
      "shortName": "red wand",
      "description": "A long red wand, with a drawbridge of fire etched down one side of it, half open.",
      "keywords": [
        "red wand",
        "wand",
        "red"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-halls-red-wand"
    },
    {
      "id": "blizzard-halls-tripwire",
      "name": "A Tripwire",
      "shortName": "tripwire",
      "description": "A brightly coloured wire, stretched across the passage at ankle height. It is tied at one end to a nail, and at the other end to nothing. It must have been somebody's first.",
      "keywords": [
        "tripwire",
        "wire"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-knife",
      "name": "A Surgeon's Knife",
      "shortName": "surgeon's knife",
      "description": "A small, curved knife, still very clean. It is the only clean thing in the room.",
      "keywords": [
        "surgeon's knife",
        "knife",
        "surgeon"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-halls-knife"
    },
    {
      "id": "blizzard-halls-scratches",
      "name": "Scratches on the Wall",
      "shortName": "scratches",
      "description": "Rows of five, from the floor to as high as a tall man could reach. The last row has six.",
      "keywords": [
        "scratches",
        "marks",
        "wall",
        "bar"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-ledge-pack",
      "name": "A Traveller's Pack",
      "shortName": "pack",
      "description": "A good leather pack, hooked on a spur of rock by one strap. Nobody is wearing the other one.",
      "keywords": [
        "pack",
        "bag",
        "traveller"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "fixed": true,
      "kind": "feature",
      "state": {
        "open": false,
        "locked": false
      },
      "contents": [
        "fat-purse",
        "strong-draught"
      ]
    },
    {
      "id": "blizzard-halls-scroll-tube",
      "name": "An Ivory Scroll Tube",
      "shortName": "scroll tube",
      "description": "A long ivory tube with a scroll in it. The scroll is a recipe for soup, and somebody has written \"NOT the mushrooms\" across it.",
      "keywords": [
        "scroll tube",
        "tube",
        "ivory",
        "scroll"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-slime-pit",
      "name": "The Pit",
      "shortName": "pit",
      "description": "A round pit with shining edges. The shine leads out of it, across the floor, and off in several directions.",
      "keywords": [
        "pit",
        "slime"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-pointed-hat",
      "name": "A Tall Pointed Hat",
      "shortName": "pointed hat",
      "description": "A tall pointed hat, lying at the bottom of the pit. It is quite clean inside. It is best not to think about where the wizard went.",
      "keywords": [
        "pointed hat",
        "hat",
        "pointed"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-halls-pointed-hat"
    },
    {
      "id": "blizzard-halls-necklace",
      "name": "A Beautiful Necklace",
      "shortName": "necklace",
      "description": "A necklace of pale stones, laid out on black cloth as if for somebody who was expected.",
      "keywords": [
        "necklace",
        "beautiful necklace"
      ],
      "actions": [
        "examine",
        "take"
      ],
      "itemId": "blizzard-halls-necklace"
    },
    {
      "id": "blizzard-halls-treasure-chest",
      "name": "A Treasure Chest",
      "shortName": "treasure chest",
      "description": "An iron-bound chest. Copper coins lie round it, dropped by somebody who had both hands full of better things.",
      "keywords": [
        "treasure chest",
        "chest",
        "copper",
        "coins"
      ],
      "actions": [
        "examine",
        "open",
        "close"
      ],
      "fixed": true,
      "kind": "feature",
      "state": {
        "open": false,
        "locked": false
      },
      "contents": [
        "fat-purse",
        "good-twin-draught"
      ]
    },
    {
      "id": "blizzard-halls-warning-sign",
      "name": "A Crude Sign",
      "shortName": "sign",
      "description": "The sign reads, in a rough and untidy hand: \"DANGER: STORM GIANTS CAN SERIOUSLY DAMAGE YOUR ELF.\"",
      "keywords": [
        "sign",
        "warning"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-golden-harp",
      "name": "The Golden Harp",
      "shortName": "harp",
      "description": "A golden harp as tall as a door, and far too heavy to carry off. It plays very softly, all by itself, and the giant smiles in his sleep. There is a purse on its foot, for tips.",
      "keywords": [
        "harp",
        "golden harp"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "fixed": true,
      "find": {
        "verbs": [
          "search"
        ],
        "text": "You lift the purse off the foot of the harp. The harp plays one wrong note.",
        "again": "The harp has nothing left but its music.",
        "itemId": "fat-purse"
      }
    },
    {
      "id": "blizzard-halls-lever",
      "name": "The Bridge Lever",
      "shortName": "lever",
      "description": "An iron lever beside the gateway. It holds the bridge down after it has been lowered, and the giant handprint on it is a burn.",
      "keywords": [
        "lever"
      ],
      "actions": [
        "examine",
        "pull"
      ],
      "fixed": true,
      "responses": {
        "pull": "The lever is already down, and so is the bridge. You decide to leave both of them alone."
      }
    },
    {
      "id": "blizzard-halls-temple-fire",
      "name": "Riatha's Fire",
      "shortName": "fire",
      "description": "It is a trifle too hot for anybody to handle. It leans toward Riatha wherever she stands.",
      "keywords": [
        "fire",
        "flames"
      ],
      "actions": [
        "examine"
      ],
      "fixed": true
    },
    {
      "id": "blizzard-halls-moonstone",
      "name": "A Huge Moonstone",
      "shortName": "moonstone",
      "description": "A moonstone as big as your head sits on a brass stand, with a light moving about inside it. When you lean close, the light leans close too. The stand has a drawer.",
      "keywords": [
        "moonstone",
        "orb",
        "stone",
        "stand"
      ],
      "actions": [
        "examine",
        "search"
      ],
      "fixed": true,
      "find": {
        "verbs": [
          "search"
        ],
        "text": "The drawer slides open, and there is a bottle in it, labelled in a neat hand: \"For afterwards.\"",
        "again": "The drawer is empty.",
        "itemId": "strong-twin-draught"
      }
    },
  ],
};
