import type { EquipSlot, ItemDefinition, MobRank } from '../../src/models/types';

export type MobArchetype = 'brute' | 'skirmisher' | 'caster' | 'tank' | 'beast';

export interface RawExit {
  direction: string;
  toVnum: string;
  description?: string;
  /** A door stands in the way. One side naming it is enough. */
  doorName?: string;
  /** The item that opens it. Without one it is shut but not locked. */
  keyVnum?: string;
}

export interface RawRoom {
  vnum: string;
  name: string;
  description: string;
  exits: RawExit[];
  /** Items lying here to be taken. */
  objectVnums?: string[];
  mobVnums?: string[];
}

export interface RawMob {
  vnum: string;
  name: string;
  shortName: string;
  keywords: string[];
  description: string;
  /** Exactly two sentences. Made from the description when left out. */
  shortLook?: string;
  roomText?: string;
  level: number;
  /** Normal unless it says otherwise. */
  rank?: MobRank;
  archetype?: MobArchetype;
  /** Short for `hostility: 'hostile'`. */
  aggressive?: boolean;
  hostility?: 'peaceful' | 'wary' | 'hostile';
  alertness?: 'dull' | 'ordinary' | 'watchful' | 'keen';
  specials?: string[];
  lootVnums?: string[];
}

export interface RawItem {
  vnum: string;
  name: string;
  shortName: string;
  keywords: string[];
  description: string;
  slot?: EquipSlot;
  wearFlags?: string[];
  level?: number;
  /** Where it comes from. A drop unless it says otherwise. */
  source?: ItemDefinition['source'];
  /** What a weapon of its level does, unless it says otherwise. */
  damage?: [number, number];
  /** In percent, as models/gear.ts has them. */
  soak?: number;
  evasion?: number;
  stats?: ItemDefinition['stats'];
  bonus?: ItemDefinition['bonus'];
  weight?: number;
  value?: number;
}

export interface ParsedArea {
  id: string;
  name: string;
  /** For its locks and climbs. Its lowest monster's level unless it says otherwise. */
  level?: number;
  entryVnum: string;
  rooms: RawRoom[];
  mobs: RawMob[];
  items: RawItem[];
}
