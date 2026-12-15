import type { ItemDefinition } from '../models/types';

/** Everything that can be carried and not worn. Miniatures are made from the monsters. */
export const items: ItemDefinition[] = [
  // The watchtower, and what a new character carries.
  {
    id: 'joker',
    name: 'Joker',
    shortName: 'joker',
    description: 'An unnumbered, unsuited card of slate-grey pasteboard. Burning it with jokerbind <item> binds a piece of gear to you alone.',
    keywords: ['joker', 'outcaste', 'card'],
    value: 10,
    weight: 0,
  },
  {
    id: 'coins',
    name: 'Cryptic Coins',
    shortName: 'cryptic coins',
    description:
      "These coins are cryptic. You can't tell what the metal is: shiny, tarnished and golden-silvery, with a coppery sheen. Some might even call them cryptocoins or cryptocurrency.",
    keywords: ['coins', 'coin', 'cryptic coins', 'cryptocoins', 'cryptocurrency', 'crypto', 'money'],
    value: 1,
    weight: 0,
  },
  {
    id: 'tinderbox',
    name: 'Tinderbox',
    shortName: 'tinderbox',
    description: 'Flint, steel and a little dry moss. Enough for a fire, if you are careful.',
    keywords: ['tinderbox', 'flint', 'fire', 'box'],
    value: 2,
    weight: 1,
  },
  {
    id: 'iron-key',
    name: 'Iron Key',
    shortName: 'key',
    description: 'A small iron key, cold and pitted. It looks older than the gatehouse door.',
    keywords: ['key', 'iron', 'gatehouse'],
    keyFor: ['wooden-door'],
    weight: 1,
  },
  {
    id: 'brass-key',
    name: 'Brass Key',
    shortName: 'brass key',
    description: 'A brass key, green at the edges, small enough to hide in a fist.',
    keywords: ['key', 'brass', 'small'],
    keyFor: ['strongbox'],
    weight: 1,
  },
  {
    id: 'silver-purse',
    name: 'Purse of Cryptic Coins',
    shortName: 'purse',
    description: 'A drawstring purse, heavy with coins someone meant to come back for.',
    keywords: ['purse', 'coins', 'coin', 'money', 'crypto'],
    weight: 2,
    value: 25,
    coins: 25,
  },
  {
    id: 'journal-page',
    name: 'Torn Journal Page',
    shortName: 'page',
    description:
      '"Fourth night. The bell rang at three and no one was on the stair. I have stopped going up."',
    keywords: ['page', 'journal', 'note', 'paper', 'writing'],
    weight: 1,
    value: 5,
  },
  {
    id: 'sealed-letter',
    name: 'Sealed Letter',
    shortName: 'letter',
    description:
      'The seal is a tower. The letter is addressed to the Warden of the Watchtower, and it has never been opened.',
    keywords: ['letter', 'sealed', 'envelope', 'paper'],
    openText:
      'You break the wax. The tower splits in two and the letter unfolds, stiff with age.',
    readText:
      '"Warden — the bell rang at the third hour and no hand rang it. I have counted the stairs down twice and both times there were fewer than before. If I am not back by dawn, do not follow me. Burn this." The hand is a child\'s.',
    weight: 1,
  },

  // The graveyard.
  {
    id: 'grave-mould',
    name: 'Clot Of Grave Mould',
    shortName: 'mould',
    description: 'A fistful of grey mould scraped off something that used to be a person. It smells of wet cellars.',
    keywords: ['mould', 'mold', 'clot', 'grave'],
    weight: 1,
    value: 1,
  },
  {
    id: 'vulture-collar',
    name: "A Collar with a Name On It",
    shortName: 'collar',
    description: 'A leather collar of the size a person would wear. The brass tag reads WYSTAN HOLLOWAY. Someone may be asking after that name.',
    keywords: ['collar', 'leather collar', 'tag', 'name'],
  },
  {
    id: 'grave-coins',
    name: 'Grave Coins',
    shortName: 'coins',
    description: 'A few green coins, old enough that the faces on them have worn away.',
    keywords: ['coins', 'money', 'grave'],
    weight: 1,
    value: 6,
    coins: 6,
  },
  {
    id: 'chapel-candlestick',
    name: 'Chapel Candlestick',
    shortName: 'candlestick',
    description: 'A heavy brass candlestick, bent at the base where something gripped it too hard.',
    keywords: ['candlestick', 'brass', 'candle'],
    weight: 2,
    value: 12,
  },

  // Arachnos.
  {
    id: 'spider-silk',
    name: 'Coil Of Spider Silk',
    shortName: 'silk',
    description: 'A coil of silk, stronger than rope and lighter than it has any right to be.',
    keywords: ['silk', 'coil', 'web', 'rope'],
    weight: 1,
    value: 12,
  },
  {
    id: 'amber-egg',
    name: 'Amber Egg',
    shortName: 'egg',
    description: 'An amber egg, warm through the shell. It knocks softly when you carry it.',
    keywords: ['egg', 'amber', 'shell'],
    weight: 1,
    value: 45,
  },

  // Taken, each turns into its coins. What they hold goes with how deep they are found.
  {
    id: 'small-purse',
    name: 'Small Purse',
    shortName: 'small purse',
    description: 'A small purse, sewn shut. Somebody meant to open it on a better day.',
    keywords: ['small purse', 'purse', 'money'],
    weight: 2,
    value: 30,
    coins: 30,
  },
  {
    id: 'heavy-purse',
    name: 'Heavy Purse',
    shortName: 'heavy purse',
    description: 'A heavy purse with a lead seal. The coins in it have not been counted lately.',
    keywords: ['heavy purse', 'purse', 'money'],
    weight: 2,
    value: 90,
    coins: 90,
  },
  {
    id: 'fat-purse',
    name: 'Fat Purse',
    shortName: 'fat purse',
    description: 'A purse as fat as a goose, tied with a dead king’s ribbon.',
    keywords: ['fat purse', 'purse', 'money'],
    weight: 2,
    value: 200,
    coins: 200,
  },
  {
    id: 'royal-purse',
    name: 'Royal Purse',
    shortName: 'royal purse',
    description: 'A purse of black silk. It is heavier each time you pick it up, and you do not mind.',
    keywords: ['royal purse', 'purse', 'money'],
    weight: 2,
    value: 400,
    coins: 400,
  },
  {
    id: 'thin-draught',
    name: 'Thin Mending Draught',
    shortName: 'thin draught',
    description: 'It is mostly water, and the water is mostly hopeful. It closes wounds. A bottle holds one drink.',
    keywords: ['thin draught', 'thin mending draught', 'mending draught', 'draught', 'mending', 'potion'],
    weight: 1,
    level: 1,
    draught: { mends: true },
    drinks: 1,
    price: 10,
  },
  {
    id: 'plain-draught',
    name: 'Plain Mending Draught',
    shortName: 'plain draught',
    description: 'It is brown, and it smells of a kitchen where nobody is ill. It closes wounds. A bottle holds two drinks.',
    keywords: ['plain draught', 'plain mending draught', 'mending draught', 'draught', 'mending', 'potion'],
    weight: 1,
    level: 4,
    draught: { mends: true },
    drinks: 2,
    price: 28,
  },
  {
    id: 'good-draught',
    name: 'Good Mending Draught',
    shortName: 'good draught',
    description: 'There is a sprig of something in it that is still growing. It closes wounds. A bottle holds three drinks.',
    keywords: ['good draught', 'good mending draught', 'mending draught', 'draught', 'mending', 'potion'],
    weight: 1,
    level: 8,
    draught: { mends: true },
    drinks: 3,
    price: 52,
  },
  {
    id: 'strong-draught',
    name: 'Strong Mending Draught',
    shortName: 'strong draught',
    description: 'The cork has been tied down with wire. It closes wounds. A bottle holds five drinks.',
    keywords: ['strong draught', 'strong mending draught', 'mending draught', 'draught', 'mending', 'potion'],
    weight: 1,
    level: 12,
    draught: { mends: true },
    drinks: 5,
    price: 76,
  },
  {
    id: 'deep-draught',
    name: 'Deep Mending Draught',
    shortName: 'deep draught',
    description: 'You cannot see the bottom of the bottle, and you can see the bottom of the glass. It closes wounds. A bottle holds seven drinks.',
    keywords: ['deep draught', 'deep mending draught', 'mending draught', 'draught', 'mending', 'potion'],
    weight: 1,
    level: 16,
    draught: { mends: true },
    drinks: 7,
    price: 100,
  },
  {
    id: 'last-draught',
    name: 'Last Mending Draught',
    shortName: 'last draught',
    description: 'The label says ONE ONLY. It has been printed many times. It closes wounds. A bottle holds ten drinks.',
    keywords: ['last draught', 'last mending draught', 'mending draught', 'draught', 'mending', 'potion'],
    weight: 1,
    level: 20,
    draught: { mends: true },
    drinks: 10,
    price: 124,
  },
  {
    id: 'clear-draught',
    name: 'Thin Clear Draught',
    shortName: 'thin clear draught',
    description: 'A bottle with nothing in it, and it sloshes. It gives back spirit, even in the middle of a fight. A bottle holds one drink.',
    keywords: ['thin clear draught', 'clear draught', 'draught', 'clear', 'potion'],
    weight: 1,
    level: 1,
    draught: { spirit: 40 },
    drinks: 1,
    price: 40,
  },
  {
    id: 'plain-clear-draught',
    name: 'Plain Clear Draught',
    shortName: 'plain clear draught',
    description: 'It is clear, and colder than the room. It gives back spirit, even in the middle of a fight. A bottle holds two drinks.',
    keywords: ['plain clear draught', 'clear draught', 'draught', 'clear', 'potion'],
    weight: 1,
    level: 4,
    draught: { spirit: 40 },
    drinks: 2,
    price: 112,
  },
  {
    id: 'good-clear-draught',
    name: 'Good Clear Draught',
    shortName: 'good clear draught',
    description: 'It hums faintly if you hold it to your ear. It gives back spirit, even in the middle of a fight. A bottle holds three drinks.',
    keywords: ['good clear draught', 'clear draught', 'draught', 'clear', 'potion'],
    weight: 1,
    level: 8,
    draught: { spirit: 40 },
    drinks: 3,
    price: 208,
  },
  {
    id: 'strong-clear-draught',
    name: 'Strong Clear Draught',
    shortName: 'strong clear draught',
    description: 'The glass is thick, and the nothing inside is heavy. It gives back spirit, even in the middle of a fight. A bottle holds five drinks.',
    keywords: ['strong clear draught', 'clear draught', 'draught', 'clear', 'potion'],
    weight: 1,
    level: 12,
    draught: { spirit: 40 },
    drinks: 5,
    price: 304,
  },
  {
    id: 'deep-clear-draught',
    name: 'Deep Clear Draught',
    shortName: 'deep clear draught',
    description: 'Light bends around it, as if it were full of water. It is full of something. It gives back spirit, even in the middle of a fight. A bottle holds seven drinks.',
    keywords: ['deep clear draught', 'clear draught', 'draught', 'clear', 'potion'],
    weight: 1,
    level: 16,
    draught: { spirit: 40 },
    drinks: 7,
    price: 400,
  },
  {
    id: 'last-clear-draught',
    name: 'Last Clear Draught',
    shortName: 'last clear draught',
    description: 'The bottle is sealed with lead and a word nobody can read. It gives back spirit, even in the middle of a fight. A bottle holds ten drinks.',
    keywords: ['last clear draught', 'clear draught', 'draught', 'clear', 'potion'],
    weight: 1,
    level: 20,
    draught: { spirit: 40 },
    drinks: 10,
    price: 496,
  },
  {
    id: 'twin-draught',
    name: 'Thin Twin Draught',
    shortName: 'thin twin draught',
    description: 'Two colours in one bottle, which do not mix until you shake it. It gives back health and spirit both. A bottle holds one drink.',
    keywords: ['thin twin draught', 'twin draught', 'twin', 'draught', 'potion'],
    weight: 1,
    level: 1,
    draught: { spirit: 0, both: true },
    drinks: 1,
    price: 80,
  },
  {
    id: 'plain-twin-draught',
    name: 'Plain Twin Draught',
    shortName: 'plain twin draught',
    description: 'Two colours in one bottle, and a third where they touch. It gives back health and spirit both. A bottle holds two drinks.',
    keywords: ['plain twin draught', 'twin draught', 'twin', 'draught', 'potion'],
    weight: 1,
    level: 4,
    draught: { spirit: 0, both: true },
    drinks: 2,
    price: 224,
  },
  {
    id: 'good-twin-draught',
    name: 'Good Twin Draught',
    shortName: 'good twin draught',
    description: 'The two halves turn slowly round each other. It gives back health and spirit both. A bottle holds three drinks.',
    keywords: ['good twin draught', 'twin draught', 'twin', 'draught', 'potion'],
    weight: 1,
    level: 8,
    draught: { spirit: 0, both: true },
    drinks: 3,
    price: 416,
  },
  {
    id: 'strong-twin-draught',
    name: 'Strong Twin Draught',
    shortName: 'strong twin draught',
    description: 'An iron band holds the two halves apart. It gives back health and spirit both. A bottle holds five drinks.',
    keywords: ['strong twin draught', 'twin draught', 'twin', 'draught', 'potion'],
    weight: 1,
    level: 12,
    draught: { spirit: 0, both: true },
    drinks: 5,
    price: 608,
  },
  {
    id: 'deep-twin-draught',
    name: 'Deep Twin Draught',
    shortName: 'deep twin draught',
    description: 'Each half is darker than the other. It gives back health and spirit both. A bottle holds seven drinks.',
    keywords: ['deep twin draught', 'twin draught', 'twin', 'draught', 'potion'],
    weight: 1,
    level: 16,
    draught: { spirit: 0, both: true },
    drinks: 7,
    price: 800,
  },
  {
    id: 'last-twin-draught',
    name: 'Last Twin Draught',
    shortName: 'last twin draught',
    description: 'The two colours have given up and become one. They still taste of two. It gives back health and spirit both. A bottle holds ten drinks.',
    keywords: ['last twin draught', 'twin draught', 'twin', 'draught', 'potion'],
    weight: 1,
    level: 20,
    draught: { spirit: 0, both: true },
    drinks: 10,
    price: 992,
  },
  {
    id: 'loaf',
    name: 'Loaf of Bread',
    shortName: 'loaf',
    description: 'A round loaf with a crack across the top. You have seen that crack before. It is still warm.',
    keywords: ['loaf of bread', 'loaf', 'loaves', 'bread'],
    weight: 1,
    food: { times: 2, beats: 40 },
    price: 5,
  },
  {
    id: 'danish',
    name: 'Iced Danish',
    shortName: 'danish',
    description: 'It is sticky, and it is very good, and there is always one left on the tray.',
    keywords: ['iced danish', 'danish', 'danishes', 'pastry'],
    weight: 1,
    food: { times: 3, beats: 40 },
    price: 15,
  },

  // Gnome Village.
  {
    "id": "gnome-village-1511",
    "name": "A wicker basket",
    "shortName": "a wicker basket",
    "description": "A wicker basket sits here.",
    "keywords": [
      "basket",
      "wicker"
    ],
    "weight": 1,
    "value": 1444
  },
  {
    "id": "gnome-village-1514",
    "name": "A skiff",
    "shortName": "a skiff",
    "description": "A small skiff is here.",
    "keywords": [
      "skiff"
    ],
    "weight": 2,
    "value": 1465
  },
  {
    "id": "gnome-village-1500",
    "name": "A bloody key",
    "shortName": "a bloody key",
    "description": "A bloody key is stuck to the floor.",
    "keywords": [
      "key",
      "bloody"
    ],
    "weight": 1,
    "value": 1636
  },
  {
    "id": "gnome-village-1506",
    "name": "A bloody potion",
    "shortName": "a bloody potion",
    "description": "A bloody potion lies here.",
    "keywords": [
      "potion",
      "bloody"
    ],
    "weight": 2,
    "value": 1656
  },

  // Ylsrim.
  {
    "id": "ylsrim-stargate",
    "name": "Stargate",
    "shortName": "stargate",
    "description": "Stargate, worn from long use in these parts.",
    "keywords": [
      "stargate"
    ],
    "weight": 1,
    "value": 15
  },
  {
    "id": "ylsrim-cask",
    "name": "A wooden cask",
    "shortName": "a wooden cask",
    "description": "A large wooden cask for containing fluids.",
    "keywords": [
      "cask",
      "wooden"
    ],
    "weight": 1,
    "value": 15
  },

  // Blizzard Pass.
  {
    "id": "blizzard-pass-wintergreen",
    "name": "Wintergreen",
    "shortName": "wintergreen",
    "description": "As you examine the sprig of wintergreen, you break a leaf, releasing the delicious aroma of fresh mint.",
    "keywords": [
      "wintergreen"
    ],
    "weight": 2,
    "value": 30
  },

  // Under Blizzard Pass.
  {
    "id": "blizzard-halls-silver-key",
    "name": "A Small Silver Key",
    "shortName": "silver key",
    "description": "A small silver key from the robing room. The wards are in the shape of an eye.",
    "keywords": [
      "silver key",
      "key",
      "silver"
    ],
    "weight": 1,
    "price": 10, "keyFor": [
      "blizzard-halls-lab-door",
      "blizzard-halls-cell-door"
    ]
  },
  {
    "id": "blizzard-halls-red-wand",
    "name": "A Long Red Wand",
    "shortName": "red wand",
    "description": "A long red wand, with a drawbridge of fire etched down one side of it, half open.",
    "keywords": [
      "red wand",
      "wand",
      "red",
      "key"
    ],
    "weight": 4,
    "price": 10, "keyFor": [
      "blizzard-halls-drawbridge"
    ]
  },

  // Elemental Canyon.
  {
    "id": "elemental-canyon-9224",
    "name": "A water jug",
    "shortName": "a water jug",
    "description": "A large but surprisingly light jug of water stands here.",
    "keywords": [
      "water",
      "jug"
    ],
    "weight": 1,
    "value": 1020
  },
  {
    "id": "elemental-canyon-9223",
    "name": "An energy scroll",
    "shortName": "an energy scroll",
    "description": "A scroll of energy replacement lies here.",
    "keywords": [
      "energy",
      "scroll"
    ],
    "weight": 1,
    "value": 3050
  },
  {
    "id": "elemental-canyon-9225",
    "name": "Magic dust",
    "shortName": "magic dust",
    "description": "A pile of dust of appearance has gathered here.",
    "keywords": [
      "dust"
    ],
    "weight": 1,
    "value": 201
  },

  // Redferne's Residence.
  {
    "id": "redfernes-residence-7910",
    "name": "A wooden chest",
    "shortName": "a wooden chest",
    "description": "A wooden chest stands in the corner.",
    "keywords": [
      "chest"
    ],
    "weight": 20,
    "value": 5
  },
  {
    "id": "redfernes-residence-7911",
    "name": "A small brass key",
    "shortName": "a small brass key",
    "description": "A small brass key lies here.",
    "keywords": [
      "key"
    ],
    "weight": 1,
    "value": 6011
  },

  // Tower of the Sorcerer.
  {
    "id": "sorcerer-tower-book",
    "name": "Book",
    "shortName": "book",
    "description": "The book details the preparation of a potion of magical strength recovery. Ingredients: Bat's Wing Toad's Foot Lizard's Claw Four Pints of Blood Eagle's Egg Stir well and leave to simmer for at least 10 minutes.",
    "keywords": [
      "book"
    ],
    "weight": 2,
    "value": 30
  },
  {
    "id": "sorcerer-tower-red-candle",
    "name": "Candle",
    "shortName": "candle",
    "description": "A red candle burns here, emitting a soft flickering flame.",
    "keywords": [
      "red",
      "candle"
    ],
    "weight": 1,
    "value": 20
  },
  {
    "id": "sorcerer-tower-blue-candle",
    "name": "Candle",
    "shortName": "candle",
    "description": "A blue candle burns here, emitting a soft flickering flame.",
    "keywords": [
      "blue",
      "candle"
    ],
    "weight": 1,
    "value": 20
  },
  {
    "id": "sorcerer-tower-green-candle",
    "name": "Candle",
    "shortName": "candle",
    "description": "A green candle burns here, emitting a soft flickering flame.",
    "keywords": [
      "green",
      "candle"
    ],
    "weight": 1,
    "value": 20
  },
  {
    "id": "sorcerer-tower-scroll",
    "name": "Scroll",
    "shortName": "scroll",
    "description": "The scroll reads: 'Read the words in the true light and be amazed as you take flight'.",
    "keywords": [
      "scroll"
    ],
    "weight": 1,
    "value": 20
  },
  {
    "id": "sorcerer-tower-coins",
    "name": "Coins",
    "shortName": "coins",
    "description": "The coins are very tarnished, but seem to be silver. They could be valuable.",
    "keywords": [
      "coins"
    ],
    "weight": 10,
    "value": 200,
    "coins": 200
  },
  {
    "id": "sorcerer-tower-staff",
    "name": "Staff",
    "shortName": "staff",
    "description": "You attempt to decipher the runes. They seem to be some kind of protective spell, maybe against other magical items.",
    "keywords": [
      "staff"
    ],
    "weight": 3,
    "value": 400
  },
  {
    "id": "sorcerer-tower-orb",
    "name": "Orb",
    "shortName": "orb",
    "description": "The orb is golden, and probably dates from the times of the good king Pippin.",
    "keywords": [
      "orb"
    ],
    "weight": 6,
    "value": 50
  },
  {
    "id": "sorcerer-tower-potion",
    "name": "Potion",
    "shortName": "potion",
    "description": "The potion has a small label on it that reads: 'Restore Strength'.",
    "keywords": [
      "potion"
    ],
    "weight": 2,
    "value": 250
  },

  // Saltreach.
  {
    id: 'sea-pearl',
    name: 'Grey Sea-Pearl',
    shortName: 'sea-pearl',
    description: 'A heavy, lustrous grey pearl pried from deep-water shells—merchants in Midgaard pay well for them.',
    keywords: ['pearl', 'sea-pearl', 'grey pearl'],
    weight: 1,
    value: 45,
  },

  // Keep of Mahn-Tor: the gates, the eight masters, and the royal chambers.
  {
    "id": "mahn-tor-2350",
    "name": "The Keep Key",
    "shortName": "keep key",
    "description": "A plain iron key, stiff with frost, from the chain around the Gatekeeper's neck.",
    "keywords": [
      "key",
      "keep key",
      "iron key"
    ],
    "weight": 1,
    "price": 10, "keyFor": [
      "mahn-tor-keep-gates"
    ]
  },
  {
    "id": "mahn-tor-2382",
    "name": "A Ring of Coloured Keys",
    "shortName": "key ring",
    "description": "Eight small keys on an iron ring: red, black, white, brown, yellow, maroon, green and grey.",
    "keywords": [
      "key",
      "keys",
      "key ring",
      "ring of keys",
      "coloured keys"
    ],
    "weight": 1,
    "price": 10, "keyFor": [
      "mahn-tor-red-door",
      "mahn-tor-yellow-door",
      "mahn-tor-black-door",
      "mahn-tor-maroon-door",
      "mahn-tor-white-door",
      "mahn-tor-green-door",
      "mahn-tor-brown-door",
      "mahn-tor-grey-door"
    ]
  },
  {
    "id": "mahn-tor-2359",
    "name": "A Runed Key",
    "shortName": "runed key",
    "description": "A small stone key, cut all over with runes that match nothing you can read.",
    "keywords": [
      "key",
      "runed key",
      "runes",
      "stone key"
    ],
    "weight": 1,
    "price": 10, "keyFor": [
      "mahn-tor-stone-door"
    ]
  },

  // Frostpeak Citadel checkpoint keys (mandatory to unlock the 3 giant fortress gates).
  {
    id: 'frostpeak-gate-key',
    name: 'Giant Iron Gatehouse Key',
    shortName: 'gatehouse key',
    description: 'A forearm-long iron key pried from Gate-Captain Skaldor, forged for the Outer Portcullis of Frostpeak Citadel.',
    keywords: ['key', 'gatehouse key', 'gate key', 'iron key'],
    weight: 3,
    keyFor: ['frostpeak-outer-portcullis'],
  },
  {
    id: 'frostpeak-barracks-key',
    name: 'Jarl’s Bastion Key',
    shortName: 'bastion key',
    description: 'A frost-rimmed bronze key taken from Barracks-Jarl Hrimnir, fitting the heavy Inner Bastion Gate.',
    keywords: ['key', 'bastion key', 'barracks key', 'bronze key'],
    weight: 3,
    keyFor: ['frostpeak-inner-gate'],
  },
  {
    id: 'frostpeak-warden-key',
    name: 'Warden’s Spire Key',
    shortName: 'spire key',
    description: 'A jagged black-iron key carried by Jailer-Giant Varg, unlocking the iron doors to the Execution Spire.',
    keywords: ['key', 'spire key', 'warden key', 'jailer key'],
    weight: 3,
    keyFor: ['frostpeak-throne-door'],
  },
];
