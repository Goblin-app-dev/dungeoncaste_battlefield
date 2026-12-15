import type { GameObject } from '../models/types';

type Person = Omit<GameObject, 'kind' | 'fixed' | 'actions'>;

/** Nobody here can be fought, taken or pushed. A room names them in its `objects`, like anything else in it. */
const person = (source: Person): GameObject => ({
  actions: ['examine', 'listen'],
  kind: 'npc',
  fixed: true,
  ...source,
});

/**
 * Everyone who belongs to a place and can be talked to. `topics` is what they know: one line each, told
 * by ASK and by the buttons on their card. What they say about the rules must stay true, so it gives no numbers.
 */
export const people: GameObject[] = [
  person({
    id: 'surveyor-bram',
    name: 'Surveyor Bram',
    shortName: 'bram',
    shortLook: 'A surveyor sits by the stove with a lantern turned low. They check the roof timbers before they check you.',
    description:
      'A surveyor in a stiff canvas coat, chalk on both hands and a lantern turned low beside them. Their maps of the drift are pinned down with rail spikes, and the eastern side of every one is blank. They have not decided whether that is because nobody has been there.',
    keywords: ['bram', 'surveyor'],
    greeting: '"Keep your lantern low and watch the floor timber—kobolds strung wire across half the east drift before we could shore it up."',
    topics: [
      {
        name: 'the order',
        keywords: ['order', 'closed', 'plate', 'plaque', '10023'],
        says: '"That brass plate on the hill trail? \'CLOSED BY ORDER // LOT 10023.\' Nobody in Midgaard signed it, and the dwarves on the far side never got word. Something\'s humming behind the end bulkhead."',
      },
      {
        name: 'the troll and the wurm',
        keywords: ['troll', 'wurm', 'worm', 'fire'],
        says: '"Carry oil or fire for the troll in the Great Cave—cut it without flame and it knits right back together. And if you\'re heading for the Tunnel Wurm at the eastern wall, check the powder niche south of the fire chamber first."',
      },
    ],
  }),
  person({
    id: 'scholar',
    name: 'The Scholar',
    shortName: 'scholar',
    shortLook: 'A thin scholar sits behind a table of cards, with ink to the elbows. They look at your purse, and then at you.',
    description:
      'A thin scholar with ink to the elbows. The cheeks are hollow and the eyes are sharp, and the cards on the table are squared to its edge. "Number cards, bought and sold. LIST shows what I have today, then BUY one or SELL me yours. Bring me five you do not need and I will TRADE FOR the very one you want, for a fee."',
    keywords: ['scholar', 'table', 'merchant', 'shop'],
    greeting: '"Number cards, bought and sold. Keep your thumbs off the corners—they log every crease."',
    topics: [
      {
        name: 'cards',
        keywords: ['card', 'deck', 'suits', 'suit'],
        says: '"Four suits—Wind, Water, Earth, Fire—and each one bends a different rule of this place. The dead carry them because the system drops whatever it can\'t file."',
      },
      {
        name: 'royal cards',
        keywords: ['royal', 'royals', 'jack', 'queen', 'king', 'court'],
        says: '"Jacks, Queens, Kings—you earn three locks at five, fifteen, and twenty-five, in any order you like. Only one Aura runs at a time until fifty, so pick your stance before you step through an arch. And no, I don\'t sell Royals; they were people before they were portraits."',
      },
      {
        name: 'the count',
        keywords: ['count', 'counting', 'number', 'numbers', '10023'],
        says: '"I\'m counting how many builds this square has survived. Ten thousand and twenty-three when you walked up the steps. Please don\'t interrupt."',
      },
    ],
    shop: { cards: true },
    responses: { listen: 'The scholar is counting under their breath, and has reached a number you do not know.' },
  }),
  person({
    id: 'priest',
    name: 'Mother Ashlin',
    shortName: 'ashlin',
    shortLook: 'An old priest in a plain grey robe is wiping the altar with a cloth. The cloth comes away clean every time.',
    description:
      'An old priest in a plain grey robe is wiping the altar with a cloth. The cloth comes away clean every time. She has burns on both hands, long healed, in the pattern of a grate. She does not look at the statue, and she stands so that it cannot see her face.',
    keywords: ['ashlin', 'mother ashlin', 'mother', 'priest', 'priestess', 'cleric'],
    greeting: '"You have the look of someone who just walked out of the Wing—or woke up cold in the fountain."',
    topics: [
      {
        name: 'miniatures',
        keywords: ['miniature', 'offering', 'box', 'experience', 'offerings'],
        says: '"Whatever you collapse leaves a hard little likeness of its leaked code. Set it in the cradle and let the glass read it—it\'ll pull the leaked code out for Experience. Never try to swallow one—that\'s old superstition, and the machine knows the difference."',
      },
      {
        name: 'death',
        keywords: ['die', 'dying', 'dead', 'dies', 'waking'],
        says: '"If you fall out there, you\'ll wake by the fountain with your pulse reset and your pack waiting where you dropped. I\'ve watched it ten thousand times. Nobody remembers the half-second in between."',
      },
      {
        name: 'the fountain',
        keywords: ['fountain', 'rest', 'resting', 'healing', 'heal', 'water'],
        says: '"Rest, and your wounds close a little with every beat. Rest by the fountain and they close twice as fast. The water was here before the city. The city was drawn around it."',
      },
      {
        name: 'the hum',
        keywords: ['hum', 'humming', 'noise', 'sound'],
        says: '"You hear the floor humming too? Good. Most of the city tunes it out. It stopped once for half a breath—and when it came back, the terminal in the square was two feet to the left."',
      },
    ],
    responses: { listen: 'She is praying, very quietly, for the thing under the altar to stay asleep.' },
  }),
  person({
    id: 'mapmaker',
    name: 'Corvane the Mapmaker',
    shortName: 'corvane',
    shortLook: 'Somebody in a patched green coat has covered a table with maps. Every one is of the same country, and no two agree.',
    description:
      'Somebody in a patched green coat has covered a table with maps. Every one is of the same country, and no two agree. They have a pen behind each ear and a third in their hand. The newest map has wet ink, and a small cross where you are standing.',
    keywords: ['corvane', 'mapmaker', 'maps', 'map', 'cartographer'],
    greeting: '"Sit, and keep your elbows off the coastline—the ink\'s still wet. Where are you headed?"',
    topics: [
      {
        name: 'near roads',
        keywords: ['near', 'watchtower', 'graveyard', 'arachnos', 'haon-dor', 'forest', 'road', 'roads'],
        says: '"Drill with Brannoc\'s Watch south of the market first, then take the West Road to the Watchtower or the Ring arches for Graveyard and Arachnos up to level six. After that: Miden\'Nir at five, Sewers at seven, Orcs at nine, Mines at eleven, Dwarves at thirteen, Thalos at fifteen, Deepcity at seventeen."',
      },
      {
        name: 'middle roads',
        keywords: ['middle', "miden'nir", 'midennir', 'goblins', 'sewers', 'sewer', 'orcs', 'orc'],
        says: '"From your fifth level, take the east gate to the goblins of Miden\'Nir. From your seventh, the sewers, down the grate in the dump. Beyond the goblins the orcs have dug in, and I would want nine levels for that."',
      },
      {
        name: 'far roads',
        keywords: ['far', 'mines', 'mine', 'moria', 'dwarves', 'dwarven', 'thalos', 'drow', 'deep'],
        says: '"The old mines, from your eleventh level. Under them the dwarves, from your thirteenth. East over the desert is dead Thalos, from your fifteenth. And below Thalos there is a city that has never been on any map until this morning."',
      },
      {
        name: 'the maps',
        keywords: ['maps', 'change', 'changes', 'changed', 'wrong'],
        says: '"Every map on this table was accurate when I drew it. The sea used to be north, and Cuba wasn\'t a smoking annex. I went to sleep, woke up, and nobody else remembered the old shoreline."',
      },
    ],
    responses: { listen: 'Scratch, scratch. Then a pause, and the sound of something being crossed out.' },
  }),
  person({
    id: 'trainer',
    name: 'Sergeant Brannoc',
    shortName: 'brannoc',
    shortLook: 'A broad, grey soldier leans on a practice post with both arms folded. They have already decided how you will lose.',
    description:
      'A broad, grey soldier leans on a practice post with both arms folded. They have already decided how you will lose. One knee is bound in leather, and one ear is gone. The sand around their boots is the only sand in the yard that is not raked.',
    keywords: ['brannoc', 'sergeant', 'sergeant brannoc', 'trainer', 'soldier'],
    greeting: '"Feet apart. No, wider. You just crawled out of 10023 with fresh Pip ink on your slate. This is the Midgaard City Watch garrison drill yard—step into the ring with my recruits and test that new steel before I decide how you\'re going to die."',
    topics: [
      {
        name: 'skills',
        keywords: ["skills","pip"],
        says: '"At Pip, you finally earn your first real trick—Cleave, Pierce, Bash, Parry, whatever fits your hands. Put them to work sparring against my Watch Shield-Bearers and Pikemen. Crack a kite shield with Cleave or slip past a spear with Parry before you try those stunts on the graveyard dead. And don\'t spend Spirit like water in the wrong fight, or you\'ll stand there swinging bare knuckles."',
      },
      {
        name: 'stats',
        keywords: ['stat', 'might', 'precision', 'agility', 'endurance', 'wits', 'resolve', 'points', 'train'],
        says: '"Might breaks guards and keeps you standing in a shove. Precision lands the blow, picks tumblers, and cracks armor once you\'re sharp enough. Agility keeps you off the floor and lets you cross the sand faster. Endurance packs bone and shrugs off bleed or poison. Wits reads the room, spots traps, and lands nasty hits. Resolve holds your Spirit deep and keeps your head clear. Neglect any one of them too far and the Yard\'s ledger marks you Broken—and half your work stops counting."',
      },
      {
        name: 'sizing up',
        keywords: ['consider', 'size', 'sizing', 'lore', 'difficulty', 'odds'],
        says: '"Heavy plate soaks blows; light blades let you carry two; polearms keep teeth off your chest. Half the good iron you pull off dead things comes wrapped in static until your Lore catches up—if you can\'t read it, take it north to the sage in Market Square and haggle the fee down."',
      },
      {
        name: 'stealth',
        keywords: ['sneak', 'hide', 'quiet', 'unseen', 'stealth'],
        says: '"Nothing in this yard swings first, which makes it good for learning quiet feet. Slip behind something dull or distracted and hit it from the blind side—an Ambush breaks its stride before it even turns around. Just don\'t try it on something watchful without checking the trail first."',
      },
      {
        name: 'gear',
        keywords: ['equipment', 'armor', 'armour', 'weapon', 'weapons', 'soak'],
        says: '"Heavy gear soaks a blow. Light gear helps you miss it. Nothing fits until you have the level for it. The first time you beat a thing you get what it was carrying, and after that you had better be lucky."',
      },
      {
        name: 'the sand',
        keywords: ['sand', 'rake', 'raked'],
        says: '"I don\'t rake it. Nobody rakes it. I stood by that post all night once to catch who was resetting the lines—and I only blinked. Just like my recruits: they take a thrashing, yield on the sand, and stand back up without a single bruise on their ribs. None of them ever transfer, graduate, or walk through that gate to market. Keep your head down, fill your miniatures, and don\'t ask what happens when they finally let you \'graduate\' at fifty."',
      },
    ],
    responses: { listen: '"Again," a flat voice says from nowhere at all, and the nearest practice post shudders as if a heavy blade just bit into it.' },
  }),
  person({
    id: 'weaponsmith',
    name: 'Ilse the Weaponsmith',
    shortName: 'ilse',
    shortLook: 'A young weaponsmith is looking down the edge of a blade with one eye shut. She has a burn for every sword in the room.',
    description:
      'A young weaponsmith is looking down the edge of a blade with one eye shut. She has a burn for every sword in the room. Her hair is tied up with wire, and her apron has stopped more than sparks. "LIST, then BUY. If you have a better one already, SELL me the other, and do not tell me where you got it."',
    keywords: ['ilse', 'weaponsmith', 'smith'],
    greeting: '"Keep the edge pointed down. What reach and weight are you looking for?"',
    topics: [
      {
        name: 'weapons',
        keywords: ['weapon', 'sword', 'blade', 'blades', 'swords'],
        says: '"Light blades if you\'re training Dual Wield, one-handers if you want a shield for Turtle, or reach and bows to keep teeth off your ribs. Mine are honest Common and Uncommon steel—what you pull off corpses comes wrapped in static until your Lore catches up."',
      },
      {
        name: 'the empty hook',
        keywords: ['hook', 'tag', 'empty hook', 'empty'],
        says: '"That hook? Made a blade for you months ago. Remembered your grip, your weight, everything. Funny thing is, you hadn\'t arrived yet."',
      },
    ],
    shop: { slots: ['weapon'] },
    responses: { listen: 'Three blows and a pause. She is not holding a hammer.' },
  }),
  person({
    id: 'armourer',
    name: 'Old Tam the Armourer',
    shortName: 'tam',
    shortLook: 'An old armourer with enormous forearms is beating a dent out of a helmet. The dent is in the shape of teeth.',
    description:
      'An old armourer with enormous forearms is beating a dent out of a helmet. The dent is in the shape of teeth. He has made more suits of armor in his life than you have ever seen. "LIST, and I will show you what will fit. BUY it, wear it, and come back and tell me where it broke."',
    keywords: ['tam', 'old tam', 'armourer', 'armorer'],
    greeting: '"Plate, mail, or leather—and shields built to take a Cleave without folding."',
    topics: [
      {
        name: 'armor',
        keywords: ['armour', 'soak', 'shield', 'helmet', 'plate', 'mail'],
        says: '"Heavy armor and shields soak physical blows, unless a Brute stacks sunder on you or a Pike pierces straight through. Keep your Endurance up and don\'t let one stat rot—nobody wants the Yard calling them Broken."',
      },
      {
        name: 'the teeth',
        keywords: ['teeth', 'dent', 'bite'],
        says: '"Arachnos? No. Spiders do not have molars. This came in from the orc diggings, and whatever did it was chewing slowly, the way you do when you are thinking."',
      },
    ],
    shop: { slots: ['shield', 'head', 'body', 'arms', 'legs', 'waist'] },
    responses: { listen: 'Tap, tap, tap. He stops, and one of the empty suits finishes the rhythm.' },
  }),
  person({
    id: 'outfitter',
    name: 'Pell the Outfitter',
    shortName: 'pell',
    shortLook: 'A tall storekeeper stands behind the counter with a slightly impatient look. They know where everything is, and that some of it has moved.',
    description:
      'A tall storekeeper stands behind the counter with a slightly impatient look. They know where everything is, and that some of it has moved. A tape measure hangs round their neck, and a bunch of keys that fit nothing in this shop. "Boots, gloves, rings, whatever goes on the end of you. LIST, BUY, VALUE, SELL. It is all on the note."',
    keywords: ['pell', 'outfitter', 'grocer', 'storekeeper', 'shopkeeper'],
    greeting: '"Draughts by the tier, packs by the strap, and a clean lens if your Lore isn\'t sharp enough to read what you looted."',
    topics: [
      {
        name: 'identify',
        keywords: ["identify","haggling"],
        says: '"Uncommon and Rare drops come off mobs scrambled—call it static. If your Lore can\'t crack it, lay it under my lens. Coin talks, and a sharp tongue with Haggling trims my fee."',
      },
      {
        name: 'small things',
        keywords: ['rings', 'ring', 'boots', 'gloves', 'trinkets', 'trinket', 'small'],
        says: '"Light things for quick people. A good pair of boots has saved more lives than any shield, because the people wearing them had already left."',
      },
      {
        name: 'draughts',
        keywords: ['draught', 'potion', 'potions', 'bottle', 'bottles', 'mending'],
        says: '"Minor, Standard, and Greater—Health, Spirit, or Combined. They scale to your own pool now, not flat sips, though your gut still needs a breather between bottles."',
      },
      {
        name: 'the monocle',
        keywords: ['monocle', 'lens', 'glass', 'eyeglass'],
        says: '"Top shelf, behind the ticking. A gentleman\'s monocle, gold rim. I dusted it every morning for eleven years. One day there was no monocle, and no clean place in the dust. You remember it too? Then keep your voice down."',
      },
      {
        name: 'the keys',
        keywords: ['key', 'keys'],
        says: '"They came with the shop. They fit the doors of the building that was here before. I kept them in case it comes back."',
      },
    ],
    shop: {
      goods: [
        'thin-draught', 'plain-draught', 'good-draught', 'strong-draught', 'deep-draught', 'last-draught',
        'clear-draught', 'plain-clear-draught', 'good-clear-draught', 'strong-clear-draught', 'deep-clear-draught', 'last-clear-draught',
        'twin-draught', 'plain-twin-draught', 'good-twin-draught', 'strong-twin-draught', 'deep-twin-draught', 'last-twin-draught',
      ],
      slots: ['neck', 'hands', 'feet', 'wrist', 'ring', 'trinket'],
    },
    responses: { listen: 'Pell is taking stock aloud, and leaves a gap where one thing should be.' },
  }),
  person({
    id: 'baker',
    name: 'Hob the Baker',
    shortName: 'hob',
    shortLook: 'A fat, kind baker wipes flour from his face with one hand. Under the flour there are a great many scars.',
    description:
      'A fat, kind baker wipes flour from his face with one hand. Under the flour there are a great many scars. He moves two sacks at once and does not seem to notice them. Over the oven hangs a very good axe, and it has been used to cut dough.',
    keywords: ['hob', 'baker'],
    greeting: '"Fresh loaves, warm danishes—eat before you march so your wounds knit faster between fights."',
    topics: [
      {
        name: 'ovens',
        keywords: ["ovens"],
        says: '"The ovens tick like they\'re cooling, even when the fire\'s banked. Same rhythm as the fountain, if you listen long enough."',
      },
      {
        name: 'rumours',
        keywords: ['rumour', 'rumors', 'rumor', 'gossip', 'news'],
        says: '"The goblins are buying flour. Buying, with money! And the orcs have stopped raiding the goblins. When those two are polite to each other, something worse is coming up the road behind them."',
      },
      {
        name: 'the bread',
        keywords: ['bread', 'loaf', 'loaves', 'crack', 'danish'],
        says: '"Same crack, every loaf. I tried other flour. I tried plaiting it. I went to my sister\'s and baked one there, and I opened the oven, and there it was. I think somebody only drew one."',
      },
      {
        name: 'the scars',
        keywords: ['scars', 'scar', 'axe', 'adventurer'],
        says: '"I was a warden, out at the watchtower. There were nine of us. Then one morning there had only ever been two, and nobody else could tell me the other names. So I bake."',
      },
    ],
    shop: { goods: ['loaf', 'danish'] },
    responses: { listen: 'He is humming. It is the same note as the fountain, and he does not know he is doing it.' },
  }),
  person({
    id: 'teller',
    topics: [],
    name: 'Bank Terminal',
    shortName: 'terminal',
    shortLook: "A beige-and-steel computer terminal is bolted to a cracked limestone plinth, humming softly among the cobbles. A green light blinks beside the slot.",
    description: "A beige-and-steel computer terminal is bolted to a cracked limestone plinth, humming softly among the cobbles. A green light blinks beside the slot. The keys are worn bright where thumbs have pressed them.",
    keywords: ['terminal', 'bank', 'teller', 'bank terminal', 'vault', 'computer', 'ledger'],
    greeting: '[ASSET_VAULT // NODE 10023 READY. PLACE COIN OR EQUIPMENT ON SCANNER TRAY.]',
    teller: true,
    responses: { listen: 'A steady hum, and now and then a click as if something were being filed.' },
  }),
  person({
    id: 'old-warden',
    name: 'Edda, Last of the Wardens',
    shortName: 'edda',
    shortLook: 'A very old woman in a warden\'s coat has the corner table and her back to the wall. She has set out nine cups.',
    description:
      'A very old woman in a warden\'s coat has the corner table and her back to the wall. She has set out nine cups. Seven are full and untouched, and the dust has been wiped from their rims. Her eyes are clouded, but they follow you exactly.',
    keywords: ['edda', 'warden', 'old woman', 'old warden', 'woman'],
    greeting: '"Sit, just not in that chair. Seven of my nine are still spoken for."',
    topics: [
      {
        name: 'sovereign',
        keywords: ["sovereign"],
        says: '"Everyone talks about level fifty like it\'s a pardon. Ask yourself why nobody who reaches Sovereign ever walks back down these stairs."',
      },
      {
        name: 'revision',
        keywords: ["revision"],
        says: '"Seven of my company were \'revised\' out of the ledger. Nobody in the street remembers their names, so I keep nine cups full. As long as I remember, the patch isn\'t finished."',
      },
      {
        name: 'the watchtower',
        keywords: ['watchtower', 'tower', 'watch', 'wardens', 'bell'],
        says: '"The Watchtower wasn\'t built to watch for bandits. Look which way the arrow slits face—they point inward at Midgaard, watching for when the walls get patched."',
      },
      {
        name: 'the others',
        keywords: ['others', 'nine', 'cups', 'names', 'seven'],
        says: '"Seven of them were revised. That was the word in the letter. I keep the cups full, because as long as I can count nine, it has not finished with us."',
      },
      {
        name: 'the deep city',
        keywords: ['drow', 'deep', 'city', 'below', 'under', 'thalos'],
        says: '"Under dead Thalos there are people who never saw the sky, so nobody could change it on them. They remember everything. That is why they are so angry."',
      },
      {
        name: 'containment',
        keywords: ['sector', '10023', 'dungeon', 'contain', 'anomaly', 'containment'],
        says: '"That is on the back of every map and the bottom of every well, if you scrape. A sector number. They do not number a place they mean to keep, child. They number the ones they are keeping shut."',
      },
    ],
    responses: { listen: 'She is saying names under her breath. You count seven.' },
  }),
  person({
    id: 'innkeeper',
    name: 'Filthy',
    shortName: 'filthy',
    shortLook: 'The innkeeper looks real, well, dirty. He is wiping a glass with something that was once a smaller rag.',
    description:
      'The innkeeper looks real, well, dirty. He is wiping a glass with something that was once a smaller rag. He likes to keep his customers happy, and he keeps a club under the bar for the others. The glass is getting darker.',
    keywords: ['filthy', 'innkeeper', 'bartender', 'barkeep', 'landlord'],
    greeting: '"Ale\'s thin, grease is thick, and rooms are paid up front in coin that rings true."',
    topics: [
      {
        name: 'cellar',
        keywords: ["cellar"],
        says: '"The trapdoor out back stays barred. Smugglers and sewer rats try scratching their way up from the sludge, but I keep a bar across the hasp."',
      },
      {
        name: 'trouble',
        keywords: ['trouble', 'fight', 'work', 'job', 'gold', 'money', 'credits'],
        says: '"You want money? Kill something with pockets. Sell what you do not wear. The shops in this town will buy anything at all, and not one of them has ever asked me a question."',
      },
      {
        name: 'the sewers',
        keywords: ['sewer', 'sewers', 'dump', 'grate', 'drain'],
        says: '"My cellar opens onto them. Back room, south of here, under the trapdoor. Something knocks down there every night, three times and politely. Go down if you like. Nobody under level 7 has come back up to pay me."',
      },
      {
        name: 'the old woman',
        keywords: ['edda', 'old woman', 'woman', 'warden', 'corner'],
        says: '"Old Edda pays with crowns stamped with faces no king in the chronicles ever had. Terminal in Market Square spits \'em back out as unregistered geometry, but the silver weighs real enough in my pocket."',
      },
    ],
    responses: { listen: 'The innkeeper rubs a rag in a relentless circle over a knot in the counter that never fades or dries.' },
  }),
  person({
    id: 'west-guard',
    name: 'Guard Osric',
    shortName: 'osric',
    shortLook: 'A big, trustworthy cityguard stands by the west gate with a spear. The spear is pointed at the forest.',
    description:
      'A big, trustworthy cityguard stands by the west gate with a spear. The spear is pointed at the forest. There are pine needles in his collar, and he keeps brushing them off. He has been on duty for longer than one shift, and no one has come to say so.',
    keywords: ['osric', 'guard', 'cityguard', 'west guard'],
    greeting: '"State your designation and destination. The West Gate opens onto Haon-Dor road, and the timber doesn\'t care if you\'re fresh out of the Wing."',
    topics: [
      {
        name: 'haon-dor',
        keywords: ['forest', 'haon-dor', 'haon', 'woods', 'trees', 'west'],
        says: '"Level three to six country. Stay on the marked trail unless you have weapons that can cut through brambles and Beasts without chipping."',
      },
      {
        name: 'the names',
        keywords: ['name', 'names'],
        says: '"Four woodcutters crossed this threshold this morning. All four had the same birthmark, the same scar under the chin, and answered to \'Tad.\' The roster says it\'s standard clerical error, but the ink didn\'t smudge itself."',
      },
    ],
    responses: { listen: 'Osric turns a leaf on his clipboard with an irritated snap of the wood, muttering names under his breath while glancing between the road and the parchment.' },
  }),
  person({
    id: 'east-guard',
    name: 'Guard Maerwyn',
    shortName: 'maerwyn',
    shortLook: 'A cityguard sits on an upturned bucket by the east gate, sharpening a sword. She has been counting arrows in the gate, and has run out of fingers.',
    description:
      'A cityguard sits on an upturned bucket by the east gate, sharpening a sword. She has been counting arrows in the gate, and has run out of fingers. The arrows are small and badly made, and all of them hit. Her boots are the only clean thing in sight.',
    keywords: ['maerwyn', 'guard', 'cityguard', 'east guard'],
    greeting: '"Mind your boots along the sill. The eastern plains start where the cobbles stop."',
    topics: [
      {
        name: 'miden-nir',
        keywords: ["miden-nir"],
        says: '"Miden\'Nir plains run from five to eight. Gnolls and scrub hunters. Don\'t cross without at least one Royal card locked into your stance."',
      },
      {
        name: 'goblins',
        keywords: ['goblin', "miden'nir", 'midennir', 'plains', 'arrows', 'east'],
        says: '"Miden\'Nir is goblin country. Five levels, or stay home. They used to run at us shouting. Now they stand in rows and wait, and somebody taught them that."',
      },
      {
        name: 'the orcs',
        keywords: ['orc', 'orcs', 'enclave', 'digging', 'mines'],
        says: '"Past the goblins the orcs have an enclave. They are not building up, they are digging down. Nine levels at the least. Ask the prisoners what they are digging for, if you find one who still talks."',
      },
      {
        name: 'the smoke',
        keywords: ['smoke', 'fire', 'line'],
        says: '"Look above the farmsteads past the crossing. The smoke rises forty cubits, flattens out against nothing, and smears sideways like lard on a hot griddle. Something up there isn\'t letting it through."',
      },
    ],
    responses: { listen: 'A hollow rush of wind buffets the archway, whistling with a steady, synthetic resonance like air rushing past an intake manifold.' },
  }),
  person({
    id: 'gleaner',
    name: 'Moss the Gleaner',
    shortName: 'moss',
    shortLook: 'Somebody small in a great many coats is sorting rubbish into piles. The piles are labelled with the names of years.',
    description:
      'Somebody small in a great many coats is sorting rubbish into piles. The piles are labelled with the names of years. Some of the years have not happened. A lantern hangs from their belt, and they keep themselves between you and the grate.',
    keywords: ['moss', 'gleaner', 'beggar', 'ragpicker'],
    greeting: '"Don\'t kick the middens. Everything has its batch year, and I just finished sorting the seventies."',
    topics: [
      {
        name: 'the sewers',
        keywords: ['sewer', 'sewers', 'grate', 'down', 'pipes'],
        says: '"The iron grate behind pile \'2031\' drains straight down to the muck. Level seven delvers go down there to hunt vermin; garbage goes down there to dissolve."',
      },
      {
        name: 'the rubbish',
        keywords: ['rubbish', 'refuse', 'garbage', 'trash', 'piles', 'years', 'heap'],
        says: '"Whenever the overseers rewrite an asset, the scraped off bits tumble down here. Found a fruit basket logo with a horn behind it yesterday; found a gentleman\'s monocle frame the day before. Neither existed in Midgaard\'s history books, yet here they sit."',
      },
      {
        name: 'the eye',
        keywords: ['monocle', 'eye', 'lens', 'glass', 'gentleman'],
        says: '"He had a gold rim on it, and he looked through it at the sky, and he said, ah, I see. Then he was not there, and then he had never been. But you remember him. That is what is wrong with you. That is why you are here."',
      },
    ],
    responses: { listen: 'Rustling paper and tin shavings sift softly down a heap marked \'1996\', settling into heaps with a faint electrical click.' },
  }),
  person({
    id: 'caged-scribe',
    name: 'Wenna the Scribe',
    shortName: 'wenna',
    shortLook: 'A young woman sits in the corner of the cage with ink on every finger. She has written on the walls, the floor, and most of one arm.',
    description:
      'A young woman sits in the corner of the cage with ink on every finger. She has written on the walls, the floor, and most of one arm. The cage is not locked, and has not been for some time. She looks at the open door as you would look at a drawing of one.',
    keywords: ['wenna', 'scribe', 'prisoner', 'woman'],
    greeting: '"Are you before, or after? Never mind. Sit down and I will put you in."',
    topics: [
      {
        name: 'elstar',
        keywords: ['elf', 'wizard', 'unmaker', 'master'],
        says: '"He is trying to find out why some of us remember. He takes them apart to look. I wrote the labels. I have very clear handwriting, you see, so I was spared, and I have had to live with that."',
      },
      {
        name: 'the orcs',
        keywords: ['orc', 'orcs', 'digging', 'diggers', 'chief'],
        says: '"They are not digging for anything. They are digging away. The hum makes it worse for them. If you can leave the ones who do not strike first, please leave them."',
      },
      {
        name: 'the letter',
        keywords: ['letter', 'seal', 'reset', 'sector'],
        says: '"It comes every month, with an eye on the seal. Nobody brings it. I read one over his shoulder. It called this place ten thousand and twenty-three, and it said how many days were left."',
      },
    ],
    responses: { listen: '"The nineteenth. Or the nineteenth again," she says, and writes it down.' },
  }),
  person({
    id: 'blizzard-pass-storekeeper',
    name: 'Dorrit Pell',
    shortName: 'dorrit',
    shortLook: 'A small woman in three cardigans smiles at you over a counter heaped with grain and string. She has the look of somebody who has priced your boots already.',
    description:
      'A small woman in three cardigans smiles at you over a counter heaped with grain and string. She has the look of somebody who has priced your boots already. "Feel free to browse, dear. LIST, BUY, VALUE, SELL. If it ticks, put it back."',
    keywords: ['dorrit', 'pell', 'shopkeeper', 'storekeeper', 'woman'],
    greeting: '"Mind the bell, dear, it gets excited. Are you going up or coming down? They come down less often."',
    topics: [
      {
        name: 'the mountain',
        keywords: ['mountain', 'window', 'cliff', 'up', 'halls'],
        says: '"There is a window in the cliff above the pass. My husband climbed in to see who lived there. If you meet a guardsman in a good blue scarf, I knitted that."',
      },
      {
        name: 'the hermit',
        keywords: ['hermit', 'hut', 'pasture'],
        says: '"He used to buy soup bones. Then he stopped buying them, and I did not like to ask."',
      },
    ],
    shop: { goods: ['good-draught', 'strong-draught', 'good-clear-draught', 'strong-clear-draught', 'good-twin-draught', 'strong-twin-draught'] },
    responses: { listen: 'She is counting under her breath, and the total keeps going up.' },
  }),
  person({
    id: 'blizzard-pass-mortimer',
    name: 'Mortimer the Headmaster',
    shortName: 'mortimer',
    shortLook: 'A very old man in round spectacles glances up as you come in, and marks his place with a finger. He looks as if a breeze would carry him off, and the dents in the counter are the shape of his fists.',
    description:
      'A very old man in round spectacles glances up as you come in, and marks his place with a finger. He looks as if a breeze would carry him off, and the dents in the counter are the shape of his fists. He has taught everybody who ever went up the cliff. He keeps a list, with two columns.',
    keywords: ['mortimer', 'headmaster', 'teacher', 'old man'],
    greeting: '"Sit up straight. You are going to climb in at that window whatever I say, so you had better know what is in there."',
    topics: [
      {
        name: 'riatha',
        keywords: ['riatha', 'acolyte', 'fire', 'temple'],
        says: '"She was a pupil of mine. She was top of the class, and then one day there was no class. She is past the lava, behind the iron drawbridge, and she will not come out."',
      },
      {
        name: 'the drawbridge',
        keywords: ['drawbridge', 'bridge', 'wand', 'lava'],
        says: '"It has no chains. It wants a red wand, and the wand is in the old laboratory, and the laboratory is locked. The key was always hung up in the robing room, by the door, where anybody could take it. I wrote to them about that."',
      },
      {
        name: 'the passages',
        keywords: ['passages', 'statue', 'pillar', 'altar', 'secret', 'push'],
        says: '"If it is heavy, and it leans, push it. That is the whole of the second-year course."',
      },
    ],
    responses: { listen: 'He is marking papers. He sighs, and writes a small number.' },
  }),
  person({
    id: 'mahn-tor-innkeeper',
    name: 'Orla of the Broken Horn',
    shortName: 'orla',
    shortLook: 'A broad, brown-furred minotaur polishes a tankard the size of a bucket. One of her horns is snapped off short.',
    description:
      'A broad, brown-furred minotaur polishes a tankard the size of a bucket. One of her horns is snapped off short. She has named the inn after it, so that people will ask her about it once and then stop. "LIST, BUY, VALUE, SELL. Pay first, then sit by the fire."',
    keywords: ['orla', 'innkeeper', 'minotaur', 'barkeep'],
    greeting: '"You are small, and you are not from here. Sit by the fire. Nobody fights in my inn, because I do not allow it and I am the one with the bench."',
    topics: [
      {
        name: 'the keep',
        keywords: ['keep', 'gate', 'gates', 'gatekeeper', 'key'],
        says: '"Up the road, east. The Gatekeeper has the key on a chain round his neck, and he has not been relieved in two days, so he is not at his most charming."',
      },
      {
        name: 'mahn-tor',
        keywords: ['mahn-tor', 'mahn', 'tor', 'master', 'lord', 'king'],
        says: '"He brought us over the sea and up the mountain, and he has hardly come out of his rooms since. They say there is a way in behind that silly throne."',
      },
      {
        name: 'the masters',
        keywords: ['masters', 'doors', 'gorak', 'darkoth', 'tyrgoth', 'amyrok', 'sumaron', 'nasturn', 'belrak', 'dorgar', 'ring-keeper'],
        says: '"Eight masters behind eight painted doors, past the guard post. The Ring-Keeper has all the keys. Three of the eight are decent people and will leave you alone if you leave them alone."',
      },
    ],
    shop: { goods: ['strong-draught', 'deep-draught', 'last-draught', 'strong-clear-draught', 'deep-clear-draught', 'last-clear-draught', 'strong-twin-draught', 'deep-twin-draught', 'last-twin-draught'] },
    responses: { listen: 'She is humming something slow, with a lot of verses about the sea.' },
  }),
  person({
    id: 'mahn-tor-outfitter',
    name: 'Hask the Outfitter',
    shortName: 'hask',
    shortLook: 'A grey-muzzled minotaur in a leather apron sits behind the desk, sharpening a hook. He looks at your sword the way a baker looks at shop bread.',
    description:
      'A grey-muzzled minotaur in a leather apron sits behind the desk, sharpening a hook. He looks at your sword the way a baker looks at shop bread. The small sizes are kept at the front, for dwarves, children and people like you. "LIST, BUY, VALUE, SELL."',
    keywords: ['hask', 'outfitter', 'shopkeeper', 'smith', 'minotaur'],
    greeting: '"Small sizes at the front. Do not lean on the big ones. If one falls on you I have to fill in a form."',
    topics: [
      {
        name: 'the steel',
        keywords: ['steel', 'armour', 'armor', 'blue', 'red', 'crimson'],
        says: '"Plain steel for the city, blue for the hall, red for the throne, crimson for where you should not be. If you see crimson, you have gone too far, or very nearly far enough."',
      },
    ],
    shop: { slots: ['weapon', 'shield', 'head', 'body', 'arms', 'legs', 'hands', 'feet'] },
    responses: { listen: 'The whetstone goes round, and he is counting under his breath.' },
  }),
  person({
    id: 'straw-scribe',
    name: 'Nub',
    shortName: 'nub',
    shortLook: 'A very old goblin is making a bed out of straw, with hospital corners. He has a brass number on a string round his neck, and he polishes it when he thinks.',
    description:
      'A very old goblin is making a bed out of straw, with hospital corners. He has a brass number on a string round his neck, and he polishes it when he thinks. Both of his ears have been cut off and one has grown back. He does not look at the door, and he always knows who is in it.',
    keywords: ['nub', 'goblin', 'slave', 'old goblin'],
    greeting: '"Shh. You are straw. I am straw. Good. Now, what does the straw want to know?"',
    topics: [
      {
        name: 'the matron',
        keywords: ['matron', 'mother', 'priestess', 'altar'],
        says: '"She remembers every world. So she is never surprised, and never happy. She will tell you your own name. Do not say thank you. It is how she begins."',
      },
      {
        name: 'the thing below',
        keywords: ['below', 'under', 'hum', 'sleep', 'asleep', 'thing', 'stone'],
        says: '"One stone, and it goes all the way up. Fountain is the top of it. Something is asleep against the bottom, and we are what it dreams. When it turns over, somebody up there loses a Tuesday."',
      },
      {
        name: 'the number',
        keywords: ['number', 'brass', '10023', 'badge'],
        says: '"Took it off a man in blue. He said it was how many times they have started again. He said this one was going rather well. Then he cried."',
      },
    ],
    responses: { listen: 'Nub is humming along, a third below, and it nearly sounds like a song.' },
  }),
  person({
    id: 'elixir-vendor',
    name: 'The Elixir Vendor',
    shortName: 'vendor',
    shortLook: 'A weathered vendor leans against a stack of crates, a brass counter scale glinting beside him. He watches the canyon, not you.',
    description:
      'A weathered vendor leans against a stack of crates among the cairns, a brass counter scale glinting beside him. Every bottle on the crates is stoppered with wax and stamped with the same small number. He watches the canyon, not you. "LIST, BUY, VALUE, SELL. Elixirs for the climb, and for what waits at the top."',
    keywords: ['vendor', 'elixir vendor', 'elixirs', 'merchant'],
    greeting: '"Up there the stone burns, freezes, pulls and screams, and the dragon drinks from all four. Buy before you climb. Nobody comes down to shop."',
    topics: [
      {
        name: 'the leylines',
        keywords: ['leyline', 'leylines', 'lines', 'four', 'dragon', 'ward'],
        says: '"Four lines feed the caldera: flame, acid, the pull, and the storm. Each has a keeper. Cut the lines first, and the dragon\'s ward thins with every one you cut."',
      },
      {
        name: 'the cyclops',
        keywords: ['cyclops', 'cyclopi', 'anti-cyclops'],
        says: '"One eye, and it never blinks. Keep moving, and keep something between you and that eye. Most who stood still are still up there."',
      },
    ],
    shop: { goods: ['strong-draught', 'deep-draught', 'last-draught', 'twin-draught'] },
    responses: { listen: 'The scale ticks once, though nothing is on it.' },
  }),
  person({
    id: 'dying-warden',
    name: 'Warden Corvin',
    shortName: 'corvin',
    shortLook: 'A warden in dented mail sits against the rock, with a shield across their knees. From the waist down they are stone.',
    description:
      'A warden in dented mail sits against the rock, with a shield across their knees. From the waist down they are stone, and it is creeping up as you watch, a finger’s width at a time. They have the calm of somebody who has finished being frightened. A naga’s tail lies beside them, snapped clean off, with ice still in the break.',
    keywords: ['corvin', 'warden', 'knight', 'dying warden'],
    greeting: '"Don’t look so sad, it doesn’t hurt. Ask me what you like while I have a mouth. Ask about the cold first."',
    topics: [
      {
        name: 'the cold',
        keywords: ['cold', 'ice', 'frost', 'winter', 'weakness'],
        says: '"There were six of us, and five had good steel. Nia had a frost charm meant for keeping fish. Hers were the only ones that broke. They’re half stone themselves, see. Chill them and they go slow, and then they crack."',
      },
      {
        name: 'the temple',
        keywords: ['temple', 'church', 'monks', 'spire'],
        says: '"The monks kept something cold in there, to keep something else asleep. It’s past the cloister, where the frost is. Not one of the snakes will go in after you. I had that from a book in the scriptorium, just before the book had a knife in it."',
      },
      {
        name: 'the Queen',
        keywords: ['queen', 'gorgon', 'medusas', 'naga'],
        says: '"Under the choir, through the crypt. She has an Abbess upstairs and a Warden with the eggs, and she’ll wear out anyone who hits her with plain iron. She’s afraid of weather. Be weather."',
      },
      {
        name: 'the snakeskin',
        keywords: ['snakeskin', 'belt', 'boots', 'skin'],
        says: '"The big ones shed, and the skin makes a fine belt, or boots. The Queen and her two favourites keep the best of it. Take some home. Somebody ought to get something out of this."',
      },
    ],
    responses: { listen: 'A small dry creak, like a pond freezing.' },
  }),
];
