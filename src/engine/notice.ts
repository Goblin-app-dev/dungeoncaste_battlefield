import { ATTRIBUTES, ATTRIBUTE_LABELS } from '../models/stats';
import type { ActionId, GameState, MobDefinition, World } from '../models/types';
import { beginBattlefield } from './battlefield';
import { drawAt, happens, taskChance } from './chance';
import { mobsHere, type LiveMob } from './combat';
import { joinList } from './describe';
import { goHome, mobIdsIn } from './din';
import { kindOf } from './foes';
import { log } from './state';
import { ALERTNESS } from '../models/difficulty';
import { tooHeavy } from '../models/gear';
import { whyAttacks } from './temper';

/**
 * Who notices what. Stealth is for coming into a room where something would attack on sight:
 * it may not see you, until you do something it would hear. Lore is for knowing what you face.
 */

/** Things done quietly enough. An attack is not, but it gets its first blow in. */
const QUIET: ActionId[] = ['ambush', 'look', 'examine', 'consider', 'listen', 'move', 'climb', 'descend', 'wait', 'attack'];

const watchers = (world: World, state: GameState): LiveMob[] =>
  mobsHere(world, state).filter((mob) => whyAttacks(mob.def, { engaged: mob.state.engaged }) === 'sight');

const named = (mobs: LiveMob[]) => joinList(mobs.map((mob) => mob.def.name));

/** Called on the way into a room (or when toggling stealth on in a room). */
export function slipIn(world: World, state: GameState): void {
  goHome(state);
  delete state.unseen;
  delete state.joining;
  if (!state.stealth) return;
  const here = watchers(world, state);
  if (here.length === 0 || mobsHere(world, state).some((mob) => mob.state.engaged)) return;
  const heavy = tooHeavy(world, state.character);
  if (heavy) {
    delete state.stealth;
    if (!state.tally.heavy) log(state, 'system', `Nobody creeps in a ${heavy.shortName}. While you wear anything heavy you will not go unseen.`);
    state.tally.heavy = 1;
    return;
  }
  // Each of them has a chance to see you, so the sharpest is what counts.
  const chance = Math.min(
    ...here.map((mob) => taskChance(world, state.character, 'stealth', ALERTNESS[mob.def.alertness], mob.def.level)),
  );
  if (!happens(state, chance)) return;
  state.unseen = state.locationId;
  log(state, 'success', `${named(here)} ${here.length > 1 ? 'have' : 'has'} not noticed you.`);
}

/** Anything but looking about gives the player away. */
export function makeNoise(world: World, state: GameState, action: ActionId): void {
  if (state.unseen !== state.locationId || QUIET.includes(action)) return;
  const here = watchers(world, state);
  delete state.unseen;
  if (here.length > 0) log(state, 'harm', `${named(here)} ${here.length > 1 ? 'notice' : 'notices'} you.`);
}

/** What ends the patience of the wary. Breaking a thing counts too. */
const DISTURBS: ActionId[] = ['open', 'take', 'push', 'pull', 'cut', 'knock'];

export const disturbs = (action: ActionId, atThing: boolean): boolean =>
  DISTURBS.includes(action) || (action === 'attack' && atThing);

/** Something loud has been done here, or something opened, broken or taken. */
export function rouse(world: World, state: GameState): void {
  for (const mob of mobsHere(world, state)) {
    if (whyAttacks(mob.def, { engaged: mob.state.engaged, unseen: true, provoked: true }) !== 'provoked') continue;
    mob.state.engaged = true;
    state.combat = true;
    beginBattlefield(world, state);
    state.combatTarget ??= mob.id;
    log(state, 'harm', `${mob.def.name} will not have that, and comes at you.`);
  }
}

/**
 * Run once a beat of a fight, after the blows. Whoever would join takes a beat over it,
 * and is in the fight from the next.
 */
export function joinIn(world: World, state: GameState): void {
  const fighting = mobIdsIn(world, state, state.locationId).filter((id) => state.mobs[id]?.engaged);
  const about: string[] = [];
  for (const mob of mobsHere(world, state)) {
    const why = whyAttacks(mob.def, { engaged: mob.state.engaged, unseen: state.unseen === state.locationId, fighting });
    if (why !== 'kin' && why !== 'brawl') continue;
    if (!state.joining?.includes(mob.id)) {
      about.push(mob.id);
      continue;
    }
    mob.state.engaged = true;
    const how = why === 'kin' ? 'comes to the side of its own kind' : 'throws itself into the fight';
    log(state, 'harm', `${mob.def.name} ${how}.`, 'foe');
  }
  if (about.length > 0) state.joining = about;
  else delete state.joining;
}

/** Knowing a monster or not is settled once for each level, so asking again does not help. */
function knows(world: World, state: GameState, def: MobDefinition): boolean {
  const place = [...kindOf(def.id)].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 900_000, state.character.level);
  return drawAt(state.seed, 8_000_000 + place) < taskChance(world, state.character, 'lore', 'average', def.level);
}

/** What CONSIDER adds for someone who has read about it, or fought it before. */
export function loreOf(world: World, state: GameState, def: MobDefinition): string {
  const fought = (state.tally[`kill:${kindOf(def.id)}`] ?? 0) > 0;
  if (!fought && !knows(world, state, def)) return 'You have never heard how one fights.';
  const order = [...ATTRIBUTES].sort((a, b) => def.attributes[b] - def.attributes[a]);
  const skills = def.skills.map((skill) => skill.name);
  return [
    `You know its kind: strong in ${ATTRIBUTE_LABELS[order[0]!]}, weak in ${ATTRIBUTE_LABELS[order.at(-1)!]}.`,
    skills.length > 0 ? `It uses ${joinList(skills)}.` : '',
    (def.regrows ?? 1) > 1 ? 'Its wounds close fast if you leave it.' : '',
  ]
    .filter(Boolean)
    .join(' ');
}
