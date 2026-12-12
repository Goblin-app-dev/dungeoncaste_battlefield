import type { Area } from '../../models/types';

/** Blizzard Pass. */
export const blizzardPass: Area = {
  "title": "Blizzard Pass",
  "terrain": "snow",
  "way": "from the crossroads on the plains",
  "levels": [
    9,
    12
  ],
  "level": 9,
  "rooms": [
    {
      "id": "blizzard-pass-pass",
      "name": "Blizzard Pass",
      "description": "Deep snow crunches underfoot as a narrow mountain track climbs above the snowline. Far behind you, the track drops back out toward the green plains of Midgaard; ahead, tall cloud-veiled peaks close in around the pass running north and south. High up on the sheer cliff, a single weathered window overlooks the snows.",
      "lookText": "Deep snow crunches underfoot as a narrow mountain track climbs above the snowline.",
      "ambience": "A raw mountain gale whistles down the pass, stinging your face with sleet.",
      "keywords": [
        "blizzard",
        "pass"
      ],
      "objects": [],
      "mobs": [],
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
          "to": "blizzard-pass-pass2",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "plains-cross",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The steep snow-dusted track descends out of the mountains toward the plains."
        }
      ],
      "map": {
        "x": 69,
        "y": 10
      }
    },
    {
      "id": "blizzard-pass-blizzard",
      "name": "Blizzard",
      "description": "You are lost in a blizzard, almost blinded by the driving snows. The howling icy wind sends huge clouds of snow whistling across the plain totally obscuring your view. Drifting snows extend east, south, and west.",
      "lookText": "You are lost in a blizzard, almost blinded by the driving snows.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "blizzard"
      ],
      "objects": [],
      "mobs": [],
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
      "id": "blizzard-pass-pass2",
      "name": "The Pass",
      "description": "You are following the pass as it runs north and south through the mountains. Heavy drifts have buried a small cave mouth in the cliffside.",
      "lookText": "You are following the pass as it runs north and south through the mountains.",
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
      "id": "blizzard-pass-crevasse",
      "name": "Crevasse",
      "description": "You are standing on the edge of a deep crevasse looking down into darkness. Heavy snow is falling all around you partially hiding the distant mountains in clouds of whiteness. The snows extend north, south, and west, while the sheer crevasse bars the far edge. You could clamber down into the crevasse, though getting back out looks difficult.",
      "lookText": "You are standing on the edge of a deep crevasse looking down into darkness.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "crevasse"
      ],
      "objects": [],
      "mobs": [],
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
          "to": "blizzard-pass-blizzard",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "blizzard-pass-blizzard",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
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
      "id": "blizzard-pass-gate",
      "name": "Gate of Sorcerers",
      "description": "You are outside The Gate of Sorcerers. Its mighty pillars tower up around you, shielding you from the worst of the snow that is falling and from some of the icy winds. The ancient arched gateway between the pillars is sealed shut with ice, leaving only the snowy track back south.",
      "lookText": "You are outside The Gate of Sorcerers.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "gate",
        "sorcerers"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-blizzard",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 68,
        "y": 9
      }
    },
    {
      "id": "blizzard-pass-n-pass",
      "name": "Narrow Pass",
      "description": "You are trudging along a gloomy narrow pass pelted with snow while the icy wind feels like daggers stabbing into your unprotected flesh. The pass continues north and south.",
      "lookText": "You are trudging along a gloomy narrow pass pelted with snow while the icy wind feels like daggers stabbing into your unprotected flesh.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "narrow",
        "pass"
      ],
      "objects": [],
      "mobs": [],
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
      "id": "blizzard-pass-bottom",
      "name": "Crevasse Bottom",
      "description": "You are at the bottom of the crevasse. Daylight, and a great deal of snow, comes through the top of the crevasse. A single man-made passage leads east into a strange temple.",
      "lookText": "You are at the bottom of the crevasse.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "crevasse",
        "bottom"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-elemental",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "blizzard-pass-crevasse",
          "label": "up",
          "keywords": [
            "up",
            "crevasse",
            "climb"
          ],
          "description": "A rough handhold-lined ledge climbs back up out of the crevasse."
        }
      ],
      "map": {
        "x": 71,
        "y": 9
      }
    },
    {
      "id": "blizzard-pass-pass3",
      "name": "The Pass",
      "description": "You are trudging along the pass. The wind here whips around in a circular pattern, almost veiling a narrow ravine leading eastwards. The pass continues north and south.",
      "lookText": "You are trudging along the pass.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "the",
        "pass"
      ],
      "objects": [],
      "mobs": [],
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
      "id": "blizzard-pass-elemental",
      "name": "Elemental Temple",
      "description": "You are in the Temple Of The Elements, surrounded by decorations depicting Earth, Air, Fire and Water. This strange icy place gives off a feeling of unbalance and growing evil. There is a blinking construction sign here. A cold trail leads west.",
      "lookText": "You are in the Temple Of The Elements, surrounded by decorations depicting Earth, Air, Fire and Water.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "elemental",
        "temple"
      ],
      "objects": [
        "blizzard-pass-elemental-talisman"
      ],
      "mobs": [],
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
      "id": "blizzard-pass-ravine",
      "name": "Ravine",
      "description": "You are on a path climbing up a narrow ravine towards the crumbling remains of a snow shrouded temple. Snow-drifted tracks run east and west.",
      "lookText": "You are on a path climbing up a narrow ravine towards the crumbling remains of a snow shrouded temple.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "ravine"
      ],
      "objects": [
        "blizzard-pass-ravine-wintergreen"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-snow-temple",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "blizzard-pass-pass3",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 70,
        "y": 13
      }
    },
    {
      "id": "blizzard-pass-s-pass",
      "name": "Southern Pass",
      "description": "You are trudging down the pass. The towering mountains, their heads cloaked in snow, seem to leer down at you as your feet crunch into the fresh, deep and rather cold snow. The pass continues north and south.",
      "lookText": "You are trudging down the pass.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "southern",
        "pass"
      ],
      "objects": [],
      "mobs": [],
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
      "id": "blizzard-pass-snow-temple",
      "name": "Snow Temple",
      "description": "You are in the snowy ruins of an ancient temple. The view from here is stunning and very picturesque but the lashing snow and icy wind are enough to dissuade you from sightseeing. A cold trail leads west.",
      "lookText": "You are in the snowy ruins of an ancient temple.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "snow",
        "temple"
      ],
      "objects": [
        "blizzard-pass-snow-temple-pick"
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
        }
      ],
      "map": {
        "x": 71,
        "y": 13
      }
    },
    {
      "id": "blizzard-pass-e-pass",
      "name": "The End Of The Pass",
      "description": "You are at the southern end of the pass. The snow gives way rapidly to a pleasant autumn sun, its gentle beams filling the whole vista with a shimmering beautiful golden hue. Tracks lead North, and East.",
      "lookText": "You are at the southern end of the pass.",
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
      "description": "You are in a green and fair valley amidst the gently murmuring oaks. The sun shines gently through the trees sending dancing, golden beams rippling across the shadowy grass while midges dance between the branches. One particularly large oak tree rises above the glade, while trails lead east, south, and west.",
      "lookText": "You are in a green and fair valley amidst the gently murmuring oaks.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "the",
        "valley"
      ],
      "objects": [
        "blizzard-pass-valley-stick"
      ],
      "mobs": [],
      "exits": [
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
        },
        {
          "to": "blizzard-pass-e-pass",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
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
      "description": "You are standing on a crumbling humpbacked bridge looking over the side down onto a wide but shallow stream. The sun sparkles gently off the ripples as the stream passes across pebbles and rocks and the fish swim between them. You hear the faint roar of a waterfall somewhere downstream. You can cross west off the bridge or follow the stream southwards.",
      "lookText": "You are standing on a crumbling humpbacked bridge looking over the side down onto a wide but shallow stream.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "the",
        "humpbacked",
        "bridge"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-stream",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "blizzard-pass-valley",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 71,
        "y": 15
      }
    },
    {
      "id": "blizzard-pass-woods",
      "name": "In The Woods",
      "description": "You are in the woods. The great trees cast green shadows across the flowers and undergrowth as they sway peacefully in the wind. You can walk in any direction. Snow-drifted tracks run north, east and south.",
      "lookText": "You are in the woods.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "the",
        "woods"
      ],
      "objects": [],
      "mobs": [],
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
      "id": "blizzard-pass-stream",
      "name": "Stream Bank",
      "description": "You stand on a quiet grassy stream bank. The water burbles gently past you, shaded by the thick trees and bushes which grow along the bank. Towering oaks cast dark shimmering shadows across the almost mirror-like rippling water which flickers in the light. Dense undergrowth blocks the far bank, leaving only the path north.",
      "lookText": "You stand on a quiet grassy stream bank.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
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
      "id": "blizzard-pass-waterfall",
      "name": "The Waterfall",
      "description": "You are in a secluded clearing beside a waterfall which sprays cool water gently over you. Several paths diverge here, leading south, east and west.",
      "lookText": "You are in a secluded clearing beside a waterfall which sprays cool water gently over you.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "the",
        "waterfall"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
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
        },
        {
          "to": "blizzard-pass-woods",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 72,
        "y": 16
      }
    },
    {
      "id": "blizzard-pass-shady",
      "name": "Shady Clearing",
      "description": "You are in a shady clearing surrounded by proud and mighty oaks. The oaks are surrounded by hollies and thick bushes, while creepers and weeds girdle their ancient trunks. The only route from the clearing is a single path winding north, worn into a deep rut by the passing of endless footsteps.",
      "lookText": "You are in a shady clearing surrounded by proud and mighty oaks.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "shady",
        "clearing"
      ],
      "objects": [
        "blizzard-pass-shady-garland",
        "blizzard-pass-shady-scimitar"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-woods",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 70,
        "y": 17
      }
    },
    {
      "id": "blizzard-pass-r-land",
      "name": "Rough Land",
      "description": "You are on a patch of rough land beside an old, overgrown quarry. Thorns and rubble choke the other trails, leaving only the path back west.",
      "lookText": "You are on a patch of rough land beside an old, overgrown quarry.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "rough",
        "land"
      ],
      "objects": [
        "blizzard-pass-r-land-branch-village"
      ],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-waterfall",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 73,
        "y": 16
      }
    },
    {
      "id": "blizzard-pass-grassy",
      "name": "Grassy Clearing",
      "description": "You are in a grassy clearing beside a crystal clear, spring-fed pool that reflects the swaying trees above. A sandy path leads north alongside the burbling stream.",
      "lookText": "You are in a grassy clearing beside a crystal clear, spring-fed pool that reflects the swaying trees above.",
      "ambience": "Biting alpine wind drives fine snow across the stones.",
      "keywords": [
        "grassy",
        "clearing"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "blizzard-pass-waterfall",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        }
      ],
      "map": {
        "x": 72,
        "y": 17
      }
    }
  ],
  "objects": [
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
    }
  ]
};
