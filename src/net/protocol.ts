import type { InventoryEntry } from '../models/types';
import type { Stats } from '../models/stats';
import type { GameState, LogEntry, MobId } from '../models/types';
import type { StoredRecords } from '../storage/records';

/** What the browser and the server say to each other, as JSON over a WebSocket. */

export const SERVER_PORT = 12001;
/** One world tick: resting, searching, traveling, wandering. */
export const TICK_MS = 1500;
/**
 * Allowed combat beat pacing (ms). The realm runs one clock, so a pace chosen by a player is
 * sent to the server and everyone's rounds lengthen together; a browser never keeps its own.
 */
export const COMBAT_BEAT_CHOICES = [2500, 3000, 4000, 5000, 6000] as const;
export type CombatBeatMs = (typeof COMBAT_BEAT_CHOICES)[number];
/** Default tactical combat round duration (ms). */
export const DEFAULT_COMBAT_BEAT_MS: CombatBeatMs = 2500;
/** Combat beats reserved for the VS screen before the battlefield grid appears. */
export const VERSUS_SCREEN_BEATS = 2;

/** The server's reason for closing. Trying again by itself would be wrong. */
export const CLOSED_ELSEWHERE = 4001;
export const CLOSED_REFUSED = 4002;

export type RecordsOrder = 'reset' | 'pause' | 'resume';

export const PASSWORD_LEAST = 8;
export const PASSWORD_MOST = 200;
/** Characters on one account. */
export const MOST_CHARACTERS = 6;

/** A character on the screen where one is chosen. */
export interface CharacterSummary {
  name: string;
  level: number;
  caste?: string;
  place: string;
  /** One of `PORTRAITS`. */
  portrait: string;
}

export type Credentials =
  /** `new` makes an account, so a mistyped name does not. */
  | { how: 'new' | 'password'; password: string }
  /** After a reload or a lost connection. */
  | { how: 'token'; token: string };

export type Entry = { name: string } & Credentials;

export type ClientMessage =
  | ({ type: 'join' } & Entry)
  /** After `welcome`: which character to play. */
  | { type: 'enter'; name: string }
  /** The server checks the portrait and the stats, and gives its own for any not sent. */
  | { type: 'create'; name: string; portrait?: string; stats?: Stats }
  /** These two are never typed into the game, where a line could end up in front of somebody. */
  | { type: 'password'; old: string; password: string }
  | { type: 'erase'; name: string }
  | { type: 'play'; input: string }
  /** A drag on the tactical grid: the server decides whether the square is legal. */
  | { type: 'move'; unitId: string; col: number; row: number }
  /** The player closed the tactical grid; the server forgets the squares for them. */
  | { type: 'dismiss' }
  /** Layout 3: the server walks this player into range, so the grid is never shown. */
  | { type: 'mode'; mudCombat: boolean }
  /** From the inspector, for whoever looks after the game. */
  | { type: 'records'; order: RecordsOrder };

/** Someone else in the room, as their portrait shows them. */
export interface Neighbour {
  name: string;
  portrait: string;
  /** Their short look. */
  look: string;
  /** The monster they are fighting. */
  foe?: MobId;
  /** A Synthetic Anomaly: whoever has recruited it, in lower case, or true if nobody has. */
  synthetic?: string | true;
  /** In a group, this viewer's or another. */
  grouped?: boolean;
  /** Their connection is lost. */
  away?: boolean;
  /** This viewer is not listening to them. */
  ignored?: boolean;
  /** They are not listening to this viewer. */
  ignores?: boolean;
  /** This viewer could ask them into their guild. */
  recruit?: boolean;
}

/** The most a group can hold. Fights are balanced and tested up to four. */
export const PARTY_LIMIT = 4;

/** Who and what is about, beyond the player's own state. */
/** A guild's bank, as a member at the teller sees it. */
export interface GuildPurse {
  name: string;
  coins: number;
  items: InventoryEntry[];
}

export interface WhoEntry {
  name: string;
  level: number;
  portrait: string;
  caste: string;
  place: string;
  guild?: string;
  away?: boolean;
}

export interface Company {
  guild?: GuildPurse;
  /** Others in the same room. */
  here: Neighbour[];
  /** Everyone playing, this player included. */
  online: string[];
  /** Rich online roster for the live Who popup. */
  roster?: WhoEntry[];
  /** Everyone in the player's group, themselves included. Empty without one. */
  group: GroupMember[];
  /** Whose steps the player takes. */
  following?: string;
  /** An invitation or a trade waiting for ACCEPT or DECLINE. */
  offer?: string;
  /** This player looks after the world. */
  keeper?: boolean;
  /** Live server combat beat pacing in ms (2500 or 3000). */
  combatBeatMs?: number;
  /** Epoch ms when the next synced server combat beat fires. */
  nextCombatAt?: number;
}

export interface GroupMember {
  name: string;
  level: number;
  portrait: string;
  hp: { current: number; max: number };
  leads: boolean;
  /** In the same room. */
  near: boolean;
  place: string;
}

export type ServerMessage =
  | {
      type: 'update';
      /**
       * The whole state on a `fresh` frame. After that only the room's
       * `mobs`, `objectStates` and `ground` are sent; the page merges them.
       */
      state: Omit<GameState, 'log'>;
      /** Only the lines the browser has not had. All of them when `fresh`. */
      log: LogEntry[];
      /** The first frame after joining: replace everything the page holds. */
      fresh: boolean;
      company: Company;
      /** Firsts and the largest kill. Sent only when they have changed. */
      records?: StoredRecords;
    }
  /** Signed in, with a character still to choose. The token stands in for the password from here on. */
  | { type: 'welcome'; name: string; token: string; characters: CharacterSummary[]; notice?: string }
  /** That character cannot be played or made. Another can still be chosen. */
  | { type: 'unavailable'; reason: string }
  /** Playing this character. Updates follow. */
  | { type: 'entered'; name: string }
  | { type: 'refused'; reason: string }
  /** QUIT or CAMP took the character out of the world. */
  | { type: 'left' };
