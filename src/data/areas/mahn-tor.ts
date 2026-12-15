import type { Area } from '../../models/types';
import { mahnTorKeepObjects, mahnTorKeepRooms } from './mahn-tor-keep';

/** Keep of Mahn-Tor. */
export const mahnTor: Area = {
  "title": "Keep of Mahn-Tor",
  "terrain": "forest",
  "way": "above the dwarven gate",
  "levels": [
    17,
    30
  ],
  "level": 17,
  "rooms": [
    {
      "id": "mahn-tor-2300",
      "name": "The dark woods",
      "description": "Tall, windless pines close overhead, choking out the pale mountain sky. Behind you, the steep trail drops back out toward the dwarven mountain gate; ahead, the dark track presses south into stagnant, silent woods where a weathered marker leans beside the path.",
      "lookText": "Tall, windless pines close overhead, choking out the pale mountain sky.",
      "ambience": "Cold mountain air hangs motionless among the black pines.",
      "keywords": [
        "the",
        "dark",
        "woods"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "mahn-tor-2301",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "dwarf-gate",
          "label": "out",
          "keywords": [
            "out",
            "back"
          ],
          "description": "The steep pine trail drops back out to the entrance of the dwarven mountain."
        }
      ],
      "map": {
        "x": 102,
        "y": 10
      }
    },
    {
      "id": "mahn-tor-2301",
      "name": "The dark woods",
      "description": "You wearily travel through the darkness of the forest. Huge skeletal trees line the edges of the path and tower above you. Errant rays of light spear down through the gaps in the canopy above and provide small spots of light that seem to attract what little foliage can grow on the dark forest floor. The path winds north and south into darkness.",
      "lookText": "You wearily travel through the darkness of the forest.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "dark",
        "woods"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-dusk-stalker"
      ],
      "exits": [
        {
          "to": "mahn-tor-2300",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2302",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 102,
        "y": 11
      }
    },
    {
      "id": "mahn-tor-2302",
      "name": "The small intersection in the forest",
      "description": "The forest path splits here in three directions. Small paths lead to the east, north, and south. The trees above leave a gap which allows light to fill the intersection. It is almost as though you are in a circle of light that provides sanctuary in this land of darkness. Something has been scrawled in the dirt in blood here.",
      "lookText": "The forest path splits here in three directions.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "small",
        "intersection",
        "forest"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "mahn-tor-2301",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2304",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2303",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 102,
        "y": 12
      }
    },
    {
      "id": "mahn-tor-2304",
      "name": "In the dense forest",
      "description": "You walk along a small path leading through a dark forest. No sounds can be heard and little light penetrates the canopy of trees above you. The air here smells musty and you long for a fresh breath. You see an intersection of paths to the west. The path you are on leads south into the darkening woods.",
      "lookText": "You walk along a small path leading through a dark forest.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "dense",
        "forest"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-dusk-stalker~2"
      ],
      "exits": [
        {
          "to": "mahn-tor-2305",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2302",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 103,
        "y": 12
      }
    },
    {
      "id": "mahn-tor-2303",
      "name": "The edge of the forest and hills",
      "description": "You stand at the edge of a dark forest. A path leads north into the forest and its deadly darkness and silence. Looking west, you see a path that leads up into a foothills region. Standing here on the boundary between light and darkness, you feel very vulnerable and alone.",
      "lookText": "You stand at the edge of a dark forest.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "edge",
        "forest",
        "and",
        "hills"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "mahn-tor-2302",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2309",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 102,
        "y": 13
      }
    },
    {
      "id": "mahn-tor-2305",
      "name": "The dark forest path",
      "description": "You continue on through darkness and gloom. The path below you has become a wet quagmire. It is difficult to walk, and you make squishing sounds as you move on. Looking east, you see a swampy path. The main path leads north and south into darkness.",
      "lookText": "You continue on through darkness and gloom.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "dark",
        "forest",
        "path"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "mahn-tor-2304",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2327",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2306",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 103,
        "y": 13
      }
    },
    {
      "id": "mahn-tor-2309",
      "name": "The rocky path",
      "description": "The path here is very rocky and treacherous. The travelling is rough and you slip and fall often. Looking south, you see that the path continues into the hills. Smoother ground is to the east, but the path seems to lead into a dark forest in that direction.",
      "lookText": "The path here is very rocky and treacherous.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "rocky",
        "path"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-hill-ogre"
      ],
      "exits": [
        {
          "to": "mahn-tor-2303",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2308",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 101,
        "y": 13
      }
    },
    {
      "id": "mahn-tor-2327",
      "name": "The swampy path",
      "description": "This damp path seems to lead into a deep, dark swamp. The trees above block out all light and stifle the wind. You smell swamp gas and hear damp squashing sounds all around you. The path leads east deeper into the swamp. You also see a dark forest to the west.",
      "lookText": "This damp path seems to lead into a deep, dark swamp.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "swampy",
        "path"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-bog-lurker"
      ],
      "exits": [
        {
          "to": "mahn-tor-2328",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2305",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 104,
        "y": 13
      }
    },
    {
      "id": "mahn-tor-2306",
      "name": "A turn in the path",
      "description": "The forest path turns here towards the north and west. To the north, you see that the ground has become dank and swampy, while the western path appears to be entering a hilly area. You hear sounds of swamp creatures in the distance.",
      "lookText": "The forest path turns here towards the north and west.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "turn",
        "the",
        "path"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-dusk-stalker~3"
      ],
      "exits": [
        {
          "to": "mahn-tor-2305",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2307",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 103,
        "y": 14
      }
    },
    {
      "id": "mahn-tor-2308",
      "name": "The rocky path",
      "description": "The path here winds among the low rocky hills. The long trek up and down the hills begins to tire you greatly. Looking east, you see a small clearing. More hills are to the north of here.",
      "lookText": "The path here winds among the low rocky hills.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "rocky",
        "path"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-hill-ogre~2"
      ],
      "exits": [
        {
          "to": "mahn-tor-2309",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2307",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 101,
        "y": 14
      }
    },
    {
      "id": "mahn-tor-2328",
      "name": "The swampy path",
      "description": "You tread lightly in a wet, swampy path. All around you, you see pools of quicksand and rotting vegetation. Unlike the forest to the west, the swamp is teeming with life. Some of it is harmless, some is not. The path leads east and west into more swamp.",
      "lookText": "You tread lightly in a wet, swampy path.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "swampy",
        "path"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-bog-lurker~2"
      ],
      "exits": [
        {
          "to": "mahn-tor-2329",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2327",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 105,
        "y": 13
      }
    },
    {
      "id": "mahn-tor-2307",
      "name": "The bloody intersection",
      "description": "This is a small intersection. Paths lead east, west, and south. You are struck by the carnage here when you enter the clearing. There appears to have been a great battle here. Blood is everywhere and the ground is all torn up. Pieces of beaten armour and broken blades lie all around. Examining the tracks here lead you to believe that the dead and wounded were dragged off in two directions, south and east.",
      "lookText": "This is a small intersection.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "bloody",
        "intersection"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2300"
      ],
      "exits": [
        {
          "to": "mahn-tor-2306",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2310",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2308",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 102,
        "y": 14
      }
    },
    {
      "id": "mahn-tor-2329",
      "name": "The swampy path",
      "description": "You weave your way through the treacherous swamp. Gas rises all around you and a damp mist covers the ground, making it impossible to travel safely, without carefully picking your way around obstacles. Large, gnarled trees rise above you. Their moss covered branches block out all traces of the sun. The path here leads east and west.",
      "lookText": "You weave your way through the treacherous swamp.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "swampy",
        "path"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-bog-lurker~3"
      ],
      "exits": [
        {
          "to": "mahn-tor-2330",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2328",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 106,
        "y": 13
      }
    },
    {
      "id": "mahn-tor-2310",
      "name": "Up the rocky hillside",
      "description": "You are climbing on a rocky hillside. As you scramble about, loose rocks and small boulders bounce and fall down below you. Looking to the east and west, you see more stable ground. The hillside itself goes on higher to the south and it drops away to the north.",
      "lookText": "You are climbing on a rocky hillside.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "rocky",
        "hillside"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-cliff-harpy~3"
      ],
      "exits": [
        {
          "to": "mahn-tor-2307",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2312",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2314",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2311",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 102,
        "y": 15
      }
    },
    {
      "id": "mahn-tor-2330",
      "name": "The turn in the swampy path",
      "description": "You come upon a bend in the swampy path. The ground here is fairly sturdy, as this place is elevated above the rest of the swamp. Looking around, you see a dark, mist filled swamp. Small paths lead south and west into the mist.",
      "lookText": "You come upon a bend in the swampy path.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "turn",
        "swampy",
        "path"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2304"
      ],
      "exits": [
        {
          "to": "mahn-tor-2331",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2329",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 107,
        "y": 13
      }
    },
    {
      "id": "mahn-tor-2312",
      "name": "Standing on level ground",
      "description": "You are standing at the edge of a steep set of foothills. Looking down, you see what appears to be a marshy, dark forest. It reeks of death and decay. Even here, you catch its scent on the winds. From here, you can travel south deeper into the foothills or to the west where a small pass will allow you to climb down.",
      "lookText": "You are standing at the edge of a steep set of foothills.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "standing",
        "level",
        "ground"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2303"
      ],
      "exits": [
        {
          "to": "mahn-tor-2315",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2310",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 103,
        "y": 15
      }
    },
    {
      "id": "mahn-tor-2314",
      "name": "Before the huge tree",
      "description": "A ring of weathered boulders shelters a gnarled, storm-twisted tree at the center of the hollow. Its dry boughs groan in the mountain gusts. Stony hillside tracks branch north, east, south, and west.",
      "lookText": "A ring of weathered boulders shelters a gnarled, storm-twisted tree at the center of the hollow.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "before",
        "the",
        "huge",
        "tree"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2301"
      ],
      "exits": [
        {
          "to": "mahn-tor-2310",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2315",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2318",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2313",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 102,
        "y": 16
      }
    },
    {
      "id": "mahn-tor-2311",
      "name": "The sparse foothills",
      "description": "You are in foothills that are sparsely covered by scraggly bushes and weather beaten trees. There are little signs of life here. Only bare rock and dry dirt can be seen. Looking east, you see a small pass that will allow you to leave the foothills. The foothills themselves extend to the south.",
      "lookText": "You are in foothills that are sparsely covered by scraggly bushes and weather beaten trees.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "sparse",
        "foothills"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2303~2"
      ],
      "exits": [
        {
          "to": "mahn-tor-2310",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2313",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 101,
        "y": 15
      }
    },
    {
      "id": "mahn-tor-2331",
      "name": "The swampy path",
      "description": "You tread lightly along the path through murky water and sludge. To the east stands a thick wall of mist, and you can see nothing within it. Harder ground rises to the north.",
      "lookText": "You tread lightly along the path through murky water and sludge. To the east stands a thick wall of mist, and you can see nothing within it.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "swampy",
        "path"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-bog-lurker~4"
      ],
      "exits": [
        {
          "to": "mahn-tor-2330",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2335",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        }
      ],
      "map": {
        "x": 107,
        "y": 14
      }
    },
    {
      "id": "mahn-tor-2315",
      "name": "Before the dark cave",
      "description": "You stand directly before a huge dark cave. The rocks and boulders outside the cave are covered with blood stains and all types of broken and shattered bones lie around. An unbearable stench comes from within the cave itself. The dark cave entrance looms to the east. The hills themselves lead towards the north, south, and west.",
      "lookText": "You stand directly before a huge dark cave.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "before",
        "the",
        "dark",
        "cave"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "mahn-tor-2312",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2316",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2319",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2314",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 103,
        "y": 16
      }
    },
    {
      "id": "mahn-tor-2318",
      "name": "The hills overlooking the shoreline",
      "description": "You stand on a barren section of hills that overlook a rocky shoreline. The stiff ocean wind has blown the rocks smooth here and you have to lean forward a bit to keep your balance. The salty sea air fills your nostrils and you notice signs of life in the rocky crags here. You can climb down towards the shore or head north into the hills themselves. The rocky summit you are standing leads east and west along the shoreline.",
      "lookText": "You stand on a barren section of hills that overlook a rocky shoreline.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "hills",
        "overlooking",
        "shoreline"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-cliff-harpy~2"
      ],
      "exits": [
        {
          "to": "mahn-tor-2314",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2319",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2317",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "mahn-tor-2321",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "The way leads down.",
          "easy": true
        }
      ],
      "map": {
        "x": 102,
        "y": 17
      }
    },
    {
      "id": "mahn-tor-2313",
      "name": "In the foothills",
      "description": "You are in a barren set of foothills. Looking around, all you see are dead plants and boulders. From the south, you get a whiff of salty air. Barren paths lead east, north, and south into more barren hills.",
      "lookText": "You are in a barren set of foothills.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "foothills"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2303~3"
      ],
      "exits": [
        {
          "to": "mahn-tor-2311",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2314",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2317",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        }
      ],
      "map": {
        "x": 101,
        "y": 16
      }
    },
    {
      "id": "mahn-tor-2335",
      "name": "Lost in the Mist",
      "description": "Cold marsh mud sucks at your boots beneath a blinding shroud of white mist. Faint, mocking whispers drift from nowhere in particular. Dim tracks fade into the mist north, east, south, and west.",
      "lookText": "Cold marsh mud sucks at your boots beneath a blinding shroud of white mist.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "lost",
        "the",
        "mist"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-mist-matron"
      ],
      "exits": [
        {
          "to": "mahn-tor-2332",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2333",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2337",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2331",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 108,
        "y": 14
      }
    },
    {
      "id": "mahn-tor-2316",
      "name": "Inside the horrid cave",
      "description": "The stench is overwhelming. You can hardly breathe as you enter the cave. Looking around, you realize that some bizarre and horrible creature uses this cave as a home. Skeletal remains lie all over. Several half-eaten corpses are rotting away slowly in the gloomy darkness. In the back of the cave, you see a large pile of rotting cloth, fur, and plant matter. Light and safety is towards the west.",
      "lookText": "The stench is overwhelming.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "inside",
        "the",
        "horrid",
        "cave"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2302"
      ],
      "exits": [
        {
          "to": "mahn-tor-2315",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        }
      ],
      "map": {
        "x": 104,
        "y": 16
      }
    },
    {
      "id": "mahn-tor-2319",
      "name": "The hills above the shoreline",
      "description": "You stand on a rocky summit overlooking a rough shoreline below. The sea wind blows hard across the rocks here and they have been worn smooth with time. Looking around, you notice that you can safely climb down towards the shore. The hills themselves stretch towards the north. The rough summit you stand upon leads west along the shoreline. To the east a cold moorland track drops away into the mist, toward the heather hills and black bogs of Trollmoore.",
      "lookText": "You stand on a rocky summit overlooking a rough shoreline below.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "hills",
        "above",
        "shoreline"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2303~4"
      ],
      "exits": [
        {
          "to": "trollmoore-verge",
          "label": "east",
          "keywords": ["east", "moor", "trollmoore", "heather"],
          "description": "A cold moorland track runs east toward the rolling heather hills and black bogs of Trollmoore. Levels 21 to 26."
        },
        {
          "to": "mahn-tor-2315",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2318",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "mahn-tor-2322",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "A path climbs down to the rocky shore.",
          "easy": true
        }
      ],
      "map": {
        "x": 103,
        "y": 17
      }
    },
    {
      "id": "mahn-tor-2317",
      "name": "The hills overlooking the shore",
      "description": "Standing at the edge of the foothills, you are able to look down upon a rocky shoreline and a vast ocean beyond. Sea birds have made their nests here in the rocks and you are heartened by the presence of life here. The hills themselves are to the north, and the ridge leads east along the shoreline. A path climbs down to the shore.",
      "lookText": "Standing at the edge of the foothills, you are able to look down upon a rocky shoreline and a vast ocean beyond.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "the",
        "hills",
        "overlooking",
        "shore"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-cliff-harpy"
      ],
      "exits": [
        {
          "to": "mahn-tor-2313",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2318",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The way leads east."
        },
        {
          "to": "mahn-tor-2320",
          "label": "down",
          "keywords": [
            "down"
          ],
          "description": "A path climbs down to the rocky shore.",
          "easy": true
        }
      ],
      "map": {
        "x": 101,
        "y": 17
      }
    },
    {
      "id": "mahn-tor-2321",
      "name": "The rocky shoreline",
      "description": "You are on a rocky shore that borders a vast sea. A stiff wind blows here and whistles among the rocks. A small altar stands at the water's edge to the south, and it is glowing blue. The shore runs east and west, and a path climbs up into the hills.",
      "lookText": "You are on a rocky shore that borders a vast sea.",
      "ambience": "Cold salt spray blows in off the sea.",
      "keywords": [
        "the",
        "rocky",
        "shoreline"
      ],
      "objects": [],
      "mobs": [],
      "exits": [
        {
          "to": "mahn-tor-2318",
          "label": "up",
          "keywords": [
            "up"
          ],
          "description": "The way leads up.",
          "easy": true
        },
        {
          "to": "mahn-tor-2322",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The shore runs east."
        },
        {
          "to": "mahn-tor-2324",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "An altar glows blue to the south."
        },
        {
          "to": "mahn-tor-2320",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The shore runs west."
        }
      ],
      "map": {
        "x": 102,
        "y": 18
      }
    },
    {
      "id": "mahn-tor-2332",
      "name": "Lost in the Mist",
      "description": "Swirling mountain mist blots out every landmark until sky and ground blur into grey. Quiet giggles echo through the damp air. Faint trails run north, east and south.",
      "lookText": "Swirling mountain mist blots out every landmark until sky and ground blur into grey.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "lost",
        "the",
        "mist"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2305"
      ],
      "exits": [
        {
          "to": "mahn-tor-2337",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2335",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2334",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The mist is no thinner to the east."
        }
      ],
      "map": {
        "x": 108,
        "y": 13
      }
    },
    {
      "id": "mahn-tor-2333",
      "name": "Lost in the Mist",
      "description": "Thick, cold mist curls around your shoulders with a faint prickle of static, muffling every footstep. Dim tracks lead east and west.",
      "lookText": "Thick, cold mist curls around your shoulders with a faint prickle of static, muffling every footstep.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "lost",
        "the",
        "mist"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2305~2"
      ],
      "exits": [
        {
          "to": "mahn-tor-2335",
          "label": "west",
          "keywords": [
            "west"
          ],
          "description": "The way leads west."
        },
        {
          "to": "mahn-tor-2336",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "The mist goes on to the east."
        }
      ],
      "map": {
        "x": 109,
        "y": 14
      }
    },
    {
      "id": "mahn-tor-2337",
      "name": "Lost in the Mist",
      "description": "Dense mist coils ankle-deep over wet moss, swallowing the soft squelch of your boots. Pale tracks disappear north, east and south into the gloom.",
      "lookText": "Dense mist coils ankle-deep over wet moss, swallowing the soft squelch of your boots.",
      "ambience": "Cold mountain mist curls low over the frozen ground.",
      "keywords": [
        "lost",
        "the",
        "mist"
      ],
      "objects": [],
      "mobs": [
        "mahn-tor-2305~3"
      ],
      "exits": [
        {
          "to": "mahn-tor-2335",
          "label": "north",
          "keywords": [
            "north"
          ],
          "description": "The way leads north."
        },
        {
          "to": "mahn-tor-2332",
          "label": "south",
          "keywords": [
            "south"
          ],
          "description": "The way leads south."
        },
        {
          "to": "mahn-tor-2338",
          "label": "east",
          "keywords": [
            "east"
          ],
          "description": "Pale tracks lead east."
        }
      ],
      "map": {
        "x": 108,
        "y": 15
      }
    },
    ...mahnTorKeepRooms,
  ],
  "objects": mahnTorKeepObjects
};
