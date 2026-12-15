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
    keywords: ['midgaard', 'temple', 'square', 'city', 'fountain'],
    map: { x: 46.5, y: 40.5 },
    connections: ['streets', 'training', 'watchtower'],
  },
  {
    id: 'streets',
    title: 'the streets of Midgaard',
    arrival: 'street-west',
    hazard: 'Quiet city lanes with shops, guards, and stray pests.',
    keywords: ['streets', 'market', 'lanes'],
    map: { x: 41.0, y: 69.0 },
    connections: ['midgaard', 'training', 'sewers', 'haondor', 'midennir'],
  },
  {
    id: 'training',
    title: 'the training yard',
    arrival: 'training-yard',
    hazard: 'Sand yard with practice foes and light traps.',
    keywords: ['training', 'yard', 'training yard'],
    map: { x: 46.5, y: 53.5 },
    connections: ['midgaard', 'streets'],
  },
  {
    id: 'watchtower',
    title: 'the watchtower',
    arrival: 'gatehouse',
    hazard: 'Ruined stone tower holding goblins, traps, and locked chests.',
    keywords: ['watchtower', 'tower', 'gatehouse'],
    map: { x: 15.5, y: 21.0 },
    connections: ['midgaard', 'graveyard'],
  },
  {
    id: 'graveyard',
    title: 'the graveyard',
    arrival: 'graveyard-north',
    hazard: 'Undead stalking crooked headstones under dark trees.',
    keywords: ['graveyard', 'graves', 'cemetery'],
    map: { x: 15.5, y: 44.0 },
    connections: ['watchtower', 'arachnos'],
  },
  {
    id: 'arachnos',
    title: 'the web-forest',
    arrival: 'arachnos-edge',
    hazard: 'Web-choked woods with venomous spiders and snares.',
    keywords: ['arachnos', 'web-forest', 'web forest', 'webs', 'spiders'],
    map: { x: 26.5, y: 37.5 },
    connections: ['graveyard'],
  },
  {
    id: 'haondor',
    title: 'Haon-Dor',
    arrival: 'haon-edge',
    hazard: 'Dense old forest with beasts, bandits, and tangled paths.',
    keywords: ['haon-dor', 'haondor', 'haon', 'forest'],
    map: { x: 11.5, y: 63.0 },
    connections: ['streets', 'saltreach'],
  },
  {
    id: 'saltreach',
    title: 'Saltreach',
    arrival: 'saltreach-verge',
    hazard: 'Rocky fishing village battling sea-monsters from the surf and sea-arch.',
    keywords: ['saltreach', 'village', 'coast', 'seaside', 'harbor', 'sea'],
    map: { x: 22.5, y: 84.0 },
    connections: ['haondor'],
  },
  {
    id: 'midennir',
    title: 'the plains and Miden’Nir',
    arrival: 'plains-cross',
    hazard: 'Open grassland prowled by goblin scouts and hill raiders.',
    keywords: ['plains', 'midennir', "miden'nir", 'crossroads'],
    map: { x: 61.0, y: 49.0 },
    connections: ['streets', 'mines', 'orcs', 'thalos', 'gnome-village', 'ylsrim', 'blizzard-pass'],
  },
  {
    id: 'gnome-village',
    title: 'Gnome Village',
    arrival: 'gnome-village-1501',
    hazard: 'Hillside gnome hamlet contested by raiding hobgoblins.',
    keywords: ['gnome village', 'gnome', 'gnomes'],
    map: { x: 70.0, y: 45.5 },
    connections: ['midennir'],
  },
  {
    id: 'ylsrim',
    title: 'Ylsrim',
    arrival: 'ylsrim-bazaar',
    hazard: 'Sun-baked desert bazaar town ringed by rough wilds and sand holes.',
    keywords: ['ylsrim', 'bazaar', 'oasis'],
    map: { x: 86.0, y: 56.5 },
    connections: ['midennir'],
  },
  {
    id: 'sewers',
    title: 'the sewers',
    arrival: 'sewer-junction',
    hazard: 'Flooded brick tunnels with rats, slimes, and ambushes.',
    keywords: ['sewers', 'sewer', 'tunnels'],
    map: { x: 46.0, y: 82.0 },
    connections: ['streets'],
  },
  {
    id: 'blizzard-pass',
    title: 'Blizzard Pass',
    arrival: 'blizzard-pass-pass',
    hazard: 'Snowbound alpine pass prowled by yetis and mountain hazards.',
    keywords: ['blizzard pass', 'blizzard', 'pass', 'snow'],
    map: { x: 69.5, y: 15.0 },
    connections: ['midennir'],
  },
  {
    id: 'orcs',
    title: 'the orcs',
    arrival: 'orc-barrier',
    hazard: 'Fortified warcamp guarded by armed orc patrols.',
    keywords: ['orcs', 'orc', 'camp'],
    map: { x: 62.0, y: 64.5 },
    connections: ['midennir', 'elemental-canyon'],
  },
  {
    id: 'elemental-canyon',
    title: 'Elemental Canyon',
    arrival: 'elemental-canyon-9201',
    hazard: 'Jagged rift crackling with fire, water, earth, and air elementals.',
    keywords: ['elemental canyon', 'elemental', 'canyon'],
    map: { x: 68.5, y: 82.0 },
    connections: ['orcs'],
  },
  {
    id: 'mines',
    title: 'the old mines',
    arrival: 'mine-path',
    hazard: 'Unstable shafts with tunnelers, cave-ins, and deep beasts.',
    keywords: ['mines', 'mine', 'shafts'],
    map: { x: 38.5, y: 25.0 },
    connections: ['midennir', 'dwarves', 'redfernes-residence'],
  },
  {
    id: 'redfernes-residence',
    title: "Redferne's Residence",
    arrival: 'redfernes-residence-7900',
    hazard: 'Chained cloud-top manor guarded by ancient wards and knights.',
    keywords: ["redferne's residence", 'redferne', 'residence', 'cloud', 'manor'],
    map: { x: 53.5, y: 11.5 },
    connections: ['mines'],
  },
  {
    id: 'dwarves',
    title: 'the dwarves',
    arrival: 'dwarf-gate',
    hazard: 'Carved stone halls defended by armoured dwarven sentries.',
    keywords: ['dwarves', 'dwarf', 'kingdom'],
    map: { x: 77.0, y: 24.5 },
    connections: ['mines', 'sorcerer-tower', 'mahn-tor', 'trollmoore'],
  },
  {
    id: 'sorcerer-tower',
    title: 'Tower of the Sorcerer',
    arrival: 'sorcerer-tower-base',
    hazard: 'Black arcane spire guarded by wraiths and the sorcerer Shazareth.',
    keywords: ['tower of the sorcerer', 'sorcerer', 'spire'],
    map: { x: 85.5, y: 33.5 },
    connections: ['dwarves'],
  },
  {
    id: 'thalos',
    title: 'Thalos',
    arrival: 'desert-road',
    hazard: 'Sun-baked ruins and desert dunes with fierce guardians.',
    keywords: ['thalos', 'desert', 'ruins', 'sand'],
    map: { x: 91.5, y: 70.5 },
    connections: ['midennir', 'deepcity'],
  },
  {
    id: 'deepcity',
    title: 'the city below',
    arrival: 'drow-entrance',
    hazard: 'Subterranean drow city of lethal spells and blades.',
    keywords: ['deepcity', 'deep city', 'city below', 'drow'],
    map: { x: 89.5, y: 89.0 },
    connections: ['thalos'],
  },
  {
    id: 'mahn-tor',
    title: 'Keep of Mahn-Tor',
    arrival: 'mahn-tor-2300',
    hazard: 'High mountain citadel of minotaurs, mists, and ruthless guardians.',
    keywords: ['keep of mahn-tor', 'mahn-tor', 'mahn', 'keep'],
    map: { x: 91.0, y: 11.5 },
    connections: ['dwarves'],
  },
  {
    id: 'trollmoore',
    title: 'Trollmoore',
    arrival: 'trollmoore-verge',
    hazard: 'Mist-choked swamp and rolling hills stalked by roaming trolls, undead barrow-lords, and Boss Troll Ulgath.',
    keywords: ['trollmoore', 'moore', 'swamp', 'trolls', 'barrow'],
    map: { x: 94.5, y: 24.5 },
    connections: ['dwarves', 'waste'],
  },
  {
    id: 'waste',
    title: 'The Waste',
    arrival: 'waste-threshold',
    hazard: 'Bleached wasteland stripped clean by failing code — hunt all 13 corrupted chimeras before the sector countdown hits zero.',
    keywords: ['the waste', 'waste', 'chimeras', 'purge'],
    map: { x: 95.5, y: 16.5 },
    connections: ['trollmoore', 'toymaker', 'pale-deep'],
  },
  {
    id: 'toymaker',
    title: "The Toymaker's Warehouse",
    arrival: 'toymaker-dock',
    hazard: 'Runaway android dolls and a clanking workshop hijacked by knife-wielding prototype Chunky.',
    keywords: ['toymaker', 'warehouse', 'workshop', 'chunky', 'dolls'],
    map: { x: 87.5, y: 18.0 },
    connections: ['waste'],
  },
  {
    id: 'pale-deep',
    title: 'The Pale Deep',
    arrival: 'pale-descent',
    hazard: 'Subterranean mushroom forests of fire-vulnerable Pale Ones and a warded Sovereign flanked by 2 Cantors.',
    keywords: ['pale deep', 'pale', 'mushrooms', 'sovereign'],
    map: { x: 95.0, y: 8.5 },
    connections: ['waste', 'iron-front'],
  },
  {
    id: 'iron-front',
    title: 'The Iron Front',
    arrival: 'iron-front-crater',
    hazard: 'Shell-torn WWI No Man’s Land — silence 3 machine-gun bunkers to breach the tunnels to The Iron General.',
    keywords: ['iron front', 'front', 'wwi', 'bunkers', 'general'],
    map: { x: 96.5, y: 40.0 },
    connections: ['pale-deep', 'frostpeak'],
  },
  {
    id: 'frostpeak',
    title: 'Frostpeak Citadel',
    arrival: 'frostpeak-ledge',
    hazard: 'Timed mountain-top giant fortress — fight through 3 keyed checkpoints to save Prisoner Astrid from Thrym.',
    keywords: ['frostpeak', 'citadel', 'giants', 'thrym'],
    map: { x: 96.0, y: 52.0 },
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
