import { ARTS, ART_IDS, type ArtId } from '../data/combatSkills';
import { artNamed } from './artFight';
import { TRAINABLE } from '../models/character';
import { ODD_VERBS, wordCommand, type WordVerb } from './commands';
import { mentionOf, treeToClimb } from './around';
import type { BankVerb } from './bank';
import type { CardVerb } from './deck';
import type { TradeVerb } from './shop';
import { ACTIVE_SKILLS } from '../data/skills';
import { skillNamed } from './royalFight';
import { ATTRIBUTES } from '../models/stats';
import type { AttributeId, SkillId, AutoId,
  ActionDefinition,
  Exit,
  GameState,
  Target,
  World,
} from '../models/types';
import {
  exitDirection,
  getLocation,
  isVerticalExit,
  visibleExits,
  verbsOf,
} from '../models/world';
import { joinList } from './describe';
import { matchAbbreviatedAction, matchAction } from './actions';
import {
  normalizePhrase,
  resolveTarget,
  stripLeadingArticles,
  suggestKeywords,
  tokenize,
} from './keywords';
import type { TargetResolution } from './keywords';
import { shortLook } from './looks';
import { collectTargets } from './targets';

export type MetaCommand =
  | 'help'
  | 'credits'
  | 'inventory'
  | 'equipment'
  | 'character'
  | 'skills'
  | 'cards'
  | 'deck'
  | 'royals'
  | 'list'
  | 'exits'
  | 'scan'
  | 'map'
  | 'travel'
  | 'save'
  | 'quit'
  | 'camp';

export type ParseErrorCode =
  | 'empty'
  | 'unknown-command'
  | 'missing-target'
  | 'unknown-target'
  | 'ambiguous-target'
  | 'unsupported-action';

export interface ParsedRequest {
  action: ActionDefinition;
  target?: Target;
  direction?: string;
  instrument?: string;
  instrumentTarget?: Target;
  /** The player said "all": GET ALL, GET ALL CHEST, DROP ALL. */
  all?: boolean;
}

export type ParseResult =
  | { kind: 'action'; request: ParsedRequest; raw: string }
  | { kind: 'meta'; command: MetaCommand; raw: string }
  | { kind: 'skill'; name: string; who?: string; raw: string }
  /** Which foe the next blows are for. It takes no time. */
  | { kind: 'aim'; target: Target; raw: string }
  /** A short look at someone here. Without a target it is at yourself, short or long. */
  | { kind: 'glance'; target?: Target; long?: boolean; raw: string }
  | { kind: 'aspect'; name: string; raw: string }
  | { kind: 'card'; verb: CardVerb; card: string; raw: string }
  | { kind: 'auto'; id: AutoId; percent: number; raw: string }
  | { kind: 'trade'; verb: TradeVerb; words: string; raw: string }
  | { kind: 'bank'; verb: BankVerb; words: string; raw: string }
  | { kind: 'help'; about: string; raw: string }
  | { kind: 'word'; verb: WordVerb; rest: string; raw: string }
  | { kind: 'guide'; setting?: string; raw: string }
  | { kind: 'quests'; claim: boolean; raw: string }
  | { kind: 'talk'; who: string; about?: string; raw: string }
  | { kind: 'train'; id?: AttributeId | SkillId; points: number; raw: string }
  | { kind: 'learn'; id?: ArtId; trade?: true; raw: string }
  | { kind: 'art'; id: ArtId; who?: string; raw: string }
  | { kind: 'travel'; place: string; raw: string }
  | {
      kind: 'error';
      code: ParseErrorCode;
      message: string;
      suggestions?: string[];
      candidates?: Target[];
      raw: string;
    };

/** "mending tide on boris", or only "mending tide boris" for someone who is there. */
function aidedSkill(spoken: string, state: GameState): { name: string; who: string } | undefined {
  const skill = ACTIVE_SKILLS.find((each) => spoken.startsWith(`${each.name.toLowerCase()} `));
  if (!skill) return undefined;
  const [, on, who] = /^(on |for )?(.+)$/.exec(spoken.slice(skill.name.length + 1))!;
  const known = /^(?:me|myself|self)$/.test(who!) || state.friends?.some((name) => name.toLowerCase().startsWith(who!));
  return on || known ? { name: skill.name, who: who! } : undefined;
}

const CARD_VERBS: Record<string, CardVerb> = {
  use: 'use',
  play: 'use',
  slot: 'use',
  unslot: 'unslot',
  lock: 'lock',
  unlock: 'unlock',
  flag: 'flag',
  want: 'flag',
  unflag: 'unflag',
  buy: 'buy',
  sell: 'sell',
  trade: 'trade',
  swap: 'trade',
  exchange: 'trade',
  drop: 'drop',
  discard: 'drop',
};
const CARD_COMMAND =
  /^(use|play|slot|unslot|lock|unlock|flag|want|unflag|buy|sell|trade|swap|exchange|drop|discard) (?:for )?(?:the )?((?:10|[2-9]|jack|queen|king) of (?:clubs|spades|diamonds|hearts))$/;
/** Anything else a shop deals in. */
const TRADE = /^(buy|purchase|sell|value|appraise|identify) (?:(?:the|an?|my) )?(.+)$/;
const TRADE_VERBS: Record<string, TradeVerb> = { purchase: 'buy', appraise: 'value' };
const BANK = /^(deposit|withdraw|balance)(?: (.+))?$/;
const HELP = /^(?:help|\?) (?:(?:with|about|on) )?(?:the )?(.+)$/;
const GUIDE = /^guide(?: (.+))?$/;
const TRAVEL = /^(?:travel|fast[- ]travel)(?: (?:to )?(.+))?$/;
const TALK = /^(?:talk|speak|chat|greet|hail)(?: (?:to|with))?(?: (?:the )?(.+?))?(?: about (?:the )?(.+))?$/;
const ASK = /^ask (?:the )?(.+?)(?: (?:about|for) (?:the )?(.+))?$/;
/** "put miniatures in the box", "drop all miniatures", "put goose miniature in box". */
const INTO_BOX =
  /^(?:put|drop|place|insert|stow|give) (.*\b(?:miniatures?|minis?))(?: (?:(?:on|onto) (?:the )?altar|(?:in|into|inside) (?:the )?(?:offering )?box|to (?:the |mother )?(?:ashlin|priest|altar|box)))?$/;

const GLANCE = /^gl(?:a|an|anc|ance)?(?:$| (?:at |over )?(?:the )?(.+)$)/;
const LOOK_AT_SELF = /^(?:l|look|x|exa|examine) (?:at )?(?:me|myself|self)$/;

const META_WORDS: Record<string, MetaCommand> = {
  help: 'help',
  '?': 'help',
  commands: 'help',
  inventory: 'inventory',
  inv: 'inventory',
  i: 'inventory',
  bag: 'inventory',
  pack: 'inventory',
  character: 'character',
  equipment: 'equipment',
  eq: 'equipment',
  gear: 'equipment',
  score: 'character',
  stats: 'character',
  sheet: 'character',
  skills: 'skills',
  credits: 'credits',
  cards: 'cards',
  album: 'cards',
  deck: 'deck',
  royals: 'royals',
  'royal cards': 'royals',
  combinations: 'royals',
  list: 'list',
  browse: 'list',
  achievements: 'cards',
  exits: 'exits',
  scan: 'scan',
  map: 'map',
  where: 'map',
  journal: 'map',
  save: 'save',
  quit: 'quit',
  logout: 'quit',
  'log out': 'quit',
  camp: 'camp',
  'recall and quit': 'camp',
  'recall and log out': 'camp',
};

/**
 * Shorthands most MUDs share. Only the first word is expanded, so "x armor" works
 * while a word inside an object name is left alone. Three letters or more of any
 * command also work, through `matchMeta` and `matchAbbreviatedAction`.
 */
const ABBREVIATIONS: Record<string, string> = {
  i: 'inventory',
  l: 'look',
  x: 'examine',
  ex: 'examine',
  exam: 'examine',
  u: 'up',
  d: 'down',
  n: 'north',
  s: 'south',
  e: 'east',
  w: 'west',
  ne: 'northeast',
  nw: 'northwest',
  se: 'southeast',
  sw: 'southwest',
  lo: 'look',
  g: 'get',
  ge: 'get',
  k: 'kill',
  o: 'open',
  op: 'open',
  cl: 'close',
  un: 'unlock',
  dr: 'drop',
  p: 'put',
  we: 'wear',
  wi: 'wield',
  f: 'flee',
  fl: 'flee',
  sc: 'score',
  sk: 'skills',
  ca: 'cards',
  r: 'rest',
  h: 'heal',
  he: 'heal',
  att: 'attack',
  atk: 'attack',
  con: 'consider',
  rec: 'recall',
  q: 'drink',
  quaff: 'drink',
  rem: 'remove',
  oa: 'offer all',
};

const COMPASS = new Set([
  'north', 'south', 'east', 'west', 'up', 'down',
  'northeast', 'northwest', 'southeast', 'southwest',
]);

const PRONOUNS = new Set(['it', 'them', 'that', 'this', 'those']);
const ALL_WORDS = new Set(['all', 'everything', 'anything']);

function expandAbbreviation(text: string): string {
  const [head, ...rest] = text.split(/\s+/);
  // "i want to" is the player talking, not an inventory check.
  if (head?.toLowerCase() === 'i' && rest.length > 0) return text;
  const expanded = head ? ABBREVIATIONS[head.toLowerCase()] : undefined;
  return expanded ? [expanded, ...rest].join(' ') : text;
}

/** "equ", "sco": the start of a one-word command about yourself. */
function matchMeta(word: string): MetaCommand | undefined {
  if (word.length < 3 || word.includes(' ')) return undefined;
  const name = Object.keys(META_WORDS).find((candidate) => candidate.startsWith(word));
  const meant = name ? META_WORDS[name] : undefined;
  // Leaving is never guessed from the start of a word.
  return meant === 'quit' || meant === 'camp' ? undefined : meant;
}

/** Verbs that take ALL. */
const BULK_ACTIONS = new Set(['take', 'drop', 'put', 'wear', 'remove', 'offer', 'eat']);
/** Which one does not matter, so EAT MINIATURE never has to ask. */
const ANY_MINIATURE = /^(?:(?:my|the|a) )?(?:all )?(?:miniatures?|minis?)$/i;

/** The place named in "all from the chest"; empty for a bare ALL. */
function splitAll(text: string): string | undefined {
  const [head = '', ...tail] = text.split(/\s+/);
  if (!ALL_WORDS.has(head.toLowerCase())) return undefined;
  return stripLeadingArticles(
    tail.join(' ').replace(/^(?:out of|from|into|inside|in|on)\s+/i, ''),
  );
}

/** "locket chest": one thing out of an open container, the way MUDs write it. */
function splitContained(text: string, targets: Target[]): string | undefined {
  const words = text.split(/\s+/);
  for (let i = words.length - 1; i >= 1; i -= 1) {
    const place = resolveTarget(
      words.slice(i).join(' '),
      targets.filter((target) => target.ref.type === 'object'),
    );
    if (place.status !== 'match') continue;
    const head = words.slice(0, i).join(' ');
    const inside = targets.filter((target) => target.ref.container === place.target.id);
    if (resolveTarget(head, inside).status !== 'none') return head;
  }
  return undefined;
}

function lastNamedTarget(state: GameState, targets: Target[]): Target | undefined {
  const ref = state.lastTarget;
  if (!ref) return undefined;
  return targets.find((target) => target.ref.type === ref.type && target.ref.id === ref.id);
}

/** Splits "brass key strongbox" into a carried item and a thing in the room. */
function splitItemAndTarget(
  text: string,
  targets: Target[],
): { item: string; target: string } | undefined {
  const words = text.split(/\s+/);
  for (let i = words.length - 1; i >= 1; i -= 1) {
    const head = words.slice(0, i).join(' ');
    const tail = words.slice(i).join(' ');
    const headResolution = resolveTarget(head, targets);
    const tailResolution = resolveTarget(tail, targets);
    // An ambiguous head ("key" with two keys in the pack) is still a head; the
    // player gets the usual "which do you mean" instead of a nonsense target.
    const headIsItem =
      (headResolution.status === 'match' && headResolution.target.ref.type === 'item') ||
      (headResolution.status === 'ambiguous' &&
        headResolution.candidates.every((candidate) => candidate.ref.type === 'item'));
    if (
      headIsItem &&
      tailResolution.status === 'match' &&
      tailResolution.target.ref.type !== 'item'
    ) {
      return { item: head, target: tail };
    }
  }
  return undefined;
}

/**
 * "use" names no action of its own: it is read against what the player is
 * holding and what they are standing in front of. "use brass key strongbox"
 * becomes "unlock strongbox with brass key"; "use chest" becomes "open chest".
 */
function rewriteUse(
  text: string,
  world: World,
  state: GameState,
  targets: Target[],
): string | undefined {
  const match = text.match(/^(?:use|utilise|utilize|apply|operate)\s+(.+)$/i);
  if (!match) return undefined;

  const rest = (match[1] ?? '').trim();
  let itemWord: string | undefined;
  let targetWord = rest;

  const withPreposition = rest.match(/^(.*?)\s+(?:on|with|in|into|to|against)\s+(.+)$/i);
  if (withPreposition) {
    itemWord = (withPreposition[1] ?? '').trim();
    targetWord = (withPreposition[2] ?? '').trim();
  } else {
    const split = splitItemAndTarget(rest, targets);
    if (split) {
      itemWord = split.item;
      targetWord = split.target;
    }
  }

  const resolution = resolveTarget(targetWord, targets);
  if (resolution.status !== 'match') {
    return itemWord ? `examine ${itemWord}` : undefined;
  }

  const target = resolution.target;
  const object = target.ref.type === 'object' ? world.objects[target.ref.id] : undefined;
  const locked = object ? state.objectStates[object.id]?.locked === true : false;

  if (itemWord && locked) return `unlock ${targetWord} with ${itemWord}`;
  if (object?.actions.includes('open')) return `open ${targetWord}`;
  return `examine ${targetWord}`;
}

const DIRECTION_WORDS = new Set([
  'north', 'south', 'east', 'west', 'up', 'down', 'in', 'out', 'inside', 'outside',
  'northeast', 'northwest', 'southeast', 'southwest', 'n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw',
  'back',
]);

/**
 * Manner adverbs carry no game meaning and would otherwise be read as the
 * target ("follow the footprints carefully" -> "carefully").
 */
const FILLER_WORDS =
  /\b(?:carefully|slowly|quietly|gently|quickly|cautiously|closely|softly|loudly|patiently|again)\b/gi;

/** Strips conversational padding and maps idioms onto canonical commands. */
export function rewriteNaturalLanguage(input: string): string {
  let text = input.trim().replace(/[.!?]+$/g, '').trim();

  const prefixes: RegExp[] = [
    /^i (?:want|would like|'d like|wish) to /i,
    /^i (?:want|would like|'d like|wish) (?:a|an|the) /i,
    /^(?:can|could|may|would) (?:i|you) /i,
    /^(?:please|kindly) /i,
    /^let me /i,
    /^i (?:will|'ll|shall|am going to|am gonna) /i,
    /^(?:try|attempt) to /i,
    /^i (?:am |'m )?(?:going to )?/i,
  ];

  let changed = true;
  while (changed) {
    changed = false;
    for (const prefix of prefixes) {
      const next = text.replace(prefix, '');
      if (next !== text && next.trim().length > 0) {
        text = next.trim();
        changed = true;
      }
    }
  }

  text = text
    .replace(FILLER_WORDS, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const idioms: { pattern: RegExp; build: (match: RegExpMatchArray) => string }[] = [
    {
      pattern: /^(?:what(?:'s| is)|whats) (?:inside|in|within) (?:of )?(.+)$/i,
      build: (match) => `search ${match[1] ?? ''}`,
    },
    {
      pattern: /^(?:see|check|find out|find) what(?:'s| is|s)? (?:inside|in) (?:of )?(.+)$/i,
      build: (match) => `search ${match[1] ?? ''}`,
    },
    {
      pattern: /^(?:look|search|reach|dig) (?:inside|in|into|within) (?:of )?(.+)$/i,
      build: (match) => `search ${match[1] ?? ''}`,
    },
    {
      pattern: /^is there (?:anything|any\w*|something) (?:in|inside|on|under|near) (?:the )?(.+)$/i,
      build: (match) => `search ${match[1] ?? ''}`,
    },
    {
      pattern: /^put (?:the )?(.+?) down$/i,
      build: (match) => `drop ${match[1] ?? ''}`,
    },
    {
      pattern: /^(?:look|search|check|peer) (?:under|behind|beneath|on top of|inside|in) (?:the )?(.+)$/i,
      build: (match) => `examine ${match[1] ?? ''}`,
    },
    {
      pattern: /^where (?:am i|are we)$/i,
      build: () => 'look',
    },
    {
      pattern: /^what do i (?:see|notice)$/i,
      build: () => 'look',
    },
    {
      pattern: /^(?:look|glance|peer) (?:around|about)(?: (?:the )?(?:room|area|place))?$/i,
      build: () => 'look',
    },
  ];

  for (const idiom of idioms) {
    const match = text.match(idiom.pattern);
    if (match) return idiom.build(match);
  }

  return text;
}

function universalActions(world: World): string[] {
  return Object.values(world.actions)
    .filter((action) => action.universal)
    .map((action) => action.id);
}

function allowedActionsFor(target: Target, world: World): string[] {
  const universal = universalActions(world);
  if (target.ref.type === 'object') {
    return [...new Set([...universal, ...verbsOf(world.objects[target.ref.id])])];
  }
  if (target.ref.type === 'exit') return [...new Set([...universal, 'move', 'flee'])];
  if (target.ref.type === 'mob') {
    return [...new Set([...universal, 'ambush', 'attack', 'charge', 'consider', 'examine', 'listen'])];
  }
  if (target.ref.type === 'location') {
    return [...new Set([...universal, 'look', 'search', 'listen', 'take'])];
  }
  return [
    ...new Set([
      ...universal,
      ...['drop', 'take', 'put', 'unlock', 'open', 'close', 'wear', 'remove', 'attack'],
      ...(world.items[target.ref.id]?.miniature ? ['eat', 'offer'] : []),
      ...(world.items[target.ref.id]?.food ? ['eat'] : []),
      ...(world.items[target.ref.id]?.draught ? ['drink'] : []),
    ]),
  ];
}

function splitInstrument(rest: string): { targetPart: string; instrument?: string } {
  const match = rest.match(/^(.*?)\s+(?:with|using|from|in|on|into|onto|inside)\s+(.+)$/i);
  if (!match) return { targetPart: rest };
  return { targetPart: (match[1] ?? '').trim(), instrument: (match[2] ?? '').trim() };
}

/**
 * The same item can be in the pack and on the floor. TAKE means the one on the
 * floor; every other verb means the one in hand.
 */
/**
 * Of two things going by one name, which is meant: to put on, the best the character can use and
 * is not already wearing; to take off, the one worn; for anything else, the least of them.
 */
function bestFirst(targets: Target[], actionId: string, world: World, state: GameState): Target[] {
  const { equipment, level } = state.character;
  const worn = new Set(Object.values(equipment));
  const rank = ({ ref }: Target): number => {
    const item = world.items[ref.id]!;
    const on = worn.has(ref.id);
    const its = item.level ?? 1;
    if (actionId === 'remove') return on ? 1 : 0;
    if (actionId === 'wear' || actionId === 'wield') return on || its > level ? -its : 100 + its;
    return (on ? 0 : 100) - its;
  };
  const items = targets.filter((target) => target.ref.type === 'item').sort((one, other) => rank(other) - rank(one));
  let next = 0;
  return targets.map((target) => (target.ref.type === 'item' ? items[next++]! : target));
}

function preferCopies(targets: Target[], actionId: string): Target[] {
  const onGround = (target: Target) => target.ref.locationId !== undefined;
  return targets.filter((target) => {
    if (target.ref.type !== 'item') return true;
    const twin = targets.some(
      (other) =>
        other.ref.type === 'item' && other.id === target.id && onGround(other) !== onGround(target),
    );
    return !twin || onGround(target) === (actionId === 'take');
  });
}

function findDirection(word: string, state: GameState, world: World): string | undefined {
  const exits = visibleExits(world, state, state.locationId);
  const query = word.toLowerCase().trim();
  if (!query) return undefined;

  const exact = exits.find((exit) => exit.label.toLowerCase() === query);
  if (exact) return exact.label;

  const byKeyword = exits.find((exit) =>
    exit.keywords.some((keyword) => keyword.toLowerCase() === query),
  );
  if (byKeyword) return byKeyword.label;

  return undefined;
}

function describeTargets(targets: Target[]): string {
  return targets.map((target) => target.name).join(' or ');
}

/** EAT DANISH is the one in your hand, not the shelf of them. If nothing answers that can be eaten, anything may. */
function fitting(words: string, action: ActionDefinition, targets: Target[], world: World): Target[] {
  if (action.id !== 'eat' && action.id !== 'drink') return targets;
  const fit = targets.filter((target) => allowedActionsFor(target, world).includes(action.id));
  return resolveTarget(words, fit).status === 'none' ? targets : fit;
}

/**
 * Turns player text into a structured request.
 *
 * Order of resolution: natural-language rewrite -> meta command -> verb ->
 * target/direction -> per-object permission check.
 */
/** LEARN, and the names of skills the player has bought. An unbought name is left to mean what it always did. */
function parseArt(spoken: string, state: GameState, raw: string): ParseResult | undefined {
  if (spoken === 'learn') return { kind: 'learn', raw };
  if (spoken === 'trade unlock') return { kind: 'learn', trade: true, raw };
  const learning = spoken.startsWith('learn ') ? artNamed(spoken.slice(6).trim()) : undefined;
  if (learning) return { kind: 'learn', id: learning, raw };
  const id = ART_IDS.find((each) => {
    const name = ARTS[each].name.toLowerCase();
    return Boolean(state.character.arts?.[each]) && (spoken === name || spoken.startsWith(`${name} `));
  });
  if (!id) return undefined;
  const who = spoken.slice(ARTS[id].name.length).trim();
  return { kind: 'art', id, ...(who ? { who } : {}), raw };
}

export function parseCommand(input: string, world: World, state: GameState): ParseResult {
  const raw = input;
  const trimmed = input.trim();

  if (!trimmed) {
    return { kind: 'error', code: 'empty', message: 'Say or do something.', raw };
  }

  const spoken = trimmed.toLowerCase();
  const art = parseArt(spoken, state, raw);
  if (art) return art;
  const named = CARD_COMMAND.exec(spoken);
  if (named) {
    return { kind: 'card', verb: CARD_VERBS[named[1]!]!, card: named[2]!, raw };
  }
  const trade = TRADE.exec(spoken);
  if (trade) {
    const [, verb, words] = trade;
    return { kind: 'trade', verb: TRADE_VERBS[verb!] ?? (verb as TradeVerb), words: words!, raw };
  }
  const banking = BANK.exec(spoken);
  if (banking) {
    return { kind: 'bank', verb: banking[1] as BankVerb, words: banking[2] ?? '', raw };
  }
  if (spoken === 'quests' || spoken === 'quest' || spoken === 'journal') return { kind: 'quests', claim: false, raw };
  if (spoken === 'claim') return { kind: 'quests', claim: true, raw };
  const guiding = GUIDE.exec(spoken);
  if (guiding) return { kind: 'guide', setting: guiding[1], raw };
  const traveling = TRAVEL.exec(spoken);
  if (traveling) {
    return traveling[1]
      ? { kind: 'travel', place: traveling[1].trim(), raw }
      : { kind: 'meta', command: 'travel', raw };
  }
  const help = Object.hasOwn(META_WORDS, spoken) ? null : HELP.exec(spoken);
  if (help) return { kind: 'help', about: help[1]!, raw };
  const word = wordCommand(spoken);
  if (word) return { kind: 'word', ...word, raw };
  const talk = TALK.exec(spoken) ?? ASK.exec(spoken);
  if (talk) {
    const last = world.objects[state.lastTarget?.id ?? '']?.shortName ?? '';
    const who = PRONOUNS.has(talk[1] ?? '') ? last : (talk[1] ?? '');
    return { kind: 'talk', who, about: talk[2], raw };
  }
  const aspect = /^(?:choose |take |use )?(aspect .+)$/.exec(spoken);
  if (aspect) return { kind: 'aspect', name: aspect[1]!, raw };
  const skill = skillNamed(spoken.replace(/^(?:use|cast) /, ''));
  if (skill) return { kind: 'skill', name: skill.name, raw };
  const aided = aidedSkill(spoken.replace(/^(?:use|cast) /, ''), state);
  if (aided) return { kind: 'skill', ...aided, raw };
  if (Object.hasOwn(META_WORDS, spoken)) return { kind: 'meta', command: META_WORDS[spoken]!, raw };
  if (LOOK_AT_SELF.test(spoken)) return { kind: 'glance', long: true, raw };
  const glance = GLANCE.exec(spoken);
  if (glance) {
    const word = glance[1];
    if (!word || /^(?:around|about)\b/.test(word)) return { ...parseCommand('look', world, state), raw };
    if (/^(?:me|myself|self)$/.test(word) || word === state.character.name.toLowerCase()) {
      return { kind: 'glance', raw };
    }
    const here = collectTargets(world, state);
    const named = PRONOUNS.has(word) ? lastNamedTarget(state, here) : undefined;
    const found = resolveTarget(word, here);
    const target = named ?? (found.status === 'match' ? found.target : undefined);
    if (target && shortLook(world, target)) return { kind: 'glance', target, raw };
    // Most things have one description, and that is it.
    return { ...parseCommand(`examine ${word}`, world, state), raw };
  }
  const giving = INTO_BOX.exec(spoken);
  const takesMiniatures = world.locations[state.locationId]?.objects.some((id) =>
    world.objects[id]?.actions.includes('offer'),
  );
  if (giving && takesMiniatures) {
    return parseCommand(`offer ${giving[1]}`, world, state);
  }
  if (/^give /.test(spoken)) {
    return {
      kind: 'error',
      code: 'unsupported-action',
      message: 'Nobody here will take that. Shopkeepers buy things, and the temple takes miniatures.',
      raw,
    };
  }

  const rewritten = expandAbbreviation(rewriteNaturalLanguage(expandAbbreviation(trimmed)));
  const normalized = normalizePhrase(rewritten);

  if (!normalized) {
    return { kind: 'error', code: 'empty', message: 'Say or do something.', raw };
  }

  const meta = META_WORDS[normalized];
  if (meta) return { kind: 'meta', command: meta, raw };

  const aim = normalized.match(/^aim(?: at)?(?: (?:the )?(.+))?$/);
  if (aim) {
    const foes = collectTargets(world, state).filter((target) => target.ref.type === 'mob');
    const found = aim[1] ? resolveTarget(aim[1], foes) : undefined;
    if (found?.status === 'match') return { kind: 'aim', target: found.target, raw };
    const message = aim[1] ? `There is no ${aim[1]} here to aim at.` : 'Aim at what?';
    return { kind: 'error', code: aim[1] ? 'unknown-target' : 'missing-target', message, raw };
  }

  // WIMPY is what other MUDs call running away by itself.
  const auto = normalized.match(/^(wimpy|auto ?flee|auto ?eat|auto ?drink)(?: (?:at )?(\d+|off|never)%?)?$/);
  if (auto) {
    const id = auto[1]!.endsWith('eat') || auto[1]!.endsWith('drink') ? 'eat' : 'flee';
    const percent = auto[2] ? Math.min(95, Number(auto[2]) || 0) : (state.auto?.[id] ?? 0);
    return { kind: 'auto', id, percent, raw };
  }

  // TRAIN MIGHT, TRAIN MIGHT 3. The first letters of a stat will do.
  const training = normalized.replace(/\bfirst ?aid\b/, 'firstaid').match(/^train(?: ([a-z]+))?(?: (?:by )?([0-9]+))?$/);
  if (training) {
    const [, name, points] = training;
    // Tidying the words would turn -3 into 3.
    if (/-\s*\d|\d\.\d/.test(raw))return { kind: 'error', code: 'missing-target', message: 'Train it by how many points?', raw };
    const id = name
      ? (ATTRIBUTES.find((each) => each.startsWith(name)) ??
        (name.length > 2 ? [...TRAINABLE, 'combat' as const].find((each) => each.startsWith(name === 'sneak' ? 'stealth' : name)) : undefined))
      : undefined;
    if (name && !id) {
      const skills = TRAINABLE.join(', ');
      return { kind: 'error', code: 'missing-target', message: `Train might, precision, agility, endurance, wits or resolve, or one of ${skills}.`, raw };
    }
    return { kind: 'train', id, points: points ? Number(points) : 1, raw };
  }

  if (PRONOUNS.has(normalized)) {
    return { kind: 'error', code: 'missing-target', message: 'Do what with it?', raw };
  }

  const everything = collectTargets(world, state);
  const phrase = rewriteUse(rewritten, world, state, everything) ?? rewritten;
  const match =
    matchAction(phrase, world) ??
    (findDirection(tokenize(normalizePhrase(phrase)).join(' '), state, world) || matchMeta(normalized)
      ? null
      : matchAbbreviatedAction(phrase, world));

  if (!match) {
    const single = tokenize(normalizePhrase(phrase)).join(' ');
    const direction = findDirection(single, state, world);
    if (direction && DIRECTION_WORDS.has(single.split(' ')[0] ?? '')) {
      const moveAction = world.actions['move'];
      if (moveAction) {
        return {
          kind: 'action',
          request: { action: moveAction, direction },
          raw,
        };
      }
    }

    if (direction) {
      const moveAction = world.actions['move'];
      if (moveAction) return { kind: 'action', request: { action: moveAction, direction }, raw };
    }

    const shortened = matchMeta(normalized);
    if (shortened) return { kind: 'meta', command: shortened, raw };

    // A place you can see that way but not reach has its own answer.
    const facing = everything.find(
      (target) => target.ref.type === 'object' && target.keywords.includes(single),
    );
    if (COMPASS.has(single) && facing && world.actions['move']) {
      return { kind: 'action', request: { action: world.actions['move'], target: facing }, raw };
    }

    if (COMPASS.has(single)) {
      return {
        kind: 'error',
        code: 'unknown-command',
        message: `There is no way ${single} from here.`,
        raw,
      };
    }

    const first = normalized.split(' ')[0]!;
    if (Object.hasOwn(ODD_VERBS, first)) return { kind: 'word', verb: 'handle', rest: normalized, raw };

    const verbs = [...new Set(Object.values(world.actions).flatMap((action) => action.verbs))];
    return {
      kind: 'error',
      code: 'unknown-command',
      message: `You cannot "${trimmed}".`,
      suggestions: suggestKeywords(normalized, verbs, 4),
      raw,
    };
  }

  const { rest } = match;
  // Any ordinary tree can be climbed, whether or not it is a thing of its own.
  if (match.action.id === 'climb' && treeToClimb(world, state, normalized)) {
    return { kind: 'action', request: { action: match.action, direction: 'a tree' }, raw };
  }
  let { action } = match;
  const meant = bestFirst(preferCopies(everything, action.id), action.id, world, state);
  // TAKE means what is on the floor, whatever the pack calls its own.
  const targets = action.id === 'take' ? meant.map((target) => ({ ...target, label: undefined })) : meant;

  if ((action.id === 'eat' || action.id === 'offer') && ANY_MINIATURE.test(rest.trim())) {
    return { kind: 'action', request: { action, all: true }, raw };
  }

  const allFrom = BULK_ACTIONS.has(action.id) ? splitAll(rest) : undefined;
  if (allFrom === '') return { kind: 'action', request: { action, all: true }, raw };
  if (allFrom) {
    const place = resolveTarget(
      allFrom,
      targets.filter((target) => target.ref.type === 'object'),
    );
    if (place.status === 'ambiguous') {
      return {
        kind: 'error',
        code: 'ambiguous-target',
        message: `Which do you mean: ${describeTargets(place.candidates)}?`,
        candidates: place.candidates,
        raw,
      };
    }
    if (place.status === 'match') {
      const object = world.objects[place.target.id];
      if (action.id === 'put' || (action.id === 'offer' && object?.actions.includes('offer')) || (action.id === 'take' && (object?.contents || object?.reveals))) {
        return {
          kind: 'action',
          request: { action, all: true, instrument: allFrom, instrumentTarget: place.target },
          raw,
        };
      }
    }
  }

  // "get all coins" names no container, so it only means the coins.
  const split = splitInstrument(allFrom || rest);
  const putSplit =
    action.id === 'put' && !split.instrument ? splitItemAndTarget(split.targetPart, targets) : undefined;
  const contained =
    action.id === 'take' && !split.instrument
      ? splitContained(split.targetPart, targets)
      : undefined;
  const rawTargetPart = putSplit ? putSplit.item : (contained ?? split.targetPart);
  const instrument = putSplit ? putSplit.target : split.instrument;
  const targetPart =
    ALL_WORDS.has(rawTargetPart.toLowerCase()) && (action.allowsLocationTarget || !action.needsTarget)
      ? 'room'
      : rawTargetPart;

  // MOVE and friends take a direction, not necessarily an object.
  if (action.id === 'move' || action.id === 'climb' || action.id === 'descend') {
    const word = targetPart || '';
    const direction = findDirection(word, state, world);

    // GO is the generic movement verb: it climbs what must be climbed.
    const verbFor = (exit: Exit | undefined): ActionDefinition => {
      if (exit?.easy) return world.actions.move ?? action;
      if (action.id !== 'move' || !exit || !isVerticalExit(exit)) return action;
      const id = exitDirection(world, state.locationId, exit) === 'down' ? 'descend' : 'climb';
      return world.actions[id] ?? action;
    };

    if (direction) {
      const exit = getLocation(world, state.locationId).exits.find(
        (candidate) => candidate.label === direction,
      );
      return { kind: 'action', request: { action: verbFor(exit), direction }, raw };
    }

    if (word) {
      const resolution = resolveTarget(
        word,
        targets.filter((target) => target.ref.type !== 'item'),
      );
      if (resolution.status === 'ambiguous') {
        return {
          kind: 'error',
          code: 'ambiguous-target',
          message: `Which way: ${describeTargets(resolution.candidates)}?`,
          candidates: resolution.candidates,
          raw,
        };
      }
      if (resolution.status === 'match') {
        const target = resolution.target;
        if (target.ref.type === 'exit') {
          const exit = getLocation(world, state.locationId).exits.find(
            (candidate) => candidate.label === target.ref.id,
          );
          return {
            kind: 'action',
            request: { action: verbFor(exit), target, direction: target.name },
            raw,
          };
        }
        // A named thing wins over the verb: "climb well" must not climb the trapdoor.
        return { kind: 'action', request: { action, target }, raw };
      }
    }
    if (action.id !== 'move') {
      return { kind: 'action', request: { action, direction: word || undefined }, raw };
    }

    const ways = visibleExits(world, state, state.locationId);
    if (ways.length === 1 && ways[0]) {
      return {
        kind: 'action',
        request: { action: verbFor(ways[0]), direction: ways[0].label },
        raw,
      };
    }
    return {
      kind: 'error',
      code: 'missing-target',
      message:
        ways.length > 1
          ? `Go where? Exits: ${joinList(ways.map((way) => way.label))}.`
          : 'There is no way out of here.',
      raw,
    };
  }

  if (!targetPart) {
    if (!action.needsTarget) return { kind: 'action', request: { action }, raw };
    return {
      kind: 'error',
      code: 'missing-target',
      message: `${action.label} what?`,
      raw,
    };
  }

  const pronoun = PRONOUNS.has(targetPart.toLowerCase()) ? lastNamedTarget(state, targets) : undefined;
  if (PRONOUNS.has(targetPart.toLowerCase()) && !pronoun) {
    return {
      kind: 'error',
      code: 'unknown-target',
      message: 'You have not named anything yet.',
      raw,
    };
  }

  const resolution = pronoun
    ? ({
        status: 'match' as const,
        target: pronoun,
        score: 1,
        matchedKeyword: '',
      } satisfies TargetResolution<Target>)
    : resolveTarget(
        targetPart,
        // Nobody fights their own pack: a spider that is not here is not the miniature of one.
        action.id === 'attack' || action.id === 'consider'
          ? targets.filter((target) =>
              target.ref.type !== 'item' ||
              (action.id === 'attack' &&
                /^destroy\b/.test(normalized) &&
                target.ref.locationId === undefined &&
                state.character.inventory.some((entry) => entry.itemId === target.ref.id && entry.outcasteBound)),
            )
          : fitting(targetPart, action, targets, world),
      );

  if (resolution.status === 'ambiguous') {
    return {
      kind: 'error',
      code: 'ambiguous-target',
      message: `Which do you mean: ${describeTargets(resolution.candidates)}?`,
      candidates: resolution.candidates,
      raw,
    };
  }

  if (resolution.status === 'none') {
    // What the words mention answers, even when it is no thing of its own.
    const looking = action.id === 'examine' || action.id === 'look';
    const mention = mentionOf(world, state, targetPart, targets);
    if (mention?.kind === 'part' && looking && world.actions['examine']) {
      return { kind: 'action', request: { action: world.actions['examine'], target: mention.of }, raw };
    }
    if (mention && (looking || action.needsTarget || action.id === 'search')) {
      const asked = looking ? 'examine' : action.id === 'search' ? 'search' : action.verbs[0];
      return { kind: 'word', verb: 'handle', rest: `${asked} ${targetPart}`, raw };
    }
    if (!action.needsTarget && action.id !== 'look') {
      return { kind: 'action', request: { action }, raw };
    }
    return {
      kind: 'error',
      code: 'unknown-target',
      message: `You do not see any "${targetPart}" here.`,
      suggestions: resolution.suggestions,
      raw,
    };
  }

  const target = resolution.target;
  // LOOK CHEST is EXAMINE CHEST; only the room itself is looked at whole.
  if (action.id === 'look' && target.ref.type !== 'location') {
    action = world.actions['examine'] ?? action;
  }
  const allowed = allowedActionsFor(target, world);

  // What has its own words for refusing is left to say them.
  const answers = target.ref.type === 'object' && world.objects[target.ref.id]?.refusals?.[action.id];
  if (!allowed.includes(action.id) && !answers) {
    const verbs = allowed
      .map((id) => world.actions[id]?.verbs[0])
      .filter((verb): verb is string => Boolean(verb));
    return {
      kind: 'error',
      code: 'unsupported-action',
      message: `You cannot ${action.verbs[0] ?? action.label.toLowerCase()} the ${target.shortName}.${
        verbs.length ? ` You could ${verbs.join(', ')} it.` : ''
      }`,
      suggestions: verbs,
      candidates: [target],
      raw,
    };
  }

  const instrumentResolution = instrument ? resolveTarget(instrument, targets) : undefined;
  const instrumentTarget =
    instrumentResolution?.status === 'match' ? instrumentResolution.target : undefined;

  return {
    kind: 'action',
    request: {
      action,
      target,
      ...(instrument ? { instrument } : {}),
      ...(instrumentTarget ? { instrumentTarget } : {}),
      ...(target.ref.type === 'exit' ? { direction: target.name } : {}),
    },
    raw,
  };
}
