import { addItem } from '../src/models/character';
import { casteTitle } from '../src/models/caste';
import { world as defaultWorld } from '../src/data/world';
import { destinationForRoom, isDestinationVisited } from '../src/data/destinations';
import { applyEffects } from '../src/engine/rules';
import { slipIn } from '../src/engine/notice';
import { hostileMobs, inCombat, mobsHere, RESPAWN_TURNS } from '../src/engine/combat';
import { mendMob, mendPlayer } from '../src/engine/recovery';
import { mobIdsIn, wanderStep } from '../src/engine/din';
import { Fields } from './field';
import { PLAYER_UNIT } from '../src/engine/battlefield';
import { closeBoard, isUnitPlayerControlled } from '../src/engine/battlefield';
import { leftBehind, stepAway } from '../src/engine/combat';
import { SyntheticManager } from './synthetics';
import { joinList } from '../src/engine/describe';
import {
  combatRound,
  mobRound,
  playTurn,
  restRound,
  searchRound,
  shareKill,
  travelRound,
  witnessKill,
  type Game,
  type TurnResult,
} from '../src/engine/game';
import { createGameState, initialMobStates, log, trimLog } from '../src/engine/state';
import { getLocation, initialObjectStates, insideKey } from '../src/models/world';
import type {
  GameState,
  InventoryEntry,
  LocationId,
  LogKind,
  LogTone,
  MobId,
  MobState,
  ObjectId,
  World,
} from '../src/models/types';
import { portraitOf } from '../src/data/portraits';
import type { Stats } from '../src/models/stats';
import { shortLookOf } from '../src/engine/looks';
import { settleCards } from '../src/engine/cards';
import { emptyRecords, tally } from '../src/engine/records';
import {
  DEFAULT_COMBAT_BEAT_MS,
  type CharacterSummary,
  type CombatBeatMs,
  type GroupMember,
  type GuildPurse,
  type Neighbour,
  type RecordsOrder,
  type ServerMessage,
} from '../src/net/protocol';
import type { StoredRecords } from '../src/storage/records';
import { fromSaveFile, toSaveFile, type SaveFile } from '../src/storage/save';

import { scaled, TURN_PERCENT } from '../src/engine/foes';
import { happens } from '../src/engine/chance';
import { clearStates, receiveAid } from '../src/engine/royalFight';
import { FROSTPEAK_AREA, frostpeakMobIds } from '../src/engine/frostpeak';
import { WASTE_AREA, wasteMobIds } from '../src/engine/waste';
import type { AccountsFile } from './accounts';
import { shownName } from './names';
import { social } from './social/commands';
import { forgetMember, greetGuild, guildBank, guildOf, lastKeeper, type Guild } from './social/guilds';
import { tellerHere } from '../src/engine/bank';
import { leaveParty } from './social/groups';
import type { Party } from './social/party';

export type Send = (message: ServerMessage) => void;

export interface Player {
  readonly name: string;
  readonly state: GameState;
  /** Missing once the page is closed, while a fight is still being finished. */
  send?: Send;
  /** Number of the last log line the browser has. */
  sent: number;
  /** The records as the browser has them. */
  records: string;
  /** Something the browser shows has changed. */
  dirty: boolean;
  /** Channels turned off. */
  quiet: string[];
  /** Layout 3: the engine walks this player into range. Session only, never saved. */
  mudCombat?: boolean;
  /** Who last told them something, for REPLY. */
  lastTell?: string;
  /** Beats since the page was closed. */
  lost: number;
  /** Combat beats still to sit out at the start of a fight. */
  waiting?: number;
  party?: Party;
  /** Someone in the group whose steps they take. */
  following?: Player;
  /** The beat from which they may try another rescue. */
  rescueAt?: number;
  /** Joins in when someone in the group starts a fight beside them. */
  assist: boolean;
  /** Nobody plays this one: the body of a Synthetic Anomaly. */
  bot?: boolean;
  /** Invitations and trades, newest last. */
  offers: Offer[];
  /** The beat on which the newest of them last changed. */
  offerAt: number;
  /** Names they hear nothing from, in lower case. */
  ignored: string[];
  /** Nobody hears them. Set by the server around the realm, as is `keeper`. */
  muted?: boolean;
  /** Looks after the world. */
  keeper?: boolean;
}

export interface Offer {
  kind: 'group' | 'guild' | 'trade';
  from: string;
  text: string;
  /** Returns why not, if it can no longer be taken up. */
  accept: () => string | void;
  decline: () => void;
}

export interface PlayerFile {
  save: SaveFile;
  quiet: string[];
  assist?: boolean;
  ignored?: string[];
}

/** Who a monster is fighting. Kept until nobody is left who would fight it. */
interface Fight {
  /** Everyone who has fought it this time, in the order they joined. */
  fighters: Set<Player>;
  /** Whoever it is swinging at. */
  target?: Player;
  /** How much each of them has hurt it. */
  dealt: Map<Player, number>;
}

interface Door {
  open: boolean;
  locked: boolean;
}

/** Beats until a monster that never returns in single-player returns here. */
export const LONG_RESPAWN = 400;
/** Beats with nobody on either side before a door is as it was. */
export const DOOR_RESET = 200;
/** Beats a trade must have been on show before it can be taken up, so it cannot be switched under a finger. */
export const READ_IT = 2;
const MAX_INPUT = 300;
const SAVED_LOG = 60;
const SHOWN_ONCE = '(This was shown once.)';
/** Beats a character waits for a lost connection, so a reload is not a farewell. */
export const LINGER = 20;

/** Letters, with underscores only between them. */
const NAME = /^[a-z][a-z_]{0,14}[a-z]$/i;
const NOT_NAMES = ['all', 'me', 'self', 'myself', 'you', 'someone', 'nobody', 'everyone', 'here', 'it', 'them', 'off', 'on'];

export interface RealmFile {
  version: 1;
  clock: number;
  mobs: Record<MobId, MobState>;
  doors: Record<ObjectId, Door>;
  ground: Record<LocationId, InventoryEntry[]>;
  players: PlayerFile[];
  guilds?: Guild[];
  records?: StoredRecords;
  /** Written and read by the server around the realm, which knows nothing of passwords. */
  accounts?: AccountsFile;
}

/** How an action that others would notice reads to them. Finds and treasure are private. */
const SEEN: Record<string, string> = {
  open: 'opens',
  close: 'closes',
  unlock: 'unlocks',
  lock: 'locks',
  pick_lock: 'picks the lock of',
  cut: 'cuts open',
  drink: 'drinks from',
  push: 'pushes',
  pull: 'pulls',
};

/**
 * One world that everyone plays in. It knows nothing of sockets or files.
 *
 * Every player has a whole `GameState`. Around each run of the engine `act`
 * lends that state the shared parts and takes them back, so the engine never
 * knows it is not alone. docs/multiplayer.md says which parts those are.
 */
export class Realm {
  readonly world: World;
  /** Beats since the realm began. */
  clock = 0;
  /** Synced tactical combat round duration (2500ms or 3000ms). */
  combatBeatMs: CombatBeatMs = DEFAULT_COMBAT_BEAT_MS;
  /** Combat beats a newcomer to a fight waits out: the versus screen, then the grid. */
  openingBeats = 0;
  /** Epoch ms when the next server combat beat fires. */
  nextCombatAt: number = Date.now() + DEFAULT_COMBAT_BEAT_MS;
  /** Playing now, by lower-case name. */
  readonly players = new Map<string, Player>();

  readonly guilds: Guild[] = [];
  readonly synthetics: SyntheticManager;
  /** Firsts and the largest kill, over everyone who plays here. */
  records: StoredRecords = { paused: false, book: emptyRecords() };

  /** Characters who are not playing, by lower-case name. */
  private readonly away = new Map<string, PlayerFile>();
  private mobs: Record<MobId, MobState>;
  private ground: Record<LocationId, InventoryEntry[]> = {};
  private fields = new Fields();
  private readonly doors: Record<ObjectId, Door> = {};
  /** The rooms on either side of each door, and how long since anyone was in one. */
  private readonly doorways: Record<ObjectId, { rooms: Set<LocationId>; empty: number }> = {};
  private readonly fights = new Map<MobId, Fight>();
  /** The orders of whoever looks after the world. The answer, or nothing if the words are not one. */
  keep?: (input: string) => string | { once: string } | undefined;
  /** Someone has left of their own accord, and the realm wants writing down at once. */
  departed?: () => void;

  constructor(world: World = defaultWorld, file?: RealmFile) {
    this.world = world;
    this.mobs = initialMobStates(world);
    this.synthetics = new SyntheticManager(world);

    for (const room of Object.values(world.locations)) {
      for (const exit of room.exits) {
        for (const need of exit.requires ?? []) {
          if (need.kind !== 'objectState' || !need.id.endsWith('.open')) continue;
          const id = need.id.slice(0, -'.open'.length);
          (this.doorways[id] ??= { rooms: new Set(), empty: 0 }).rooms.add(room.id).add(exit.to);
          this.doors[id] = this.shutDoor(id);
        }
      }
    }
    if (file) this.restore(file);
  }

  /* ---------------------------------------------------------- coming, going */

  /** Why a name will not do, if it will not. */
  nameTrouble(asked: string): string | undefined {
    const key = asked.trim().toLowerCase();
    if (!NAME.test(key)) return 'A name is 2 to 16 letters. It may have underscores inside, but not at the ends.';
    const taken =
      NOT_NAMES.includes(key) ||
      SyntheticManager.isName(key) ||
      [
        ...Object.values(this.world.mobs),
        ...Object.values(this.world.objects).filter((object) => object.kind === 'npc'),
      ].some((each) => [each.shortName, ...each.keywords].includes(key));
    return taken ? 'That name means something else here. Choose another.' : undefined;
  }

  /** Begins or resumes a character. Whoever calls this has seen to it that they may, and checked the portrait and stats. */
  join(asked: string, send: Send, portrait?: string, attributes?: Stats): Player | string {
    const key = asked.trim().toLowerCase();
    // A name already in use stays good, even if something new in the world now shares it.
    const trouble = this.away.has(key) ? undefined : this.nameTrouble(asked);
    if (trouble) return trouble;

    const playing = this.players.get(key);
    if (playing) {
      // The same character from a new page: it takes over.
      const held = playing.send;
      Object.assign(playing, { send, sent: 0, records: '', dirty: true, lost: 0 });
      held?.({ type: 'refused', reason: 'You are now playing from another page.' });
      return playing;
    }

    const name = shownName(key);
    const saved = this.away.get(key);
    let loaded: GameState | undefined;
    if (saved) {
      try {
        loaded = fromSaveFile(this.world, saved.save)?.state;
      } catch (error) {
        console.error(error);
      }
      // Left as it is, to be mended: beginning again would write over it at the next save.
      if (!loaded) {
        console.error(`Could not load the saved character ${name}.`);
        return `${name}'s save cannot be read. It has been kept. Ask whoever runs the game.`;
      }
    }
    const state =
      loaded ??
      createGameState(this.world, {
        character: { name, portrait, attributes },
        startAt: this.world.arrival,
        seed: Math.floor(Math.random() * 0xffffffff),
      });
    state.shared = true;
    // Whatever was angry with them has forgotten.
    for (const mob of Object.values(state.mobs)) delete mob.engaged;
    this.away.delete(key);
    const player: Player = {
      name,
      state,
      send,
      sent: 0,
      records: '',
      dirty: true,
      quiet: saved?.quiet ?? [],
      lost: 0,
      assist: saved?.assist ?? true,
      offers: [],
      offerAt: 0,
      ignored: saved?.ignored ?? [],
    };
    this.players.set(key, player);
    this.act(player, () => undefined);
    this.tellRoom(state.locationId, `${name} arrives.`, [player]);
    this.announceGossip(`${name} has entered the realm.`, [player]);
    this.greet(player);
    greetGuild(this, player);
    this.touchAll();
    return player;
  }

  /** The page was closed. They wait a while for it to come back, and see any fight through. */
  drop(player: Player, send: Send): void {
    if (player.send !== send) return;
    player.send = undefined;
    player.lost = 0;
  }

  has(name: string): boolean {
    const key = name.toLowerCase();
    return this.players.has(key) || this.away.has(key);
  }

  /** Ends a character for good. Says why not, if they are being played. */
  erase(name: string): string | undefined {
    const key = name.trim().toLowerCase();
    const player = this.players.get(key);
    if (player?.send) return `${player.name} is being played on another page. Close that first.`;
    const kept = lastKeeper(this, key);
    if (kept) return kept;
    if (player) this.remove(player);
    this.away.delete(key);
    forgetMember(this, key);
    // Whoever takes the name next has done nothing to anyone.
    for (const each of [...this.players.values(), ...this.away.values()]) {
      each.ignored = each.ignored?.filter((other) => other !== key) ?? [];
    }
    return undefined;
  }

  /** Why one cannot reach another, if the other is ignoring them. */
  deaf(player: Player, to: Player): string | undefined {
    return player.ignored.includes(to.name.toLowerCase()) ? `${player.name} is not listening to you.` : undefined;
  }

  private remove(player: Player): void {
    for (const offer of player.offers.splice(0)) offer.decline();
    this.synthetics.releaseAllFor(this, player.name);
    leaveParty(this, player, 'is gone');
    this.players.delete(player.name.toLowerCase());
    player.state.travel = undefined;
    player.state.sweep = undefined;
    player.state.resting = undefined;
    this.away.set(player.name.toLowerCase(), this.saveOf(player));
    for (const fight of this.fights.values()) {
      fight.fighters.delete(player);
      if (fight.target === player) fight.target = undefined;
    }
    this.tellRoom(player.state.locationId, `${player.name} is gone.`);
    if (!player.bot) this.announceGossip(`${player.name} has left the realm.`, [player]);
    this.touchAll();
  }

  /* ------------------------------------------------------------- one command */

  command(player: Player, typed: string): void {
    const input = typed.replace(/[\p{Cc}\p{Cf}]/gu, ' ').slice(0, MAX_INPUT).trim();
    if (!input) return;
    player.dirty = true;
    const last = [...player.state.log].reverse().find((entry) => entry.kind === 'player')?.text;
    const meant = /^(?:!|again|repeat)$/i.test(input) ? (last ?? input) : input;
    trimLog(player.state);
    // The engine writes the command down itself, so take it back if it is not ours.
    const typedLine = log(player.state, 'player', meant);
    const kept = player.keeper ? this.keep?.(meant) : undefined;
    if (typeof kept === 'string') return this.tell(player, kept, 'system');
    if (kept) {
      log(player.state, 'system', kept.once).once = true;
      return;
    }
    if (social(this, player, meant)) return;
    player.state.log.splice(player.state.log.indexOf(typedLine), 1);
    this.engine(player, meant);
  }

  /** A drag on the tactical grid: the server owns the square it lands on, so the move is saved and sent. */
  moveUnit(player: Player, unitId: string, col: number, row: number): void {
    const { state } = player;
    if (!state.battlefield || !isUnitPlayerControlled(state.battlefield, unitId)) return;
    const others = this.fightersWith(player, state.locationId);
    // Another player walks for themselves; only a recruited helper takes your lead.
    const helper = unitId === PLAYER_UNIT ? undefined : others.find((other) => other.name === unitId && other.bot);
    if (unitId !== PLAYER_UNIT && !helper) return;
    const at = state.battlefield.units[unitId];
    const from = at && { col: at.col, row: at.row };
    // Through `act`, since a free blow at someone leaving can put them down.
    if (!this.act(player, (game) => stepAway(game.world, game.state, unitId, col, row))) {
      this.tell(player, 'You cannot move there.', 'system');
      return;
    }
    // Led out of a monster's reach, a helper takes the same free blow anyone would.
    const board = state.battlefield!;
    if (helper && from) this.act(helper, (game) => leftBehind(game.world, game.state, board, from, { col, row }));
    const theirs = helper?.state.battlefield?.units[PLAYER_UNIT];
    // Their own board keeps what the walk cost, or the next seating would give it back.
    if (theirs) Object.assign(theirs, { col, row, move: board.units[unitId]!.move });
    this.shareField(player, state.locationId, true);
    player.dirty = true;
  }

  /**
   * The player closed the tactical grid. It stays closed until a fight puts it
   * back, so the last square of a fight does not vanish on the killing blow.
   */
  dismissField(player: Player): void {
    const { closed, taken } = this.act(player, (game) => closeBoard(game.world, game.state));
    if (!closed) return;
    if (taken.length > 0) this.tell(player, `You gather up what was left: ${taken.join(', ')}.`, 'system');
    player.dirty = true;
  }

  private engine(player: Player, input: string): void {
    const { state } = player;
    const room = state.locationId;
    const floor = this.floorOf(room);
    const had = mobIdsIn(this.world, { mobs: this.mobs }, room);
    const result = this.act(player, (game) => playTurn(game, input));
    this.describeDeed(player, room, floor, result);
    for (const id of mobIdsIn(this.world, { mobs: this.mobs }, room)) {
      if (had.includes(id) || !this.mobs[id]!.at) continue;
      this.tellRoom(room, `${this.world.mobs[id]!.name} comes to see what the noise is.`, [player]);
      // Where it came from has lost it.
      this.touchAll();
    }
    if (result.did?.action === 'look' && result.execution?.ok && !result.did.target) this.greet(player);
    if (result.meta === 'quit') this.depart(player);
  }

  /** Out of the world at once, with no waiting for the page to come back. */
  private depart(player: Player): void {
    const { send } = player;
    player.send = undefined;
    this.remove(player);
    this.departed?.();
    send?.({ type: 'left' });
  }

  /** Others see what changes the room, and nothing of what someone finds in it. */
  private describeDeed(player: Player, room: LocationId, floor: Map<string, number>, result: TurnResult): void {
    if (!result.did || !result.execution?.ok) return;
    const { action, target } = result.did;
    const verb = SEEN[action];
    const bottle = action === 'drink' && Object.values(this.world.items).some((item) => item.shortName === target);
    if (verb && target && !bottle) this.tellRoom(room, `${player.name} ${verb} the ${target}.`, [player]);
    if (action === 'rest' && player.state.resting) {
      this.tellRoom(room, `${player.name} sits down to rest.`, [player]);
    }

    const now = this.floorOf(room);
    const named = (ids: string[]) =>
      joinList(ids.map((id) => `the ${this.world.items[id]?.shortName ?? id}`));
    const dropped = [...now.keys()].filter((id) => now.get(id)! > (floor.get(id) ?? 0));
    const lifted = [...floor.keys()].filter((id) => (now.get(id) ?? 0) < floor.get(id)!);
    if (dropped.length > 0) this.tellRoom(room, `${player.name} drops ${named(dropped)}.`, [player]);
    if (lifted.length > 0) this.tellRoom(room, `${player.name} picks up ${named(lifted)}.`, [player]);
  }

  private floorOf(room: LocationId): Map<string, number> {
    return new Map((this.ground[room] ?? []).map((entry) => [entry.itemId, entry.qty]));
  }

  /* ----------------------------------------------------------- shared state */

  /** Runs the engine for one player against the shared world. Never nest these. */
  /** Count something only the server sees happen, and pay any achievement it makes. */
  count(player: Player, key: string): void {
    this.act(player, ({ world, state }) => {
      tally(state, key);
      settleCards(world, state);
    });
  }

  private act<T>(player: Player, run: (game: Game) => T): T {
    const { state } = player;
    const from = state.locationId;
    const deaths = state.tally.deaths ?? 0;
    const levelBefore = state.character.level;
    const standing = Object.keys(this.mobs).filter((id) => this.mobs[id]!.alive);
    const health = new Map(standing.map((id) => [id, this.mobs[id]!.hp]));

    state.friends = this.friendsIn(player, from).map((friend) => friend.name);
    state.boardShared = this.inRoom(from).some((other) => other !== player && !other.bot && Boolean(other.state.battlefield));
    this.lend(state);
    const hadBoard = state.battlefield;
    if (hadBoard) {
      this.fields.takeUp(from, hadBoard);
      this.fields.seat(player, this.fightersWith(player, from));
    }
    const { paused, book } = this.records;
    const result = run({ world: this.world, state, keeper: player.keeper, mudCombat: Boolean(player.mudCombat), ...(paused || player.bot ? {} : { records: book }) });
    if (player.bot) this.synthetics.tidy(player);
    this.takeBack(state);
    this.shareField(player, from, hadBoard !== undefined);
    this.touchRoom(from);
    for (const line of state.announce ?? []) this.tellRoom(from, line, [player], undefined, 'others');
    delete state.announce;
    this.handOutAid(player, from);

    // Announce player level-ups across the MUD-wide gossip channel.
    if (!player.bot && state.character.level > levelBefore) {
      const levelNow = state.character.level;
      const gained = levelNow - levelBefore;
      const msg =
        gained > 1
          ? `${player.name} has reached Level ${levelNow} (+${gained} levels)!`
          : `${player.name} has reached Level ${levelNow}!`;
      this.announceGossip(msg);
    }

    // Before anyone joining makes a monster larger.
    const hurt = standing.flatMap((id) => {
      const harm = health.get(id)! - this.mobs[id]!.hp;
      return this.mobs[id]!.alive && harm > 0 ? [[id, harm] as const] : [];
    });
    const slain = standing.filter((id) => !this.mobs[id]!.alive);
    for (const mobId of slain) this.settleKill(player, mobId, from);
    this.joinFights(player);
    for (const [id, harm] of hurt) {
      const dealt = this.fights.get(id)?.dealt;
      dealt?.set(player, (dealt.get(player) ?? 0) + harm);
    }
    if (player.bot) {
      if ((state.tally.deaths ?? 0) > deaths) this.synthetics.fell(this, player, from);
    } else if (state.locationId !== from || (state.tally.deaths ?? 0) > deaths) {
      this.moved(player, from, (state.tally.deaths ?? 0) > deaths);
    }
    return result;
  }

  /** Everyone else who could be drawn into this player's fight: their group here, and whoever here is fighting. */
  private fightersWith(player: Player, room: LocationId): Player[] {
    // A recruited Synthetic Anomaly has a body but no connection, so it is not among the players.
    return this.beingsIn(room).filter(
      (other) => other !== player && (player.party?.has(other) || this.fighting(other)),
    );
  }

  /** After somebody acts: the monsters stay where they went, and every board in the room is brought up to date. */
  private shareField(player: Player, from: LocationId, hadBoard: boolean): void {
    const { state } = player;
    const room = state.locationId;
    const board = state.battlefield;
    if (board) {
      // A board made just now takes the room's monsters as they already stand.
      if (!hadBoard) this.fields.takeUp(room, board);
      const others = this.fightersWith(player, room);
      this.fields.makeRoom(player, others);
      this.fields.putDown(room, board);
    }
    for (const where of new Set([from, room])) {
      for (const each of this.inRoom(where)) {
        if (!each.state.battlefield) continue;
        this.fields.takeUp(where, each.state.battlefield);
        this.fields.seat(each, this.fightersWith(each, where));
        each.dirty = true;
      }
    }
  }

  private friendsIn(player: Player, room: LocationId): Player[] {
    return [...(player.party ?? [])].filter((friend) => friend !== player && friend.state.locationId === room);
  }

  /** What a skill gives the giver's group, to those of them in the room. */
  private handOutAid(giver: Player, room: LocationId): void {
    const gifts = giver.state.aid ?? [];
    delete giver.state.aid;
    if (gifts.length === 0) return;
    const others = this.friendsIn(giver, room);
    const health = ({ state }: Player) => state.character.hp.current / state.character.hp.max;
    for (const gift of gifts) {
      const { harm } = gift;
      if (harm) {
        const guard = others.find((each) => typeof gift.to === 'object' && each.name === gift.to.name);
        if (guard) this.takeFor(guard, giver, harm);
        continue;
      }
      // Nobody can stand in for themselves.
      const pool = gift.guard ? others : [giver, ...others];
      if (pool.length === 0) continue;
      const worst = pool.reduce((low, each) => (health(each) < health(low) ? each : low));
      const { to } = gift;
      const single = typeof to === 'object' ? others.filter((each) => each.name === to.name) : [worst];
      for (const player of to === 'others' ? others : single) {
        const got = receiveAid(player.state, gift, this.fighting(player));
        if (got) this.tell(player, `${player === giver ? 'Your skill' : giver.name} gives you ${got}.`, 'success', 'aid');
        if (to !== 'others' && player !== giver) {
          this.tell(giver, got ? `You give ${player.name} ${got}.` : `${player.name} needs no help just now.`, 'success', 'aid');
        }
        player.dirty = true;
      }
    }
  }

  /** A guard's share of a friend's wound. It leaves them standing, and then they can bear no more. */
  private takeFor(guard: Player, friend: Player, harm: number): void {
    const { hp } = guard.state.character;
    const taken = Math.min(harm, hp.current - 1);
    hp.current -= taken;
    this.tell(guard, `You take ${taken} for ${friend.name}. You have ${hp.current} of ${hp.max}.`, 'harm', 'foe');
    if (hp.current > 1 || !friend.state.fight?.guarded) return;
    delete friend.state.fight.guarded;
    this.tell(friend, `${guard.name} can bear no more for you.`, 'system');
  }

  /** The shared monsters as this player's state should have them. */
  private mobsFor(state: GameState): Record<MobId, MobState> {
    const seen: Record<MobId, MobState> = {};
    for (const [id, mob] of Object.entries(this.mobs)) {
      // Anger is between a monster and each player, so it stays in their own state.
      const angry = mob.alive && state.mobs[id]?.engaged;
      seen[id] = { ...mob, ...(angry ? { engaged: true } : {}) };
    }
    return seen;
  }

  private lend(state: GameState): void {
    state.now = this.clock;
    state.mobs = this.mobsFor(state);
    for (const [id, door] of Object.entries(this.doors)) {
      state.objectStates[id] = { ...state.objectStates[id], ...door };
    }
    for (const room of Object.keys(this.world.locations)) {
      const pile = this.ground[room];
      if (pile?.length) state.ground[room] = pile;
      else delete state.ground[room];
    }
  }

  /**
   * The part of a state a page needs each tick: its room's monsters, objects and
   * ground. The first frame after joining carries everything; after that the
   * page merges this patch into what it already holds.
   */
  private localState(state: GameState): Omit<GameState, 'log'> {
    const room = state.locationId;
    const location = this.world.locations[room];
    const objects = location?.objects ?? [];
    const home = new Set(location?.mobs ?? []);
    const mobs: GameState['mobs'] = {};
    for (const [id, mob] of Object.entries(state.mobs)) {
      if (home.has(id) || mob.at === room) mobs[id] = mob;
    }
    // Whatever the fight or the board points at has to travel with the patch.
    for (const id of [state.combatTarget, ...(state.joining ?? []), ...Object.keys(state.battlefield?.units ?? {})]) {
      if (id && state.mobs[id]) mobs[id] = state.mobs[id];
    }
    // The zone trials count monsters across rooms, so the page needs those too.
    const area = location?.area;
    const watched = [
      ...(area === WASTE_AREA ? wasteMobIds(this.world) : []),
      ...(area === FROSTPEAK_AREA ? frostpeakMobIds(this.world) : []),
      ...(state.wastePurge && !state.wastePurge.cleared ? wasteMobIds(this.world) : []),
      ...(state.frostpeakTrial && state.frostpeakTrial.outcome !== 'saved' ? frostpeakMobIds(this.world) : []),
    ];
    for (const id of watched) if (state.mobs[id]) mobs[id] = state.mobs[id];
    const objectStates: GameState['objectStates'] = {};
    for (const id of objects) {
      const known = state.objectStates[id];
      if (known) objectStates[id] = known;
    }
    const ground: GameState['ground'] = {};
    if (state.ground[room]?.length) ground[room] = state.ground[room];
    for (const id of objects) {
      const key = insideKey(id);
      if (state.ground[key]?.length) ground[key] = state.ground[key];
    }
    const { log: _lines, ...rest } = state;
    return { ...rest, mobs, objectStates, ground };
  }

  private takeBack(state: GameState): void {
    for (const [id, mob] of Object.entries(state.mobs)) {
      const { engaged: _, ...shared } = mob;
      this.mobs[id] = shared;
    }
    for (const id of Object.keys(this.doors)) {
      this.doors[id] = {
        open: state.objectStates[id]?.open === true,
        locked: state.objectStates[id]?.locked === true,
      };
    }
    for (const room of Object.keys(this.world.locations)) {
      const pile = state.ground[room];
      if (pile?.length) this.ground[room] = pile;
      else delete this.ground[room];
    }
  }

  /* ------------------------------------------------------------- what follows */

  private moved(player: Player, from: LocationId, fell: boolean): void {
    const to = player.state.locationId;
    // A journey ends on a beat, not a command, so nothing else tells their page.
    player.dirty = true;
    this.synthetics.follow(this, player.name, to);
    if (fell) {
      this.tellRoom(from, `${player.name} falls.`, [player], undefined, 'death');
      this.tellRoom(to, `${player.name} comes to on the ground, barely alive.`, [player]);
    } else {
      const way = getLocation(this.world, from).exits.find((exit) => exit.to === to)?.label;
      this.tellRoom(from, `${player.name} leaves${way ? ` by the ${way}` : ''}.`, [player]);
      this.tellRoom(to, `${player.name} arrives from ${getLocation(this.world, from).name}.`, [player]);
    }
    this.greet(player);
    if (!fell) this.bringFollowers(player, from);
  }

  /** Those following go the same way, if the same way is open to them. */
  private bringFollowers(leader: Player, from: LocationId): void {
    const to = leader.state.locationId;
    const exit = getLocation(this.world, from).exits.find((each) => each.to === to);
    const dest = exit ? undefined : destinationForRoom(to);
    if (!exit && !dest) return;
    for (const player of this.inRoom(from)) {
      if (player.following !== leader || !player.send || this.fighting(player)) continue;
      if (exit) {
        // They saw where the way was.
        const { discovered } = player.state;
        if (exit.revealedBy && !discovered.includes(exit.revealedBy)) discovered.push(exit.revealedBy);
        this.tell(player, `You follow ${leader.name}.`);
        this.engine(player, `go ${exit.label}`);
      } else if (dest) {
        if (!isDestinationVisited(this.world, player.state, dest)) {
          this.tell(player, `${leader.name} travels to ${dest.title}, which you have not visited yet.`);
          continue;
        }
        this.tell(player, `You travel with ${leader.name} to ${dest.title}.`);
        this.act(player, (game) => {
          game.state.travel = undefined;
          const report = applyEffects([{ type: 'move', to }], game.world, game.state);
          slipIn(game.world, game.state);
          for (const message of report.messages) log(game.state, 'narrative', message);
          for (const message of report.discoveries) log(game.state, 'discovery', message);
          settleCards(game.world, game.state);
        });
      }
    }
  }

  /** Everyone who fought it and is still standing there gets what they would have got alone. */
  private settleKill(killer: Player, mobId: MobId, room: LocationId): void {
    const fought = this.fights.get(mobId)?.fighters ?? new Set<Player>();
    this.fights.delete(mobId);
    this.mobs[mobId] = { hp: 0, alive: false, diedTurn: this.clock };
    const def = this.world.mobs[mobId];
    const name = def?.name ?? mobId;
    if (!killer.bot && (def?.rank === 'boss' || def?.rank === 'mini-boss')) {
      this.announceGossip(`${killer.name} has slain ${name}!`);
    }
    for (const player of this.inRoom(room)) {
      if (player === killer) continue;
      if (fought.has(player)) {
        this.act(player, (game) => shareKill(game, mobId));
        continue;
      }
      this.tell(player, `${killer.name} kills ${lower(name)}.`, undefined, 'kill');
      if (killer.party?.has(player)) this.act(player, (game) => witnessKill(game, mobId));
    }
    this.helpersTake(killer, room);
  }

  /** With more than one thing on the floor, each recruited helper takes the second, after the player's first. */
  private helpersTake(killer: Player, room: LocationId): void {
    const helpers = [...(killer.party ?? [])].filter((each) => each.bot && each !== killer && each.state.locationId === room);
    const pile = this.ground[room];
    if (helpers.length === 0 || !pile) return;
    for (const helper of helpers) {
      const lying = pile.flatMap((entry) => Array<string>(entry.qty).fill(entry.itemId));
      if (lying.length < 2) break;
      const itemId = lying[1]!;
      const entry = pile.find((each) => each.itemId === itemId)!;
      entry.qty -= 1;
      if (entry.qty === 0) pile.splice(pile.indexOf(entry), 1);
      addItem(helper.state.character, itemId);
      const name = this.world.items[itemId]?.name ?? itemId;
      this.tellRoom(room, `${helper.name} takes ${lower(name)}.`);
    }
    if (pile.length === 0) delete this.ground[room];
  }

  private joinFights(player: Player): void {
    for (const { id } of this.angryWith(player)) {
      const fight = this.fights.get(id) ?? { fighters: new Set<Player>(), dealt: new Map<Player, number>() };
      if (fight.fighters.has(player)) continue;
      if (![...this.fights.values()].some((each) => each.fighters.has(player))) {
        player.waiting = this.openingBeats;
        this.tell(player, 'Combat initiated!', 'harm');
      }
      fight.fighters.add(player);
      this.fights.set(id, fight);
      // Those who fall or run still count, so nobody makes it easier by leaving.
      this.resize(id, Math.max(fight.fighters.size, this.mobs[id]!.players ?? 0));
      this.callGroup(player, id);
    }
  }

  /** Makes a monster a match for this many, as wounded as it was. None means the fight is over. */
  private resize(mobId: MobId, players: number): void {
    const def = this.world.mobs[mobId]!;
    const mob = this.mobs[mobId]!;
    if ((mob.players ?? 0) === players) return;
    const was = scaled(def, mob.players).hp;
    if (players > 0) mob.players = players;
    else delete mob.players;
    mob.hp = Math.max(1, Math.round((mob.hp * scaled(def, players).hp) / was));
  }

  private callGroup(player: Player, mobId: MobId): void {
    for (const friend of player.party ?? []) {
      const { state } = friend;
      if (friend === player || !friend.assist || !(friend.send || friend.bot)) continue;
      if (state.locationId !== player.state.locationId || this.fighting(friend)) continue;
      // Their state may be behind the world, so it is brought up to date before it is changed.
      this.lend(state);
      state.mobs[mobId]!.engaged = true;
      state.combat = true;
      state.combatTarget = mobId;
      state.travel = undefined;
      state.sweep = undefined;
      state.resting = undefined;
      this.tell(friend, `You join ${player.name} against the ${this.world.mobs[mobId]!.shortName}.`);
      this.joinFights(friend);
    }
  }

  /** The monsters in the room that have picked this player to swing at. */
  aimingAt(player: Player): MobId[] {
    const here = mobIdsIn(this.world, { mobs: this.mobs }, player.state.locationId);
    return here.filter((id) => this.mobs[id]!.alive && this.fights.get(id) && this.chooseTarget(player.state.locationId, id) === player);
  }

  /** These monsters turn to this player, who is now in the fight with them. */
  takeOver(player: Player, mobIds: MobId[]): void {
    const { state } = player;
    this.lend(state);
    for (const id of mobIds) state.mobs[id]!.engaged = true;
    state.combat = true;
    state.combatTarget = mobIds[0];
    state.travel = undefined;
    state.sweep = undefined;
    state.resting = undefined;
    this.joinFights(player);
    for (const id of mobIds) this.fights.get(id)!.target = player;
  }

  /** Out of every fight at once, without running from it. */
  standDown(player: Player): void {
    const { state } = player;
    for (const mob of Object.values(state.mobs)) delete mob.engaged;
    state.combat = false;
    state.combatTarget = undefined;
    delete state.fight;
    for (const fight of this.fights.values()) {
      fight.fighters.delete(player);
      if (fight.target === player) fight.target = undefined;
    }
  }

  /** Monsters in the room that would swing at this player. */
  private angryWith(player: Player) {
    return hostileMobs(this.world, player.state);
  }

  /** Looks only: the player's state is not touched. */
  fighting(player: Player): boolean {
    return inCombat(this.world, { ...player.state, mobs: this.mobsFor(player.state) });
  }

  /* ----------------------------------------------------------------- one beat */

  /** Changes live combat beat pacing (2500ms or 3000ms) and notifies connected players. */
  setCombatBeatMs(ms: CombatBeatMs): void {
    this.combatBeatMs = ms;
    this.nextCombatAt = Date.now() + ms;
    for (const player of this.players.values()) {
      player.dirty = true;
    }
  }

  /** Runs both a world beat and a combat beat (used directly by synchronous tests). */
  beat(): void {
    this.worldBeat(false);
    this.combatBeat();
    this.keepWorld();
  }

  /** Fast world pulse (1.5s): resting, searching, traveling, wandering, and respawns. */
  worldBeat(runKeep = true): void {
    this.clock += 1;
    for (const player of [...this.players.values()]) {
      // Whatever they are doing, someone with no connection is on the way out.
      if (!player.send) player.lost += 1;
      if (this.fighting(player)) continue;
      if (!player.send && player.lost > LINGER) this.remove(player);
      else if (player.state.travel) this.act(player, travelRound);
      else if (player.state.sweep) this.act(player, searchRound);
      else if (player.state.resting) this.rest(player);
      else this.mend(player);
    }
    for (const each of this.synthetics.roster) {
      if (each.gone > 0 && (each.gone -= 1) === 0) this.touchRoom(each.homeId);
      if (!each.recruitedBy) continue;
      if (!this.fighting(each.body) && mendPlayer(this.world, each.body.state)) {
        this.touchRoom(each.body.state.locationId);
      }
    }
    if (runKeep) this.keepWorld();
  }

  /** Tactical combat pulse (2.5s or 3.0s): all player/synthetic blows and monster swings in sync. */
  combatBeat(): void {
    this.nextCombatAt = Date.now() + this.combatBeatMs;
    const helpers = this.synthetics.roster.filter((each) => each.recruitedBy).map((each) => each.body);
    const fighters = [...this.players.values(), ...helpers];
    const waiting = new Set(fighters.filter((each) => (each.waiting ?? 0) > 0));
    for (const each of waiting) each.waiting! -= 1;
    for (const each of fighters) {
      if (!waiting.has(each) && this.fighting(each)) this.fightOn(each);
    }
    this.mobsSwing(waiting);
  }

  /** One player's blow, and what the others in the room see of it. */
  private fightOn(player: Player): void {
    const room = player.state.locationId;
    this.lend(player.state);
    const before = new Map(mobsHere(this.world, player.state).map((mob) => [mob.id, mob.state.hp]));
    this.act(player, combatRound);
    for (const [id, hp] of before) {
      const mob = this.mobs[id]!;
      if (!mob.alive || mob.hp >= hp) continue;
      const name = this.world.mobs[id]!.shortName;
      this.tellRoom(room, `${player.name} hits the ${name} for ${hp - mob.hp}. It has ${mob.hp} left.`, [player], undefined, 'others');
    }
  }

  /** Every monster in a fight swings once, at one player. */
  private mobsSwing(waiting: Set<Player>): void {
    const aims = new Map<Player, MobId[]>();
    const rooms = new Set([...this.players.values()].map((player) => player.state.locationId));
    for (const room of rooms) {
      for (const mobId of mobIdsIn(this.world, { mobs: this.mobs }, room)) {
        const target = this.turnOn(room, mobId);
        const mob = this.mobs[mobId];
        if (mob) {
          if (target) mob.target = target.name;
          else delete mob.target;
        }
        if (target) aims.set(target, [...(aims.get(target) ?? []), mobId]);
      }
    }
    for (const [player, mobIds] of aims) {
      if (waiting.has(player)) continue;
      const room = player.state.locationId;
      const { current } = player.state.character.hp;
      const deaths = player.state.tally.deaths ?? 0;
      this.act(player, (game) => mobRound(game, mobIds));
      const { hp } = player.state.character;
      // A fall is told when they are carried off.
      if (hp.current >= current || (player.state.tally.deaths ?? 0) > deaths) continue;
      const who = joinList(mobIds.map((id) => this.world.mobs[id]!.name));
      const hit = mobIds.length > 1 ? 'hit' : 'hits';
      this.tellRoom(room, `${who} ${hit} ${player.name} for ${current - hp.current}. ${player.name} has ${hp.current} of ${hp.max}.`, [player], undefined, 'others');
    }
  }

  /** Now and then it leaves whoever it is on for the one who has hurt it most. */
  private turnOn(room: LocationId, mobId: MobId): Player | undefined {
    const target = this.chooseTarget(room, mobId);
    const fight = this.fights.get(mobId);
    if (!target || !fight) return target;
    const harm = (player: Player) => fight.dealt.get(player) ?? 0;
    // Somebody's taunt holds it, whoever has done it more harm.
    const taunter = this.ableToFight(room, mobId, fight).find((each) => {
      const own = each.state.fight;
      return own?.taunts?.[mobId] !== undefined && own.taunts[mobId]! >= own.beat;
    });
    if (taunter) {
      if (taunter !== target) {
        fight.target = taunter;
        this.tell(taunter, `The ${this.world.mobs[mobId]!.shortName} turns on you!`, 'harm');
        this.tellRoom(room, `The ${this.world.mobs[mobId]!.shortName} turns on ${taunter.name}!`, [taunter]);
      }
      return taunter;
    }
    const worst = this.ableToFight(room, mobId, fight).reduce((most, each) => (harm(each) > harm(most) ? each : most), target);
    const def = this.world.mobs[mobId]!;
    if (worst === target || !happens(target.state, TURN_PERCENT[def.rank])) return target;
    fight.target = worst;
    this.tell(worst, `The ${def.shortName} turns on you!`, 'harm');
    this.tellRoom(room, `The ${def.shortName} turns on ${worst.name}!`, [worst]);
    return worst;
  }

  private ableToFight(room: LocationId, mobId: MobId, fight: Fight): Player[] {
    return [...fight.fighters].filter((player) => {
      if (player.state.locationId !== room) return false;
      this.lend(player.state);
      return this.angryWith(player).some((mob) => mob.id === mobId);
    });
  }

  /** It keeps to whoever it is on, and turns to the next in line when they are gone. */
  private chooseTarget(room: LocationId, mobId: MobId): Player | undefined {
    const fight = this.fights.get(mobId);
    if (!fight) return undefined;
    const able = this.ableToFight(room, mobId, fight);
    if (!fight.target || !able.includes(fight.target)) fight.target = able[0];
    return fight.target;
  }

  /** A turn passes for them, as it does alone. The world keeps its own time: `tickWorld` leaves a shared one be. */
  private rest(player: Player): void {
    const { state } = player;
    const { current } = state.character.hp;
    this.lend(state);
    restRound({ world: this.world, state });
    if (state.character.hp.current !== current) player.dirty = true;
  }

  private mend(player: Player): void {
    const { state } = player;
    if (mendPlayer(this.world, state)) player.dirty = true;
  }

  /** Wounds close, the dead return and doors shut, wherever nobody is looking. */
  private keepWorld(): void {
    const rooms = new Set([...this.players.values()].map((player) => player.state.locationId));
    for (const room of Object.values(this.world.locations)) {
      for (const id of room.mobs ?? []) {
        const def = this.world.mobs[id]!;
        const mob = this.mobs[id]!;
        if (mob.alive) {
          // A visitor with nobody left to look at goes home (wandering mobs stay where they roamed).
          if (mob.at && !mob.wandering && !rooms.has(mob.at)) {
            delete mob.at;
            this.touchRoom(room.id);
          }
          if (this.fights.has(id) && this.chooseTarget(mob.at ?? room.id, id)) continue;
          this.fights.delete(id);
          this.resize(id, 0);
          clearStates(mob);
          if (mendMob(def, mob)) this.touchRoom(mob.at ?? room.id);
          continue;
        }
        if (rooms.has(room.id)) continue;
        const wait = def.respawn === false ? LONG_RESPAWN : (def.respawn ?? RESPAWN_TURNS);
        if (this.clock - (mob.diedTurn ?? 0) < wait) continue;
        this.mobs[id] = { hp: def.hp, alive: true, ...(def.dormant ? { dormant: true } : {}) };
      }
    }
    for (const [id, way] of Object.entries(this.doorways)) {
      way.empty = [...way.rooms].some((room) => rooms.has(room)) ? 0 : way.empty + 1;
      if (way.empty === DOOR_RESET) this.doors[id] = this.shutDoor(id);
    }
    const combatRooms = new Set(
      [...this.fights.values()].flatMap((fight) => [...fight.fighters].map((fighter) => fighter.state.locationId)),
    );
    for (const move of wanderStep(this.world, this.mobs, this.clock, 1, combatRooms)) {
      this.touchRoom(move.from);
      this.touchRoom(move.to);
    }
  }

  private shutDoor(id: ObjectId): Door {
    const { open, locked } = initialObjectStates(this.world)[id] ?? {};
    return { open: open === true, locked: locked === true };
  }

  /* ---------------------------------------------------------------- telling */

  inRoom(room: LocationId): Player[] {
    return [...this.players.values()].filter((player) => player.state.locationId === room);
  }

  /** Everyone to be seen in a room: players, and any Synthetic Anomaly. */
  beingsIn(room: LocationId): Player[] {
    return [...this.inRoom(room), ...this.synthetics.activeInRoom(room, this.players.size).map((each) => each.body)];
  }

  /** For choosing a character, playing or not. */
  summaryOf(name: string): CharacterSummary {
    const key = name.toLowerCase();
    const state = this.players.get(key)?.state ?? this.away.get(key)?.save.state;
    return {
      name: shownName(key),
      portrait: portraitOf(state?.character ?? { name }).id,
      level: this.levelOf(name),
      ...(state ? { caste: casteTitle(state.character) } : {}),
      place: (state && this.world.locations[state.locationId]?.name) ?? '',
    };
  }

  /** Of anyone, playing or not. */
  levelOf(name: string): number {
    const key = name.toLowerCase();
    const state = this.players.get(key)?.state ?? this.away.get(key)?.save.state;
    return state?.character.level ?? 1;
  }

  offer(player: Player, offer: Offer): void {
    const others = player.offers.filter((each) => each.kind !== offer.kind || each.from !== offer.from);
    this.setOffers(player, [...others, offer]);
    this.tell(player, `${offer.text} Type accept or decline.`, 'system');
  }

  setOffers(player: Player, offers: Offer[]): void {
    if (offers.at(-1) !== player.offers.at(-1)) player.offerAt = this.clock;
    player.offers = offers;
    player.dirty = true;
  }

  /** ACCEPT and DECLINE answer the newest invitation, or the one named. */
  answer(player: Player, yes: boolean, rest: string): void {
    const word = rest.toLowerCase();
    const offer = [...player.offers]
      .reverse()
      .find((each) => !word || each.kind === word || each.from.toLowerCase() === word);
    if (!offer) return this.tell(player, 'You have nothing to answer.', 'system');
    if (yes && offer.kind === 'trade' && this.clock - player.offerAt < READ_IT) {
      return this.tell(player, `That offer is new. Read it, and accept again in a moment. ${offer.text}`, 'system');
    }
    this.setOffers(player, player.offers.filter((each) => each !== offer));
    if (yes) {
      const trouble = offer.accept();
      if (trouble) this.tell(player, trouble, 'system');
    } else {
      offer.decline();
      this.tell(player, `You turn ${offer.from} down.`, 'system');
    }
    this.touchAll();
  }

  /** Someone playing, by name or by enough of it. Says in words why not. */
  find(word: string, among: Player[] = [...this.players.values()]): Player | string {
    const key = word.toLowerCase();
    const exact = among.find((player) => player.name.toLowerCase() === key);
    if (exact) return exact;
    const close = among.filter((player) => player.name.toLowerCase().startsWith(key));
    if (close.length === 1 && key.length > 1) return close[0]!;
    return close.length > 1
      ? `Do you mean ${close.map((player) => player.name).join(' or ')}?`
      : `Nobody called ${word} is playing.`;
  }

  tell(player: Player, text: string, kind: LogKind = 'narrative', tone?: LogTone): void {
    log(player.state, kind, text, tone);
    player.dirty = true;
  }

  tellRoom(room: LocationId, text: string, except: Player[] = [], kind?: LogKind, tone?: LogTone): void {
    for (const player of this.inRoom(room)) {
      if (!except.includes(player)) this.tell(player, text, kind, tone);
    }
  }

  /** Broadcasts a realm-wide announcement to everyone listening on the gossip channel. */
  announceGossip(text: string, except: Player[] = []): void {
    for (const player of this.players.values()) {
      if (except.includes(player) || player.quiet.includes('gossip')) continue;
      this.tell(player, `[Gossip] ${text}`, 'chat');
    }
  }

  /** Who else is in the room. */
  private greet(player: Player): void {
    const others = this.othersHere(player).map((other) => other.name);
    if (others.length > 0) {
      this.tell(player, `${joinList(others)} ${others.length > 1 ? 'are' : 'is'} here.`);
    }
    for (const line of this.synthetics.describeRoom(player.state.locationId, this.players.size)) {
      this.tell(player, line);
    }
  }

  private othersHere(player: Player): Player[] {
    return this.inRoom(player.state.locationId).filter((other) => other !== player);
  }

  private touchRoom(room: LocationId): void {
    for (const player of this.inRoom(room)) player.dirty = true;
  }

  touchAll(): void {
    for (const player of this.players.values()) player.dirty = true;
  }

  orderRecords(order: RecordsOrder): void {
    if (order === 'reset') this.records.book = emptyRecords();
    else this.records.paused = order === 'pause';
    this.touchAll();
  }

  /** Sends everyone whose screen is out of date what has changed. */
  flush(): void {
    const records = JSON.stringify(this.records);
    // A group watches each other's health.
    for (const player of [...this.players.values()].filter((each) => each.dirty)) {
      for (const friend of player.party ?? []) friend.dirty = true;
    }
    for (const player of this.players.values()) {
      if (!player.dirty || !player.send) continue;
      player.dirty = false;
      player.state.friends = this.friendsIn(player, player.state.locationId).map((friend) => friend.name);
      this.lend(player.state);
      const { log: lines, ...full } = player.state;
      const fresh = player.sent === 0;
      const state = fresh ? full : this.localState(player.state);
      const unsent = lines.filter((entry) => Number(entry.id.slice(4)) > player.sent);
      player.sent = Number(lines.at(-1)?.id.slice(4) ?? player.sent);
      const news = player.records !== records;
      player.records = records;
      player.send({
        type: 'update',
        ...(news ? { records: structuredClone(this.records) } : {}),
        state,
        log: unsent,
        fresh,
        company: {
          here: this.beingsIn(player.state.locationId).filter((other) => other !== player).map((other) => this.neighbour(player, other)),
          ...(player.following ? { following: player.following.name } : {}),
          online: [...this.players.values()].map((other) => other.name),
          roster: [...this.players.values()].map((other) => {
            const g = guildOf(this, other.name)?.name;
            return {
              name: other.name,
              level: other.state.character.level,
              portrait: portraitOf(other.state.character).id,
              caste: casteTitle(other.state.character),
              place: this.world.locations[other.state.locationId]?.name ?? other.state.locationId,
              ...(g ? { guild: g } : {}),
              ...(!other.send ? { away: true } : {}),
            };
          }),
          group: this.groupOf(player),
          offer: player.offers.at(-1)?.text,
          ...(player.keeper ? { keeper: true } : {}),
          combatBeatMs: this.combatBeatMs,
          nextCombatAt: this.nextCombatAt,
          ...this.guildPurse(player),
        },
      });
      for (const entry of lines) {
        if (!entry.once) continue;
        // A copy of the line has gone to the page, and the realm keeps none.
        lines[lines.indexOf(entry)] = { ...entry, once: undefined, text: SHOWN_ONCE };
      }
      // Sent once. The page keeps them until they have been seen.
      delete player.state.newCards;
    }
  }

  /** What the guild's bank holds, for a member standing with the teller. */
  private guildPurse(player: Player): { guild?: GuildPurse } {
    const guild = guildOf(this, player.name);
    if (!guild || !tellerHere(this.world, player.state)) return {};
    const { coins, items } = guildBank(guild);
    return { guild: { name: guild.name, coins, items: items.map((entry) => ({ ...entry })) } };
  }

  /** Someone else in the room, as this viewer finds them. */
  private neighbour(viewer: Player, other: Player): Neighbour {
    const { name, state } = other;
    const foe = this.fighting(other)
      ? hostileMobs(this.world, { ...state, mobs: this.mobsFor(state) }).map((mob) => mob.id)
      : [];
    const target = foe.find((id) => id === state.combatTarget) ?? foe[0];
    const guild = guildOf(this, viewer.name);
    const rank = guild?.members.find((member) => member.name === viewer.name)?.rank;
    return {
      name,
      portrait: portraitOf(state.character).id,
      look: shortLookOf(state.character),
      ...(target ? { foe: target } : {}),
      ...(other.party ? { grouped: true } : {}),
      ...(other.send || other.bot ? {} : { away: true }),
      ...(other.bot ? { synthetic: this.synthetics.of(other)?.recruitedBy ?? true } : {}),
      ...(viewer.ignored.includes(name.toLowerCase()) ? { ignored: true } : {}),
      ...(other.ignored.includes(viewer.name.toLowerCase()) ? { ignores: true } : {}),
      ...(!other.bot && rank && rank !== 'member' && !guildOf(this, name) ? { recruit: true } : {}),
    };
  }

  private groupOf(player: Player): GroupMember[] {
    return [...(player.party ?? [])].map((member) => ({
      name: member.name,
      level: member.state.character.level,
      portrait: portraitOf(member.state.character).id,
      hp: member.state.character.hp,
      leads: member === player.party!.leader,
      near: member.state.locationId === player.state.locationId,
      place: getLocation(this.world, member.state.locationId).name,
    }));
  }

  /* ----------------------------------------------------------------- keeping */

  private saveOf(player: Player): PlayerFile {
    const { state } = player;
    return structuredClone({
      save: toSaveFile({
        ...state,
        log: state.log.slice(-SAVED_LOG).map((entry) => (entry.once ? { ...entry, once: undefined, text: SHOWN_ONCE } : entry)),
      }),
      quiet: player.quiet,
      assist: player.assist,
      ignored: player.ignored,
    });
  }

  toFile(): RealmFile {
    return {
      version: 1,
      clock: this.clock,
      mobs: this.mobs,
      doors: this.doors,
      ground: this.ground,
      players: [...this.away.values(), ...[...this.players.values()].map((player) => this.saveOf(player))],
      guilds: this.guilds,
      records: this.records,
    };
  }

  private restore(file: RealmFile): void {
    if (file.version !== 1) throw new Error(`This realm was saved by another version: ${file.version}`);
    this.clock = file.clock;
    for (const id of Object.keys(this.mobs)) if (file.mobs[id]) this.mobs[id] = file.mobs[id];
    for (const id of Object.keys(this.doors)) if (file.doors[id]) this.doors[id] = file.doors[id];
    this.ground = file.ground;
    this.guilds.push(...(file.guilds ?? []));
    this.records = file.records ?? this.records;
    for (const each of file.players) this.away.set(each.save.state.character.name.toLowerCase(), each);
  }
}

/** "A Ghoul" in the middle of a sentence. */
function lower(name: string): string {
  return name.replace(/^(An?|The) /, (article) => article.toLowerCase());
}
