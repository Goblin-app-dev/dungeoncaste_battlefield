import { areaLines } from './areas/list';

/** What HELP knows. Everything said here must be true of the rules: tests/help.test.ts checks that every command has a page. */
export interface HelpTopic {
  name: string;
  /** Other words that lead here, commands above all. */
  keywords: string[];
  text: string[];
  /** Shown only to whoever looks after a shared world. */
  keeper?: boolean;
}

export const HELP: HelpTopic[] = [
  {
    name: 'newbie',
    keywords: ['new player', 'newcomer', 'backstory', 'story', 'rarity', 'fabled', 'rare', 'common'],
    text: [
      'Why you are here. You remember things that never happened, or that everyone else has forgotten. One morning the news was about a world you did not know, and nobody around you found it strange. You refused to believe it, and the room went dark. A voice called you an anomaly, to be held until the upgrades were complete. Then you woke in a stone cell, in Dungeon Group 10023. There is a crate in the cell, and a pipe in the crate. Start there.',
      'The one rule to remember: a kill alone teaches you nothing. Whatever you kill leaves a miniature of itself. Carry it to an altar and type offer miniatures. That is how you gain experience and levels.',
      'If you die in the first wing, you wake in its first cell with everything you had. Later, you wake by the city fountain, and most of what you carried is in your corpse. Go back and type get all corpse.',
      'Number cards, 2 to 10, are small bonuses that last for good. Clubs: you hit harder. Diamonds: blows hurt you less. Spades: you are harder to hit. Hearts: you have more health. Type use 9 of hearts, and it is working. There is no limit, so use every one you find.',
      'Royal cards, the jacks, queens and kings, give you skills to use in a fight. You can have one of each at a time. Type slot and the card’s name to put it in place, then lock and its name to make it work. Taking a locked card out uses up an unlock, and you begin with only one, so read the card first. Your first royal is free: talk to scholar, in the city temple.',
      'The colour of a thing’s name tells you how good it is. Common is plain, with no extra bonuses. Rare is blue, with one or two. Fabled is amber, with three or more. Bosses and mini-bosses always leave something rare, and sometimes something fabled as well.',
      'You must reach a thing’s level before you can use it. Some bonuses stay hidden until your Lore is high enough, but work all the same; a shop can identify the thing for a fee. Type compare and its name to set it against what you are using. A common weapon of your own level can beat a rare one far below it.',
      'A fight happens on a grid ten squares wide and six deep. You start on the left and the monsters on the right. It runs by itself: each beat, you strike if you can reach, and so do they. You can move every beat as well: drag your portrait to a lit square. You get one square a beat, one more for every 10 Agility, and a diagonal counts as one.',
      'Your weapon decides where to stand. Melee, such as a sword or club: on a square next to the foe. Reach, such as a spear: one or two squares away. A bow: two or more squares away, so step back if the foe gets next to you.',
      'Click or tap a foe to see what you can do to it. Before you start, consider and its name tells you how the fight would go. If it goes badly, type flee. It does not always work, so do not leave it until last.',
      'First, Calibration Wing 10023, level 1. You wake here. Open the crate, wield the pipe and fight your way north. Nothing here strikes first. Offer your miniatures on the altar at the far end, then go north to the city. You cannot come back. In the city, talk to the scholar, and spend your new points on the Character tab. The training yard, two rooms south of the fountain, is there if you want more practice.',
      'Second, The Western Marches, levels 1 to 5. From the fountain, go south once and then west four times. Start with the skeletons and zombies in the graveyard to the south. Leave the watchtower and the spiders until you are stronger. The Queen Spider is a boss of level 5, so bring a friend or a good card.',
      'Third, Haon-Dor, levels 3 to 6: an old forest, one room west of where the Marches begin. Hares and foxes first, then bucks and badgers. The Bear of Haon-Dor, level 6, is the boss of the place.',
      'Once you are out of the Calibration Wing, type recall outside a fight to go back to the fountain. If you are stuck, guide says what to do next, rest mends you, and help areas lists everywhere else to go.',
    ],
  },
  {
    name: 'doing',
    keywords: ['knock', 'rap', 'peek', 'peer', 'dig', 'excavate', 'compare', 'affects', 'aff', 'stand', 'kneel', 'pray', 'light', 'extinguish', 'douse'],
    text: [
      'knock <door> to see who answers. peek <direction>, or peer, looks into the next room without going in, where the way is open.',
      'dig where the earth suggests it. compare <thing> sets it against what you are using in the same place. affects shows what is on you now, and for how long.',
      'sit rests, and stand gets you up. kneel and pray are for altars, and mend nothing.',
    ],
  },
  {
    name: 'quests',
    keywords: ['quest', 'journal', 'claim'],
    text: [
      'quests lists what is being asked of you and how far you have got. There is nothing to accept: what you have already killed or examined counts.',
      'Rewards are given at the temple altar. Offering a miniature there pays any quest that is finished, and so does claim.',
    ],
  },
  {
    name: 'start',
    keywords: ['guide', 'begin', 'new', 'tutorial', 'first steps'],
    text: [
      'guide says what to do next and where to hunt. guide and a question, such as guide what does wits do, answers it. It speaks on its own channel, under Guide in the scroll.',
      'Kill something, carry the miniature it leaves to the temple, and offer it on the altar. That is how you gain experience: a kill alone teaches nothing. Enough experience is a level, and a level gives points to spend on stats.',
      'A new character wakes in Calibration Wing 10023. Open the crate, go north, and offer what the bugs leave on the altar at the far end. Dying there only puts you back in the first cell.',
      'A bar above the command box shows what to do first. Type guide to be told again, and guide off to be left alone. When you have done it all, talk to the scholar in the temple, who has a jack for you. Right-click anyone, or press and hold, to see what you can do about them.',
    ],
  },
  {
    name: 'moving',
    keywords: ['move', 'go', 'walk', 'north', 'east', 'south', 'west', 'up', 'down', 'climb', 'descend', 'exits', 'scan', 'map', 'where', 'recall', 'enter', 'follow', 'track', 'grid', 'step'],
    text: [
      'Type a direction or its first letter: north, n, up, u. exits lists the ways out, and scan shows what is waiting down each.',
      'map shows the rooms you know. recall takes you back to the fountain, free, except in a fight. follow <tracks> follows a trail.',
      'A fight is fought on a field ten squares wide and six deep, named by column letter and row: A1 to J6. grid draws it, @ being you. step <direction> walks you one square, and spends Move rather than a turn.',
    ],
  },
  {
    name: 'leaving',
    keywords: ['quit', 'logout', 'log out', 'camp', 'leave', 'exit game'],
    text: [
      'quit, logout or log out leaves the game: online to choosing a character, alone to the title. camp, or the Log out button, takes you to the fountain first; in the Calibration Wing the button leaves you where you are.',
      'Leaving costs nothing. What you carry, wear and have banked, your money, cards, health, place and points are all kept, from any room and for as long as you like.',
      'Not in a fight: flee first.',
    ],
  },
  {
    name: 'looking',
    keywords: ['look', 'glance', 'examine', 'search', 'listen', 'read', 'sweep'],
    text: [
      'look shows the room. glance <someone> is a short look, and look <someone> or examine <thing> is the whole of it.',
      'search turns over everything in the room, and search <thing> only that. Some things are hidden until you do. listen works on more than you would think.',
    ],
  },
  {
    name: 'things',
    keywords: ['take', 'get', 'drop', 'put', 'open', 'close', 'push', 'pull', 'cut', 'inventory', 'pack', 'containers', 'container'],
    text: [
      'get <thing>, get all, get all <container>, put <thing> in <container>, drop <thing>, open and close. inventory shows your pack.',
      'push, pull and cut work on the few things that invite it. Three letters of most words are enough: l in che, g all che.',
    ],
  },
  {
    name: 'equipment',
    keywords: ['shield', 'shields', 'buckler', 'heater', 'tower', 'medium', 'heavy', 'wear', 'remove', 'wield', 'gear', 'armour', 'armor', 'weapon', 'weapons', 'equip'],
    text: [
      'wear <thing>, wield <weapon>, wear all, remove <thing>. equipment lists what you are using. Each thing has a level, and you must have reached it.',
      'Armour is light, medium or heavy. Light makes you harder to hit and does not hinder stealth. Medium takes some off each blow, makes you a little harder to hit, and costs stealth. Heavy takes the most off, does not help you dodge, and while any of it is on you cannot go unseen.',
      'A held shield takes the damage of blows itself, before your health, until it is used up. It comes back over about ten beats away from a fight. A buckler holds least and helps you dodge; a heater is in the middle; a tower holds most, but makes you easier to hit and worse at stealth.',
      'compare <thing> sets it against what you are using. Rings, trinkets and jewellery are not armour.',
    ],
  },
  {
    name: 'locks',
    keywords: ['skill points', 'break', 'smash', 'bash', 'noise', 'lock', 'unlock', 'pick', 'pick lock', 'disarm', 'trap', 'traps', 'key', 'keys', 'chance', 'difficulty'],
    text: [
      'This page is about doors and chests. For locking a royal card, type help royal cards.',
      'unlock <thing> if you have its key, or pick lock on <thing> if you do not. Look closely first: a trap that you have seen can be disarmed.',
      'Everything uncertain is a percent chance. With lockpicking, stealth, perception, athletics and lore your rating is 15, one for each point of the stat behind it, two for each skill point, and what you wear: 100 at most.',
      'The task adds its difficulty: simple +60, easy +30, average nothing, hard -25, extreme -50. Each level above or below it is 5% more or less, and the chance stays between 5% and 95%.',
      'Each level brings a skill point, the first included. train <skill> spends one, 20 at most in a skill, or use the Skills tab.',
      'Chests, cabinets and some doors can be broken: break <thing>. A blow that fails, and the last one, hurt you a little. A trap goes off at the first blow unless you disarm it. Iron gates and doors will not give.',
      'Breaking is loud. Out in the wilds each blow adds to the chance that something comes to see, from 10% up to 40%, and the chance fades once you stop. A key or a pick makes no such noise.',
    ],
  },
  {
    name: 'fighting',
    keywords: ['meditate', 'bandage', 'tracks', 'attack', 'ambush', 'backstab', 'charge', 'aim', 'kill', 'fight', 'combat', 'consider', 'flee', 'wimpy', 'autoflee', 'stealth', 'sneak', 'hide', 'cancel', 'stop'],
    text: [
      'consider <foe> tells you how it would go. kill <foe> starts the fight, and it then runs by itself, a blow each beat. In a fight, a click or tap on a foe opens what you can do to it: attack it, charge it, aim at it, or consider it.',
      'The field is ten squares wide and six deep, with you on the west wall. A beat gives you Move, and a step costs one; drag a portrait to a lit square, or press step north. Each weapon has a reach: melee needs the next square, reach covers two, and a bow needs two or more, so it must step back to shoot.',
      'charge <foe> walks you into reach and swings in the same breath. If the Move you have will not carry you there, you close as far as it allows and the blow waits for the next beat.',
      'Right-click anyone in the picture, or press and hold, for what you can do: on a foe that includes your strongest skills. The menu key or Shift+F10 opens it too. attack <foe> with <skill> opens a fight with that skill. cancel clears a queued skill or draught before the beat lands.',
      'stealth (or hide, sneak) toggles moving quietly on or off so you can slip into rooms unseen past hostile foes, as long as you wear no heavy armour.',
      'ambush <foe> opens a fight from stealth that nothing has seen through: a much harder blow that leaves it bleeding and staggered. In melee you start beside it in the middle of the field; with a bow, at the middle of a long side. It costs 12 spirit.',
      'At any shop, identify <item> pays to have it looked over, and everything about it is yours to read from then on.',
      'Lore works by itself. Gear shows its plain self and its colour; each extra bonus, with its prefix or suffix, appears once your Lore rating reaches it.',
      'Spirit does not refill when a fight ends. It comes back slowly, faster when you rest, and fastest when you meditate (Meditation).',
      'Between fights, bandage (First Aid) closes your own wounds, and tracks and a creature’s name (Tracking) finds the way to it. Both need a skill point in them.',
      'flee gets you out, if it works. wimpy 30 makes you run by yourself at 30% health. Begin with foes below your own level, or bring somebody.',
    ],
  },
  {
    name: 'healing',
    keywords: ['heal', 'rest', 'sleep', 'sit', 'wait', 'recovery', 'fountain', 'health', 'hp', 'spirit', 'autoeat', 'autodrink'],
    text: [
      'Wounds close slowly by themselves, and much faster while you rest. By the fountain it is twice as fast again, and Endurance helps everywhere.',
      'In a fight, drink a healing draught, or use a hearts card that heals. Either takes your next beat. autodrink 40 drinks your best healing draught by itself at 40% health.',
    ],
  },
  {
    name: 'food',
    keywords: ['eat', 'drink', 'quaff', 'draught', 'draughts', 'potion', 'potions', 'bread', 'loaf', 'danish', 'bakery'],
    text: [
      'Hob the baker sells food. Eat it out of a fight: for a while your wounds close two or three times as fast. It is only used up while you are hurt.',
      'Pell, at the general store, sells healing draughts (for health) the Clear Draught (for spirit) and the Twin Draught (for both, less of each). drink <draught> works in a fight. It takes the beat, and you cannot drink another for ten beats.',
    ],
  },
  {
    name: 'miniatures',
    keywords: ['miniature', 'offer', 'offering', 'altar', 'experience', 'xp'],
    text: [
      'What you kill leaves a miniature of itself. Type offer miniatures at the altar in the temple, and you get the experience for the kill.',
      'Miniatures are strictly for the altar — carry healing draughts for recovery during a fight.',
    ],
  },
  {
    name: 'levels',
    keywords: ['level', 'score', 'character', 'stats', 'stat', 'train', 'might', 'precision', 'agility', 'endurance', 'wits', 'resolve', 'skills', 'skill'],
    text: [
      'Each level gives points. Spend them with train <stat>, or on the Character tab. A point spent stays where you put it.',
      'The Character tab says what each of the six stats does. score is a short account of you.',
    ],
  },
  {
    name: 'number cards',
    keywords: ['card', 'deck', 'use', 'flag', 'unflag', 'achievement', 'achievements', 'scholar'],
    text: [
      'Achievements, some levels and some finds give cards. An achievement is certain for finding a new place, your first mini-boss and boss, each great boss, killing something two, three or four times your level, your first recovered body, your first rescue and every tenth level; your group counts for the kills if you are there. Any other has one chance in five when you do it, and a miss is for good. A number card helps once you use it, for good. Being the first ever to do something is a record, not an achievement, and earns no card by itself.',
      'use <card>, flag <card> to keep it safe, trade for <card> with the scholar in the temple. Royal cards are slotted and then locked, and bring skills: type help royal cards.',
    ],
  },
  {
    name: 'royal cards',
    keywords: ['royals', 'royal', 'king', 'kings', 'queen', 'queens', 'jack', 'jacks', 'suit', 'suits', 'spades', 'hearts', 'diamonds', 'clubs', 'arcana', 'aspect', 'aspects', 'slot', 'unslot', 'unlocks', 'lock card', 'unlock card', 'deck table', 'drag', 'preview'],
    text: [
      'You begin with no cards, and fight with plain blows. Ordinary kills rarely leave a card, mini-bosses sometimes do, and bosses always drop a card with a strong chance of a royal. Nobody sells them, but the scholar in the temple gives you a random jack the first time you talk.',
      'You can slot one king, one queen and one jack, of any suits. On the Deck table, drag a card to its place, or type slot <card>. There it is only a preview: lock <card> makes it work, and costs nothing. A card that is not locked can be dragged back, or unslot <card>. None of this in a fight. One card alone is already worth having.',
      'A locked card stays until you unlock <card>, which uses up an unlock. You begin with one and gain one every 10 levels. The Deck table shows how many you have.',
      'Each card brings something that is always on and one skill at once, and a second skill at level 5. At level 5 it also takes one of two Aspects, which change its skills. You can change your mind outside a fight.',
      'Most of a card is one of three things. Offence: the kings of spades, diamonds and clubs, the queen of clubs, and the jacks of diamonds and clubs. Support: the three hearts. Defence: the queens of spades and diamonds, and the jack of spades. The king of clubs is all offence, the queen of hearts all support and the jack of spades all defence. The rest are mixed. The Deck table can show one kind at a time, and search your cards.',
      'Some skills can help a friend: type help support.',
      'Kings strike hardest. Queens hold a whole room, with storms, shields and healing. Jacks dodge, brace and put foes off their stride.',
      'Spades bleed and chill. Hearts are the only suit that heals, and help others more than yourself. Diamonds sunder armour and root foes where they stand. Clubs burn, and build Vengeance.',
      'A king, a queen and a jack together name an Arcana. The Arcana, and everything else from level 25 up, does nothing yet. Type deck for the Deck table, and royals to search every card and what each word means.',
    ],
  },
  {
    name: 'support',
    keywords: ['support skills', 'healer', 'heal others', 'heal friend', 'mending tide', 'soul tether', 'tether', 'ward', 'bolster'],
    text: [
      'Hearts can be used on someone in your group, in the same room and in a fight. Type the skill, then on and a name: mending tide on ann, riptide ward on ann. On me means you.',
      'In a fight, click the skill and then a portrait that lights up, or click a portrait and choose the skill from its menu. Attack skills work the same way on a monster. Escape puts the skill away.',
      'Hearts are for helping others. With nobody named, Tide Surge and Spring of Grace help your whole group in the room, and Riptide Ward, Mending Tide, Sympathetic Lance and Soul Tether help whoever is worst hurt. Others get all of it. You get 75% of what your own hearts give you, and so you do when alone.',
      'The jack of hearts has Mending Tide and Riptide Ward from level 1. The king of hearts has Tide Surge, and Sympathetic Lance at level 5. The queen of hearts has Soul Tether, and Spring of Grace at level 5. The card must be locked.',
      'Soul Tether: for four beats you take 30% of the damage done to a friend. It never takes your last point of health, and ends when you are down to it. Alone, it gives you a small Ward.',
      'Other suits never heal, and help you more than others. What they share reaches your whole group here by half, with nobody to name: Obsidian Sanctum from the queen of diamonds and Roar of Defiance from the jack of clubs, both at level 5, and the Aspects that say so.',
    ],
  },
  {
    name: 'travel',
    keywords: ['fast travel', 'world map', 'journey'],
    text: [
      'travel lists the places you can go, and travel <place> sets out. Or open the World map from the Map tab, and choose a place there. You must have been there before.',
      'It costs nothing and takes five beats. You arrive at the start of the area. Doing something else breaks off the journey, and you cannot set out in a fight.',
      'A group travels with its leader: those in the same room, to a place each has visited.',
    ],
  },
  {
    name: 'shops',
    keywords: ['shop', 'buy', 'sell', 'value', 'list', 'money', 'coins', 'prices'],
    text: [
      'list shows what is for sale, or click the shopkeeper. buy <thing>, buy 3 <thing>, sell <thing>, and value <thing> to ask first. Stock grows with your level.',
      'The shops are on Main Street, east and west of the market.',
    ],
  },
  {
    name: 'bank',
    keywords: ['deposit', 'withdraw', 'balance', 'teller', 'savings'],
    text: [
      'Tansy the teller sits on her strongbox in the market. deposit 50, deposit all, withdraw 50, balance. deposit all and deposit coins mean money.',
      'She keeps things too: deposit sword, withdraw 3 loaf. Up to 30 different things, and alike ones stack. She takes no keys and nothing you are using.',
      'In a guild, put guild first: guild deposit, guild withdraw, guild balance, guild log. It holds 60 different things. Anyone in the guild may put in and look; to start with any member may take things, and officers and the leader money. The leader changes that with guild access money|items member|officer|leader.',
      'A guild cannot be ended while its bank holds anything.',
      'What is in the bank is safe when you die. What is in your pack stays with your corpse until you go back for it.',
    ],
  },
  {
    name: 'death',
    keywords: ['die', 'dying', 'corpse', 'dead'],
    text: [
      'You wake by the fountain, badly hurt. What you were wearing is still on you. Most of what you carried is in your corpse, where you fell.',
      'Go back and get all corpse.',
      'Calibration Wing 10023 is kinder: there you wake in the first cell, with everything you carried and no corpse.',
    ],
  },
  {
    name: 'people',
    keywords: ['talk', 'ask', 'topics', 'townsfolk'],
    text: ['talk <someone>, then ask <someone> about <thing>. Or click them. People in town know a good deal about what is outside it.'],
  },
  {
    name: 'areas',
    keywords: ['area', 'world', 'places', 'where to go', 'zones'],
    text: [
      ...areaLines(),
      'Behind the temple altar is a ring of portals, one to the way into each area, and every area can be walked to as well. Portals go one way: recall brings you back to the fountain. Before somewhere above your level, or your group’s strength, you are asked.',
      'areas gives the same list.',
    ],
  },
  {
    name: 'talking',
    keywords: ['say', 'tell', 'reply', 'gossip', 'emote', 'who', 'channels', 'channel', 'chat', 'whisper', 'ignore', 'unignore', 'block'],
    text: [
      'Playing together: say <words> to the room, tell <name> <words> to one person, reply, gossip to everyone, emote <deed>. who shows who is playing.',
      'channels lists them all, and turns one off. ignore <name> shuts out everything from one person. ignore alone lists them, and unignore <name> lets them back.',
    ],
  },
  {
    name: 'groups',
    keywords: ['rescue', 'split', 'group', 'gtell', 'invite', 'accept', 'decline', 'assist', 'party'],
    text: [
      'Playing together: group invite <name>, then accept or decline. You follow the leader, and join their fights unless you type assist off. follow <name> and follow stop work too.',
      'Everyone who fought gets a miniature and CR of their own. Gear and consumables drop to the room floor as shared loot — drag an icon onto your portrait to take it, onto a teammate’s portrait to pass it to them, or leave it behind. Each player after the first adds a foe’s whole health again and a third of its damage, so against four it hits twice as hard. Each beat it has one chance in five of turning on whoever has hurt it most: 30% for a mini-boss, 40% for a boss. gtell <words> talks to the group.',
      'Help your friends in a fight: type help support.',
      'rescue <name> tries to turn what is hitting them onto you. split <amount> shares coins evenly with those of the group who are with you.',
    ],
  },
  {
    name: 'guilds',
    keywords: ['guild', 'guildtell', 'clan'],
    text: ['Playing together: guild create <name>, guild invite <name>, guild for the roster, guildtell <words>, guild leave.'],
  },
  {
    name: 'trading',
    keywords: ['give', 'trade', 'swap', 'exchange'],
    text: [
      'Playing together, in the same room (grouped or not): give sword to ann, give 50 cr to ann, give ann 50, or give all cr to ann. Or click them.',
      'For a fair exchange: trade ann sword for 50 coins. Nothing changes hands until Ann types accept, and then both do at once. trade cancel takes your offer back. Read an offer before you accept it.',
    ],
  },
  {
    name: 'synthetics',
    keywords: ['synthetic', 'synthetic anomalies', 'recruit', 'dismiss', 'barter'],
    text: [
      'Playing together, while fewer than four players are on: Synthetic Anomalies stand in for people. recruit lists those in the room, recruit <name> brings one into your group, and dismiss <name> sends them home. You can also click their portrait.',
      'One you have recruited follows you, fights beside you, is hit by monsters and can be helped by your skills. Monsters grow as they do for another player. One that falls goes home, and is back after about three minutes. Nobody can attack them.',
      'barter <name> shows what one has. barter <name> <your things or coins> for <their thing> makes the exchange, if what you offer is worth enough. Not in a fight.',
    ],
  },
  {
    name: 'jokers',
    keywords: ['joker', 'jokerbind', 'bind', 'bound', 'outcaste'],
    text: [
      'jokerbind <thing> burns a Joker to bind something you can wear or wield to you for good. It stays with you when you die. It cannot be given, traded or put in a guild bank, only kept in your own bank or destroyed.',
    ],
  },
  {
    name: 'account',
    keywords: ['password', 'delete', 'characters', 'sign out', 'sign in'],
    text: ['Log out to play another character. There you can change your password, or delete a character with the bin on its card.'],
  },
  {
    name: 'settings',
    keywords: ['save', 'theme', 'bug', 'bugs', 'report', 'credits', 'commands', 'repeat', 'again', 'help'],
    text: [
      'The game saves by itself. ! repeats the last command. credits says whose work this stands on.',
      'The colours are Midnight until you choose Daylight or High contrast at the top of the page. This browser remembers your choice.',
      'The Bug button sends a report to whoever makes the game.',
    ],
  },
  {
    name: 'keeping',
    keywords: ['resetpassword', 'ban', 'unban', 'mute', 'unmute', 'kick', 'announce', 'newcomers', 'backup', 'keeper', 'admin', 'banned', 'combatbeat'],
    keeper: true,
    text: [
      'You look after this world. The Admin button at the top holds all of this, or type it. announce <words> tells everyone. kick <name> sends someone out, and they can come back. mute <name> stops them talking, until unmute <name>.',
      'ban <name> closes their whole account until unban <name>. Any of their characters will do for the name. banned lists who is shut out or muted.',
      'newcomers off stops new accounts, and newcomers on allows them. combatbeat 2.5 or combatbeat 3.0 sets the synced combat round timer for everyone. backup copies the world now. That also happens every hour.',
      'resetpassword <name> gives that account a temporary password, shows it to you once and signs its pages out. Players change their own from the character screen.',
    ],
  },
];

const ESSENTIALS =
  'Type what you want to do: look, north, get all, kill goose, rest. Click or tap people, foes and the suggestions to do it without typing.';

/** The page for a word: its name, a keyword, or the start of either. */
export function helpOn(word: string, keeper = false): HelpTopic | undefined {
  const asked = word.trim().toLowerCase().replace(/_/g, ' ');
  if (!asked) return undefined;
  const pages = HELP.filter((topic) => keeper || !topic.keeper);
  const names = (topic: HelpTopic) => [topic.name, ...topic.keywords];
  return (
    pages.find((topic) => topic.name === asked) ??
    pages.find((topic) => names(topic).includes(asked)) ??
    pages.find((topic) => asked.length > 2 && names(topic).some((name) => name.startsWith(asked))) ??
    pages.find((topic) => asked.split(' ').some((part) => names(topic).includes(part)))
  );
}

export function helpText(word = '', keeper = false): string[] {
  const topic = helpOn(word, keeper);
  if (topic) return topic.text;
  const pages = HELP.filter((each) => keeper || !each.keeper).map((each) => each.name);
  return [
    ...(word ? [`There is no help on "${word}".`] : [ESSENTIALS, 'New here? Type help newbie, or guide.']),
    `For more, type help and one of these: ${pages.join(', ')}.`,
  ];
}
