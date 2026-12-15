/** The zone quests of the area design documents. `kill` names monster kinds, `seen` names things to examine. */
export interface QuestStage {
  text: string;
  kill?: string[];
  seen?: string[];
  /** So much worth of kills, each kind worth what is named. */
  points?: { need: number; worth: Record<string, number> };
}

export interface Quest {
  id: string;
  name: string;
  /** The area's title, and the level it is meant for. */
  area: string;
  level: number;
  /** Who asks, in one sentence. */
  giver: string;
  stages: QuestStage[];
  /** Kinds that must still be alive when it is paid, quests that taking this one closes, and one to finish first. */
  spare?: string[];
  excludes?: string[];
  after?: string;
  /** `gear` is the level of a rare piece given with it. */
  reward: { xp: number; coins: number; gear?: number };
}

export const quests: Quest[] = [
  {
    id: 'calibration-run', name: 'Calibration Run', area: 'Calibration Wing 10023', level: 1, giver: 'The wing itself: whatever leaked into it has to be caught again.',
    stages: [
      { text: 'Recapture the leaked vermin: pillbug, roach, centipede, mite and beetle.', kill: ['pillbug', 'cave-roach', 'cave-centipede', 'velvet-mite', 'stag-beetle'] },
      { text: 'Put down the vinegaroon in the vault.', kill: ['vinegaroon'] },
    ],
    reward: { xp: 100, coins: 0 },
  },
  {
    "area": "Midgaard",
    "id": "first-form",
    "name": "First Form",
    "level": 2,
    "giver": "Sergeant Brannoc wants to see your stance, in the training yard.",
    "stages": [
      {
        "text": "Beat the straw dummy and a Watch Recruit in the yard.",
        "kill": [
          "straw-dummy",
          "watch-recruit"
        ]
      },
      {
        "text": "Beat the Shieldbearer and the Pikeman in the barracks.",
        "kill": [
          "watch-shieldbearer",
          "watch-pikeman"
        ]
      },
      {
        "text": "Clear the animal pen and the grain store.",
        "kill": [
          "angry-goose",
          "stray-dog",
          "grain-rat",
          "barley-beetle"
        ]
      }
    ],
    "reward": {
      "xp": 45,
      "coins": 30,
      "gear": 2
    }
  },
  {
    "area": "Haon-Dor",
    "id": "duplicate-woodcutter",
    "name": "The Duplicate Woodcutter",
    "level": 5,
    "giver": "Guard Osric, at the West Gate, has counted four woodcutters who are one man.",
    "stages": [
      {
        "text": "Put down the Stranger Woodcutter in the forest clearing.",
        "kill": [
          "stranger-woodcutter"
        ]
      },
      {
        "text": "Kill the brown bear in its cave.",
        "kill": [
          "brown-bear"
        ]
      }
    ],
    "reward": {
      "xp": 160,
      "coins": 80,
      "gear": 6
    }
  },
  {
    "area": "Saltreach",
    "id": "twelve-scales",
    "name": "Twelve Scales for the Sea-Wall",
    "level": 6,
    "giver": "Maren the Net-Mender, on the village green, wants twelve pale scales from the raiders.",
    "stages": [
      {
        "text": "Cut twelve pale scales from the raiders.",
        "points": {
          "need": 12,
          "worth": {
            "kelp-stalker": 1,
            "salt-crawler": 1,
            "reef-reaver": 2,
            "foam-hag": 2,
            "skerry-gulper": 2,
            "tide-leech": 2
          }
        }
      }
    ],
    "reward": {
      "xp": 120,
      "coins": 60,
      "gear": 7
    }
  },
  {
    "area": "Saltreach",
    "id": "maw-beneath-the-arch",
    "name": "The Maw Beneath the Arch",
    "level": 8,
    "giver": "Maren asks this once the scales are in.",
    "after": "twelve-scales",
    "stages": [
      {
        "text": "Kill the Brine-Maw under the sunken sea-arch.",
        "kill": [
          "brine-maw"
        ]
      }
    ],
    "reward": {
      "xp": 200,
      "coins": 100,
      "gear": 8
    }
  },
  {
    "area": "the sewers",
    "id": "blank-valve",
    "name": "The Blank Valve",
    "level": 9,
    "giver": "Moss the Gleaner at the dump, or Edda at the Grubby Inn, wants to know what the blank wheel shuts off.",
    "stages": [
      {
        "text": "Defeat the Valve-Keeper and examine the Wall of Valves.",
        "kill": [
          "valve-keeper"
        ],
        "seen": [
          "brass-valves"
        ]
      }
    ],
    "reward": {
      "xp": 220,
      "coins": 110,
      "gear": 10
    }
  },
  {
    "area": "The Western Marches",
    "id": "nine-pegs",
    "name": "The Nine Pegs and the Brood",
    "level": 4,
    "giver": "Edda in the Grubby Inn, or the ledger in the Vigil Alcove.",
    "stages": [
      {
        "text": "Read the Wardens' Vigil Ledger and defeat the Hollow Bell-Warden in the belfry.",
        "seen": [
          "vigil-ledger"
        ],
        "kill": [
          "hollow-bell-warden"
        ]
      },
      {
        "text": "Clear the ghoul from the chapel.",
        "kill": [
          "ghoul"
        ]
      },
      {
        "text": "Slay the Queen Spider in the web-lair.",
        "kill": [
          "queen-spider"
        ]
      }
    ],
    "reward": {
      "xp": 150,
      "coins": 75,
      "gear": 5
    }
  },
  {
    "area": "The Plains and Miden'Nir",
    "id": "who-taught-them",
    "name": "Who Taught Them to March?",
    "level": 7,
    "giver": "Guard Maerwyn, at the East Gate, says the goblins have started keeping step.",
    "stages": [
      {
        "text": "Silence the drummer in the Beating Clear.",
        "kill": [
          "goblin-drummer"
        ]
      },
      {
        "text": "Hunt the Dark Horseman.",
        "kill": [
          "dark-horseman"
        ]
      },
      {
        "text": "Kill the Goblin Warlord and read the map in the headquarters.",
        "kill": [
          "goblin-warlord"
        ],
        "seen": [
          "goblin-map"
        ]
      }
    ],
    "reward": {
      "xp": 200,
      "coins": 100,
      "gear": 8
    }
  },
  {
    "area": "Gnome Village",
    "id": "seal-the-shaft",
    "name": "Seal the Shaft",
    "level": 7,
    "giver": "Chief Tinker Pipwick wants the shaft bricked up.",
    "spare": [
      "chief-tinker-pipwick"
    ],
    "excludes": [
      "harvest-the-shaft"
    ],
    "stages": [
      {
        "text": "Clear the meadow of the Mouse-King.",
        "kill": [
          "mouse-king"
        ]
      },
      {
        "text": "Break the Bore-Golem, leaving Pipwick alive.",
        "kill": [
          "corrupted-bore-golem"
        ]
      }
    ],
    "reward": {
      "xp": 200,
      "coins": 100,
      "gear": 8
    }
  },
  {
    "area": "Gnome Village",
    "id": "harvest-the-shaft",
    "name": "Harvest the Core",
    "level": 7,
    "giver": "Master Scientist Grimbottle wants what is inside the Bore-Golem.",
    "excludes": [
      "seal-the-shaft"
    ],
    "stages": [
      {
        "text": "Put Pipwick down in the chief's hall.",
        "kill": [
          "chief-tinker-pipwick"
        ]
      },
      {
        "text": "Break the Bore-Golem and take its core.",
        "kill": [
          "corrupted-bore-golem"
        ]
      }
    ],
    "reward": {
      "xp": 200,
      "coins": 110,
      "gear": 8
    }
  },
  {
    "area": "Ylsrim",
    "id": "sand-pit-trials",
    "name": "The Sand-Pit Trials",
    "level": 9,
    "giver": "Roshd Burlyneck signs fighters in at the Hall of Fighters.",
    "stages": [
      {
        "text": "Round one: Kael and the cutthroats, in the sand-pit.",
        "kill": [
          "kael",
          "desert-cutthroat"
        ]
      },
      {
        "text": "Round two: Bramm the Brass-Ox and the pikemen.",
        "kill": [
          "bramm",
          "pit-pikeman"
        ]
      },
      {
        "text": "Round three: Zahara and the kiln-guard.",
        "kill": [
          "zahara",
          "kiln-guard"
        ]
      },
      {
        "text": "The championship: Master Hadrun and the disciples.",
        "kill": [
          "ylsrim-segata",
          "dojo-disciple"
        ]
      }
    ],
    "reward": {
      "xp": 220,
      "coins": 160,
      "gear": 9
    }
  },
  {
    "area": "Blizzard Pass",
    "id": "sudden-thaw",
    "name": "The Sudden Thaw",
    "level": 11,
    "giver": "Surveyor Halv, at the Snow Temple, wants the breach sealed.",
    "stages": [
      {
        "text": "Look over Halv's ice pick and the silver talisman in the temple under the ice.",
        "seen": [
          "blizzard-pass-snow-temple-pick",
          "blizzard-pass-elemental-talisman"
        ]
      },
      {
        "text": "Break the anchors: the wraith at the gate and Seamas at the stream.",
        "kill": [
          "frost-wraith",
          "blizzard-pass-seamas"
        ]
      },
      {
        "text": "Defeat the Rime-Bound Archon.",
        "kill": [
          "rime-archon"
        ]
      }
    ],
    "reward": {
      "xp": 260,
      "coins": 130,
      "gear": 12
    }
  },
  {
    "area": "Under Blizzard Pass",
    "id": "nobody-told-them",
    "name": "Nobody Told Them",
    "level": 14,
    "giver": "Mortimer, at the training center by the Woodside Store, taught most of the guardsmen who are still standing guard in the mountain.",
    "stages": [
      {
        "text": "Climb in at the cliff window, and relieve a zombie guardsman of his duty.",
        "kill": [
          "blizzard-halls-zombie-guard"
        ]
      },
      {
        "text": "Defeat the Library Guardian, who does not know that the books are gone.",
        "kill": [
          "blizzard-halls-figure"
        ]
      }
    ],
    "reward": {
      "xp": 320,
      "coins": 160,
      "gear": 14
    }
  },
  {
    "area": "Under Blizzard Pass",
    "id": "the-last-acolyte",
    "name": "The Last Acolyte",
    "level": 16,
    "after": "nobody-told-them",
    "giver": "Mortimer wants somebody to go and tell Riatha that school is over.",
    "stages": [
      {
        "text": "Find the red wand in the old laboratory.",
        "seen": [
          "blizzard-halls-red-wand"
        ]
      },
      {
        "text": "Cross the drawbridge, and defeat Riatha the Acolyte in her temple.",
        "kill": [
          "blizzard-halls-riatha"
        ]
      }
    ],
    "reward": {
      "xp": 380,
      "coins": 190,
      "gear": 16
    }
  },
  {
    "area": "The Orc Enclave",
    "id": "broken-packets",
    "name": "Broken Packets in the Enclave",
    "level": 11,
    "giver": "Crossing the orc barrier begins it.",
    "stages": [
      {
        "text": "Defeat the Orc Chief in the western cave.",
        "kill": [
          "orc-chief"
        ]
      },
      {
        "text": "Defeat Elstar the Unmaker and examine Elstar's desk.",
        "kill": [
          "elstar"
        ],
        "seen": [
          "study-desk"
        ]
      }
    ],
    "reward": {
      "xp": 280,
      "coins": 140,
      "gear": 12
    }
  },
  {
    "area": "Elemental Canyon",
    "id": "four-leylines",
    "name": "Shatter the Four Leylines",
    "level": 13,
    "giver": "The elixir vendor at the tombs says to cut the lines before facing what they feed.",
    "stages": [
      {
        "text": "Defeat the Blue Flame, the Alchemist, the Magneto and the Tempest Guardian.",
        "kill": [
          "elemental-canyon-9226",
          "elemental-canyon-9234",
          "elemental-canyon-9227",
          "elemental-canyon-9204"
        ]
      },
      {
        "text": "Defeat the Elemental Dragon in its caldera.",
        "kill": [
          "elemental-dragon"
        ]
      }
    ],
    "reward": {
      "xp": 320,
      "coins": 160,
      "gear": 14
    }
  },
  {
    "area": "Elemental Canyon",
    "id": "the-five-rulers",
    "name": "The Five Rulers",
    "level": 15,
    "after": "four-leylines",
    "giver": "The elixir vendor says that with the dragon gone, the five rulers have started to argue about who gets the canyon.",
    "stages": [
      {
        "text": "Defeat the Earth Ruler under the caves, and the Water Ruler under the bay.",
        "kill": [
          "elemental-canyon-9208",
          "elemental-canyon-9212"
        ]
      },
      {
        "text": "Defeat the Fire Ruler beyond the burning gardens.",
        "kill": [
          "elemental-canyon-9209"
        ]
      },
      {
        "text": "Defeat the Lightning Ruler above the playground, and the Air Ruler behind the door in the sky.",
        "kill": [
          "elemental-canyon-9211",
          "elemental-canyon-9210"
        ]
      }
    ],
    "reward": {
      "xp": 370,
      "coins": 180,
      "gear": 15
    }
  },
  {
    "area": "Redferne's Residence",
    "id": "last-guests",
    "name": "The Host's Last Guests",
    "level": 15,
    "giver": "The Grand Knight at the door says nobody who went in to dine has come out.",
    "stages": [
      {
        "text": "Put down the Thing in the Pen.",
        "kill": [
          "redferne-pen-thing"
        ]
      },
      {
        "text": "Refuse Redferne the Host, in his bedroom at the top of the stairs.",
        "kill": [
          "redferne-host"
        ]
      }
    ],
    "reward": {
      "xp": 340,
      "coins": 170,
      "gear": 15
    }
  },
  {
    "area": "Tower of the Sorcerer",
    "id": "hum-in-the-spire",
    "name": "The Hum in the Spire",
    "level": 17,
    "giver": "The dwarves at the mountain gate want the hum in the black tower stopped before it cracks their forges.",
    "stages": [
      {
        "text": "Defeat the Wraith the sorcerer keeps.",
        "kill": [
          "sorcerer-tower-wraith"
        ]
      },
      {
        "text": "Defeat Shazareth in his room at the top of the tower.",
        "kill": [
          "sorcerer-tower-shazareth"
        ]
      }
    ],
    "reward": {
      "xp": 380,
      "coins": 190,
      "gear": 17
    }
  },
  {
    "area": "Keep of Mahn-Tor",
    "id": "bones-in-the-lodge",
    "name": "Bones in the Lodge",
    "level": 23,
    "after": "the-bloody-crossing",
    "giver": "The Dark Ethereal Knight saw the dead dragged away from the crossing, east into the swamp. The ogres have them.",
    "stages": [
      {
        "text": "Defeat the Ogre Shaman in the lodge of the ogre village.",
        "kill": [
          "mahn-tor-2310"
        ]
      },
      {
        "text": "Defeat the Ogre Chieftain in his room behind it.",
        "kill": [
          "mahn-tor-2311"
        ]
      }
    ],
    "reward": {
      "xp": 520,
      "coins": 260,
      "gear": 23
    }
  },
  {
    "area": "Keep of Mahn-Tor",
    "id": "the-horned-keep",
    "name": "The Horned Keep",
    "level": 30,
    "after": "the-bloody-crossing",
    "giver": "The Dark Ethereal Knight died on the road to the Keep of Mahn-Tor, and asks you to finish the journey.",
    "stages": [
      {
        "text": "Defeat the Minotaur Gatekeeper, and open the keep.",
        "kill": [
          "mahn-tor-2318"
        ]
      },
      {
        "text": "Find the way behind the golden throne, and defeat the elite guard.",
        "kill": [
          "mahn-tor-2321"
        ]
      },
      {
        "text": "Defeat Mahn-Tor in the royal chambers.",
        "kill": [
          "mahn-tor-2333"
        ]
      }
    ],
    "reward": {
      "xp": 700,
      "coins": 350,
      "gear": 30
    }
  },
  {
    "area": "Keep of Mahn-Tor",
    "id": "eight-painted-doors",
    "name": "Eight Painted Doors",
    "level": 29,
    "giver": "Orla, at the Inn of the Broken Horn, says five of the eight masters have never lost a fight, and that it has not been good for them.",
    "stages": [
      {
        "text": "Defeat the Ring-Keeper at the guard post for his keys.",
        "kill": [
          "mahn-tor-2324"
        ]
      },
      {
        "text": "Defeat Gorak, Darkoth, Amyrok, Belrak and Dorgar behind their painted doors.",
        "kill": [
          "mahn-tor-2325",
          "mahn-tor-2326",
          "mahn-tor-2328",
          "mahn-tor-2331",
          "mahn-tor-2332"
        ]
      }
    ],
    "reward": {
      "xp": 660,
      "coins": 330,
      "gear": 29
    }
  },
  {
    "area": "Keep of Mahn-Tor",
    "id": "the-bloody-crossing",
    "name": "The Bloody Crossing",
    "level": 19,
    "giver": "The Dark Ethereal Knight cannot leave the crossing where his company died. Something in the mist is wearing one of their faces.",
    "stages": [
      {
        "text": "Defeat the Cave Dweller and the Mist Matron.",
        "kill": [
          "mahn-tor-2302",
          "mahn-tor-mist-matron"
        ]
      },
      {
        "text": "Find the far side of the mist, and defeat the Swamp Wraith there.",
        "kill": [
          "mahn-tor-2306"
        ]
      }
    ],
    "reward": {
      "xp": 420,
      "coins": 210,
      "gear": 19
    }
  },
  {
    "area": "Gothic Temple",
    "id": "bring-back-the-winter",
    "name": "Bring Back the Winter",
    "level": 20,
    "giver": "Warden Corvin, on the chasm ledge, is turning to stone and would like it to have been worth it.",
    "stages": [
      {
        "text": "Learn what the serpents fear: read the bronze plaque in the porch and the chained bestiary in the scriptorium.",
        "seen": [
          "bronze-plaque",
          "chained-bestiary"
        ]
      },
      {
        "text": "Find what the monks kept cold, past the frost in the cloister.",
        "seen": [
          "winter-heart"
        ]
      },
      {
        "text": "Defeat the Gorgon Abbess in the choir and the Brood Warden in the hatchery.",
        "kill": [
          "gorgon-abbess",
          "naga-brood-warden"
        ]
      },
      {
        "text": "End the Gorgon Queen in her sanctum, and let the winter back in.",
        "kill": [
          "gorgon-queen"
        ]
      }
    ],
    "reward": {
      "xp": 460,
      "coins": 230,
      "gear": 21
    }
  }
];
