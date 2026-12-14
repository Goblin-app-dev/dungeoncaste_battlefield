import { findCard } from './cards';
import {
  addItem,
  attributeValue,
  hasItem,
  removeItem,
  skillModifier,
} from '../models/character';
import { equipItem, gainXp, swapWeapons, unequipSlot } from '../models/progression';
import { casteRank, casteTitle } from '../models/caste';
import { COINS, money, placesFor } from '../models/gear';
import {
  exitUnlockedFlag,
  getLocation,
  insideKey,
  isUnfound,
  objectState,
  readObjectState,
  taskLevel,
  verbsOf,
} from '../models/world';
import type {
  ActionContext,
  ActionDefinition,
  ActionOutcome,
  AttributeId,
  Effect,
  Exit,
  GameState,
  OutcomeTier,
  Requirement,
  SkillId,
  StateValue,
  Target,
  World,
} from '../models/types';
import { parseCommand } from './interpreter';
import { attempt, taskChance } from './chance';
import type { Difficulty } from '../models/difficulty';
import { unspentText } from './train';
import { log } from './state';
import { mobsHere } from './combat';
import { arrivalSide, beginBattlefield, clearBattlefield, collectLoot } from './battlefield';
import { din, dinChance } from './din';
import { template } from './text';

/* ---------------------------------------------------------- requirements */

function compare(actual: StateValue | undefined, op: Requirement['op'], expected: StateValue | undefined): boolean {
  const operator = op ?? '>=';
  switch (operator) {
    case '>=':
      return Number(actual ?? 0) >= Number(expected ?? 0);
    case '<=':
      return Number(actual ?? 0) <= Number(expected ?? 0);
    case '>':
      return Number(actual ?? 0) > Number(expected ?? 0);
    case '<':
      return Number(actual ?? 0) < Number(expected ?? 0);
    case '==':
      return actual === expected;
    case '!=':
      return actual !== expected;
    default:
      return false;
  }
}

export interface RequirementResult {
  ok: boolean;
  reason?: string;
}

export function evaluateRequirement(
  requirement: Requirement,
  world: World,
  state: GameState,
): RequirementResult {
  const { kind, id, op, value } = requirement;
  const character = state.character;

  switch (kind) {
    case 'skill': {
      const total = skillModifier(world, character, id as SkillId);
      return compare(total, op ?? '>=', value ?? 0)
        ? { ok: true }
        : { ok: false, reason: requirement.message ?? `You lack the ${id} to do that.` };
    }
    case 'attribute': {
      const total = attributeValue(world, character, id as AttributeId);
      return compare(total, op ?? '>=', value ?? 0)
        ? { ok: true }
        : { ok: false, reason: requirement.message ?? `You are not strong enough in ${id}.` };
    }
    case 'item':
      return hasItem(character, id)
        ? { ok: true }
        : { ok: false, reason: requirement.message ?? `You need ${id.replace(/-/g, ' ')}.` };
    case 'flag': {
      const actual = state.flags[id];
      const expected = value ?? true;
      return compare(actual, op ?? '==', expected)
        ? { ok: true }
        : { ok: false, reason: requirement.message ?? 'Something is missing.' };
    }
    case 'objectState': {
      const separator = id.lastIndexOf('.');
      if (separator === -1) return { ok: false, reason: requirement.message ?? 'Invalid condition.' };
      const objectId = id.slice(0, separator);
      const key = id.slice(separator + 1);
      const actual = readObjectState(state, world, objectId, key);
      return compare(actual, op ?? '==', value)
        ? { ok: true }
        : { ok: false, reason: requirement.message ?? 'That is not possible right now.' };
    }
    case 'location':
      return state.locationId === id
        ? { ok: true }
        : { ok: false, reason: requirement.message ?? 'You are in the wrong place.' };
    case 'hp':
      return compare(character.hp.current, op ?? '>=', value ?? 1)
        ? { ok: true }
        : { ok: false, reason: requirement.message ?? 'You are too hurt to do that.' };
    default:
      return { ok: false, reason: 'Unknown requirement.' };
  }
}

export function checkRequirements(
  requirements: Requirement[] | undefined,
  world: World,
  state: GameState,
): RequirementResult {
  for (const requirement of requirements ?? []) {
    const result = evaluateRequirement(requirement, world, state);
    if (!result.ok) return result;
  }
  return { ok: true };
}

/** Whether an exit in the player's room can be used right now. */
export function exitGate(world: World, state: GameState, exit: Exit): RequirementResult {
  if (isUnfound(world, state, exit)) {
    return { ok: false, reason: 'The arch is dark. It opens only to places you have already found on foot.' };
  }
  if (state.flags[exitUnlockedFlag(state.locationId, exit.label)] === true) return { ok: true };
  return checkRequirements(exit.requires, world, state);
}

/* --------------------------------------------------------------- checks */

export interface CheckOutcome {
  /** Percent chance this attempt had. */
  chance: number;
  tier: OutcomeTier;
}

/** The skill an action leans on and the percent chance it has right now. */
function checkFor(
  action: ActionDefinition,
  target: Target | undefined,
  world: World,
  state: GameState,
): { skill: SkillId; chance: number; difficulty: Difficulty } | undefined {
  // Blows against the living are the combat engine's business.
  if (target?.ref.type === 'mob') return undefined;
  const specific = action.checkFor?.(target, world, state);
  const check = specific ?? action.check;
  if (!check) return undefined;

  const object = target?.ref.type === 'object' ? world.objects[target.ref.id] : undefined;
  const rated = action.id === 'attack' ? object?.breakDifficulty : object?.difficulty;
  const difficulty = specific?.difficulty ?? rated ?? check.difficulty ?? 'average';
  return {
    skill: check.skill,
    difficulty,
    chance: taskChance(world, state.character, check.skill, difficulty, taskLevel(world, state, object)),
  };
}

export function performCheck(
  action: ActionDefinition,
  target: Target | undefined,
  world: World,
  state: GameState,
): CheckOutcome | undefined {
  const check = checkFor(action, target, world, state);
  return check && { chance: check.chance, tier: attempt(state, check.chance) };
}

export interface CheckPreview {
  /** What the player is about to attempt, e.g. "Climb Spiral Staircase". */
  label: string;
  skill: SkillId;
  difficulty: Difficulty;
  /** Percent chance of success, with everything counted. */
  chance: number;
  /** Why it is uncertain, in the world's words. */
  reason: string;
  /** Percent chance that the noise of it brings something. */
  noise?: number;
}

/**
 * The check a command would ask for, without attempting it. Used to warn before
 * a tap commits the player to something they did not spell out.
 */
export function previewCheck(
  world: World,
  state: GameState,
  input: string,
): CheckPreview | undefined {
  const parsed = parseCommand(input, world, state);
  if (parsed.kind !== 'action') return undefined;

  const { action, target } = parsed.request;
  if (!canRun(world, state, action, target).ok) return undefined;

  const check = checkFor(action, target, world, state);
  if (!check) return undefined;

  const object = target?.ref.type === 'object' ? world.objects[target.ref.id] : undefined;
  const subject = target?.name ?? target?.shortName ?? parsed.request.direction ?? '';
  const noise = action.id === 'attack' && object?.hp ? dinChance(world, state) : undefined;
  return {
    label: `${action.label} ${subject}`.trim(),
    ...check,
    reason: object?.trap?.description ?? action.checkReason ?? '',
    ...(noise ? { noise } : {}),
  };
}

/* -------------------------------------------------------------- effects */

function pileKey(state: GameState, container?: string): string {
  return container ? insideKey(container) : state.locationId;
}

export interface EffectReport {
  messages: string[];
  /** Prose that should read as a discovery rather than plain narration. */
  discoveries: string[];
  movedTo?: string;
  gameOver: boolean;
  /** Commands the answer pointed at, offered as chips above the prompt. */
  hints?: string[];
}

export function applyEffects(
  effects: Effect[] | undefined,
  world: World,
  state: GameState,
): EffectReport {
  const report: EffectReport = { messages: [], discoveries: [], gameOver: false };

  for (const effect of effects ?? []) {
    switch (effect.type) {
      case 'din': {
        din(world, state);
        break;
      }
      case 'setObjectState': {
        objectState(state, world, effect.objectId)[effect.key] = effect.value;
        break;
      }
      case 'setItemState': {
        const entry = state.character.inventory.find((slot) => slot.itemId === effect.itemId);
        if (entry) entry.state = { ...(entry.state ?? {}), [effect.key]: effect.value };
        break;
      }
      case 'addItem': {
        const item = world.items[effect.itemId];
        if (item?.coins) {
          const amount = item.coins * (effect.qty ?? 1);
          addItem(state.character, COINS, amount);
          report.messages.push(`The ${item.shortName} holds ${money(amount)}.`);
          break;
        }
        addItem(state.character, effect.itemId, effect.qty ?? 1);
        if (item) report.messages.push(`Added to your pack: ${item.name}.`);
        break;
      }
      case 'removeItem': {
        removeItem(state.character, effect.itemId, effect.qty ?? 1);
        break;
      }
      case 'findCard': {
        const card = findCard(state, effect.numbersOnly, effect.rank);
        if (card) report.messages.push(`You find a card: the ${card}. It goes into your deck.`);
        break;
      }
      case 'stockItem': {
        (state.ground[insideKey(effect.container)] ??= []).push({ itemId: effect.itemId, qty: 1 });
        break;
      }
      case 'dropItem': {
        const entry = state.character.inventory.find((slot) => slot.itemId === effect.itemId);
        if (!entry) break;
        const pile = (state.ground[pileKey(state, effect.container)] ??= []);
        const lying = pile.find((slot) => slot.itemId === effect.itemId);
        if (lying) lying.qty += 1;
        else pile.push({ ...entry, qty: 1 });
        removeItem(state.character, effect.itemId);
        break;
      }
      case 'pickUpItem': {
        const key = pileKey(state, effect.container);
        const pile = state.ground[key] ?? [];
        const lying = pile.find((slot) => slot.itemId === effect.itemId);
        if (!lying) break;
        state.ground[key] = pile.filter((slot) => slot !== lying);
        const inside = world.items[effect.itemId];
        if (inside?.coins) {
          addItem(state.character, COINS, inside.coins * lying.qty);
          report.messages.push(`The ${inside.shortName} holds ${money(inside.coins * lying.qty)}.`);
          break;
        }
        const held = state.character.inventory.find((slot) => slot.itemId === effect.itemId);
        if (held) held.qty += lying.qty;
        else state.character.inventory.push(lying);
        break;
      }
      case 'equip': {
        const item = world.items[effect.itemId];
        if (!item || !equipItem(world, state.character, item)) break;
        // A weapon just taken up is the one in hand.
        if (item.slot === 'weapon' && placesFor(item)[0] === 'ranged' !== Boolean(state.character.readied)) {
          swapWeapons(world, state.character);
        }
        if (item.kind === 'heavy') {
          delete state.stealth;
          delete state.unseen;
        }
        break;
      }
      case 'swapWeapons': {
        swapWeapons(world, state.character);
        break;
      }
      case 'unequip': {
        unequipSlot(world, state.character, effect.slot);
        break;
      }
      case 'setFlag': {
        state.flags[effect.flag] = effect.value;
        break;
      }
      case 'move': {
        const destination = getLocation(world, effect.to);
        // Walking out, or being dragged out, shuts the grid and gathers what is on it.
        const taken = state.character.hp.current > 0 ? collectLoot(world, state) : [];
        if (taken.length > 0) report.messages.push(`You gather up what was left: ${taken.join(', ')}.`);
        state.locationId = effect.to;
        clearBattlefield(state);
        // A move with no way told (a recall, a journey, a portal) leaves the
        // player's side of the room unknown until a walk says otherwise.
        delete state.arrivedFrom;
        if (!state.visited.includes(effect.to)) state.visited.push(effect.to);
        report.movedTo = effect.to;
        report.messages.push(destination.name);
        report.messages.push(destination.description);
        if (destination.ambience) report.messages.push(destination.ambience);
        for (const mob of mobsHere(world, state)) report.messages.push(mob.def.roomText);
        break;
      }
      case 'startSweep': {
        state.sweep = [...effect.objects];
        break;
      }
      case 'discover': {
        if (!state.discovered.includes(effect.target)) {
          state.discovered.push(effect.target);
          const object = world.objects[effect.target];
          if (object) {
            report.discoveries.push(
              `Found: ${object.name}.${object.discoveryText ? ` ${object.discoveryText}` : ''}`,
            );
          }
        }
        break;
      }
      case 'damage': {
        state.character.hp.current = Math.max(0, state.character.hp.current - effect.amount);
        break;
      }
      case 'heal': {
        state.character.hp.current = Math.min(
          state.character.hp.max,
          state.character.hp.current + effect.amount,
        );
        break;
      }
      case 'awardXp': {
        const levels = gainXp(world, state.character, effect.amount);
        report.discoveries.push(`You gain ${effect.amount} experience.`);
        for (const level of levels) {
          report.discoveries.push(
            `You reach level ${level}. Your wounds close. Health ${state.character.hp.max}.`,
          );
          if (casteRank(level) !== casteRank(level - 1)) {
            report.discoveries.push(`Promotion. You are now ${casteTitle({ ...state.character, level })}.`);
          }
        }
        if (levels.length > 0 && unspentText(state)) report.discoveries.push(unspentText(state));
        break;
      }
      case 'releaseMob': {
        const def = world.mobs[effect.mobId];
        if (!def) break;
        const mob = (state.mobs[effect.mobId] ??= { hp: def.hp, alive: true });
        // On a server someone may have freed and killed it before you.
        if (!mob.alive) Object.assign(mob, { hp: def.hp, alive: true });
        mob.dormant = false;
        mob.engaged = true;
        state.combat = true;
        state.combatTarget = effect.mobId;
        beginBattlefield(world, state, effect.mobId);
        report.messages.push(def.releaseText ?? def.roomText);
        break;
      }
      case 'unlockExit': {
        // Recorded in the save, never on the shared world definition.
        state.flags[exitUnlockedFlag(effect.locationId, effect.label)] = true;
        break;
      }
      default:
        break;
    }
  }

  return report;
}

/* ------------------------------------------------------------- execution */

export interface ExecutionResult {
  ok: boolean;
  tier: OutcomeTier;
  /** Main prose for this action. */
  text: string;
  /** Follow-up lines (arrivals, rewards). */
  extra: string[];
  check?: CheckOutcome;
  movedTo?: string;
  gameOver: boolean;
  /** Commands the answer pointed at, offered as chips above the prompt. */
  hints?: string[];
}

export interface ActionRequest {
  action: ActionDefinition;
  target?: Target;
  targetWord?: string;
  direction?: string;
  instrument?: string;
  instrumentTarget?: Target;
  all?: boolean;
}

export function buildContext(
  world: World,
  state: GameState,
  request: ActionRequest,
  check?: CheckOutcome,
): ActionContext {
  return {
    world,
    state,
    action: request.action,
    target: request.target,
    targetWord: request.targetWord,
    direction: request.direction,
    instrument: request.instrument,
    instrumentTarget: request.instrumentTarget,
    all: request.all,
    check,
  };
}

/** Dry run of an action's gates, used by the inspector and the UI hints. */
export function canRun(
  world: World,
  state: GameState,
  action: ActionDefinition,
  target?: Target,
): RequirementResult {
  const requirements = checkRequirements(action.requires, world, state);
  if (!requirements.ok) return requirements;

  if (action.available) {
    const allowed = action.available(buildContext(world, state, { action, target }));
    if (!allowed) return { ok: false, reason: 'You cannot do that here.' };
  }

  if (target?.ref.type === 'mob') {
    const allowed =
      action.universal || action.id === 'ambush' || action.id === 'attack' || action.id === 'charge' || action.id === 'consider';
    if (!allowed) {
      const mob = world.mobs[target.ref.id];
      return { ok: false, reason: `You cannot ${action.verbs[0]} the ${mob?.shortName ?? 'thing'}.` };
    }
  }

  if (target?.ref.type === 'object') {
    const object = world.objects[target.ref.id];
    const allowed = action.universal || verbsOf(object).includes(action.id);
    if (!allowed) {
      const reason =
        object?.refusals?.[action.id] ??
        `You cannot ${action.verbs[0]} the ${object?.shortName ?? 'that'}.`;
      return { ok: false, reason };
    }
  }

  return { ok: true };
}

function logKindForTier(tier: OutcomeTier): 'success' | 'failure' | 'narrative' {
  if (tier === 'success' || tier === 'critical-success') return 'success';
  if (tier === 'failure' || tier === 'critical-failure') return 'failure';
  return 'narrative';
}

function outcomeFor(
  action: ActionDefinition,
  ctx: ActionContext,
  tier: OutcomeTier,
): ActionOutcome {
  const resolved = action.resolve?.(ctx);
  if (resolved) return resolved;

  return (
    action.outcomes[tier] ??
    action.outcomes.success ??
    action.outcomes.neutral ?? {
      tier,
      text: action.successText ?? `You ${action.label.toLowerCase()}.`,
    }
  );
}

/**
 * Run an action end to end: gates -> check -> outcome -> effects -> log.
 * Pure with respect to the outside world; mutates only the passed state.
 */
export function executeAction(
  world: World,
  state: GameState,
  request: ActionRequest,
): ExecutionResult {
  const { action, target } = request;

  if (state.gameOver) {
    return {
      ok: false,
      tier: 'failure',
      text: 'You are beyond acting now.',
      extra: [],
      gameOver: true,
    };
  }

  const gate = canRun(world, state, action, target);
  if (!gate.ok) {
    const text = gate.reason ?? 'You cannot do that.';
    log(state, 'failure', text);
    return { ok: false, tier: 'failure', text, extra: [], gameOver: state.gameOver };
  }

  const check = performCheck(action, target, world, state);
  const ctx = buildContext(world, state, request, check);
  const outcome = outcomeFor(action, ctx, check?.tier ?? 'neutral');

  const report = applyEffects(outcome.effects, world, state);
  if (report.movedTo) {
    // The way walked says which side of the new room the player stands on, so a
    // fight that starts here puts them at the door they came in by.
    const way = request.direction ?? (request.target?.ref.type === 'exit' ? request.target.ref.id : undefined);
    const side = arrivalSide(way);
    if (side) state.arrivedFrom = side;
    else delete state.arrivedFrom;
  }
  const text = template(outcome.text, ctx);

  log(state, logKindForTier(outcome.tier), text, outcome.tone);
  const arrivedAt = report.movedTo ? getLocation(world, report.movedTo).name : undefined;
  for (const message of report.messages) {
    log(state, message === arrivedAt ? 'location' : 'narrative', message);
  }
  for (const message of report.discoveries) log(state, 'discovery', message);

  state.turn += outcome.turns ?? 1;

  return {
    ok: outcome.tier !== 'failure' && outcome.tier !== 'critical-failure',
    tier: outcome.tier,
    text,
    extra: [...report.messages, ...report.discoveries],
    check,
    movedTo: report.movedTo,
    gameOver: report.gameOver,
    hints: outcome.hints,
  };
}
