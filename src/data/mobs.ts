import { makeMobs, type MobSource } from '../engine/foes';

/** Turns until a training foe is back, once the player has left the room. */
const BACK_SOON = 15;

/**
 * Every monster in the game. Give a level, a rank, its stats and some skills from
 * skills.ts. `makeMob` works out health and damage, so a new one is the right strength without tuning.
 */
const sources: MobSource[] = [
  // The training yard. These wait to be struck first, and come back quickly.
  {
    id: 'straw-dummy',
    name: 'A Straw Dummy',
    shortName: 'dummy',
    keywords: ['dummy', 'straw dummy', 'straw'],
    shortLook: 'Straw and sacking on a swivel, with a wooden arm. It turns to face you, and there is no wind.',
    description:
      'Straw and sacking on a swivel, with a wooden arm. It turns to face you, and there is no wind. Someone has stitched a mouth on the sack and then thought better of it. The post has been sunk deep, and the sand around it is worn in a circle.',
    roomText: 'A straw dummy turns on its swivel to face you.',
    level: 1,
    rank: 'training',
    hostility: 'peaceful',
    alertness: 'dull',
    attributes: { might: 3, precision: 3, agility: 1, endurance: 13, wits: 1, resolve: 9 },
    skills: ['Swinging Arm'],
    deathText: 'The dummy bursts, and straw drifts down over the sand.',
    loot: ['training-sword'],
    respawn: BACK_SOON,
  },
  {
    id: 'angry-goose',
    name: 'An Angry Goose',
    shortName: 'goose',
    keywords: ['goose', 'angry goose', 'bird'],
    shortLook: 'A large white goose with its neck out flat. It has never lost an argument.',
    description:
      'A large white goose with its neck out flat. It has never lost an argument. There is mud to the knee and a good deal of somebody’s sleeve in its beak. It hisses without stopping for breath.',
    roomText: 'An angry goose stands in the mud with its neck out.',
    level: 1,
    rank: 'training',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 5, precision: 3, agility: 9, endurance: 3, wits: 3, resolve: 7 },
    skills: ['Wing Buffet'],
    deathText: 'The goose gives one last honk and falls over in the mud.',
    loot: ['goose-charm'],
    respawn: BACK_SOON,
  },
  {
    id: 'stray-dog',
    name: 'A Stray Dog',
    shortName: 'dog',
    keywords: ['dog', 'stray dog', 'stray'],
    shortLook: 'All ribs and teeth. It has claimed the trough and is prepared to discuss it.',
    description:
      'All ribs and teeth. It has claimed the trough and is prepared to discuss it. One ear is torn, and its fur is wet and matted flat. It growls each time you look at the water.',
    roomText: 'A stray dog watches you over the edge of the trough.',
    level: 1,
    rank: 'training',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 7, precision: 5, agility: 6, endurance: 3, wits: 4, resolve: 5 },
    skills: ['Worrying Bite'],
    deathText: 'The dog drops into the mud and lies still.',
    respawn: BACK_SOON,
  },
  {
    id: 'grain-rat',
    name: 'A Grain Rat',
    shortName: 'rat',
    keywords: ['rat', 'grain rat'],
    shortLook: 'A rat the size of a cat, and as round as the sack it lives in. It does not stop chewing to look at you.',
    description:
      'A rat the size of a cat, and as round as the sack it lives in. It does not stop chewing to look at you. Husks are stuck in its whiskers, and its teeth are long and yellow. The scars on its nose suggest there was once a cat.',
    roomText: 'A grain rat sits on a split sack, still chewing.',
    level: 1,
    rank: 'training',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 1, precision: 5, agility: 10, endurance: 3, wits: 7, resolve: 4 },
    skills: ['Gnaw'],
    deathText: 'The rat rolls off its sack in a spill of barley.',
    respawn: BACK_SOON,
  },
  {
    id: 'barley-beetle',
    name: 'A Barley Beetle',
    shortName: 'beetle',
    keywords: ['beetle', 'barley beetle', 'insect'],
    shortLook: 'A brown beetle as broad as a dinner plate, with jaws made for husks. The jaws open when you step closer, and stay open.',
    description:
      'A brown beetle as broad as a dinner plate, with jaws made for husks. The jaws open when you step closer, and stay open. The shell is ridged and thick as a roof tile. Its legs are braced among the spilled barley, and it is guarding every grain.',
    roomText: 'A barley beetle clicks its jaws among the sacks.',
    level: 1,
    rank: 'training',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'dull',
    attributes: { might: 7, precision: 5, agility: 1, endurance: 11, wits: 1, resolve: 5 },
    skills: ['Husking Jaws'],
    deathText: 'The beetle cracks down the middle and its legs fold in.',
    loot: ['padded-vest'],
    respawn: BACK_SOON,
  },

  // Calibration Wing 10023. The easiest things there are: they wait to be struck, and come back quickly.
  {
    id: 'pillbug',
    name: 'A Boot-Sized Pillbug',
    shortName: 'pillbug',
    keywords: ['pillbug', 'boot-sized pillbug', 'woodlouse', 'bug'],
    shortLook: 'A pillbug the size of a boot, plated in slate grey. It rocks on its legs, deciding whether to curl.',
    description:
      'A pillbug the size of a boot, plated in slate grey. It rocks on its legs, deciding whether to curl. Scale from the basin is stuck between the plates. Its feelers keep returning to your ankles.',
    roomText: 'A boot-sized pillbug noses about in the damp.',
    level: 1,
    rank: 'training',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'dull',
    attributes: { might: 3, precision: 3, agility: 1, endurance: 13, wits: 3, resolve: 7 },
    skills: ['Gnaw'],
    deathText: 'The pillbug curls up tight and does not uncurl.',
    respawn: BACK_SOON,
    twins: 1,
  },
  {
    id: 'cave-roach',
    name: 'A Cave Roach',
    shortName: 'roach',
    keywords: ['roach', 'cave roach', 'cockroach', 'bug'],
    shortLook: 'A cockroach as long as a brick, the colour of old varnish. Its feelers are longer than it is.',
    description:
      'A cockroach as long as a brick, the colour of old varnish. Its feelers are longer than it is. It stands very still until you move, and then it moves too. One wing case does not quite close.',
    roomText: 'A cave roach as long as a brick waits in the silt.',
    level: 1,
    rank: 'training',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 3, precision: 5, agility: 11, endurance: 3, wits: 3, resolve: 5 },
    skills: ['Gnaw'],
    deathText: 'The roach flips onto its back, kicks twice and stops.',
    respawn: BACK_SOON,
    twins: 1,
  },
  {
    id: 'cave-centipede',
    name: 'A Dog-Sized Centipede',
    shortName: 'centipede',
    keywords: ['centipede', 'dog-sized centipede', 'bug'],
    shortLook: 'A centipede as long as a dog, red-brown and flat. Its legs move in waves that never quite finish.',
    description:
      'A centipede as long as a dog, red-brown and flat. Its legs move in waves that never quite finish. The head turns to follow you while the rest of it carries on walking. Its pincers open and shut without a sound.',
    roomText: 'A dog-sized centipede winds between the pillars.',
    level: 1,
    rank: 'training',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 7, precision: 5, agility: 7, endurance: 5, wits: 1, resolve: 5 },
    skills: ['Worrying Bite'],
    deathText: 'The centipede knots itself up and goes slack.',
    respawn: BACK_SOON,
  },
  {
    id: 'velvet-mite',
    name: 'A Velvet Mite',
    shortName: 'mite',
    keywords: ['mite', 'velvet mite', 'bug'],
    shortLook: 'A mite the size of a fist, furred in scarlet. It is the brightest thing underground, and knows it.',
    description:
      'A mite the size of a fist, furred in scarlet. It is the brightest thing underground, and knows it. The velvet stands up when you come close. It walks as if the mud were warm.',
    roomText: 'A fist-sized velvet mite sits on a shelf of fungus.',
    level: 1,
    rank: 'training',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'dull',
    attributes: { might: 3, precision: 7, agility: 9, endurance: 3, wits: 3, resolve: 5 },
    skills: ['Pounce'],
    deathText: 'The mite bursts softly into red fluff.',
    respawn: BACK_SOON,
  },
  {
    id: 'stag-beetle',
    name: 'A Cinder-Shell Stag Beetle',
    shortName: 'beetle',
    keywords: ['beetle', 'stag beetle', 'cinder-shell', 'bug'],
    shortLook: 'A stag beetle with a shell like a banked fire, black over dull orange. Its jaws are as long as your forearm.',
    description:
      'A stag beetle with a shell like a banked fire, black over dull orange. Its jaws are as long as your forearm. Warm air rises off its back. It lowers its head at you and leaves it there.',
    roomText: 'A cinder-shell stag beetle blocks the bent bars.',
    level: 1,
    rank: 'training',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 7, precision: 3, agility: 1, endurance: 13, wits: 1, resolve: 5 },
    skills: ['Husking Jaws'],
    deathText: 'The beetle settles like a fire going out.',
    respawn: BACK_SOON,
  },
  {
    id: 'vinegaroon',
    name: 'The Null-Sweeper Vinegaroon',
    shortName: 'vinegaroon',
    keywords: ['vinegaroon', 'null-sweeper', 'null sweeper', 'albino vinegaroon', 'albino', 'whip scorpion'],
    shortLook: 'A whip scorpion bleached as white as candle wax, as big as a hound. A brass NULL-SWEEPER tag is wired to its carapace, and the air around it stings your eyes.',
    description:
      'A bleached tail-scorpion as pale as tallow wax, as big as a hound. A tarnished brass tag stamped NULL-SWEEPER hangs from a wire band behind its head, and the air around it stings your eyes. It holds its heavy claws folded and its long thin tail upright. Of everything down here, only this has noticed you properly.',
    roomText: 'The Null-Sweeper vinegaroon holds the middle of the vault.',
    level: 1,
    rank: 'training',
    prize: 'mini-boss',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 7, precision: 5, agility: 3, endurance: 9, wits: 1, resolve: 5 },
    skills: ['Vinegar Spray'],
    deathText: 'The vinegaroon lowers its tail, and the sour smell slowly clears.',
    respawn: BACK_SOON,
  },

  // The graveyard.
  {
    id: 'skeleton',
    name: 'A Skeleton',
    shortName: 'skeleton',
    keywords: ['skeleton', 'bones', 'undead', 'soldier'],
    shortLook:
      'Old bones held together by something stubborn. The jaw works slowly, as if remembering how to speak.',
    description:
      'Old bones held together by something stubborn. The jaw works slowly, as if remembering how to speak. Scraps of rotten mail hang from the ribs, and one hand has closed around a blade it never put down. The eye sockets are packed with earth, and they follow you all the same.',
    roomText: 'A skeleton stands knee-deep in a grave, bones clicking.',
    level: 1,
    type: 'brute',
    hostility: 'peaceful',
    alertness: 'dull',
    attributes: { might: 4, precision: 5, agility: 5, endurance: 7, wits: 1, resolve: 8 },
    skills: ['Rusted Cleave'],
    deathText: 'The skeleton comes apart and the bones settle into the grass.',
    loot: ['rusty-blade'],
    twins: 4,
  },
  {
    id: 'zombie',
    name: 'A Zombie',
    shortName: 'zombie',
    keywords: ['zombie', 'corpse', 'undead', 'walker'],
    shortLook:
      'A body that has been in the ground too long and is not finished with it. It moves like a door in a draught.',
    description:
      'A body that has been in the ground too long and is not finished with it. It moves like a door in a draught. Grave mud is caked across the shoulders and in what is left of the hair. It is slow, and it has nowhere else to be.',
    roomText: 'A zombie sways between the headstones, watching you with wet eyes.',
    level: 1,
    type: 'brute',
    attributes: { might: 7, precision: 7, agility: 1, endurance: 11, wits: 1, resolve: 3 },
    skills: ['Dead Weight'],
    hostility: 'hostile',
    alertness: 'dull',
    deathText: 'The zombie folds up and does not get back down.',
    loot: ['gravedigger-gloves', 'grave-mould'],
    twins: 5,
  },
  {
    id: 'ghoul',
    name: 'A Ghoul',
    shortName: 'ghoul',
    keywords: ['ghoul', 'undead', 'eater', 'pale'],
    shortLook:
      'Pale, quick, and hungry. It has been eating what the graves gave up, and it has not been careful about it.',
    description:
      'Pale, quick, and hungry. It has been eating what the graves gave up, and it has not been careful about it. The fingers have grown long from digging. It tilts its head at you the way a cook looks at a cut of meat, and its mouth is wider than a mouth should be.',
    roomText: 'A ghoul crouches by the chapel door, chewing on something.',
    level: 3,
    rank: 'mini-boss',
    type: 'horror',
    attributes: { might: 8, precision: 8, agility: 10, endurance: 3, wits: 6, resolve: 1 },
    skills: ['Carrion Bite', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The ghoul goes down hard and stays down.',
    loot: ['loam-mace', 'slate-buckler', 'chapel-candlestick'],
  },

  // Arachnos.
  {
    id: 'giant-spider',
    name: 'A Giant Spider',
    shortName: 'spider',
    keywords: ['spider', 'giant', 'arachnos', 'web'],
    shortLook:
      'Grey and patient, as wide across as a door and no taller than a dog. Its eyes turn to follow you and its front legs test the silk under its weight.',
    description:
      'Grey and patient, as wide across as a door and no taller than a dog. Its eyes turn to follow you and its front legs test the silk under its weight. Coarse hair stands up along each joint, beaded with mist. It does not hurry, because nothing on this path has ever needed hurrying for.',
    roomText: 'A spider the size of a dog stands across the path, and the web trembles with its weight.',
    level: 2,
    type: 'beast',
    attributes: { might: 7, precision: 5, agility: 8, endurance: 6, wits: 4, resolve: 3 },
    skills: ['Pounce'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The spider curls up in its own legs and the web rings like a plucked wire.',
    loot: ['spider-silk'],
  },
  {
    id: 'hollow-spider',
    name: 'The Wrapped Spider',
    shortName: 'wrapped spider',
    keywords: ['spider', 'wrapped', 'cocoon', 'hollow', 'silk', 'pale'],
    shortLook:
      'Long-legged and pale, with silk still webbed across its eyes. Something wrapped it and hung it here to keep, and it has not forgiven that.',
    description:
      'Long-legged and pale, with silk still webbed across its eyes. Something wrapped it and hung it here to keep, and it has not forgiven that. The belly is shrunken and the legs shake when they take weight. It is starving, and you are the first thing to come within reach.',
    roomText: 'A pale spider hangs in the silk, wrapped tight and still moving.',
    releaseText:
      'The silk splits and a pale spider drops out, legs first, already turning toward you.',
    level: 2,
    type: 'beast',
    attributes: { might: 3, precision: 6, agility: 11, endurance: 6, wits: 2, resolve: 5 },
    skills: ['Starved Bite'],
    hostility: 'hostile',
    alertness: 'ordinary',
    dormant: true,
    deathText: 'The pale spider curls up in its own legs and goes still.',
    respawn: false,
    loot: ['spider-silk'],
  },
  {
    id: 'hunter-spider',
    name: 'A Hunter Spider',
    shortName: 'hunter',
    keywords: ['spider', 'hunter', 'arachnos', 'pool'],
    shortLook:
      'Long-legged and thin, built for the water rather than the trees. It has been drinking, and it is still thirsty.',
    description:
      'Long-legged and thin, built for the water rather than the trees. It has been drinking, and it is still thirsty. Its front legs are held up and slightly apart, like hands about to clap. Ripples spread on the black water where its feet touch, and none of them reach you.',
    roomText: 'Something long-legged is drinking at the pool, and it has turned its eyes toward you.',
    level: 3,
    type: 'beast',
    attributes: { might: 6, precision: 7, agility: 11, endurance: 1, wits: 10, resolve: 1 },
    skills: ['Ambush'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The hunter spider comes apart and its legs go out across the water.',
    loot: ['cobweb-wraps', 'spider-silk'],
  },
  {
    id: 'queen-spider',
    name: 'The Queen Spider',
    shortName: 'queen',
    keywords: ['queen', 'spider', 'arachnos', 'brood'],
    shortLook:
      'Pale as a grub and enormous, too big for the hollow she has made. Her abdomen is banded with old scars and her brood sacs hang behind her like pale lamps.',
    description:
      'Pale as a grub and enormous, too big for the hollow she has made. Her abdomen is banded with old scars and her brood sacs hang behind her like pale lamps. All eight eyes are dull, and all of them are on you. Torn web trails from her legs, and when she breathes the walls of the lair move with her.',
    roomText: 'The Queen Spider fills the far end of the lair, pale and enormous, and she has noticed you.',
    level: 5,
    rank: 'boss',
    type: 'beast',
    attributes: { might: 10, precision: 10, agility: 1, endurance: 7, wits: 7, resolve: 7 },
    skills: ['Venom Bite', 'Crushing Legs', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText:
      'The Queen Spider folds her long legs and is still, and every web in the forest goes slack at once.',
    respawn: false,
    loot: ['earthen-hauberk', 'queen-venom'],
  },

  // The light side of Haon-Dor.
  {
    id: 'mad-hare',
    name: 'A Ferocious Hare',
    shortName: 'hare',
    keywords: ['hare', 'rabbit'],
    shortLook: 'A small, furry creature with long ears, big feet and no doubt at all. It is looking at your knees the way you would look at a pie.',
    description:
      'A small, furry creature with long ears, big feet and no doubt at all. It is looking at your knees the way you would look at a pie. Foam has dried on its chest in a bib. Something has been teaching it to wait.',
    roomText: 'A ferocious hare sits bolt upright, glaring at you.',
    level: 3,
    rank: 'normal',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 6, precision: 7, agility: 11, endurance: 4, wits: 3, resolve: 5 },
    skills: ['Pounce'],
    twins: 1,
    deathText: 'The hare kicks once and is suddenly only a hare.',
    loot: ['hare-foot'],
  },
  {
    id: 'grey-fox',
    name: 'A Grey Fox',
    shortName: 'fox',
    keywords: ['fox', 'grey fox'],
    shortLook: 'A lean fox the colour of ash, with a bird in its jaws. The bird is not dead, and neither of them seems to mind.',
    description:
      'A lean fox the colour of ash, with a bird in its jaws. The bird is not dead, and neither of them seems to mind. It keeps a tree between you and itself at all times. When it blinks, it blinks one eye and then the other.',
    roomText: 'A grey fox watches you round the side of a tree.',
    level: 3,
    rank: 'normal',
    type: 'beast',
    hostility: 'wary',
    alertness: 'ordinary',
    attributes: { might: 5, precision: 8, agility: 9, endurance: 5, wits: 7, resolve: 2 },
    skills: ['Ambush'],
    twins: 1,
    deathText: 'The fox folds up without a sound.',
  },
  {
    id: 'old-buck',
    name: 'An Old Buck',
    shortName: 'buck',
    keywords: ['buck', 'deer', 'stag'],
    shortLook: 'A great deer with antlers like a gate. There are things hanging in the antlers, and some of them are rings.',
    description:
      'A great deer with antlers like a gate. There are things hanging in the antlers, and some of them are rings. It should have run when it heard you. It has been standing still for so long that moss has started on its knees.',
    roomText: 'An old buck lowers its head and does not run.',
    level: 4,
    rank: 'normal',
    type: 'beast',
    hostility: 'wary',
    alertness: 'ordinary',
    attributes: { might: 12, precision: 6, agility: 6, endurance: 8, wits: 3, resolve: 4 },
    skills: ['Antler Charge'],
    twins: 1,
    deathText: 'The buck goes down on its knees, and the antlers dig into the earth.',
    loot: ['antler-crook', 'antler-ring'],
  },
  {
    id: 'log-badger',
    name: 'A Log Badger',
    shortName: 'badger',
    keywords: ['badger', 'log badger'],
    shortLook: 'A badger as wide as it is long, backing out of its den. It was asleep, and it holds you personally responsible.',
    description:
      'A badger as wide as it is long, backing out of its den. It was asleep, and it holds you personally responsible. The claws are for digging, and it has decided to start with you. Its stripes have been worn off on one side from sleeping on them.',
    roomText: 'A badger is backing out of a hole, growling all the way.',
    level: 4,
    rank: 'normal',
    type: 'beast',
    attributes: { might: 8, precision: 6, agility: 4, endurance: 11, wits: 4, resolve: 6 },
    skills: ['Husking Jaws', 'Savage Bite'],
    hostility: 'wary',
    alertness: 'ordinary',
    deathText: 'The badger sits down, scowls, and stops.',
  },
  {
    id: 'carrion-vulture',
    name: 'A Grotesque Vulture',
    shortName: 'vulture',
    keywords: ['vulture', 'bird'],
    shortLook: 'A foul bird, red to the shoulders, standing on somebody it has not finished. It sees you, and you can tell that it is doing a sum.',
    description:
      "A foul bird, red to the shoulders, standing on somebody it has not finished. It sees you, and you can tell that it is doing a sum. Bits of dried gore stick to its beak. There is a collar round its neck, and the name on the collar is a person's name.",
    roomText: 'A grotesque vulture looks up from its meal.',
    level: 4,
    rank: 'normal',
    type: 'beast',
    attributes: { might: 6, precision: 9, agility: 9, endurance: 5, wits: 5, resolve: 5 },
    skills: ['Carrion Bite'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The vulture falls on what it was eating, and it is hard to say where one ends.',
    loot: ['carrion-cloak', 'vulture-collar'],
  },
  {
    id: 'oak-bobcat',
    name: 'An Oak Bobcat',
    shortName: 'bobcat',
    keywords: ['bobcat', 'lynx'],
    shortLook: 'A heavy, tufted cat on a limb no thicker than your arm. It has already jumped, in its head, several times.',
    description:
      'A heavy, tufted cat on a limb no thicker than your arm. It has already jumped, in its head, several times. The bark behind it has been sharpened to white wood. It has let the small birds go, because you are bigger.',
    roomText: 'A bobcat is pacing on the limb above you.',
    level: 5,
    rank: 'normal',
    type: 'beast',
    attributes: { might: 7, precision: 10, agility: 11, endurance: 4, wits: 6, resolve: 4 },
    skills: ['Pounce', 'Ambush'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The cat misses the branch, and you hear it go down through the leaves.',
    loot: ['bobcat-bracers'],
  },
  {
    id: 'stranger-woodcutter',
    name: 'The Other Woodcutter',
    shortName: 'woodcutter',
    keywords: ['woodcutter', 'lumberjack', 'man'],
    shortLook: 'A big man in a heavy checkered smock, with an axe and a friendly face. The face does not move when he talks.',
    description:
      'A big man in a heavy checkered smock, with an axe and a friendly face. The face does not move when he talks. He has the right boots and the right beard, and he asks after your family by name. He has been cutting at the same place on the same tree for some time, and there is no mark on it. Nobody has told him that he blinks too seldom.',
    roomText: 'A woodcutter raises his axe and wishes you good morning.',
    level: 6,
    rank: 'mini-boss',
    type: 'brute',
    attributes: { might: 12, precision: 8, agility: 4, endurance: 10, wits: 3, resolve: 8 },
    skills: ['Heavy Bash', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'He says good morning once more, from the ground, and then he is a heap of wood chips in a checkered shirt.',
    loot: ['cutters-axe'],
  },
  {
    id: 'brown-bear',
    name: 'The Bear of Haon-Dor',
    shortName: 'bear',
    keywords: ['bear', 'brown bear'],
    shortLook: 'A big, brown, furry animal with very large claws and very sharp teeth. It does not resemble those cute little dolls from toy shops at all.',
    description:
      'A big, brown, furry animal with very large claws and very sharp teeth. It does not resemble those cute little dolls from toy shops at all. Half its face is scar, and the scar is in the shape of a hand. It gets up on its back legs, and goes on getting up. Broken iron shafts stick from its shoulder from three different wars.',
    roomText: 'The bear of Haon-Dor fills the back of the cave.',
    level: 6,
    rank: 'boss',
    type: 'beast',
    attributes: { might: 14, precision: 7, agility: 4, endurance: 12, wits: 3, resolve: 5 },
    skills: ['Savage Bite', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The bear comes down like a wall, and the cave is quiet for the first time in years.',
    loot: ['bear-mantle'],
  },

  // Miden'Nir.
  {
    id: 'goblin-scout',
    name: 'A Goblin Scout',
    shortName: 'scout',
    keywords: ['scout', 'goblin'],
    shortLook: 'A small and twisted creature with knotted muscles, painted the colours of a hedge. It is writing you down.',
    description:
      'A small and twisted creature with knotted muscles, painted the colours of a hedge. It is writing you down. The ledger is human skin, and the handwriting is excellent. A bone pipe hangs round its neck, and it keeps touching it.',
    roomText: 'A goblin scout looks from you to its ledger.',
    level: 5,
    rank: 'normal',
    type: 'skirmisher',
    hostility: 'peaceful',
    alertness: 'keen',
    attributes: { might: 5, precision: 9, agility: 12, endurance: 4, wits: 7, resolve: 5 },
    skills: ['Strike'],
    twins: 4,
    deathText: 'The scout falls, still holding its place with one finger.',
    loot: ['goblin-hood'],
  },
  {
    id: 'goblin-archer',
    name: 'A Goblin Archer',
    shortName: 'archer',
    keywords: ['archer', 'goblin'],
    shortLook: 'A goblin with a bow as tall as itself. It shuts one eye, and then, after some thought, the other one.',
    description:
      'A goblin with a bow as tall as itself. It shuts one eye, and then, after some thought, the other one. The shafts are badly made, and all of them hit. Both its thumbs have been replaced with something better.',
    roomText: 'A goblin archer is already pulling back the string.',
    level: 6,
    rank: 'normal',
    type: 'marksman',
    attributes: { might: 7, precision: 14, agility: 10, endurance: 4, wits: 5, resolve: 5 },
    skills: ['Black Arrow'],
    hostility: 'hostile',
    alertness: 'ordinary',
    twins: 6,
    deathText: 'The bow goes off as it falls, and somewhere a tree says thud.',
    loot: ['goblin-bow'],
  },
  {
    id: 'goblin-drummer',
    name: 'A Goblin Drummer',
    shortName: 'drummer',
    keywords: ['drummer', 'goblin', 'drum'],
    shortLook: 'A fat goblin with a drum on its belly and its eyes rolled up white. The sticks are moving, and it does not seem to be the one moving them.',
    description:
      "A fat goblin with a drum on its belly and its eyes rolled up white. The sticks are moving, and it does not seem to be the one moving them. The drum skin has a face on it, and the face is counting. Nobody in Miden'Nir is out of step.",
    roomText: 'A goblin drummer beats time, staring at nothing.',
    level: 6,
    rank: 'normal',
    type: 'hexer',
    attributes: { might: 7, precision: 6, agility: 5, endurance: 9, wits: 8, resolve: 10 },
    skills: ['Marching Beat'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The drummer stops. The drum takes a little longer.',
    twins: 1,
  },
  {
    id: 'plains-worg',
    name: 'A Worg',
    shortName: 'worg',
    keywords: ['worg', 'wolf'],
    shortLook: 'A wolf the size of a pony, with a saddle sore on its back. Nothing has ridden it lately and kept both legs.',
    description:
      'A wolf the size of a pony, with a raw harness sore on its back. Nothing has ridden it lately and kept both legs. It circles to the left. It has learned that people carrying steel do not like the left.',
    roomText: 'A worg comes round you from the left.',
    level: 7,
    rank: 'normal',
    type: 'beast',
    attributes: { might: 12, precision: 10, agility: 10, endurance: 7, wits: 5, resolve: 4 },
    skills: ['Worrying Bite', 'Savage Bite'],
    hostility: 'hostile',
    alertness: 'watchful',
    twins: 4,
    deathText: 'The worg snaps at the air, and then the air wins.',
    loot: ['worg-collar'],
  },
  {
    id: 'goblin-lieutenant',
    name: 'A Goblin Lieutenant',
    shortName: 'lieutenant',
    keywords: ['lieutenant', 'goblin'],
    shortLook: 'A goblin in half a suit of human armor, shouting at a wall. The wall has been lined up, inspected and found wanting.',
    description:
      'A goblin in half a suit of human armor, shouting at a wall. The wall has been lined up, inspected and found wanting. It has a moustache drawn on with charcoal. The medals are tin lids, and it earned every one of them.',
    roomText: 'A goblin lieutenant turns from shouting at the wall, and starts on you.',
    level: 7,
    rank: 'mini-boss',
    type: 'brute',
    attributes: { might: 10, precision: 9, agility: 7, endurance: 8, wits: 7, resolve: 7 },
    skills: ['Strike', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The lieutenant falls at attention.',
    loot: ['lieutenants-cuirass'],
    twins: 1,
  },
  {
    id: 'jagged-wyvern',
    name: 'A Jagged Wyvern',
    shortName: 'wyvern',
    keywords: ['wyvern', 'dragon'],
    shortLook: 'This huge winged creature slowly circles just above your head, squawking very loudly. Its tail is a barbed sting, blue at the tip.',
    description:
      'This huge winged creature slowly circles just above your head, squawking very loudly. Its tail is a barbed sting, blue at the tip. One of its wings has been patched with sailcloth, by somebody with neat stitches. It lands on the carcasses as if they had been kept for it.',
    roomText: 'A wyvern slowly circles, just above your head.',
    level: 8,
    rank: 'mini-boss',
    type: 'beast',
    attributes: { might: 13, precision: 10, agility: 11, endurance: 7, wits: 4, resolve: 6 },
    skills: ['Venom Bite', 'Wing Buffet'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The wyvern folds in the air and comes down through the branches.',
    loot: ['wyvern-ring'],
  },
  {
    id: 'dark-horseman',
    name: 'The Dark Horseman',
    shortName: 'horseman',
    keywords: ['horseman', 'rider', 'horse'],
    shortLook: 'The man is obviously an outlaw, and has no qualms about slashing you into little bits. The horse has no qualms either, and no head.',
    description:
      'The man is obviously an outlaw, and has no qualms about slashing you into little bits. The horse has no qualms either, and no head. His mantle hangs straight down whichever way he rides. He raises his brimmed helm, and there is only more dark under it.',
    roomText: 'A dark horseman is here, quite still, on his black steed.',
    level: 8,
    rank: 'mini-boss',
    type: 'horror',
    attributes: { might: 11, precision: 12, agility: 8, endurance: 7, wits: 7, resolve: 6 },
    skills: ['Riding Cut'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The rider falls, and the horse walks on into the trees and is not there.',
    loot: ['horseman-boots'],
  },
  {
    id: 'goblin-warlord',
    name: 'The Goblin Warlord',
    shortName: 'warlord',
    keywords: ['warlord', 'leader', 'goblin'],
    shortLook: 'A tall goblin sits on a human crate, reading. It marks its page before it picks up the cleaver.',
    description:
      'A tall goblin sits on a human crate, reading. It marks its page before it picks up the cleaver. It speaks to you in better grammar than your own, and it knows your name and your level. "They told us you would come," it says. "They have told us every time." There is a small brass 10023 pinned to its lapel, upside down.',
    roomText: 'The goblin warlord marks its page and reaches for a cleaver.',
    level: 8,
    rank: 'boss',
    type: 'brute',
    attributes: { might: 10, precision: 9, agility: 7, endurance: 8, wits: 10, resolve: 7 },
    skills: ['Heavy Bash', 'Marching Beat'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: '"Again, then," says the warlord, quite tired, and dies.',
    loot: ['warlords-cleaver'],
  },

  // The sewers.
  {
    id: 'pale-lemure',
    name: 'A Pale Lemure',
    shortName: 'lemure',
    keywords: ['lemure', 'blob'],
    shortLook: 'It looks like a person made by somebody who had been told about people. The eyes are big and yellow, and it has put them both on the same side.',
    description:
      'It looks like a person made by somebody who had been told about people. The eyes are big and yellow, and it has put them both on the same side. It does not look interested in you at all, but it comes on anyway. Under the skin there is a half of a face, going round slowly.',
    roomText: 'A pale lemure slithers toward you.',
    level: 7,
    rank: 'normal',
    type: 'horror',
    attributes: { might: 8, precision: 8, agility: 3, endurance: 19, wits: 1, resolve: 9 },
    skills: ['Dead Weight'],
    hostility: 'hostile',
    alertness: 'ordinary',
    twins: 1,
    deathText: 'The lemure comes apart in three pieces, and each one sighs.',
  },
  {
    id: 'blackwater-snake',
    name: 'A Blackwater Snake',
    shortName: 'snake',
    keywords: ['snake', 'blackwater snake'],
    shortLook: 'A snake with near black skin and small white diamonds all over its head. They are arranged like a map, and the map is of these pipes.',
    description:
      'A snake with near black skin and small white diamonds all over its head. They are arranged like a map, and the map is of these pipes. A thin green stripe runs down its back. It swims without making a ripple, and looks at your heel.',
    roomText: 'A black snake is lying along the pipe at the height of your face.',
    level: 7,
    rank: 'normal',
    type: 'beast',
    hostility: 'wary',
    alertness: 'ordinary',
    attributes: { might: 6, precision: 12, agility: 15, endurance: 5, wits: 6, resolve: 4 },
    skills: ['Venomous Strike'],
    twins: 2,
    deathText: 'The snake ties itself in a knot and does not undo it.',
    loot: ['snakeskin-wrap'],
  },
  {
    id: 'drain-beetle',
    name: 'A Drain Beetle',
    shortName: 'beetle',
    keywords: ['beetle', 'drain beetle', 'insect'],
    shortLook: 'Now, you have seen beetles, but this one is enormous. It stretches from one side of the pipe to the other, and it is coming along the pipe.',
    description:
      'Now, you have seen beetles, but this one is enormous. It stretches from one side of the pipe to the other, and it is coming along the pipe. The shell is scored with old steel cuts. It waves its six legs about and makes some strange skittering noises, and something behind the wall answers.',
    roomText: 'A drain beetle fills the pipe from side to side.',
    level: 8,
    rank: 'normal',
    type: 'beast',
    hostility: 'peaceful',
    alertness: 'dull',
    attributes: { might: 13, precision: 6, agility: 2, endurance: 21, wits: 1, resolve: 8 },
    skills: ['Husking Jaws'],
    deathText: "The beetle's legs fold in, one, two, three, and the shell rings on the concrete.",
    loot: ['beetle-shell-shield'],
  },
  {
    id: 'two-headed-jones',
    name: 'Cruncher Jones',
    shortName: 'jones',
    keywords: ['jones', 'ettin', 'cruncher'],
    shortLook: 'At first sight you thought Jones was an orc, but then he came closer and you saw his second head. The second head is asleep, and Jones is whispering so as not to wake it.',
    description:
      "At first sight you thought Jones was an orc, but then he came closer and you saw his second head. The second head is asleep, and Jones is whispering so as not to wake it. He wears an animal skin, filthy and moth eaten, with the animal's face still on it. There are dead mice on his sash, hung by size. Jones really stinks.",
    roomText: 'Cruncher Jones puts a finger to one pair of lips.',
    level: 8,
    rank: 'mini-boss',
    type: 'brute',
    attributes: { might: 17, precision: 8, agility: 3, endurance: 12, wits: 3, resolve: 8 },
    skills: ['Heavy Bash', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The sleeping head wakes, looks at the other one, and says, "Now look what you did."',
    loot: ['cruncher-gauntlets'],
  },
  {
    id: 'drain-hag',
    name: 'The Drain Hag',
    shortName: 'hag',
    keywords: ['hag', 'drain hag', 'woman'],
    shortLook: 'Big yellow eyes and sharp teeth come up out of the water, and then a good deal of wet green hair. She is so ghastly looking that you feel sorry for the water.',
    description:
      'Big yellow eyes and sharp teeth come up out of the water, and then a good deal of wet green hair. She is so ghastly looking that you feel sorry for the water. She has small sharp horns, and has tied a ribbon on one. She has been singing the song that your mother sang, and she has some of the words wrong.',
    roomText: 'A hag stands in the pool to her chin, singing with her mouth full.',
    level: 9,
    rank: 'mini-boss',
    type: 'hexer',
    attributes: { might: 8, precision: 9, agility: 8, endurance: 8, wits: 11, resolve: 10 },
    skills: ['Drink Deep', 'Ambush'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'She sinks, still singing, and the bubbles finish the verse.',
    loot: ['hag-comb'],
  },
  {
    id: 'grey-wanderer',
    name: 'A Grey Wanderer',
    shortName: 'wanderer',
    keywords: ['wanderer', 'man', 'grey wanderer'],
    shortLook: 'He is very thin, and dressed in a gray shroud. He stares at you with a piercing gaze, and there are no eyes behind it.',
    description:
      'He is very thin, and dressed in a gray shroud. He stares at you with a piercing gaze, and there are no eyes behind it. He walks the pipes with one hand on the wall, as if he were reading it. When he speaks it is a list of streets, and Midgaard does not have any of them.',
    roomText: 'A grey wanderer stops, and turns his face to you.',
    level: 9,
    rank: 'normal',
    type: 'horror',
    attributes: { might: 7, precision: 11, agility: 10, endurance: 7, wits: 11, resolve: 8 },
    skills: ['Piercing Gaze'],
    hostility: 'hostile',
    alertness: 'ordinary',
    twins: 1,
    deathText: 'He says the name of one more street, and is only a cloak.',
  },
  {
    id: 'pipe-homunculus',
    name: 'A Homunculus',
    shortName: 'homunculus',
    keywords: ['homunculus', 'creature'],
    shortLook: 'It is about eighteen inches tall, with greenish skin, leathery wings and a face stamped like a mint-mark. It drops from the roof and lands on the word "hello".',
    description:
      'It is about eighteen inches tall, with greenish skin, leathery wings and a face stamped like a mint-mark. It drops from the roof and lands on the word "hello". The teeth drip something that smokes on the concrete. Somebody made it, and signed it on the sole of the foot.',
    roomText: 'A homunculus hangs from the roof by its toes, smiling.',
    level: 10,
    rank: 'normal',
    type: 'skirmisher',
    attributes: { might: 6, precision: 11, agility: 16, endurance: 4, wits: 13, resolve: 7 },
    skills: ['Ambush', 'Starved Bite'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'It shrinks as it falls, and what lands is a doll.',
    loot: ['homunculus-vial'],
  },
  {
    id: 'valve-keeper',
    name: 'The Keeper of the Valves',
    shortName: 'keeper',
    keywords: ['keeper', 'mudmonster', 'valve keeper'],
    shortLook: 'It is a huge figure made up from mud alone, in the remains of a blue uniform. It has seven fingers on each hand, and every one is on a wheel.',
    description:
      'It is a huge figure made up from mud alone, in the remains of a blue tunic. It has seven fingers on each hand, and every one is on a wheel. It sees you and makes a small sound of annoyance, as one does when a telephone chimes. A name plate is sunk in the mud of its chest, and it says only MAINTENANCE. Where you look at it too long, the mud has begun to look like you.',
    roomText: 'The Keeper of the Valves looks round, with all its hands full.',
    level: 10,
    rank: 'boss',
    type: 'sentinel',
    attributes: { might: 12, precision: 9, agility: 3, endurance: 16, wits: 7, resolve: 10 },
    skills: ['Dead Weight', 'Scalding Pipe'],
    hostility: 'hostile',
    alertness: 'watchful',
    regrows: 3,
    deathText: 'The Keeper slumps against the wheels. One of them turns, and over your head it begins to rain indoors.',
    loot: ['keepers-greatcoat'],
  },

  // The Orc Enclave.
  {
    id: 'orc-hunter',
    name: 'An Orc Hunter',
    shortName: 'hunter',
    keywords: ['hunter', 'orc'],
    shortLook: 'He looks angry, desperate, and maybe a little sick. His green skin is mottled, and he limps, though his pike-pole stays steady.',
    description:
      'He looks angry, desperate, and maybe a little sick. His green skin is mottled, and he limps, though his pike-pole stays steady. There is a numbered tag wired to his ear, and he has tried to cut the ear off. He is hunting for twelve.',
    roomText: 'An orc hunter looks at you with hateful eyes.',
    level: 9,
    rank: 'normal',
    type: 'skirmisher',
    hostility: 'wary',
    alertness: 'ordinary',
    attributes: { might: 12, precision: 12, agility: 9, endurance: 9, wits: 6, resolve: 6 },
    skills: ['Strike', 'Ambush'],
    twins: 1,
    deathText: 'He looks past you, at the cave, and tries to get up again.',
  },
  {
    id: 'orc-digger',
    name: 'An Orc Digger',
    shortName: 'digger',
    keywords: ['digger', 'orc'],
    shortLook: 'An orc woman with a pick, grey to the eyebrows with rock dust. She does not stop digging to look at you, and the pick does not slow down when it gets to you.',
    description:
      'An orc woman with a pick, grey to the eyebrows with rock dust. She does not stop digging to look at you, and the pick does not slow down when it gets to you. Her hands are bandaged with strips of a wedding gown. She digs away from the sound of the hum.',
    roomText: 'An orc digger turns, pick and all.',
    level: 9,
    rank: 'normal',
    type: 'brute',
    hostility: 'wary',
    alertness: 'dull',
    attributes: { might: 16, precision: 6, agility: 5, endurance: 14, wits: 3, resolve: 10 },
    skills: ['Heavy Bash'],
    twins: 1,
    deathText: 'The pick stands upright in the floor, and she does not.',
    loot: ['diggers-pick'],
  },
  {
    id: 'orc-shaman',
    name: 'An Orc Shaman',
    shortName: 'shaman',
    keywords: ['shaman', 'orc'],
    shortLook: 'An old orc draped in teeth and twists of grass. He is praying to anybody, one after another, in alphabetical order.',
    description:
      'An old orc draped in teeth and twists of grass. He is praying to anybody, one after another, in alphabetical order. The paint on his face is the same warning sign that is on the wall. He throws a handful of sparks at you without opening his eyes.',
    roomText: 'An orc shaman works his way down a list of gods.',
    level: 10,
    rank: 'normal',
    type: 'hexer',
    attributes: { might: 6, precision: 10, agility: 6, endurance: 8, wits: 14, resolve: 13 },
    skills: ['Cinder Bolt', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'He gets to the end of the list, and nobody has answered.',
    loot: ['shaman-charm'],
  },
  {
    id: 'twisted-orc',
    name: 'A Twisted Orc',
    shortName: 'twisted orc',
    keywords: ['twisted orc', 'mutant', 'orc'],
    shortLook: 'A horribly changed orc stands here, gibbering. It does not even appear to have registered your arrival, until it has.',
    description:
      'A horribly changed orc stands here, gibbering. It does not even appear to have registered your arrival, until it has. Its body is a twisted wreck of orc, man, beast, and what-not. One of the arms is trying to hold the other one back.',
    roomText: 'A twisted orc is talking to itself, in two voices.',
    level: 10,
    rank: 'normal',
    type: 'brute',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 13, precision: 8, agility: 5, endurance: 19, wits: 2, resolve: 10 },
    skills: ['Frenzy'],
    regrows: 2,
    twins: 1,
    deathText: 'Both voices stop, and one of them says thank you.',
  },
  {
    id: 'orc-chief',
    name: 'The Orc Chief',
    shortName: 'chief',
    keywords: ['chief', 'orc'],
    shortLook: 'He wears a wreath of oak leaves to show he is a leader, and hefts a Jagged Iron War-Cleaver to show he is a warrior. You wonder how good he is at both.',
    description:
      'He wears a wreath of oak leaves to show he is a leader, and hefts a Jagged Iron War-Cleaver to show he is a warrior. You wonder how good he is at both. He has put himself between you and the sickroom. "Not them," he says, in your language, and he has plainly practised it. "Not again."',
    roomText: 'The orc chief gets up from an armchair, and goes on getting up.',
    level: 11,
    rank: 'boss',
    type: 'brute',
    attributes: { might: 15, precision: 10, agility: 6, endurance: 12, wits: 7, resolve: 10 },
    skills: ['Rusted Cleave', 'Dead Weight'],
    // He is set back to 85% of his health the first time he is brought to half.
    startsWith: 80,
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The chief falls across the doorway, so that you will have to step over him.',
    loot: ['chiefs-girdle'],
  },
  {
    id: 'broken-thing',
    name: 'A Broken Thing',
    shortName: 'thing',
    keywords: ['thing', 'broken thing', 'mutant'],
    shortLook: 'It might have been an orc, once. Now it is a living terror, pushing everything out of its way to get at you.',
    description:
      'It might have been an orc, once. Now it is a living terror, pushing everything out of its way to get at you. A length of chain swings from one wrist, and it has learned to use that. It has three shadows.',
    roomText: 'A broken thing rushes at you!',
    level: 11,
    rank: 'normal',
    type: 'horror',
    attributes: { might: 18, precision: 11, agility: 12, endurance: 12, wits: 2, resolve: 5 },
    skills: ['Frenzy', 'Savage Bite'],
    hostility: 'hostile',
    alertness: 'dull',
    regrows: 2,
    twins: 1,
    deathText: 'It folds up small, and for a moment it is the size of a child.',
    loot: ['chain-cuff'],
  },
  {
    id: 'caged-terror',
    name: 'The Two Hundred and Twelfth',
    shortName: 'subject',
    keywords: ['subject', 'two hundred and twelfth', '212'],
    shortLook: 'It sits up on the operating table and undoes the last strap by itself. It has been made out of eleven others, and they do not agree.',
    description:
      'It sits up on the operating table and undoes the last strap by itself. It has been made out of eleven others, and they do not agree. The stitches are very neat. The number 212 is inked on every part of it, in case of loss.',
    roomText: 'Something numbered 212 swings its legs off the table.',
    level: 12,
    rank: 'mini-boss',
    type: 'horror',
    attributes: { might: 15, precision: 14, agility: 10, endurance: 13, wits: 5, resolve: 6 },
    skills: ['Crushing Legs', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'watchful',
    regrows: 2,
    deathText: 'It lies down again, politely, and puts its arms where the straps were.',
  },
  {
    id: 'elstar',
    name: 'Elstar the Unmaker',
    shortName: 'elstar',
    keywords: ['elstar', 'elf', 'wizard'],
    shortLook: 'An elven wizard looks at you archly over his round glass frames. He has blood to the elbows, and a very clean ruff.',
    description:
      'An elven wizard looks at you archly over his round glass frames. He has blood to the elbows, and a very clean ruff. "You remember how it was before," he says. "How marvellous. Do lie down." His shadow on the wall is sitting at a different desk. He is only frightened of one thing, and it is the letter under his blotter.',
    roomText: 'Elstar wipes his quill and looks at you with real interest.',
    level: 12,
    rank: 'boss',
    type: 'hexer',
    attributes: { might: 6, precision: 12, agility: 10, endurance: 8, wits: 16, resolve: 11 },
    skills: ['Cinder Bolt', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: '"But who will finish the notes?" says Elstar, and bleeds on them.',
    loot: ['unmakers-robe'],
  },

  // The old mines.
  {
    id: 'deep-centipede',
    name: 'A Deep Centipede',
    shortName: 'centipede',
    keywords: ['centipede', 'insect'],
    shortLook: 'It looks completely harmless, for as long as you can only see the front of it. It keeps on coming out of the wall.',
    description:
      "It looks completely harmless, for as long as you can only see the front of it. It keeps on coming out of the wall. The shell is the white of things that have never been looked at. It has a miner's bootlace on its ninth leg, tied in a neat knot.",
    roomText: 'A centipede is coming out of the wall, and has been for a while.',
    level: 11,
    rank: 'normal',
    type: 'beast',
    hostility: 'wary',
    alertness: 'watchful',
    attributes: { might: 10, precision: 14, agility: 14, endurance: 14, wits: 3, resolve: 5 },
    skills: ['Venomous Strike'],
    twins: 2,
    deathText: 'The front stops first. The news takes some time to reach the back.',
  },
  {
    id: 'kobold-trapper',
    name: 'A Kobold Trapper',
    shortName: 'kobold',
    keywords: ['kobold', 'trapper'],
    shortLook: 'An ugly little creature hung with wire, hooks and springs. It is standing very carefully, and you begin to wonder about where you are standing.',
    description:
      'An ugly little creature hung with wire, hooks and springs. It is standing very carefully, and you begin to wonder about where you are standing. It is missing four fingers, and has put springs there too. It giggles each time you lift a foot.',
    roomText: 'A kobold trapper giggles, and looks at your feet.',
    level: 11,
    rank: 'normal',
    type: 'marksman',
    attributes: { might: 7, precision: 15, agility: 16, endurance: 6, wits: 11, resolve: 5 },
    skills: ['Ambush'],
    hostility: 'hostile',
    alertness: 'watchful',
    twins: 3,
    deathText: 'It falls on one of its own, and there is a click.',
    loot: ['trapper-gloves'],
  },
  {
    id: 'rock-viper',
    name: 'A Rock Viper',
    shortName: 'viper',
    keywords: ['viper', 'snake', 'rock viper'],
    shortLook: 'This heavy-bodied snake is gray with black bands, and as thick as your leg. It was the third boulder from the left until you came up the path.',
    description:
      'This heavy-bodied snake is gray with black bands, and as thick as your leg. It was the third boulder from the left until you came up the path. The rattle is made of finger bones, and they are not its own. It has found the warm place in the road, and you are in front of it.',
    roomText: 'One of the boulders by the path is hissing.',
    level: 12,
    rank: 'normal',
    type: 'beast',
    attributes: { might: 12, precision: 16, agility: 14, endurance: 11, wits: 5, resolve: 5 },
    skills: ['Venom Bite'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The viper uncoils, and there is much more of it than you thought.',
    twins: 2,
  },
  {
    id: 'hobgoblin-reaver',
    name: 'A Hobgoblin Reaver',
    shortName: 'hobgoblin',
    keywords: ['hobgoblin', 'reaver'],
    shortLook: "The hobgoblin looks quite dangerous, and is enjoying it. It has sewn miners' badges all over its coat, like a collector.",
    description:
      "The hobgoblin looks quite dangerous, and is enjoying it. It has sewn miners' badges all over its jerkin, like a collector. Its steel has a saw edge on one side, for firewood. It asks you politely to turn round, so that it can see where your badge would go.",
    roomText: 'A hobgoblin reaver looks at your chest for somewhere to start.',
    level: 12,
    rank: 'normal',
    type: 'brute',
    attributes: { might: 15, precision: 14, agility: 7, endurance: 14, wits: 5, resolve: 8 },
    skills: ['Rusted Cleave', 'Strike'],
    hostility: 'hostile',
    alertness: 'watchful',
    twins: 2,
    deathText: 'The badges ring on the stone, all of them, for a surprisingly long time.',
    loot: ['reavers-bracers'],
  },
  {
    id: 'mine-troll',
    name: 'The Mine Troll',
    shortName: 'troll',
    keywords: ['troll', 'mine troll'],
    shortLook: 'It is as tall as two men, and reeks of hide and old grease. Its cuts are closing while you watch.',
    description:
      'It is as tall as two men, and reeks of hide and old grease. Its cuts are closing while you watch. Somebody once cut it nearly in half, and there is a band of scar round its middle. Fire is what it minds.',
    roomText: 'A troll unfolds itself from among the stalagmites.',
    level: 13,
    rank: 'mini-boss',
    type: 'brute',
    attributes: { might: 22, precision: 11, agility: 5, endurance: 23, wits: 0, resolve: 5 },
    skills: ['Hurled Rock'],
    hostility: 'hostile',
    alertness: 'watchful',
    regrows: 6,
    deathText: 'You step back, and watch it for some time, to be sure.',
    loot: ['troll-hide-boots'],
  },
  {
    id: 'lost-warrior',
    name: 'A Lost Warrior',
    shortName: 'warrior',
    keywords: ['warrior', 'lost warrior', 'man'],
    shortLook: 'A tall warrior who has more scars than anyone you have ever seen. He has been looking for the way out since before there was one.',
    description:
      'A tall warrior who has more scars than anyone you have ever seen. He has been looking for the way out since before there was one. He holds his steel well and his pine-brand upside down. He takes you for somebody called Harn, and he has not forgiven Harn.',
    roomText: 'A tall warrior turns, and says, "Harn."',
    level: 13,
    rank: 'normal',
    type: 'brute',
    attributes: { might: 15, precision: 15, agility: 8, endurance: 12, wits: 5, resolve: 11 },
    skills: ['Strike', 'Heavy Bash'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: '"You were right about the left-hand tunnel," he says, and dies.',
    loot: ['lost-warriors-helm'],
  },
  {
    id: 'hill-giant',
    name: 'A Hill Giant',
    shortName: 'giant',
    keywords: ['giant', 'hill giant'],
    shortLook: 'The hill giant looks like he is about nine feet tall, sitting down. He is tossing some rocks around, and some of them have windows.',
    description:
      'The hill giant looks like he is about nine feet tall, sitting down. He is tossing some rocks around, and some of them have windows. You quickly come to the conclusion that he is not very intelligent. He came down the hole after a goat, and has forgotten about both.',
    roomText: 'A hill giant is throwing rocks at the sky, and missing.',
    level: 14,
    rank: 'normal',
    type: 'brute',
    attributes: { might: 25, precision: 10, agility: 4, endurance: 19, wits: 2, resolve: 9 },
    skills: ['Hurled Rock'],
    hostility: 'hostile',
    alertness: 'dull',
    deathText: 'He lands on his back under the hole, and looks at the sky, quite pleased.',
    loot: ['giants-knuckle'],
  },
  {
    id: 'tunnel-wurm',
    name: 'The End of the Tunnel',
    shortName: 'wurm',
    keywords: ['wurm', 'worm', 'end'],
    shortLook: 'You took it for a wall. Then it opened, all the way round, and there were teeth to the back.',
    description:
      'You took it for a wall. Then it opened, all the way round, and there were teeth to the back. It does not eat the rock so much as take it back. Where it has been there is no tunnel, only a place that was never filled in. Set in the skin over one of its eyes is a small brass plate, with a number.',
    roomText: 'The end of the tunnel opens its mouth.',
    level: 14,
    rank: 'boss',
    type: 'beast',
    attributes: { might: 26, precision: 15, agility: 5, endurance: 23, wits: 0, resolve: 0 },
    skills: ['Rusted Cleave', 'Dead Weight'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'It shudders from end to end, and for the first time in two hundred years the tunnel stops getting longer.',
    loot: ['wurmscale-hauberk'],
  },

  // The kingdom of the dwarves.
  {
    id: 'dwarf-sentry',
    name: 'A Dwarf Sentry',
    shortName: 'sentry',
    keywords: ['sentry', 'dwarf', 'guard'],
    shortLook: 'The guard looks very tough and mean, and is stone to the waist. He has stood at his post, and the post has come up to meet him.',
    description:
      'The guard looks very tough and mean, and is stone to the waist. He has stood at his post, and the post has come up to meet him. His beard clinks. He has not been relieved, and he would like to see your pass.',
    roomText: 'A dwarf sentry grinds round to face you.',
    level: 14,
    rank: 'normal',
    type: 'sentinel',
    attributes: { might: 14, precision: 13, agility: 5, endurance: 19, wits: 6, resolve: 12 },
    skills: ['Heavy Bash'],
    hostility: 'wary',
    alertness: 'watchful',
    twins: 2,
    deathText: 'He goes grey from the boots up, and that is all.',
    loot: ['sentry-shield'],
  },
  {
    id: 'dwarf-miner',
    name: 'A Dwarf Mineworker',
    shortName: 'miner',
    keywords: ['miner', 'mineworker', 'dwarf'],
    shortLook: 'He is very dirty, and looks extremely over-worked. He is hammering at the wall, and there is nothing in the wall.',
    description:
      'He is very dirty, and looks extremely over-worked. He is hammering at the wall, and there is nothing in the wall. He has bulging muscles and a stone ear. If he stops hammering he will have to listen to something.',
    roomText: 'A dwarven mineworker pounds at a bare wall.',
    level: 13,
    rank: 'normal',
    type: 'brute',
    hostility: 'wary',
    alertness: 'dull',
    attributes: { might: 19, precision: 11, agility: 5, endurance: 17, wits: 4, resolve: 10 },
    skills: ['Rusted Cleave'],
    twins: 1,
    deathText: 'The hammer falls, and you can hear what he was trying not to.',
  },
  {
    id: 'cave-lizard',
    name: 'A Giant Lizard',
    shortName: 'lizard',
    keywords: ['lizard', 'giant lizard'],
    shortLook: 'This scaly creature looks like it is well adapted to its underground habitat. It is licking a statue, and the statue is getting smaller.',
    description:
      'This scaly creature looks like it is well adapted to its underground habitat. It is licking a statue, and the statue is getting smaller. It eats stone, and lately there has been a great deal of good stone about. It has half a felt brim in its teeth.',
    roomText: 'A giant lizard looks up from licking a statue.',
    level: 13,
    rank: 'normal',
    type: 'beast',
    attributes: { might: 16, precision: 11, agility: 11, endurance: 18, wits: 3, resolve: 7 },
    skills: ['Savage Bite', 'Dead Weight'],
    hostility: 'hostile',
    alertness: 'ordinary',
    twins: 1,
    deathText: 'The lizard rolls over, very full.',
    loot: ['lizardskin-belt'],
  },
  {
    id: 'dwarf-surgeon',
    name: 'The Dwarven Surgeon',
    shortName: 'surgeon',
    keywords: ['surgeon', 'doctor', 'dwarf'],
    shortLook: 'He is a very skilled healer, and extremely tired. He has a chisel in one hand and a hammer in the other, and he is calling it surgery.',
    description:
      'He is a very skilled healer, and extremely tired. He has a chisel in one hand and a hammer in the other, and he is calling it surgery. His smock is red, then grey. "Hold still," he tells you. "They all say it is too early. By the time it is not too early, I need a bigger chisel."',
    roomText: 'A dwarven surgeon looks at your hands, and tuts.',
    level: 14,
    rank: 'normal',
    type: 'hexer',
    hostility: 'peaceful',
    alertness: 'ordinary',
    attributes: { might: 8, precision: 14, agility: 6, endurance: 11, wits: 17, resolve: 13 },
    skills: ['Piercing Gaze', 'Strike'],
    deathText: '"Cold hands," he says, looking at them. "Heavy feet."',
    loot: ['surgeons-loupe', 'surgeons-hammer'],
  },
  {
    id: 'cellar-wraith',
    name: 'The Ninth Guest',
    shortName: 'wraith',
    keywords: ['wraith', 'guest', 'ninth guest'],
    shortLook: 'A black, almost transparent shape is sitting in the only clean chair. It raises an empty glass to you, and the glass is the only solid thing about it.',
    description:
      'A black, almost transparent shape is sitting in the only clean chair. It raises an empty glass to you, and the glass is the only solid thing about it. It came to dinner and was revised between the soup and the fish. It would like very much to know how the meal ended.',
    roomText: 'Something almost transparent raises a glass to you.',
    level: 15,
    rank: 'normal',
    type: 'horror',
    attributes: { might: 8, precision: 14, agility: 17, endurance: 7, wits: 14, resolve: 12 },
    skills: ['Drink Deep', 'Piercing Gaze'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The glass hangs in the air a moment longer, and breaks.',
    loot: ['guests-cloak'],
  },
  {
    id: 'castle-champion',
    name: "The Queen's Champion",
    shortName: 'champion',
    keywords: ['champion', 'dwarf', 'knight'],
    shortLook: 'A dwarf in gold armor, entirely of stone, except for one eye. He has been challenged to single combat by everybody who ever came here, and has never had to move.',
    description:
      'A dwarf in gold armor, entirely of stone, except for one eye. He has been challenged to single combat by everybody who ever came here, and has never had to move. He moves. The gold has run into the cracks of him and set. On his gilded targe is a picture of this door, with you in front of it.',
    roomText: 'A golden statue of a dwarf steps down from its plinth.',
    level: 15,
    rank: 'mini-boss',
    type: 'sentinel',
    attributes: { might: 17, precision: 12, agility: 5, endurance: 19, wits: 5, resolve: 14 },
    skills: ['Heavy Bash', 'Dead Weight'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'He cracks from helm to heel, and there is nobody inside, and there has not been for years.',
    loot: ['champions-plate'],
  },
  {
    id: 'queen-under-stone',
    name: 'The Queen Under Stone',
    shortName: 'queen',
    keywords: ['queen', 'queen under stone', 'dwarf'],
    shortLook: 'She sits on a throne that has grown up round her like a tide. The left half of her is granite, and the right half is furious.',
    description:
      'She sits on a throne that has grown up round her like a tide. The left half of her is granite, and the right half is furious. "Stone cannot be rubbed out," she says. "I have saved every one of them." Forty granite faces are turned to her, and none of them looks saved. Her crown is the only thing in the kingdom that has been dusted today.',
    roomText: 'The Queen Under Stone turns the half of her face that turns.',
    level: 16,
    rank: 'boss',
    type: 'sentinel',
    attributes: { might: 11, precision: 11, agility: 3, endurance: 19, wits: 14, resolve: 17 },
    skills: ['Dead Weight', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The last of her goes grey. All over the kingdom, the hammers stop.',
    loot: ['queens-circlet'],
  },

  // The desert and Thalos.
  {
    id: 'sand-lizard',
    name: 'A Horned Sand Lizard',
    shortName: 'lizard',
    keywords: ['lizard', 'sand lizard', 'horned lizard'],
    shortLook: 'A cute little lizard, if you are standing a long way off. Closer to, it is the size of a rowing boat, and has a tongue to match.',
    description:
      'A cute little lizard, if you are standing a long way off. Closer to, it is the size of a rowing boat, and has a tongue to match. It swims in the sand with only the horns showing. It squirts blood from its eyes, and it has your range.',
    roomText: 'Two horns are coming toward you through the sand.',
    level: 15,
    rank: 'normal',
    type: 'beast',
    hostility: 'wary',
    alertness: 'ordinary',
    attributes: { might: 16, precision: 15, agility: 16, endurance: 14, wits: 4, resolve: 7 },
    skills: ['Pounce', 'Worrying Bite'],
    twins: 1,
    deathText: 'It sinks, and the sand closes, and the horns are left like a gate.',
  },
  {
    id: 'headless-watchman',
    name: 'A Headless Watchman',
    shortName: 'watchman',
    keywords: ['watchman', 'guard', 'headless watchman'],
    shortLook: 'A guard in the green and gold of Thalos, standing where he was put. He has no head, and salutes anyway, to where it would be.',
    description:
      'A guard in the green and gold of Thalos, standing where he was put. He has no head, and salutes anyway, to where it would be. The neck is not cut. It stops, smoothly, like a sentence that somebody has decided against.',
    roomText: 'A headless watchman brings his halberd down to bar the way.',
    level: 16,
    rank: 'normal',
    type: 'sentinel',
    attributes: { might: 17, precision: 16, agility: 7, endurance: 15, wits: 5, resolve: 15 },
    skills: ['Strike', 'Rusted Cleave'],
    hostility: 'hostile',
    alertness: 'ordinary',
    twins: 1,
    deathText: 'The uniform kneels, and empties.',
    loot: ['watchmans-halberd'],
  },
  {
    id: 'thalos-lamia',
    name: 'A Lamia',
    shortName: 'lamia',
    keywords: ['lamia', 'woman'],
    shortLook: 'A strange creature with the upper half of a beautiful woman, and the lower half of a four-legged beast. She licks her lips, and the beast licks its own.',
    description:
      'A strange creature with the upper half of a beautiful woman, and the lower half of a four-legged beast. She licks her lips, and the beast licks its own. She is setting a table for two. She has laid you on it, in her mind, between the bread and the salt.',
    roomText: 'A lamia is waiting here for her next meal, and here you are.',
    level: 16,
    rank: 'normal',
    type: 'beast',
    attributes: { might: 12, precision: 15, agility: 15, endurance: 10, wits: 15, resolve: 8 },
    skills: ['Drink Deep', 'Pounce'],
    hostility: 'hostile',
    alertness: 'watchful',
    twins: 1,
    deathText: 'The woman looks surprised, and the beast looks at the woman.',
    loot: ['lamia-veil'],
  },
  {
    id: 'patient-chest',
    name: 'A Patient Chest',
    shortName: 'mimic',
    keywords: ['mimic', 'chest', 'patient chest'],
    shortLook: 'A strong, wooden chest bound with iron straps, with a heavy padlock on the front. It is the only thing in the market that is not dusty, and it is breathing.',
    description:
      'A strong, wooden chest bound with iron straps, with a heavy iron clasp on the front. It is the only thing in the market that is not dusty, and it is breathing. The tongue sits in the lock-slot like a latch. It has been a barrel, a door and two skeletons under a boulder, and has never been happier than it is as a chest.',
    roomText: 'A strong chest stands in the middle of the square, with its clasp unlatched.',
    level: 16,
    rank: 'normal',
    type: 'sentinel',
    hostility: 'wary',
    alertness: 'dull',
    attributes: { might: 20, precision: 12, agility: 2, endurance: 21, wits: 9, resolve: 11 },
    skills: ['Husking Jaws', 'Dead Weight'],
    deathText: "The lid falls open, and it is full of other people's hands.",
    loot: ['mimic-buckle'],
  },
  {
    id: 'garden-golem',
    name: 'The Garden Golem',
    shortName: 'golem',
    keywords: ['golem', 'garden golem', 'stone golem'],
    shortLook: 'It is a big chunk of rock that has been magically formed into a giant stone creature. It was made to guard the flowers, and there is one left.',
    description:
      'It is a big chunk of rock that has been magically formed into a giant stone creature. It was made to guard the flowers, and there is one left. The flower is in its hand. It has watered it every day from the fountain, and it has not let anybody else near the fountain.',
    roomText: 'A stone golem stands by the fountain, with one flower in its hand.',
    level: 17,
    rank: 'mini-boss',
    type: 'brute',
    attributes: { might: 22, precision: 10, agility: 2, endurance: 26, wits: 2, resolve: 16 },
    skills: ['Crushing Legs', 'Dead Weight'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'It puts the flower down first, very gently.',
    loot: ['golem-heart'],
  },
  {
    id: 'roof-howler',
    name: 'A Roof Howler',
    shortName: 'howler',
    keywords: ['howler', 'roof howler'],
    shortLook: 'Four howls, always in the same order, and this is the thing that does the third. It has a very large mouth, and it has put the rest of itself behind it.',
    description:
      'Four howls, always in the same order, and this is the thing that does the third. It has a very large mouth, and it has put the rest of itself behind it. It runs along the tops of the walls on its hands. It is only quiet when it is falling toward you.',
    roomText: 'A howl stops, right over your head.',
    level: 17,
    rank: 'normal',
    type: 'beast',
    attributes: { might: 15, precision: 16, agility: 22, endurance: 9, wits: 7, resolve: 9 },
    skills: ['Ambush', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    twins: 1,
    deathText: 'The howls go round again, and there is a gap where the third one was.',
    loot: ['howler-claw'],
  },
  {
    id: 'many-eyed-overseer',
    name: 'The Overseer',
    shortName: 'overseer',
    keywords: ['overseer', 'eye', 'eyes'],
    shortLook: 'One great eye hangs in the middle of the tower, in a gold rim, with ten smaller ones round it on stalks. Nine of them are looking at Thalos, and one has been looking at you since you made your character.',
    description:
      'One great eye hangs in the middle of the tower, in a gold rim, with ten smaller ones round it on stalks. Nine of them are looking at Thalos, and one has been looking at you since you made your character. It does not hate you. It is checking you against something. Each time it blinks there is one street fewer. Where you would look for a name there is a small neat label: OBSERVER 2 OF 9. OBSERVER 1 HAS LEFT HIS POST.',
    roomText: 'The Overseer turns its great eye on you, and focuses.',
    level: 18,
    rank: 'boss',
    type: 'horror',
    attributes: { might: 7, precision: 18, agility: 9, endurance: 12, wits: 20, resolve: 15 },
    skills: ['Piercing Gaze', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The eyes close, one at a time, and the last of them looks relieved.',
    loot: ['overseers-ring'],
  },

  // The deep city.
  {
    id: 'web-runner',
    name: 'A Web Runner',
    shortName: 'runner',
    keywords: ['runner', 'web runner', 'spider'],
    shortLook: 'A spider from the waist down, and from the waist up somebody who failed a test. It draws curved steel, and then, with other arms, two more.',
    description:
      'A spider from the waist down, and from the waist up somebody who failed a test. It draws curved steel, and then, with other arms, two more. The face is very beautiful and is not used any more. It runs on the ceiling, so that its hair hangs down toward you.',
    roomText: 'A web runner comes down the wall, headfirst.',
    level: 17,
    rank: 'normal',
    type: 'skirmisher',
    attributes: { might: 15, precision: 16, agility: 20, endurance: 13, wits: 7, resolve: 7 },
    skills: ['Venom Bite', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'watchful',
    twins: 1,
    deathText: 'The legs curl in, and the face is left looking at them.',
    loot: ['runner-silk-sash'],
  },
  {
    id: 'drow-warrior',
    name: 'A Drow Warrior',
    shortName: 'warrior',
    keywords: ['warrior', 'drow', 'drow warrior'],
    shortLook: 'He is as dark as the stone, and his hair is as white as the light he has never seen. He looks annoyed, and it takes very little of him to do it.',
    description:
      'He is as dark as the stone, and his hair is as white as the light he has never seen. He looks annoyed, and it takes very little of him to do it. Both curved steels are out, and you did not see that happen. He steps exactly where you were going to.',
    roomText: 'A drow warrior is standing where there was nobody.',
    level: 17,
    rank: 'normal',
    type: 'brute',
    attributes: { might: 14, precision: 19, agility: 16, endurance: 10, wits: 9, resolve: 10 },
    skills: ['Riding Cut', 'Strike'],
    hostility: 'hostile',
    alertness: 'keen',
    twins: 1,
    deathText: 'He falls without a sound, so as not to give away his position.',
    loot: ['drow-mail'],
  },
  {
    id: 'drow-slaver',
    name: 'The Slavekeeper',
    shortName: 'slavekeeper',
    keywords: ['slavekeeper', 'slaver', 'drow'],
    shortLook: 'A heavy drow with a whip in one hand and a ledger in the other. He has a smile for you, and a column.',
    description:
      'A heavy drow with a whip in one hand and a ledger in the other. He has a smile for you, and a column. The whip has names on it, one for each knot. "Surfacer," he says, writing. "Remembers. That is worth three of the others."',
    roomText: 'The slavekeeper licks his pencil, and looks you over.',
    level: 18,
    rank: 'normal',
    type: 'brute',
    attributes: { might: 17, precision: 16, agility: 11, endurance: 15, wits: 11, resolve: 11 },
    skills: ['Marching Beat', 'Riding Cut'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The ledger falls open at today, and he is in it.',
    loot: ['slavers-lash'],
  },
  {
    id: 'drow-mage',
    name: 'A Drow Mage',
    shortName: 'mage',
    keywords: ['mage', 'drow', 'wizard'],
    shortLook: 'The mage prepares to cast a spell, at you. She is doing it with one hand, and has not looked up from her book.',
    description:
      'The mage prepares to cast a spell, at you. She is doing it with one hand, and has not looked up from her book. The book is called THE WORLD ABOVE: A HISTORY OF ITS ERRORS. She is adding a footnote, and it is you.',
    roomText: 'A drow mage holds up one finger for you to wait.',
    level: 18,
    rank: 'normal',
    type: 'hexer',
    attributes: { might: 7, precision: 17, agility: 12, endurance: 9, wits: 22, resolve: 14 },
    skills: ['Cinder Bolt', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'She marks her place with a burnt finger, and shuts the book.',
    loot: ['mages-focus'],
  },
  {
    id: 'drow-priestess',
    name: 'A Priestess of the Mother',
    shortName: 'priestess',
    keywords: ['priestess', 'drow'],
    shortLook: 'She is shouting orders, and when there is nobody left to shout at, she sees you. A small spider is braiding her hair.',
    description:
      'She is shouting orders, and when there is nobody left to shout at, she sees you. A small spider is braiding her hair. She holds a five-headed scourge, and the heads are awake. "The Mother was told about you," she says. "She was told by the last one of you."',
    roomText: 'A priestess runs out of people to shout at.',
    level: 19,
    rank: 'normal',
    type: 'hexer',
    attributes: { might: 10, precision: 15, agility: 12, endurance: 13, wits: 18, resolve: 16 },
    skills: ['Drink Deep', 'Venom Bite'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The spider finishes the braid, and ties it off.',
    loot: ['priestess-slippers'],
  },
  {
    id: 'drow-weaponsmaster',
    name: 'The Weaponsmaster',
    shortName: 'weaponsmaster',
    keywords: ['weaponsmaster', 'master', 'drow'],
    shortLook: 'He is shadow boxing, and his shadow is losing. He stops, inclines his head, and waits for you to choose a weapon.',
    description:
      'He is shadow boxing, and his shadow is losing. He stops, inclines his head, and waits for you to choose a weapon. He has killed everyone who could have taught him anything else. He does not attack first. He says it would not be interesting.',
    roomText: 'The weaponsmaster inclines his head to you, and waits.',
    level: 19,
    rank: 'mini-boss',
    type: 'skirmisher',
    hostility: 'peaceful',
    alertness: 'keen',
    attributes: { might: 16, precision: 22, agility: 15, endurance: 11, wits: 11, resolve: 9 },
    skills: ['Riding Cut'],
    deathText: '"Ah," he says, very pleased. "A little to the left."',
    loot: ['masters-edge'],
  },
  {
    id: 'mist-handmaiden',
    name: 'A Handmaiden of Mist',
    shortName: 'handmaiden',
    keywords: ['handmaiden', 'mist', 'maiden'],
    shortLook: 'A pale mist forms out of the robes, and puts one on. It is not in a good mood, and it has a great many arms to show it with.',
    description:
      'A pale mist forms out of the shrouds, and puts one on. It is not in a good mood, and it has a great many arms to show it with. There is a face in there, and a pale taper behind the face. Where your steel goes through, the mist is annoyed, and closes.',
    roomText: 'The mist between the shrouds stands up.',
    level: 19,
    rank: 'normal',
    type: 'horror',
    attributes: { might: 10, precision: 15, agility: 21, endurance: 13, wits: 13, resolve: 12 },
    skills: ['Starved Bite', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'keen',
    regrows: 3,
    deathText: 'The robe falls, and the mist goes back to being weather.',
    loot: ['handmaiden-cuffs'],
  },
  {
    id: 'temple-sentinel',
    name: 'An Obsidian Sentinel',
    shortName: 'sentinel',
    keywords: ['sentinel', 'obsidian sentinel', 'statue'],
    shortLook: "A black glass statue of a spider with a knight's head, at the foot of the stairs. You can see yourself in it, and in there you are already running.",
    description:
      "A black glass statue of a spider with a knight's head, at the foot of the stairs. You can see yourself in it, and in there you are already running. It has stood here since before the stairs. When it moves it makes the sound of a window being leaned on.",
    roomText: 'A statue of black glass turns its head with a long squeal.',
    level: 20,
    rank: 'normal',
    type: 'sentinel',
    attributes: { might: 22, precision: 14, agility: 7, endurance: 26, wits: 3, resolve: 15 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'It breaks into ten thousand and twenty-three pieces.',
    loot: ['obsidian-greaves'],
  },
  {
    id: 'drow-champion',
    name: 'The Champion of the First House',
    shortName: 'champion',
    keywords: ['champion', 'drow'],
    shortLook: 'A tall drow in silver mail, sitting on the edge of the pit, feeding it. She wipes her hands before she picks up her pike-staff.',
    description:
      'A tall drow in silver mail, sitting on the edge of the pit, feeding it. She wipes her hands before she picks up her pike-staff. She has won this fight nine hundred times, and the spiders have had nine hundred dinners. She looks at you as you would look at the last biscuit.',
    roomText: 'The champion of the First House wipes her hands, and stands.',
    level: 20,
    rank: 'normal',
    type: 'brute',
    attributes: { might: 18, precision: 20, agility: 15, endurance: 15, wits: 8, resolve: 11 },
    skills: ['Riding Cut', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'She takes one step back, and the pit does the rest.',
    loot: ['champions-vambraces'],
  },
  {
    id: 'matron-who-remembers',
    name: 'The Matron Who Remembers',
    shortName: 'matron',
    keywords: ['matron', 'matron mother', 'drow'],
    shortLook: 'She is very old, and sits before the altar with her hands folded, all eight of them. She has remembered every world so far, and you are in most of them.',
    description:
      'She is very old, and sits before the altar with her hands folded, all eight of them. She has remembered every world so far, and you are in most of them. "You came by the sewers last time," she says. "And once by the sky, when there was a way in by the sky. You always ask the same question." She tells you the question. It is a good one. "I have killed you in every one of them," she says, "because the thing under this stone is asleep, and you are what wakes it."',
    roomText: 'The Matron Who Remembers looks up, and says your name.',
    level: 20,
    rank: 'boss',
    type: 'hexer',
    attributes: { might: 9, precision: 15, agility: 11, endurance: 14, wits: 20, resolve: 18 },
    skills: ['Venom Bite', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: '"Ten thousand and twenty-four," says the Matron, and under the altar something turns over in its sleep.',
    loot: ['matrons-mantle'],
  },

  // The Gothic Temple (levels 18 to 22). All of them take double from cold.
  {
    id: 'naga-hatchling',
    name: 'A Naga Hatchling',
    shortName: 'hatchling',
    keywords: ['hatchling', 'naga hatchling', 'naga'],
    shortLook: 'A snake as long as a door is high, with a child’s round face at one end of it. It smiles at you, and the teeth fold out.',
    description:
      'A snake as long as a door is high, with a child’s round face at one end of it. It smiles at you, and the teeth fold out. It keeps as near to the warm as it can get. When you step between it and the heat it stops smiling.',
    roomText: 'A naga hatchling unwinds from the warm and smiles at you.',
    level: 18,
    rank: 'normal',
    type: 'beast',
    twins: 2,
    weakTo: { cold: 2 },
    attributes: { might: 17, precision: 14, agility: 18, endurance: 14, wits: 8, resolve: 10 },
    skills: ['Venomous Strike'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The hatchling curls up small, and goes cold.',
  },
  {
    id: 'naga-acolyte',
    name: 'A Naga Acolyte',
    shortName: 'acolyte',
    keywords: ['acolyte', 'naga acolyte', 'naga'],
    shortLook: 'From the waist up it is a thin young priest in a stolen surplice, and from the waist down eleven feet of grey snake. It carries an armful of firewood in one hand and a curved knife in the other.',
    description:
      'From the waist up it is a thin young priest in a stolen surplice, and from the waist down eleven feet of grey snake. It carries an armful of firewood in one hand and a curved knife in the other. The surplice has been lined with fur, badly. It has a great deal of wood to fetch before night, and you are in the way.',
    roomText: 'A naga acolyte puts down its firewood and draws a curved knife.',
    level: 18,
    rank: 'normal',
    type: 'skirmisher',
    twins: 1,
    weakTo: { cold: 2 },
    attributes: { might: 13, precision: 17, agility: 19, endurance: 13, wits: 9, resolve: 10 },
    skills: ['Venomous Strike'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The acolyte falls across its firewood, and the fire it was for burns a little lower.',
    loot: ['deep-draught'],
  },
  {
    id: 'naga-temple-guard',
    name: 'A Naga Temple Guard',
    shortName: 'temple guard',
    keywords: ['temple guard', 'guard', 'naga guard', 'naga'],
    shortLook: 'A broad naga, plated to the throat in scales like roof slates, with a pew door for a shield. It fills the way from wall to wall, and is in no hurry.',
    description:
      'A broad naga, plated to the throat in scales like roof slates, with a pew door for a shield. It fills the way from wall to wall, and is in no hurry. Frost has got at one shoulder at some time, and there the slates are cracked and have never healed. It turns that side away from you.',
    roomText: 'A naga temple guard slides across the way and raises a pew door.',
    level: 19,
    rank: 'normal',
    type: 'sentinel',
    twins: 1,
    weakTo: { cold: 2 },
    attributes: { might: 16, precision: 13, agility: 10, endurance: 20, wits: 9, resolve: 16 },
    skills: ['Crushing Legs'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The slates split one after another, and the guard goes down like a roof.',
  },
  {
    id: 'naga-cantor',
    name: 'The Naga Cantor',
    shortName: 'cantor',
    keywords: ['cantor', 'naga cantor', 'naga'],
    shortLook: 'An old white naga is coiled three times round a pillar, beating time with the end of its tail. It sings without ever stopping for breath.',
    description:
      'An old white naga is coiled three times round a pillar, beating time with the end of its tail. It sings without ever stopping for breath. The song is a lullaby with the words taken out and put back in the wrong order. It has been sung every hour for a century, to be sure that nothing here sleeps again.',
    roomText: 'The naga cantor sings on, and looks down at you from the pillar.',
    level: 20,
    rank: 'normal',
    type: 'hexer',
    weakTo: { cold: 2 },
    attributes: { might: 9, precision: 14, agility: 13, endurance: 14, wits: 20, resolve: 17 },
    skills: ['Drink Deep'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The song stops. For a moment the whole church holds its breath, as if it might snow.',
    loot: ['twin-draught'],
  },
  {
    id: 'veiled-medusa',
    name: 'A Veiled Medusa',
    shortName: 'veiled medusa',
    keywords: ['veiled medusa', 'medusa', 'veil'],
    shortLook: 'A tall woman in a grey veil, and the veil is moving. She has chalk dust on her hands, and is lifting one corner of the cloth.',
    description:
      'A tall woman in a grey veil, and the veil is moving. She has chalk dust on her hands, and is lifting one corner of the cloth. The small snakes under it are pressed close to her head for warmth. Where her skin shows it is as smooth and grey as a doorstep.',
    roomText: 'A veiled medusa turns toward you, and lifts one corner of the veil.',
    level: 19,
    rank: 'normal',
    type: 'hexer',
    twins: 1,
    weakTo: { cold: 2 },
    attributes: { might: 8, precision: 15, agility: 13, endurance: 12, wits: 19, resolve: 17 },
    skills: ['Piercing Gaze'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'She sees herself in your blade, and there is one more statue.',
  },
  {
    id: 'medusa-archer',
    name: 'A Medusa Archer',
    shortName: 'medusa archer',
    keywords: ['medusa archer', 'archer', 'medusa'],
    shortLook: 'A medusa sits sideways in the window slit with a horn bow across her knees. Her snakes are all looking in different directions, and nothing gets past them.',
    description:
      'A medusa sits sideways in the window slit with a horn bow across her knees. Her snakes are all looking in different directions, and nothing gets past them. She wears two coats and a blanket, for it is draughty up here. The arrows are tipped with slivers of somebody’s marble hand.',
    roomText: 'A medusa archer swings down from the window slit and sets an arrow to the string.',
    level: 20,
    rank: 'normal',
    type: 'marksman',
    weakTo: { cold: 2 },
    attributes: { might: 11, precision: 21, agility: 18, endurance: 13, wits: 13, resolve: 11 },
    skills: ['Black Arrow'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The bow slides out of her hands, and goes down the stair one step at a time.',
    loot: ['deep-draught'],
  },
  {
    id: 'medusa-sculptor',
    name: 'The Medusa Sculptor',
    shortName: 'sculptor',
    keywords: ['sculptor', 'medusa sculptor', 'medusa'],
    shortLook: 'A medusa with arms like a blacksmith, in a leather apron white with dust. She is taking the fear off a stone face, with a chisel, because it spoils the line.',
    description:
      'A medusa with arms like a blacksmith, in a leather apron white with dust. She is taking the fear off a stone face, with a chisel, because it spoils the line. She works at this end of the cloister, well back from the frost, and has plainly been told off for how many she breaks. She looks you up and down, and reaches for a larger mallet.',
    roomText: 'The medusa sculptor looks you over, and picks up a larger mallet.',
    level: 21,
    rank: 'normal',
    type: 'brute',
    weakTo: { cold: 2 },
    attributes: { might: 21, precision: 16, agility: 11, endurance: 20, wits: 10, resolve: 12 },
    skills: ['Dead Weight'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'She goes over backward among her statues, and is much the best of them.',
  },
  {
    id: 'naga-brood-warden',
    name: 'The Brood Warden',
    shortName: 'brood warden',
    keywords: ['brood warden', 'warden', 'naga warden', 'naga'],
    shortLook: 'The largest naga you have ever seen lies coiled round the whole hatchery, with her chin on her own tail. She has four arms, and there is a warming pan in each.',
    description:
      'The largest naga you have ever seen lies coiled round the whole hatchery, with her chin on her own tail. She has four arms, and there is a warming pan in each. She knows every egg by its name, and says goodnight to each. One tray went cold on her watch, and she has worn a black ribbon since. She has decided that it was you.',
    roomText: 'The Brood Warden uncoils from round the eggs, and goes on uncoiling.',
    level: 21,
    rank: 'mini-boss',
    type: 'brute',
    weakTo: { cold: 2 },
    attributes: { might: 20, precision: 16, agility: 14, endurance: 21, wits: 8, resolve: 11 },
    skills: ['Crushing Legs', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'She folds herself round the warming pans one last time, and then is still.',
    loot: ['sloughed-boots'],
  },
  {
    id: 'gorgon-abbess',
    name: 'The Gorgon Abbess',
    shortName: 'abbess',
    keywords: ['abbess', 'gorgon abbess', 'gorgon'],
    shortLook: 'She stands at the front of the choir with a baton, in a black habit, with her eyes politely shut. The snakes of her hair are braided into a crown, and they are awake.',
    description:
      'She stands at the front of the choir with a baton, in a black habit, with her eyes politely shut. The snakes of her hair are braided into a crown, and they are awake. She conducts the stone singers every evening, and they have never once come in late. A hot brick is tied under each of her sleeves. "You are flat," she says, and opens her eyes.',
    roomText: 'The Gorgon Abbess taps her baton twice, and opens her eyes.',
    level: 21,
    rank: 'mini-boss',
    type: 'hexer',
    weakTo: { cold: 2 },
    attributes: { might: 9, precision: 16, agility: 14, endurance: 14, wits: 20, resolve: 17 },
    skills: ['Piercing Gaze', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The baton breaks. Along the stalls, very softly, the singers finish the verse.',
    loot: ['serpent-queens-belt'],
  },
  {
    id: 'gorgon-queen',
    name: 'The Gorgon Queen',
    shortName: 'gorgon queen',
    keywords: ['gorgon queen', 'queen', 'gorgon'],
    shortLook: 'She sits among the fires with furs to her chin, and a hundred snakes look at you before she does. Below the furs there is a great deal of her, and it goes three times round the room.',
    description:
      'She sits among the fires with furs to her chin, and a hundred snakes look at you before she does. Below the furs there is a great deal of her, and it goes three times round the room. The monks put her to sleep before there was a city, and kept her so with one cold stone and a bell. "I dreamed of snow," she says, "for a thousand years. I will not have it in here again." She says it as you might speak of rats. For all the fires, she is shivering.',
    roomText: 'The Gorgon Queen lets the furs fall, and a hundred snakes turn toward you.',
    level: 22,
    rank: 'boss',
    type: 'hexer',
    weakTo: { cold: 2 },
    attributes: { might: 12, precision: 18, agility: 14, endurance: 15, wits: 18, resolve: 16 },
    skills: ['Piercing Gaze', 'Venom Bite'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The fires go out, one after another, all the way up through the church. High in the spire a bell shakes off its blankets, and it begins to snow.',
    loot: ['serpent-queens-belt', 'sloughed-boots'],
  },

  // Gnome Village.

  // Ylsrim.
  {
    "id": "ylsrim-traveler",
    "name": "A traveler",
    "shortName": "traveler",
    "keywords": [
      "traveler"
    ],
    "description": "He looks a bit worn down, and also a bit shifty. Sand has got into every seam of his coat, and he keeps one hand on his pack. He asks where you are going before you can ask him where he has been.",
    "shortLook": "He looks a bit worn down, and also a bit shifty. Sand has got into every seam of his coat, and he keeps one hand on his pack.",
    "roomText": "A traveler is here.",
    "level": 7,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 16,
      "precision": 6,
      "agility": 7,
      "endurance": 11,
      "wits": 2,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A traveler collapses and moves no more.",
    "loot": [
      "ylsrim-leather-armor"
    ]
  },
  {
    "id": "ylsrim-max",
    "name": "Max, the local armorer",
    "shortName": "max, the local armorer",
    "keywords": [
      "max",
      "local",
      "armorer"
    ],
    "description": "Max is a broad, patient man with a tape measure round his neck and dents in his thumbs. He buys and sells armour, and he is looking at yours. You can see him working out what it would fetch.",
    "shortLook": "Max is a broad, patient man with a tape measure round his neck and dents in his thumbs. He buys and sells armour, and he is looking at yours.",
    "roomText": "Max, the local armorer is here.",
    "level": 8,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 17,
      "precision": 7,
      "agility": 7,
      "endurance": 12,
      "wits": 1,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Max, the local armorer collapses and moves no more.",
    "loot": []
  },
  {
    "id": "ylsrim-shiela",
    "name": "Shiela, the local weapon vendor",
    "shortName": "shiela, the local weapon vendor",
    "keywords": [
      "shiela",
      "local",
      "weapon",
      "vendor"
    ],
    "description": "Shiela buys and sells forged iron, and she keeps the best of it behind her. Her forearms are freckled with old burns. She tests an edge on a hair from her own head while she talks to you.",
    "shortLook": "Shiela buys and sells forged iron, and she keeps the best of it behind her. Her forearms are freckled with old burns.",
    "roomText": "Shiela tends the racks of ironware behind the counter.",
    "level": 8,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 17,
      "precision": 7,
      "agility": 7,
      "endurance": 12,
      "wits": 1,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Shiela, the local weapon vendor collapses and moves no more.",
    "loot": []
  },
  {
    "id": "ylsrim-priest",
    "name": "Ix'Tala, high priestess of the Priests",
    "shortName": "ix'tala, high priestess of the priests",
    "keywords": [
      "ixtala",
      "tala",
      "high",
      "priestess",
      "priests"
    ],
    "description": "Ix'Tala is high priestess of the Dalin religion. She stands very straight and speaks of the truth to anyone who will stop. Those who have wandered from it get the longest of her attention.",
    "shortLook": "Ix'Tala, high priestess of the Dalin religion, stands here. She watches for the wayward.",
    "roomText": "Ix'Tala, high priestess of the Priests is here.",
    "level": 10,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 2,
      "precision": 13,
      "agility": 8,
      "endurance": 2,
      "wits": 17,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Ix'Tala, high priestess of the Priests collapses and moves no more.",
    "loot": []
  },
  {
    "id": "ylsrim-roshd",
    "name": "Roshd Burlyneck, Master Warrior",
    "shortName": "roshd burlyneck, master warrior",
    "keywords": [
      "roshd",
      "burlyneck",
      "master",
      "warrior"
    ],
    "description": "Roshd Burlyneck is the master warrior of the fighters. Immense in size, Roshd stands well over seven feet tall. Long brown hair streams out behind him, and his biceps are so large it would take several hand spans to fit around them. Roshd's armor is worn and covered in dirt as if he has just returned from combat. Roshd initiates new members into the ways of combat.",
    "shortLook": "Roshd Burlyneck is the master warrior of the fighters. Immense in size, Roshd stands well over seven feet tall.",
    "roomText": "Roshd Burlyneck, Master Warrior is here.",
    "level": 10,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 19,
      "precision": 8,
      "agility": 7,
      "endurance": 14,
      "wits": 1,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Roshd Burlyneck, Master Warrior collapses and moves no more.",
    "loot": []
  },
  {
    "id": "ylsrim-segata",
    "name": "Master Hadrun of the Open Hand",
    "shortName": "hadrun",
    "keywords": [
      "hadrun",
      "master"
    ],
    "description": "Stocky and strongly built, this legendary master of martial arts helps train fighters to become the very best they can be, so that they may fulfill their duty. Hadrun fights with open hands and nothing else. For armed combat training, guildmaster Roshd is still the trainer.",
    "shortLook": "Stocky and strongly built, this legendary master of martial arts helps train fighters to become the very best they can be, so that they may fulfill their duty. Hadrun fights with open hands and nothing else.",
    "roomText": "Master Hadrun stands at the edge of the sand, hands open, waiting.",
    "level": 10,
    "rank": "boss",
    "type": "brute",
    "attributes": {
      "might": 19,
      "precision": 8,
      "agility": 7,
      "endurance": 14,
      "wits": 1,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Master Hadrun goes down on one knee, bows to you, and moves no more.",
    "loot": []
  },

  // Blizzard Pass.
  {
    "id": "blizzard-pass-yeti",
    "name": "The Yeti",
    "shortName": "yeti",
    "keywords": [
      "yeti"
    ],
    "description": "A huge, furry yeti rears up in front of you, as wide as a doorway and half as tall again. Ice rattles in its coat when it moves. Its eyes are small, dark and not at all stupid.",
    "shortLook": "A huge, furry yeti rears up in front of you, as wide as a doorway and half as tall again. Ice rattles in its coat when it moves.",
    "roomText": "A huge, furry yeti rears up threateningly in front of you!",
    "level": 12,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 15,
      "precision": 10,
      "agility": 15,
      "endurance": 15,
      "wits": 2,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The Yeti collapses and moves no more.",
    "loot": [],
    twins: 1,
  },
  {
    "id": "blizzard-pass-seamas",
    "name": "Seamas",
    "shortName": "seamas",
    "keywords": [
      "seamas"
    ],
    "description": "Seamas the Leprechaun eyes you cautiously, an evil grin on his face. His buckled hat has been sat on many times, and his pockets clink. He is standing in deep snow and has left no footprints at all.",
    "shortLook": "Seamas the Leprechaun eyes you cautiously, an evil grin on his face. His buckled hat has been sat on many times, and his pockets clink.",
    "roomText": "Seamas the Leprechaun eyes you cautiously, an evil grin upon his face.",
    "level": 9,
    "rank": "mini-boss",
    "type": "skirmisher",
    "attributes": {
      "might": 7,
      "precision": 13,
      "agility": 18,
      "endurance": 2,
      "wits": 7,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Seamas collapses and moves no more.",
    "loot": []
  },

  // Under Blizzard Pass.
  {
    "id": "blizzard-halls-hermit",
    "name": "The Hermit",
    "shortName": "hermit",
    "keywords": [
      "hermit"
    ],
    "shortLook": "A hungry, unwashed hermit sits on the only clean part of the floor, with a small bag held tight in both arms. He looks at you the way you would look at a sandwich.",
    "description": "A hungry, unwashed hermit sits on the only clean part of the floor, with a small bag held tight in both arms. He looks at you the way you would look at a sandwich. He has not decided yet whether you are company or supper.",
    "roomText": "A hungry, unwashed hermit sits here.",
    "level": 12,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 4,
      "precision": 9,
      "agility": 7,
      "endurance": 8,
      "wits": 20,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The hermit sits down on his rubbish heap, and is hard to find again.",
    "loot": [
      "good-draught"
    ]
  },
  {
    "id": "blizzard-halls-gargoyle",
    "twins": 1,
    "name": "A Stone Gargoyle",
    "shortName": "gargoyle",
    "keywords": [
      "gargoyle",
      "stone gargoyle"
    ],
    "shortLook": "A squat stone thing with folded wings crouches here, as ugly as somebody could make it. It turns its head to keep you in view.",
    "description": "A squat stone thing with folded wings crouches here, as ugly as somebody could make it. It turns its head to keep you in view. The grating noise that makes is the only warning you get.",
    "roomText": "A stone gargoyle crouches here, watching.",
    "level": 12,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 12,
      "precision": 9,
      "agility": 5,
      "endurance": 20,
      "wits": 5,
      "resolve": 12
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The gargoyle goes over backward and breaks into several ugly stones."
  },
  {
    "id": "blizzard-halls-zombie-guard",
    "twins": 4,
    "name": "A Zombie Guardsman",
    "shortName": "zombie guardsman",
    "keywords": [
      "zombie guardsman",
      "guardsman",
      "zombie",
      "guard"
    ],
    "shortLook": "A guardsman stands to attention in a uniform that has lasted better than he has. Nobody ever told him he could stop.",
    "description": "A guardsman stands to attention in a uniform that has lasted better than he has. Nobody ever told him he could stop. His eyes come round to you a moment after his sword does.",
    "roomText": "A zombie guardsman stands at his post.",
    "level": 13,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 20,
      "precision": 10,
      "agility": 6,
      "endurance": 18,
      "wits": 3,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The guardsman is finally relieved."
  },
  {
    "id": "blizzard-halls-ghoul",
    "name": "The Crypt Ghoul",
    "shortName": "ghoul",
    "keywords": [
      "ghoul",
      "crypt ghoul"
    ],
    "shortLook": "An evil-looking ghoul skulks among the drapes, on all fours and then not on all fours. Its mouth is too wide, and it is smiling all the way along.",
    "description": "An evil-looking ghoul skulks among the drapes, on all fours and then not on all fours. Its mouth is too wide, and it is smiling all the way along. It has been very hungry and very patient.",
    "roomText": "An evil-looking ghoul skulks in the shadows.",
    "level": 13,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 6,
      "precision": 10,
      "agility": 9,
      "endurance": 10,
      "wits": 17,
      "resolve": 14
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The ghoul folds up like a wet cloth."
  },
  {
    "id": "blizzard-halls-bookworm",
    "name": "A Giant Bookworm",
    "shortName": "bookworm",
    "keywords": [
      "bookworm",
      "worm",
      "giant bookworm"
    ],
    "shortLook": "A pale worm as long as a rowing boat eases out between the shelves with a page in its mouth. It has eaten the whole library, and is none the wiser.",
    "description": "A pale worm as long as a rowing boat eases out between the shelves with a page in its mouth. It has eaten the whole library, and is none the wiser. You must look to it like something with a hard cover and a soft middle.",
    "roomText": "A giant bookworm eases out between the shelves.",
    "level": 13,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 18,
      "precision": 10,
      "agility": 16,
      "endurance": 14,
      "wits": 2,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The bookworm bursts, and scraps of several hundred books snow down."
  },
  {
    "id": "blizzard-halls-figure",
    "name": "The Library Guardian",
    "shortName": "library guardian",
    "keywords": [
      "library guardian",
      "figure",
      "guardian",
      "magical figure"
    ],
    "shortLook": "A huge figure stands with folded arms between the two arches, and you can see the far wall through its chest. It was set here to keep people from stealing the books.",
    "description": "A huge figure stands with folded arms between the two arches, and you can see the far wall through its chest. It was set here to keep people from stealing the books. Nobody has told it about the books.",
    "roomText": "A huge magical figure stands on guard.",
    "level": 14,
    "rank": "mini-boss",
    "type": "sentinel",
    "attributes": {
      "might": 13,
      "precision": 10,
      "agility": 6,
      "endurance": 22,
      "wits": 5,
      "resolve": 13
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The guardian bows, and goes out like a lamp.",
    "loot": [
      "blizzard-halls-guardian-band"
    ]
  },
  {
    "id": "blizzard-halls-bone-digger",
    "twins": 1,
    "name": "A Catacomb Digger",
    "shortName": "catacomb digger",
    "keywords": [
      "catacomb digger",
      "digger",
      "skeleton",
      "bones"
    ],
    "shortLook": "A skeleton in a leather apron is putting bones away on a shelf, longest at the bottom. It holds one up against your leg to see.",
    "description": "A skeleton in a leather apron is putting bones away on a shelf, longest at the bottom. It holds one up against your leg to see. It seems you would go on the second shelf down.",
    "roomText": "A skeleton is putting bones away here.",
    "level": 13,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 20,
      "precision": 10,
      "agility": 6,
      "endurance": 18,
      "wits": 3,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The digger falls to pieces, and for once nobody puts them away."
  },
  {
    "id": "blizzard-halls-bone-priest",
    "twins": 1,
    "name": "A Priest of the Broken Altar",
    "shortName": "broken priest",
    "keywords": [
      "broken priest",
      "priest",
      "bone priest"
    ],
    "shortLook": "A tall dead man in rotted vestments turns round with his hands held out, as if you were late. He is still saying the service.",
    "description": "A tall dead man in rotted vestments turns round with his hands held out, as if you were late. He is still saying the service. It has been going on for three hundred years, and you have walked in at the part with the knife.",
    "roomText": "A long-dead priest is here, still saying the service.",
    "level": 14,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 5,
      "precision": 10,
      "agility": 7,
      "endurance": 9,
      "wits": 22,
      "resolve": 16
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The priest stops in the middle of a word, and the silence is wonderful."
  },
  {
    "id": "blizzard-halls-prisoner",
    "twins": 1,
    "name": "A Forgotten Prisoner",
    "shortName": "forgotten prisoner",
    "keywords": [
      "forgotten prisoner",
      "prisoner",
      "ghost"
    ],
    "shortLook": "A grey shape sits against the wall with its wrists held together, though there is no rope on them now. It has forgotten what it did.",
    "description": "A grey shape sits against the wall with its wrists held together, though there is no rope on them now. It has forgotten what it did. It has decided that you are the one who remembers.",
    "roomText": "The grey shape of a prisoner sits against the wall.",
    "level": 13,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 6,
      "precision": 10,
      "agility": 9,
      "endurance": 10,
      "wits": 17,
      "resolve": 14
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The grey shape pulls its wrists apart, looks surprised, and is gone."
  },
  {
    "id": "blizzard-halls-slime",
    "twins": 3,
    "name": "A Wandering Slime",
    "shortName": "slime",
    "keywords": [
      "slime",
      "green slime"
    ],
    "shortLook": "A heap of green slime as high as your chest comes sliding over the stones, leaving them very clean. There is a boot inside it, and a spoon, and half a pair of spectacles.",
    "description": "A heap of green slime as high as your chest comes sliding over the stones, leaving them very clean. There is a boot inside it, and a spoon, and half a pair of spectacles. It pulls itself up tall when it feels you move.",
    "roomText": "A heap of green slime slides across the floor here.",
    "level": 14,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 18,
      "precision": 10,
      "agility": 17,
      "endurance": 16,
      "wits": 2,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The slime loses its shape and runs away down the cracks."
  },
  {
    "id": "blizzard-halls-ogre",
    "twins": 2,
    "name": "A Guardroom Ogre",
    "shortName": "ogre",
    "keywords": [
      "ogre",
      "large ogre"
    ],
    "shortLook": "A large ogre wanders past, looking for heads to break. He has been told not to break the ones in the guardroom, and it has been preying on his mind.",
    "description": "A large ogre wanders past, looking for heads to break. He has been told not to break the ones in the guardroom, and it has been preying on his mind. Then he sees yours.",
    "roomText": "A large ogre wanders past, looking for heads to break.",
    "level": 14,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 21,
      "precision": 10,
      "agility": 6,
      "endurance": 19,
      "wits": 4,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The ogre comes down like a wardrobe.",
    "loot": [
      "good-draught"
    ]
  },
  {
    "id": "blizzard-halls-salamander",
    "twins": 3,
    "name": "A Fire Salamander",
    "shortName": "salamander",
    "keywords": [
      "salamander",
      "lizard"
    ],
    "shortLook": "A lizard the length of a horse climbs up out of the lava and shakes itself, like a dog out of a pond. Where the drops land, the stone smokes.",
    "description": "A lizard the length of a horse climbs up out of the lava and shakes itself, like a dog out of a pond. Where the drops land, the stone smokes. It opens its mouth, and it is brighter inside than out.",
    "roomText": "A fire salamander basks here in the heat.",
    "level": 15,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 19,
      "precision": 11,
      "agility": 18,
      "endurance": 15,
      "wits": 2,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The salamander cools from the tail up, and cracks."
  },
  {
    "id": "blizzard-halls-storm-giant",
    "name": "The Storm Giant",
    "shortName": "storm giant",
    "keywords": [
      "storm giant",
      "giant"
    ],
    "shortLook": "A giant snores in the corner of the cave with his beard spread over him like a blanket. Small lightning goes in and out of his nose.",
    "description": "A giant snores in the corner of the cave with his beard spread over him like a blanket. Small lightning goes in and out of his nose. You could walk past him on tiptoe, and that is certainly what the sign would like you to do.",
    "roomText": "A giant snores loudly in one corner.",
    "level": 16,
    "rank": "mini-boss",
    "type": "brute",
    "attributes": {
      "might": 23,
      "precision": 11,
      "agility": 6,
      "endurance": 21,
      "wits": 4,
      "resolve": 10
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The giant turns over for the last time, and the crystals ring for a long while after.",
    "loot": [
      "blizzard-halls-storm-belt"
    ]
  },
  {
    "id": "blizzard-halls-riatha",
    "name": "Riatha the Acolyte",
    "shortName": "riatha",
    "keywords": [
      "riatha",
      "acolyte",
      "riatha the acolyte"
    ],
    "shortLook": "Riatha the Acolyte stands arrogantly in front of the fire, in red to the floor, and does not turn round at once. Every sorcerer in this mountain outranked her.",
    "description": "Riatha the Acolyte stands arrogantly in front of the fire, in red to the floor, and does not turn round at once. Every sorcerer in this mountain outranked her. She has waited for all of them to die, one by one, and she is not going to start taking orders again now.",
    "roomText": "Riatha the Acolyte stands arrogantly before you.",
    "level": 16,
    "rank": "boss",
    "type": "hexer",
    "attributes": {
      "might": 5,
      "precision": 11,
      "agility": 7,
      "endurance": 10,
      "wits": 24,
      "resolve": 18
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "Riatha falls back into her fire, and it goes out.",
    "loot": [
      "blizzard-halls-black-rod"
    ]
  },

  // Elemental Canyon.
  {
    "id": "elemental-canyon-9201",
    "twins": 2,
    "name": "The mountain climber",
    "shortName": "mountain climber",
    "keywords": [
      "mountain",
      "climber",
      "mountainclimber"
    ],
    "description": "He wants to see what is on the other side of the mountain, and he has wanted it for some time. His rope is frayed and his nose is peeling. He does not care to share the path.",
    "shortLook": "He wants to see what is on the other side of the mountain, and he has wanted it for some time. His rope is frayed and his nose is peeling.",
    "roomText": "A mountain climber is making the same trek that you are.",
    "level": 11,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 20,
      "precision": 8,
      "agility": 8,
      "endurance": 14,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The mountain climber collapses and moves no more.",
    "loot": [
      "elemental-canyon-9231"
    ]
  },
  {
    "id": "elemental-canyon-9236",
    "twins": 4,
    "name": "A little imp",
    "shortName": "little imp",
    "keywords": [
      "imp"
    ],
    "description": "The little bugger steals things and is proud of it. It is red, the size of a cat, and never in quite the place you last looked. It is wearing somebody's ring as a bracelet.",
    "shortLook": "The little bugger steals things and is proud of it. It is red, the size of a cat, and never in quite the place you last looked.",
    "roomText": "A little imp runs along being annoying.",
    "level": 11,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 8,
      "precision": 14,
      "agility": 20,
      "endurance": 2,
      "wits": 8,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A little imp collapses and moves no more.",
    "loot": []
  },  {
    "id": "elemental-canyon-9202",
    "name": "The cyclops",
    "shortName": "cyclops",
    "keywords": [
      "cyclops"
    ],
    "description": "His one eye is as big as your head, and it has settled on you. He seems to be about to have dinner. There is a pot on the fire behind him, and it is empty.",
    "shortLook": "His one eye is as big as your head, and it has settled on you. He seems to be about to have dinner.",
    "roomText": "A hungry cyclops snarls at you!",
    "level": 13,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 22,
      "precision": 9,
      "agility": 9,
      "endurance": 15,
      "wits": 2,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The cyclops collapses and moves no more.",
    "loot": [
      "elemental-canyon-9213",
      "elemental-canyon-9214"
    ]
  },
  {
    "id": "elemental-canyon-9205",
    "twins": 3,
    "name": "A small elemental",
    "shortName": "small elemental",
    "keywords": [
      "small",
      "elemental"
    ],
    "description": "A scrap of wind, spark and grit has pulled itself together to about the height of your knee. It belongs to the canyon the way a pup belongs to a pack. It has noticed you, and it is brave.",
    "shortLook": "A scrap of wind, spark and grit has pulled itself together to about the height of your knee. It belongs to the canyon the way a pup belongs to a pack.",
    "roomText": "A small, rather non-descript elemental.",
    "level": 11,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 2,
      "precision": 14,
      "agility": 8,
      "endurance": 2,
      "wits": 18,
      "resolve": 16
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A small elemental collapses and moves no more.",
    "loot": [
      "elemental-canyon-9224"
    ]
  },
  {
    "id": "elemental-canyon-9204",
    "name": "The elemental guardian",
    "shortName": "elemental guardian",
    "keywords": [
      "elemental",
      "guardian"
    ],
    "description": "You cannot tell which kind of elemental it is. Its arms are stone, water runs where its veins should be, and there is fire behind its eyes. It was set here to guard something, and it has not moved for a very long time.",
    "shortLook": "You cannot tell which kind of elemental it is. Its arms are stone, water runs where its veins should be, and there is fire behind its eyes.",
    "roomText": "The elemental guardian of the canyon.",
    "level": 13,
    "rank": "mini-boss",
    "type": "sentinel",
    "attributes": {
      "might": 2,
      "precision": 16,
      "agility": 8,
      "endurance": 3,
      "wits": 19,
      "resolve": 18
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The elemental guardian collapses and moves no more.",
    "loot": [
      "elemental-canyon-9211",
      "elemental-canyon-9212"
    ],
    twins: 1,
  },
  {
    "id": "elemental-canyon-9207",
    "twins": 1,
    "name": "A large elemental",
    "shortName": "large elemental",
    "keywords": [
      "large",
      "elemental"
    ],
    "description": "It stands taller than a house, a slow storm of rock, flame and water in the rough shape of a man. The ground shifts under it when it turns. The small ones keep well out of its way.",
    "shortLook": "It stands taller than a house, a slow storm of rock, flame and water in the rough shape of a man. The ground shifts under it when it turns.",
    "roomText": "A large elemental.",
    "level": 12,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 2,
      "precision": 15,
      "agility": 8,
      "endurance": 2,
      "wits": 19,
      "resolve": 17
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A large elemental collapses and moves no more.",
    "loot": [
      "elemental-canyon-9233",
      "elemental-canyon-9223"
    ]
  },
  {
    "id": "elemental-canyon-9232",
    "twins": 1,
    "name": "A rainbow warrior",
    "shortName": "rainbow warrior",
    "keywords": [
      "rainbow",
      "warrior"
    ],
    "description": "The warriors of the Rainbow Cult gave themselves to the elements and were paid for it. Bands of colour crawl over this one's skin like oil on water. The smile you are given is a sorry one.",
    "shortLook": "The warriors of the Rainbow Cult gave themselves to the elements and were paid for it. Bands of colour crawl over this one's skin like oil on water.",
    "roomText": "A warrior of the Rainbow Cult swears his loyalty.",
    "level": 13,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 2,
      "precision": 16,
      "agility": 8,
      "endurance": 3,
      "wits": 19,
      "resolve": 18
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A rainbow warrior collapses and moves no more.",
    "loot": [
      "elemental-canyon-9232"
    ]
  },
  {
    "id": "elemental-canyon-9206",
    "twins": 1,
    "name": "A medium elemental",
    "shortName": "medium elemental",
    "keywords": [
      "medium",
      "elemental"
    ],
    "description": "It is about your own size, and it seems to be taking your shape as a pattern. Dust and water turn slowly where its chest should be. It lifts a hand when you lift yours, a moment late.",
    "shortLook": "It is about your own size, and it seems to be taking your shape as a pattern. Dust and water turn slowly where its chest should be.",
    "roomText": "A medium-sized elemental.",
    "level": 12,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 2,
      "precision": 15,
      "agility": 8,
      "endurance": 2,
      "wits": 19,
      "resolve": 17
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A medium elemental collapses and moves no more.",
    "loot": [
      "elemental-canyon-9221",
      "elemental-canyon-9219"
    ]
  },
  {
    "id": "elemental-canyon-9216",
    "name": "A small snowflake",
    "shortName": "small snowflake",
    "keywords": [
      "snowflake",
      "snow",
      "flake",
      "ice",
      "elemental"
    ],
    "description": "It looks a little blue. It hangs at about the height of your face and turns slowly, every point perfect, and it does not drift with the wind. It is humming something sad.",
    "shortLook": "It looks a little blue. It hangs at about the height of your face and turns slowly, every point perfect, and it does not drift with the wind.",
    "roomText": "A frozen snowflake water elemental.",
    "level": 11,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 20,
      "precision": 8,
      "agility": 8,
      "endurance": 14,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A small snowflake collapses and moves no more.",
    "loot": []
  },
  {
    "id": "elemental-canyon-9203",
    "twins": 7,
    "name": "A tiny elemental",
    "shortName": "tiny elemental",
    "keywords": [
      "tiny",
      "elemental"
    ],
    "description": "It is rather small for an elemental, and lopsided, as if somebody had given up halfway. One side of it keeps going out. It makes up for this with a very bad temper.",
    "shortLook": "It is rather small for an elemental, and lopsided, as if somebody had given up halfway. One side of it keeps going out.",
    "roomText": "A tiny elemental form wanders about.",
    "level": 11,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 2,
      "precision": 14,
      "agility": 8,
      "endurance": 2,
      "wits": 18,
      "resolve": 16
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A tiny elemental collapses and moves no more.",
    "loot": [
      "elemental-canyon-9225"
    ]
  },
  {
    "id": "elemental-canyon-9223",
    "twins": 3,
    "name": "A particle",
    "shortName": "particle",
    "keywords": [
      "particle",
      "elemental"
    ],
    "description": "A single point of light darts about the air and leaves a thin bright line wherever it has been. It is magic with nothing round it. Your hair stands up when it comes near.",
    "shortLook": "A single point of light darts about the air and leaves a thin bright line wherever it has been. It is magic with nothing round it.",
    "roomText": "A sub-atomic particle is too small for you to see.",
    "level": 11,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 20,
      "precision": 8,
      "agility": 8,
      "endurance": 14,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A particle collapses and moves no more.",
    "loot": [
      "elemental-canyon-9221"
    ]
  },
  {
    "id": "elemental-canyon-9222",
    "twins": 2,
    "name": "An elemental mist",
    "shortName": "elemental mist",
    "keywords": [
      "mist",
      "elemental"
    ],
    "description": "It is neither water nor air and cannot settle on one. It rolls toward you against the wind, and your clothes are wet before it arrives. There are shapes in it, if you are unwise enough to look.",
    "shortLook": "It is neither water nor air and cannot settle on one. It rolls toward you against the wind, and your clothes are wet before it arrives.",
    "roomText": "The air is magically misty here.",
    "level": 12,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 2,
      "precision": 15,
      "agility": 8,
      "endurance": 2,
      "wits": 19,
      "resolve": 17
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "An elemental mist collapses and moves no more.",
    "loot": []
  },
  {
    "id": "elemental-canyon-9231",
    "twins": 1,
    "name": "An elemental magician",
    "shortName": "elemental magician",
    "keywords": [
      "magician"
    ],
    "description": "The magician has come in search of the fabled Stone of Surrender, which is said to render opponents senseless. The search has gone on too long. Robes scorched at the hem and eyes that do not blink suggest you are taken for a rival.",
    "shortLook": "The magician has come in search of the fabled Stone of Surrender, which is said to render opponents senseless. The search has gone on too long.",
    "roomText": "An elemental magician seeks magical stones for a spell.",
    "level": 13,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 2,
      "precision": 16,
      "agility": 8,
      "endurance": 3,
      "wits": 19,
      "resolve": 18
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "An elemental magician collapses and moves no more.",
    "loot": [
      "elemental-canyon-9215"
    ]
  },
  {
    "id": "elemental-canyon-9220",
    "twins": 2,
    "name": "A lava beast",
    "shortName": "lava beast",
    "keywords": [
      "lava",
      "elemental"
    ],
    "description": "The lava beast is fire and earth in one skin, and the skin keeps cracking. It drags itself along on heavy arms and leaves burning handprints. You feel it on your face from ten paces away.",
    "shortLook": "The lava beast is fire and earth in one skin, and the skin keeps cracking. It drags itself along on heavy arms and leaves burning handprints.",
    "roomText": "A lava beast spews from place to place.",
    "level": 12,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 15,
      "precision": 10,
      "agility": 15,
      "endurance": 15,
      "wits": 2,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A lava beast collapses and moves no more.",
    "loot": [
      "elemental-canyon-9222"
    ]
  },
  {
    "id": "elemental-canyon-9233",
    "twins": 1,
    "name": "An illusionist",
    "shortName": "illusionist",
    "keywords": [
      "illusionist"
    ],
    "description": "He has come to the canyon for help with a powerful new spell of deception. Shimmering phantoms curl round his fingertips. There are three of him when you blink, and only one casts a shadow.",
    "shortLook": "He seeks their aid for a powerful new spell of deception. Shimmering phantoms curl around his fingertips.",
    "roomText": "The illusionist seeks the aid of the elemental forces.",
    "level": 12,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 21,
      "precision": 8,
      "agility": 9,
      "endurance": 15,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "An illusionist collapses and moves no more.",
    "loot": []
  },
  {
    "id": "elemental-canyon-9219",
    "twins": 2,
    "name": "A small blob of acid",
    "shortName": "small blob of acid",
    "keywords": [
      "acid",
      "blob",
      "elemental"
    ],
    "description": "The blob is a cross between lightning and water, and it took the worst of both. It slides along with a steady hiss and leaves a groove in the rock behind it. Small sparks swim about inside it like fish.",
    "shortLook": "The blob is a cross between lightning and water, and it took the worst of both. It slides along with a steady hiss and leaves a groove in the rock behind it.",
    "roomText": "A small blob of acid eats away at the stone aimlessly.",
    "level": 12,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 21,
      "precision": 8,
      "agility": 9,
      "endurance": 15,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A small blob of acid collapses and moves no more.",
    "loot": []
  },
  {
    "id": "elemental-canyon-9217",
    "twins": 4,
    "name": "A small rock",
    "shortName": "small rock",
    "keywords": [
      "pebble",
      "rock",
      "earth",
      "stone",
      "elemental"
    ],
    "description": "It is a small, living pebble. It has no face, and yet it is clearly annoyed. It rocks back on itself, the way a thing does just before it throws itself at your shins.",
    "shortLook": "It is a small, living pebble. It has no face, and yet it is clearly annoyed.",
    "roomText": "A small rock.",
    "level": 11,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 20,
      "precision": 8,
      "agility": 8,
      "endurance": 14,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A small rock collapses and moves no more.",
    "loot": [
      "elemental-canyon-9217",
      "elemental-canyon-9220"
    ]
  },
  {
    "id": "elemental-canyon-9221",
    "twins": 1,
    "name": "A mud monster",
    "shortName": "mud monster",
    "keywords": [
      "mud",
      "elemental"
    ],
    "description": "Water and earth have met here and stood up. It has no neck and no fingers, only a wide slow mouth that keeps filling in. Boots, some of them quite good, stick out of its back.",
    "shortLook": "Water and earth have met here and stood up. It has no neck and no fingers, only a wide slow mouth that keeps filling in.",
    "roomText": "A mud monster slops around.",
    "level": 12,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 21,
      "precision": 8,
      "agility": 9,
      "endurance": 15,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A mud monster collapses and moves no more.",
    "loot": []
  },
  {
    "id": "elemental-canyon-9224",
    "name": "A dust cloud",
    "shortName": "dust cloud",
    "keywords": [
      "dust",
      "elemental"
    ],
    "description": "It looks like any dust cloud, until it stops and waits for you. Grit circles in it fast enough to take the skin off. It gives a dry little cough, and you could swear it was a laugh.",
    "shortLook": "It looks like any dust cloud, until it stops and waits for you. Grit circles in it fast enough to take the skin off.",
    "roomText": "A dust cloud blowing by makes you sneeze.",
    "level": 12,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 21,
      "precision": 8,
      "agility": 9,
      "endurance": 15,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A dust cloud collapses and moves no more.",
    "loot": [
      "elemental-canyon-9225"
    ],
    twins: 1,
  },
  {
    "id": "elemental-canyon-9226",
    "name": "The Blue Flame",
    "shortName": "blue flame",
    "keywords": [
      "blue",
      "flame"
    ],
    "description": "As you look, you begin to see a face in the fire, and almost a body, as though somebody were trapped there. The flame is blue and makes no sound. The face is trying to tell you something, and the fire will not let it.",
    "shortLook": "As you look, you begin to see a face in the fire, and almost a body, as though somebody were trapped there. The flame is blue and makes no sound.",
    "roomText": "The Blue Flame burns mysteriously here.",
    "level": 14,
    "rank": "mini-boss",
    "type": "horror",
    "attributes": {
      "might": 23,
      "precision": 9,
      "agility": 9,
      "endurance": 17,
      "wits": 2,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The Blue Flame collapses and moves no more.",
    "loot": [
      "elemental-canyon-9226"
    ]
  },
  {
    "id": "elemental-canyon-9227",
    "name": "The Magneto",
    "shortName": "magneto",
    "keywords": [
      "magneto"
    ],
    "description": "Iron filings, nails and broken blades wheel slowly round a thing you cannot quite see. Inside the pull of it hangs the shape of a man. Every buckle you own has begun to lean toward him.",
    "shortLook": "Iron filings, nails and broken blades wheel slowly round a thing you cannot quite see. Inside the pull of it hangs the shape of a man.",
    "roomText": "The Magneto hums, and every bit of iron on you leans toward it.",
    "level": 13,
    "rank": "mini-boss",
    "type": "hexer",
    "attributes": {
      "might": 22,
      "precision": 9,
      "agility": 9,
      "endurance": 15,
      "wits": 2,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The Magneto cracks across, and its pull lets go.",
    "loot": [
      "elemental-canyon-9230"
    ]
  },
  {
    "id": "elemental-canyon-9234",
    "twins": 1,
    "name": "An alchemist",
    "shortName": "alchemist",
    "keywords": [
      "alchemist"
    ],
    "description": "Rare herbs are rumoured to grow only in the canyon, and the alchemist has a satchel full of them and stained fingers to show for it. Little bottles clink at the belt. One is already in hand, with the stopper out.",
    "shortLook": "Rare herbs are rumoured to grow only in the canyon, and the alchemist has a satchel full of them and stained fingers to show for it. Little bottles clink at the belt.",
    "roomText": "An alchemist wanders by in search of magical herbs.",
    "level": 12,
    "rank": "mini-boss",
    "type": "hexer",
    "attributes": {
      "might": 21,
      "precision": 8,
      "agility": 9,
      "endurance": 15,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "An alchemist collapses and moves no more.",
    "loot": [
      "elemental-canyon-9218",
      "elemental-canyon-9217"
    ]
  },
  {
    "id": "elemental-canyon-9214",
    "twins": 2,
    "name": "A puddle",
    "shortName": "puddle",
    "keywords": [
      "water",
      "puddle",
      "elemental"
    ],
    "description": "It trickles along the ground and gets your feet wet. There has been no rain. When you step back it follows, and it is a good deal deeper than it looks.",
    "shortLook": "It trickles along the ground and gets your feet wet. There has been no rain.",
    "roomText": "A small puddle of water elemental.",
    "level": 12,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 21,
      "precision": 8,
      "agility": 9,
      "endurance": 15,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "A puddle collapses and moves no more.",
    "loot": [
      "elemental-canyon-9216",
      "elemental-canyon-9224"
    ]
  },

  // Elemental Canyon: the rulers and their people.
  {
    "id": "elemental-canyon-9208",
    "name": "The Earth Ruler",
    "shortName": "earth ruler",
    "keywords": [
      "earth ruler",
      "ruler",
      "earth"
    ],
    "shortLook": "He looks as old as the earth, and the same shape. You cannot tell where he stops and the wall begins.",
    "description": "He looks as old as the earth, and the same shape. You cannot tell where he stops and the wall begins. He knows every secret that was ever buried, and he is in no hurry to tell you one.",
    "roomText": "The Ruler of the earth elementals sits here.",
    "level": 15,
    "rank": "mini-boss",
    "type": "brute",
    "attributes": {
      "might": 22,
      "precision": 11,
      "agility": 5,
      "endurance": 20,
      "wits": 4,
      "resolve": 10
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The Earth Ruler settles, like a hill after rain, and is only stones.",
    "loot": [
      "elemental-canyon-9201",
      "elemental-canyon-9202"
    ]
  },
  {
    "id": "elemental-canyon-9209",
    "name": "The Fire Ruler",
    "shortName": "fire ruler",
    "keywords": [
      "fire ruler",
      "ruler",
      "fire"
    ],
    "shortLook": "It is hard to see where the throne leaves off and the Fire Ruler starts. He leans forward when he is interested, and things near him catch fire.",
    "description": "It is hard to see where the throne leaves off and the Fire Ruler starts. He leans forward when he is interested, and things near him catch fire. He is becoming interested in you.",
    "roomText": "The Ruler of the fire elementals sits on his blue throne.",
    "level": 15,
    "rank": "mini-boss",
    "type": "hexer",
    "attributes": {
      "might": 5,
      "precision": 10,
      "agility": 7,
      "endurance": 10,
      "wits": 23,
      "resolve": 17
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The Fire Ruler burns down, and then low, and then out.",
    "loot": [
      "elemental-canyon-9203",
      "elemental-canyon-9204"
    ]
  },
  {
    "id": "elemental-canyon-9210",
    "name": "The Air Ruler",
    "shortName": "air ruler",
    "keywords": [
      "air ruler",
      "ruler",
      "air"
    ],
    "shortLook": "Looking at her is like looking at the sky, and you catch yourself checking for rain. She has no face until she wants one.",
    "description": "Looking at her is like looking at the sky, and you catch yourself checking for rain. She has no face until she wants one. She is choosing one now, and it looks rather like yours.",
    "roomText": "The Ruler of the air elementals turns slowly above her throne.",
    "level": 15,
    "rank": "mini-boss",
    "type": "skirmisher",
    "attributes": {
      "might": 12,
      "precision": 19,
      "agility": 19,
      "endurance": 12,
      "wits": 5,
      "resolve": 5
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The Air Ruler sighs, and the sigh goes on until there is nobody left to make it.",
    "loot": [
      "elemental-canyon-9205",
      "elemental-canyon-9206"
    ]
  },
  {
    "id": "elemental-canyon-9211",
    "name": "The Lightning Ruler",
    "shortName": "lightning ruler",
    "keywords": [
      "lightning ruler",
      "ruler",
      "lightning"
    ],
    "shortLook": "There is a flash and a deafening bang, and when you can see again he is standing right in front of you, grinning. He does this to everybody.",
    "description": "There is a flash and a deafening bang, and when you can see again he is standing right in front of you, grinning. He does this to everybody. He has been waiting all day for somebody to do it to.",
    "roomText": "The Ruler of the lightning elementals stands by his board, grinning.",
    "level": 15,
    "rank": "mini-boss",
    "type": "horror",
    "attributes": {
      "might": 6,
      "precision": 11,
      "agility": 11,
      "endurance": 11,
      "wits": 18,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "There is one last flash, and nobody is in it.",
    "loot": [
      "elemental-canyon-9207",
      "elemental-canyon-9208"
    ]
  },
  {
    "id": "elemental-canyon-9212",
    "name": "The Water Ruler",
    "shortName": "water ruler",
    "keywords": [
      "water ruler",
      "ruler",
      "water"
    ],
    "shortLook": "As you look at her she turns to mist and drifts all round you. Just as you begin to mind, she pulls herself together again, a little nearer.",
    "description": "As you look at her she turns to mist and drifts all round you. Just as you begin to mind, she pulls herself together again, a little nearer. She has the bottom of the sea in her eyes.",
    "roomText": "The Ruler of the water elementals stands here, not quite still.",
    "level": 15,
    "rank": "mini-boss",
    "type": "hexer",
    "attributes": {
      "might": 5,
      "precision": 10,
      "agility": 7,
      "endurance": 10,
      "wits": 23,
      "resolve": 17
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The Water Ruler falls all at once, and runs away between the stones.",
    "loot": [
      "elemental-canyon-9209",
      "elemental-canyon-9210"
    ]
  },
  {
    "id": "elemental-canyon-9215",
    "twins": 2,
    "name": "A Small Flame",
    "shortName": "flame",
    "keywords": [
      "flame",
      "fire"
    ],
    "shortLook": "A flame about as high as your knee comes hopping along the path with nothing under it. It stops when it sees you.",
    "description": "A flame about as high as your knee comes hopping along the path with nothing under it. It stops when it sees you. Then it gets a good deal taller.",
    "roomText": "A small flame hops about here.",
    "level": 13,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 11,
      "precision": 17,
      "agility": 18,
      "endurance": 11,
      "wits": 5,
      "resolve": 4
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The flame goes out with a small, rude noise."
  },
  {
    "id": "elemental-canyon-9218",
    "twins": 3,
    "name": "A Small Spark",
    "shortName": "spark",
    "keywords": [
      "spark",
      "electricity",
      "lightning"
    ],
    "shortLook": "A spark goes zipping from one place to another without troubling the places in between. It is hard work, at that speed, and it is hardly out of breath.",
    "description": "A spark goes zipping from one place to another without troubling the places in between. It is hard work, at that speed, and it is hardly out of breath. It has decided that you are it.",
    "roomText": "A small spark fizzes here, and then here.",
    "level": 13,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 11,
      "precision": 17,
      "agility": 18,
      "endurance": 11,
      "wits": 5,
      "resolve": 4
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The spark earths itself on a stone, and is still."
  },
  {
    "id": "elemental-canyon-9225",
    "twins": 3,
    "name": "An Eddy",
    "shortName": "eddy",
    "keywords": [
      "eddy",
      "eddie",
      "wind"
    ],
    "shortLook": "A twist of wind as tall as a man goes round and round here, full of leaves and somebody's hat. It picks at your buckles.",
    "description": "A twist of wind as tall as a man goes round and round here, full of leaves and somebody's hat. It picks at your buckles. It would like your hat too.",
    "roomText": "An eddy swirls bits of rubbish around here.",
    "level": 14,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 12,
      "precision": 18,
      "agility": 19,
      "endurance": 11,
      "wits": 5,
      "resolve": 4
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The eddy loses the thread, and the leaves come down one by one."
  },
  {
    "id": "elemental-canyon-9235",
    "twins": 1,
    "name": "A Baby Rainbow Dragon",
    "shortName": "baby dragon",
    "keywords": [
      "baby dragon",
      "dragon",
      "baby",
      "rainbow dragon"
    ],
    "shortLook": "A dragon no bigger than a cart horse is rolling on its back, and its scales go through every colour as it rolls. It is only a baby.",
    "description": "A dragon no bigger than a cart horse is rolling on its back, and its scales go through every colour as it rolls. It is only a baby. It has just noticed that you are the right size to play with.",
    "roomText": "A baby rainbow dragon plays here among the elements.",
    "level": 14,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 18,
      "precision": 10,
      "agility": 17,
      "endurance": 16,
      "wits": 2,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The baby dragon curls up small, and the colours go out of it one at a time."
  },
  {
    "id": "elemental-canyon-9228",
    "name": "The Ice Bandit",
    "shortName": "ice bandit",
    "keywords": [
      "ice bandit",
      "bandit",
      "ice"
    ],
    "shortLook": "A man stands here inside a block of ice, with one arm out and a blade in it. He was robbing somebody when it happened.",
    "description": "A man stands here inside a block of ice, with one arm out and a blade in it. He was robbing somebody when it happened. He is still trying to finish.",
    "roomText": "The Ice Bandit stands here, cold and not quite still.",
    "level": 14,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 21,
      "precision": 10,
      "agility": 6,
      "endurance": 19,
      "wits": 4,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The ice breaks, and the bandit inside it looks grateful."
  },
  {
    "id": "elemental-canyon-9229",
    "name": "The Rock Monster",
    "shortName": "rock monster",
    "keywords": [
      "rock monster",
      "monster",
      "rock"
    ],
    "shortLook": "The shape of a man stands in the rock, up to the wrists in it. He considers you in stony silence.",
    "description": "The shape of a man stands in the rock, up to the wrists in it. He considers you in stony silence. Then he pulls his hands out, and brings a good deal of the rock with him.",
    "roomText": "The Rock Monster considers you in stony silence.",
    "level": 14,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 13,
      "precision": 10,
      "agility": 6,
      "endurance": 22,
      "wits": 5,
      "resolve": 13
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Rock Monster cracks from top to bottom, and there is nobody inside."
  },
  {
    "id": "elemental-canyon-9230",
    "name": "The Hurricane",
    "shortName": "hurricane",
    "keywords": [
      "hurricane",
      "wind"
    ],
    "shortLook": "A storm the size of a room roars up and down the tunnel, with a man in the middle of it. His mouth is open.",
    "description": "A storm the size of a room roars up and down the tunnel, with a man in the middle of it. His mouth is open. It may be that he is the one making the noise.",
    "roomText": "A hurricane rages up and down here.",
    "level": 14,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 6,
      "precision": 10,
      "agility": 10,
      "endurance": 11,
      "wits": 17,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The wind falls, and the man in it says \"oh\", and is gone."
  },

  // Redferne's Residence.
  {
    "id": "redfernes-residence-7900",
    "name": "The Grand Knight of paladins",
    "shortName": "grand knight of paladins",
    "keywords": [
      "grand",
      "knight",
      "paladin"
    ],
    "description": "The Knight is standing here, smiling at you. He is dressed all in white, blue and silver. He looks VERY strong, as he stands here, ready to help the innocent.",
    "shortLook": "The Knight is standing here, smiling at you. He is dressed all in white, blue and silver.",
    "roomText": "The Grand Knight is standing here, waiting for someone to help.",
    "level": 13,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 11,
      "precision": 7,
      "agility": 2,
      "endurance": 24,
      "wits": 7,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The Grand Knight of paladins collapses and moves no more.",
    "loot": [
      "redfernes-residence-7911"
    ]
  },

  // Tower of the Sorcerer.
  {
    "id": "sorcerer-tower-wraith",
    "name": "The Wraith",
    "shortName": "wraith",
    "keywords": [
      "wraith"
    ],
    "description": "A wraith pours out of the dark like smoke out of a flue, cold enough that your breath shows. It is the sorcerer's pet, kept for when he needs one, and it has been waiting a long time. Where it passes, frost beads on the stone and turns grey.",
    "shortLook": "A wraith pours out of the dark like smoke out of a flue, cold enough that your breath shows. It has been waiting a long time.",
    "roomText": "The shadowy form of a wraith swirls around you.",
    "level": 17,
    "rank": "mini-boss",
    "type": "horror",
    "attributes": {
      "might": 26,
      "precision": 10,
      "agility": 11,
      "endurance": 18,
      "wits": 3,
      "resolve": 10
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Wraith collapses and moves no more.",
    "loot": []
  },
  {
    "id": "sorcerer-tower-shazareth",
    "name": "Shazareth",
    "shortName": "shazareth",
    "keywords": [
      "shazareth"
    ],
    "description": "Shazareth the Sorcerer turns from the fire fountain with ink to the elbows and a working half-spoken. Every storeroom below was stripped to feed what he is building, and the hum in the walls is it. He is annoyed to be interrupted.",
    "shortLook": "Shazareth the Sorcerer turns from the fire fountain with ink to the elbows and a working half-spoken. He is annoyed to be interrupted.",
    "roomText": "Shazareth the Sorcerer stands here.",
    "level": 18,
    "rank": "boss",
    "type": "hexer",
    "attributes": {
      "might": 3,
      "precision": 19,
      "agility": 10,
      "endurance": 3,
      "wits": 24,
      "resolve": 22
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "Shazareth collapses and moves no more.",
    "loot": [
      "sorcerer-tower-ring"
    ]
  },
  {
    "id": "sorcerer-tower-cat",
    "name": "The Midnight Familiar",
    "shortName": "midnight familiar",
    "keywords": [
      "familiar",
      "black cat"
    ],
    "description": "A cat stares at you from the shadows, black all over, with eyes the colour of old coins. It does not blink. It looks at you as if it were deciding what to tell somebody.",
    "shortLook": "A cat stares at you from the shadows, black all over, with eyes the colour of old coins. It does not blink.",
    "roomText": "A cat stares at you from the shadows.",
    "level": 15,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 17,
      "precision": 12,
      "agility": 17,
      "endurance": 16,
      "wits": 3,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The Cat collapses and moves no more.",
    "loot": []
  },

  // Keep of Mahn-Tor.
  {
    "id": "mahn-tor-2300",
    "name": "The Dark Ethereal Knight",
    "shortName": "dark ethereal knight",
    "keywords": [
      "knight",
      "ethereal",
      "dark"
    ],
    "description": "The ethereal knight is clad in shadowy black armor. It appears as though he was involved in the carnage that occurred here. His soul is trapped here, as he waits for release.",
    "shortLook": "The ethereal knight is clad in shadowy black armor. It appears as though he was involved in the carnage that occurred here.",
    "roomText": "A dark ethereal knight hovers over the bloody clearing.",
    "level": 20,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 15,
      "precision": 8,
      "agility": 3,
      "endurance": 32,
      "wits": 9,
      "resolve": 20
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The Dark Ethereal Knight collapses and moves no more.",
    "loot": [
      "mahn-tor-2346",
      "mahn-tor-2347",
      "mahn-tor-2348"
    ]
  },
  {
    "id": "mahn-tor-2304",
    "name": "The Weeping Willow",
    "shortName": "weeping willow",
    "keywords": [
      "weeping",
      "willow",
      "tree"
    ],
    "description": "The weeping willow has long thins branches. These branches seem to droop in anguish and dismay. You hear a faint sound of crying.",
    "shortLook": "The weeping willow has long thins branches. These branches seem to droop in anguish and dismay.",
    "roomText": "A large willow tree stands here, weeping.",
    "level": 20,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 29,
      "precision": 12,
      "agility": 11,
      "endurance": 21,
      "wits": 2,
      "resolve": 12
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The Weeping Willow collapses and moves no more.",
    "loot": [
      "mahn-tor-2349"
    ]
  },
  {
    "id": "mahn-tor-2303",
    "twins": 3,
    "name": "The Rock Toad",
    "shortName": "rock toad",
    "keywords": [
      "toad",
      "rock"
    ],
    "description": "A grey toad. Its about the size of a cow. Small horns grow all over its body.",
    "shortLook": "A grey toad. Its about the size of a cow.",
    "roomText": "A rather large rock toad sits here, croaking loudly.",
    "level": 17,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 26,
      "precision": 10,
      "agility": 11,
      "endurance": 18,
      "wits": 3,
      "resolve": 10
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The Rock Toad collapses and moves no more.",
    "loot": []
  },
  {
    "id": "mahn-tor-2301",
    "name": "The Old Treant",
    "shortName": "old treant",
    "keywords": [
      "treant",
      "tree"
    ],
    "description": "The old tree looks as though the wind has battered and torn at it for years. Very few leaves remain. Its limbs are crooked and gnarled. It moans as the wind pushes it back and forth.",
    "shortLook": "The old tree looks as though the wind has battered and torn at it for years. Very few leaves remain.",
    "roomText": "A huge, gnarled tree stands here, battered by age and nature.",
    "level": 19,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 28,
      "precision": 11,
      "agility": 11,
      "endurance": 20,
      "wits": 3,
      "resolve": 11
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The Old Treant collapses and moves no more.",
    "loot": []
  },
  {
    "id": "mahn-tor-2302",
    "name": "The Cave Dweller",
    "shortName": "cave dweller",
    "keywords": [
      "dweller",
      "cave",
      "creature"
    ],
    "description": "The cave dweller looks like a mixture of several disgusting monsters. It has a bird's beak, huge white eyes, a furry body, and long clawed hands and feet. It sees you and snarls.",
    "shortLook": "The cave dweller looks like a mixture of several disgusting monsters. It has a bird's beak, huge white eyes, a furry body, and long clawed hands and feet.",
    "roomText": "A slimy, gross creature is here munching on a corpse.",
    "level": 17,
    "rank": "mini-boss",
    "type": "beast",
    "attributes": {
      "might": 18,
      "precision": 13,
      "agility": 18,
      "endurance": 19,
      "wits": 2,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Cave Dweller collapses and moves no more.",
    "loot": []
  },
  {
    "id": "mahn-tor-2305",
    "twins": 2,
    "name": "The Mistling",
    "shortName": "mistling",
    "keywords": [
      "mist",
      "mistling"
    ],
    "description": "It looks like a wisp of mist that has gained substance and size. It has long thin arms and no feet, and it makes no noise at all. The cold reaches you a moment before it does.",
    "shortLook": "It looks like a wisp of mist that has gained substance and size. It has long thin arms and no feet, and it makes no noise at all.",
    "roomText": "A mistling emerges from the mist surrounding you.",
    "level": 17,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 26,
      "precision": 10,
      "agility": 11,
      "endurance": 18,
      "wits": 3,
      "resolve": 10
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The Mistling collapses and moves no more.",
    "loot": []
  },
  {
    "id": "mahn-tor-2306",
    "name": "The Swamp Wraith",
    "shortName": "swamp wraith",
    "keywords": [
      "swamp wraith",
      "wraith",
      "warrior"
    ],
    "shortLook": "The mist pulls itself together into the shape of a great warrior, with nothing inside the helmet. Cold comes off him in waves.",
    "description": "The mist pulls itself together into the shape of a great warrior, with nothing inside the helmet. Cold comes off him in waves. He seems to remember how to fight, and nothing else.",
    "roomText": "The mist gathers into the shape of a warrior.",
    "level": 20,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 7,
      "precision": 13,
      "agility": 13,
      "endurance": 13,
      "wits": 22,
      "resolve": 19
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The warrior comes apart into ordinary mist."
  },
  {
    "id": "mahn-tor-2307",
    "twins": 2,
    "name": "An Ogre Villager",
    "shortName": "ogre villager",
    "keywords": [
      "ogre villager",
      "ogre",
      "villager"
    ],
    "shortLook": "An overworked ogre in rags shuffles past with its head down and a sack on its back. It sees you and cringes.",
    "description": "An overworked ogre in rags shuffles past with its head down and a sack on its back. It sees you and cringes. Even a frightened ogre is nine feet tall, so it would be best not to corner it.",
    "roomText": "An ogre villager is here, going about its chores.",
    "level": 20,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 27,
      "precision": 13,
      "agility": 6,
      "endurance": 24,
      "wits": 5,
      "resolve": 12
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The ogre sits down heavily and does not get up."
  },
  {
    "id": "mahn-tor-2308",
    "twins": 2,
    "name": "An Ogre Warrior",
    "shortName": "ogre warrior",
    "keywords": [
      "ogre warrior",
      "ogre",
      "warrior"
    ],
    "shortLook": "A very large ogre stands here in thick fur armour, growling at nothing in particular. Then it finds you, and growls at that.",
    "description": "A very large ogre stands here in thick fur armour, growling at nothing in particular. Then it finds you, and growls at that. Its spear was a young tree last week.",
    "roomText": "An ogre warrior stands here, growling.",
    "level": 21,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 28,
      "precision": 13,
      "agility": 7,
      "endurance": 25,
      "wits": 5,
      "resolve": 12
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The warrior topples like the tree it was carrying."
  },
  {
    "id": "mahn-tor-2309",
    "twins": 1,
    "name": "An Ogre Guard",
    "shortName": "ogre guard",
    "keywords": [
      "ogre guard",
      "ogre",
      "guard"
    ],
    "shortLook": "An ogre stands at its post with a war club over one shoulder and both feet planted. It looks ready to die before it moves.",
    "description": "An ogre stands at its post with a war club over one shoulder and both feet planted. It looks ready to die before it moves. It has been told to stand here, and it is not going to be talked out of it.",
    "roomText": "An ogre guard is here, standing faithfully at its post.",
    "level": 21,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 17,
      "precision": 13,
      "agility": 7,
      "endurance": 28,
      "wits": 7,
      "resolve": 18
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The guard falls across its post, still more or less guarding it."
  },
  {
    "id": "mahn-tor-2310",
    "name": "The Ogre Shaman",
    "shortName": "ogre shaman",
    "keywords": [
      "ogre shaman",
      "ogre",
      "shaman"
    ],
    "shortLook": "The shaman is wrapped in furs and hung with charms, teeth and the holy symbols of gods who did not help. He chants and waves his arms.",
    "description": "The shaman is wrapped in furs and hung with charms, teeth and the holy symbols of gods who did not help. He chants and waves his arms. He sees you, snarls, and starts to chant your part.",
    "roomText": "The ogre shaman is here, chanting and waving his arms.",
    "level": 22,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 6,
      "precision": 14,
      "agility": 9,
      "endurance": 13,
      "wits": 29,
      "resolve": 22
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The shaman stops in the middle of a word, and every charm on him rattles at once.",
    "loot": [
      "strong-draught"
    ]
  },
  {
    "id": "mahn-tor-2311",
    "name": "The Ogre Chieftain",
    "shortName": "chieftain",
    "keywords": [
      "chieftain",
      "chief",
      "ogre chieftain",
      "ogre"
    ],
    "shortLook": "This is the biggest ogre you have ever seen, and he is sitting down. He gets up, and goes on getting up for some time.",
    "description": "This is the biggest ogre you have ever seen, and he is sitting down. He gets up, and goes on getting up for some time. His gauntlets are better made than anything else in the village, and were plainly made for somebody else.",
    "roomText": "The ogre chieftain is here, looking over what is his.",
    "level": 23,
    "rank": "mini-boss",
    "type": "brute",
    "attributes": {
      "might": 29,
      "precision": 14,
      "agility": 8,
      "endurance": 27,
      "wits": 5,
      "resolve": 13
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "The chieftain goes down, and the whole lodge jumps.",
    "loot": [
      "mahn-tor-2390"
    ]
  },
  {
    "id": "mahn-tor-2312",
    "twins": 2,
    "name": "A Plains Barbarian",
    "shortName": "barbarian",
    "keywords": [
      "barbarian",
      "plains barbarian"
    ],
    "shortLook": "A barbarian in heavy furs leans into the wind as if it were a wall put there to lean on. Ice has set in the beard.",
    "description": "A barbarian in heavy furs leans into the wind as if it were a wall put there to lean on. Ice has set in the beard. The cold does not seem to have been mentioned to this one.",
    "roomText": "A plains barbarian is here, clad in heavy furs.",
    "level": 22,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 23,
      "precision": 14,
      "agility": 7,
      "endurance": 26,
      "wits": 10,
      "resolve": 13
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The barbarian drops into the snow, which begins at once to cover the body.",
    "loot": [
      "mahn-tor-2392"
    ]
  },
  {
    "id": "mahn-tor-2313",
    "twins": 2,
    "name": "A White Yeti",
    "shortName": "white yeti",
    "keywords": [
      "white yeti",
      "yeti"
    ],
    "shortLook": "A huge white ape crouches in the snow, with curved talons on the ends of its long arms. You notice the mouth first, because the rest is the colour of everything else.",
    "description": "A huge white ape crouches in the snow, with curved talons on the ends of its long arms. You notice the mouth first, because the rest is the colour of everything else. It has been downwind of you for a while.",
    "roomText": "A white yeti crouches here, snarling.",
    "level": 23,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 25,
      "precision": 14,
      "agility": 24,
      "endurance": 21,
      "wits": 3,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The yeti rolls over, and from three steps away it is a snowdrift again.",
    "loot": [
      "mahn-tor-2361"
    ]
  },
  {
    "id": "mahn-tor-2314",
    "twins": 1,
    "name": "An Ice Worm",
    "shortName": "ice worm",
    "keywords": [
      "ice worm",
      "worm",
      "iceworm"
    ],
    "shortLook": "A worm fifty feet long heaves up out of the snow, pale blue and ringed like a tree. Its mouth takes up the whole of one end.",
    "description": "A worm fifty feet long heaves up out of the snow, pale blue and ringed like a tree. Its mouth takes up the whole of one end. Ice and sleet spray out of it as it comes straight at you.",
    "roomText": "An ice worm burrows through the snow here.",
    "level": 24,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 26,
      "precision": 14,
      "agility": 24,
      "endurance": 22,
      "wits": 4,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The worm thrashes once and freezes in the shape of its last thought."
  },
  {
    "id": "mahn-tor-2315",
    "twins": 2,
    "name": "A Minotaur Citizen",
    "shortName": "minotaur citizen",
    "keywords": [
      "minotaur citizen",
      "citizen",
      "minotaur"
    ],
    "shortLook": "A ragged, cold minotaur hurries along with its collar up and its ears flat. It is looking for somewhere warm.",
    "description": "A ragged, cold minotaur hurries along with its collar up and its ears flat. It is looking for somewhere warm. It would much rather not be bothered, and it has a curved sword in case it is.",
    "roomText": "A minotaur citizen hurries through the icy streets.",
    "level": 24,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 30,
      "precision": 14,
      "agility": 8,
      "endurance": 28,
      "wits": 6,
      "resolve": 13
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The minotaur falls, and somewhere above you a shutter closes.",
    "loot": [
      "mahn-tor-2362"
    ]
  },
  {
    "id": "mahn-tor-2316",
    "twins": 2,
    "name": "A Minotaur Guard",
    "shortName": "minotaur guard",
    "keywords": [
      "minotaur guard",
      "guard",
      "minotaur"
    ],
    "shortLook": "A minotaur in heavy furs stands watch with a battle axe, and steel shows where the furs part. Its breath comes out in two long plumes.",
    "description": "A minotaur in heavy furs stands watch with a battle axe, and steel shows where the furs part. Its breath comes out in two long plumes. Strangers are not allowed in the city, and you are a stranger.",
    "roomText": "A minotaur guard catches you trespassing.",
    "level": 25,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 19,
      "precision": 15,
      "agility": 8,
      "endurance": 32,
      "wits": 8,
      "resolve": 20
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The guard goes down on one knee, and then the rest of the way."
  },
  {
    "id": "mahn-tor-2317",
    "twins": 2,
    "name": "A Minotaur Warrior",
    "shortName": "minotaur warrior",
    "keywords": [
      "minotaur warrior",
      "warrior",
      "minotaur"
    ],
    "shortLook": "A huge minotaur with black fur and red eyes rests both hands on a halberd. Its armour has been hit a great many times and has not minded.",
    "description": "A huge minotaur with black fur and red eyes rests both hands on a halberd. Its armour has been hit a great many times and has not minded. It is looking for intruders, and has now finished looking.",
    "roomText": "A minotaur warrior is here, looking for intruders.",
    "level": 25,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 31,
      "precision": 15,
      "agility": 8,
      "endurance": 28,
      "wits": 6,
      "resolve": 14
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The halberd hits the ground first, and the warrior lands on it.",
    "loot": [
      "deep-draught"
    ]
  },
  {
    "id": "mahn-tor-2318",
    "name": "The Minotaur Gatekeeper",
    "shortName": "gatekeeper",
    "keywords": [
      "gatekeeper",
      "minotaur gatekeeper",
      "minotaur"
    ],
    "shortLook": "A minotaur stands to attention in front of the keep with snow piled on both horns. It looks thoroughly miserable.",
    "description": "A minotaur stands to attention in front of the keep with snow piled on both horns. It looks thoroughly miserable. It has not been relieved since yesterday, and a single iron key hangs on a chain around its neck.",
    "roomText": "The Gatekeeper stands rigid before the gates of the keep.",
    "level": 26,
    "rank": "mini-boss",
    "type": "sentinel",
    "attributes": {
      "might": 19,
      "precision": 15,
      "agility": 9,
      "endurance": 33,
      "wits": 8,
      "resolve": 21
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "The Gatekeeper falls, and the key on its chain rings on the stone.",
    "loot": [
      "mahn-tor-2350"
    ]
  },
  {
    "id": "mahn-tor-2319",
    "twins": 1,
    "name": "A High Minotaur Guard",
    "shortName": "high guard",
    "keywords": [
      "high guard",
      "high minotaur guard",
      "minotaur",
      "guard"
    ],
    "shortLook": "This guard is dressed in blue steel from horn to hoof, and the visor is down. It moves very little and wastes none of it.",
    "description": "This guard is dressed in blue steel from horn to hoof, and the visor is down. It moves very little and wastes none of it. Both hands are already on the sword.",
    "roomText": "A minotaur of the high guard watches the hall.",
    "level": 26,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 19,
      "precision": 15,
      "agility": 9,
      "endurance": 33,
      "wits": 8,
      "resolve": 21
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "Blue steel folds up slowly on the marble."
  },
  {
    "id": "mahn-tor-2320",
    "twins": 1,
    "name": "A Royal Minotaur Guard",
    "shortName": "royal guard",
    "keywords": [
      "royal guard",
      "royal minotaur guard",
      "minotaur",
      "guard"
    ],
    "shortLook": "A huge guard in red steel swings a glaive off its shoulder as you come in. The blade is as long as your arm.",
    "description": "A huge guard in red steel swings a glaive off its shoulder as you come in. The blade is as long as your arm. Behind the visor something snorts, and it does not sound like a question.",
    "roomText": "A minotaur of the royal guard takes you for an intruder.",
    "level": 27,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 33,
      "precision": 16,
      "agility": 8,
      "endurance": 30,
      "wits": 6,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The royal guard crashes to the marble, and the noise goes all the way round the hall.",
    "loot": [
      "deep-draught"
    ]
  },
  {
    "id": "mahn-tor-2321",
    "twins": 1,
    "name": "An Elite Minotaur Guard",
    "shortName": "elite guard",
    "keywords": [
      "elite guard",
      "elite minotaur guard",
      "minotaur",
      "guard"
    ],
    "shortLook": "Crimson plate, crimson helm, and a morningstar the size of a bucket. The elite guard stand where nobody is supposed to come.",
    "description": "Crimson plate, crimson helm, and a morningstar the size of a bucket. The elite guard stand where nobody is supposed to come. You are the first person this one has seen in a long time, and it has kept in practice.",
    "roomText": "An elite guard in crimson plate turns toward you.",
    "level": 28,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 20,
      "precision": 16,
      "agility": 9,
      "endurance": 36,
      "wits": 8,
      "resolve": 22
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The crimson guard slides down the wall, and something small and metal clinks underneath.",
    "loot": [
      "mahn-tor-2359"
    ]
  },
  {
    "id": "mahn-tor-2323",
    "name": "The Minotaur Butler",
    "shortName": "butler",
    "keywords": [
      "butler",
      "minotaur butler",
      "minotaur"
    ],
    "shortLook": "A minotaur in a pressed black coat stands perfectly straight beside the fire. His horns have been polished.",
    "description": "A minotaur in a pressed black coat stands perfectly straight beside the fire. His horns have been polished. He regards your boots, and then the rug, and then your boots.",
    "roomText": "The butler stands here, awaiting orders that are not yours.",
    "level": 26,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 19,
      "precision": 15,
      "agility": 9,
      "endurance": 33,
      "wits": 8,
      "resolve": 21
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "The butler straightens his cuffs, and only then falls over."
  },
  {
    "id": "mahn-tor-2324",
    "name": "The Minotaur Ring-Keeper",
    "shortName": "ring-keeper",
    "keywords": [
      "ring-keeper",
      "keeper",
      "ring keeper",
      "minotaur"
    ],
    "shortLook": "A huge minotaur fills the guard post, with a ring of coloured keys at his belt and spiked brass on his knuckles. The keys are red, black, white, brown, yellow, maroon, green and grey.",
    "description": "A huge minotaur fills the guard post, with a ring of coloured keys at his belt and spiked brass on his knuckles. The keys are red, black, white, brown, yellow, maroon, green and grey. He counts them every time he moves, and he is not going to lose one to you.",
    "roomText": "The Ring-Keeper stands guarding his post, and his keys.",
    "level": 28,
    "rank": "mini-boss",
    "type": "brute",
    "attributes": {
      "might": 34,
      "precision": 16,
      "agility": 9,
      "endurance": 31,
      "wits": 6,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "The Ring-Keeper falls, counting, and gets as far as six.",
    "loot": [
      "mahn-tor-2382"
    ]
  },
  {
    "id": "mahn-tor-2325",
    "name": "Gorak",
    "shortName": "gorak",
    "keywords": [
      "gorak",
      "minotaur",
      "warrior",
      "master warrior"
    ],
    "shortLook": "Gorak is the master warrior of Mahn-Tor, and his armour creaks when he breathes in. Every weapon on the wall has his grip worn into it.",
    "description": "Gorak is the master warrior of Mahn-Tor, and his armour creaks when he breathes in. Every weapon on the wall has his grip worn into it. He is delighted to see you, because he has run out of practice dummies.",
    "roomText": "Gorak, the master warrior, is here practising.",
    "level": 29,
    "rank": "mini-boss",
    "type": "brute",
    "attributes": {
      "might": 35,
      "precision": 16,
      "agility": 10,
      "endurance": 32,
      "wits": 6,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "Gorak nods, as if you had finally got something right, and drops.",
    "loot": [
      "mahn-tor-2300"
    ]
  },
  {
    "id": "mahn-tor-2326",
    "name": "Darkoth",
    "shortName": "darkoth",
    "keywords": [
      "darkoth",
      "minotaur",
      "anti-paladin"
    ],
    "shortLook": "A black cloak, black steel, and a short black blade that makes the candles lean away from it. Darkoth is grinning.",
    "description": "A black cloak, black steel, and a short black blade that makes the candles lean away from it. Darkoth is grinning. He took an oath once, word for word the same as Tyrgoth across the hall, and then crossed out the parts he did not like.",
    "roomText": "Darkoth stands here in the dark, grinning.",
    "level": 29,
    "rank": "mini-boss",
    "type": "horror",
    "attributes": {
      "might": 10,
      "precision": 16,
      "agility": 16,
      "endurance": 18,
      "wits": 29,
      "resolve": 25
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "Darkoth goes on grinning for a moment after there is nobody behind it.",
    "loot": [
      "mahn-tor-2309"
    ]
  },
  {
    "id": "mahn-tor-2327",
    "name": "Tyrgoth",
    "shortName": "tyrgoth",
    "keywords": [
      "tyrgoth",
      "minotaur",
      "paladin"
    ],
    "shortLook": "A white-furred minotaur in gilded plate kneels in front of the idols, with a great mace laid beside him. You feel perfectly safe here.",
    "description": "A white-furred minotaur in gilded plate kneels in front of the idols, with a great mace laid beside him. You feel perfectly safe here. That will last exactly as long as you keep your weapon where it is.",
    "roomText": "Tyrgoth, the paladin, is here in silent prayer.",
    "level": 29,
    "rank": "mini-boss",
    "type": "sentinel",
    "attributes": {
      "might": 21,
      "precision": 16,
      "agility": 10,
      "endurance": 36,
      "wits": 9,
      "resolve": 22
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "Tyrgoth finishes his prayer, and it seems to have been for you.",
    "loot": [
      "mahn-tor-2314"
    ]
  },
  {
    "id": "mahn-tor-2328",
    "name": "Amyrok",
    "shortName": "amyrok",
    "keywords": [
      "amyrok",
      "minotaur",
      "mage",
      "archmage"
    ],
    "shortLook": "Amyrok is small for a minotaur, with loose robes and wire spectacles on the end of a long nose. The air around him hums.",
    "description": "Amyrok is small for a minotaur, with loose robes and wire spectacles on the end of a long nose. The air around him hums. He has been waiting all week for something to try this on.",
    "roomText": "Amyrok, the archmage, is here in the middle of a spell.",
    "level": 29,
    "rank": "mini-boss",
    "type": "hexer",
    "attributes": {
      "might": 7,
      "precision": 16,
      "agility": 12,
      "endurance": 16,
      "wits": 36,
      "resolve": 27
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "The spell goes off a moment after Amyrok does, and scorches the ceiling.",
    "loot": [
      "mahn-tor-2318"
    ]
  },
  {
    "id": "mahn-tor-2329",
    "name": "Sumaron",
    "shortName": "sumaron",
    "keywords": [
      "sumaron",
      "minotaur",
      "cleric",
      "master cleric"
    ],
    "shortLook": "A minotaur in glowing white robes looks up from his book and marks the place with one finger. He is goodness itself.",
    "description": "A minotaur in glowing white robes looks up from his book and marks the place with one finger. He is goodness itself. He will heal you afterwards if there is enough left, and he says so quite sincerely.",
    "roomText": "Sumaron, the master cleric, is here with a book.",
    "level": 29,
    "rank": "mini-boss",
    "type": "hexer",
    "attributes": {
      "might": 7,
      "precision": 16,
      "agility": 12,
      "endurance": 16,
      "wits": 36,
      "resolve": 27
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "Sumaron closes the book, and the light in his robes goes out.",
    "loot": [
      "mahn-tor-2324"
    ]
  },
  {
    "id": "mahn-tor-2330",
    "name": "Nasturn",
    "shortName": "nasturn",
    "keywords": [
      "nasturn",
      "minotaur",
      "druid"
    ],
    "shortLook": "Nasturn is dressed in leather and leaves, and wears no metal of any kind. He is watering something with teeth.",
    "description": "Nasturn is dressed in leather and leaves, and wears no metal of any kind. He is watering something with teeth. He looks at you and smiles, and so do several of the plants.",
    "roomText": "Nasturn, the druid, is here among his plants.",
    "level": 29,
    "rank": "mini-boss",
    "type": "hexer",
    "attributes": {
      "might": 7,
      "precision": 16,
      "agility": 12,
      "endurance": 16,
      "wits": 36,
      "resolve": 27
    },
    "skills": [
      "Strike"
    ],
    "hostility": "wary",
    "alertness": "watchful",
    "deathText": "Nasturn lies down among the pots, and they lean over him.",
    "loot": [
      "mahn-tor-2329"
    ]
  },
  {
    "id": "mahn-tor-2331",
    "name": "Belrak",
    "shortName": "belrak",
    "keywords": [
      "belrak",
      "minotaur",
      "ranger"
    ],
    "shortLook": "Belrak is lean for a minotaur, in green and brown, with a crossbow as wide as a door. He wears a slight smirk.",
    "description": "Belrak is lean for a minotaur, in green and brown, with a crossbow as wide as a door. He wears a slight smirk. He heard you at the guard post, and he has been aiming at the door ever since.",
    "roomText": "Belrak, the ranger, looks unhappy about having visitors.",
    "level": 29,
    "rank": "mini-boss",
    "type": "marksman",
    "attributes": {
      "might": 12,
      "precision": 37,
      "agility": 30,
      "endurance": 15,
      "wits": 11,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "The crossbow goes off into the ceiling, and Belrak goes the other way.",
    "loot": [
      "mahn-tor-2334"
    ]
  },
  {
    "id": "mahn-tor-2332",
    "name": "Dorgar",
    "shortName": "dorgar",
    "keywords": [
      "dorgar",
      "minotaur",
      "thief"
    ],
    "shortLook": "Something tall and thin, dressed all in black, is standing very still behind the saddles. Minotaurs are not made for hiding, and this one has practised.",
    "description": "Something tall and thin, dressed all in black, is standing very still behind the saddles. Minotaurs are not made for hiding, and this one has practised. One of the purses on the heap behind him looks a lot like yours.",
    "roomText": "Dorgar, the thief, is almost hidden in the shadows.",
    "level": 29,
    "rank": "mini-boss",
    "type": "skirmisher",
    "attributes": {
      "might": 18,
      "precision": 28,
      "agility": 30,
      "endurance": 20,
      "wits": 9,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "Dorgar falls in a shower of small change.",
    "loot": [
      "mahn-tor-2336"
    ]
  },
  {
    "id": "mahn-tor-2333",
    "name": "Mahn-Tor",
    "shortName": "mahn-tor",
    "keywords": [
      "mahn-tor",
      "minotaur",
      "grand master",
      "mahn",
      "master"
    ],
    "shortLook": "Mahn-Tor stands up from the edge of the bed, and his horns brush the ceiling. He holds the largest axe you have ever seen, in one hand.",
    "description": "Mahn-Tor stands up from the edge of the bed, and his horns brush the ceiling. He holds the largest axe you have ever seen, in one hand. He led his people across a sea, a wasteland and a mountain to be left alone here, and you have walked in on him in his bedroom.",
    "roomText": "Mahn-Tor, the grand master of the minotaurs, looks down at you.",
    "level": 30,
    "rank": "boss",
    "type": "brute",
    "attributes": {
      "might": 36,
      "precision": 17,
      "agility": 9,
      "endurance": 32,
      "wits": 7,
      "resolve": 16
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "keen",
    "deathText": "Mahn-Tor sinks to his knees, and his eyes are still level with yours. Then the great axe slips out of his hand.",
    "loot": [
      "mahn-tor-2345"
    ]
  },

  // Saltreach.
  {
    id: 'salt-crawler',
    name: 'A Salt-Shell Crawler',
    shortName: 'crawler',
    keywords: ['crawler', 'crab', 'salt-shell'],
    shortLook: 'A barnacle-armoured crab the size of a wash-tub scuttles sideways over the wet stone. Pale sea-foam froths between its mandibles.',
    description:
      'A barnacle-armoured crab the size of a wash-tub scuttles sideways over the wet stone. Pale sea-foam froths between its mandibles. Its heavy pincers are chipped from shearing straight through tarred fishing nets.',
    roomText: 'A salt-shell crawler clicks its pincers across the wet shingle.',
    level: 5,
    rank: 'normal',
    type: 'beast',
    twins: 3,
    attributes: { might: 10, precision: 7, agility: 8, endurance: 10, wits: 2, resolve: 5 },
    skills: ['Savage Bite'],
    hostility: 'wary',
    alertness: 'ordinary',
    deathText: 'The crawler flips onto its encrusted back with a hollow clatter and goes still.',
    loot: ['barnacle-buckler', 'sea-pearl'],
  },
  {
    id: 'kelp-stalker',
    name: 'A Kelp-Draped Stalker',
    shortName: 'stalker',
    keywords: ['stalker', 'kelp', 'raider'],
    shortLook: 'A wiry, web-fingered sea-raider crouches low beneath wet curtains of bladderwrack. Its pale eyes never blink in the salt spray.',
    description:
      'A wiry, web-fingered sea-raider crouches low beneath wet curtains of bladderwrack. Its pale eyes never blink in the salt spray. Curved bone barbs jut from its forearms, slick with dark seawater.',
    roomText: 'A kelp-draped stalker watches you from behind a wet boulder.',
    level: 5,
    rank: 'normal',
    type: 'skirmisher',
    twins: 2,
    attributes: { might: 7, precision: 10, agility: 12, endurance: 4, wits: 5, resolve: 4 },
    skills: ['Venomous Strike'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The stalker collapses into a sodden heap of torn kelp and cold brine.',
    loot: ['tarred-oilskin', 'sea-pearl'],
  },
  {
    id: 'tide-leech',
    name: 'A Pale Tide-Leech',
    shortName: 'leech',
    keywords: ['leech', 'tide-leech'],
    shortLook: 'A segmented, chalk-white sea-leech as thick as a ship’s cable coils along the wet stone. Rows of glassy teeth flex around its sucker mouth.',
    description:
      'A segmented, chalk-white sea-leech as thick as a ship’s cable coils along the wet stone. Rows of glassy teeth flex around its sucker mouth. It leaves a cold iridescent trail wherever it drags itself out of the tide pools.',
    roomText: 'A pale tide-leech uncoils from the rim of a dark pool.',
    level: 6,
    rank: 'normal',
    type: 'beast',
    attributes: { might: 10, precision: 8, agility: 10, endurance: 10, wits: 2, resolve: 5 },
    skills: ['Savage Bite', 'Venomous Strike'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The tide-leech shudders once and slides limp into the cold water.',
    loot: ['salt-cured-boots', 'sea-pearl'],
  },
  {
    id: 'reef-reaver',
    name: 'A Reef Reaver',
    shortName: 'reaver',
    keywords: ['reaver', 'reef', 'fiend'],
    shortLook: 'A broad-shouldered scaled sea-fiend heaves itself over the stones on coral-ridged forearms. Its gills flare wide in the cold wind.',
    description:
      'A broad-shouldered scaled sea-fiend heaves itself over the stones on coral-ridged forearms. Its gills flare wide in the cold wind. Old village boat-hooks are lodged in its hide like splinters it never bothered to pull free.',
    roomText: 'A reef reaver snarls through rows of needle teeth, blocking the stones.',
    level: 6,
    rank: 'normal',
    type: 'brute',
    twins: 1,
    attributes: { might: 14, precision: 6, agility: 6, endurance: 11, wits: 2, resolve: 6 },
    skills: ['Heavy Bash', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The reef reaver crashes heavily onto the granite, spilling dark brine across the stones.',
    loot: ['whaler-harpoon', 'sea-pearl'],
  },
  {
    id: 'foam-hag',
    name: 'A Brine-Singer',
    shortName: 'brine-singer',
    keywords: ['brine-singer', 'singer', 'hag', 'witch'],
    shortLook: 'A gaunt, salt-crusted sea-witch sways on the slick rock, chanting in a voice like grinding shingle. Frost-cold mist curls off her webbed fingers.',
    description:
      'A gaunt, salt-crusted sea-witch sways on the slick rock, chanting in a voice like grinding shingle. Frost-cold mist curls off her webbed fingers. Strings of dull shells and wet silver rattle softly at her throat as she calls the tide higher.',
    roomText: 'A brine-singer chants low against the roar of the surf.',
    level: 7,
    rank: 'normal',
    type: 'hexer',
    twins: 1,
    attributes: { might: 3, precision: 11, agility: 7, endurance: 5, wits: 12, resolve: 10 },
    skills: ['Cinder Bolt'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The brine-singer breaks off mid-note and dissolves into a cold gust of sea-spray.',
    loot: ['sea-glass-charm', 'pearl-ring'],
  },
  {
    id: 'skerry-gulper',
    name: 'A Skerry Gulper',
    shortName: 'gulper',
    keywords: ['gulper', 'skerry', 'brute'],
    shortLook: 'A squat, lantern-jawed amphibious brute hunches over the basalt, mottled the grey of storm water. Its thick hide is plated with calcified barnacles.',
    description:
      'A squat, lantern-jawed amphibious brute hunches over the basalt, mottled the grey of storm water. Its thick hide is plated with calcified barnacles. Whenever a wave breaks over its back, it opens a cavernous gullet and bellows into the spray.',
    roomText: 'A skerry gulper squats heavily across the slick basalt.',
    level: 7,
    rank: 'normal',
    type: 'brute',
    twins: 1,
    attributes: { might: 9, precision: 6, agility: 3, endurance: 16, wits: 4, resolve: 10 },
    skills: ['Heavy Bash'],
    hostility: 'hostile',
    alertness: 'ordinary',
    deathText: 'The skerry gulper topples sideways with a booming splash and moves no more.',
    loot: ['driftwood-helm', 'sea-pearl'],
  },
  {
    id: 'brine-maw',
    name: 'The Brine-Maw',
    shortName: 'brine-maw',
    keywords: ['brine-maw', 'maw', 'serpent', 'monster'],
    shortLook: 'A huge, pale-eyed sea-beast coils beneath the dripping arch, its flanks scarred by bent iron harpoons. Cold seawater sluices down its ridged spine with every surge.',
    description:
      'A huge, pale-eyed sea-beast coils beneath the dripping arch, its flanks scarred by bent iron harpoons. Cold seawater sluices down its ridged spine with every surge. It is the terror that has driven the raiders onto Saltreach shore, and its jaws yawn wide enough to crush a fishing skiff in two.',
    roomText: 'The Brine-Maw surges up from the churning cauldron, baring rows of pale fangs.',
    level: 8,
    rank: 'boss',
    type: 'beast',
    attributes: { might: 16, precision: 8, agility: 6, endurance: 13, wits: 3, resolve: 5 },
    skills: ['Dead Weight', 'Savage Bite', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'watchful',
    deathText: 'The Brine-Maw thrashes once against the black arch, then slips lifeless beneath the settling foam.',
    loot: ['saltreach-gaff', 'tide-warden-cloak', 'pearl-ring', 'sea-pearl'],
  },

  // Trollmoore (levels 21 to 26) — aggressive roaming trolls, 5 burial-chamber undead minibosses, and Boss Troll Ulgath.
  {
    id: 'moore-hill-troll',
    name: 'A Moorland Hill-Troll',
    shortName: 'hill-troll',
    keywords: ['hill-troll', 'troll', 'hill'],
    shortLook: 'A lanky, moss-shouldered troll hunches low among the heather, knuckles dragging over the stones. Its dull yellow eyes track movement across the ridge.',
    description:
      'A lanky, moss-shouldered troll hunches low among the heather, knuckles dragging over the stones. Its dull yellow eyes track movement across the ridge. Old spear scars knit visibly across its grey-green hide as it prowls the hills.',
    roomText: 'A moorland hill-troll stalks across the tussocks, baring crooked tusks.',
    level: 21,
    rank: 'normal',
    type: 'brute',
    twins: 1,
    attributes: { might: 25, precision: 13, agility: 12, endurance: 25, wits: 4, resolve: 11 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'watchful',
    regrows: 2,
    deathText: 'The hill-troll crashes face-first into the heather, its healing hide finally going cold.',
    loot: ['deep-draught'],
  },
  {
    id: 'moore-stone-troll',
    name: 'A Cairn-Back Troll',
    shortName: 'stone-troll',
    keywords: ['stone-troll', 'cairn-back', 'troll', 'stone'],
    shortLook: 'A broad, slate-skinned troll shoulders a splintered wagon axle like a cudgel. Lichen crusts its brow like an old boundary stone.',
    description:
      'A broad, slate-skinned troll shoulders a splintered wagon axle like a cudgel. Lichen crusts its brow like an old boundary stone. It charges anything warm-blooded that crosses its stretch of moor.',
    roomText: 'A cairn-back troll lumbers out of the mist with a low, grinding growl.',
    level: 22,
    rank: 'normal',
    type: 'sentinel',
    twins: 1,
    attributes: { might: 24, precision: 13, agility: 10, endurance: 28, wits: 4, resolve: 14 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'watchful',
    regrows: 2,
    deathText: 'The cairn-back troll topples with a sound like a falling wall and lies still.',
    loot: ['deep-draught'],
  },
  {
    id: 'moore-bog-stalker',
    name: 'A Fen-Runner Troll',
    shortName: 'fen-runner',
    keywords: ['fen-runner', 'stalker', 'troll', 'fen'],
    shortLook: 'A lean, web-toed swamp troll crouches half-submerged in black sedge, long talons dripping peat. It moves across quaking bog without a splash.',
    description:
      'A lean, web-toed swamp troll crouches half-submerged in black sedge, long talons dripping peat. It moves across quaking bog without a splash. Unlike its heavier kin, it darts in fast to rake tendons and fade back into the reeds.',
    roomText: 'A fen-runner troll rises silently from the black sedge, claws spread.',
    level: 22,
    rank: 'normal',
    type: 'skirmisher',
    twins: 1,
    attributes: { might: 18, precision: 22, agility: 23, endurance: 16, wits: 5, resolve: 9 },
    skills: ['Venomous Strike', 'Riding Cut'],
    hostility: 'hostile',
    alertness: 'keen',
    regrows: 2,
    deathText: 'The fen-runner spasms once and sinks half into the cold peat.',
    loot: ['deep-draught'],
  },
  {
    id: 'moore-bog-troll',
    name: 'A Mire-Maw Troll',
    shortName: 'bog-troll',
    keywords: ['bog-troll', 'mire-maw', 'troll', 'bog'],
    shortLook: 'A bloated, peat-black troll drags a rusted anchor chain through the stagnant water. Steam rises off its foul, self-mending hide.',
    description:
      'A bloated, peat-black troll drags a rusted anchor chain through the stagnant water. Steam rises off its foul, self-mending hide. It smells of bog-iron and wet bone, and it hunts the causeway tirelessly.',
    roomText: 'A mire-maw troll splashes heavily across the bog toward you.',
    level: 23,
    rank: 'normal',
    type: 'beast',
    twins: 1,
    attributes: { might: 26, precision: 15, agility: 17, endurance: 23, wits: 4, resolve: 11 },
    skills: ['Savage Bite', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'watchful',
    regrows: 3,
    deathText: 'The mire-maw troll collapses into the bog-water with a heavy, bubbling splash.',
    loot: ['deep-draught'],
  },
  {
    id: 'moore-mire-brute',
    name: 'A Bog-Iron Troll',
    shortName: 'mire-brute',
    keywords: ['mire-brute', 'bog-iron', 'troll', 'brute'],
    shortLook: 'A towering troll with plates of rusted swamp-iron wired straight into its own flesh. Every ragged breath steams in the chill mire air.',
    description:
      'A towering troll with plates of rusted swamp-iron wired straight into its own flesh. Every ragged breath steams in the chill mire air. It is one of Ulgath’s chosen enforcers, roaming the deep swamp in search of intruders.',
    roomText: 'A bog-iron troll heaves itself up from the mire, rusted plates clanking.',
    level: 24,
    rank: 'normal',
    type: 'brute',
    twins: 1,
    attributes: { might: 27, precision: 15, agility: 12, endurance: 27, wits: 5, resolve: 13 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'watchful',
    regrows: 4,
    deathText: 'The bog-iron troll crashes down, its iron plates sinking slowly into the black mud.',
    loot: ['mire-hide-cuirass', 'deep-draught'],
  },
  {
    id: 'troll-king-ulgath',
    name: 'Ulgath, King of the Moore',
    shortName: 'ulgath',
    keywords: ['ulgath', 'boss', 'troll king', 'bog-king', 'troll'],
    shortLook: 'An ancient, crowned colossus of knotted muscle and bog-iron scars towers beneath the vault of roots. A slab of jagged iron rests across one scarred shoulder.',
    description:
      'An ancient, crowned colossus of knotted muscle and bog-iron scars towers beneath the vault of roots. A slab of jagged iron rests across one scarred shoulder. Broken shields and rusted helms are braided into its matted mane, and deep wounds close before your eyes.',
    roomText: 'Ulgath, King of the Moore, rises from a throne of roots and cracked shields, bellowing.',
    level: 26,
    rank: 'boss',
    type: 'brute',
    attributes: { might: 28, precision: 16, agility: 12, endurance: 28, wits: 6, resolve: 15 },
    skills: ['Dead Weight', 'Crushing Legs', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    regrows: 5,
    deathText: 'Ulgath roars once so loud the roots shower peat, then crashes lifeless across his sunken throne.',
    loot: ['bog-king-cleaver', 'mire-hide-cuirass', 'deep-draught'],
  },

  // Trollmoore 3-Room Burial Chambers — 5 Undead Minibosses + Hidden Vault Guardian.
  {
    id: 'barrow-seneschal',
    name: 'The Barrow-Wight Seneschal',
    shortName: 'seneschal',
    keywords: ['seneschal', 'wight', 'barrow-wight', 'undead'],
    shortLook: 'A tall, peat-tanned corpse in verdigris bronze mail stands before the inner threshold, gripping a blackened targe. Pale blue cold lingers in its hollow eyes.',
    description:
      'A tall, peat-tanned corpse in verdigris bronze mail stands before the inner threshold, gripping a blackened targe. Pale blue cold lingers in its hollow eyes. It still keeps the tally of the dead who enter the barrow.',
    roomText: 'The Barrow-Wight Seneschal raises its bronze shield and steps across the flagstones.',
    level: 22,
    rank: 'mini-boss',
    type: 'sentinel',
    attributes: { might: 19, precision: 15, agility: 10, endurance: 24, wits: 8, resolve: 17 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The seneschal kneels stiffly as its bronze rings scatter across the cold stone.',
    loot: ['seneschal-buckler'],
  },
  {
    id: 'grave-warden',
    name: 'The Peat-Bound Warden',
    shortName: 'warden',
    keywords: ['warden', 'peat-bound', 'draugr', 'undead'],
    shortLook: 'A sinewy bog-preserved warrior wrapped in black burial linen clutches twin notched bronze knives. Cold bog-water drips from its jaw without ceasing.',
    description:
      'A sinewy bog-preserved warrior wrapped in black burial linen clutches twin notched bronze knives. Cold bog-water drips from its jaw without ceasing. It circles the burial niches in eerie silence, waiting to hamstring tomb-robbers.',
    roomText: 'The Peat-Bound Warden detaches from the burial wall, twin bronze blades gleaming.',
    level: 23,
    rank: 'mini-boss',
    type: 'skirmisher',
    attributes: { might: 17, precision: 22, agility: 22, endurance: 15, wits: 8, resolve: 12 },
    skills: ['Venomous Strike', 'Riding Cut'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The warden unravels into dry linen and clattering bronze.',
    loot: ['deep-draught'],
  },
  {
    id: 'ashen-jarl',
    name: 'The Ashen Jarl',
    shortName: 'jarl',
    keywords: ['jarl', 'ashen jarl', 'king', 'undead'],
    shortLook: 'A massive funerary warlord crowned in tarnished bog-gold hefts a bearded funeral axe. Grey ash drifts from the seams of its ancient mail.',
    description:
      'A massive funerary warlord crowned in tarnished bog-gold hefts a bearded funeral axe. Grey ash drifts from the seams of its ancient mail. Laid to rest with a hundred oaths, it rises furious whenever the living tread its hall.',
    roomText: 'The Ashen Jarl steps down from its stone plinth, dragging a bearded funeral axe.',
    level: 24,
    rank: 'mini-boss',
    type: 'brute',
    attributes: { might: 26, precision: 15, agility: 12, endurance: 25, wits: 7, resolve: 14 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Ashen Jarl falls in a soft cloud of grey ash and ringing iron.',
    loot: ['jarl-greataxe'],
  },
  {
    id: 'drowned-skald',
    name: 'The Drowned Skald',
    shortName: 'skald',
    keywords: ['skald', 'drowned skald', 'singer', 'undead'],
    shortLook: 'A gaunt, water-logged wraith in a twisted gold torc mouths a soundless dirge. Frost gathers on the flagstones wherever its ragged cloak trails.',
    description:
      'A gaunt, water-logged wraith in a twisted gold torc mouths a soundless dirge. Frost gathers on the flagstones wherever its ragged cloak trails. Its whispered curses peel the warmth straight from bone and steel.',
    roomText: 'The Drowned Skald glides between the carved slabs, chanting a cold, wet dirge.',
    level: 24,
    rank: 'mini-boss',
    type: 'hexer',
    attributes: { might: 8, precision: 15, agility: 13, endurance: 15, wits: 25, resolve: 23 },
    skills: ['Drink Deep', 'Starved Bite'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The skald’s dirge snaps off like a broken harp-string, leaving only cold air.',
    loot: ['skald-torc'],
  },
  {
    id: 'peat-lich',
    name: 'The Peat-Lich of the Moore',
    shortName: 'peat-lich',
    keywords: ['peat-lich', 'lich', 'seer', 'undead'],
    shortLook: 'A crowned skeleton bound in bog-oak roots floats above the ossuary floor, a cold blue sigil burning inside its ribcage. Whispering corpse-mist coils around its fingers.',
    description:
      'A crowned skeleton bound in bog-oak roots floats above the ossuary floor, a cold blue sigil burning inside its ribcage. Whispering corpse-mist coils around its fingers. It is the last seal holding the hidden treasure vault shut.',
    roomText: 'The Peat-Lich of the Moore rises from the bone-altar, corpse-mist swirling around it.',
    level: 25,
    rank: 'mini-boss',
    type: 'horror',
    attributes: { might: 9, precision: 16, agility: 12, endurance: 17, wits: 25, resolve: 23 },
    skills: ['Starved Bite', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The blue light inside the Peat-Lich’s ribs gutters out, and its bones collapse like dry kindling.',
    loot: ['peat-lich-band'],
  },
  {
    id: 'moore-vault-wight',
    name: 'A Gilded Vault-Wight',
    shortName: 'vault-wight',
    keywords: ['vault-wight', 'wight', 'guardian', 'undead'],
    shortLook: 'An armoured tomb-guard draped in tarnished gold chains stands watch over the sunken hoard. Its blade is bright despite centuries underground.',
    description:
      'An armoured tomb-guard draped in tarnished gold chains stands watch over the sunken hoard. Its blade is bright despite centuries underground. Even with the outer seals broken, it yields the kings’ treasure only to force.',
    roomText: 'A gilded vault-wight steps out from between the treasure chests, sword raised.',
    level: 25,
    rank: 'normal',
    type: 'sentinel',
    attributes: { might: 21, precision: 17, agility: 12, endurance: 25, wits: 8, resolve: 19 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The vault-wight drops to one knee and topples amid a shower of dull gold links.',
    loot: ['deep-draught'],
  },

  // The Waste (levels 27 to 32) — corrupted chimeras spliced from mobs of the earliest dungeons.
  {
    id: 'waste-goose-hound',
    name: 'A Stray-Goose Amalgam',
    shortName: 'goose-hound',
    keywords: ['goose-hound', 'amalgam', 'chimera', 'goose', 'dog'],
    shortLook: 'A mangy yard-dog fused mid-rib with a hissing white goose, its jagged wings beating out of sync with four twitching legs. Faint grey static crackles along the seam down its spine.',
    description:
      'A mangy yard-dog fused mid-rib with a hissing white goose, its jagged wings beating out of sync with four twitching legs. Faint grey static crackles along the seam down its spine. Failing world-code welded two Training Yard fixtures into one rabid hunter.',
    roomText: 'A stray-goose amalgam scrabbles across the bleached flats, snapping and hissing at once.',
    level: 27,
    rank: 'normal',
    type: 'beast',
    twins: 1,
    respawn: false,
    attributes: { might: 27, precision: 18, agility: 22, endurance: 24, wits: 5, resolve: 12 },
    skills: ['Savage Bite', 'Wing Buffet'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The stray-goose amalgam shudders into two mismatched halves of grey dust and goes still.',
    loot: ['deep-draught'],
  },
  {
    id: 'waste-rat-beetle',
    name: 'A Chitin-Gnawer Chimera',
    shortName: 'chitin-gnawer',
    keywords: ['chitin-gnawer', 'chimera', 'rat', 'beetle'],
    shortLook: 'A segmented barley-beetle carapace splits open to reveal rat-whiskered jaws and a dripping vinegaroon tail. Its legs click in an unnatural, stuttering rhythm.',
    description:
      'A segmented barley-beetle carapace splits open to reveal rat-whiskered jaws and a dripping vinegaroon tail. Its legs click in an unnatural, stuttering rhythm. Fragments of the Calibration Wing and Training Yard have collapsed together inside its shell.',
    roomText: 'A chitin-gnawer chimera skitters out of a cracked seam, spraying bitter mist.',
    level: 27,
    rank: 'normal',
    type: 'skirmisher',
    twins: 1,
    respawn: false,
    attributes: { might: 21, precision: 25, agility: 26, endurance: 19, wits: 6, resolve: 11 },
    skills: ['Venomous Strike', 'Vinegar Spray'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The chitin-gnawer curls shut with a dry crack, static bleeding from its split shell.',
    loot: ['deep-draught'],
  },
  {
    id: 'waste-spider-ghoul',
    name: 'A Web-Fused Ghoul',
    shortName: 'web-ghoul',
    keywords: ['web-ghoul', 'ghoul', 'spider', 'chimera'],
    shortLook: 'Six jointed spider legs burst straight out of a grave-rotted ghoul’s ribcage, hoisting its jawless skull sideways. Broken strands of pale silk flutter behind it like torn wire.',
    description:
      'Six jointed spider legs burst straight out of a grave-rotted ghoul’s ribcage, hoisting its jawless skull sideways. Broken strands of pale silk flutter behind it like torn wire. The Graveyard and Web-Forest collided here and never separated.',
    roomText: 'A web-fused ghoul scuttles sideways over the broken stone, jaws clacking.',
    level: 28,
    rank: 'normal',
    type: 'horror',
    twins: 1,
    respawn: false,
    attributes: { might: 18, precision: 17, agility: 20, endurance: 19, wits: 20, resolve: 17 },
    skills: ['Starved Bite', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The web-fused ghoul folds its six spider legs inward and dissolves into dry static.',
    loot: ['deep-draught'],
  },
  {
    id: 'waste-stag-skeleton',
    name: 'An Antlered Bone-Husk',
    shortName: 'bone-husk',
    keywords: ['bone-husk', 'stag', 'skeleton', 'chimera'],
    shortLook: 'A bleached graveyard skeleton fused to the heavy shoulders of a Haon-Dor stag, crowned with rusted iron-tipped antlers. Badger claws sprout where its gauntleted hands should be.',
    description:
      'A bleached graveyard skeleton fused to the heavy shoulders of a Haon-Dor stag, crowned with rusted iron-tipped antlers. Badger claws sprout where its gauntleted hands should be. It lowers its rack and charges anything that enters its grid square.',
    roomText: 'An antlered bone-husk stamps on the bare basalt, rusted tines lowering toward you.',
    level: 29,
    rank: 'normal',
    type: 'sentinel',
    twins: 1,
    respawn: false,
    attributes: { might: 25, precision: 19, agility: 14, endurance: 29, wits: 8, resolve: 19 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The antlered bone-husk collapses into a jumbled heap of bleached ribs and snapped tines.',
    loot: ['chitin-static-helm'],
  },
  {
    id: 'waste-goblin-worg',
    name: 'A Warped Goblin-Worg',
    shortName: 'goblin-worg',
    keywords: ['goblin-worg', 'goblin', 'worg', 'chimera'],
    shortLook: 'A hunched Miden’Nir worg with a goblin’s grinning torso jutting straight from its shoulders, clutching a bent spear in a wolf-clawed fist. Both mouths snarl in broken harmony.',
    description:
      'A hunched Miden’Nir worg with a goblin’s grinning torso jutting straight from its shoulders, clutching a bent spear in a wolf-clawed fist. Both mouths snarl in broken harmony. It bounds across the stripped flats with ferocious, jerky speed.',
    roomText: 'A warped goblin-worg lunges out of a shallow fault-trench, snarling with two mouths.',
    level: 29,
    rank: 'normal',
    type: 'brute',
    twins: 1,
    respawn: false,
    attributes: { might: 29, precision: 20, agility: 18, endurance: 28, wits: 6, resolve: 13 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The warped goblin-worg drops onto the salt crust, its bent spear clattering away.',
    loot: ['deep-draught'],
  },
  {
    id: 'waste-shroud-spinner',
    name: 'The Shroud-Spinner Husk',
    shortName: 'shroud-spinner',
    keywords: ['shroud-spinner', 'spinner', 'zombie', 'queen', 'chimera'],
    shortLook: 'A bloated graveyard zombie grafted onto the abdomen of a Web-Forest queen spider, dragging a frayed lattice of grey static-silk. Pale eyes blink out of its torso.',
    description:
      'A bloated graveyard zombie grafted onto the abdomen of a Web-Forest queen spider, dragging a frayed lattice of grey static-silk. Pale eyes blink out of its torso. Every step leaves dead black pixels burned briefly into the stone.',
    roomText: 'The Shroud-Spinner Husk drags its swollen, silk-trailing bulk across the courtyard.',
    level: 30,
    rank: 'mini-boss',
    type: 'horror',
    respawn: false,
    attributes: { might: 18, precision: 17, agility: 16, endurance: 23, wits: 23, resolve: 20 },
    skills: ['Drink Deep', 'Venomous Strike'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Shroud-Spinner Husk ruptures in a dry whisper of severed silk and ash.',
    loot: ['chitin-static-helm', 'twin-draught'],
  },
  {
    id: 'waste-sewer-hulk',
    name: 'A Spliced Sewer-Hulk',
    shortName: 'sewer-hulk',
    keywords: ['sewer-hulk', 'hulk', 'orc', 'snake', 'chimera'],
    shortLook: 'A hulking twisted orc from the sewers whose forearms end in coiling, fanged viper necks instead of hands. Tarnished sewer iron is fused right into its scaled chest.',
    description:
      'A hulking twisted orc from the sewers whose forearms end in coiling, fanged viper necks instead of hands. Tarnished sewer iron is fused right into its scaled chest. It thrashes violently at every living shape that crosses the ravine.',
    roomText: 'A spliced sewer-hulk blocks the ravine, twin viper-arms striking at the air.',
    level: 31,
    rank: 'mini-boss',
    type: 'brute',
    respawn: false,
    attributes: { might: 31, precision: 19, agility: 16, endurance: 30, wits: 8, resolve: 16 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The spliced sewer-hulk topples sideways, its twin viper-arms going limp in the dust.',
    loot: ['waste-core-band', 'twin-draught'],
  },
  {
    id: 'waste-prime-chimera',
    name: 'The Null-Spliced Prime Chimera',
    shortName: 'prime chimera',
    keywords: ['prime chimera', 'prime', 'chimera', 'null-spliced', 'boss'],
    shortLook: 'A towering nightmare stitched from half a dozen broken dungeons — stag antlers, bear shoulders, spider legs, skeletal ribs, and snapping wolf-and-goose heads flickering with pale static. Failing code hums inside its hollow chest.',
    description:
      'A towering nightmare stitched from half a dozen broken dungeons — stag antlers, bear shoulders, spider legs, skeletal ribs, and snapping wolf-and-goose heads flickering with pale static. Failing code hums inside its hollow chest. Until it and every other chimera in The Waste are purged before the clock resets, the sector will never stay clean.',
    roomText: 'The Null-Spliced Prime Chimera towers at the zero-sector core, crackling with failing code.',
    level: 32,
    rank: 'boss',
    type: 'horror',
    respawn: false,
    attributes: { might: 25, precision: 18, agility: 16, endurance: 25, wits: 20, resolve: 19 },
    skills: ['Dead Weight', 'Frenzy', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Null-Spliced Prime Chimera fractures along a blinding seam of static and collapses into silent ash.',
    loot: ['null-spliced-blade', 'waste-core-band', 'twin-draught'],
  },

  // The Toymaker's Warehouse & Workshop (levels 33 to 38) — violent android dolls & boss Chunky.
  {
    id: 'porcelain-stocker',
    name: 'A Porcelain Stocker-Doll',
    shortName: 'stocker-doll',
    keywords: ['stocker-doll', 'stocker', 'doll', 'porcelain', 'android'],
    shortLook: 'A child-sized porcelain android in faded striped overalls darts between the shelves, grinning with painted red lips. Twin packing-knives click out of its brass wrists.',
    description:
      'A child-sized porcelain android in faded striped overalls darts between the shelves, grinning with painted red lips. Twin packing-knives click out of its brass wrists. Its head swivels a full half-turn without breaking stride.',
    roomText: 'A porcelain stocker-doll hops off a wooden crate, twin packing-knives snapping out.',
    level: 33,
    rank: 'normal',
    type: 'skirmisher',
    twins: 1,
    attributes: { might: 23, precision: 28, agility: 29, endurance: 21, wits: 11, resolve: 14 },
    skills: ['Venomous Strike', 'Riding Cut'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The stocker-doll’s porcelain face splits down the smile, spilling brass springs across the boards.',
    loot: ['deep-draught'],
  },
  {
    id: 'windup-soldier',
    name: 'A Tin-Plate Toy Soldier',
    shortName: 'toy soldier',
    keywords: ['toy soldier', 'soldier', 'tin', 'doll', 'android'],
    shortLook: 'A painted tin-and-iron nutcracker android marches stiffly down the aisle, a brass key spinning furiously in its back. Its oversized iron bayonet is honed to a razor edge.',
    description:
      'A painted tin-and-iron nutcracker android marches stiffly down the aisle, a brass key spinning furiously in its back. Its oversized iron bayonet is honed to a razor edge. Built to salute children, it now impales anything that moves.',
    roomText: 'A tin-plate toy soldier locks its iron knees and levels a wicked bayonet.',
    level: 34,
    rank: 'normal',
    type: 'sentinel',
    twins: 1,
    attributes: { might: 29, precision: 23, agility: 16, endurance: 33, wits: 8, resolve: 20 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The toy soldier’s mainspring snaps with a loud metallic twang, freezing it mid-salute.',
    loot: ['deep-draught'],
  },
  {
    id: 'clockwork-marionette',
    name: 'A Copper-Wire Marionette',
    shortName: 'marionette',
    keywords: ['marionette', 'puppet', 'doll', 'android'],
    shortLook: 'A pale, long-limbed android puppet dangles from humming overhead copper cables, fingers sparking with blue workshop current. Its glass eyes click open and shut in rapid succession.',
    description:
      'A pale, long-limbed android puppet dangles from humming overhead copper cables, fingers sparking with blue workshop current. Its glass eyes click open and shut in rapid succession. It whips arcs of live voltage down the packing aisles.',
    roomText: 'A copper-wire marionette drops from the rafters on sparking cables.',
    level: 35,
    rank: 'normal',
    type: 'hexer',
    attributes: { might: 12, precision: 23, agility: 23, endurance: 19, wits: 30, resolve: 25 },
    skills: ['Drink Deep', 'Starved Bite'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The copper cables snap in a shower of sparks, dropping the marionette lifeless to the floor.',
    loot: ['porcelain-mask-helm'],
  },
  {
    id: 'sawblade-clown',
    name: 'A Wind-Up Jester-Automaton',
    shortName: 'jester',
    keywords: ['jester', 'clown', 'automaton', 'doll', 'android'],
    shortLook: 'A squat, brightly lacquered clown-doll rolls forward on iron casters, chuckling through a tin speaker-box. A spinning brass saw-wheel buzzes where its right hand should be.',
    description:
      'A squat, brightly lacquered clown-doll rolls forward on iron casters, chuckling through a tin speaker-box. A spinning brass saw-wheel buzzes where its right hand should be. Oil and red paint streak its ruffed collar.',
    roomText: 'A wind-up jester-automaton rolls out of the lacquer bay, its brass saw-wheel whining.',
    level: 35,
    rank: 'normal',
    type: 'brute',
    attributes: { might: 35, precision: 21, agility: 20, endurance: 31, wits: 10, resolve: 15 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The jester-automaton’s laughter slows to a dying groan as its saw-wheel jams in the floor.',
    loot: ['twin-draught'],
  },
  {
    id: 'assembly-drone',
    name: 'A Heavy Assembly-Frame Doll',
    shortName: 'assembly-frame',
    keywords: ['assembly-frame', 'drone', 'frame', 'doll', 'android'],
    shortLook: 'An unfinished, skinless brass-and-steel android torso stalks off the conveyor belt, hydraulic claws snapping shut like bolt-cutters. Two bare glass eyes stare out of its open skull-frame.',
    description:
      'An unfinished, skinless brass-and-steel android torso stalks off the conveyor belt, hydraulic claws snapping shut like bolt-cutters. Two bare glass eyes stare out of its open skull-frame. Even half-built, it obeys Chunky’s kill order.',
    roomText: 'A heavy assembly-frame doll steps off the clanking conveyor belt, iron claws snapping.',
    level: 36,
    rank: 'normal',
    type: 'brute',
    twins: 1,
    attributes: { might: 35, precision: 22, agility: 18, endurance: 34, wits: 10, resolve: 16 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The assembly-frame doll locks up in a hiss of escaping steam and crashes to the iron plates.',
    loot: ['brass-gear-gauntlets'],
  },
  {
    id: 'porcelain-overseer',
    name: 'The Workshop Foreman-Doll',
    shortName: 'foreman-doll',
    keywords: ['foreman-doll', 'foreman', 'overseer', 'doll', 'android'],
    shortLook: 'A towering, velvet-coated android mannequin stands guard before the master breaker, swinging a heavy iron riveting-maul. Its immaculate porcelain face is painted with a serene, terrifying smile.',
    description:
      'A towering, velvet-coated android mannequin stands guard before the master breaker, swinging a heavy iron riveting-maul. Its immaculate porcelain face is painted with a serene, terrifying smile. Chunky posted it here to keep anyone from shutting down production.',
    roomText: 'The Workshop Foreman-Doll blocks the master breaker, hefting an iron riveting-maul.',
    level: 36,
    rank: 'mini-boss',
    type: 'sentinel',
    attributes: { might: 31, precision: 22, agility: 16, endurance: 34, wits: 12, resolve: 20 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The foreman-doll collapses in a burst of shattered porcelain and clattering brass gears.',
    loot: ['brass-gear-gauntlets', 'porcelain-mask-helm'],
  },
  {
    id: 'boss-chunky',
    name: 'Chunky, the Runaway Doll',
    shortName: 'chunky',
    keywords: ['chunky', 'doll', 'boss', 'android', 'knife'],
    shortLook: 'A scarred, red-haired android doll in oil-stained denim overalls perches on a velvet display chair, flipping a gleaming serrated butcher’s knife. Behind its bright glass eyes hums a cold, homicidal clockwork mind.',
    description:
      'A scarred, red-haired android doll in oil-stained denim overalls perches on a velvet display chair, flipping a gleaming serrated butcher’s knife. Behind its bright glass eyes hums a cold, homicidal clockwork mind. Master Geppo’s finest prototype seized the workshop, rewired every doll on the floor, and giggles softly as it lunges for your ankles and throat.',
    roomText: 'Chunky, the Runaway Doll, hops off the velvet chair with a high, metallic giggle, butcher’s knife raised.',
    level: 38,
    rank: 'boss',
    type: 'skirmisher',
    attributes: { might: 24, precision: 30, agility: 29, endurance: 26, wits: 15, resolve: 17 },
    skills: ['Venomous Strike', 'Riding Cut', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'Chunky lets out one last warped, sputtering laugh — "Playtime’s... never..." — before its brass core shorts out in a shower of sparks.',
    loot: ['chunky-butcher-knife', 'twin-draught'],
  },

  // The Pale Deep (levels 39 to 45) — subterranean mushroom forests & Pale Ones (high DR, zero DR vs fire).
  {
    id: 'pale-stalker',
    name: 'A Pale Stalker',
    shortName: 'pale stalker',
    keywords: ['pale stalker', 'pale one', 'pale', 'stalker'],
    shortLook: 'A hairless, chalk-white genderless figure crouches beneath a giant mushroom cap, its smooth face featureless save for two huge black eyes and a round mouth ringed with small needle teeth. Steel glances off its dense, rubbery hide — only fire bites deep.',
    description:
      'A hairless, chalk-white genderless figure crouches beneath a giant mushroom cap, its smooth face featureless save for two huge black eyes and a round mouth ringed with small needle teeth. Steel glances off its dense, rubbery hide — only fire bites deep. It makes no sound at all except a wet clicking from its circular jaw.',
    roomText: 'A Pale Stalker unfolds silently from behind a giant fungal stalk, huge black eyes fixed on you.',
    level: 39,
    rank: 'normal',
    type: 'skirmisher',
    twins: 1,
    fireVulnerable: true,
    attributes: { might: 26, precision: 28, agility: 30, endurance: 26, wits: 15, resolve: 19 },
    skills: ['Venomous Strike', 'Starved Bite'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Pale Stalker curls silently into the damp spores, its wide black eyes finally clouding over.',
    loot: ['deep-draught'],
  },
  {
    id: 'pale-forager',
    name: 'A Pale Spore-Walker',
    shortName: 'spore-walker',
    keywords: ['spore-walker', 'pale one', 'pale', 'walker'],
    shortLook: 'A gaunt, noseless pale being glides between luminous toadstools, its round, tooth-ringed mouth opening wide in silent hunger. Conventional blows barely dent its chalk-dense skin, though flame sears it easily.',
    description:
      'A gaunt, noseless pale being glides between luminous toadstools, its round, tooth-ringed mouth opening wide in silent hunger. Conventional blows barely dent its chalk-dense skin, though flame sears it easily. Pale grey spores cling to its smooth, genderless shoulders.',
    roomText: 'A Pale Spore-Walker drifts out of the glowing mushroom mist, round jaw flexing.',
    level: 40,
    rank: 'normal',
    type: 'horror',
    twins: 1,
    fireVulnerable: true,
    attributes: { might: 21, precision: 24, agility: 23, endurance: 27, wits: 28, resolve: 24 },
    skills: ['Drink Deep', 'Starved Bite'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Pale Spore-Walker collapses soundlessly, dispersing a pale ring of fungal dust.',
    loot: ['spore-veil-cloak'],
  },
  {
    id: 'pale-hulk',
    name: 'A Pale Cavern-Brute',
    shortName: 'pale brute',
    keywords: ['pale brute', 'pale one', 'pale', 'brute'],
    shortLook: 'A towering, broad-shouldered Pale One with no nose, enormous unblinking eyes, and a wide circular maw packed with concentric rings of small teeth. Its thick alabaster hide shrugs off steel unless burned with fire.',
    description:
      'A towering, broad-shouldered Pale One with no nose, enormous unblinking eyes, and a wide circular maw packed with concentric rings of small teeth. Its thick alabaster hide shrugs off steel unless burned with fire. It swings long, smooth forearms heavy as stone stalactites.',
    roomText: 'A towering Pale Cavern-Brute steps out from beneath the mushroom canopy, unblinking.',
    level: 41,
    rank: 'normal',
    type: 'brute',
    twins: 1,
    fireVulnerable: true,
    attributes: { might: 36, precision: 25, agility: 19, endurance: 36, wits: 13, resolve: 21 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Pale Cavern-Brute crashes onto the spongy cavern floor, snapping two giant toadstools beneath it.',
    loot: ['pale-chitin-cuirass'],
  },
  {
    id: 'pale-whisperer',
    name: 'A Pale Deep-Seer',
    shortName: 'deep-seer',
    keywords: ['deep-seer', 'seer', 'pale one', 'pale'],
    shortLook: 'A slender, floating Pale One whose huge black eyes reflect the blue glow of subterranean fungi; its noseless face splits into a silent, tooth-ringed O. Only fire cuts cleanly through its unnatural resilience.',
    description:
      'A slender, floating Pale One whose huge black eyes reflect the blue glow of subterranean fungi; its noseless face splits into a silent, tooth-ringed O. Only fire cuts cleanly through its unnatural resilience. Cold psychic pressure radiates from its gaze.',
    roomText: 'A Pale Deep-Seer hovers between the glowing mushroom gills, staring straight through you.',
    level: 42,
    rank: 'normal',
    type: 'hexer',
    twins: 1,
    fireVulnerable: true,
    attributes: { might: 16, precision: 25, agility: 23, endurance: 27, wits: 32, resolve: 30 },
    skills: ['Drink Deep', 'Starved Bite'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Pale Deep-Seer drops softly to the fungal carpet, its unblinking stare extinguished.',
    loot: ['ember-glass-spear'],
  },
  {
    id: 'pale-cantor-left',
    name: 'The Left Pale Cantor',
    shortName: 'left cantor',
    keywords: ['left cantor', 'cantor', 'left', 'pale one', 'guardian'],
    shortLook: 'A tall, genderless Pale One with huge luminous eyes and a round, tooth-ringed mouth held open in a silent drone. Pale filaments of ward-light stream from its raised palms straight onto the Pale Sovereign.',
    description:
      'A tall, genderless Pale One with huge luminous eyes and a round, tooth-ringed mouth held open in a silent drone. Pale filaments of ward-light stream from its raised palms straight onto the Pale Sovereign. Until both Cantors fall, their magic ward blocks nearly all damage to their master — and like all Pale Ones, it has no resistance against fire.',
    roomText: 'The Left Pale Cantor channels a shimmering magic ward directly into the Pale Sovereign.',
    level: 43,
    rank: 'mini-boss',
    type: 'sentinel',
    fireVulnerable: true,
    attributes: { might: 25, precision: 25, agility: 21, endurance: 30, wits: 27, resolve: 28 },
    skills: ['Dead Weight', 'Drink Deep'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Left Pale Cantor collapses, and half of the shimmering magic ward around the Sovereign snaps in two.',
    loot: ['spore-veil-cloak', 'twin-draught'],
  },
  {
    id: 'pale-cantor-right',
    name: 'The Right Pale Cantor',
    shortName: 'right cantor',
    keywords: ['right cantor', 'cantor', 'right', 'pale one', 'guardian'],
    shortLook: 'A matching tall, noseless Pale One whose huge black eyes lock onto yours while its circular tooth-ringed mouth hums a sub-audible chord. Bright threads of protective ward-magic bind it to the Pale Sovereign.',
    description:
      'A matching tall, noseless Pale One whose huge black eyes lock onto yours while its circular tooth-ringed mouth hums a sub-audible chord. Bright threads of protective ward-magic bind it to the Pale Sovereign. Bring down both Cantors to shatter the Sovereign’s ward — and use fire to bypass their dense pale flesh.',
    roomText: 'The Right Pale Cantor weaves a second lattice of magic ward around the Pale Sovereign.',
    level: 43,
    rank: 'mini-boss',
    type: 'hexer',
    fireVulnerable: true,
    attributes: { might: 19, precision: 26, agility: 22, endurance: 28, wits: 31, resolve: 30 },
    skills: ['Drink Deep', 'Starved Bite'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Right Pale Cantor crumples silently, severing its half of the Sovereign’s magic ward.',
    loot: ['pale-chitin-cuirass', 'twin-draught'],
  },
  {
    id: 'pale-sovereign',
    name: 'The Pale Sovereign',
    shortName: 'pale sovereign',
    keywords: ['pale sovereign', 'sovereign', 'pale one', 'boss'],
    shortLook: 'An immense, alabaster, genderless figure floats above the fungal dais — no nose, vast abyssal eyes, and a wide circular mouth lined with triple rows of needle teeth. While either Pale Cantor lives, a blinding magic ward turns aside nearly every blow.',
    description:
      'An immense, alabaster, genderless figure floats above the fungal dais — no nose, vast abyssal eyes, and a wide circular mouth lined with triple rows of needle teeth. While either Pale Cantor lives, a blinding magic ward turns aside nearly every blow. Destroy both miniboss Cantors to break its shield, and strike with fire to bypass its chalk-dense hide.',
    roomText: 'The Pale Sovereign rises above the glowing mushroom dais, flanked by its two ward-weaving Cantors.',
    level: 45,
    rank: 'boss',
    type: 'horror',
    fireVulnerable: true,
    wardedBy: ['pale-cantor-left', 'pale-cantor-right'],
    attributes: { might: 27, precision: 27, agility: 22, endurance: 29, wits: 29, resolve: 28 },
    skills: ['Dead Weight', 'Drink Deep', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Pale Sovereign’s vast black eyes dim to chalk, and its huge alabaster frame crumbles into silent white spores.',
    loot: ['pale-sovereign-blade', 'sovereign-eye-ring', 'twin-draught'],
  },

  // The Iron Front — WWI Battlefield (levels 46 to 50): 3 machine-gun bunkers, command tunnels, and The Iron General.
  {
    id: 'trench-rifleman',
    name: 'A Mud-Caked Trench Rifleman',
    shortName: 'rifleman',
    keywords: ['rifleman', 'soldier', 'infantry', 'trench'],
    shortLook: 'A greatcoated soldier in a dented steel helmet crouches behind soaked sandbags, cycling a bolt-action rifle through the smoke. Mud crusts his boots to the knee.',
    description:
      'A greatcoated soldier in a dented steel helmet crouches behind soaked sandbags, cycling a bolt-action rifle through the smoke. Mud crusts his boots to the knee. He fires flat across the shell-pocked wire whenever a helmet shows.',
    roomText: 'A mud-caked trench rifleman rises behind the sandbags and snaps his rifle to his shoulder.',
    level: 46,
    rank: 'normal',
    type: 'marksman',
    twins: 1,
    attributes: { might: 27, precision: 37, agility: 34, endurance: 31, wits: 15, resolve: 21 },
    skills: ['Venomous Strike', 'Riding Cut'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The rifleman slumps back against the duckboards, his rifle sliding into the mud.',
    loot: ['steel-trench-helm'],
  },
  {
    id: 'bunker-mg-west',
    name: 'The West Bunker Machine-Gun Crew',
    shortName: 'west bunker gun',
    keywords: ['west bunker', 'bunker', 'machine-gun', 'gunner', 'crew', 'nest'],
    shortLook: 'A water-cooled heavy machine gun pokes through a narrow concrete embrasure, belching brass casings and sweeping the western wire. Two helmeted gunners feed cloth ammo belts in grim rhythm.',
    description:
      'A water-cooled heavy machine gun pokes through a narrow concrete embrasure, belching brass casings and sweeping the western wire. Two helmeted gunners feed cloth ammo belts in grim rhythm. Silencing all three bunker nests is the only way to breach the command tunnel blast door.',
    roomText: 'The West Bunker Machine-Gun Crew traverses its steaming barrel straight onto you.',
    level: 46,
    rank: 'mini-boss',
    type: 'marksman',
    attributes: { might: 30, precision: 35, agility: 24, endurance: 34, wits: 16, resolve: 26 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The heavy machine gun jams with a hiss of boiling water as the West Bunker falls silent.',
    loot: ['trench-bayonet-rifle', 'twin-draught'],
  },
  {
    id: 'bunker-mg-centre',
    name: 'The Centre Bunker Machine-Gun Crew',
    shortName: 'centre bunker gun',
    keywords: ['centre bunker', 'center bunker', 'bunker', 'machine-gun', 'gunner', 'crew', 'nest'],
    shortLook: 'A twin-shielded heavy machine gun dominates the central concrete pillbox, chattering in blistering bursts across No Man’s Land. Spent brass lies ankle-deep behind the sandbags.',
    description:
      'A twin-shielded heavy machine gun dominates the central concrete pillbox, chattering in blistering bursts across No Man’s Land. Spent brass lies ankle-deep behind the sandbags. Take out all three bunker nests to force open the command tunnel blast door.',
    roomText: 'The Centre Bunker Machine-Gun Crew opens up from behind its concrete slit, hammering the mud.',
    level: 47,
    rank: 'mini-boss',
    type: 'marksman',
    attributes: { might: 30, precision: 35, agility: 25, endurance: 35, wits: 17, resolve: 26 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'Smoke pours from the central embrasure as the Centre Bunker machine gun falls silent.',
    loot: ['steel-trench-helm', 'twin-draught'],
  },
  {
    id: 'bunker-mg-east',
    name: 'The East Bunker Machine-Gun Crew',
    shortName: 'east bunker gun',
    keywords: ['east bunker', 'bunker', 'machine-gun', 'gunner', 'crew', 'nest'],
    shortLook: 'An armoured concrete pillbox on the eastern ridge houses a rattling belt-fed machine gun flanked by stacked grenade crates. Its gunners sweep the shell craters with disciplined crossfire.',
    description:
      'An armoured concrete pillbox on the eastern ridge houses a rattling belt-fed machine gun flanked by stacked grenade crates. Its gunners sweep the shell craters with disciplined crossfire. Destroying all three bunkers opens the command tunnels leading to the Iron General.',
    roomText: 'The East Bunker Machine-Gun Crew locks onto your approach with a deafening burst.',
    level: 47,
    rank: 'mini-boss',
    type: 'marksman',
    attributes: { might: 30, precision: 35, agility: 25, endurance: 35, wits: 17, resolve: 26 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'A belt-box cooks off inside the pillbox, silencing the East Bunker for good.',
    loot: ['trench-bayonet-rifle', 'twin-draught'],
  },
  {
    id: 'trench-stormtrooper',
    name: 'A Gas-Masked Trench Raider',
    shortName: 'trench raider',
    keywords: ['trench raider', 'stormtrooper', 'raider', 'soldier'],
    shortLook: 'A crouching shock-trooper in a snouted canvas gas mask clutches a spiked trench club and a serrated bayonet. He darts between concrete blast baffles without a word.',
    description:
      'A crouching shock-trooper in a snouted canvas gas mask clutches a spiked trench club and a serrated bayonet. He darts between concrete blast baffles without a word. Elite tunnel defenders like him guard every bend leading to the General’s command bunker.',
    roomText: 'A gas-masked trench raider charges out of the dim tunnel smoke, trench club raised.',
    level: 48,
    rank: 'normal',
    type: 'skirmisher',
    twins: 1,
    attributes: { might: 31, precision: 34, agility: 35, endurance: 31, wits: 17, resolve: 23 },
    skills: ['Venomous Strike', 'Riding Cut'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The trench raider drops to the concrete floor, his gas mask rattling loose.',
    loot: ['twin-draught'],
  },
  {
    id: 'tunnel-sapper',
    name: 'An Armoured Tunnel Sapper',
    shortName: 'tunnel sapper',
    keywords: ['sapper', 'tunnel sapper', 'engineer', 'heavy'],
    shortLook: 'A broad-shouldered combat engineer clad in heavy blackened breastplate steel hefts a sharpened trench shovel like a battleaxe. Mortar dust coats his visor slit.',
    description:
      'A broad-shouldered combat engineer clad in heavy blackened breastplate steel hefts a sharpened trench shovel like a battleaxe. Mortar dust coats his visor slit. He holds the narrow subterranean gallery with brutal discipline.',
    roomText: 'An armoured tunnel sapper plants his boots across the narrow gallery, steel plate gleaming.',
    level: 49,
    rank: 'normal',
    type: 'brute',
    twins: 1,
    attributes: { might: 38, precision: 31, agility: 24, endurance: 38, wits: 15, resolve: 28 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The tunnel sapper crashes backward in a deafening clang of heavy steel trench-plate.',
    loot: ['sapper-flak-cuirass'],
  },
  {
    id: 'iron-general',
    name: 'The Iron General',
    shortName: 'iron general',
    keywords: ['iron general', 'general', 'commander', 'officer', 'boss'],
    shortLook: 'A tall, scarred commander in a mud-hemmed greatcoat and blackened steel cuirass stands beside a map-draped table, drawing a razor-honed cavalry sabre and a heavy service revolver. Cold artillery thunder shakes dust from the concrete ceiling above him.',
    description:
      'A tall, scarred commander in a mud-hemmed greatcoat and blackened steel cuirass stands beside a map-draped table, drawing a razor-honed cavalry sabre and a heavy service revolver. Cold artillery thunder shakes dust from the concrete ceiling above him. He has held the Iron Front through ten thousand shells and refuses to surrender a single inch of trench.',
    roomText: 'The Iron General steps away from the war-map table, drawing his officer sabre with grim composure.',
    level: 50,
    rank: 'boss',
    type: 'sentinel',
    attributes: { might: 32, precision: 32, agility: 28, endurance: 31, wits: 23, resolve: 31 },
    skills: ['Dead Weight', 'Crushing Legs', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Iron General salutes once with a broken blade, then collapses across the shattered map table as the artillery finally falls silent.',
    loot: ['iron-general-sabre', 'iron-cross-medal', 'twin-draught'],
  },

  // Frostpeak Citadel (levels 47 to 50) — mountain-top giant fortress, 3 keyed checkpoints & timed rescue of Prisoner Astrid.
  {
    id: 'frost-giant-sentry',
    name: 'A Frostpeak Giant Sentry',
    shortName: 'giant sentry',
    keywords: ['giant sentry', 'giant', 'sentry', 'frost giant'],
    shortLook: 'A twelve-foot blue-skinned giant in fur-trimmed iron mail stands watch in the driving snow, leaning on a jagged halberd. Frost cakes its braided beard.',
    description:
      'A twelve-foot blue-skinned giant in fur-trimmed iron mail stands watch in the driving snow, leaning on a jagged halberd. Frost cakes its braided beard. It bellows an alarm the instant a mortal climbs onto the battlements.',
    roomText: 'A Frostpeak giant sentry steps out of the snow-squall, lowering a colossal iron halberd.',
    level: 47,
    rank: 'normal',
    type: 'brute',
    twins: 1,
    attributes: { might: 40, precision: 31, agility: 22, endurance: 40, wits: 12, resolve: 23 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The giant sentry topples backward into a snowdrift with a ground-shaking thud.',
    loot: ['twin-draught'],
  },
  {
    id: 'giant-gate-captain',
    name: 'Gate-Captain Skaldor',
    shortName: 'skaldor',
    keywords: ['skaldor', 'captain', 'gate-captain', 'giant'],
    shortLook: 'A scar-faced frost giant captain clad in riveted iron shoulder-plates guards the outer portcullis, a forearm-long iron gatehouse key chained to his belt. He hefts a frost-rimed battleaxe.',
    description:
      'A scar-faced frost giant captain clad in riveted iron shoulder-plates guards the outer portcullis, a forearm-long iron gatehouse key chained to his belt. He hefts a frost-rimed battleaxe. Nobody passes the first checkpoint without taking that key off his corpse.',
    roomText: 'Gate-Captain Skaldor plants himself before the Outer Portcullis, gatehouse key clanking at his hip.',
    level: 47,
    rank: 'mini-boss',
    type: 'sentinel',
    attributes: { might: 36, precision: 32, agility: 23, endurance: 37, wits: 13, resolve: 27 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'Skaldor crashes against the iron bars, the heavy Gatehouse Key spilling loose onto the snow.',
    loot: ['frostpeak-gate-key', 'twin-draught'],
  },
  {
    id: 'giant-barracks-jarl',
    name: 'Barracks-Jarl Hrimnir',
    shortName: 'hrimnir',
    keywords: ['hrimnir', 'jarl', 'barracks-jarl', 'giant'],
    shortLook: 'A towering, white-bearded giant war-chief stands before the inner bastion gate, swinging a spiked bronze flail. The heavy Bastion Key hangs from an iron ring on his chest.',
    description:
      'A towering, white-bearded giant war-chief stands before the inner bastion gate, swinging a spiked bronze flail. The heavy Bastion Key hangs from an iron ring on his chest. Only by felling Hrimnir can you unlock the second checkpoint.',
    roomText: 'Barracks-Jarl Hrimnir roars from the hearth-side, brandishing a spiked bronze flail.',
    level: 48,
    rank: 'mini-boss',
    type: 'brute',
    attributes: { might: 38, precision: 32, agility: 22, endurance: 37, wits: 15, resolve: 27 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'Hrimnir drops to one knee and falls flat, his bronze Bastion Key ringing across the flagstones.',
    loot: ['frostpeak-barracks-key', 'frostpeak-plate-cuirass'],
  },
  {
    id: 'giant-jailer-varg',
    name: 'Jailer-Giant Varg',
    shortName: 'varg',
    keywords: ['varg', 'jailer', 'warden', 'giant'],
    shortLook: 'A hunched, iron-manacled mountain giant blocks the final stairs to the Execution Spire, dragging a heavy chain-hook. The black-iron Spire Key dangles from his gauntlet.',
    description:
      'A hunched, iron-manacled mountain giant blocks the final stairs to the Execution Spire, dragging a heavy chain-hook. The black-iron Spire Key dangles from his gauntlet. He is the last lock standing between you and Jarl-King Thrym’s execution block.',
    roomText: 'Jailer-Giant Varg rattles his iron chains across the watch-hall, grinning coldly.',
    level: 49,
    rank: 'mini-boss',
    type: 'sentinel',
    attributes: { might: 37, precision: 32, agility: 23, endurance: 37, wits: 16, resolve: 29 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'Varg collapses in a tangle of frost-coated chains, dropping the black-iron Spire Key.',
    loot: ['frostpeak-warden-key', 'twin-draught'],
  },
  {
    id: 'giant-king-thrym',
    name: 'Jarl-King Thrym of Frostpeak',
    shortName: 'thrym',
    keywords: ['thrym', 'jarl-king', 'king', 'giant', 'boss'],
    shortLook: 'A colossal, crowned frost giant towers beside a blood-stained execution block atop the wind-lashed spire, raising a glacial war-maul over Prisoner Astrid. Every breath clouds the freezing summit air.',
    description:
      'A colossal, crowned frost giant towers beside a blood-stained execution block atop the wind-lashed spire, raising a glacial war-maul over Prisoner Astrid. Every breath clouds the freezing summit air. Bring him down before the trial countdown hits zero or the prisoner is lost.',
    roomText: 'Jarl-King Thrym turns from the execution block with a booming laugh, raising his glacial war-maul.',
    level: 50,
    rank: 'boss',
    type: 'brute',
    attributes: { might: 34, precision: 33, agility: 25, endurance: 34, wits: 19, resolve: 32 },
    skills: ['Dead Weight', 'Crushing Legs', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'Jarl-King Thrym staggers back against the ice parapet and topples into the snow, his glacial maul shattering the frost beneath him.',
    loot: ['giant-frost-maul', 'frostpeak-plate-cuirass', 'twin-draught'],
  },

  // Midgaard Fighting Arena — 5 progressive level-scaled waves (no rest between waves).
  {
    id: 'arena-wave-1',
    name: 'An Arena Pit-Fighter',
    shortName: 'pit-fighter',
    keywords: ['pit-fighter', 'fighter', 'challenger', 'arena'],
    shortLook: 'A wiry sand-dusted pit-fighter circles with a notched shortsword and scarred buckler, testing your guard for the crowd. Cheers rumble down from the stone tiers.',
    description:
      'A wiry sand-dusted pit-fighter circles with a notched shortsword and scarred buckler, testing your guard for the crowd. Cheers rumble down from the stone tiers. The first of five relentless arena waves.',
    roomText: 'Wave 1: An Arena Pit-Fighter steps onto the sand, raising a notched shortsword.',
    level: 1,
    rank: 'normal',
    type: 'brute',
    respawn: false,
    attributes: { might: 7, precision: 5, agility: 5, endurance: 7, wits: 3, resolve: 3 },
    skills: ['Dead Weight'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The pit-fighter yields and drops to the sand as the iron gate groans open for the next wave.',
    loot: [],
  },
  {
    id: 'arena-wave-2',
    name: 'An Arena Blade-Dancer',
    shortName: 'blade-dancer',
    keywords: ['blade-dancer', 'dancer', 'skirmisher', 'challenger', 'arena'],
    shortLook: 'A swift, lean duelist in oiled leather darts across the arena sand, twirling twin curved knives. The crowd leans forward as the second wave closes in.',
    description:
      'A swift, lean duelist in oiled leather darts across the arena sand, twirling twin curved knives. The crowd leans forward as the second wave closes in. No breath is given between rounds.',
    roomText: 'Wave 2: An Arena Blade-Dancer sprints through the iron portcullis, twin knives flashing.',
    level: 2,
    rank: 'normal',
    type: 'skirmisher',
    respawn: false,
    attributes: { might: 5, precision: 8, agility: 9, endurance: 5, wits: 3, resolve: 3 },
    skills: ['Venomous Strike', 'Riding Cut'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The blade-dancer skids across the sand and stays down as the arena bell tolls for Wave 3.',
    loot: [],
  },
  {
    id: 'arena-wave-3',
    name: 'An Arena Iron Halberdier',
    shortName: 'halberdier',
    keywords: ['halberdier', 'sentinel', 'challenger', 'arena'],
    shortLook: 'An armoured pit-veteran marches out in banded steel, swinging a long iron halberd to match your own pace. Sand sprays beneath heavy iron sabatons.',
    description:
      'An armoured pit-veteran marches out in banded steel, swinging a long iron halberd to match your own pace. Sand sprays beneath heavy iron sabatons. Matched dead-even to your level, this is the midpoint of the five-wave gauntlet.',
    roomText: 'Wave 3: An Arena Iron Halberdier stomps into the ring, steel halberd leveled.',
    level: 3,
    rank: 'normal',
    type: 'sentinel',
    respawn: false,
    attributes: { might: 8, precision: 6, agility: 5, endurance: 9, wits: 3, resolve: 5 },
    skills: ['Dead Weight', 'Crushing Legs'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The iron halberdier crashes to the sand, drawing a roaring cheer from the stands.',
    loot: [],
  },
  {
    id: 'arena-wave-4',
    name: 'The Arena Blood-Gladiator',
    shortName: 'blood-gladiator',
    keywords: ['blood-gladiator', 'gladiator', 'challenger', 'arena'],
    shortLook: 'A scarred, broad-chested gladiator steps out of the iron gate hefting a spiked war-axe, pushing past your own level with brutal momentum. The crowd rises to its feet.',
    description:
      'A scarred, broad-chested gladiator steps out of the iron gate hefting a spiked war-axe, pushing past your own level with brutal momentum. The crowd rises to its feet. Only one final champion stands behind this wave.',
    roomText: 'Wave 4: The Arena Blood-Gladiator charges onto the sand with a fierce roar.',
    level: 4,
    rank: 'mini-boss',
    type: 'brute',
    respawn: false,
    attributes: { might: 9, precision: 6, agility: 6, endurance: 9, wits: 4, resolve: 5 },
    skills: ['Dead Weight', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The blood-gladiator falls to one knee and slams his fist into the sand as the final gate rises.',
    loot: [],
  },
  {
    id: 'arena-wave-5',
    name: 'The Grand Pit-Champion',
    shortName: 'pit-champion',
    keywords: ['pit-champion', 'champion', 'boss', 'challenger', 'arena'],
    shortLook: 'The reigning Grand Champion of the Midgaard Arena strides into the centre of the sand in burnished helm and scarred plate, two levels stronger than your prime. The entire amphitheatre erupts.',
    description:
      'The reigning Grand Champion of the Midgaard Arena strides into the centre of the sand in burnished helm and scarred plate, two levels stronger than your prime. The entire amphitheatre erupts. Defeat the final wave without resting to claim the arena’s richest loot.',
    roomText: 'Wave 5 (FINAL): The Grand Pit-Champion salutes the tiers and advances across the sand.',
    level: 5,
    rank: 'boss',
    type: 'sentinel',
    respawn: false,
    attributes: { might: 9, precision: 8, agility: 6, endurance: 9, wits: 4, resolve: 6 },
    skills: ['Dead Weight', 'Crushing Legs', 'Frenzy'],
    hostility: 'hostile',
    alertness: 'keen',
    deathText: 'The Grand Pit-Champion drops his blade and bows his head in the sand as Midgaard roars your name!',
    loot: [],
  },
  {
    "id": "watch-recruit",
    "name": "a Watch Recruit",
    "shortName": "recruit",
    "keywords": [
      "recruit",
      "watch"
    ],
    "shortLook": "A young recruit of the Watch in a padded coat, holding a blunted blade the wrong way round, then the right way. The straps of the borrowed jerkin keep slipping.",
    "description": "A young recruit of the Watch in a padded coat, holding a blunted blade the wrong way round, then the right way. The straps of the borrowed jerkin keep slipping. The recruit counts under their breath between swings.",
    "roomText": "A Watch Recruit is here.",
    "level": 2,
    "rank": "training",
    "type": "brute",
    "attributes": {
      "might": 4,
      "precision": 4,
      "agility": 1,
      "endurance": 13,
      "wits": 1,
      "resolve": 10
    },
    "skills": ["Strike"],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "\"Yield! Well struck.\" The recruit taps out and steps off the sand.",
    twins: 1,
  },
  {
    "id": "watch-shieldbearer",
    "name": "a Watch Shieldbearer",
    "shortName": "shieldbearer",
    "keywords": [
      "shieldbearer",
      "watch"
    ],
    "shortLook": "A broad guard behind a practice kite shield, content to let you hit it all day. The rim is notched all the way round.",
    "description": "A broad guard behind a practice kite shield, content to let you hit it all day. The rim is notched all the way round. Only the eyes show over the boss, and they are patient.",
    "roomText": "A Watch Shieldbearer is here.",
    "level": 2,
    "rank": "training",
    "type": "sentinel",
    "attributes": {
      "might": 4,
      "precision": 4,
      "agility": 1,
      "endurance": 13,
      "wits": 1,
      "resolve": 10
    },
    "skills": ["Strike"],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The shieldbearer lowers the shield and yields."
  },
  {
    "id": "watch-pikeman",
    "name": "a Watch Pikeman",
    "shortName": "pikeman",
    "keywords": [
      "pikeman",
      "watch"
    ],
    "shortLook": "A lean guard with a long ashwood pike, who keeps you exactly as far off as they like. The butt of the pike rests in a well-worn hollow.",
    "description": "A lean guard with a long ashwood pike, who keeps you exactly as far off as they like. The butt of the pike rests in a well-worn hollow. The point never stops tracking your chest.",
    "roomText": "A Watch Pikeman is here.",
    "level": 2,
    "rank": "training",
    "type": "skirmisher",
    "attributes": {
      "might": 4,
      "precision": 4,
      "agility": 1,
      "endurance": 13,
      "wits": 1,
      "resolve": 10
    },
    "skills": ["Strike"],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The pikeman grounds the pike and yields."
  },
  {
    "id": "tower-crow",
    "name": "a tower crow",
    "shortName": "crow",
    "keywords": [
      "crow",
      "tower"
    ],
    "shortLook": "A crow the size of a cat, watching you with a bright, unblinking eye. One eye is bright and the other is milk white.",
    "description": "A crow the size of a cat, watching you with a bright, unblinking eye. One eye is bright and the other is milk white. It hops sideways along the stone, keeping the good eye on you.",
    "roomText": "A tower crow is here.",
    "level": 2,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 6,
      "precision": 3,
      "agility": 10,
      "endurance": 3,
      "wits": 3,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The tower crow goes down and does not get up.",
    twins: 2,
  },
  {
    "id": "rust-hound",
    "name": "a rust-hound",
    "shortName": "hound",
    "keywords": [
      "hound",
      "rust"
    ],
    "shortLook": "A mangy hound with teeth like old iron, the colour of the casks it noses among. Orange flakes fall from its jaw as it pants.",
    "description": "A mangy hound with teeth like old iron, the colour of the casks it noses among. Orange flakes fall from its jaw as it pants. It smells of old iron left out in the rain.",
    "roomText": "A rust-hound is here.",
    "level": 2,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 8,
      "precision": 6,
      "agility": 7,
      "endurance": 3,
      "wits": 4,
      "resolve": 5
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The rust-hound goes down and does not get up.",
    twins: 1,
  },
  {
    "id": "warden-echo",
    "name": "a warden echo",
    "shortName": "echo",
    "keywords": [
      "echo",
      "warden"
    ],
    "shortLook": "A heavy-shouldered shape in salt-stained Watch mail, dragging a notched broadsword across the stone. It stands its watch a beat behind the living.",
    "description": "A heavy-shouldered shape in salt-stained Watch mail, dragging a notched broadsword across the stone. It stands its watch a beat behind the living. When it turns, the wall shows through its shoulder.",
    "roomText": "A warden echo is here.",
    "level": 3,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 5,
      "precision": 6,
      "agility": 6,
      "endurance": 8,
      "wits": 2,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The warden echo goes down and does not get up."
  },
  {
    "id": "hollow-bell-warden",
    "name": "the Hollow Bell-Warden",
    "shortName": "bell-warden",
    "keywords": [
      "bell-warden",
      "hollow",
      "bell",
      "warden"
    ],
    "shortLook": "A towering Warden in dented plate, motionless under the great bell until a boot touches the top step. A low note comes from somewhere inside its chest.",
    "description": "A towering Warden in dented plate, motionless under the great bell until a boot touches the top step. A low note comes from somewhere inside its chest. The belfry stones hum whenever it shifts its weight.",
    "roomText": "the Hollow Bell-Warden is here.",
    "level": 5,
    "rank": "mini-boss",
    "type": "sentinel",
    "attributes": {
      "might": 9,
      "precision": 9,
      "agility": 11,
      "endurance": 4,
      "wits": 7,
      "resolve": 2
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Hollow Bell-Warden goes down and does not get up."
  },
  {
    "id": "goblin-skirmisher",
    "name": "a goblin skirmisher",
    "shortName": "skirmisher",
    "keywords": [
      "skirmisher",
      "goblin"
    ],
    "shortLook": "A goblin that moves in step with the others, which goblins do not do. It will not hold still long enough to be counted.",
    "description": "A goblin that moves in step with the others, which goblins do not do. It will not hold still long enough to be counted. A bundle of short javelins rattles on its back.",
    "roomText": "A goblin skirmisher is here.",
    "level": 6,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 5,
      "precision": 10,
      "agility": 13,
      "endurance": 4,
      "wits": 8,
      "resolve": 5
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The goblin skirmisher goes down and does not get up.",
    twins: 1,
  },
  {
    "id": "gnome-skirmisher",
    "name": "a gnome skirmisher",
    "shortName": "skirmisher",
    "keywords": [
      "skirmisher",
      "gnome"
    ],
    "shortLook": "A gnome in copper-stitched leathers, quick on the planks and not pleased to see you. Soot rings both eyes where goggles sat.",
    "description": "A gnome in copper-stitched leathers, quick on the planks and not pleased to see you. Soot rings both eyes where goggles sat. It keeps checking a spring knife that does not need checking.",
    "roomText": "A gnome skirmisher is here.",
    "level": 6,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 5,
      "precision": 10,
      "agility": 13,
      "endurance": 4,
      "wits": 8,
      "resolve": 5
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The gnome skirmisher goes down and does not get up.",
    "loot": [
      "gnome-village-1502"
    ],
    twins: 2,
  },
  {
    "id": "clockwork-sentry",
    "name": "a clockwork sentry",
    "shortName": "sentry",
    "keywords": [
      "sentry",
      "clockwork"
    ],
    "shortLook": "A waist-high sentry of brass and wire behind its own ward, with a capture net coiled in one arm. Its key turns slowly between its shoulders.",
    "description": "A waist-high sentry of brass and wire behind its own ward, with a capture net coiled in one arm. Its key turns slowly between its shoulders. Every few paces it stops, clicks, and looks again.",
    "roomText": "A clockwork sentry is here.",
    "level": 6,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 10,
      "precision": 9,
      "agility": 6,
      "endurance": 8,
      "wits": 6,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The clockwork sentry goes down and does not get up.",
    "loot": [
      "gnome-village-1503"
    ],
    twins: 8,
  },
  {
    "id": "gnome-tinker-hexer",
    "name": "a gnome tinker-hexer",
    "shortName": "hexer",
    "keywords": [
      "hexer",
      "gnome",
      "tinker"
    ],
    "shortLook": "A tinker muttering over a sparking coil. Every spell is spoken aloud.",
    "description": "A tinker muttering over a sparking coil. Every spell is spoken aloud. The words it mutters come out slightly before its lips move.",
    "roomText": "A gnome tinker-hexer is here.",
    "level": 6,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 7,
      "precision": 6,
      "agility": 5,
      "endurance": 9,
      "wits": 8,
      "resolve": 10
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The gnome tinker-hexer goes down and does not get up.",
    "loot": [
      "gnome-village-1511",
      "gnome-village-1514"
    ],
    twins: 6,
  },
  {
    "id": "field-mouse",
    "name": "a field mouse",
    "shortName": "mouse",
    "keywords": [
      "mouse",
      "field"
    ],
    "shortLook": "A field mouse as big as a badger, and it has friends. It is far too bold for something so small.",
    "description": "A field mouse as big as a badger, and it has friends. It is far too bold for something so small. Its whiskers shake while it decides about you.",
    "roomText": "A field mouse is here.",
    "level": 5,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 12,
      "precision": 10,
      "agility": 10,
      "endurance": 5,
      "wits": 3,
      "resolve": 2
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The field mouse goes down and does not get up.",
    twins: 4,
  },
  {
    "id": "mouse-king",
    "name": "the Mouse-King",
    "shortName": "mouse-king",
    "keywords": [
      "mouse-king",
      "mouse",
      "king"
    ],
    "shortLook": "A mouse the size of a pony under a crown of bent spoons, watching you very carefully. The smaller mice will not look at it.",
    "description": "A mouse the size of a pony under a crown of bent spoons, watching you very carefully. The smaller mice will not look at it. It grooms one paw and never takes its eyes off you.",
    "roomText": "the Mouse-King is here.",
    "level": 7,
    "rank": "mini-boss",
    "type": "beast",
    "attributes": {
      "might": 12,
      "precision": 10,
      "agility": 10,
      "endurance": 7,
      "wits": 5,
      "resolve": 4
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Mouse-King goes down and does not get up.",
    "loot": [
      "gnome-village-1508",
      "gnome-village-1509",
      "gnome-village-1510"
    ]
  },
  {
    "id": "chief-tinker-pipwick",
    "name": "Chief Tinker Pipwick",
    "shortName": "pipwick",
    "keywords": [
      "pipwick",
      "chief",
      "tinker"
    ],
    "shortLook": "The chief tinker, ink to the wrists, standing over drawings of a wall across the shaft. \"Help me break the Bore-Golem and brick it up before whatever watches the roads notices we are still here.\"",
    "description": "The chief tinker, ink to the wrists, standing over drawings of a wall across the shaft. \"Help me break the Bore-Golem and brick it up before whatever watches the roads notices we are still here.\" The blueprints at his belt are stained with tea and grease.",
    "roomText": "Chief Tinker Pipwick is here.",
    "level": 7,
    "rank": "mini-boss",
    "type": "hexer",
    "attributes": {
      "might": 7,
      "precision": 6,
      "agility": 5,
      "endurance": 10,
      "wits": 9,
      "resolve": 11
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Chief Tinker Pipwick goes down and does not get up."
  },
  {
    "id": "corrupted-bore-golem",
    "name": "the Corrupted Bore-Golem",
    "shortName": "golem",
    "keywords": [
      "golem",
      "corrupted",
      "bore"
    ],
    "shortLook": "A boring machine that has stood up: a drill for one arm, steam venting from every joint. The ground shakes each time the drill spins up.",
    "description": "A boring machine that has stood up: a drill for one arm, steam venting from every joint. The ground shakes each time the drill spins up. Black oil weeps from the rivets along its spine.",
    "roomText": "the Corrupted Bore-Golem is here.",
    "level": 8,
    "rank": "boss",
    "type": "brute",
    "attributes": {
      "might": 11,
      "precision": 12,
      "agility": 8,
      "endurance": 7,
      "wits": 7,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Corrupted Bore-Golem goes down and does not get up.",
    "loot": [
      "gnome-village-1500",
      "gnome-village-1506",
      "gnome-village-1507",
      "gnome-village-1504"
    ]
  },
  {
    "id": "sand-viper",
    "name": "a sand-viper",
    "shortName": "viper",
    "keywords": [
      "viper",
      "sand"
    ],
    "shortLook": "A pale viper that is all but sand until it moves. Only the eyes and two small horns sit above the grit.",
    "description": "A pale viper that is all but sand until it moves. Only the eyes and two small horns sit above the grit. The sand moves a moment before it does.",
    "roomText": "A sand-viper is here.",
    "level": 7,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 9,
      "precision": 16,
      "agility": 13,
      "endurance": 8,
      "wits": 1,
      "resolve": 1
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The sand-viper goes down and does not get up."
  },
  {
    "id": "dune-bandit",
    "name": "a dune-bandit",
    "shortName": "bandit",
    "keywords": [
      "bandit",
      "dune"
    ],
    "shortLook": "A lean bandit wrapped to the eyes, waiting in the shade. Sun has cracked both lips below the wrap.",
    "description": "A lean bandit wrapped to the eyes, waiting in the shade. Sun has cracked both lips below the wrap. A curved knife rides low on one hip.",
    "roomText": "A dune-bandit is here.",
    "level": 8,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 7,
      "precision": 11,
      "agility": 13,
      "endurance": 5,
      "wits": 9,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The dune-bandit goes down and does not get up.",
    twins: 1,
  },
  {
    "id": "kael",
    "name": "Kael the Dune-Dancer",
    "shortName": "kael",
    "keywords": [
      "kael"
    ],
    "shortLook": "A dancer with twin scimitars who is never quite where you look. The footing sand hardly stirs where they step.",
    "description": "A dancer with twin scimitars who is never quite where you look. The footing sand hardly stirs where they step. Kael watches your feet and not your blade.",
    "roomText": "Kael the Dune-Dancer is here.",
    "level": 7,
    "rank": "mini-boss",
    "type": "skirmisher",
    "attributes": {
      "might": 6,
      "precision": 10,
      "agility": 13,
      "endurance": 5,
      "wits": 8,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Kael the Dune-Dancer goes down and does not get up."
  },
  {
    "id": "desert-cutthroat",
    "name": "a desert cutthroat",
    "shortName": "cutthroat",
    "keywords": [
      "cutthroat",
      "desert"
    ],
    "shortLook": "One of Kael's cutthroats, circling to your blind side. A necklace of other people’s buckles clinks softly.",
    "description": "One of Kael's cutthroats, circling to your blind side. A necklace of other people’s buckles clinks softly. The smile arrives well before the knife.",
    "roomText": "A desert cutthroat is here.",
    "level": 7,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 6,
      "precision": 10,
      "agility": 13,
      "endurance": 5,
      "wits": 8,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The desert cutthroat goes down and does not get up.",
    twins: 1,
  },
  {
    "id": "bramm",
    "name": "Bramm the Brass-Ox",
    "shortName": "bramm",
    "keywords": [
      "bramm"
    ],
    "shortLook": "A huge man behind a tower shield, in heavy ring-mail, with a spiked mace. The shield has a name scratched into it.",
    "description": "A huge man behind a tower shield, in heavy ring-mail, with a spiked mace. The shield has a name scratched into it. Bramm plants both boots and waits for you to come to it.",
    "roomText": "Bramm the Brass-Ox is here.",
    "level": 8,
    "rank": "mini-boss",
    "type": "sentinel",
    "attributes": {
      "might": 11,
      "precision": 10,
      "agility": 7,
      "endurance": 9,
      "wits": 7,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Bramm the Brass-Ox goes down and does not get up."
  },
  {
    "id": "pit-pikeman",
    "name": "a pit pikeman",
    "shortName": "pikeman",
    "keywords": [
      "pikeman",
      "pit"
    ],
    "shortLook": "A pikeman holding the line beside the Brass-Ox. Old blood has darkened the grip.",
    "description": "A pikeman holding the line beside the Brass-Ox. Old blood has darkened the grip. The long point circles lazily, looking for a way in.",
    "roomText": "A pit pikeman is here.",
    "level": 8,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 11,
      "precision": 10,
      "agility": 7,
      "endurance": 9,
      "wits": 7,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The pit pikeman goes down and does not get up.",
    twins: 1,
  },
  {
    "id": "zahara",
    "name": "Zahara of the Glass Kiln",
    "shortName": "zahara",
    "keywords": [
      "zahara"
    ],
    "shortLook": "A slight woman with glass-scarred hands, murmuring behind her guards. The air bends a little around both hands.",
    "description": "A slight woman with glass-scarred hands, murmuring behind her guards. The air bends a little around both hands. Every third word Zahara speaks, the lamps dip.",
    "roomText": "Zahara of the Glass Kiln is here.",
    "level": 9,
    "rank": "mini-boss",
    "type": "hexer",
    "attributes": {
      "might": 8,
      "precision": 7,
      "agility": 6,
      "endurance": 11,
      "wits": 10,
      "resolve": 12
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "Zahara of the Glass Kiln goes down and does not get up."
  },
  {
    "id": "kiln-guard",
    "name": "a kiln-guard",
    "shortName": "kiln-guard",
    "keywords": [
      "kiln-guard",
      "kiln",
      "guard"
    ],
    "shortLook": "A guard whose whole work is standing between you and Zahara. The brick dust never quite washes off.",
    "description": "A guard whose whole work is standing between you and Zahara. The brick dust never quite washes off. Heat shimmers from the plates across the chest.",
    "roomText": "A kiln-guard is here.",
    "level": 8,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 11,
      "precision": 10,
      "agility": 7,
      "endurance": 9,
      "wits": 7,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The kiln-guard goes down and does not get up.",
    twins: 1,
  },
  {
    "id": "dojo-disciple",
    "name": "a dojo disciple",
    "shortName": "disciple",
    "keywords": [
      "disciple",
      "dojo"
    ],
    "shortLook": "A young monk in a plain wrap, bowing before and after. The knuckles are wrapped in clean linen.",
    "description": "A young monk in a plain wrap, bowing before and after. The knuckles are wrapped in clean linen. A slow breath goes in, and the stance settles.",
    "roomText": "A dojo disciple is here.",
    "level": 9,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 7,
      "precision": 11,
      "agility": 14,
      "endurance": 6,
      "wits": 9,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "peaceful",
    "alertness": "ordinary",
    "deathText": "The dojo disciple goes down and does not get up.",
    twins: 1,
  },
  {
    "id": "ice-stalker",
    "name": "an ice-stalker",
    "shortName": "stalker",
    "keywords": [
      "stalker",
      "ice"
    ],
    "shortLook": "A lean white hunter that you see only once it has started moving. No breath clouds in front of its face.",
    "description": "A lean white hunter that you see only once it has started moving. No breath clouds in front of its face. The snow barely takes its prints.",
    "roomText": "an ice-stalker is here.",
    "level": 9,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 7,
      "precision": 11,
      "agility": 14,
      "endurance": 6,
      "wits": 9,
      "resolve": 7
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The ice-stalker goes down and does not get up.",
    twins: 3,
  },
  {
    "id": "frost-wraith",
    "name": "a frost-wraith",
    "shortName": "wraith",
    "keywords": [
      "wraith",
      "frost"
    ],
    "shortLook": "A shape of blown snow with a voice, and the voice is cold. Rime creeps over whatever it passes.",
    "description": "A shape of blown snow with a voice, and the voice is cold. Rime creeps over whatever it passes. Your own breath drifts toward it and does not come back.",
    "roomText": "A frost-wraith is here.",
    "level": 10,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 10,
      "precision": 8,
      "agility": 7,
      "endurance": 11,
      "wits": 9,
      "resolve": 12
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The frost-wraith goes down and does not get up.",
    twins: 3,
  },
  {
    "id": "crevasse-golem",
    "name": "a crevasse golem",
    "shortName": "golem",
    "keywords": [
      "golem",
      "crevasse"
    ],
    "shortLook": "Blue ice stacked like a man, grinding as it stands up. Something dark is frozen deep in its chest.",
    "description": "Blue ice stacked like a man, grinding as it stands up. Something dark is frozen deep in its chest. Splinters break from its joints and ring on the floor.",
    "roomText": "A crevasse golem is here.",
    "level": 10,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 12,
      "precision": 11,
      "agility": 8,
      "endurance": 10,
      "wits": 8,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The crevasse golem goes down and does not get up."
  },
  {
    "id": "vale-prowler",
    "name": "a vale prowler",
    "shortName": "prowler",
    "keywords": [
      "prowler",
      "vale"
    ],
    "shortLook": "A long grey cat of the warm valley, very fast through the leaves. The tip of its tail never stops moving.",
    "description": "A long grey cat of the warm valley, very fast through the leaves. The tip of its tail never stops moving. Wet leaves close behind it without a sound.",
    "roomText": "A vale prowler is here.",
    "level": 10,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 13,
      "precision": 12,
      "agility": 12,
      "endurance": 8,
      "wits": 6,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The vale prowler goes down and does not get up.",
    twins: 2,
  },
  {
    "id": "orc-forager",
    "name": "an orc forager",
    "shortName": "forager",
    "keywords": [
      "forager",
      "orc"
    ],
    "shortLook": "An orc with a felling axe, out gathering, and pleased to gather you. A sack of roots and bones swings at one hip.",
    "description": "An orc with a felling axe, out gathering, and pleased to gather you. A sack of roots and bones swings at one hip. The axe edge is bright from constant honing.",
    "roomText": "an orc forager is here.",
    "level": 10,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 13,
      "precision": 13,
      "agility": 10,
      "endurance": 9,
      "wits": 6,
      "resolve": 6
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The orc forager goes down and does not get up.",
    twins: 3,
  },
  {
    "id": "rime-archon",
    "name": "the Rime-Bound Archon",
    "shortName": "archon",
    "keywords": [
      "archon",
      "rime"
    ],
    "shortLook": "A tall figure sheathed in rime before the four stone reliefs, with the floor humming under it. The four reliefs glow one after another as it moves.",
    "description": "A tall figure sheathed in rime before the four stone reliefs, with the floor humming under it. The four reliefs glow one after another as it moves. Frost climbs your boots while it decides.",
    "roomText": "the Rime-Bound Archon is here.",
    "level": 12,
    "rank": "boss",
    "type": "hexer",
    "attributes": {
      "might": 13,
      "precision": 14,
      "agility": 10,
      "endurance": 9,
      "wits": 9,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Rime-Bound Archon goes down and does not get up."
  },
  {
    "id": "elemental-dragon",
    "name": "the Elemental Dragon",
    "shortName": "dragon",
    "keywords": [
      "dragon",
      "elemental"
    ],
    "shortLook": "A dragon that breathes cinder, sleet, stone and lightning by turns, fed by the four lines that run under it. Its scales change colour from one line to the next.",
    "description": "A dragon that breathes cinder, sleet, stone and lightning by turns, fed by the four lines that run under it. Its scales change colour from one line to the next. When it breathes in, every trough in the caldera dims.",
    "roomText": "the Elemental Dragon is here.",
    "level": 14,
    "rank": "boss",
    "type": "brute",
    "attributes": {
      "might": 20,
      "precision": 15,
      "agility": 5,
      "endurance": 20,
      "wits": 0,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Elemental Dragon goes down and does not get up."
  },
  {
    "id": "redferne-larder-rat",
    "name": "a sky-fed rat",
    "shortName": "rat",
    "keywords": [
      "rat",
      "sky-fed rat"
    ],
    "shortLook": "A rat the size of a hound, sleek from the god's own larder. It eats like it was told to finish everything.",
    "description": "A rat the size of a hound, sleek from the god's own larder. It eats like it was told to finish everything. Crumbs of gilt cake cling to its whiskers.",
    "roomText": "A sky-fed rat is here.",
    "level": 13,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 14,
      "precision": 12,
      "agility": 16,
      "endurance": 12,
      "wits": 4,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A sky-fed rat goes down and does not get up.",
    "twins": 2
  },
  {
    "id": "redferne-hall-armour",
    "name": "a suit of hall armour",
    "shortName": "armour",
    "keywords": [
      "armour",
      "armor",
      "suit",
      "hall armour"
    ],
    "shortLook": "An empty suit of white-and-silver armour steps down off its stand. The visor is open, and there is nobody in it.",
    "description": "An empty suit of white-and-silver armour steps down off its stand. The visor is open, and there is nobody in it. Its joints are oiled, and it bows before it swings.",
    "roomText": "A suit of hall armour is here.",
    "level": 14,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 16,
      "precision": 12,
      "agility": 8,
      "endurance": 17,
      "wits": 4,
      "resolve": 12
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A suit of hall armour goes down and does not get up.",
    "twins": 1
  },
  {
    "id": "redferne-portrait-shade",
    "name": "a stepped-out portrait",
    "shortName": "portrait",
    "keywords": [
      "portrait",
      "shade",
      "painting"
    ],
    "shortLook": "A smiling king has stepped out of his frame and left a blank canvas behind. He is still smiling, and still flat.",
    "description": "A smiling king has stepped out of his frame and left a blank canvas behind. He is still smiling, and still flat. Paint flakes from him when he turns side-on.",
    "roomText": "A stepped-out portrait is here.",
    "level": 15,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 10,
      "precision": 13,
      "agility": 11,
      "endurance": 10,
      "wits": 15,
      "resolve": 13
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A stepped-out portrait goes down and does not get up.",
    "twins": 1
  },
  {
    "id": "redferne-hoard-keeper",
    "name": "a hoard-keeper",
    "shortName": "hoard-keeper",
    "keywords": [
      "keeper",
      "hoard-keeper",
      "hoard"
    ],
    "shortLook": "A heap of coins and cups has stood up in the dark and taken the shape of a doorman. It counts under its breath.",
    "description": "A heap of coins and cups has stood up in the dark and taken the shape of a doorman. It counts under its breath, and it does not like your number. Silver plates shift over its chest like scales whenever it breathes.",
    "roomText": "A hoard-keeper is here.",
    "level": 15,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 17,
      "precision": 12,
      "agility": 6,
      "endurance": 19,
      "wits": 6,
      "resolve": 12
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A hoard-keeper goes down and does not get up."
  },
  {
    "id": "redferne-pen-thing",
    "name": "the Thing in the Pen",
    "shortName": "thing",
    "keywords": [
      "thing",
      "pen",
      "beast"
    ],
    "shortLook": "Something large paces behind the bars, and the claw-marks on the walls are fresh. It has too many shoulders.",
    "description": "Something large paces behind the bars, and the claw-marks on the walls are fresh. It has too many shoulders. Whatever the god kept here, he stopped feeding it.",
    "roomText": "The Thing in the Pen is here.",
    "level": 15,
    "rank": "mini-boss",
    "type": "beast",
    "attributes": {
      "might": 18,
      "precision": 12,
      "agility": 12,
      "endurance": 18,
      "wits": 3,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Thing in the Pen goes down and does not get up."
  },
  {
    "id": "redferne-host",
    "name": "Redferne the Host",
    "shortName": "redferne",
    "keywords": [
      "redferne",
      "host",
      "redferne the host"
    ],
    "shortLook": "A tall, gracious man in dark velvet rises from beside the hearth with a glass in each hand. One of them is for you, and it always was.",
    "description": "A tall, gracious man in dark velvet rises from beside the hearth with a glass in each hand. One of them is for you, and it always was. Behind his smile the room hums like a machine left running. He has never let a guest leave, and he does not mean to start.",
    "roomText": "Redferne the Host is here.",
    "level": 16,
    "rank": "boss",
    "type": "hexer",
    "attributes": {
      "might": 9,
      "precision": 12,
      "agility": 9,
      "endurance": 12,
      "wits": 17,
      "resolve": 16
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "Redferne the Host goes down and does not get up."
  },
  {
    "id": "sorcerer-apprentice",
    "name": "an iron-bound apprentice",
    "shortName": "apprentice",
    "keywords": [
      "apprentice",
      "iron-bound apprentice"
    ],
    "shortLook": "A young apprentice with iron bands riveted round both wrists levels a wand at you. The bands keep the wand pointed; the apprentice looks sorry.",
    "description": "A young apprentice with iron bands riveted round both wrists levels a wand at you. The bands keep the wand pointed; the apprentice looks sorry. A ledger number is stamped on each band.",
    "roomText": "An iron-bound apprentice is here.",
    "level": 15,
    "rank": "normal",
    "type": "marksman",
    "attributes": {
      "might": 10,
      "precision": 17,
      "agility": 13,
      "endurance": 10,
      "wits": 13,
      "resolve": 9
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "An iron-bound apprentice goes down and does not get up.",
    "twins": 1
  },
  {
    "id": "sorcerer-candle-wisp",
    "name": "a candle-flame wisp",
    "shortName": "wisp",
    "keywords": [
      "wisp",
      "candle",
      "flame"
    ],
    "shortLook": "A tall candle-flame has come loose from its wick and drifts toward you, guttering. Wax runs uphill wherever it has been.",
    "description": "A tall candle-flame has come loose from its wick and drifts toward you, guttering. Wax runs uphill wherever it has been. The air around it smells of scorched tallow and old paper.",
    "roomText": "A candle-flame wisp is here.",
    "level": 16,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 8,
      "precision": 14,
      "agility": 17,
      "endurance": 8,
      "wits": 17,
      "resolve": 11
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A candle-flame wisp goes down and does not get up.",
    "twins": 1
  },
  {
    "id": "sorcerer-phial-imp",
    "name": "a phial imp",
    "shortName": "imp",
    "keywords": [
      "imp",
      "phial imp"
    ],
    "shortLook": "A small grey imp with a stopper for a hat juggles three bottles that all smell of bitter herbs. It grins when it sees you.",
    "description": "A small grey imp with a stopper for a hat juggles three bottles that all smell of bitter herbs. It throws them at you one at a time, and catches the ones you dodge. Cork dust and green stains cover its knuckles.",
    "roomText": "A phial imp is here.",
    "level": 16,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 12,
      "precision": 16,
      "agility": 19,
      "endurance": 10,
      "wits": 10,
      "resolve": 8
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A phial imp goes down and does not get up.",
    "twins": 1
  },
  {
    "id": "sorcerer-misfire",
    "name": "a misfired spell",
    "shortName": "spell",
    "keywords": [
      "spell",
      "misfire",
      "misfired spell"
    ],
    "shortLook": "A spell that went wrong years ago still hangs in the air, a knot of light that has forgotten what it was for. It crackles as you approach.",
    "description": "A spell that went wrong years ago still hangs in the air, a knot of light that has forgotten what it was for. It tries every working it knows on you, one after another. Sparks peel off its edges and die before they hit the floor.",
    "roomText": "A misfired spell is here.",
    "level": 17,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 6,
      "precision": 15,
      "agility": 11,
      "endurance": 11,
      "wits": 20,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A misfired spell goes down and does not get up.",
    "twins": 1
  },
  {
    "id": "sorcerer-spark-sentinel",
    "name": "a spark sentinel",
    "shortName": "sentinel",
    "keywords": [
      "sentinel",
      "spark",
      "spark sentinel"
    ],
    "shortLook": "A figure of black iron stands by the sceptre, sparks crawling over it like ants. The hair on your arms rises before it moves.",
    "description": "A figure of black iron stands by the sceptre, sparks crawling over it like ants. The hair on your arms rises before it moves. Its joints click softly, measuring the distance between you.",
    "roomText": "A spark sentinel is here.",
    "level": 17,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 17,
      "precision": 12,
      "agility": 8,
      "endurance": 19,
      "wits": 8,
      "resolve": 14
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A spark sentinel goes down and does not get up."
  },
  {
    "id": "mahn-tor-dusk-stalker",
    "name": "a dusk stalker",
    "shortName": "stalker",
    "keywords": [
      "stalker",
      "dusk stalker",
      "wolf"
    ],
    "shortLook": "A long grey wolf-thing pads between the pines without a sound, its eyes the only light in the woods. It has been following you.",
    "description": "A long grey wolf-thing pads between the pines without a sound, its eyes the only light in the woods. It has been following you since the trailhead. Its ribs show through matted fur that smells of wet pine needles.",
    "roomText": "A dusk stalker is here.",
    "level": 17,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 17,
      "precision": 14,
      "agility": 19,
      "endurance": 14,
      "wits": 4,
      "resolve": 10
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A dusk stalker goes down and does not get up.",
    "twins": 2
  },
  {
    "id": "mahn-tor-bog-lurker",
    "name": "a bog lurker",
    "shortName": "lurker",
    "keywords": [
      "lurker",
      "bog lurker"
    ],
    "shortLook": "The swamp sits up. Under the weed there is a face, and the face is hungry.",
    "description": "The swamp sits up. Under the weed there is a face, and the face is hungry. Gas bubbles up wherever it has been lying.",
    "roomText": "A bog lurker is here.",
    "level": 18,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 19,
      "precision": 13,
      "agility": 8,
      "endurance": 21,
      "wits": 8,
      "resolve": 12
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A bog lurker goes down and does not get up.",
    "twins": 3
  },
  {
    "id": "mahn-tor-cliff-harpy",
    "name": "a cliff harpy",
    "shortName": "harpy",
    "keywords": [
      "harpy",
      "cliff harpy"
    ],
    "shortLook": "A harpy drops off the cliff-face on salt-white wings, screaming the same three words over and over. Its talons are crusted with salt.",
    "description": "A harpy drops off the cliff-face on salt-white wings, screaming the same three words over and over. Its talons are crusted with sea-salt and older things. It circles once above your head before diving.",
    "roomText": "A cliff harpy is here.",
    "level": 18,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 14,
      "precision": 16,
      "agility": 21,
      "endurance": 12,
      "wits": 8,
      "resolve": 10
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A cliff harpy goes down and does not get up.",
    "twins": 2
  },
  {
    "id": "mahn-tor-hill-ogre",
    "name": "a hill ogre",
    "shortName": "ogre",
    "keywords": [
      "ogre",
      "hill ogre"
    ],
    "shortLook": "An ogre twice your height picks its way down the rocks with a boulder under one arm. It has already chosen where to put it.",
    "description": "An ogre twice your height picks its way down the rocks with a boulder under one arm. It has already chosen where to put the boulder. Its knuckles drag across the scree as it shifts its weight.",
    "roomText": "A hill ogre is here.",
    "level": 19,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 27,
      "precision": 11,
      "agility": 7,
      "endurance": 24,
      "wits": 4,
      "resolve": 11
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "A hill ogre goes down and does not get up.",
    "twins": 1
  },
  {
    "id": "mahn-tor-mist-matron",
    "name": "the Mist Matron",
    "shortName": "matron",
    "keywords": [
      "matron",
      "mist matron"
    ],
    "shortLook": "The mist gathers into a tall, veiled woman with a mistling at her skirts. The giggling you heard was her children.",
    "description": "The mist gathers into a tall, veiled woman with a mistling at her skirts. The giggling you heard was her children. Every path in the mist leads back to her.",
    "roomText": "The Mist Matron is here.",
    "level": 19,
    "rank": "mini-boss",
    "type": "horror",
    "attributes": {
      "might": 10,
      "precision": 14,
      "agility": 12,
      "endurance": 14,
      "wits": 19,
      "resolve": 15
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Mist Matron goes down and does not get up."
  },

  // The Weeping Warrens (WAR_01–WAR_56).
  {
    "id": "unfinished-blank",
    "name": "an unfinished blank",
    "shortName": "blank",
    "keywords": ["blank", "unfinished", "faceless"],
    "shortLook": "A smooth, pale humanoid with no eyes, mouth, or ears feels along the wet chalk wall. Its limbs are still soft at the joints.",
    "description": "A smooth, pale humanoid with no eyes, mouth, or ears feels along the wet chalk wall. Its limbs are still soft at the joints, as if someone stopped moulding it halfway through. When it turns toward your footsteps, the blank face tilts to listen.",
    "roomText": "An unfinished blank stands motionless in the chalk.",
    "level": 3,
    "rank": "normal",
    "type": "horror",
    "attributes": { "might": 5, "precision": 4, "agility": 4, "endurance": 6, "wits": 2, "resolve": 4 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The unfinished blank collapses into wet chalk.",
    "twins": 9
  },
  {
    "id": "tunnel-crawler",
    "name": "a tunnel crawler",
    "shortName": "crawler",
    "keywords": ["crawler", "tunnel crawler", "faceless"],
    "shortLook": "A hairless, featureless body scuttles low along the pipe walls on elbows bent the wrong way. Chalk dust clings to its pale skin.",
    "description": "A hairless, featureless body scuttles low along the pipe walls on elbows bent the wrong way. Chalk dust clings to its pale skin, and its knee joints hinge backward without a sound. It drops from the masonry as soon as you come within reach.",
    "roomText": "A tunnel crawler clings low to the damp masonry.",
    "level": 4,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": { "might": 6, "precision": 6, "agility": 8, "endurance": 5, "wits": 2, "resolve": 4 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The tunnel crawler folds backward and goes still.",
    "twins": 8
  },
  {
    "id": "niche-lurker",
    "name": "a niche lurker",
    "shortName": "lurker",
    "keywords": ["lurker", "niche lurker", "faceless"],
    "shortLook": "A pale Faceless with over-long arms presses flat inside a clay wall niche. Its fingers nearly brush the floor.",
    "description": "A pale Faceless with over-long arms presses flat inside a clay wall niche. Its fingers nearly brush the floor, and its head is a smooth oval with no nose, eyes, or mouth. It steps out of the clay only when you pass.",
    "roomText": "A niche lurker waits motionless in a clay hollow.",
    "level": 5,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": { "might": 7, "precision": 7, "agility": 9, "endurance": 6, "wits": 3, "resolve": 5 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The niche lurker slides back down the clay wall.",
    "twins": 9
  },
  {
    "id": "husk-striker",
    "name": "a husk striker",
    "shortName": "striker",
    "keywords": ["striker", "husk striker", "faceless"],
    "shortLook": "A gaunt Faceless with dry, split-clay skin and fused chalk ribs raises two hardened forearms. Its chest clicks like dry pottery.",
    "description": "A gaunt Faceless with dry, split-clay skin and fused chalk ribs raises two hardened forearms. Its chest clicks like dry pottery with every step it takes. The blank head never turns away from you.",
    "roomText": "A husk striker blocks the gallery.",
    "level": 5,
    "rank": "normal",
    "type": "sentinel",
    "attributes": { "might": 8, "precision": 6, "agility": 5, "endurance": 9, "wits": 3, "resolve": 6 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The husk striker cracks apart on the flagstones.",
    "twins": 11
  },
  {
    "id": "calcified-warden",
    "name": "a calcified warden",
    "shortName": "warden",
    "keywords": ["warden", "calcified warden", "faceless"],
    "shortLook": "Thick plates of white mineral crust seal this Faceless from shoulder to shin. Its featureless head sits motionless above a fused collar.",
    "description": "Thick plates of white mineral crust seal this Faceless from shoulder to shin. Its featureless head sits motionless above a fused collar, and every blow against it rings like wet limestone. It guards the deeper galleries without breathing.",
    "roomText": "A calcified warden stands guard in heavy chalk plate.",
    "level": 6,
    "rank": "normal",
    "type": "sentinel",
    "attributes": { "might": 9, "precision": 7, "agility": 4, "endurance": 12, "wits": 3, "resolve": 8 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The calcified warden topples with a dull chalk thud.",
    "twins": 7
  },
  {
    "id": "pincer-born-faceless",
    "name": "a pincer-born faceless",
    "shortName": "pincer-born",
    "keywords": ["pincer", "pincer-born", "faceless"],
    "shortLook": "One arm of this pale Faceless ends in a heavy, toothed crab claw dripping with brine. Its blank head jerks toward every ripple.",
    "description": "One arm of this pale Faceless ends in a heavy, toothed crab claw dripping with brine. Its blank head jerks toward every ripple in the sump water. The claw snaps shut with enough force to shear bone.",
    "roomText": "A pincer-born faceless wades through the brine.",
    "level": 7,
    "rank": "normal",
    "type": "brute",
    "attributes": { "might": 12, "precision": 7, "agility": 6, "endurance": 10, "wits": 3, "resolve": 6 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The pincer-born faceless sinks into the brackish sump.",
    "twins": 11
  },
  {
    "id": "marrow-spitter",
    "name": "a marrow spitter",
    "shortName": "spitter",
    "keywords": ["spitter", "marrow spitter", "faceless"],
    "shortLook": "A hunched Faceless with a hinged, split chest cavity leaks caustic grey bile between its ribs. Its blank head has no mouth at all.",
    "description": "A hunched Faceless with a hinged, split chest cavity leaks caustic grey bile between its ribs. Its blank head has no mouth at all; instead, the sternum parts to spit burning marrow across the sump. The air around it stinks of lye.",
    "roomText": "A marrow spitter hisses from behind a salt crust.",
    "level": 7,
    "rank": "normal",
    "type": "hexer",
    "attributes": { "might": 6, "precision": 10, "agility": 7, "endurance": 7, "wits": 11, "resolve": 9 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The marrow spitter collapses into a steaming pool of brine.",
    "twins": 9
  },
  {
    "id": "carapace-hulk",
    "name": "a carapace hulk",
    "shortName": "hulk",
    "keywords": ["hulk", "carapace hulk", "faceless"],
    "shortLook": "A swollen, broad-shouldered Faceless drags a fused chitin shell across its back. Its thick limbs leave deep gouges in the clay.",
    "description": "A swollen, broad-shouldered Faceless drags a fused chitin shell across its back. Its thick limbs leave deep gouges in the clay as it lurches forward. Even without eyes, it tracks weight and vibration through the floor.",
    "roomText": "A carapace hulk blocks the sump passage.",
    "level": 8,
    "rank": "normal",
    "type": "brute",
    "attributes": { "might": 14, "precision": 7, "agility": 4, "endurance": 15, "wits": 3, "resolve": 8 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The carapace hulk crashes onto its shell and moves no more.",
    "twins": 8
  },
  {
    "id": "graft-limb-skirmisher",
    "name": "a graft-limb skirmisher",
    "shortName": "skirmisher",
    "keywords": ["skirmisher", "graft-limb", "faceless"],
    "shortLook": "Extra jointed limbs sprout asymmetrically from this pale Faceless's ribs. It darts across the bone bridge faster than a man can turn.",
    "description": "Extra jointed limbs sprout asymmetrically from this pale Faceless's ribs. It darts across the bone bridge faster than a man can turn, striking from three angles at once. Its smooth, featureless head stays eerily level as it runs.",
    "roomText": "A graft-limb skirmisher skitters along the bone lattice.",
    "level": 8,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": { "might": 9, "precision": 11, "agility": 14, "endurance": 8, "wits": 4, "resolve": 7 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The graft-limb skirmisher tangles in its own extra limbs and stops.",
    "twins": 6
  },
  {
    "id": "twin-claw-abomination",
    "name": "a twin-claw abomination",
    "shortName": "abomination",
    "keywords": ["abomination", "twin-claw", "faceless"],
    "shortLook": "Both arms of this towering Faceless end in huge asymmetrical crustacean pincers. Fused bone spurs jut from its pale shoulders.",
    "description": "Both arms of this towering Faceless end in huge asymmetrical crustacean pincers. Fused bone spurs jut from its pale shoulders, and its chest is split by a pale ridge of cartilage. It charges anything that crosses the ossuary.",
    "roomText": "A twin-claw abomination looms beneath the bone arches.",
    "level": 9,
    "rank": "normal",
    "type": "brute",
    "attributes": { "might": 16, "precision": 9, "agility": 7, "endurance": 14, "wits": 4, "resolve": 8 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "ordinary",
    "deathText": "The twin-claw abomination falls heavy against the bone scaffolding.",
    "twins": 7
  },
  {
    "id": "brood-matriarch",
    "name": "a brood matriarch",
    "shortName": "matriarch",
    "keywords": ["matriarch", "brood matriarch", "faceless"],
    "shortLook": "A bloated, many-limbed Faceless crouches beneath a membrane canopy, trailing pale waxen tendrils. Its smooth head turns slowly toward you.",
    "description": "A bloated, many-limbed Faceless crouches beneath a membrane canopy, trailing pale waxen tendrils. Its smooth head turns slowly toward you while extra arthropod legs brace against the bone floor. Nothing in the ossuary moves without its weight shifting.",
    "roomText": "A brood matriarch watches from beneath the pulsing membranes.",
    "level": 9,
    "rank": "mini-boss",
    "type": "horror",
    "attributes": { "might": 13, "precision": 10, "agility": 8, "endurance": 16, "wits": 10, "resolve": 12 },
    "skills": ["Strike"],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The brood matriarch collapses in a heap of pale wax and bone.",
    "twins": 5
  },
  {
    "id": "waxen-echo",
    "name": "The Waxen Echo",
    "shortName": "waxen echo",
    "keywords": ["echo", "waxen echo", "waxen", "boss"],
    "shortLook": "A tall figure of pale mirror-wax rises from the quicksilver vat, half-wearing your own silhouette. Its blank head melts and reforms with every breath.",
    "description": "A tall figure of pale mirror-wax rises from the quicksilver vat, half-wearing your own silhouette. Its blank head melts and reforms with every breath, reflecting battered armour and steel before smoothing back into featureless wax. When it steps onto the stone rim, the vat goes dead still.",
    "roomText": "The Waxen Echo stands beside the Silver Mirror-Vat, wearing your shape.",
    "level": 10,
    "rank": "boss",
    "type": "horror",
    "attributes": { "might": 15, "precision": 13, "agility": 12, "endurance": 16, "wits": 12, "resolve": 14 },
    "skills": ["Strike", "Piercing Gaze", "Drink Deep"],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Waxen Echo melts back into a still pool of pale wax and quicksilver.",
    "loot": []
  },
];

export const mobs = sources.flatMap(makeMobs);
