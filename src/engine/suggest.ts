import {
  CORPSE_ID,
  exitDirection,
  holdsKeyFor,
  isContainer,
  isVerticalExit,
  itemsInside,
  objectState,
  opensEasily,
  trapSpotted,
  trapStateOf,
  visibleExits,
  visibleObjects,
} from '../models/world';
import { wearTrouble, placesFor } from '../models/gear';
import type { Exit, GameObject, GameState, ItemDefinition, World } from '../models/types';
import { inCombat, mobsHere } from './combat';
import { parseCommand } from './interpreter';
import { canRun, exitGate } from './rules';
import { hasTried, isSearched } from './search';
import { objectToTarget } from './targets';

/** One command in a sequence. A step that is not ready waits on the ones before it. */
export interface NextStep {
  command: string;
  ready: boolean;
}

const MAX_STEPS = 12;

/** This object being open is what the exit is waiting for. */
function guards(object: GameObject, exit: Exit): boolean {
  return exit.requires?.some((need) => need.id === `${object.id}.open`) ?? false;
}

/** The way out that this object is: a door, a stair, a hatch. */
function passageOf(world: World, state: GameState, object: GameObject): Exit | undefined {
  const climbs = object.actions.includes('climb') || object.actions.includes('descend');
  return visibleExits(world, state, state.locationId).find(
    (exit) =>
      exit.label === object.shortName ||
      exit.keywords.includes(object.shortName) ||
      guards(object, exit) ||
      (climbs && object.keywords.some((keyword) => exit.keywords.includes(keyword))),
  );
}

function passageCommand(world: World, state: GameState, object: GameObject, exit: Exit): string {
  if (isVerticalExit(exit)) {
    const verb = exitDirection(world, state.locationId, exit) === 'down' ? 'descend' : 'climb';
    if (object.actions.includes(verb)) return `${verb} ${object.shortName}`;
  }
  if (exit.easy) return `climb ${object.shortName}`;
  return `enter ${exit.keywords.includes(object.shortName) ? object.shortName : exit.label}`;
}

/**
 * What is left to do with an object, in the order it has to be done:
 * disarm, search, take, unlock, open, go through.
 */
function mainSteps(world: World, state: GameState, object: GameObject, trapSeen: boolean): NextStep[] {
  const steps: NextStep[] = [];
  const own = objectState(state, world, object.id);
  const noun = object.shortName;
  const can = (action: string) => object.actions.includes(action);
  let clear = true;

  const trapped = trapStateOf(world, state, object.id) === 'armed';
  if (trapped && can('disarm') && trapSeen) {
    steps.push({ command: `disarm ${noun}`, ready: true });
    clear = false;
  }
  // Opening a container is how it is searched.
  if (can('search') && !object.contents && !isSearched(world, state, object.id)) {
    steps.push({ command: `search ${noun}`, ready: clear });
  }
  if (can('take') && object.itemId) {
    // A hook or a hollow is only where the thing was found; name the thing.
    const prize = object.hidden ? `take ${world.items[object.itemId]?.name.toLowerCase()}` : '';
    const parsed = prize ? parseCommand(prize, world, state) : undefined;
    const understood = parsed?.kind === 'action' && parsed.request.target?.ref.id === object.id;
    steps.push({ command: understood ? prize : `take ${noun}`, ready: clear });
  }

  if (own.locked === true) {
    if (can('unlock') && holdsKeyFor(world, state, object.id)) {
      steps.push({ command: `unlock ${noun}`, ready: true });
    } else if (can('pick_lock') && own.lockDamaged !== true) {
      steps.push({ command: `pick lock on ${noun}`, ready: true });
    } else if (can('attack')) {
      steps.push({ command: `force ${noun}`, ready: true });
    } else if (can('unlock')) {
      steps.push({ command: `unlock ${noun}`, ready: false });
    }
    // With the key in hand, opening and entering turn it on the way.
    clear = clear && opensEasily(world, state, object.id);
  }
  if (can('open') && own.open !== true) {
    steps.push({ command: `open ${noun}`, ready: clear });
  }

  // Shut, it may still hold something; open, only what is there counts.
  if (isContainer(object) && (own.looted !== true || itemsInside(state, object.id).length > 0)) {
    steps.push({ command: `get all ${noun}`, ready: own.open === true });
  }

  const exit = passageOf(world, state, object);
  if (exit) {
    steps.push({
      command: passageCommand(world, state, object, exit),
      ready: clear && (guards(object, exit) || exitGate(world, state, exit).ok),
    });
  }
  return steps;
}

const SIDE_VERBS: Record<string, (noun: string) => string> = {
  push: (noun) => `push ${noun}`,
  pull: (noun) => `pull ${noun}`,
  cut: (noun) => `cut open ${noun}`,
  follow: (noun) => `follow ${noun}`,
  drink: (noun) => `drink from ${noun}`,
  listen: (noun) => `listen at ${noun}`,
};

/** Main steps, then anything else worth trying once. */
export function stepsFor(
  world: World,
  state: GameState,
  object: GameObject,
  /** Set while the player is examining it, before that has been recorded. */
  looking = false,
): NextStep[] {
  const trapSeen = looking || trapSpotted(world, state, object.id);
  const steps = mainSteps(world, state, object, trapSeen);
  const own = objectState(state, world, object.id);
  // Only a closer look earns the less obvious ideas.
  if (!looking && !hasTried(state, 'examine', object.id)) return steps;
  for (const [id, phrase] of Object.entries(SIDE_VERBS)) {
    if (!object.actions.includes(id) || hasTried(state, id, object.id)) continue;
    if ((id === 'push' || id === 'pull') && object.actions.includes('open')) continue;
    if (id === 'cut' && own.cut === true) continue;
    const finds = object.reveals?.[id];
    if (finds && finds.every((found) => state.discovered.includes(found))) continue;
    const action = world.actions[id];
    if (!action || !canRun(world, state, action, objectToTarget(object)).ok) continue;
    steps.push({ command: phrase(object.shortName), ready: true });
  }
  return steps;
}

function itemSteps(state: GameState, item: ItemDefinition): NextStep[] {
  const entry = state.character.inventory.find((held) => held.itemId === item.id);
  if (!entry) return [];
  const steps: NextStep[] = [];
  if (item.readText) {
    const isOpen = entry.state?.open === true;
    if (!isOpen) steps.push({ command: `open ${item.shortName}`, ready: true });
    steps.push({ command: `read ${item.shortName}`, ready: isOpen });
  }
  if (item.slot && !wearTrouble(state.character, item) && !placesFor(item).some((slot) => state.character.equipment[slot] === item.id)) {
    steps.push({
      command: `${item.slot === 'weapon' ? 'wield' : 'wear'} ${item.shortName}`,
      ready: true,
    });
  }
  return steps;
}

/**
 * The sequence to offer above the command box, worked out from the state alone
 * so it is right after a reload, a fight, or a search that ran on the clock.
 */
export function nextSteps(world: World, state: GameState): NextStep[] {
  if (state.gameOver) return [];
  const foes = mobsHere(world, state);
  if (inCombat(world, state)) {
    return foes
      .filter((foe) => foes.length > 1 && foe.id !== state.combatTarget)
      .map((foe) => ({ command: `attack ${foe.def.shortName}`, ready: true }));
  }

  const steps: NextStep[] = [];
  const here = visibleObjects(world, state, state.locationId);
  const last = state.lastTarget;

  // Whatever the player last dealt with.
  const focus = last?.type === 'object' ? here.find((object) => object.id === last.id) : undefined;
  if (focus) {
    steps.push(...stepsFor(world, state, focus));
    if (!hasTried(state, 'examine', focus.id)) {
      steps.push({ command: `examine ${focus.shortName}`, ready: true });
    }
  } else if (last) {
    const itemId = last.type === 'item' ? last.id : world.objects[last.id]?.itemId;
    const item = itemId ? world.items[itemId] : undefined;
    if (item) steps.push(...itemSteps(state, item));
  }

  // Anything a search has turned up, anything a key fits, and interactive room fixtures.
  for (const object of here) {
    if (object === focus) continue;
    const own = objectState(state, world, object.id);
    const locked = own.locked === true;
    const full = own.open === true && itemsInside(state, object.id).length > 0;
    if (object.hidden || full || object.id === CORPSE_ID || (locked && holdsKeyFor(world, state, object.id))) {
      steps.push(...mainSteps(world, state, object, trapSpotted(world, state, object.id)));
    } else if (object.kind !== 'npc') {
      const objSteps = stepsFor(world, state, object);
      if (objSteps.length > 0) steps.push(...objSteps);
      else if (object.actions.includes('examine') && !hasTried(state, 'examine', object.id)) {
        steps.push({ command: `examine ${object.shortName}`, ready: true });
      }
    }
  }
  const room = world.locations[state.locationId];
  if (room?.dig && !state.dug?.includes(room.id)) {
    steps.push({ command: 'dig', ready: true });
  }

  if (
    here.some((object) => object.actions.includes('offer')) &&
    state.character.inventory.some((entry) => world.items[entry.itemId]?.miniature)
  ) {
    steps.push({ command: 'offer miniatures', ready: true });
  }
  if (here.some((object) => object.shop)) steps.push({ command: 'list', ready: true });
  for (const person of here.filter((object) => object.topics?.length)) {
    steps.push({ command: `talk to ${person.shortName}`, ready: true });
  }
  const { hp } = state.character;
  if (hp.current < hp.max / 2 && !state.resting) steps.push({ command: 'rest', ready: true });

  for (const foe of foes) {
    steps.push({ command: `consider ${foe.def.shortName}`, ready: true });
    steps.push({ command: `attack ${foe.def.shortName}`, ready: true });
  }

  const unique = steps.filter(
    (step, index) => steps.findIndex((other) => other.command === step.command) === index,
  );
  // Picking up a find comes before anything else it might be needed for.
  const finds = unique.filter((step) => step.ready && step.command.startsWith('take '));
  const ordered = [...finds, ...unique.filter((step) => !finds.includes(step))];
  return ordered.slice(0, MAX_STEPS);
}
