/**
 * What is in each picture, and nothing about how it is drawn.
 *
 * Rules for a new entry:
 *  - One to three plain sentences naming things the room or creature text mentions.
 *  - No style, medium, light or mood words. Those belong to the style file.
 *  - Say what is there. Do not list what is not; the model tends to draw it.
 *  - Give it a seed and keep it. A new seed is a new drawing of the same subject.
 */
const room = (scene, seed = 1) => ({ kind: 'room', scene, seed });
const mob = (scene, seed = 1) => ({ kind: 'mob', scene, seed });
/** Framed like a creature, kept with the people: shopkeepers, and the faces a player can choose. */
const person = (scene, seed = 1) => ({ kind: 'mob', folder: 'people', scene, seed });

export const SUBJECTS = {
  'temple-square': room(
    'A deserted city square at dusk with a large round marble fountain in the middle, its white stone shot through with jagged dark veins like lightning, water spilling over the rim. Huge marble steps climb to an open temple gate behind it, and an old inn stands on the right.',
  ),
  'portal-room': room(
    'A round paved yard ringed with tall plain stone arches, each opening on a different distant place: a forest, a desert, snowy hills. A brass plate is set in the paving in the middle, and a road leads away between two of the arches.',
  ),
  'calib-cell': room(
    'The closed end of a rough limestone corridor with three walls of unmortared stone veined with moss. A splintered wooden crate bound in iron straps stands beside an iron brazier, and a narrow archway with words gouged above it leads out.',
  ),
  'calib-cistern': room(
    'A low stone chamber filled by a sunken round dry basin crusted with chalky scale. A bronze valve wheel hangs on the wall and an iron drain grate lies half buried.',
  ),
  'calib-aqueduct': room(
    'A long stone hall with a dry water channel down the middle full of silt and papery husks, and empty lamp niches with iron hooks along the walls.',
  ),
  'calib-gallery': room(
    'A tall limestone corridor lined with ribbed pillars, stalactites and stalagmites, with a broken wooden surveyor stake wrapped in cloth leaning on one pillar.',
  ),
  'calib-sump': room(
    'A cave hollow of grey shelf fungus, gravel and black mud, with an overturned stoneware jug half sunk beside a patch of slime.',
  ),
  'calib-sluice': room(
    'A rusted iron floodgate with bent bars across a wet stone passage, with slack chains hanging from a winch drum and a small metal plate on the frame.',
  ),
  'calib-vault': room(
    'A domed stone chamber littered with cracked insect shells and lumps of amber resin, with a heavy iron door standing open at the far side.',
  ),
  'calib-vestibule': room(
    'A squared white marble chamber with a waist-high black obsidian altar in the middle, two stone braziers, and a tall iron gate standing open behind.',
  ),
  pillbug: mob('A giant slate-grey pillbug with overlapping armour plates and two short feelers.'),
  'cave-roach': mob('A large glossy brown cockroach with very long feelers.'),
  'cave-centipede': mob('A large flat red-brown centipede with many legs and curved pincers, head raised.'),
  'velvet-mite': mob('A round velvet mite covered in bright scarlet fur, with eight short legs.'),
  'stag-beetle': mob('A big stag beetle with a black and dull orange shell and long branching jaws.'),
  vinegaroon: mob('A pale white whip scorpion with heavy folded claws and a long thin upright tail.'),
  temple: room(
    'A vast temple hall built of giant marble blocks, the walls covered from floor to roof in ancient paintings of gods, giants and peasants. Far off at the end of the hall stand a long altar and behind it a huge statue of bearded Odin seated upright on a throne.',
  ),
  'temple-altar': room(
    'A long altar cut from one block of white marble. Behind it towers a seated statue of one-eyed Odin on his throne, long hair and beard, a raven on each shoulder and two wolves at his feet.',
  ),
  'inn-hall': room(
    'The small entrance hall of an old timber inn, with two plain benches, a table and a row of empty coat pegs. A narrow staircase goes up with a rope hung across it, and an open doorway leads to a bar.',
  ),
  'inn-bar': room(
    'An empty old tavern with a heavy wooden bar along the back wall, its top carved all over with strange writing and symbols and a small sign fastened to it. A fire burns in a stone fireplace on the left, and small windows look out on the right.',
  ),
  market: room(
    'A wide empty market square in an old medieval city of crooked timber houses. In the middle stands a large strange stone statue, a small carved palace with towers and a giant serpent coiled tightly round it. Wooden barriers close the streets on the far side.',
  ),
  gatehouse: room(
    'A ruined stone gatehouse half swallowed by thorns and ivy, with one heavy iron-banded wooden door. Rubble is heaped against the wall, a wooden signpost leans beside the track, and a broken watchtower with empty black windows looms behind.',
  ),
  hall: room(
    'The ground floor of a round stone watchtower, open to black rafters. An empty suit of plate armour stands against the curved wall beside an iron-bound chest. A cold stone hearth gapes on the left, a cracked stone staircase spirals up the wall on the right, and thick dust covers the flagstones.',
  ),
  upper: room(
    'The inside of a round ruined bell chamber at the top of a stone tower. One enormous old bronze bell hangs from a heavy beam in the exact middle of the room, a frayed rope below it. Broken arched windows circle the room from the far left to the far right, and a ragged nest of twigs and wire is wedged in one of them.',
  ),
  cellar: room(
    'A low vaulted stone cellar. Rotting wine barrels stand along one wall, a round stone well opens like a black hole in the middle of the floor, and an iron strongbox sits in the far corner.',
  ),
  'graveyard-north': room(
    'A straight gravel road running away through a forest of tall black evergreen trees, the branches crowding close on both sides, toward a small iron grate in a low stone wall at the far end.',
  ),
  'graveyard-road': room(
    'A gravel road through an old graveyard, with leaning cracked headstones and sunken graves on both sides among black evergreen trees.',
  ),
  'graveyard-end': room(
    'A small squat stone chapel with a dark wooden door and tiny black windows, standing at the end of a gravel clearing among black evergreen trees and a few leaning graves.',
  ),
  chapel: room(
    'The inside of a small stone chapel with rows of worn wooden pews either side of a flagstone aisle. Old roof beams hung with cobwebs, two small dark windows in the thick left wall, one tall candlestick, and a black void where the altar should be.',
  ),
  'arachnos-edge': room(
    'A narrow path leading straight into a dense dead evergreen forest, tall trunks crowding the far left and the far right, mist lying between them, long sagging strands of cobweb strung across the path from the trees on one side to the trees on the other.',
  ),
  'arachnos-threads': room(
    'A forest hollow roofed over with thick web, every trunk wrapped in silk, and long man-shaped silk cocoons hanging from the web on threads.',
  ),
  'arachnos-pool': room(
    'A still black pool in a dead misty forest, twisted roots reaching into it, and a sheet of torn cobweb strung low across the water.',
  ),
  'arachnos-lair': room(
    'A huge dark hollow walled with layers of thick web, rows of swollen pale egg sacs hanging at the far end, dry husks and bones littering the floor.',
  ),

  skeleton: mob(
    'The skeleton of a long dead soldier, bare cracked skull with empty black eye sockets, jaw hanging open, ribs showing through scraps of rotten mail.',
  ),
  zombie: mob(
    'A rotting undead zombie, bloated grey dead flesh sloughing off the bone, the jaw torn loose and hanging wide open, one eye white and staring and the other an empty socket, cheek rotted through to the teeth, wet grave mud and roots caked over its shoulders and thin hair.',
  ),
  ghoul: mob(
    'A monstrous undead ghoul, naked and skeletal, grey dead skin stretched tight over bare bones and ribs, hairless, its ears rotted away to ragged holes, blind white eyes deep in black sockets, a torn lipless mouth far too wide and full of long broken teeth, long clawed bony fingers held to its mouth.',
    2,
  ),
  'giant-spider': mob(
    'A hunched hairy spider as big as a dog, a cluster of small shining eyes, thick jointed legs braced wide, fangs showing.',
    2,
  ),
  'hunter-spider': mob(
    'A gaunt long-legged pale spider reared up with its front legs raised to strike, small shining eyes, black water below it.',
  ),
  'hollow-spider': mob(
    'A starved pale spider dragging itself out of a torn silk cocoon, shreds of web stuck across its eyes and thin legs.',
  ),
  'queen-spider': mob(
    'An enormous ancient spider looming over the viewer, eight eyes, a swollen scarred body behind her, huge fangs, torn web hanging from her legs.',
  ),

  'straw-dummy': mob(
    'A practice dummy of straw and torn sacking on a wooden post, a blank stitched sack for a head turned to the viewer, one jointed wooden arm held out, straw bursting from old cuts.',
  ),
  'angry-goose': mob(
    'A large white goose lunging at the viewer, long neck stretched out flat, beak wide open and hissing, wings half raised, mud on its breast.',
  ),
  'stray-dog': mob(
    'A starved stray dog snarling, head low, ribs showing through a wet matted coat, one torn ear, lips drawn back from its teeth.',
  ),
  'grain-rat': mob(
    'An enormous fat rat as big as a cat sitting on a split sack of grain, round belly, small black eyes, long yellow teeth, barley husks stuck in its whiskers.',
  ),
  'barley-beetle': mob(
    'A broad beetle as wide as a dinner plate seen from the front, heavy ridged shell, thick hooked jaws wide open, spiny legs braced among spilled barley.',
  ),
  // Monsters of levels 3 to 20.
  'mad-hare': mob(
    'A large wild hare with mad white-rimmed eyes sitting bolt upright, long ears back, foam on its muzzle, teeth bared.',
  ),
  'grey-fox': mob(
    'A lean grey fox peering round a tree trunk, a live bird held in its jaws, narrow pale eyes.',
  ),
  'old-buck': mob(
    'A huge old stag with massive tangled antlers lowered toward the viewer, rings and scraps of cloth hanging from the tines, moss on its legs.',
  ),
  'log-badger': mob(
    'A very broad heavy badger backing out of a hole under a log, striped face turned to the viewer snarling, long digging claws.',
  ),
  'carrion-vulture': mob(
    'A grotesque bald vulture hunched over a carcass, blood on its beak and neck feathers, wings half open, an old collar round its neck.',
  ),
  'oak-bobcat': mob(
    'A muscular bobcat crouched on a thick oak branch about to leap at the viewer, tufted ears flat, claws in the bark.',
  ),
  'stranger-woodcutter': mob(
    'A big bearded lumberjack in a checkered shirt holding a long axe, a fixed friendly smile, wide unblinking eyes, sawdust leaking from one sleeve.',
  ),
  'brown-bear': mob(
    'An enormous scarred brown bear rearing up in a cave, jaws open, old broken arrows in its shoulder, half its face an old scar.',
  ),
  'goblin-scout': mob(
    'A small wiry goblin with a painted face and leaves tied to its hood, holding a tiny notebook and a hooked knife, a whistle round its neck.',
  ),
  'goblin-archer': mob(
    'A goblin archer drawing a bow taller than itself at the viewer, one eye shut, crooked black arrows, sharp teeth.',
  ),
  'goblin-drummer': mob(
    'A fat goblin with blank white eyes beating a large drum strapped to its belly, a stretched face faintly visible on the drum skin.',
  ),
  'plains-worg': mob(
    'A giant black wolf as big as a pony with a torn saddle strap on its back, snarling, head low, circling.',
  ),
  'goblin-lieutenant': mob(
    'A furious goblin officer in an oversized dented human breastplate covered in bottle top medals, a charcoal moustache, pointing a sword at the viewer.',
  ),
  'jagged-wyvern': mob(
    'A huge ragged wyvern diving at the viewer, leathery wings spread, one patched with stitched sailcloth, long barbed tail raised like a spear.',
  ),
  'dark-horseman': mob(
    'A cloaked outlaw on a headless black horse, face lost in darkness under a wide hat, a curved sword held low.',
  ),
  'goblin-warlord': mob(
    'A tall cunning goblin warlord seated on a crate with a book in one hand, reaching for a great cleaver, a small brass badge on its collar, maps behind it.',
  ),
  'pale-lemure': mob(
    'A pale vaguely human blob of flesh sliding through a sewer pipe, two large yellow eyes on one side of its head, a slack mouth.',
  ),
  'blackwater-snake': mob(
    'A thick black snake with small white diamond markings hanging from a sewer pipe toward the viewer, mouth open, long fangs.',
  ),
  'drain-beetle': mob(
    'An enormous armoured beetle filling a concrete sewer pipe, shell scarred with old sword cuts, heavy jaws open.',
  ),
  'two-headed-jones': mob(
    'A huge filthy two-headed ettin in moth eaten furs in a sewer pipe, one head asleep, the other with a finger to its lips, dead mice on its belt.',
  ),
  'drain-hag': mob(
    'A ghastly sea hag rising from dark water to the chin, huge yellow eyes, sharp teeth, long wet hair, small horns with a ribbon tied on one.',
  ),
  'grey-wanderer': mob(
    'A gaunt man in a long grey cloak in a dark tunnel, one hand on the wall, empty eye sockets staring at the viewer.',
  ),
  'pipe-homunculus': mob(
    'A tiny winged homunculus with greenish skin and a human face hanging upside down from a pipe, a wide bat mouth full of dripping teeth.',
  ),
  'valve-keeper': mob(
    "A towering mud giant in the rags of a blue workman's uniform before a wall of brass valves, seven fingers on each hand gripping the wheels, small lamp eyes.",
  ),
  'orc-hunter': mob(
    'A gaunt sick orc hunter with mottled skin and a limp, levelling a long spear, a metal tag wired to his torn ear.',
  ),
  'orc-digger': mob(
    'A powerful orc woman covered in rock dust swinging a heavy mining pick, bandaged hands, exhausted furious eyes.',
  ),
  'orc-shaman': mob(
    'An ancient orc shaman draped in teeth and knotted grass charms, painted face, eyes closed, sparks flying from one raised hand.',
  ),
  'twisted-orc': mob(
    'A horribly mutated orc with mismatched limbs, one arm gripping the other to hold it back, two mouths, pitiful eyes.',
  ),
  'orc-chief': mob(
    'A massive old orc chief wearing a crown of oak leaves, holding a great knotted club, standing in front of a stolen armchair, weary and fierce.',
  ),
  'broken-thing': mob(
    'A nightmarish mutated creature charging at the viewer, too many joints, a broken chain swinging from one wrist, a wide torn mouth.',
  ),
  'caged-terror': mob(
    'A monstrous stitched creature sitting up on an operating table, made of many mismatched bodies with neat seams, loose straps hanging, inked numbers on its skin.',
  ),
  elstar: mob(
    'An elegant cold elven wizard in fine robes with blood to the elbows, spectacles low on his nose, a scalpel in one hand and a spark of fire in the other, shelves of jars behind.',
  ),
  'deep-centipede': mob(
    'A gigantic pale centipede pouring out of a crack in a cave wall, countless legs, long venomous jaws reaching for the viewer.',
  ),
  'kobold-trapper': mob(
    'A small scaly kobold hung with wires, hooks and springs, missing fingers replaced with metal clips, giggling in a narrow tunnel.',
  ),
  'rock-viper': mob(
    'A massive grey viper with black bands coiled among boulders on a hillside, rearing to strike, a rattle made of finger bones.',
  ),
  'hobgoblin-reaver': mob(
    "A brutal hobgoblin raider in a coat covered with miners' badges, holding a saw-edged sword, firelight behind it.",
  ),
  'mine-troll': mob(
    'A huge hunched cave troll with knotted skin, wounds closing on its body, a small extra hand growing from one elbow, standing among stalagmites.',
  ),
  'lost-warrior': mob(
    'A tall ragged warrior covered in countless scars, lost eyes, a good sword in one hand and a dead torch in the other, in a dark stone chamber.',
  ),
  'hill-giant': mob(
    'A colossal hill giant sitting in a cave under a hole in the roof, tossing a boulder in one hand, dull heavy face, corpses around him.',
  ),
  'tunnel-wurm': mob(
    'A vast eyeless worm filling the entire end of a tunnel, its circular mouth open with rings of teeth going back into darkness, rock crumbling around it.',
  ),
  'dwarf-sentry': mob(
    'A grim dwarf guard in heavy armour, his legs and waist turned to solid stone, raising a hammer, a long beard half stone.',
  ),
  'dwarf-miner': mob(
    'A filthy exhausted dwarf miner with huge arms hammering at a bare rock wall, one ear turned to stone, hollow eyes.',
  ),
  'cave-lizard': mob(
    'A giant pale cave lizard with a long tongue licking a stone statue of a dwarf, heavy jaws, scaled back, lamp light.',
  ),
  'dwarf-surgeon': mob(
    'An exhausted dwarf surgeon in a bloodstained apron with a chisel and hammer, small round magnifying glasses, beds of stone patients behind him.',
  ),
  'cellar-wraith': mob(
    'A black transparent wraith seated at a long cellar table raising an empty wine glass, hollow glowing eyes, eight empty chairs.',
  ),
  'castle-champion': mob(
    'A massive stone dwarf knight in golden armour stepping down from a plinth, one living eye in a granite face, a huge axe.',
  ),
  'queen-under-stone': mob(
    'A regal dwarf queen on a throne of living rock, half of her body and face turned to granite, the other half alive and furious, rows of stone courtiers.',
  ),
  'sand-lizard': mob(
    'A giant horned desert lizard bursting out of a sand dune, crown of horns, blood running from its eyes, jaws wide.',
  ),
  'headless-watchman': mob(
    'A headless city guard in ornate old armour with a smooth blank neck, lowering a halberd toward the viewer, ruined city behind.',
  ),
  // The shape comes from an Assyrian lion-centaur relief (public domain, Wikimedia Commons "Urmahlullu.jpg").
  'thalos-lamia': {
    ...mob(
      'Redraw the creature in the reference image with exactly the same body shape and pose: an upright human torso with two arms joined at the waist to the four-legged body of a lioness with a long tail. Replace the bearded man with a beautiful, powerful adult woman with long loose dark hair, no hat and no beard, wearing a bronze breastplate, with cold eyes and a cruel knowing smile. No stone carving: a living creature.',
      5,
    ),
    frame: 'whole',
    ref: 'lion-centaur.jpg',
  },
  'patient-chest': mob(
    'A monstrous mimic shaped like an iron-bound treasure chest, lid open to show rows of teeth and a long tongue shaped like a key, in an empty market square.',
  ),
  'garden-golem': mob(
    'An enormous stone golem in a ruined courtyard garden beside a marble fountain, cradling a single flower in one massive hand, the other fist raised.',
  ),
  'roof-howler': mob(
    'A gaunt pale creature clinging to a ruined rooftop, an enormous howling mouth, long arms and claws, leaping at the viewer.',
  ),
  'many-eyed-overseer': mob(
    'A floating monster that is one enormous eye in a golden rim surrounded by ten smaller eyes on stalks, hanging in a tower room with many windows.',
  ),
  'web-runner': mob(
    'A half spider half elf creature running down a black wall headfirst, long white hair hanging, three swords drawn, eight legs.',
  ),
  'drow-warrior': mob(
    'A dark elf warrior with jet black skin and white hair holding two slender curved swords, cold narrow eyes, fine black mail.',
  ),
  'drow-slaver': mob(
    'A heavy dark elf slavemaster with white hair, a long knotted whip in one hand and an open ledger in the other, smiling.',
  ),
  'drow-mage': mob(
    'A dark elf sorceress with long white hair reading a book in one hand while cold fire gathers in the other, ornate house interior.',
  ),
  'drow-priestess': mob(
    'A dark elf priestess in black and silver robes with a many-headed snake whip, white braided hair with a small spider in it, shouting.',
  ),
  'drow-weaponsmaster': mob(
    'An old elegant dark elf swordmaster with white hair bowing in a circular practice hall, one slim sword held behind him, walls covered in weapons.',
  ),
  'mist-handmaiden': mob(
    'A tall figure of pale swirling mist wearing an empty hooded robe, many ghostly arms, a candle flame where the face should be.',
  ),
  'temple-sentinel': mob(
    'A giant statue of black volcanic glass, a spider body with the helmeted head of a knight, guarding an obsidian staircase, sharp gleaming edges.',
  ),
  'drow-champion': mob(
    'A tall dark elf woman champion in silver mail with a long spear standing at the edge of a pit of swarming spiders, white cropped hair.',
  ),
  'matron-who-remembers': mob(
    'An ancient dark elf matriarch in a spider silk mantle seated before a bloodstained altar, eight thin arms, white hair to the floor, a vast spider shadow behind her.',
  ),

  scholar: person(
    'A thin elderly scholar sitting behind a table of playing cards, sharp tired eyes, hollow cheeks, plain robe with the sleeves rolled up, both forearms black with ink, a fan of cards in one hand.',
  ),
  priest: person('An old woman priest in a plain grey robe polishing a marble altar with a cloth, lined stern face, white hair cropped short, old grid shaped burn scars on both hands.'),
  mapmaker: person('A thin traveller in a patched coat bent over a table heaped with old maps, a quill pen behind each ear and one in the hand, quick nervous eyes looking up.'),
  trainer: person('A broad grey haired old sergeant with folded arms leaning on a hacked oak post, one ear missing, a scarred heavy face, a padded training jacket.'),
  weaponsmith: person('A young woman weaponsmith sighting along the edge of a sword with one eye shut, hair tied up with wire, burn marks on her forearms, a thick leather apron.'),
  armourer: person('An old bald armourer with enormous forearms hammering a dent out of a steel helmet, heavy white moustache, empty suits of armour behind him.'),
  outfitter: person('A tall narrow storekeeper behind a counter, impatient raised eyebrow, a tape measure round the neck, a large bunch of old keys in one hand, crowded shelves behind.'),
  teller: person('A broad middle-aged woman in a green eyeshade visor sitting firmly on a large iron strongbox in a market square, an open ledger on her knees, a quill in her hand, a flat unimpressed stare.'),
  baker: person('A fat kindly baker dusted with flour, many old scars across his face and neck, a loaf of bread in his hands, a great war axe hanging on the wall behind him.'),
  'old-warden': person('A very old woman with clouded eyes in a worn military coat sitting in a dark tavern corner, a row of full cups set out on the table in front of her.'),
  innkeeper: person('A filthy innkeeper with greasy hair and a gap toothed smile wiping a dirty glass with a rag, a stained apron, barrels behind him.'),
  'west-guard': person('A big tired city guard in a mail coat and kettle helmet holding a spear, pine needles caught in his collar, a dark forest far behind him.'),
  'east-guard': person('A city guard woman in mail with a whetstone and a bare sword across her knees, a calm hard face, small arrows stuck in the wooden gate behind her.'),
  gleaner: person('A small person buried in many layers of ragged coats crouched among heaps of rubbish, a lantern at the belt, bright suspicious eyes between a scarf and a hat.'),
  'caged-scribe': person('A thin young woman sitting in the corner of an open iron cage, ink stained fingers, writing covering the wall behind her and one of her arms, huge tired eyes.'),
  'straw-scribe': person('A very old wrinkled goblin with one missing ear and a brass number plate on a string round his neck, smoothing a neat bed of straw, sly gentle eyes.'),
  'grey-braid': person(
    'An old woman traveller with one long thick grey braid over her shoulder, a weathered lined face, pale steady eyes, a heavy wool cloak pinned at the throat.',
  ),
  'split-brow': person(
    'A lean young man with short black hair and an old scar splitting one eyebrow, narrow watchful eyes, a worn leather collar turned up.',
  ),
  'low-hood': person(
    'A traveller in a deep ragged hood, the eyes lost in black shadow, only a sharp nose, thin mouth and chin catching the light.',
  ),
  'dark-curls': person(
    'A dark skinned young woman with a thick mass of black curls tied back with cord, a strong jaw, a direct calm stare, a padded coat with a torn shoulder.',
  ),
  'broken-nose': person(
    'A broad heavy man with a shaven head and a nose broken more than once, thick neck, small patient eyes, a coarse scarf wound round his throat.',
  ),
  'forked-beard': person(
    'An elderly dark skinned man with a long white beard tied in two forks, deep set kind eyes, a cloth wrapped round his head, a patched travelling coat.',
  ),

  // Rooms. Made from their own text, less the ways out.
  'street-west': room(
    'Main Street West, in an old walled city, with nobody in it. A view on the main street passing through the City of Midgaard.',
  ),
  bakery: room(
    'The Bakery, in an old walled city, with nobody in it. A view inside the small bakery. A sweet scent of danish and fine bread fills the room. The bread and danish are arranged in fine order on the shelves, and seem to be of the finest quality.',
  ),
  armory: room(
    'The Armory, in an old walled city, with nobody in it. The armory has a wide assortment of armor displayed on the walls and in the windows. Helmets, shields, and suits of armor are for sale.',
  ),
  'street-west-end': room(
    'Main Street, by the West Gate, in an old walled city, with nobody in it. A view at the end of the main street of Midgaard.',
  ),
  'grubby-inn': room(
    'The Grubby Inn, in an old walled city, with nobody in it. A view inside the old Grubby Inn.',
  ),
  'west-gate': room(
    'Outside the West Gate, in an old walled city, with nobody in it. A view just outside the west gate of Midgaard, where two small towers are built into the city wall.',
  ),
  'street-east': room(
    'Main Street East, in an old walled city, with nobody in it. A view on the main street crossing through town.',
  ),
  'general-store': room(
    'The General Store, in an old walled city, with nobody in it. A view inside the general store. All sorts of items are stacked on shelves behind the counter, safely out of your reach. A small note hangs on the wall.',
  ),
  'street-east-end': room(
    'Main Street, by the East Gate, in an old walled city, with nobody in it. The main street.',
  ),
  'weapon-shop': room(
    'The Weapon Shop, in an old walled city, with nobody in it. Every available space in the room including the ceiling is loaded with various equipment and weaponry. There is a small note on the counter.',
  ),
  'east-gate': room(
    'Outside the East Gate, in an old walled city, with nobody in it. A view just outside the east gate of Midgaard, where two small towers are built into the city wall.',
  ),
  dump: room(
    'The Dump, in an old walled city, with nobody in it. The dump, where the people from the city drop their garbage. Through the garbage you can see a large junction of pipes, looks like the entrance to the sewer system.',
  ),
  'training-yard': room(
    'The Training Yard, in a city training yard, with nobody in it. The common square has been fenced off and spread with sand. Practice posts stand in rows, hacked thin at the height of a neck.',
  ),
  'training-pen': room(
    'The Animal Pen, in a city training yard, with nobody in it. A view in a muddy pen with a trough along one side. Whatever was kept here has gone, and what moved in afterwards does not want company.',
  ),
  'training-store': room(
    'The Grain Store, in a city training yard, with nobody in it. Sacks are piled to the rafters, and most of them have been chewed open.',
  ),
  'haon-edge': room(
    'The Edge of the Forest, in an old forest, with nobody in it. A view at the end of a dusty road, near the eastern edge of the large forest of Haon-Dor.',
  ),
  'haon-trail': room(
    'A Trail Through the Light Forest, in an old forest, with nobody in it. A view on a narrow trail winding east and west through the forest.',
  ),
  'haon-path': room(
    'A Small Path Through the Light Forest, in an old forest, with nobody in it. A view on a small path leading through the forest. The trees are tall and slender.',
  ),
  'haon-clearing': room(
    'The Forest Clearing, in an old forest, with nobody in it. A view in a clearing in the forest. Lots of fresh stumps of varying sizes protrude from the ground and heavy logs are stacked neatly in a big pile supported by stakes set into the ground.',
  ),
  'haon-cabin-yard': room(
    'Outside a Small Cabin, in an old forest, with nobody in it. A view outside a small cabin built entirely from heavy logs.',
  ),
  'haon-cabin': room(
    'Inside the Cabin, in an old forest, with nobody in it. A view inside a small one-room cabin made entirely from heavy logs. It is very sparsely furnished, containing only the most basic housekeeping equipment, such as a bed, a chair and a table. The table is laid for two, and both plates have been used by the same hand.',
  ),
  'haon-dense': room(
    'A Path in the Dense Forest, in an old forest, with nobody in it. A view on a small path leading through the dense forest. The crowns of the old trees leave the forest in an unreal twilight illumination.',
  ),
  'haon-fallen': room(
    'At the Fallen Tree, in an old forest, with nobody in it. A view in a small clearing, beside a large fallen tree. A large amount of the tree has already decomposed, but some pieces remain, scattered about the clearing.',
  ),
  'haon-field': room(
    'A Grassy Field, in an old forest, with nobody in it. A view in a grass covered field somewhere in the forest. The tall grass nearly reaches your waist, and the surrounding oaks and beeches form an almost wall-like thicket.',
  ),
  'haon-lake': room(
    'Beside the Lake, in an old forest, with nobody in it. The grass stops shortly before the lake, replaced by mud covered in tracks from the local animals. When you come close many animals scatter into the tall grass.',
  ),
  'haon-oak': room(
    'Near a Large Tree, in an old forest, with nobody in it. A view at the end of a small path leading through the dense forest. This rough clearing is dominated by a very large oak tree, probably the largest in this part of the forest. Its lower branches are in reach.',
  ),
  'haon-oak-top': room(
    'High in the Large Oak, in an old forest, with nobody in it. The tree top gently sways in the wind, and you think you are as high as you can safely go in the tree. The limbs here show evidence of a small battle, with ripped bark and loose feathers scattered everywhere. Looking around, you can see the forest stretching out below you in all directions.',
  ),
  'haon-cave': room(
    'Inside the Cave, in an old forest, with nobody in it. A view in a natural cave.',
  ),
  'plains-cross': room(
    'The Crossroads on the Plains, in wide grass plains, with nobody in it. Four roads meet on the open plain, at a signpost taller than any reason for it.',
  ),
  'miden-trail': room(
    "The Trail to Miden'Nir, in a dark goblin forest, with nobody in it. A view in a light forest. The sprawl of Midgaard can be seen over the plain to the northwest.",
  ),
  'miden-inn': room(
    'The Front of the Inn, in a dark goblin forest, with nobody in it. A view on a well-worn path which opens into a clearing. An old, wooden building is here, burned out, with a little smoke still coming from its chimney. A painted sign is visible on the porch.',
  ),
  'miden-deep': room(
    "The Miden'Nir, in a dark goblin forest, with nobody in it. The forest is deep here and the wind blows through the trees and through your hair. However, the southern path places you even deeper in the wood.",
  ),
  'miden-crossroads': room(
    'A Crossroads in the Forest, in a dark goblin forest, with nobody in it. The trees seem to be closing in on you at this point, and you can barely see the sky through the thick branches above your head.',
  ),
  'miden-ambush': room(
    'The Ambush Point, in a dark goblin forest, with nobody in it. This is an overgrown foot-trail. A number of bushes are trampled on and some medium sized branches have been knocked down. Obviously there has been a battle here rather recently.',
  ),
  'miden-dead-end': room(
    'A Dead End Trail, in a dark goblin forest, with nobody in it. The path comes to an abrupt end here, as the trees close around you and make any further exploration impossible. Fresh tracks cover the ground, and end right here. The horseman must be nearby.',
  ),
  'miden-mud': room(
    'Some Muddy Ground, in a dark goblin forest, with nobody in it. The ground is quite muddy here and puddles are all around. Your boots make a disgusting SQUISH as you walk. Hopefully, it will be dryer.',
  ),
  'miden-carnage': room(
    'The Carnage, in a dark goblin forest, with nobody in it. Here, you see a gruesome sight. Blood is everywhere, on the trees and soaked into the ground. Two carcasses lie in front of you, seeming to look up at you.',
  ),
  'miden-dark': room(
    'The Dark Forest, in a dark goblin forest, with nobody in it. The branches above you block out all direct sunlight, making the forest in this area rather dark.',
  ),
  'miden-tunnel': room(
    'A Tunnel in the Mountains, in a dark goblin forest, with nobody in it. The walls of this tunnel were carved out many years ago by the goblins of this forest.',
  ),
  'miden-alcove': room(
    'A Small Alcove, in a dark goblin forest, with nobody in it. A small alcove has been carved out here. There are a bunch of twigs and leaves thrown into a pile, probably serving as a bed. A goblin has arranged its treasures around it in order of shininess.',
  ),
  'miden-hq': room(
    "The Goblin Headquarters, in a dark goblin forest, with nobody in it. The tunnel widens into a large (well, large for goblins) cavern that serves as the living quarters for the goblins of Miden'Nir. The bones of woodland creatures are strewn about the room, the remains of a recent meal.",
  ),
  'sewer-junction': room(
    'The Junction Under the Dump, in an old brick sewer under a city, with nobody in it. A view in something that reminds you of an entry to an ant hive. There is also a metal ladder built into the concrete wall, leading up through a layer of garbage.',
  ),
  'sewer-quiet': room(
    'The Ordinary Junction, in an old brick sewer under a city, with nobody in it. This looks like an ordinary junction, actually it seems very quiet here.',
  ),
  'sewer-mud': room(
    'A Muddy Intersection, in an old brick sewer under a city, with nobody in it. You have both your feet safely stuck in mud. Everything here is so depressing.',
  ),
  'sewer-mudhole': room(
    'The Mudhole, in an old brick sewer under a city, with nobody in it. A view in mud all the way up to your thighs and it is not too comfortable since you are used to a somewhat different environment. In the middle you can just make out an enormous drainpipe, too narrow for you, leading down.',
  ),
  'sewer-well': room(
    'The Old Well, in an old brick sewer under a city, with nobody in it. A view by an old and worn well from before this century. The metal bars in its side have been cut off below the second one.',
  ),
  'sewer-store': room(
    'The Sewer Store Room, in an old brick sewer under a city, with nobody in it. A view in a small room lit by a single torch set in the wall. Steel lockers stand along one side, and all but one have been peeled open.',
  ),
  'sewer-grand': room(
    'The Grand Sewer, in an old brick sewer under a city, with nobody in it. A view in a grand sewer pipe. It is large indeed! Midgaard could be emptied into it and leave room for the hills.',
  ),
  'sewer-pool': room(
    'The Pool in the Sewer, in an old brick sewer under a city, with nobody in it. A view in water to your waist.',
  ),
  'sewer-passage': room(
    "The Dark Passageway, in an old brick sewer under a city, with nobody in it. You can't see anything but the ground where you put your feet.",
  ),
  'sewer-watery': room(
    "The Watery Sewer Bend, in an old brick sewer under a city, with nobody in it. You can't see anything but the water you're in up to your hips.",
  ),
  'sewer-ledge': room(
    "A Ledge by a Dark Pool, in an old brick sewer under a city, with nobody in it. You can't see much here but the echo tells you that there is quite a drop down. You can just make out a huge dark pool out there in the darkness, mostly because of the trickling of water. The water from the sewer actually washes over this ledge and makes it quite slippery.",
  ),
  'sewer-valves': room(
    'The Fissure Under the Ledge, in an old brick sewer under a city, with nobody in it. This is a small fissure in the solid rock, and at the back of it somebody has built a wall of brass valves, floor to roof. Under you lies the deep dark pool. The water trickles quietly down from the ledge above you.',
  ),
  'orc-barrier': room(
    'By the Barrier, in an orc cave, with nobody in it. Where the goblin tunnel comes out, a magical energy barrier once crackled across the trail, and now only its posts are left, humming to themselves. All around on the ground are charred bodies.',
  ),
  'orc-clearing': room(
    'A Clearing in the Forest, in an orc cave, with nobody in it. Several trails in the forest intersect here in a small clearing. The dirt seems matted down, and you see many footprints in the soil. You feel watched.',
  ),
  'orc-rock': room(
    'A Small Clearing, in an orc cave, with nobody in it. In the middle of this small clearing in the forest is a fairly large rock sticking up out of the ground. The trees above block out the sky fairly effectively.',
  ),
  'orc-cave-mouth': room(
    'A Cave Entrance, in an orc cave, with nobody in it. A view half blinded by the difference between the light outdoors and the pure darkness of the cave.',
  ),
  'orc-fork': room(
    'A Tunnel Forking, in an orc cave, with nobody in it. The tunnel forks here, one branch leading east, the other west.',
  ),
  'orc-hall': room(
    'A Cave of Sleepers, in an orc cave, with nobody in it. A view just inside a largish cave, about a hundred feet in diameter. A few dim make-shift lanterns burning animal fat illuminate the area, just enough so you can see the rotted food on the floor, and a few bodies sprawled throughout the whole area.',
  ),
  'orc-sick': room(
    "The Orc Sickroom, in an orc cave, with nobody in it. This area of the cave is one vast orc sickroom. Mutated and mangled orcs lie on the floor, seeming quiet, lifeless. You look at the corruption of nature's design and wonder what forces are at work here.",
  ),
  'orc-throne': room(
    "The Chief's Cave, in an orc cave, with nobody in it. This must be the orc chief's area. Next to that is the pile of orc treasure; a pile of well-polished coppers. These orcs aren't raiders, they are victims.",
  ),
  'orc-smooth': room(
    'A Smooth Tunnel, in an orc cave, with nobody in it. This forking off from the main tunnel seems odd; the walls are strangely smooth, as if they were carved out by forces unknown.',
  ),
  'orc-lab': room(
    'The Laboratory, in an orc cave, with nobody in it. The light is crisp and bright, clearly showing the lack of tool marks on the hewn walls. A metal table here is empty, although you can see some outlines in the dust that suggest books had lain here once.',
  ),
  'orc-cage': room(
    'A Cage, in an orc cave, with nobody in it. This is a small, dirty cage, with only a bucket for wastes, another bucket for food, and a dirty towel for a bed.',
  ),
  'orc-theatre': room(
    "The Operating Theatre, in an orc cave, with nobody in it. A full fledged operating table is set up here, outfitted with a full set of restraints. A ledge nearby has a whole array of medical equipment on it, covered over by a clear lid. There's a drain in the floor with gradients leading to it. For some reason, you don't imagine this as a voluntary operating theatre.",
  ),
  'orc-study': room(
    "Elstar's Study, in an orc cave, with nobody in it. This is a room for someone with a definite sense of taste. There's a chest of drawers made of a solid section of oak tree, and most of the furniture has that same natural look about it. The desk is covered with notes in a small, happy hand.",
  ),
  'mine-path': room(
    'The End of the Path, in an old mine, with nobody in it. The path stops here, to the north is a single mountain and around you are some threatening hills.',
  ),
  'mine-cave': room(
    'The Cave, in an old mine, with nobody in it. A view in a small cave, about fifteen feet across at the widest point and about forty feet long.',
  ),
  'mine-tunnel': room(
    'A Wet Tunnel, in an old mine, with nobody in it. You force your way into a narrow tunnel, aided by the wet walls which help you slide through the passageway.',
  ),
  'mine-many': room(
    'The Many Tunnels, in an old mine, with nobody in it. A view in the midst of an intersection of numerous tunnels.',
  ),
  'mine-bones': room(
    'The Cave of Bones, in an old mine, with nobody in it. You notice a large pile of bones in the corner.',
  ),
  'mine-light': room(
    'The Light Cave, in an old mine, with nobody in it. A view in a light cave; through a large hole above you, you see the sky.',
  ),
  'mine-hole': room(
    'The Hole, in an old mine, with nobody in it. A view in a small alcove off the main tunnel. There is a fairly wide hole broken through the floor of the alcove.',
  ),
  'mine-chamber': room(
    'A Chamber Beneath, in an old mine, with nobody in it. A view in a small chamber beneath the earth. The walls are slightly damp to the touch, and the ceiling is very smooth. Almost right in the center of the ceiling, a well rounded hole has been made.',
  ),
  'mine-fire': room(
    'The Cave of the Fire, in an old mine, with nobody in it. The cave you stand in now is lit by an eerie flickering light, which comes from the enormous fire burning in the middle of it.',
  ),
  'mine-great': room(
    'The Great Cave, in an old mine, with nobody in it. It stretches away through the darkness. The cave is nigh filled with echoes created by the sound of your breathing. Stalactites hang down from the ceiling and stalagmites climb upwards to meet them.',
  ),
  'mine-end': room(
    'The End of the Tunnel, in an old mine, with nobody in it. The tunnel comes to a sudden halt here. How very bizarre. There was absolutely nothing of any interest at the end of this passageway, until something began to come through it.',
  ),
  'dwarf-gate': room(
    "The Entrance to the Mountain, in an underground dwarven village, with nobody in it. A view an entrance to the dwarven kingdom. It stands open a hand's width, and has been standing like that for long enough to rust.",
  ),
  'dwarf-inside': room(
    'Inside the Entrance, in an underground dwarven village, with nobody in it. Everything here is covered in soot and very grimy.',
  ),
  'dwarf-store': room(
    'A Store Room, in an underground dwarven village, with nobody in it. There is a layer of dust on the floor at least three inches thick! It is probable that not many people have been in here for many months.',
  ),
  'dwarf-road': room(
    'A Turn in the Road, in an underground dwarven village, with nobody in it. The houses are cut into the rock on both sides, and every door is shut.',
  ),
  'dwarf-hospital': room(
    'The Hospital, in an underground dwarven village, with nobody in it. A view inside the Dwarven Hospital. All the beds are full, and all the patients are stone.',
  ),
  'dwarf-barracks': room(
    'The First Barrack Room, in an underground dwarven village, with nobody in it. A view the main room of the barracks, with rows of short, wide beds.',
  ),
  'dwarf-path': room(
    'The Path to the Castle, in an underground dwarven village, with nobody in it. A view on a path that will eventually lead to the castle, or back to the dwarven village, whichever way you wish to go.',
  ),
  'dwarf-castle-door': room(
    'The Door to the Castle, in an underground dwarven village, with nobody in it. The castle is a single smooth tower, cut out of the pillar that holds up the roof of the cavern.',
  ),
  'dwarf-cellar': room(
    'The Wine Cellar, in an underground dwarven village, with nobody in it. There are nine chairs round a long table, all pushed back at once. Stairs go up.',
  ),
  'dwarf-castle': room(
    'Inside the Castle, in an underground dwarven village, with nobody in it. A view just inside the castle. It is very tubular in shape, and it is very featureless.',
  ),
  'dwarf-queen': room(
    "The Queen's Waiting Room, in an underground dwarven village, with nobody in it. This is the Queen's waiting room, and everyone in it has been waiting. Forty courtiers stand along the walls, with their hats in their hands, and all of them are granite. At the far end is a throne, and what sits on it is only partly granite. Stairs go down.",
  ),
  'desert-road': room(
    'The Great Eastern Desert, in a desert, with nobody in it. The grass gives up, and then the road does.',
  ),
  'desert-oasis': room(
    'A Small Oasis, in a desert, with nobody in it. A ring of palms stands round a pool in the sand. The water is clean, and clear to the bottom, and there are white stones down there as well.',
  ),
  'thalos-gate': room(
    'The Grand Gate of Thalos, in a ruined desert city, with nobody in it. A view under a gigantic stone archway. The two steel gates have been forced open and have rusted in place. A hollow gust of wind blows by you into the deserted, and seemingly destroyed, city.',
  ),
  'thalos-street': room(
    'Main Street of Thalos, in a ruined desert city, with nobody in it. This was once a magnificent street, but now is in total ruin. The street is barren and windswept and the silence is unending. Howls and screams echo through the deserted city.',
  ),
  'thalos-hall': room(
    "The City Hall, in a ruined desert city, with nobody in it. This is the main reception area of Thalos' city hall. The walls have been charred and scored massively and debris is spread from wall to wall. Obviously no one will be seeing you through today.",
  ),
  'thalos-garden': room(
    'The Private Gardens, in a ruined desert city, with nobody in it. What a shame that the destruction also touched this once beautiful place. Flowers and trees have been smashed into the ground and lawn benches thrown through walls. A large marble fountain in the center of the courtyard still stands, though, defying any attempts to destroy its beauty.',
  ),
  'thalos-temple': room(
    "The Temple of Thalos, in a ruined desert city, with nobody in it. A view within one of the most holy places in the realm. This stunning domed temple once housed the city's worshipers en masse. Long benches lie toppled and the altar desecrated. Large chunks of stone have fallen from the roof, sending sunlight streaming in on you.",
  ),
  'thalos-bath': room(
    'A Bath House, in a ruined desert city, with nobody in it. This was once the bath house for the commoners of the city. Hot steamy water still wells up from a hole in the floor, and somebody has cut steps into the side of it, going down. They are dry, and that should not be possible.',
  ),
  'thalos-market': room(
    'The Market Place, in a ruined desert city, with nobody in it. A view in the middle of a large square lined on each side with baskets, carts, and stands of all shapes and sizes. Abandoned, these little shops still contain some of their goods once sold to a demanding public.',
  ),
  'thalos-tavern': room(
    'The Tavern of the Sun, in a ruined desert city, with nobody in it. A glorious place in its prime, this tavern now lies in ruin; tables and chairs are broken, bottles and glasses shattered, and a small performance stage crushed. Musical instruments and personal belongings lie under the rubble, but the people they once belonged to are not with them.',
  ),
  'thalos-alley': room(
    'Under a Ruined Watchtower, in a ruined desert city, with nobody in it. A view at the base of a tall watchtower built to protect the city from invaders. From the looks of things, it did not do a good job.',
  ),
  'thalos-tower': room(
    'The Thalos Watchtower, in a ruined desert city, with nobody in it. A view atop one of the city watchtowers. The view is magnificent from here and you can see all the way to the western mountains. Every window faces inward, over the city, and every one is full of eyes.',
  ),
  'drow-entrance': room(
    'The City Entrance, in an underground city of dark elves, with nobody in it. A view at the entrance to a small underground city. Dry steps climb back up through the steam.',
  ),
  'drow-street': room(
    'A City Street, in an underground city of dark elves, with nobody in it. A view along a highly ornate street going north to the gate and south into the city.',
  ),
  'drow-slaves': room(
    'The Slave Chamber, in an underground city of dark elves, with nobody in it. The room is in shambles. Straw is strewn all about the room as beds for the unfortunate creatures who have fallen prey to drow imperialism.',
  ),
  'drow-house': room(
    'The Third House, in an underground city of dark elves, with nobody in it. A view inside the third house of the city; it is fairly well decorated by drow standards, having a few statues, murals and such.',
  ),
  'drow-square': room(
    'The Main Gate of the First House, in an underground city of dark elves, with nobody in it. A view at the entrance to the first house of the city. A large gate, almost as big and elegant as the one at the entrance to the city, stands here.',
  ),
  'drow-hall': room(
    "The Weaponsmaster's Chamber, in an underground city of dark elves, with nobody in it. The floor of this chamber is marked with circles inside circles, and there are no chairs. Every weapon you have ever seen hangs on the walls, and several that you have not.",
  ),
  'drow-temple-door': room(
    'The Entrance to the Temple, in an underground city of dark elves, with nobody in it. The temple is the largest building in the city. Even its doors are beyond imagination. Inside of the temple entrance, the walls are made of gold and black metal.',
  ),
  'drow-hallway': room(
    'A Long Hallway, in an underground city of dark elves, with nobody in it. A view in a long hallway lined with black metal. The walls are engraved with pictures of elves and spiders. As you look down the hallway you can make out one or two figures moving away from you.',
  ),
  'drow-mist': room(
    'The Robing Room, in an underground city of dark elves, with nobody in it. Robes hang in rows from the ceiling, and a pale mist stands in the aisles between them.',
  ),
  'drow-stair': room(
    'The Grand Stairway, in an underground city of dark elves, with nobody in it. A view at the bottom of a giant obsidian stairway. The edges are trimmed with gold.',
  ),
  'drow-chamber': room(
    'The Main Chamber, in an underground city of dark elves, with nobody in it. This is the side of a large auditorium used for services by the drow priestesses.',
  ),
  'drow-altar': room(
    'The Altar, in an underground city of dark elves, with nobody in it. A view in front of a highly and freshly bloodstained altar. Engraved on the top of the altar is a giant spider with a human head. Above you is an enormous illusion of a woman turning into a giant spider and back again.',
  ),
  // Shared stand-ins for rooms that have no picture of their own yet.
  'like-tunnel': room(
    'A rough rock tunnel running away underground, shored with old timber props and beams, loose stones along the floor.',
  ),
  'like-forest': room(
    'A narrow dirt path winding between tall old trees, roots crossing it, ferns and undergrowth on both sides.',
  ),
  'like-hall': room(
    'A bare stone hall with a flagged floor, thick pillars, a timber ceiling and a closed wooden door in the far wall.',
  ),
  'like-street': room(
    'A cobbled city street leading to an arched stone gate in a high wall, timbered houses on both sides.',
  ),
  'like-sewer': room(
    'A brick sewer tunnel with a vaulted roof, a channel of murky water down the middle and a narrow stone ledge beside it.',
  ),
  'like-ruins': room(
    'Broken sandstone walls and fallen columns of an ancient city, half buried in desert sand under an open sky.',
  ),
  'world-map': {
    kind: 'map',
    folder: '',
    ref: 'world-map.jpg',
    seed: 1,
    scene:
      'A walled medieval city in the center with an upper temple citadel, a fenced training yard, crowded lower streets, and dark arched sewer outlets beneath the south wall. ' +
      'Along the western coast: open sea, a smoking ruined watchtower on a northwest crag, a crooked graveyard and tangled spider-webbed woods, a dense old forest in the southwest, and a rocky fishing village of sod-roofed stone cottages, pulled-up boats, a stone jetty, and a sea-arch in the surf. ' +
      'To the north and northeast: foothill mine tunnels, a manor floating on a cloud anchored by a giant chain, a snowy mountain pass, carved dwarven mountain halls, a jagged black wizard spire, and a high frozen citadel. ' +
      'To the east and southeast: rolling plains, a hillside gnome hamlet, a palisaded orc camp above a bridged deep canyon rift, a palm-ringed adobe desert bazaar, ruined sandstone columns in the dunes, and an abyssal chasm in the far southeast.',
  },
  'salt-crawler': mob(
    'A barnacle-armoured sea-crab the size of a wash-tub with heavy chipped pincers and sea-foam frothing at its mandibles.',
  ),
  'kelp-stalker': mob(
    'A wiry web-fingered sea-raider draped in wet bladderwrack, with pale unblinking eyes and curved bone barbs jutting from its forearms.',
  ),
  'tide-leech': mob(
    'A chalk-white segmented sea-leech thick as a ship’s cable, rearing up with rows of glassy teeth ringing its sucker mouth.',
  ),
  'reef-reaver': mob(
    'A broad-shouldered scaled sea-fiend with coral-ridged forearms, flaring gills, and old iron boat-hooks lodged in its hide.',
  ),
  'foam-hag': mob(
    'A gaunt salt-crusted sea-witch with webbed fingers and strings of dull shells and silver rattling at her throat.',
  ),
  'skerry-gulper': mob(
    'A squat lantern-jawed amphibious brute plated with calcified barnacles, mouth gaping wide in sea spray.',
  ),
  'brine-maw': mob(
    'A huge pale-eyed sea-serpent coiled beneath wet black stone, its ridged flanks scarred by bent iron harpoons and jaws wide with fangs.',
  ),
  'maren-netmender': person(
    'A broad-shouldered older fisherwoman in an oiled wool jersey, salt-bleached braid over one shoulder, scarred hands holding a wooden net-needle and a heavy iron boat-hook.',
  ),
};
