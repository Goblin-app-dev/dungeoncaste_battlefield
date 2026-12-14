/**
 * The states monsters leave on a player. They live on the fight, so they end with it, and run on
 * the shared effect rules. Time is counted in the player's own beats.
 */
import type { GameState, MobDefinition, MobId, MobSkill } from '../models/types';
import { apply, damageOverTime, has, immuneTo, noEffects, settle, stacksOf, type EffectId } from './effects';
import { log } from './state';

/** A stack of bleed, burn or poison, as a share of its giver's plain blow. */
const DOT_SHARE = 0.2;

export const AFFLICTION_WORDS: Partial<Record<EffectId, string>> = {
  stagger: 'staggered', bleed: 'bleeding', burn: 'burning', poison: 'poisoned', sunder: 'armour rent',
  rooted: 'rooted', silence: 'silenced', curse: 'cursed', chill: 'chilled', blind: 'blinded',
  disarmed: 'disarmed', taunted: 'taunted', revealed: 'revealed', fear: 'afraid',
};

export const afflicted = (state: GameState, id: EffectId): boolean =>
  state.fight?.effects !== undefined && has(state.fight.effects, id, state.fight.beat);

export const afflictedStacks = (state: GameState, id: EffectId): number =>
  state.fight?.effects ? stacksOf(state.fight.effects, id, state.fight.beat) : 0;

/** "bleeding x2", and so on, for whatever is on the player now. */
export const afflictionList = (state: GameState): string[] =>
  (Object.keys(AFFLICTION_WORDS) as EffectId[])
    .filter((id) => afflicted(state, id))
    .map((id) => `${AFFLICTION_WORDS[id]}${afflictedStacks(state, id) > 1 ? ` x${afflictedStacks(state, id)}` : ''}`);

/** Who is being made to be attacked, if anybody. */
export const taunter = (state: GameState): MobId | undefined =>
  afflicted(state, 'taunted') ? (state.fight!.effects!.active.taunted!.by as MobId) : undefined;

/** A monster's skill has landed: whatever it carries takes hold from the player's next beat. */
export function afflict(state: GameState, skill: MobSkill, def: MobDefinition): void {
  const { fight } = state;
  if (!fight || !skill.gives) return;
  const id = skill.gives;
  const effects = (fight.effects ??= noEffects());
  if (immuneTo(effects, id, fight.beat)) return;
  const amount = Math.max(1, Math.round(((def.damage[0] + def.damage[1]) / 2) * DOT_SHARE));
  if (!apply(effects, id, fight.beat + 1, skill.beats ?? 1, { amount, by: def.id })) return;
  if (id === 'revealed') {
    delete state.unseen;
    delete state.stealth;
  }
  log(state, 'harm', `You are ${AFFLICTION_WORDS[id] ?? id}.`, 'foe');
}

/** The start of a beat: what has run out ends, and what bleeds or burns takes its share. */
export function tickAfflictions(state: GameState): void {
  const { fight } = state;
  if (!fight?.effects) return;
  settle(fight.effects, fight.beat);
  const { hp } = state.character;
  // Never the last of the health: a death comes from a blow.
  const harm = Math.min(hp.current - 1, damageOverTime(fight.effects, fight.beat));
  if (harm <= 0) return;
  hp.current -= harm;
  log(state, 'harm', `Your wounds cost you ${harm}. You have ${hp.current} of ${hp.max}.`, 'foe');
}
