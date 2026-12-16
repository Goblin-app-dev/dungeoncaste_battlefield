import { areas } from './areas';
import type { GameState, LocationId, World } from '../models/types';

export interface Destination {
  /** Area id from `src/data/areas`. */
  id: string;
  /** Area title as stored on `GameLocation.area`. */
  title: string;
  /** Arrival room id at the start of the zone. */
  arrival: LocationId;
  /** Recommended level range `[min, max]`. */
  levels: [number, number];
  /** One-line hazard summary for the map. */
  hazard: string;
  /** Extra names that `travel <place>` recognizes. */
  keywords: string[];
  /** Percentage coordinates `[0..100]` on `public/images/world-map.jpg`. */
  map: { x: number; y: number };
  /** Adjacent destination ids matching actual inter-area exits. */
  connections: string[];
}

interface DestinationEntry {
  id: string;
  title: string;
  arrival: LocationId;
  hazard: string;
  keywords: string[];
  map: { x: number; y: number };
  connections: string[];
}

const ENTRIES: DestinationEntry[] = [
  {
    id: 'midgaard',
    title: 'Midgaard',
    arrival: 'temple-square',
    hazard: 'Safe streets, temple fountain, and the Ring of Portals.',
    keywords: ['midgaard', 'temple', 'square', 'city', 'fountain', 'streets', 'market', 'lanes', 'training', 'yard', 'training yard'],
    map: { x: 41.0, y: 42.8 },
    connections: ['western-marches', 'sewers', 'weeping-warrens', 'midennir'],
  },
  {
    id: 'western-marches',
    title: 'The Western Marches',
    arrival: 'gatehouse',
    hazard: 'Watchtower, graveyard and web-forest: the dead, and worse in the webs.',
    keywords: ['western marches', 'marches', 'watchtower', 'tower', 'gatehouse', 'graveyard', 'graves', 'cemetery', 'arachnos', 'web-forest', 'web forest', 'webs', 'spiders'],
    map: { x: 24.0, y: 52.5 },
    connections: ['midgaard', 'haondor'],
  },
  {
    id: 'haondor',
    title: 'Haon-Dor',
    arrival: 'haon-edge',
    hazard: 'Dense old forest with beasts, bandits, and tangled paths.',
    keywords: ['haon-dor', 'haondor', 'haon', 'forest'],
    map: { x: 12.5, y: 36.0 },
    connections: ['western-marches', 'saltreach'],
  },
  {
    id: 'saltreach',
    title: 'Saltreach',
    arrival: 'saltreach-verge',
    hazard: 'Rocky fishing village battling sea-monsters from the surf and sea-arch.',
    keywords: ['saltreach', 'village', 'coast', 'seaside', 'harbor', 'sea'],
    map: { x: 14.5, y: 24.8 },
    connections: ['haondor'],
  },
  {
    id: 'midennir',
    title: "The Plains and Miden'Nir",
    arrival: 'plains-cross',
    hazard: 'Open grassland prowled by goblin scouts and hill raiders.',
    keywords: ['plains', 'midennir', "miden'nir", 'crossroads'],
    map: { x: 61.0, y: 45.0 },
    connections: ['midgaard', 'mines', 'orcs', 'thalos', 'gnome-village', 'ylsrim', 'blizzard-pass'],
  },
  {
    id: 'gnome-village',
    title: 'Gnome Village',
    arrival: 'gnome-entrance',
    hazard: 'Hillside gnome hamlet gone wrong: clockwork sentries, tinker-hexers and the Mouse-King.',
    keywords: ['gnome village', 'gnome', 'gnomes'],
    map: { x: 53.5, y: 28.5 },
    connections: ['midennir'],
  },
  {
    id: 'ylsrim',
    title: 'Ylsrim',
    arrival: 'ylsrim-bazaar',
    hazard: 'Sun-baked desert bazaar town ringed by rough wilds and sand holes.',
    keywords: ['ylsrim', 'bazaar', 'oasis'],
    map: { x: 70.0, y: 22.5 },
    connections: ['midennir'],
  },
  {
    id: 'sewers',
    title: 'the sewers',
    arrival: 'sewer-junction',
    hazard: 'Flooded brick tunnels with rats, slimes, and ambushes.',
    keywords: ['sewers', 'sewer', 'tunnels'],
    map: { x: 41.8, y: 53.6 },
    connections: ['midgaard'],
  },
  {
    id: 'weeping-warrens',
    title: 'The Weeping Warrens',
    arrival: 'war-01',
    hazard: 'Subterranean chalk drains, smooth clay galleries, brine sumps, ossuary looms, and The Waxen Echo.',
    keywords: ['weeping warrens', 'warrens', 'chalk drain', 'faceless'],
    map: { x: 47.0, y: 53.6 },
    connections: ['midgaard'],
  },
  {
    id: 'blizzard-pass',
    title: 'Blizzard Pass',
    arrival: 'blizzard-pass-pass',
    hazard: 'Snowbound alpine pass prowled by yetis and mountain hazards.',
    keywords: ['blizzard pass', 'blizzard', 'pass', 'snow'],
    map: { x: 90.0, y: 13.5 },
    connections: ['midennir', 'blizzard-halls'],
  },
  {
    id: 'blizzard-halls',
    title: 'Under Blizzard Pass',
    arrival: 'blizzard-halls-chamber',
    hazard: 'Sorcerers’ halls inside the mountain: dead guardsmen, ogres and rivers of lava.',
    keywords: ['under blizzard pass', 'blizzard halls', 'cliff window', 'halls'],
    map: { x: 93.0, y: 8.0 },
    connections: ['blizzard-pass'],
  },
  {
    id: 'orcs',
    title: 'The Orc Enclave',
    arrival: 'orc-barrier',
    hazard: 'Fortified warcamp guarded by armed orc patrols.',
    keywords: ['orcs', 'orc', 'camp'],
    map: { x: 74.5, y: 49.5 },
    connections: ['midennir', 'elemental-canyon'],
  },
  {
    id: 'elemental-canyon',
    title: 'Elemental Canyon',
    arrival: 'elemental-canyon-9201',
    hazard: 'Jagged rift crackling with fire, water, earth, and air elementals.',
    keywords: ['elemental canyon', 'elemental', 'canyon'],
    map: { x: 89.5, y: 54.8 },
    connections: ['orcs'],
  },
  {
    id: 'mines',
    title: 'the old mines',
    arrival: 'mine-path',
    hazard: 'Unstable shafts with tunnelers, cave-ins, and deep beasts.',
    keywords: ['mines', 'mine', 'shafts'],
    map: { x: 31.0, y: 73.9 },
    connections: ['midennir', 'dwarves', 'redfernes-residence'],
  },
  {
    id: 'redfernes-residence',
    title: "Redferne's Residence",
    arrival: 'redfernes-residence-7900',
    hazard: 'Chained cloud-top manor guarded by ancient wards and knights.',
    keywords: ["redferne's residence", 'redferne', 'residence', 'cloud', 'manor'],
    map: { x: 49.5, y: 70.1 },
    connections: ['mines', 'sorcerer-tower'],
  },
  {
    id: 'dwarves',
    title: 'the dwarves',
    arrival: 'dwarf-gate',
    hazard: 'Carved stone halls defended by armoured dwarven sentries.',
    keywords: ['dwarves', 'dwarf', 'kingdom'],
    map: { x: 42.5, y: 73.9 },
    connections: ['mines', 'mahn-tor'],
  },
  {
    id: 'sorcerer-tower',
    title: 'Tower of the Sorcerer',
    arrival: 'sorcerer-tower-base',
    hazard: 'Black arcane spire guarded by wraiths and the sorcerer Shazareth.',
    keywords: ['tower of the sorcerer', 'sorcerer', 'spire'],
    map: { x: 15.0, y: 66.0 },
    connections: ['redfernes-residence'],
  },
  {
    id: 'thalos',
    title: 'Thalos',
    arrival: 'desert-road',
    hazard: 'Sun-baked ruins and desert dunes with fierce guardians.',
    keywords: ['thalos', 'desert', 'ruins', 'sand'],
    map: { x: 53.5, y: 55.5 },
    connections: ['midennir', 'deepcity'],
  },
  {
    id: 'deepcity',
    title: 'the city below',
    arrival: 'drow-entrance',
    hazard: 'Subterranean drow city of lethal spells and blades.',
    keywords: ['deepcity', 'deep city', 'city below', 'drow'],
    map: { x: 55.5, y: 64.5 },
    connections: ['thalos', 'gothic-temple'],
  },
  {
    id: 'gothic-temple',
    title: 'Gothic Temple',
    arrival: 'gothic-ledge',
    hazard: 'A black church over the chasm, kept hot by naga and medusas who cannot bear the cold.',
    keywords: ['gothic temple', 'gothic', 'church', 'naga', 'medusa', 'medusas', 'gorgon'],
    map: { x: 63.5, y: 66 },
    connections: ['deepcity'],
  },
  {
    id: 'mahn-tor',
    title: 'Keep of Mahn-Tor',
    arrival: 'mahn-tor-2300',
    hazard: 'High mountain citadel of mists, old treants and a dark ethereal knight.',
    keywords: ['keep of mahn-tor', 'mahn-tor', 'mahn', 'keep'],
    map: { x: 54.0, y: 89.3 },
    connections: ['dwarves', 'trollmoore'],
  },
  {
    id: 'trollmoore',
    title: 'Trollmoore',
    arrival: 'trollmoore-verge',
    hazard: 'Mist-choked swamp and rolling hills stalked by roaming trolls, undead barrow-lords, and Boss Troll Ulgath.',
    keywords: ['trollmoore', 'moore', 'swamp', 'trolls', 'barrow'],
    map: { x: 36.0, y: 90.0 },
    connections: ['mahn-tor', 'waste'],
  },
  {
    id: 'waste',
    title: 'The Waste',
    arrival: 'waste-threshold',
    hazard: 'Bleached wasteland stripped clean by failing code — hunt all 13 corrupted chimeras before the sector countdown hits zero.',
    keywords: ['the waste', 'waste', 'chimeras', 'purge'],
    map: { x: 57.5, y: 84.8 },
    connections: ['trollmoore', 'toymaker', 'pale-deep'],
  },
  {
    id: 'toymaker',
    title: "The Toymaker's Warehouse",
    arrival: 'toymaker-dock',
    hazard: 'Runaway android dolls and a clanking workshop hijacked by knife-wielding prototype Chunky.',
    keywords: ['toymaker', 'warehouse', 'workshop', 'chunky', 'dolls'],
    map: { x: 75.0, y: 69.8 },
    connections: ['waste'],
  },
  {
    id: 'pale-deep',
    title: 'The Pale Deep',
    arrival: 'pale-descent',
    hazard: 'Subterranean mushroom forests of fire-vulnerable Pale Ones and a warded Sovereign flanked by 2 Cantors.',
    keywords: ['pale deep', 'pale', 'mushrooms', 'sovereign'],
    map: { x: 66.0, y: 80.6 },
    connections: ['waste', 'iron-front'],
  },
  {
    id: 'iron-front',
    title: 'The Iron Front',
    arrival: 'iron-front-crater',
    hazard: 'Shell-torn WWI No Man’s Land — silence 3 machine-gun bunkers to breach the tunnels to The Iron General.',
    keywords: ['iron front', 'front', 'wwi', 'bunkers', 'general'],
    map: { x: 75.0, y: 90.0 },
    connections: ['pale-deep', 'frostpeak'],
  },
  {
    id: 'frostpeak',
    title: 'Frostpeak Citadel',
    arrival: 'frostpeak-ledge',
    hazard: 'Timed mountain-top giant fortress — fight through 3 keyed checkpoints to save Prisoner Astrid from Thrym.',
    keywords: ['frostpeak', 'citadel', 'giants', 'thrym'],
    map: { x: 91.5, y: 77.3 },
    connections: ['iron-front'],
  },
];

const areaByTitle = new Map(areas.map((area) => [area.title, area]));

/** Fast-travel destinations derived from `src/data/areas` and the portal arrival rooms. */
export const DESTINATIONS: Destination[] = ENTRIES.map((entry) => {
  const area = areaByTitle.get(entry.title)!;
  return {
    id: entry.id,
    title: area.title,
    arrival: entry.arrival,
    levels: area.levels,
    hazard: entry.hazard,
    keywords: entry.keywords,
    map: entry.map,
    connections: entry.connections,
  };
});

/** True once any room in the destination's area is in `state.visited`. */
export function isDestinationVisited(world: World, state: GameState, dest: Destination): boolean {
  return state.visited.some((roomId) => world.locations[roomId]?.area === dest.title);
}

/** Matches a typed place name against `DESTINATIONS`. */
export function findDestination(query: string): Destination | undefined {
  const clean = query.trim().toLowerCase().replace(/^the\s+/, '');
  if (!clean) return undefined;
  const norm = (s: string) => s.toLowerCase().replace(/^the\s+/, '');
  return (
    DESTINATIONS.find((d) => d.id === clean || norm(d.title) === clean || d.keywords.includes(clean)) ??
    DESTINATIONS.find(
      (d) =>
        d.id.startsWith(clean) ||
        norm(d.title).startsWith(clean) ||
        d.keywords.some((k) => k.startsWith(clean)),
    ) ??
    DESTINATIONS.find(
      (d) =>
        norm(d.title).includes(clean) ||
        d.keywords.some((k) => k.includes(clean)),
    )
  );
}

/** Finds the destination whose arrival room is `roomId`, if any. */
export function destinationForRoom(roomId: LocationId): Destination | undefined {
  return DESTINATIONS.find((d) => d.arrival === roomId);
}
