import { gearPower, mendShield } from '../models/gear';
import { attributeValue, skillModifier } from '../models/character';
import { maxSpirit } from '../models/rework';
import type { Character, GameState, MobDefinition, MobState, World } from '../models/types';
import { visibleObjects } from '../models/world';
import { log } from './state';

/**
 * Wounds close a little on every beat, for monsters as for players: the same share of full
 * health, and faster with Endurance. Sitting down is five times as fast, and a place to rest
 * beside can make that faster still. Nothing heals in a fight unless a skill says so.
 */
const STANDING = 0.01;
const RESTING = 0.05;
/** This much Endurance doubles it. */
const TWICE_AT = 50;

/** Percent of full health that comes back each beat. */
export function recoveryPercent(endurance: number, resting = false, times = 1): number {
  return 100 * (resting ? RESTING : STANDING) * (1 + endurance / TWICE_AT) * times;
}

/** Whole points owed, with what is left over kept for the next beat. */
function owed(holder: { mending?: number }, amount: number): number {
  const all = amount + (holder.mending ?? 0) + 1e-9;
  holder.mending = all - Math.floor(all);
  return Math.floor(all);
}

/** How many times as fast resting is here. The fountain is the one to look for. */
export function restTimes(world: World, state: GameState): number {
  return Math.max(1, ...visibleObjects(world, state, state.locationId).map((object) => object.restful ?? 1));
}

/** The player's, as they are now. */
export function playerRecovery(world: World, state: GameState): number {
  const { character, resting } = state;
  const times = (resting ? restTimes(world, state) : 1) * (character.fed?.times ?? 1);
  return recoveryPercent(attributeValue(world, character, 'endurance'), resting, times) * (1 + gearPower(world, character, 'mending') / 100);
}

/** Percent of full spirit a beat of meditation gathers. */
export const meditatePercent = (world: World, character: Character): number =>
  8 + 0.25 * skillModifier(world, character, 'meditation');

/** One beat away from a fight. Returns whether it made a difference. */
export function mendPlayer(world: World, state: GameState): boolean {
  const { character } = state;
  const { hp } = character;
  // A shield comes back whether or not you are hurt.
  const shield = mendShield(character);
  // No figure means full; spirit spent in a fight stays spent until time gives it back.
  const most = maxSpirit(character);
  const spent = character.spirit !== undefined && character.spirit < most;
  const meditating = Boolean(state.resting && state.meditating);
  if (!spent) delete character.spirit;
  if (!spent && (meditating || hp.current >= hp.max)) {
    state.resting = undefined;
    return shield;
  }
  if (spent) {
    const percent = meditating
      ? meditatePercent(world, character)
      : playerRecovery(world, state) * (1 + attributeValue(world, character, 'resolve') / 100);
    const spirit = character.spirit! + (most * percent * (1 + gearPower(world, character, 'spirit') / 100)) / 100;
    if (spirit < most) character.spirit = spirit;
    else delete character.spirit;
  }
  const healed = meditating ? 0 : owed(character, (hp.max * playerRecovery(world, state)) / 100);
  hp.current = Math.min(hp.max, hp.current + healed);
  if (character.fed && (character.fed.beats -= 1) <= 0) {
    delete character.fed;
    log(state, 'narrative', 'What you ate has done its work.');
  }
  if (hp.current === hp.max) delete character.mending;
  if ((meditating || hp.current === hp.max) && character.spirit === undefined) {
    if (state.resting) {
      log(state, 'narrative', meditating ? 'Your mind is clear again, and you get to your feet.' : `You are whole again, and get to your feet. Health ${hp.max} of ${hp.max}.`);
    }
    state.resting = undefined;
  }
  return shield || healed > 0 || spent;
}

/** One beat for a monster that nobody is fighting. Returns whether it made a difference. */
export function mendMob(def: MobDefinition, mob: MobState): boolean {
  delete mob.spirit;
  delete mob.beats;
  if (mob.hp >= def.hp) return false;
  const percent = recoveryPercent(def.attributes.endurance, false, def.regrows);
  const healed = owed(mob, (def.hp * percent) / 100);
  mob.hp = Math.min(def.hp, mob.hp + healed);
  return healed > 0;
}
