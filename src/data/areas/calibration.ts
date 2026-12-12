import type { Area, GameLocation, GameObject } from '../../models/types';

/**
 * Calibration Wing 10023, where new characters wake. The design is the owner's: eight rooms in a
 * line, from the dead-end cell to the extraction vestibule and its altar. Its bugs wait to be struck
 * and come back quickly, and whoever dies here wakes in the first cell with everything they had.
 */
const CELL = 'calib-cell';

/** The wing runs north in one line, off to the side of the map. */
const LINE = [
  CELL, 'calib-cistern', 'calib-aqueduct', 'calib-gallery',
  'calib-sump', 'calib-sluice', 'calib-vault', 'calib-vestibule',
];

type Place = Pick<GameLocation, 'id' | 'name' | 'description' | 'lookText' | 'ambience' | 'keywords' | 'objects' | 'mobs'>;

const places: Place[] = [
  {
    id: CELL,
    name: 'Calibration Cell 01',
    description:
      'You stand at the closed end of a damp limestone corridor. Three walls of cold, unmortared stone box you in, veined with moss that gives off a weak, sour glow. Words are gouged above the narrow archway to the north. A rusted iron brazier is bolted in the corner beside a splintered crate bound in iron straps.',
    lookText: 'The dead-end cell: a crate, a brazier, words over the archway, and the way north.',
    ambience: 'Water ticks somewhere, in groups of ten thousand and twenty-three.',
    keywords: ['cell', 'calibration cell', 'alcove', 'dead end'],
    objects: ['calib-crate', 'calib-brazier', 'calib-words'],
  },
  {
    id: 'calib-cistern',
    name: 'The Cracked Cistern',
    description:
      'A sunken round basin fills most of this low chamber, long drained and crusted with chalky scale. Thin runoff seeps from cracks in its floor. A bronze valve wheel hangs on the wall, and an iron drain grate lies half buried in the scale. The cell is south, and a passage goes north.',
    lookText: 'A dry basin, a valve wheel, a grate, and ways south and north.',
    ambience: 'It smells of wet stone and crushed shells.',
    keywords: ['cistern', 'cracked cistern'],
    objects: ['calib-valve', 'calib-grate', 'calib-basin'],
    mobs: ['pillbug'],
  },
  {
    id: 'calib-aqueduct',
    name: 'The Dry Aqueduct',
    description:
      'A stone water channel runs down the middle of a long hall, choked with silt and papery husks. Niches in the walls once held lamps. The cistern is south, and a low step goes up to the north.',
    lookText: 'A silted channel, empty niches, shed husks, and ways south and north.',
    ambience: 'Something dry is dragged a little way, and stops.',
    keywords: ['aqueduct', 'dry aqueduct', 'hall'],
    objects: ['calib-channel', 'calib-niches', 'calib-newsprint', 'calib-husks'],
    mobs: ['cave-roach'],
  },
  {
    id: 'calib-gallery',
    name: 'The Calcified Gallery',
    description:
      'Ribbed limestone pillars line a tall corridor, where slow drips have built stone teeth above and below. A broken surveyor’s stake leans against one pillar: someone else once measured these walls. The ways are south and north.',
    lookText: 'Pillars, stone teeth, a surveyor’s stake, and ways south and north.',
    ambience: 'A drop lands, and the echo comes first.',
    keywords: ['gallery', 'calcified gallery', 'corridor'],
    objects: ['calib-stake', 'calib-pillars'],
    mobs: ['cave-centipede'],
  },
  {
    id: 'calib-sump',
    name: 'The Fungal Sump',
    description:
      'Warm, heavy air hangs over a hollow of shelf fungus, gravel and black mud. A stoneware jug lies half sunk in the muck beside a patch of green slime. The ways are south and north.',
    lookText: 'Fungus, a jug in the mud, slime, and ways south and north.',
    ambience: 'A shelf of fungus puffs out spores, though nothing touched it.',
    keywords: ['sump', 'fungal sump', 'hollow'],
    objects: ['calib-fungus', 'calib-jug', 'calib-slime', 'calib-vines'],
    mobs: ['velvet-mite', 'pillbug~2'],
  },
  {
    id: 'calib-sluice',
    name: 'The Rusted Sluice',
    description:
      'A jammed iron floodgate divides the passage, its bars bent wide enough to squeeze through. Slack chains hang from a winch, and a small tally plate is bolted to the frame. The ways are south and north.',
    lookText: 'A bent floodgate, a seized winch, a tally plate, and ways south and north.',
    ambience: 'A chain sways, slows, and begins again.',
    keywords: ['sluice', 'rusted sluice', 'passage'],
    objects: ['calib-floodgate', 'calib-winch', 'calib-plate'],
    mobs: ['stag-beetle'],
  },
  {
    id: 'calib-vault',
    name: 'The Chitin Vault',
    description:
      'A domed chamber littered with cracked shells, brittle leg joints and nodules of amber resin. To the north a reinforced iron door stands open on clean white light. The sluice is south.',
    lookText: 'A dome full of shells and resin, an open iron door to the north, and the sluice south.',
    ambience: 'Every step comes back from the dome as several.',
    keywords: ['vault', 'chitin vault', 'dome'],
    objects: ['calib-resin', 'calib-shells', 'calib-door'],
    mobs: ['cave-roach~2', 'vinegaroon'],
  },
  {
    id: 'calib-vestibule',
    name: 'The Extraction Vestibule',
    description:
      'Squared white marble takes over abruptly from the rough limestone. An obsidian altar stands in the middle, with a round recess that glows. Beyond it the tall Iron Exit Gate stands open to the north, with the sound of a fountain behind it. The vault is south.',
    lookText: 'White marble, the extraction altar, two cold braziers, the exit gate north and the vault south.',
    ambience: 'Water splashes somewhere past the gate. Nothing in here has been wet for years.',
    keywords: ['vestibule', 'extraction vestibule'],
    objects: ['calib-altar', 'calib-exit-gate', 'calib-stone-braziers'],
  },
];

const rooms: GameLocation[] = places.map((place) => {
  const at = LINE.indexOf(place.id);
  const back = LINE[at - 1];
  const on = LINE[at + 1];
  const onward = on
    ? { to: on, label: 'north', keywords: ['north', 'on'], description: 'The wing goes on north.' }
    : // Out of the wing for good, to where everyone else begins.
      {
        to: 'temple-altar',
        label: 'north',
        keywords: ['north', 'out', 'exit', 'gate', 'exit gate'],
        description: 'Through the gate: a temple, and a white marble altar. There is no way back.',
        portal: true,
      };
  return {
    ...place,
    wakeAt: CELL,
    exits: [onward, ...(back ? [{ to: back, label: 'south', keywords: ['south', 'back'], description: 'The way you came.' }] : [])],
    map: { x: 50, y: LINE.length - at },
  };
});

const feature = (id: string, name: string, shortName: string, keywords: string[], description: string): GameObject => ({
  id,
  name,
  shortName,
  description,
  keywords,
  actions: ['examine'],
  kind: 'feature',
  fixed: true,
});

const objects: GameObject[] = [
  {
    ...feature('calib-crate', 'Splintered Crate', 'crate', ['crate', 'wooden crate', 'splintered crate'],
      'A splintered wooden crate bound in dull iron straps. Its lid has been pried loose.'),
    actions: ['examine', 'open', 'close', 'search'],
    state: { open: false },
    contents: ['rusted-iron-pipe'],
    numberCard: true,
  },
  feature('calib-brazier', 'Iron Brazier', 'brazier', ['brazier', 'iron brazier', 'slag', 'ash'],
    'A bolted iron brazier holding cold grey ash, fused slag and damp soot.'),
  feature('calib-words', 'Gouged Words', 'words', ['words', 'inscription', 'gouges', 'lintel'],
    'Jagged gouges over the arch: FAILURES REBOOT HERE. THE VERMIN DO NOT.'),
  feature('calib-valve', 'Bronze Valve', 'valve', ['valve', 'wheel', 'bronze valve'],
    'A bronze valve wheel caked in green. Its spindle is seized fast.'),
  {
    ...feature('calib-grate', 'Floor Drain Grate', 'grate', ['grate', 'floor grate', 'drain grate', 'drain'],
      'A notched iron grate wedged into the chalky floor scale over a shallow sump. One corner sits just proud enough to pry.'),
    actions: ['examine', 'search'],
    find: {
      verbs: ['pry', 'lift'],
      itemId: 'tin-rebar-shiv',
      text: 'You wedge your fingers under the lip of the floor grate and pry it up with a screech of rust. Wedged in the dry silt beneath lies a stamped tin rebar shiv.',
      again: 'You have already pried the floor grate loose; only dry silt lies beneath.',
    },
    responses: {
      search: 'Beneath the notched bars of the floor grate, something metallic catches the faint glow. Try prying it up.',
    },
    refusals: { attack: 'The bars are iron. Whatever you hit them with comes off worse.' },
  },
  feature('calib-basin', 'Dry Basin', 'basin', ['basin', 'scale', 'runoff', 'tracks'],
    'Chalky rings on a dry floor, crossed by faint tracks with a great many feet.'),
  feature('calib-channel', 'Stone Channel', 'channel', ['channel', 'silt', 'trough'],
    'A stone trough packed with dry silt, twigs and broken shell.'),
  feature('calib-niches', 'Lamp Niches', 'niches', ['niches', 'ledges', 'hooks'],
    'Sooty alcoves with snapped iron hooks where lamps once hung.'),
  feature('calib-newsprint', 'Yellowed Newsprint', 'newsprint', ['newsprint', 'newspaper', 'paper', '1961', 'sheet'],
    'A folded sheet of 1961 newsprint wedged in a dry niche, damp at the corners but legible: "MARCH 1961 — CROWN SURVEY EXPANDS SUB-BASEMENT 10023; SUIT CASTE QUOTAS HELD FIRM UNDER THE CONCORDAT."'),
  feature('calib-husks', 'Shed Husks', 'husks', ['husks', 'chitin', 'husk'],
    'Papery skins shed by something that has since got larger.'),
  feature('calib-stake', 'Surveyor’s Stake', 'stake', ['stake', 'surveyor stake', 'cloth', 'tally'],
    'A splintered stake bound with faded cloth, scratched with tally marks. The last group is unfinished.'),
  feature('calib-pillars', 'Limestone Pillars', 'pillars', ['pillars', 'stalagmites', 'columns', 'teeth'],
    'Ribbed columns ringed by pale points of stone.'),
  feature('calib-fungus', 'Shelf Fungus', 'fungus', ['fungus', 'fungi', 'spores', 'shelves'],
    'Spongy grey shelves that let out a thin puff of spores when nudged.'),
  feature('calib-jug', 'Stoneware Jug', 'jug', ['jug', 'stoneware', 'crock'],
    'An overturned jug, half buried in mud and gravel. It is dated next year.'),
  feature('calib-slime', 'Green Slime', 'slime', ['slime', 'muck', 'patch'],
    'A slick green film over the stones by the east wall.'),
  {
    ...feature('calib-vines', 'Pale Vines', 'vines', ['vines', 'vine', 'roots', 'tendrils'],
      'Thick, colourless vines twist down from a fissure high in the limestone ceiling, knotted tightly enough to bear weight.'),
    actions: ['examine', 'climb'],
    difficulty: 'easy',
    responses: {
      climb: 'You haul yourself up the pale vines to a narrow stone ledge above the sump. Nothing lives up here—only dry lime, a snapped iron piton, and a blocked air-shaft. You climb back down.',
    },
  },
  {
    ...feature('calib-floodgate', 'Iron Floodgate', 'floodgate', ['floodgate', 'bars'],
    'Warped bars, corroded through. There is just room to pass.'),
    refusals: { attack: 'It was built to hold back a flood. You are not one.' },
  },
  feature('calib-winch', 'Seized Winch', 'winch', ['winch', 'chains', 'drum'],
    'A winch drum and slack chains, locked solid with orange scale.'),
  feature('calib-plate', 'Tally Plate', 'plate', ['plate', 'tally plate', 'serial'],
    'A small plate stamped CW-10023 above rusted rivets.'),
  feature('calib-resin', 'Amber Resin', 'resin', ['resin', 'amber', 'nodules'],
    'Cloudy nodules of hard resin stuck among the broken shells.'),
  feature('calib-shells', 'Cracked Shells', 'shells', ['shells', 'carapaces', 'joints'],
    'Split shells and jointed legs, none of them recent.'),
  {
    ...feature('calib-door', 'Iron Door', 'door', ['door', 'iron door', 'keyhole'],
    'A heavy reinforced door, standing open. Its keyhole is choked with grey grime.'),
    refusals: { attack: 'The iron rings once and is unmoved.' },
  },
  {
    ...feature('calib-altar', 'Extraction Altar', 'altar', ['altar', 'extraction altar', 'obsidian altar', 'recess'],
      'A waist-high obsidian altar with a small round recess that hums. Put monster miniatures on it for experience: type offer miniatures.'),
    actions: ['examine', 'listen', 'offer'],
    responses: { listen: 'A hum that rises whenever you think of a miniature.' },
  },
  {
    ...feature('calib-exit-gate', 'Iron Exit Gate', 'gate', ['gate', 'exit gate', 'iron exit gate', 'iron gate'],
    'The way out of Dungeon Group 10023. It stands open. Go north when you are ready: offer your miniatures first, or take them to the altar in the temple.'),
    refusals: { attack: 'Iron, and far too much of it. This is not the way to open it.' },
  },
  feature('calib-stone-braziers', 'Stone Braziers', 'braziers', ['braziers', 'stone braziers'],
    'Two carved braziers beside the gate, cold and unlit.'),
];

export const calibration: Area = { title: 'Calibration Wing 10023', terrain: 'dungeon', levels: [1, 1], way: 'where new characters wake, and which cannot be gone back to', sheltered: true, noWander: true, level: 1, rooms, objects };
