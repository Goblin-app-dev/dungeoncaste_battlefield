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
    shortLook: 'He wears a wreath of oak leaves to show he is a leader, and carries a heavy cudgel to show he is a warrior. You wonder how good he is at both.',
    description:
      'He wears a wreath of oak leaves to show he is a leader, and carries a heavy cudgel to show he is a warrior. You wonder how good he is at both. He has put himself between you and the sickroom. "Not them," he says, in your language, and he has plainly practised it. "Not again."',
    roomText: 'The orc chief gets up from an armchair, and goes on getting up.',
    level: 11,
    rank: 'boss',
    type: 'brute',
    attributes: { might: 15, precision: 10, agility: 6, endurance: 12, wits: 7, resolve: 10 },
    skills: ['Rusted Cleave', 'Dead Weight'],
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
    attributes: { might: 20, precision: 11, agility: 5, endurance: 23, wits: 0, resolve: 7 },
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
    attributes: { might: 20, precision: 15, agility: 5, endurance: 20, wits: 0, resolve: 9 },
    skills: ['Dead Weight', 'Drink Deep'],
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

  // Gnome Village.

  // Ylsrim.
  {
    "id": "ylsrim-traveler",
    "name": "A traveler",
    "shortName": "traveler",
    "keywords": [
      "traveler"
    ],
    "description": "He looks a bit worn down, but also a bit shifty. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "He looks a bit worn down, but also a bit shifty. It watches the way closely, alert for intruders.",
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
    "description": "He buys and sells goods for armors. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "He buys and sells goods for armors. It watches the way closely, alert for intruders.",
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
    "description": "She buys and sells forged ironware. She watches the way closely, alert for intruders. Signs of past skirmishes mark her stance and gear.",
    "shortLook": "She buys and sells forged ironware. She watches the way closely, alert for intruders.",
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
    "description": "Ix'Tala initiates priests into the Priests class as well as converts the wayward to the truth of the Dalin religion. To learn more about becoming a priest ask her to \"describe priests\". If you choose to become a priest, ask her to \"join priests\". Of course, you can convert by asking her to \"convert me\".",
    "shortLook": "Ix'Tala initiates priests into the Priests class as well as converts the wayward to the truth of the Dalin religion. To learn more about becoming a priest ask her to \"describe priests\".",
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
    "description": "Roshd Burlyneck is the master warrior of the fighters. Immense in size, Roshd stands well over seven feet tall. Long brown hair streams out behind him, and his biceps are so large it would take several hand spans to fit around them. Roshd's armor is worn and covered in dirt as if he has just returned from combat. Roshd initiates new members into the ways of combat. If you choose to become a fighter, \"ask roshd to join\". Despite his devotion to his guild, Roshd will train outsiders in combat skills, if they are capable. For example: \"ask roshd to train blunt defense\".",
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
    "description": "A huge, furry yeti rears up threateningly in front of you! It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "A huge, furry yeti rears up threateningly in front of you! It watches the way closely, alert for intruders.",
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
    "description": "Seamas the Leprechaun eyes you cautiously, an evil grin upon his face. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "Seamas the Leprechaun eyes you cautiously, an evil grin upon his face. It watches the way closely, alert for intruders.",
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
    "description": "He wants to see what's on the other side of the mountain too. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "He wants to see what's on the other side of the mountain too. It watches the way closely, alert for intruders.",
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
    "description": "The little bugger steals stuff and is generally obnoxious. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "The little bugger steals stuff and is generally obnoxious. It watches the way closely, alert for intruders.",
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
    "description": "He looks like he's about to have dinner (maybe it's you?). It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "He looks like he's about to have dinner (maybe it's you?). It watches the way closely, alert for intruders.",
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
    "description": "A small elemental, a resident of the canyon. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "A small elemental, a resident of the canyon. It watches the way closely, alert for intruders.",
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
    "description": "You can't tell which kind of elemental it is, maybe it's a bit o' all of them? It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "You can't tell which kind of elemental it is, maybe it's a bit o' all of them? It watches the way closely, alert for intruders.",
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
    "description": "A large elemental, a resident of the canyon. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "A large elemental, a resident of the canyon. It watches the way closely, alert for intruders.",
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
    "description": "The Rainbow Cult has received special powers for their service to the elemental forces. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "The Rainbow Cult has received special powers for their service to the elemental forces. It watches the way closely, alert for intruders.",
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
    "description": "A medium elemental, a resident of the canyon. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "A medium elemental, a resident of the canyon. It watches the way closely, alert for intruders.",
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
    "description": "It looks a little blue. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "It looks a little blue. It watches the way closely, alert for intruders.",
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
    "description": "Rather small for an elemental form, looks like a reject. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "Rather small for an elemental form, looks like a reject. It watches the way closely, alert for intruders.",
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
    "twins": 2,
    "name": "A particle",
    "shortName": "particle",
    "keywords": [
      "particle",
      "elemental"
    ],
    "description": "The magical manifestation of energy. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "The magical manifestation of energy. It watches the way closely, alert for intruders.",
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
    "twins": 1,
    "name": "An elemental mist",
    "shortName": "elemental mist",
    "keywords": [
      "mist",
      "elemental"
    ],
    "description": "The magical mist is a cross between water and air. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "The magical mist is a cross between water and air. It watches the way closely, alert for intruders.",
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
    "description": "The elemental magician has come here in search of the fabled Stone of Surrender which can be used to render opponents senseless. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "The elemental magician has come here in search of the fabled Stone of Surrender which can be used to render opponents senseless. It watches the way closely, alert for intruders.",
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
    "description": "The magical lava beast is a cross between fire and earth. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "The magical lava beast is a cross between fire and earth. It watches the way closely, alert for intruders.",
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
    "description": "He seeks their aid for a powerful new spell of deception. Shimmering phantoms curl around his fingertips. Signs of past skirmishes mark his stance and gear.",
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
    "description": "The magical blob of acid is a cross between lightning and water. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "The magical blob of acid is a cross between lightning and water. It watches the way closely, alert for intruders.",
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
    "twins": 2,
    "name": "A small rock",
    "shortName": "small rock",
    "keywords": [
      "pebble",
      "rock",
      "earth",
      "stone",
      "elemental"
    ],
    "description": "It seems to be a small living pebble! It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "It seems to be a small living pebble! It watches the way closely, alert for intruders.",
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
    "name": "A mud monster",
    "shortName": "mud monster",
    "keywords": [
      "mud",
      "elemental"
    ],
    "description": "The magical mud monster is a cross between water and earth. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "The magical mud monster is a cross between water and earth. It watches the way closely, alert for intruders.",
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
    "description": "The magical dust cloud is a cross between air and earth. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "The magical dust cloud is a cross between air and earth. It watches the way closely, alert for intruders.",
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
    "description": "As you look you see what seems to be a face and almost a humanoid figure somehow trapped in the fire. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "As you look you see what seems to be a face and almost a humanoid figure somehow trapped in the fire. It watches the way closely, alert for intruders.",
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
    "description": "A humanoid figure seems to be held in the pull of the Magneto. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "A humanoid figure seems to be held in the pull of the Magneto. It watches the way closely, alert for intruders.",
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
    "description": "Rare herbs are rumored to grow only in the canyon. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "Rare herbs are rumored to grow only in the canyon. It watches the way closely, alert for intruders.",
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
    "name": "A puddle",
    "shortName": "puddle",
    "keywords": [
      "water",
      "puddle",
      "elemental"
    ],
    "description": "It trickles along the ground and gets your feet wet. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "It trickles along the ground and gets your feet wet. It watches the way closely, alert for intruders.",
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
    "description": "A wraith pours out of the dark like smoke out of a flue, cold enough that your breath shows. It is the sorcerer's pet, kept for when he needs one, and it has been waiting a long time.",
    "shortLook": "A wraith pours out of the dark like smoke out of a flue, cold enough that your breath shows.",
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
    "shortLook": "Shazareth the Sorcerer turns from the fire fountain with ink to the elbows and a working half-spoken.",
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
    "description": "A cat stares at you from the shadows. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "A cat stares at you from the shadows. It watches the way closely, alert for intruders.",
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
    "description": "It looks like a thin wisp of mist that has gained substance and size. It watches the way closely, alert for intruders. Signs of past skirmishes mark its stance and gear.",
    "shortLook": "It looks like a thin wisp of mist that has gained substance and size. It watches the way closely, alert for intruders.",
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
      "agility": 2,
      "endurance": 14,
      "wits": 2,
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
      "agility": 2,
      "endurance": 14,
      "wits": 2,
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
      "agility": 2,
      "endurance": 14,
      "wits": 2,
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
      "precision": 4,
      "agility": 10,
      "endurance": 4,
      "wits": 4,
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
      "endurance": 4,
      "wits": 5,
      "resolve": 6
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
      "might": 6,
      "precision": 7,
      "agility": 7,
      "endurance": 9,
      "wits": 3,
      "resolve": 10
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
      "might": 10,
      "precision": 10,
      "agility": 12,
      "endurance": 5,
      "wits": 8,
      "resolve": 3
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
      "might": 9,
      "precision": 8,
      "agility": 6,
      "endurance": 7,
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
      "might": 10,
      "precision": 8,
      "agility": 8,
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
      "might": 8,
      "precision": 7,
      "agility": 6,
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
      "might": 7,
      "precision": 11,
      "agility": 9,
      "endurance": 6,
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
      "might": 8,
      "precision": 12,
      "agility": 15,
      "endurance": 7,
      "wits": 10,
      "resolve": 8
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
      "agility": 8,
      "endurance": 9,
      "wits": 8,
      "resolve": 8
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
      "agility": 8,
      "endurance": 9,
      "wits": 8,
      "resolve": 8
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
      "might": 10,
      "precision": 9,
      "agility": 8,
      "endurance": 12,
      "wits": 11,
      "resolve": 13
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
      "agility": 8,
      "endurance": 9,
      "wits": 8,
      "resolve": 8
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
      "might": 9,
      "precision": 13,
      "agility": 16,
      "endurance": 8,
      "wits": 11,
      "resolve": 9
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
      "might": 9,
      "precision": 13,
      "agility": 16,
      "endurance": 8,
      "wits": 11,
      "resolve": 9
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
      "might": 11,
      "precision": 10,
      "agility": 9,
      "endurance": 13,
      "wits": 12,
      "resolve": 14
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
      "might": 13,
      "precision": 12,
      "agility": 10,
      "endurance": 11,
      "wits": 10,
      "resolve": 10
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
      "might": 15,
      "precision": 13,
      "agility": 13,
      "endurance": 10,
      "wits": 8,
      "resolve": 7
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
      "endurance": 10,
      "wits": 7,
      "resolve": 7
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
      "might": 15,
      "precision": 16,
      "agility": 12,
      "endurance": 11,
      "wits": 11,
      "resolve": 10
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
      "endurance": 18,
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
      "precision": 14,
      "agility": 12,
      "endurance": 10,
      "wits": 16,
      "resolve": 14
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
    "shortLook": "A heap of coins and cups has stood up in the dark and taken the shape of a doorman.",
    "description": "A heap of coins and cups has stood up in the dark and taken the shape of a doorman. It counts under its breath, and it does not like your number.",
    "roomText": "A hoard-keeper is here.",
    "level": 15,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 17,
      "precision": 12,
      "agility": 6,
      "endurance": 20,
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
      "might": 20,
      "precision": 13,
      "agility": 14,
      "endurance": 20,
      "wits": 3,
      "resolve": 10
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
      "might": 12,
      "precision": 16,
      "agility": 12,
      "endurance": 16,
      "wits": 22,
      "resolve": 20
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
      "precision": 18,
      "agility": 14,
      "endurance": 10,
      "wits": 14,
      "resolve": 10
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
    "shortLook": "A tall candle-flame has come loose from its wick and drifts toward you, guttering.",
    "description": "A tall candle-flame has come loose from its wick and drifts toward you, guttering. Wax runs uphill wherever it has been.",
    "roomText": "A candle-flame wisp is here.",
    "level": 16,
    "rank": "normal",
    "type": "horror",
    "attributes": {
      "might": 8,
      "precision": 15,
      "agility": 18,
      "endurance": 8,
      "wits": 18,
      "resolve": 12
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
    "shortLook": "A small grey imp with a stopper for a hat juggles three bottles that all smell of bitter herbs.",
    "description": "A small grey imp with a stopper for a hat juggles three bottles that all smell of bitter herbs. It throws them at you one at a time, and catches the ones you dodge.",
    "roomText": "A phial imp is here.",
    "level": 16,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 12,
      "precision": 16,
      "agility": 20,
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
    "shortLook": "A spell that went wrong years ago still hangs in the air, a knot of light that has forgotten what it was for.",
    "description": "A spell that went wrong years ago still hangs in the air, a knot of light that has forgotten what it was for. It tries every working it knows on you, one after another.",
    "roomText": "A misfired spell is here.",
    "level": 17,
    "rank": "normal",
    "type": "hexer",
    "attributes": {
      "might": 6,
      "precision": 16,
      "agility": 12,
      "endurance": 12,
      "wits": 22,
      "resolve": 16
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
    "shortLook": "A figure of black iron stands by the sceptre, sparks crawling over it like ants.",
    "description": "A figure of black iron stands by the sceptre, sparks crawling over it like ants. The hair on your arms rises before it moves.",
    "roomText": "A spark sentinel is here.",
    "level": 17,
    "rank": "normal",
    "type": "sentinel",
    "attributes": {
      "might": 18,
      "precision": 12,
      "agility": 8,
      "endurance": 20,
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
    "shortLook": "A long grey wolf-thing pads between the pines without a sound, its eyes the only light in the woods.",
    "description": "A long grey wolf-thing pads between the pines without a sound, its eyes the only light in the woods. It has been following you since the trailhead.",
    "roomText": "A dusk stalker is here.",
    "level": 17,
    "rank": "normal",
    "type": "beast",
    "attributes": {
      "might": 16,
      "precision": 14,
      "agility": 18,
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
      "might": 18,
      "precision": 12,
      "agility": 8,
      "endurance": 20,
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
    "shortLook": "A harpy drops off the cliff-face on salt-white wings, screaming the same three words over and over.",
    "description": "A harpy drops off the cliff-face on salt-white wings, screaming the same three words over and over. Its talons are crusted with sea-salt and older things.",
    "roomText": "A cliff harpy is here.",
    "level": 18,
    "rank": "normal",
    "type": "skirmisher",
    "attributes": {
      "might": 14,
      "precision": 16,
      "agility": 20,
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
    "shortLook": "An ogre twice your height picks its way down the rocks with a boulder under one arm.",
    "description": "An ogre twice your height picks its way down the rocks with a boulder under one arm. It has already chosen where to put the boulder.",
    "roomText": "A hill ogre is here.",
    "level": 19,
    "rank": "normal",
    "type": "brute",
    "attributes": {
      "might": 24,
      "precision": 10,
      "agility": 6,
      "endurance": 22,
      "wits": 4,
      "resolve": 10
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
      "might": 12,
      "precision": 16,
      "agility": 14,
      "endurance": 16,
      "wits": 22,
      "resolve": 18
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "The Mist Matron goes down and does not get up."
  },
  {
    "id": "mahn-tor-drowned-lord",
    "name": "Mahn-Tor, the Drowned Lord",
    "shortName": "mahn-tor",
    "keywords": [
      "mahn-tor",
      "drowned lord",
      "lord",
      "warlord"
    ],
    "shortLook": "A warlord in barnacled plate rises from the surf before the altar, sea-water running from the joints. His keep is somewhere under the waves behind him.",
    "description": "A warlord in barnacled plate rises from the surf before the altar, sea-water running from the joints. His keep is somewhere under the waves behind him. He fought the battle at the crossing and lost it, and the sea took him rather than let him rest. He has been waiting for someone to finish it.",
    "roomText": "Mahn-Tor, the Drowned Lord is here.",
    "level": 20,
    "rank": "boss",
    "type": "brute",
    "attributes": {
      "might": 24,
      "precision": 14,
      "agility": 8,
      "endurance": 26,
      "wits": 8,
      "resolve": 18
    },
    "skills": [
      "Strike"
    ],
    "hostility": "hostile",
    "alertness": "watchful",
    "deathText": "Mahn-Tor, the Drowned Lord goes down and does not get up."
  },
];

export const mobs = sources.flatMap(makeMobs);
