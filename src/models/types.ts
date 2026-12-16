import type { EffectId, Effects } from '../engine/effects';
/**
 * Core domain types for the game.
 *
 * Everything the engine needs to run a location lives in data. Adding a new
 * room, object or item must not require new code paths.
 */

import type { Alertness, Difficulty } from './difficulty';

export type Keyword = string;
export type ObjectId = string;
export type LocationId = string;
export type ItemId = string;
export type ActionId = string;

export type AttributeId = 'might' | 'precision' | 'agility' | 'endurance' | 'wits' | 'resolve';
export type SkillId =
  | 'athletics'
  | 'lockpicking'
  | 'perception'
  | 'stealth'
  | 'lore'
  | 'disarm'
  | 'haggling'
  | 'firstaid'
  | 'tracking'
  | 'meditation'
  | 'combat';

export type EquipSlot =
  | 'ranged'
  | 'weapon'
  | 'shield'
  | 'head'
  | 'neck'
  | 'body'
  | 'arms'
  | 'hands'
  | 'waist'
  | 'legs'
  | 'feet'
  | 'wrist'
  | 'ring'
  | 'ring2'
  | 'trinket';

/** What a shop sells. The scholar's cards are in engine/deck.ts. */
export interface Shop {
  /** Plain gear for these slots, up to a little above the buyer's level. */
  slots?: EquipSlot[];
  /** Things to eat and drink. Of those that come in strengths, the two nearest the buyer's level. */
  goods?: ItemId[];
  cards?: boolean;
}

/** Something a person knows, told when they are asked about any of the keywords. */
export interface Topic {
  /** On the button, and after ASK SOMEONE ABOUT. */
  name: string;
  keywords: Keyword[];
  says: string;
}

export type StateValue = string | number | boolean;

/** A trap on a container: found by looking, disarmed by hand, sprung by carelessness. */
export interface TrapDefinition {
  /** Prose that gives the trap away on a close look. */
  description: string;
  /** Skill that talks you past it. */
  skill: SkillId;
  difficulty: Difficulty;
  triggerText: string;
  disarmText: string;
  failText: string;
}

/** Per-object mutable state, e.g. `{ locked: true, open: false }`. */
export type ObjectState = Record<string, StateValue>;

export interface GameObject {
  /** Something to be had from it once, by one of these words. */
  find?: { verbs: string[]; text: string; again: string; itemId?: ItemId; qty?: number };
  /** Ringing it is loud. */
  rings?: boolean;
  /** Health a drink from it gives. */
  drinkHeals?: number;
  id: ObjectId;
  /** Display name, e.g. "Wooden Chest". */
  name: string;
  /** Short noun used in generated prose, e.g. "chest". */
  shortName: string;
  /** Exactly two sentences, for GLANCE and for a tapped portrait. Everyone of kind `npc` needs one. */
  shortLook?: string;
  /** The long look. */
  description: string;
  /** All words that can refer to this object, including synonyms. */
  keywords: Keyword[];
  /** Trap guarding this object, if any. */
  trap?: TrapDefinition;
  /** How hard its lock, its climb, its weight or its trail is. Everything that is checked says. */
  difficulty?: Difficulty;
  /** How hard it is to land a telling blow on it, for what can be broken. */
  breakDifficulty?: Difficulty;
  /** How far along the world it is. Its area's, unless it says otherwise. */
  level?: number;
  /** Resting beside it heals this many times as fast. */
  restful?: number;
  /** What they sell. They buy anything with a price. */
  shop?: Shop;
  /** Keeps people's money. */
  teller?: boolean;
  /** Its first opening gives a number card, never a royal one. */
  numberCard?: boolean;
  /** Said when it is first opened. */
  lootNote?: string;
  /** What they say to TALK, and what they can be asked about. */
  greeting?: string;
  topics?: Topic[];
  /** In-world refusals for verbs this object does not support. */
  refusals?: Partial<Record<ActionId, string>>;
  /** Actions this object accepts. Others are rejected with a clear message. */
  actions: ActionId[];
  /** Initial mutable state. */
  state?: ObjectState;
  /** An `npc` is drawn with a portrait, from public/images/people/<id>.jpg. */
  kind?: 'object' | 'feature' | 'npc';
  /** Hidden objects are not listed until discovered. */
  hidden?: boolean;
  /** Cannot be picked up regardless of the TAKE action. */
  fixed?: boolean;
  /** For NPCs and objects that can be attacked. */
  hp?: number;
  /** Item granted by TAKE. Objects without one cannot be taken. */
  itemId?: ItemId;
  /** Optional custom text used when the object is first discovered. */
  discoveryText?: string;
  /** Hidden objects revealed by a specific action on this object. */
  reveals?: Partial<Record<ActionId, ObjectId[]>>;
  /** Items granted when this object is opened. */
  contents?: ItemId[];
  /** Bonus high-chance generated gear rolls granted on first opening (e.g. hidden treasure vaults). */
  richLoot?: { level: number; rolls: number };
  /** Data-driven overrides keyed by action id. */
  responses?: Record<ActionId, string>;
  /** Prose for cutting this object open; only objects with it accept CUT. */
  cutText?: string;
  /** A mob that spills out when this object is cut open. */
  releases?: MobId;
}

export type ArmourKind = 'light' | 'medium' | 'heavy';
export type ShieldSize = 'small' | 'medium' | 'large';

/** How far a weapon reaches across the battlefield grid. */
export type RangeType = 'melee' | 'reach' | 'missile';

/** One extra a piece of gear carries, and the word it lends the name. */
/** What only made gear does: the first seven on a weapon, the rest on armour and shields. */
export type PowerId =
  | 'critical' | 'damage' | 'accuracy' | 'pierce' | 'bleed' | 'burn' | 'stagger' | 'leech'
  | 'critward' | 'thorns' | 'resist' | 'mending' | 'spirit';

export interface ItemTrait {
  power?: PowerId;
  word?: string;
  stat?: AttributeId;
  skill?: SkillId;
  soak?: boolean;
  evasion?: boolean;
}

export interface ItemDefinition {
  /** True for weapons imbued with fire; bypasses Pale One physical resistance. */
  fire?: boolean;
  /** True for weapons of ice: every blow with one is a cold blow. See `weakTo` on a monster. */
  cold?: boolean;
  /** Made gear only: its extras in the order Lore reads them, and its plain name. */
  traits?: ItemTrait[];
  base?: string;
  /** Kept on a partly read copy, so its colour does not give way. */
  rarity?: 'common' | 'rare' | 'legendary';
  id: ItemId;
  name: string;
  shortName: string;
  description: string;
  keywords: Keyword[];
  slot?: EquipSlot;
  /** Hard suit lock: only characters whose caste suit matches can wear it (unless Outcaste-bound). */
  suit?: SuitId;
  /** For equipment: the level that can wear it. Its price and a plain weapon's damage follow. For a draught: the level it is made for. */
  level?: number;
  /** Where it comes from. Shops sell `shop` and `both`. */
  source?: 'shop' | 'drop' | 'both' | 'starter';
  /** Percent added to skills while worn. */
  bonus?: Partial<Record<SkillId, number>>;
  /** Weapon damage, lowest and highest, before criticals. */
  damage?: [number, number];
  /** How far it reaches on the battlefield grid. Weapons are melee unless they say otherwise. */
  rangeType?: RangeType;
  /** Armour is light, medium or heavy, and that with its level and place says what a plain piece gives. */
  kind?: ArmourKind;
  /** A shield is a buckler, a heater or a tower. It takes blows itself. */
  size?: ShieldSize;
  /** Percent off the damage you take, for what is not armour. */
  soak?: number;
  /** Percent off every foe's chance to hit you. */
  evasion?: number;
  /** Percentages, each for one power, while worn. */
  powers?: Partial<Record<PowerId, number>>;
  /** Points added to stats while worn. */
  stats?: Partial<Record<AttributeId, number>>;
  /** Marks a key that opens specific objects. */
  keyFor?: ObjectId[];
  /** Prose shown once the item has been opened, unfolded or unsealed. */
  readText?: string;
  /** Line shown at the moment the item is opened. */
  openText?: string;
  /** What a slain monster leaves: eaten for health, or given up at the temple for experience. */
  miniature?: { level: number; boss: boolean; xp: number; elite?: boolean };
  /** Eaten away from a fight: wounds close this many times as fast, for this many beats of being hurt. */
  food?: { times: number; beats: number };
  /** Drunk at any time. It mends by its `level`, or gives back this much spirit. */
  /** `both` restores health and spirit together, less of each. */
  draught?: { mends: true } | { spirit: number; both?: true };
  /** For a draught: how many drinks one bottle holds (1 if unset). Higher tiers hold more; every drink is as strong. */
  drinks?: number;
  /** What a shop asks for something that is not worn. It gives less. */
  price?: number;
  weight?: number;
  /** What a shop gives for it. Equipment is priced by level instead. */
  value?: number;
  /** Money inside. Taken, it goes straight onto what you have, and the thing itself is gone. */
  coins?: number;
}

export interface Exit {
  to: LocationId;
  /** Direction or phrase, e.g. "north", "up the stairs". */
  label: string;
  keywords: Keyword[];
  description?: string;
  /** Requirement list; all must pass to use the exit. */
  requires?: Requirement[];
  /** Steps anyone can walk: going up or down them is never a check. */
  easy?: boolean;
  /** How hard the climb is, where going this way is one. */
  difficulty?: Difficulty;
  /** A one-way leap across the world: no line on the map, listed after the walking ways. */
  portal?: boolean;
  /** Opens only once the player has been somewhere in the area it leads to. */
  known?: boolean;
  hidden?: boolean;
  /** Hidden exit that appears once this object has been discovered. */
  revealedBy?: ObjectId;
}

/** A place and everything fixed in it. Monsters, equipment and items are named by id. */
export interface Area {
  title: string;
  /** The levels it is for, lowest and highest. */
  levels: [number, number];
  /** How to get there, for HELP and AREAS. Left out, it is not given away. */
  way?: string;
  /** A town or a place for beginners: nothing comes to a noise. */
  sheltered?: boolean;
  /** The ground its fights are fought on. Its rooms may say otherwise. */
  terrain?: TerrainId;
  /** Tutorial and safe zones where mobs never wander in or out. */
  noWander?: boolean;
  /** For its rooms' tasks: locks, climbs, traps. Its monsters have their own. */
  level: number;
  rooms: GameLocation[];
  objects: GameObject[];
}

export type AutoId = 'eat' | 'flee';

export type MobRank = 'training' | 'normal' | 'mini-boss' | 'boss';

export type ArchetypeId = 'brute' | 'skirmisher' | 'hexer' | 'beast' | 'sentinel' | 'horror' | 'marksman';

/** Something a mob does in place of a plain blow, whenever its beat comes round. */
export interface MobSkill {
  name: string;
  /** A state it leaves on the player when it lands, and for how many beats. */
  gives?: EffectId;
  beats?: number;
  /** Spoken, so silence stops it. */
  vocal?: true;
  /** Spirit it costs. */
  cost: number;
  /** Used every this many beats of a fight. */
  every: number;
  /** Damage, as a multiple of a plain blow. */
  power: number;
  /** Percent added to its chance to land. */
  aim?: number;
  /** Share of the damage done that comes back as health. */
  heals?: number;
}

/** A living thing in a room. `makeMob` works out the numbers from level and rank. */
export type Hostility = 'peaceful' | 'wary' | 'hostile';

export interface MobDefinition {
  id: MobId;
  name: string;
  shortName: string;
  keywords: Keyword[];
  /** Exactly two sentences, shown by GLANCE and before the first blow when its portrait is tapped. */
  shortLook: string;
  /** The long look: the whole description, shown by LOOK and EXAMINE. */
  description: string;
  /** Line in the room listing, e.g. "A skeleton stands over an open grave." */
  roomText: string;
  level: number;
  rank: MobRank;
  /** Paid out as this rank, for one that must fight more gently than it pays. */
  prize?: MobRank;
  /** Which of the seven archetypes gives it its armour and type skills; training dummies have none. */
  type?: ArchetypeId;
  /** Percent of weapon damage its hide or armour turns aside. */
  armour?: number;
  attributes: Record<AttributeId, number>;
  skills: MobSkill[];
  hp: number;
  spirit: number;
  damage: [number, number];
  /** Whether it starts fights, and what makes it. `engine/temper.ts` has the rules. */
  hostility: Hostility;
  /** How hard it is to slip past. */
  alertness: Alertness;
  /** Out of sight and out of the fight until something frees it. */
  dormant?: boolean;
  /** Line logged when the mob is freed; falls back to `roomText`. */
  releaseText?: string;
  deathText?: string;
  loot?: ItemId[];
  /** How many times as fast as others its wounds close, for what regrows. */
  regrows?: number;
  /** Turns until it returns after death; `false` means never. */
  respawn?: number | false;
  /** Squares it may cross in one beat of a fight. Derived from its description when missing. */
  move?: number;
  /** High physical/standard damage reduction (55%) that is completely bypassed by fire/burning. */
  fireVulnerable?: boolean;
  /** What hurts it more than it should, and how many times as much. `{ cold: 2 }` takes double from cold. */
  weakTo?: { cold: number };
  /** Living miniboss/guardian IDs whose magic ward blocks 95% of damage against this mob until all are slain. */
  wardedBy?: MobId[];
}

/** The side of the room a unit stands on, and the side the player came in from. */
export type EntrySide = 'north' | 'south' | 'east' | 'west';

/** The ground under a fight, from the ten battlemap plates. */
export type TerrainId =
  | 'hall'
  | 'dungeon'
  | 'cave'
  | 'street'
  | 'forest'
  | 'ruins'
  | 'canyon'
  | 'desert'
  | 'snow'
  | 'water';

export type BattlefieldSide = 'player' | 'monster';

/** One combatant on the battlefield grid. `id` is `player`, or a mob id. */
export interface BattlefieldUnit {
  id: string;
  side: BattlefieldSide;
  col: number;
  row: number;
  /** Squares left to cross this beat. Reset by `refreshBeatBattlefield`. */
  move: number;
  /** Struck down this beat: the square is free, but the token stays to draw the last blow. */
  dying?: boolean;
  /** Another player or helper on the field: their face. */
  portrait?: string;
  /** Theirs too: the share of health and of spirit left, for the bars under the token. */
  health?: number;
  spirit?: number;
}

/**
 * The tactical grid a fight is fought on: 10 columns by 6 rows, with the player
 * against the left wall and the monsters against the right.
 */
export interface BattlefieldState {
  cols: number;
  rows: number;
  /** The ground here, which decides the plate the field is drawn on. */
  terrain?: TerrainId;
  units: Record<string, BattlefieldUnit>;
  /** The beat the movement was last reset for. */
  beat: number;
  /** The fight this board was drawn for is over; it stays up until it is closed or squared. */
  spent?: boolean;
}

export interface MobState {
  hp: number;
  alive: boolean;
  /** Has been struck, so it fights back even if peaceful. */
  engaged?: boolean;
  /** Spirit left, and beats fought. Both start afresh once the player is gone. */
  spirit?: number;
  beats?: number;
  /** States royal skills have put on it, by the last beat they hold. */
  tags?: Record<string, { until: number; stacks: number; blow: number }>;
  /** Name of the special skill this mob will unleash on its next beat, if any. */
  telegraph?: string;
  /** Name of the player this mob is currently swinging at (in multiplayer). */
  target?: string;
  /** The beat it last bled or burned on, so a group does not each make it do so. */
  worn?: number;
  /** Part of a point of health, kept until it makes a whole one. */
  mending?: number;
  /** Part of a point of harm, kept until it makes a whole one. */
  carry?: number;
  /** Turn it was killed on, so the world knows when to bring it back. */
  diedTurn?: number;
  /** Not yet in play: hidden from the room until something frees it. */
  dormant?: boolean;
  /** Where it has gone, when it is not in the room that holds it. */
  at?: LocationId;
  /** True when the mob wandered here on its own rather than being drawn by noise. */
  wandering?: boolean;
  /** On a server, how many players are in the fight with it. Missing when nobody is. */
  players?: number;
  /** One-time Phase-2 rollback trigger for boss encounters like The Orc Chief. */
  phase2RollbackTriggered?: boolean;
  /** Current boss phase (e.g. 2 after Orc Chief's corrupted-packet rollback). */
  phase?: number;
  /** Override look text when a boss swaps loadout/state mid-fight. */
  lookText?: string;
}

export interface GameLocation {
  /** Things the words mention that are worth a look and are no object. */
  details?: { words: string[]; text: string }[];
  /** What is said on climbing a tree here. */
  treeText?: string;
  id: LocationId;
  /** The ground here can be dug, once by each character: what is said, and what turns up. */
  dig?: { text: string; coins?: number; item?: ItemId };
  /** Its area's title, and whether that is a town or a place for beginners. The world fills both in. */
  area?: string;
  sheltered?: boolean;
  /** Tutorial and safe zones where mobs never wander in or out. */
  noWander?: boolean;
  /** Multiplier applied to generated gear drop chances for kills in this room. */
  lootBoost?: number;
  name: string;
  /** Shown on entry. */
  description: string;
  /** Shown on LOOK. Falls back to description. */
  lookText?: string;
  /** Ambient line printed on entry after the description. */
  ambience?: string;
  keywords: Keyword[];
  objects: ObjectId[];
  /** Whoever dies here wakes in this room instead of the world's own, and leaves no corpse. */
  wakeAt?: LocationId;
  /** Mobs that spawn here. */
  mobs?: MobId[];
  exits: Exit[];
  /** Its area's. */
  level?: number;
  /** The levels its area is for, lowest and highest. */
  levels?: [number, number];
  /** Fog-of-war coordinates for the map. */
  map?: { x: number; y: number };
  /** The ground a fight here is fought on. Falls back to its area's. */
  terrain?: TerrainId;
}

export type RequirementKind =
  | 'skill'
  | 'attribute'
  | 'item'
  | 'flag'
  | 'objectState'
  | 'location'
  | 'hp';

export interface Requirement {
  kind: RequirementKind;
  /** Skill id, attribute id, item id, flag name, object id or location id. */
  id: string;
  /** Comparison operator. Defaults per kind. */
  op?: '>=' | '<=' | '==' | '!=' | '>' | '<';
  value?: StateValue;
  /** Optional override for the failure message. */
  message?: string;
}

export type OutcomeTier =
  | 'success'
  | 'failure'
  | 'critical-success'
  | 'critical-failure'
  | 'neutral';

export type Effect =
  | { type: 'setObjectState'; objectId: ObjectId; key: string; value: StateValue }
  | { type: 'setItemState'; itemId: ItemId; key: string; value: StateValue }
  | { type: 'addItem'; itemId: ItemId; qty?: number }
  | { type: 'removeItem'; itemId: ItemId; qty?: number }
  /** A container's own contents, set out the first time it is opened. */
  | { type: 'stockItem'; itemId: ItemId; container: ObjectId }
  /** A number card found as loot: one particular card, not a choice. */
  | { type: 'findCard'; numbersOnly?: boolean; rank?: MobRank }
  /** Something loud has been done, which something may hear. */
  | { type: 'din' }
  /** To and from the floor, or an open container. */
  | { type: 'dropItem'; itemId: ItemId; container?: ObjectId }
  | { type: 'pickUpItem'; itemId: ItemId; container?: ObjectId }
  | { type: 'equip'; itemId: ItemId }
  | { type: 'unequip'; slot: EquipSlot }
  | { type: 'swapWeapons' }
  | { type: 'setFlag'; flag: string; value: StateValue }
  | { type: 'move'; to: LocationId }
  | { type: 'discover'; target: string }
  /** Begin turning over these objects, one per tick. */
  | { type: 'startSweep'; objects: ObjectId[] }
  | { type: 'damage'; amount: number }
  | { type: 'heal'; amount: number }
  | { type: 'awardXp'; amount: number }
  | { type: 'unlockExit'; locationId: LocationId; label: string }
  | { type: 'releaseMob'; mobId: MobId };

export interface ActionOutcome {
  tier: OutcomeTier;
  /** Template text; supports {target}, {character}, {location} placeholders. */
  text: string;
  /** For a line in a fight. */
  tone?: LogTone;
  effects?: Effect[];
  /** Turns this action costs. Defaults to 1; a room sweep costs one per thing searched. */
  turns?: number;
  /** Commands worth offering the player next, as chips above the prompt. */
  hints?: string[];
}

export interface SkillCheck {
  skill: SkillId;
  /** A trap says its own. Otherwise the thing or the way being tried says. */
  difficulty?: Difficulty;
}

export interface ActionDefinition {
  id: ActionId;
  /** Human label, e.g. "Pick Lock". */
  label: string;
  /** Short verbs accepted in terse commands. */
  verbs: string[];
  /** Full phrases for natural-language matching, e.g. "look around". */
  phrases?: string[];
  /** Action needs a target object by default. */
  needsTarget: boolean;
  /** Allowed on any target, even ones that do not list it. */
  universal?: boolean;
  /** Target may instead be a location/direction, e.g. MOVE. */
  allowsLocationTarget?: boolean;
  /** Resolve a skill check before choosing an outcome. */
  check?: SkillCheck;
  /** Per-target check, e.g. a trap's own skill and chance. Overrides `check`. */
  checkFor?: (target: Target | undefined, world: World, state: GameState) => SkillCheck | undefined;
  /** Why this action is uncertain; shown to the player before they try. */
  checkReason?: string;
  /** Gate: all requirements must pass before the action can run. */
  requires?: Requirement[];
  /** Optional dynamic gate for logic that data cannot express. */
  available?: (ctx: ActionContext) => boolean;
  /** Outcomes by tier. `neutral` is the fallback for checks-free actions. */
  outcomes: Partial<Record<OutcomeTier, ActionOutcome>>;
  /** Optional procedural resolver for behaviour data cannot express. */
  resolve?: (ctx: ActionContext) => ActionOutcome;
  /** Optional templating for the default success text when no outcome given. */
  successText?: string;
}

export interface InventoryEntry {
  itemId: ItemId;
  qty: number;
  /** For a draught: drinks left in the one opened bottle of this stack. The others are full. */
  drinks?: number;
  /** Per-copy state, e.g. { open: true } once a letter has been unfolded. */
  state?: Record<string, StateValue>;
  /** Permanently bound to a single owner via jokerbind (personal vault or destroy only). */
  outcasteBound?: boolean;
  boundOwner?: string;
}

export interface ActiveEffect {
  id: string;
  name: string;
  description: string;
  /** Turns remaining; `null` means permanent until removed. */
  remaining: number | null;
  modifiers?: {
    attributes?: Partial<Record<AttributeId, number>>;
    skills?: Partial<Record<SkillId, number>>;
  };
}

export interface Character {
  name: string;
  /** Combat skills bought with level unlocks: the highest tier of each. */
  /** The most spirit, worked out whenever gear, stats or level change. */
  spiritMax?: number;
  /** Gear somebody was paid to identify. Known in full for good, whatever the Lore. */
  identified?: ItemId[];
  /** Quests already paid for. */
  questsDone?: string[];
  /** When First Aid was last used. */
  aidedAt?: number;
  arts?: Partial<Record<string, number>>;
  /** Unlocks given up for stat points. */
  traded?: number;
  /** Which of `PORTRAITS` was chosen. Read it through `portraitOf`. */
  portrait?: string;
  attributes: Record<AttributeId, number>;
  skills: Record<SkillId, number>;
  /** Things put away with a teller. */
  vault?: InventoryEntry[];
  /** Share of what a held shield can take that has been used up, from 0 to 1. */
  shieldUsed?: number;
  /** Skill points spent in each skill. Each is worth two percent. */
  training?: Partial<Record<SkillId, number>>;
  hp: { current: number; max: number };
  inventory: InventoryEntry[];
  equipment: Record<EquipSlot, ItemId | null>;
  /** Set when the ranged weapon is in hand. The weapon and shield then do nothing, and otherwise it does nothing. */
  readied?: 'ranged';
  effects: ActiveEffect[];
  xp: number;
  level: number;
  /** Number cards in play, e.g. "7 of spades". They raise stats, never skill. */
  cards: string[];
  /** Royal cards slotted: at most one king, one queen and one jack. Until locked, each is only a preview. */
  slots?: string[];
  /** Those of the slotted cards that are locked in place. Only these do anything. */
  locked?: string[];
  /** Unlocks spent. Levels give them: `unlocksLeft`. */
  unlocksUsed?: number;
  /** Which of its two Aspects each royal card has been given: 0 or 1. */
  aspects?: Record<string, number>;
  /** Part of a point of health, kept until it makes a whole one. */
  mending?: number;
  /** Spirit left in this fight. Full, and not recorded, outside one. */
  spirit?: number;
  /** Money put away with a teller. */
  bank?: number;
  /** What was last eaten, and how many more beats of healing are in it. */
  fed?: { times: number; beats: number };
}

export type SuitId = 'clubs' | 'spades' | 'diamonds' | 'hearts';

/** Something worth a number card, open to anyone of this level or higher. */
export interface AchievementDefinition {
  id: string;
  name: string;
  level: number;
  /** Shown until it is done. */
  hint: string;
  done: (state: GameState, world: World) => boolean;
  /** How far along, and the goal, for things that are counted. */
  progress?: (state: GameState, world: World) => [number, number];
  /** Stays out of sight until this one is done. */
  after?: string;
  /** Always given, whatever the level has already had. It pays its card and no experience. */
  sure?: boolean;
}

export type LogKind =
  | 'player'
  | 'narrative'
  | 'location'
  | 'success'
  | 'failure'
  /** The player was hurt. */
  | 'harm'
  | 'system'
  | 'discovery'
  /** Something another player said, or the player said to others. */
  | 'chat';

/** Whose blow a line is about, so that the combat window can colour it as older MUDs do. */
export type LogTone = 'you' | 'foe' | 'others' | 'miss' | 'skill' | 'aid' | 'kill' | 'death' | 'crit' | 'foecrit' | 'foeskill';

export interface LogEntry {
  id: string;
  kind: LogKind;
  text: string;
  turn: number;
  at: number;
  /** Written while a fight was running, so it belongs in the combat scroll. */
  combat?: boolean;
  /** Said by the guide, on its own channel. */
  guide?: boolean;
  tone?: LogTone;
  /** Sent to the page once and never saved, such as a temporary password. */
  once?: boolean;
}

export interface GameState {
  version: number;
  /** Fixes every chance in this game, so it can be replayed. */
  seed: number;
  /** Chances taken so far. */
  draws: number;
  turn: number;
  character: Character;
  locationId: LocationId;
  /** The side of the room the player last walked in from, which a fight starts from. */
  arrivedFrom?: EntrySide;
  /** Mutable object state keyed by object id. */
  objectStates: Record<ObjectId, ObjectState>;
  /** Mutable mob state keyed by mob id. */
  mobs: Record<MobId, MobState>;
  /** Items lying loose, by room, or by `insideKey` for what is in a container. */
  ground: Record<string, InventoryEntry[]>;
  /** A fight is running here; it lasts until the room is cleared or you leave. */
  combat?: boolean;
  /** The mob your blows are aimed at. */
  combatTarget?: MobId;
  /** Stealth stance is toggled on: attempts to enter rooms unseen. */
  stealth?: boolean;
  /** The room whose monsters have not noticed you come in. */
  unseen?: LocationId;
  /** Monsters about to join the fight. They take a beat about it. */
  joining?: MobId[];
  /** Blows struck at things lately, for who might hear. `when` is a turn, or a server's beat. */
  din?: { room: LocationId; blows: number; when: number };
  /** Rooms this character has dug in, so each gives up its find once. */
  dug?: LocationId[];
  flags: Record<string, StateValue>;
  visited: LocationId[];
  discovered: string[];
  /** Ids of achievements done, each worth one number card. */
  achievements: string[];
  /** Counts kept for the life of the character: kills, corpses recovered. */
  tally: Record<string, number>;
  /** The deck: cards won or bought, until the player uses or slots them. */
  heldCards?: string[];
  /** Cards the player wants, held or not. They cannot be dropped or sold. */
  flagged?: string[];
  /** Cards won and not yet shown. */
  newCards?: string[];
  /** Cards sold to the scholar at this level, so they are not offered straight back. */
  sold?: { level: number; cards: string[] };
  /** What this character was the first of all to do. */
  firsts: string[];
  /** The room your body lies in, until you go back for it. */
  corpse?: LocationId;
  /** Active timed purge state for The Waste (hunt down all corrupted chimeras before the sector resets). */
  wastePurge?: {
    deadline: number;
    limit: number;
    total: number;
    cleared?: boolean;
    attempts: number;
  };
  /** Active timed hostage-rescue trial for Frostpeak Citadel (reach & slay Jarl-King Thrym before the prisoner is executed). */
  frostpeakTrial?: {
    deadline: number;
    limit: number;
    outcome?: 'saved' | 'failed';
    attempts: number;
  };
  /** Active 5-wave level-scaled gauntlet in the Midgaard Arena (no rest between waves). */
  arena?: {
    wave: number;
    totalWaves: number;
    baseLevel: number;
    active: boolean;
    wins: number;
  };
  /** Things already done, as "action:object", so they stop being suggested. */
  tried?: string[];
  /** Percent of health at which each happens by itself in a fight. Missing means never. */
  auto?: Partial<Record<AutoId, number>>;
  /** The next beat goes on this, not a plain blow: `wounds`, a miniature to eat, a draught to drink, or `skill:` and a name. */
  healing?: string;
  /** Whom the planned skill is to help, if a name was given. */
  aidTo?: string;
  /** Names of the others in the player's group who are in the room. The server keeps it. */
  friends?: string[];
  /** A server owns the clock: it heals, moves the monsters and brings them back. */
  shared?: boolean;
  /** Skills just used, for the others in the room. The server empties it. */
  announce?: string[];
  /** Somebody else here still has their battlefield open, so its loot is not all yours yet. The server keeps it. */
  boardShared?: boolean;
  /** Sitting down until healed or disturbed. */
  resting?: boolean;
  /** Resting for spirit alone, which comes back much faster and health not at all. */
  meditating?: boolean;
  /** Fast-traveling to another area over several beats. */
  travel?: { to: LocationId; beats: number; place: string };
  /** What royal skills have running in this fight. */
  fight?: {
    beat: number;
    /** Damage the shield can still take. */
    ward: number;
    /** Last beat of taking less damage. */
    bolstered: number;
    /** How much of it: less from the player's own hearts. Missing means all. */
    bolsterShare?: number;
    vengeance: number;
    /** The beat each skill can be used after. */
    ready: Record<string, number>;
    /** The beat any skill can be used after. */
    rested?: number;
    dodge?: boolean;
    /** Percent taken off harm while behind a shield, and until which beat. */
    turtle?: { block: number; until: number };
    /** Foes made to come for this player, and the last beat it holds. */
    taunts?: Partial<Record<MobId, number>>;
    /** States monsters have left on the player. */
    effects?: Effects;
    /** What else happens when that next blow is turned aside. */
    aside?: { quick?: boolean };
    reflect?: number;
    /** What a brace does besides, until it ends. */
    brace?: { sunder?: boolean; cash?: boolean };
    /** A friend who takes this share of the damage done to the player, up to this beat. */
    guarded?: { by: string; share: number; until: number };
    /** Last beat on which fleeing is easier. */
    slip?: number;
    /** The beat on which each side last had a free blow at someone leaving. */
    chances?: Record<string, number>;
    lingering?: { skill: string; until: number; to?: string };
    /** Parts of a point of damage done and taken, kept until they make a whole one. */
    parts?: { done: number; taken: number };
  };
  /** On a server, its own beat, so that states on a monster last as long for everyone. */
  now?: number;
  /** What a skill gives the rest of the group, until the server hands it out. */
  aid?: Aid[];
  /** The tactical grid this fight is fought on. Cleared when the fight ends. */
  battlefield?: BattlefieldState;
  /** The first steps are shown unless they have been sent away. */
  guide?: 'off';
  /** A room search under way: what is still to be turned over. */
  sweep?: ObjectId[];
  /** Last thing the player named, so "it" and "them" have a referent. */
  lastTarget?: TargetRef;
  log: LogEntry[];
  gameOver: boolean;
}

export type MobId = string;

/** Nothing on the one who gets it makes an amount larger. */
export interface Aid {
  from: string;
  /** Everyone else in the group here, only whoever is worst hurt, the giver included, or one by name. */
  to: 'others' | 'worst' | { name: string };
  /** The share the giver gets, if it comes to them, and the share anyone else does. */
  own?: number;
  share?: number;
  /** The giver will take this share of the damage done to whoever gets it. */
  guard?: number;
  /** Damage the giver was spared, for the friend who is guarding them. */
  harm?: number;
  heal?: number;
  ward?: number;
  bolster?: number;
  spirit?: number;
}

export type TargetKind = 'object' | 'location' | 'exit' | 'item' | 'mob';

/** Anything the player can name: an object, exit, room or carried item. */
export interface Matchable {
  id: string;
  name: string;
  shortName?: string;
  /** What the player calls this one of their own things, such as "halberd 2". */
  label?: string;
  keywords: string[];
  kind: TargetKind;
}

export interface TargetRef {
  type: 'object' | 'exit' | 'location' | 'item' | 'mob';
  /** Object id, exit label, location id, or item id. */
  id: string;
  /** For exits: the owning location. For items: set when lying in that room. */
  locationId?: LocationId;
  /** For items: the open container in that room they are lying in. */
  container?: ObjectId;
}

export interface Target extends Matchable {
  /** Short noun used in generated prose, e.g. "chest". */
  shortName: string;
  ref: TargetRef;
}

/** Everything a resolver needs to know about the current moment. */
export interface ActionContext {
  world: World;
  state: GameState;
  action: ActionDefinition;
  /** Resolved entity, if the command targeted one. */
  target?: Target;
  /** Set for "all": GET ALL CHEST, DROP ALL, WEAR ALL. */
  all?: boolean;
  /** Raw word the player used for the target. */
  targetWord?: string;
  /** Direction/location phrase, if any. */
  direction?: string;
  /** Instrument/second target, e.g. "unlock chest with key". */
  instrument?: string;
  /** Resolved instrument, when the interpreter could make sense of it. */
  instrumentTarget?: Target;
  /** How the attempt went, when the action has a check. */
  check?: { chance: number; tier: OutcomeTier };
}

export interface World {
  locations: Record<LocationId, GameLocation>;
  objects: Record<ObjectId, GameObject>;
  items: Record<ItemId, ItemDefinition>;
  mobs: Record<MobId, MobDefinition>;
  actions: Record<ActionId, ActionDefinition>;
  achievements: AchievementDefinition[];
  /** Location the player starts in. */
  startLocation: LocationId;
  /** Where a new character wakes, if that is not where everyone else begins. */
  arrival?: LocationId;
  /** Items the character begins with. */
  startingItems?: ItemId[];
}
