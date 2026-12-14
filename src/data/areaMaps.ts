import type { LocationId } from '../models/types';

export interface AreaMapPin {
  /** Horizontal percent (0–100) on the illustrated area map. */
  x: number;
  /** Vertical percent (0–100) on the illustrated area map. */
  y: number;
}

export interface IllustratedAreaMap {
  /** Public URL of the pure-monochrome hand-drawn area map. */
  image: string;
  /** Alt text describing the illustrated area map. */
  alt: string;
  /** Exact (x%, y%) landmark coordinates for every room in this area. */
  pins: Partial<Record<LocationId, AreaMapPin>>;
}

/**
 * Hand-drawn graphite & ink illustrated area maps matched to `world-map.jpg`.
 * Areas not listed here fall back cleanly to the procedural carved-stone map renderer.
 */
export const AREA_MAPS: Record<string, IllustratedAreaMap> = {
  'Calibration Wing 10023': {
    image: '/images/maps/calibration.jpg',
    alt: 'Hand-drawn illustrated map of Calibration Wing 10023',
    pins: {
      'calib-cell': { x: 42, y: 89 },
      'calib-cistern': { x: 59, y: 77 },
      'calib-aqueduct': { x: 47, y: 65 },
      'calib-gallery': { x: 37, y: 52 },
      'calib-sump': { x: 61, y: 41 },
      'calib-sluice': { x: 50, y: 32 },
      'calib-vault': { x: 37, y: 25 },
      'calib-vestibule': { x: 54, y: 13 },
    },
  },
  Midgaard: {
    image: '/images/maps/midgaard.jpg',
    alt: 'Hand-drawn illustrated map of Midgaard',
    pins: {
      'temple-square': { x: 50, y: 44 },
      temple: { x: 58, y: 28 },
      'temple-altar': { x: 65, y: 16 },
      'portal-room': { x: 36, y: 22 },
      'inn-hall': { x: 76, y: 46 },
      'inn-reception': { x: 76, y: 34 },
      'inn-bar': { x: 83, y: 36 },
    },
  },
  'the streets of Midgaard': {
    image: '/images/maps/streets.jpg',
    alt: 'Hand-drawn illustrated map of the Streets of Midgaard',
    pins: {
      'west-gate': { x: 13, y: 45 },
      'street-west-end': { x: 24, y: 46 },
      'street-west': { x: 39, y: 46 },
      bakery: { x: 38, y: 33 },
      armory: { x: 38, y: 60 },
      'grubby-inn': { x: 23, y: 56 },
      'grubby-back': { x: 24, y: 75 },
      'grubby-cellar': { x: 25, y: 90 },
      'street-east': { x: 56, y: 46 },
      'general-store': { x: 56, y: 33 },
      'street-east-end': { x: 74, y: 46 },
      'weapon-shop': { x: 74, y: 32 },
      'east-gate': { x: 88, y: 45 },
      dump: { x: 52, y: 82 },
    },
  },
  'the training yard': {
    image: '/images/maps/training.jpg',
    alt: 'Hand-drawn illustrated map of the Training Yard',
    pins: {
      'training-yard': { x: 48, y: 52 },
      'training-pen': { x: 17, y: 63 },
      'training-store': { x: 80, y: 38 },
    },
  },
  'the watchtower': {
    image: '/images/maps/watchtower.jpg',
    alt: 'Hand-drawn illustrated cutaway map of the Watchtower',
    pins: {
      gatehouse: { x: 32, y: 41 },
      hall: { x: 20, y: 30 },
      upper: { x: 19, y: 16 },
      cellar: { x: 15, y: 48 },
    },
  },
  'the graveyard': {
    image: '/images/maps/graveyard.jpg',
    alt: 'Hand-drawn illustrated map of the Graveyard',
    pins: {
      'graveyard-north': { x: 35, y: 16 },
      'graveyard-road': { x: 44, y: 45 },
      'graveyard-end': { x: 49, y: 69 },
      chapel: { x: 55, y: 81 },
    },
  },
  'the web-forest': {
    image: '/images/maps/arachnos.jpg',
    alt: 'Hand-drawn illustrated map of the Web-Forest (Arachnos)',
    pins: {
      'arachnos-edge': { x: 15, y: 48 },
      'arachnos-threads': { x: 44, y: 63 },
      'arachnos-pool': { x: 50, y: 27 },
      'arachnos-lair': { x: 82, y: 41 },
    },
  },
  'the old mines': {
    image: '/images/maps/mines.jpg',
    alt: 'Hand-drawn illustrated map of the Old Mines',
    pins: {
      'mine-path': { x: 14, y: 80 },
      'mine-cave': { x: 23, y: 65 },
      'mine-tunnel': { x: 36, y: 57 },
      'mine-many': { x: 46, y: 51 },
      'mine-camp': { x: 24, y: 37 },
      'mine-bones': { x: 40, y: 26 },
      'mine-gallery': { x: 48, y: 37 },
      'mine-light': { x: 61, y: 25 },
      'mine-hole': { x: 62, y: 55 },
      'mine-chamber': { x: 57, y: 66 },
      'mine-sump': { x: 51, y: 72 },
      'mine-powder': { x: 63, y: 76 },
      'mine-fire': { x: 74, y: 62 },
      'mine-great': { x: 74, y: 39 },
      'mine-seam': { x: 81, y: 50 },
      'mine-end': { x: 89, y: 52 },
    },
  },
  'Haon-Dor': {
    image: '/images/maps/haondor.jpg',
    alt: 'Hand-drawn illustrated map of Haon-Dor Forest',
    pins: {
      'haon-edge': { x: 87, y: 17 },
      'haon-trail': { x: 67, y: 29 },
      'haon-path': { x: 71, y: 44 },
      'haon-clearing': { x: 70, y: 62 },
      'haon-cabin-yard': { x: 80, y: 54 },
      'haon-cabin': { x: 87, y: 46 },
      'haon-dense': { x: 50, y: 26 },
      'haon-fallen': { x: 37, y: 27 },
      'haon-field': { x: 32, y: 44 },
      'haon-lake': { x: 12, y: 47 },
      'haon-oak': { x: 29, y: 77 },
      'haon-oak-top': { x: 28, y: 62 },
      'haon-cave': { x: 45, y: 76 },
    },
  },
  'the sewers': {
    image: '/images/maps/sewers.jpg',
    alt: 'Hand-drawn illustrated map of the Sewers',
    pins: {
      'sewer-junction': { x: 48, y: 25 },
      'sewer-quiet': { x: 35, y: 36 },
      'sewer-mud': { x: 25, y: 47 },
      'sewer-mudhole': { x: 15, y: 61 },
      'sewer-well': { x: 84, y: 24 },
      'sewer-store': { x: 86, y: 56 },
      'sewer-grand': { x: 52, y: 48 },
      'sewer-pool': { x: 36, y: 59 },
      'sewer-passage': { x: 53, y: 66 },
      'sewer-watery': { x: 71, y: 74 },
      'sewer-ledge': { x: 54, y: 83 },
      'sewer-valves': { x: 42, y: 92 },
    },
  },
  Saltreach: {
    image: '/images/maps/saltreach.jpg',
    alt: 'Hand-drawn illustrated map of Saltreach',
    pins: {
      'saltreach-verge': { x: 90, y: 46 },
      'saltreach-ridge': { x: 77, y: 55 },
      'saltreach-cottages': { x: 67, y: 34 },
      'saltreach-square': { x: 59, y: 51 },
      'saltreach-smokehouse': { x: 68, y: 76 },
      'saltreach-nets': { x: 47, y: 42 },
      'saltreach-slipway': { x: 47, y: 80 },
      'saltreach-watchfire': { x: 34, y: 14 },
      'saltreach-jetty': { x: 29, y: 46 },
      'saltreach-cave': { x: 32, y: 69 },
      'saltreach-reef': { x: 12, y: 39 },
      'saltreach-arch': { x: 17, y: 66 },
    },
  },
};
