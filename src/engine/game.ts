import { quests } from '../data/quests';
import { ALTARS, claimQuests, questLog } from './quests';
import { lockedCards, unlocksLeft } from '../models/royals';
import {
  EQUIP_SLOTS,
  miniatureXp,
  TRAINABLE,
  addItem,
  skillPointsLeft,
  skillRating,
  SKILL_SOURCE,
  SKILL_LABELS,
  skillModifier,
  type CharacterOptions,
} from '../models/character';
import { achievementMax } from '../models/cards';
import { achievedHere, openAchievements, settleCards } from './cards';
import { aimAt, coinShare, planSkill } from './combat';
import { cardCommand, chooseAspect, listCards } from './deck';
import { COINS, money } from '../models/gear';
import { casteTitle } from '../models/caste';
import { asPercent } from './chance';
import { train } from './train';
import { learnText, tradeUnlock, whyNotTrade } from '../models/arts';
import { planArt } from './combat';
import { joinList } from './describe';
import { longLookOf, shortLook, shortLookOf } from './looks';
import type { ActionId, GameState, LocationId, LogEntry, MobId, Target, World } from '../models/types';
import { CORPSE_ID, getLocation, inCompassOrder, itemsInside, visibleExits } from '../models/world';
import { world as defaultWorld } from '../data/world';
import { DESTINATIONS, findDestination, isDestinationVisited } from '../data/destinations';
import { createGameState, log, trimLog } from './state';
import {
  autoChoice,
  bestHealingDraught,
  downPlayer,
  endCombatIfClear,
  mudReposition,
  inCombat,
  mobSwings,
  mobsHere,
  playerBeat,
  settleSpirit,
  takeSpoils,
  tickWorld,
  type LiveMob,
} from './combat';
import { parseCommand, type MetaCommand, type ParseResult } from './interpreter';
import { clearBattlefield, ensureBattlefield } from './battlefield';
import { applyEffects, executeAction, exitGate, type ExecutionResult } from './rules';
import { claimFirsts, deeds, noteFeats, recordKill, tally, type RecordBook } from './records';
import { disturbs, joinIn, makeNoise, rouse, slipIn } from './notice';
import { mendPlayer } from './recovery';
import { helpOn, helpText } from '../data/help';
import { bank, savings } from './bank';
import { guide, unspent } from './guide';
import { markTried, sweepObject } from './search';
import { listGear, purse, shopsHere, trade } from './shop';
import { talk } from './talk';
import { runWord } from './commands';

const wanted = new Set(quests.flatMap((quest) => quest.stages.flatMap((stage) => stage.seen ?? [])));

export interface Game {
  world: World;
  state: GameState;
  /** Shared firsts. Left out while testing, and then no record is set. */
  records?: RecordBook;
  /** Looks after a shared world, and is told how. */
  keeper?: boolean;
  /** Layout 3: the engine walks the player into range. Session only, never saved. */
  mudCombat?: boolean;
}

export interface TurnResult {
  /** Log entries produced by this turn. */
  entries: LogEntry[];
  /** Present when the command was a meta command. */
  meta?: MetaCommand;
  /** Present when the command could not be parsed. */
  error?: Extract<ParseResult, { kind: 'error' }>;
  /** Present when an action ran. */
  execution?: ExecutionResult;
  /** What was tried, so a server can tell the rest of the room. */
  did?: { action: ActionId; target?: string };
  moved: boolean;
  gameOver: boolean;
}

export interface CreateGameOptions {
  world?: World;
  character?: CharacterOptions;
  seed?: number;
  startAt?: LocationId;
}

export function createGame(options: CreateGameOptions = {}): Game {
  const world = options.world ?? defaultWorld;
  const state = createGameState(world, {
    ...(options.character ? { character: options.character } : {}),
    ...(options.seed !== undefined ? { seed: options.seed } : {}),
    ...(options.startAt ? { startAt: options.startAt } : {}),
  });
  return { world, state };
}

function wares({ world, state }: Game): string {
  const keepers = shopsHere(world, state);
  if (keepers.length === 0) return 'Nobody here is selling anything.';
  return [
    ...keepers.map((keeper) => (keeper.shop!.cards ? listCards(state) : listGear(world, state, keeper))),
    `You have ${money(purse(state))}.`,
  ].join(' ');
}

function logMeta(game: Game, command: MetaCommand): void {
  const { state } = game;
  switch (command) {
    case 'help':
      log(state, 'system', 'Help is open. Type help and a word to have a page here.');
      break;
    case 'credits':
      log(state, 'system', 'The credits are open.');
      break;
    case 'inventory': {
      const listed = (miniatures: boolean) =>
        state.character.inventory
          .filter((entry) => Boolean(game.world.items[entry.itemId]?.miniature) === miniatures)
          .map(({ itemId, qty }) => `${game.world.items[itemId]?.name ?? itemId}${qty > 1 ? ` x${qty}` : ''}`)
          .join(', ');
      const [things, miniatures] = [listed(false), listed(true)];
      log(state, 'system', things ? `You carry: ${things}.` : `You carry nothing${miniatures ? ' but miniatures' : ''}.`);
      if (miniatures) {
        log(state, 'system', `Miniatures: ${miniatures}. They are worth ${miniatureXp(game.world, state.character)} experience in all.`);
      }
      break;
    }
    case 'equipment': {
      const used = EQUIP_SLOTS.map((slot) => {
        const itemId = state.character.equipment[slot];
        return `${slot}, ${(itemId && game.world.items[itemId]?.name) || 'nothing'}`;
      });
      log(state, 'system', `You are using: ${used.join('; ')}.`);
      break;
    }
    case 'skills': {
      const skills = TRAINABLE.map(
        (skill) => `${SKILL_LABELS[skill]} ${Math.round(skillRating(game.world, state.character, skill))}`,
      );
      const left = skillPointsLeft(state.character);
      const fighting = asPercent(skillModifier(game.world, state.character, 'combat'));
      log(state, 'system', `Your ratings: ${skills.join(', ')}. In a fight: ${fighting}. ${SKILL_SOURCE}${left > 0 ? ` You have ${left} skill points to spend.` : ''}`);
      break;
    }
    case 'cards': {
      const { character } = state;
      const left = openAchievements(game.world, state).filter(
        (entry) => !state.achievements.includes(entry.id) && !(entry.sure && !entry.progress),
      );
      log(
        state,
        'system',
        [
          `Number cards in use: ${character.cards.join(', ') || 'none'}.`,
          `In your deck: ${state.heldCards?.join(', ') || 'nothing'}. Type use, flag, sell or drop and a card.`,
          character.slots?.length
            ? `Royal cards slotted: ${character.slots
                .map((card) => `${card} (${lockedCards(character).includes(card) ? 'locked' : 'preview only'})`)
                .join(', ')}. Type lock and a card to make it work.`
            : '',
          `Unlocks left: ${unlocksLeft(character)}.`,
          `Achievements at this level: ${achievedHere(state)} of ${achievementMax(character.level)}.`,
          state.firsts.length > 0 ? `First ever, ${state.firsts.length} times.` : '',
          left.length > 0 ? `Still to achieve: ${left.map((entry) => entry.name).join(', ')}.` : '',
        ]
          .filter(Boolean)
          .join(' '),
      );
      break;
    }
    case 'deck':
      log(state, 'system', 'The deck table is open.');
      break;
    case 'royals':
      log(state, 'system', 'The royal card help is open. Search it by card, Arcana, skill or effect.');
      break;
    case 'list':
      log(state, 'system', wares(game));
      break;
    case 'exits': {
      const ways = inCompassOrder(
        game.world,
        state.locationId,
        visibleExits(game.world, state, state.locationId),
      ).map((exit) => {
        if (!exitGate(game.world, state, exit).ok) return `${exit.label} (shut)`;
        const known = state.visited.includes(exit.to) ? game.world.locations[exit.to] : undefined;
        return known ? `${exit.label} (${known.name})` : exit.label;
      });
      log(state, 'system', `Exits: ${ways.join(', ') || 'none'}.`);
      break;
    }
    case 'scan': {
      // Only what an open way lets you see.
      const seen = inCompassOrder(game.world, state.locationId, visibleExits(game.world, state, state.locationId))
        // Nobody can look through a portal.
        .filter((exit) => !exit.portal && exitGate(game.world, state, exit).ok)
        .map((exit) => {
          const there = mobsHere(game.world, { ...state, locationId: exit.to });
          const names = there.map((mob) => mob.def.name.toLowerCase());
          return `${exit.label}, ${joinList(names) || 'nothing moving'}`;
        });
      log(
        state,
        'system',
        seen.length > 0
          ? `You scan the ways out: ${seen.join('; ')}.`
          : 'There is no open way to look down.',
      );
      break;
    }
    case 'character':
      log(
        state,
        'system',
        `${state.character.name}, ${casteTitle(state.character)} — level ${state.character.level}, ${state.character.hp.current}/${state.character.hp.max} HP, ${state.character.xp} XP, ${money(purse(state))} on you and ${money(savings(state))} in the bank.`,
      );
      break;
    case 'map': {
      const location = getLocation(game.world, state.locationId);
      const exits = visibleExits(game.world, state, state.locationId)
        .map((exit) => exit.label)
        .join(', ');
      const body = state.corpse ? getLocation(game.world, state.corpse).name : undefined;
      log(
        state,
        'system',
        `You are in ${location.name}. Exits: ${exits || 'none'}.${body ? ` Your corpse lies in ${body}.` : ''}`,
      );
      break;
    }
    case 'travel': {
      const open = DESTINATIONS.filter((d) => isDestinationVisited(game.world, state, d));
      const span = ([low, high]: [number, number]) => (low === high ? `${low}` : `${low} to ${high}`);
      const list = open.map((d) => `${d.title} (${span(d.levels)})`).join(', ');
      log(state, 'system', open.length > 0 ? `Places you can travel to: ${list}. Type travel and a place.` : 'You have nowhere to travel to yet.');
      break;
    }
    case 'save':
      log(state, 'system', 'Progress saved.');
      break;
    default:
      break;
  }
}

/** Whatever was standing before and is not now fell to the player. */
function countKills(game: Game, before: LiveMob[], level: number): void {
  for (const { id } of before) {
    if (game.state.mobs[id]?.alive === false) {
      recordKill(game.world, game.state, id, game.records, level);
    }
  }
}

/** Taking the last thing from your body, or finding it empty, lays it to rest. */
function recoverCorpse(state: GameState, named: Target | undefined): void {
  const touched = named?.ref.id === CORPSE_ID || named?.ref.container === CORPSE_ID;
  if (!touched || !state.corpse || itemsInside(state, CORPSE_ID).length > 0) return;
  state.corpse = undefined;
  tally(state, 'corpses');
  log(state, 'system', 'You have recovered your corpse. When you look again, there is nothing there.');
}

/**
 * QUIT and CAMP. Nothing is asked and nothing is lost: whoever runs the game saves it
 * and takes the player out when the result says `quit`. Never out of a fight.
 */
function leave(game: Game, recallFirst: boolean, before: number): TurnResult {
  const { world, state } = game;
  if (state.combat || inCombat(world, state)) {
    log(state, 'system', 'Not in the middle of a fight. flee first.');
    return since(state, before);
  }
  let moved = false;
  if (recallFirst && state.locationId !== world.startLocation) {
    const home = executeAction(world, state, { action: world.actions.recall! });
    moved = Boolean(home.movedTo);
    if (moved) slipIn(world, state);
  }
  state.travel = undefined;
  state.sweep = undefined;
  state.resting = undefined;
  state.combat = false;
  state.combatTarget = undefined;
  clearBattlefield(state);
  log(state, 'system', 'Everything you have is kept, just as it is. Until next time.');
  return { ...since(state, before), meta: 'quit', moved };
}

/**
 * One full turn: record the command, parse it, run it, and return everything
 * the interface needs to render.
 */
const TRAVEL_BEATS = 5;

function breakTravel(state: GameState): void {
  if (!state.travel) return;
  state.travel = undefined;
  log(state, 'system', 'You break off your journey.');
}

function startTravel(world: World, state: GameState, place: string): string {
  if (inCombat(world, state)) return 'Not in the middle of a fight. flee first.';
  const dest = findDestination(place);
  if (!dest) return 'There is no place like that to travel to.';
  if (!isDestinationVisited(world, state, dest)) return 'You have not been there yet.';
  if (state.locationId === dest.arrival) return 'You are already there.';
  state.sweep = undefined;
  state.resting = undefined;
  state.travel = { to: dest.arrival, beats: TRAVEL_BEATS, place: dest.title };
  return `You set out for ${dest.title}.`;
}

/** A line on the guide's own channel. */
function sayAsGuide(state: GameState, line: string): void {
  log(state, 'system', `Guide: ${line}`).guide = true;
}

export function playTurn(game: Game, typed: string): TurnResult {
  const { state } = game;
  const { level } = state.character;
  const before = state.log.length;
  const result = takeTurn(game, typed);
  // A new level brings points, and they are easily forgotten.
  const points = state.character.level > level && state.guide !== 'off' ? unspent(state) : undefined;
  if (!points) return result;
  sayAsGuide(state, points);
  return { ...result, entries: [...result.entries, ...state.log.slice(Math.max(before, state.log.length - 1))] };
}

function takeTurn(game: Game, typed: string): TurnResult {
  const { state } = game;
  const { level } = state.character;
  const input = /^(?:!|again|repeat)$/i.test(typed.trim())
    ? ([...state.log].reverse().find((entry) => entry.kind === 'player')?.text ?? typed)
    : typed;
  trimLog(state);
  const before = state.log.length;

  if (state.gameOver) {
    log(state, 'system', 'Your story has ended. Start a new game to begin again.');
    return since(state, before);
  }

  log(state, 'player', input);

  const parsed = parseCommand(input, game.world, state);

  if (parsed.kind === 'meta' && (parsed.command === 'quit' || parsed.command === 'camp')) {
    return leave(game, parsed.command === 'camp', before);
  }

  if (parsed.kind === 'meta') {
    logMeta(game, parsed.command);
    return {
      ...since(state, before),
      meta: parsed.command,
    };
  }

  // Business of any kind ends a journey, as moving or acting does.
  if (['card', 'aspect', 'trade', 'bank', 'train', 'talk'].includes(parsed.kind)) breakTravel(state);

  // Looking someone over takes no time, so it can come before a blow.
  if (parsed.kind === 'glance') {
    const { target, long } = parsed;
    const own = long ? longLookOf(game.world, state.character) : shortLookOf(state.character);
    if (target) state.lastTarget = target.ref;
    log(state, 'narrative', (target && target.ref.type === 'mob' && state.mobs[target.ref.id]?.lookText) || (target && shortLook(game.world, target)) || own);
    return since(state, before);
  }

  if (parsed.kind === 'skill') {
    log(state, 'system', planSkill(game.world, state, parsed.name, parsed.who));
    return since(state, before);
  }

  if (parsed.kind === 'aim') {
    const { target } = parsed;
    if (!inCombat(game.world, state)) {
      log(state, 'system', `You are not in a fight. To start one: attack ${target.shortName}.`);
    } else if (aimAt(game.world, state, target.ref.id)) {
      state.lastTarget = target.ref;
      log(state, 'system', `You aim at the ${target.shortName}.`);
    }
    return since(state, before);
  }

  if (parsed.kind === 'aspect') {
    log(state, 'system', chooseAspect(state, parsed.name));
    return since(state, before);
  }

  if (parsed.kind === 'card') {
    const text = cardCommand(game.world, state, parsed.verb, parsed.card);
    if (text) log(state, 'system', text);
    return since(state, before);
  }

  if (parsed.kind === 'trade') {
    log(state, 'system', trade(game.world, state, parsed.verb, parsed.words));
    return since(state, before);
  }

  if (parsed.kind === 'bank') {
    log(state, 'system', bank(game.world, state, parsed.verb, parsed.words));
    return since(state, before);
  }

  if (parsed.kind === 'help') {
    for (const line of helpText(parsed.about, game.keeper)) log(state, 'system', line);
    const topic = helpOn(parsed.about, game.keeper);
    if (topic) markTried(state, 'help', topic.name);
    return since(state, before);
  }

  if (parsed.kind === 'word') {
    const done = deeds(game.world, state);
    if (parsed.verb === 'cancel') {
      runWord(game.world, state, parsed.verb, parsed.rest);
      claimFirsts(game.world, state, done, game.records);
      return since(state, before);
    }
    const stood = parsed.verb === 'stand' && state.resting;
    // Looking and taking stock leave you sitting; anything with the body does not.
    if (!['peek', 'compare', 'areas', 'affects'].includes(parsed.verb)) {
      breakTravel(state);
      state.resting = undefined;
      state.sweep = undefined;
    }
    if (stood) log(state, 'system', 'You get to your feet.');
    else runWord(game.world, state, parsed.verb, parsed.rest);
    claimFirsts(game.world, state, done, game.records);
    return since(state, before);
  }

  if (parsed.kind === 'quests') {
    if (parsed.claim && ALTARS.includes(state.locationId)) {
      const paid = claimQuests(game.world, state);
      for (const line of paid.length ? paid : ['The altar has nothing waiting for you.']) sayAsGuide(state, line);
    } else {
      for (const line of questLog(state)) sayAsGuide(state, line);
      if (parsed.claim) sayAsGuide(state, 'Quest rewards are claimed at the temple altar.');
    }
    return since(state, before);
  }
  if (parsed.kind === 'guide') {
    for (const line of guide(game.world, state, parsed.setting)) sayAsGuide(state, line);
    return since(state, before);
  }

  if (parsed.kind === 'travel') {
    log(state, 'system', startTravel(game.world, state, parsed.place));
    return since(state, before);
  }

  if (parsed.kind === 'talk') {
    const done = deeds(game.world, state);
    log(state, 'narrative', talk(game.world, state, parsed.who, parsed.about));
    claimFirsts(game.world, state, done, game.records);
    settleCards(game.world, state);
    return since(state, before);
  }

  if (parsed.kind === 'learn') {
    const said = state.combat
      ? 'Not in the middle of a fight.'
      : parsed.trade
        ? (whyNotTrade(state.character) ?? (tradeUnlock(state.character), 'You give up an unlock for a stat point.'))
        : learnText(state.character, parsed.id);
    log(state, 'system', said);
    return since(state, before);
  }

  if (parsed.kind === 'art') {
    log(state, 'system', planArt(game.world, state, parsed.id, parsed.who));
    return since(state, before);
  }

  if (parsed.kind === 'train') {
    log(state, 'system', train(game.world, state, parsed.id, parsed.points));
    return since(state, before);
  }

  if (parsed.kind === 'auto') {
    const { id, percent } = parsed;
    state.auto = { ...state.auto, [id]: percent };
    const what = id === 'eat' ? 'drink a healing draught' : 'flee';
    log(
      state,
      'system',
      percent > 0
        ? `In a fight you will try to ${what} by yourself at ${percent}% health.`
        : `You will never ${what} by yourself.`,
    );
    return since(state, before);
  }

  if (parsed.kind === 'error') {
    log(state, 'system', parsed.message);
    if (parsed.suggestions?.length) {
      log(state, 'system', `Perhaps you meant: ${parsed.suggestions.join(', ')}.`);
    }
    return {
      ...since(state, before),
      error: parsed,
    };
  }

  breakTravel(state);
  // Doing anything else puts the search down; asking for the map does not.
  if (state.sweep) {
    state.sweep = undefined;
    log(state, 'system', 'You stop searching.');
  }

  state.resting = undefined;
  const { request } = parsed;
  // GET ALL CHEST is about the chest, so it stays the thing at hand.
  const named = request.target ?? (request.all ? request.instrumentTarget : undefined);
  if (named && named.ref.type !== 'location') state.lastTarget = named.ref;

  const done = deeds(game.world, state);
  const foes = mobsHere(game.world, state);
  const hpBefore = state.character.hp.current;
  makeNoise(game.world, state, request.action.id);
  const execution = executeAction(game.world, state, parsed.request);
  if (execution.ok && named?.ref.type === 'object') {
    markTried(state, parsed.request.action.id, named.ref.id);
  }
  const hp = state.character.hp.current;
  if (execution.movedTo) {
    // Walking out of a room leaves the fight behind.
    state.combat = false;
    state.combatTarget = undefined;
    clearBattlefield(state);
    slipIn(game.world, state);
  } else if (disturbs(request.action.id, named?.ref.type === 'object') && (execution.ok || request.action.id === 'attack')) {
    rouse(game.world, state);
  }
  endCombatIfClear(game.world, state);

  if (hp <= 0) {
    downPlayer(game.world, state, 'Your legs go, and the dark comes up to meet you.');
  } else if (hp >= hpBefore && !state.shared && !state.resting && !inCombat(game.world, state)) {
    // A turn that cost health does not also heal, so a trap is felt. While a
    // fight runs, combatRound owns every blow and nothing heals.
    mendPlayer(game.world, state);
  }
  if (!inCombat(game.world, state)) settleSpirit(state);
  countKills(game, foes, level);
  if (execution.ok && request.action.id === 'take') recoverCorpse(state, named);
  if (request.action.id === 'offer' && execution.tier === 'success') {
    tally(state, 'offered');
    for (const line of claimQuests(game.world, state)) sayAsGuide(state, line);
  }
  if (request.action.id === 'examine' && execution.ok && named && wanted.has(named.id)) tally(state, `seen:${named.id}`);
  claimFirsts(game.world, state, done, game.records);
  settleCards(game.world, state);
  tickWorld(game.world, state);

  return {
    ...since(state, before),
    execution,
    did: { action: request.action.id, ...(named ? { target: named.shortName } : {}) },
    moved: Boolean(execution.movedTo),
  };
}

/**
 * One beat of a fight: the player's basic blow lands on the aimed mob, then
 * every mob still standing swings. The interface calls this on a timer while
 * `inCombat` holds, so a fight plays out tick by tick without more typing.
 */
export function combatRound(game: Game): TurnResult | null {
  const { world, state } = game;
  if (state.gameOver) return null;
  if (!inCombat(world, state)) return null;

  ensureBattlefield(world, state, state.combatTarget);
  trimLog(state);
  const before = state.log.length;
  const done = deeds(game.world, state);
  const foes = mobsHere(world, state);
  const { level } = state.character;

  const auto = autoChoice(world, state);
  if (auto === 'flee') {
    // Running takes the beat: if it fails, everything else still swings.
    const ran = executeAction(world, state, { action: world.actions.flee! });
    if (ran.movedTo) {
      state.combat = false;
      state.combatTarget = undefined;
      slipIn(world, state);
    }
    if (!ran.movedTo && !state.shared) mobSwings(world, state);
    if (!inCombat(world, state)) settleSpirit(state);
    claimFirsts(world, state, done, game.records);
    settleCards(world, state);
    tickWorld(world, state);
    return {
      ...since(state, before),
      execution: ran,
      moved: Boolean(ran.movedTo),
    };
  }
  if (auto === 'eat') state.healing = bestHealingDraught(world, state)?.id;
  if (game.mudCombat) {
    for (const line of mudReposition(world, state)) log(state, 'narrative', line);
  }
  const outcome = playerBeat(world, state);
  const fell = outcome.tier === 'failure' || outcome.tier === 'critical-failure';
  log(state, fell ? 'failure' : 'success', outcome.text, outcome.tone);

  const report = applyEffects(outcome.effects, world, state);
  for (const message of report.messages) log(state, 'narrative', message);
  for (const message of report.discoveries) log(state, 'discovery', message);
  state.turn += outcome.turns ?? 1;

  // A server lets everyone strike first, and then calls `mobRound`.
  if (!state.shared) mobSwings(world, state);
  if (state.combat) joinIn(world, state);
  endCombatIfClear(world, state);
  if (!inCombat(world, state)) settleSpirit(state);
  countKills(game, foes, level);
  claimFirsts(world, state, done, game.records);
  settleCards(world, state);
  tickWorld(world, state);

  return {
    ...since(state, before),
    execution: {
      ok: !fell,
      tier: outcome.tier,
      text: outcome.text,
      extra: [...report.messages, ...report.discoveries],
      gameOver: state.gameOver,
      hints: outcome.hints,
    },
  };
}

/** On a server: the swings of the monsters aiming at this player. */
export function mobRound(game: Game, mobIds: MobId[]): void {
  const { world, state } = game;
  const done = deeds(world, state);
  mobSwings(world, state, mobsHere(world, state).filter((mob) => mobIds.includes(mob.id)));
  if (!inCombat(world, state)) settleSpirit(state);
  claimFirsts(world, state, done, game.records);
  settleCards(world, state);
}

/** On a server: what someone who fought beside the killer is owed. */
export function shareKill(game: Game, mobId: MobId): void {
  const { world, state } = game;
  const def = world.mobs[mobId];
  if (!def) return;
  const { level } = state.character;
  const done = deeds(world, state);
  const spoils = takeSpoils(world, state, def, false);
  log(state, 'success', spoils.text, 'kill');
  for (const message of applyEffects(spoils.effects, world, state).discoveries) {
    log(state, 'discovery', message);
  }
  // No book: the largest-kill record belongs to whoever struck the blow.
  recordKill(world, state, mobId, undefined, level);
  endCombatIfClear(world, state);
  if (!inCombat(world, state)) settleSpirit(state);
  claimFirsts(world, state, done, game.records);
  settleCards(world, state);
}

/** On a server: the killer's group, standing there without having struck, were still there for it. */
export function witnessKill(game: Game, mobId: MobId): void {
  const def = game.world.mobs[mobId];
  // They did not strike, but they share in the coins.
  const coins = def ? coinShare(game.world, game.state, def) : 0;
  if (coins > 0) {
    addItem(game.state.character, COINS, coins);
    log(game.state, 'success', `You take your share of the coins: ${money(coins)}.`, 'kill');
  }
  noteFeats(game.world, game.state, mobId);
  settleCards(game.world, game.state);
}

/**
 * One beat of sitting down, alone. The interface calls this on the same timer as a fight,
 * and a server does the same for everyone on its own.
 */
export function restRound(game: Game): TurnResult | null {
  const { world, state } = game;
  if (state.gameOver || !state.resting) return null;
  trimLog(state);
  const before = state.log.length;
  if (inCombat(world, state)) state.resting = undefined;
  else {
    state.turn += 1;
    mendPlayer(world, state);
    tickWorld(world, state);
  }
  return since(state, before);
}

/** What was said since then. The rest of a turn's result is added where there is any. */
const since = (state: GameState, before: number): TurnResult => ({
  entries: state.log.slice(before),
  moved: false,
  gameOver: state.gameOver,
});

/** Whatever this beat is for. Nothing, if the player is only standing there. */
export function travelRound(game: Game): TurnResult | null {
  const { world, state } = game;
  if (state.gameOver || !state.travel) return null;

  trimLog(state);
  const before = state.log.length;
  const known = deeds(world, state);

  if (state.combat || inCombat(world, state)) {
    state.travel = undefined;
    log(state, 'system', 'You break off your journey to fight.');
    return since(state, before);
  }

  state.travel.beats -= 1;
  state.turn += 1;
  if (!state.shared) mendPlayer(world, state);
  tickWorld(world, state);

  if (state.travel.beats > 0) return since(state, before);

  const { to, place } = state.travel;
  state.travel = undefined;
  const report = applyEffects([{ type: 'move', to }], world, state);
  slipIn(world, state);
  log(state, 'narrative', `You arrive at ${place}.`);
  for (const message of report.messages) log(state, 'narrative', message);
  for (const message of report.discoveries) log(state, 'discovery', message);
  claimFirsts(world, state, known, game.records);
  settleCards(world, state);
  return { ...since(state, before), moved: true };
}

export function beat(game: Game): TurnResult | null {
  return travelRound(game) ?? searchRound(game) ?? restRound(game) ?? combatRound(game);
}

/**
 * One tick of a room search: exactly one thing is turned over, and it costs one
 * turn. The interface calls this on the same timer as a fight.
 */
export function searchRound(game: Game): TurnResult | null {
  const { world, state } = game;
  if (state.gameOver || !state.sweep) return null;

  trimLog(state);
  const before = state.log.length;
  const known = deeds(world, state);
  const finish = (): TurnResult => since(state, before);

  if (inCombat(world, state)) {
    state.sweep = undefined;
    log(state, 'system', 'You stop searching.');
    return finish();
  }

  const [next, ...rest] = state.sweep;
  const object = next ? world.objects[next] : undefined;
  if (object) {
    const { text, effects } = sweepObject(world, state, object);
    markTried(state, 'sweep', object.id);
    if (text) log(state, 'narrative', text);
    const report = applyEffects(effects, world, state);
    for (const message of report.messages) log(state, 'narrative', message);
    for (const message of report.discoveries) log(state, 'discovery', message);
    state.turn += 1;
    if (!state.shared) mendPlayer(world, state);
    claimFirsts(world, state, known, game.records);
    settleCards(world, state);
    tickWorld(world, state);
  }

  state.sweep = rest.length > 0 ? rest : undefined;
  if (!state.sweep) log(state, 'system', 'You have searched everything here.');
  return finish();
}
