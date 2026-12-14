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
    greeting: '"Number cards, bought and sold. Do not bend them. They remember it."',
    topics: [
      {
        name: 'cards',
        keywords: ['card', 'deck', 'suits', 'suit'],
        says: '"Four suits, and each one changes a different thing about you. The dead carry them. I have asked the dead why, and they were as surprised as I was."',
      },
      {
        name: 'royal cards',
        keywords: ['royal', 'royals', 'jack', 'queen', 'king', 'court'],
        says: '"I do not sell royals. They choose who finds them, and they were people once. Look at the faces. One of them blinks."',
      },
      {
        name: 'the count',
        keywords: ['count', 'counting', 'number', 'numbers', '10023'],
        says: '"I am counting how many times this has been built. I was at ten thousand and twenty-three when you came in. Please do not make me start again."',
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
    greeting: '"You have the look of someone who has woken up in the fountain. Or who will."',
    topics: [
      {
        name: 'miniatures',
        keywords: ['miniature', 'offering', 'box', 'experience', 'offerings'],
        says: '"Whatever you kill leaves a small likeness of itself. Put it on my altar, and you will learn what it knew. Or eat it, and be mended. I would not do that twice in front of me."',
      },
      {
        name: 'death',
        keywords: ['die', 'dying', 'dead', 'dies', 'waking'],
        says: '"You will die. Then you will wake by the fountain, cold and nearly empty, in the clothes you fell in. Your pack stays where you dropped it, so go back for it. I have seen it ten thousand times. Nobody has ever told me what they saw between."',
      },
      {
        name: 'the fountain',
        keywords: ['fountain', 'rest', 'resting', 'healing', 'heal', 'water'],
        says: '"Rest, and your wounds close a little with every beat. Rest by the fountain and they close twice as fast. The water was here before the city. The city was drawn around it."',
      },
      {
        name: 'the hum',
        keywords: ['hum', 'humming', 'noise', 'sound'],
        says: '"You hear it too? Good. Most of them cannot. It stopped once, for as long as a breath, and when it came back the statue was holding something different."',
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
    greeting: '"Sit. Do not lean on the sea, it is still wet. Where are you going, and how strong are you?"',
    topics: [
      {
        name: 'near roads',
        keywords: ['near', 'watchtower', 'graveyard', 'arachnos', 'haon-dor', 'forest', 'road', 'roads'],
        says: '"Start in the training yard. West of the temple square, is the old watchtower, then the graveyard, and past the graves the spiders of Arachnos. Out of the west gate is the light side of Haon-Dor. That is enough for your first six levels."',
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
        says: '"They were all correct when I drew them. The sea used to be in the north. I went to bed, and I got up, and I was the only one who remembered a beach."',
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
    greeting: '"Feet apart. No, apart. Ask me something useful and I will pretend I did not see that."',
    topics: [
      {
        name: 'stats',
        keywords: ['stat', 'might', 'precision', 'agility', 'endurance', 'wits', 'resolve', 'points', 'train'],
        says: '"Might hits hard. Precision hits at all, and opens locks. Agility is not being there. Endurance is still standing afterward, and mending sooner. Wits finds the weak place, and whatever is hidden. Resolve keeps your spirit up. You get points each level. Spend them. They are no good to a corpse."',
      },
      {
        name: 'sizing up',
        keywords: ['consider', 'size', 'sizing', 'lore', 'difficulty', 'odds'],
        says: '"CONSIDER a thing before you hit it. If you know your lore you will learn more than if you do not. If it is far above you, walk away. That is a skill too, and I have buried people who never learned it."',
      },
      {
        name: 'stealth',
        keywords: ['sneak', 'hide', 'quiet', 'unseen', 'stealth'],
        says: '"Some of them come straight at you. Step in quietly and they may not look up, and then the first blow is yours. Make a noise and that is that."',
      },
      {
        name: 'gear',
        keywords: ['equipment', 'armor', 'armour', 'weapon', 'weapons', 'soak'],
        says: '"Heavy gear soaks a blow. Light gear helps you miss it. Nothing fits until you have the level for it. The first time you beat a thing you get what it was carrying, and after that you had better be lucky."',
      },
      {
        name: 'the sand',
        keywords: ['sand', 'rake', 'raked'],
        says: '"I do not rake it. I have never seen anybody rake it. I stood here all one night to find out, and I blinked."',
      },
    ],
    responses: { listen: '"Again," says the sergeant, to nobody, and a post shakes as if it had been struck.' },
  }),
  person({
    id: 'weaponsmith',
    name: 'Ilse the Weaponsmith',
    shortName: 'ilse',
    shortLook: 'A young weaponsmith is looking down the edge of a blade with one eye shut. She has a burn for every sword in the room.',
    description:
      'A young weaponsmith is looking down the edge of a blade with one eye shut. She has a burn for every sword in the room. Her hair is tied up with wire, and her apron has stopped more than sparks. "LIST, then BUY. If you have a better one already, SELL me the other, and do not tell me where you got it."',
    keywords: ['ilse', 'weaponsmith', 'smith'],
    greeting: '"Point it away from me, please. Now, what do you want it to do?"',
    topics: [
      {
        name: 'weapons',
        keywords: ['weapon', 'sword', 'blade', 'blades', 'swords'],
        says: '"A better blade for each few levels, up to a little past your own. Mine are honest. The ones you find on the dead have tricks in them, and some have opinions."',
      },
      {
        name: 'the empty hook',
        keywords: ['hook', 'tag', 'empty hook', 'empty'],
        says: '"That one is yours. I made it. I remember making it, and I remember you paying. But you have never been in here, have you? So I left the hook."',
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
    greeting: '"Hold still. Broad in the shoulder, short in the patience. I have something for that."',
    topics: [
      {
        name: 'armor',
        keywords: ['armour', 'soak', 'shield', 'helmet', 'plate', 'mail'],
        says: '"Each piece takes a share of every blow. Cover all of yourself before you spend it all on one fine chest. Nobody was ever saved by an excellent chest and bare legs."',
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
    greeting: '"If you break it, you have bought it. If it was already broken, you have also bought it."',
    topics: [
      {
        name: 'small things',
        keywords: ['rings', 'ring', 'boots', 'gloves', 'trinkets', 'trinket', 'small'],
        says: '"Light things for quick people. A good pair of boots has saved more lives than any shield, because the people wearing them had already left."',
      },
      {
        name: 'draughts',
        keywords: ['draught', 'potion', 'potions', 'bottle', 'bottles', 'mending'],
        says: '"Drink one when it is going badly. Do not drink two together, or you will see both of them again. And buy the one for your own level. The thin stuff does nothing for a thick skin."',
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
      goods: ['thin-draught', 'plain-draught', 'good-draught', 'strong-draught', 'deep-draught', 'last-draught', 'clear-draught', 'twin-draught'],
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
    greeting: '"Good morning! It is always good morning in here. I have stopped asking."',
    topics: [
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
    name: 'Tansy the Teller',
    shortName: 'tansy',
    shortLook: 'A broad woman in a green visor sits on an iron strongbox in the middle of the market. She has not got up since you came in.',
    description:
      'A broad woman in a green visor sits on an iron strongbox in the middle of the market. She has not got up since you came in, and the paving has worn round her boots. A ledger lies open on her knees, and she writes in it without looking down. "DEPOSIT, WITHDRAW, BALANCE. I do not lend, I do not borrow, and I do not stand up."',
    keywords: ['tansy', 'teller', 'bank', 'banker', 'strongbox', 'ledger'],
    greeting: '"What I have, I keep. What you have, you could lose by teatime. Think about it."',
    topics: [
      {
        name: 'the bank',
        keywords: ['bank', 'money', 'deposit', 'withdraw', 'strongbox', 'box'],
        says: '"You die, and your purse lies where you fell. Everybody here has walked back for a purse. Mine stays under me. DEPOSIT what you are not spending, and WITHDRAW it when you are."',
      },
      {
        name: 'the ledger',
        keywords: ['ledger', 'book', 'names', 'accounts'],
        says: '"There are more names in this than there are people in the city. Their money is all here, to the coin. I ask after them, and I am told there was never anybody called that. But I counted it in."',
      },
      {
        name: 'the statue',
        keywords: ['statue', 'worm'],
        says: '"It faced the other way when I sat down. I have never seen it turn, and I have never looked away. So you tell me."',
      },
    ],
    teller: true,
    responses: { listen: 'Coins are being counted under her. She is not counting them.' },
  }),
  person({
    id: 'old-warden',
    name: 'Edda, Last of the Wardens',
    shortName: 'edda',
    shortLook: 'A very old woman in a warden\'s coat has the corner table and her back to the wall. She has set out nine cups.',
    description:
      'A very old woman in a warden\'s coat has the corner table and her back to the wall. She has set out nine cups. Seven are full and untouched, and the dust has been wiped from their rims. Her eyes are clouded, but they follow you exactly.',
    keywords: ['edda', 'warden', 'old woman', 'old warden', 'woman'],
    greeting: '"Sit, but not there. Somebody sits there."',
    topics: [
      {
        name: 'the watchtower',
        keywords: ['watchtower', 'tower', 'watch', 'wardens', 'bell'],
        says: '"We were never watching for an army. Look which way the windows face. The tower watches Midgaard, to see if it changes, and the bell was to wake people who had begun to forget."',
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
    greeting: '"It is clean where it counts. Do not ask me where it counts."',
    topics: [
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
        says: '"She was here when I bought the place. She was here in the painting of the place. Pays for nine, every night, in coins with a king on them I never heard of."',
      },
    ],
    responses: { listen: 'Squeak, squeak, goes the rag, and something under the floor squeaks back.' },
  }),
  person({
    id: 'west-guard',
    name: 'Guard Osric',
    shortName: 'osric',
    shortLook: 'A big, trustworthy cityguard stands by the west gate with a spear. The spear is pointed at the forest.',
    description:
      'A big, trustworthy cityguard stands by the west gate with a spear. The spear is pointed at the forest. There are pine needles in his collar, and he keeps brushing them off. He has been on duty for longer than one shift, and no one has come to say so.',
    keywords: ['osric', 'guard', 'cityguard', 'west guard'],
    greeting: '"Going out? Say your name on the way past. Say it again when you come back, the same one."',
    topics: [
      {
        name: 'haon-dor',
        keywords: ['forest', 'haon-dor', 'haon', 'woods', 'trees', 'west'],
        says: '"This side of the forest is light enough. Wolves, boar, a bear that bears a grudge. Three levels will do, and six will do better. Keep to the trail, and if the trail moves, stand still until it stops."',
      },
      {
        name: 'the names',
        keywords: ['name', 'names'],
        says: '"A woodcutter came in last week and gave me his name. Good man, I have known him for years. Only, the real one had come in an hour before."',
      },
    ],
    responses: { listen: '"Pine, pine, oak, pine," the guard is muttering. "Pine, pine, oak, oak. No."' },
  }),
  person({
    id: 'east-guard',
    name: 'Guard Maerwyn',
    shortName: 'maerwyn',
    shortLook: 'A cityguard sits on an upturned bucket by the east gate, sharpening a sword. She has been counting arrows in the gate, and has run out of fingers.',
    description:
      'A cityguard sits on an upturned bucket by the east gate, sharpening a sword. She has been counting arrows in the gate, and has run out of fingers. The arrows are small and badly made, and all of them hit. Her boots are the only clean thing in sight.',
    keywords: ['maerwyn', 'guard', 'cityguard', 'east guard'],
    greeting: '"Road is open. That is not the same as safe."',
    topics: [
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
        says: '"It goes up straight and stops, always at the same height. An archer of ours put an arrow up there once, for a joke. We heard it hit something."',
      },
    ],
    responses: { listen: 'The whetstone goes up the blade, and up, and up. It never seems to come down.' },
  }),
  person({
    id: 'gleaner',
    name: 'Moss the Gleaner',
    shortName: 'moss',
    shortLook: 'Somebody small in a great many coats is sorting rubbish into piles. The piles are labelled with the names of years.',
    description:
      'Somebody small in a great many coats is sorting rubbish into piles. The piles are labelled with the names of years. Some of the years have not happened. A lantern hangs from their belt, and they keep themselves between you and the grate.',
    keywords: ['moss', 'gleaner', 'beggar', 'ragpicker'],
    greeting: '"Mind the tall pile. That is next spring."',
    topics: [
      {
        name: 'the sewers',
        keywords: ['sewer', 'sewers', 'grate', 'down', 'pipes'],
        says: '"Seven levels before you climb down there, and ten before you are comfortable. The small things run from the big things, and the big things run from the one that keeps the valves."',
      },
      {
        name: 'the rubbish',
        keywords: ['rubbish', 'refuse', 'garbage', 'trash', 'piles', 'years', 'heap'],
        says: '"When the world is changed, the old bits have to go somewhere. They go here. I found a door last week, and a song, and a whole Tuesday. People say they never lost them."',
      },
      {
        name: 'the eye',
        keywords: ['monocle', 'eye', 'lens', 'glass', 'gentleman'],
        says: '"He had a gold rim on it, and he looked through it at the sky, and he said, ah, I see. Then he was not there, and then he had never been. But you remember him. That is what is wrong with you. That is why you are here."',
      },
    ],
    responses: { listen: '"Keep. Keep. Never happened. Keep," says the gleaner.' },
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
];
