import { SPIRIT_SHARE_PER_BEAT, draughtShare, maxSpirit } from '../models/rework';
import { offWeapon } from '../models/gear';
import { genId, ownId, pieceOf, tierAt, type Rarity } from './gearGen';
import { ARTS, type ArtId, type ArtOp } from '../data/combatSkills';
import { ART_PREFIX, artBlock, tierOf, twoHandPenalty, usable } from './artFight';
import {
  addItem,
  attributeValue,
  hasItem,
  skillModifier,
} from '../models/character';
import { swapWeapons } from '../models/progression';
import { suitTotal } from '../models/cards';
import { CHECK_PERCENT, statPercent } from '../models/stats';
import { CORPSE_ID, getLocation, insideKey } from '../models/world';
import type {
  ActionOutcome,
  Aid,
  AutoId,
  Effect,
  GameState,
  BattlefieldState,
  InventoryEntry,
  ItemDefinition,
  MobDefinition,
  MobRank,
  MobId,
  MobSkill,
  MobState,
  RangeType,
  World, PowerId } from '../models/types';
import { LEVEL_PERCENT, attempt, between, chanceWith, drawAt, happens } from './chance';
import { HIT_CHANCE, RANK_LABELS, kindOf, miniatureId, scaled, spiritBack } from './foes';
import { OWN_HEARTS, sharesOf, type ActiveSkill, type FoeTag } from '../data/skills';
import { dropsCard } from './cards';
import {
  PROMOTE_AT,
  SKILL_PREFIX,
  SKILL_REST,
  SKILL_SHARE,
  STATE,
  addTags,
  beatNow,
  bolster,
  damageBonus,
  endFight,
  extraCritical,
  fightOf,
  gainSpirit,
  gainVengeance,
  gainWard,
  giveAid,
  harmTimes,
  strength,
  hasAspect,
  hasRoyal,
  hasTag,
  healingTimes,
  isSupport,
  skillAim,
  GUARD_ALONE,
  hitPenalty,
  mobArmour,
  skillCost,
  skillNamed,
  skillWait,
  skillsReady,
  slipAway,
  stacksOf,
  wardTimes,
} from './royalFight';
import { lockedCards } from '../models/royals';
import { COINS, gearPower, gearSoak, gearEvasion, handWeapon, heldShield, money, moneyFrom, takeOnShield, weaponDamage, placesFor } from '../models/gear';
import { loreOf } from './notice';
import { goHome, mobIdsIn, wanderStep } from './din';
import { tickWastePurge } from './waste';
import { tickFrostpeakTrial } from './frostpeak';
import { tickArena } from './arena';
import {
  PLAYER_UNIT,
  canUseMonsterSkill,
  canUseRoyalSkill,
  checkPlayerTargetReach,
  clearBattlefield,
  distanceBetween,
  getLegalMoveSquares,
  inWeaponRange,
  weaponRange,
  moveUnit,
  chebyshev,
  type GridCoord,
  getMonsterSkillSpec,
  getRoyalSkillSpec,
  refreshBeatBattlefield,
  removeBattlefieldUnit,
  beginBattlefield,
  stageAmbush,
  stepUnitAway,
  stepUnitCloser,
} from './battlefield';
import { applyEffects } from './rules';
import { afflict, afflicted, afflictedStacks, taunter, tickAfflictions } from './afflictions';
import { alertWords, armourWords, temperWords, whyAttacks } from './temper';
import { theirBlow, yourBlow } from './wording';
import { tally } from './records';
import { mendMob } from './recovery';
import { log } from './state';

/**
 * Combat follows the classic MUD shape: one pulse drives every blow, each blow
 * has a percent chance to land and then does its weapon's damage. Typing does
 * not buy extra swings; it only changes what you are doing when the pulse lands.
 */

export const UNARMED_DAMAGE: [number, number] = [1, 3];
/** Turns before a slain mob walks again, unless its definition says otherwise. */
export const RESPAWN_TURNS = 60;

export interface LiveMob {
  id: MobId;
  def: MobDefinition;
  state: MobState;
}

/** Every mob still breathing in the player's room. */
export function mobsHere(world: World, state: GameState): LiveMob[] {
  return mobIdsIn(world, state, state.locationId)
    .map((id) => {
      const def = world.mobs[id];
      return { id, def: def && scaled(def, state.mobs[id]?.players), state: state.mobs[id] };
    })
    .filter(
      (mob): mob is LiveMob =>
        Boolean(mob.def) && Boolean(mob.state?.alive) && !mob.state?.dormant,
    );
}

/** Mobs that will swing this pulse: those that attack on sight and have seen the player, and anything roused. */
export function hostileMobs(world: World, state: GameState): LiveMob[] {
  return mobsHere(world, state).filter((mob) =>
    Boolean(whyAttacks(mob.def, { engaged: mob.state.engaged, unseen: state.unseen === state.locationId })),
  );
}

/**
 * A fight, once begun, runs until the room is cleared or the player leaves it,
 * so killing the one hostile mob does not drop the rest out of the frame.
 */
export function inCombat(world: World, state: GameState): boolean {
  if (hostileMobs(world, state).length > 0) return true;
  // Training foes never join in: each fights only if the player strikes it.
  return Boolean(state.combat) && mobsHere(world, state).some((mob) => mob.def.rank !== 'training');
}

/** Aim the player's blows at one mob without spending a turn. */
export function aimAt(world: World, state: GameState, mobId: MobId): boolean {
  const target = mobsHere(world, state).find((mob) => mob.id === mobId);
  if (!target) return false;
  state.combatTarget = mobId;
  return true;
}

/* --------------------------------------------------------------- numbers */

/** Percent added to your chance to hit. */
export function playerAttackBonus(world: World, state: GameState): number {
  return skillModifier(world, state.character, 'combat') - (afflicted(state, 'blind') ? 80 : 0);
}

/** However nimble, half of what would have hit still does. */
const DEFENCE_MOST = 50;

/** Percent a foe loses when swinging at you, before skills. */
export function playerDefence(world: World, state: GameState): number {
  return Math.min(
    DEFENCE_MOST,
    statPercent('agility', attributeValue(world, state.character, 'agility')) +
      suitTotal(state.character, 'spades') +
      gearEvasion(world, state.character),
  );
}

export function playerDamage(world: World, state: GameState): [number, number] {
  if (afflicted(state, 'disarmed')) return UNARMED_DAMAGE;
  const weapon = handWeapon(world, state.character);
  return weapon ? (weapon.damage ?? weaponDamage(weapon.level ?? 1)) : UNARMED_DAMAGE;
}

/** A blow at a thing that does not move or bleed: a lid, a wall. */
export function objectBlow(world: World, state: GameState): number {
  return Math.round(between(state, playerDamage(world, state)) * (1 + strength(world, state) / 100));
}

export function playerHitChance(world: World, state: GameState, def: MobDefinition): number {
  return chanceWith(
    HIT_CHANCE,
    playerAttackBonus(world, state) +
      gearPower(world, state.character, 'accuracy') -
      statPercent('agility', def.attributes.agility) +
      (state.character.level - def.level) * LEVEL_PERCENT,
  );
}

export function mobHitChance(world: World, state: GameState, def: MobDefinition): number {
  return chanceWith(
    HIT_CHANCE,
    statPercent('precision', def.attributes.precision) -
      playerDefence(world, state) +
      (def.level - state.character.level) * LEVEL_PERCENT -
      hitPenalty(state, state.mobs[def.id]),
  );
}

/** Percent chance of getting away from something of your own level, before stats. */
const FLEE_BASE = 75;

export function fleeChance(world: World, state: GameState): number {
  const foes = hostileMobs(world, state);
  const toughest = Math.max(1, ...foes.map((foe) => foe.def.level));
  // The sharpest thing in the fight is the one that cuts you off.
  const wits = Math.max(
    0,
    ...foes
      .filter((foe) => !hasTag(state, foe.state, 'rooted'))
      .map((foe) => foe.def.attributes.wits * CHECK_PERCENT),
  );
  return chanceWith(
    FLEE_BASE,
    attributeValue(world, state.character, 'agility') * CHECK_PERCENT -
      wits +
      suitTotal(state.character, 'spades') +
      slipAway(state) +
      Math.min(0, state.character.level - toughest) * LEVEL_PERCENT,
  );
}

/* --------------------------------------------------------------- healing */

export function playerSpirit(state: GameState): number {
  return state.character.spirit ?? maxSpirit(state.character);
}

/** The three kinds of draught: health, spirit, or both at once. */
export type DraughtKind = 'health' | 'spirit' | 'twin';

export function draughtKind(item: ItemDefinition | undefined): DraughtKind | undefined {
  if (!item?.draught) return undefined;
  if (!('spirit' in item.draught)) return 'health';
  return item.draught.both ? 'twin' : 'spirit';
}

/** Drinks of this item left across every bottle carried: the opened one, and the full ones. */
export function drinksLeft(world: World, character: GameState['character'], itemId: string): number {
  const per = world.items[itemId]?.drinks ?? 1;
  return character.inventory
    .filter((entry) => entry.itemId === itemId && entry.qty > 0)
    .reduce((sum, entry) => sum + entry.qty * per - (per - Math.min(per, entry.drinks ?? per)), 0);
}

/** The draught of a kind to drink next, the lowest tier carried, and the drinks of that kind carried in all. */
export function nextDraught(world: World, state: GameState, kind: DraughtKind): { item?: ItemDefinition; drinks: number } {
  const ids = [...new Set(state.character.inventory.map((entry) => entry.itemId))].filter(
    (id) => draughtKind(world.items[id]) === kind && drinksLeft(world, state.character, id) > 0,
  );
  const items = ids.map((id) => world.items[id]!).sort((a, b) => (a.level ?? 0) - (b.level ?? 0) || (a.drinks ?? 1) - (b.drinks ?? 1));
  return { item: items[0], drinks: ids.reduce((sum, id) => sum + drinksLeft(world, state.character, id), 0) };
}

/** The healing draught to drink automatically: the lowest tier carried, since every tier mends as much. */
export function bestHealingDraught(world: World, state: GameState): ItemDefinition | undefined {
  if (draughtWait(state) > 0) return undefined;
  return nextDraught(world, state, 'health').item;
}

/** One drink from the opened bottle; a bottle drunk dry goes. */
function sip(state: GameState, item: ItemDefinition): { effects: Effect[]; left: number } {
  const per = item.drinks ?? 1;
  const mine = state.character.inventory.filter((entry) => entry.itemId === item.id && entry.qty > 0);
  const entry = mine.find((each) => !each.outcasteBound) ?? mine[0];
  if (!entry) return { effects: [], left: 0 };
  const left = Math.min(per, entry.drinks ?? per) - 1;
  if (left > 0) {
    entry.drinks = left;
    return { effects: [], left };
  }
  delete entry.drinks;
  return { effects: [{ type: 'removeItem', itemId: item.id }], left: 0 };
}

/** What the player has set to happen by itself at this much health, drinking a healing draught first. */
export function autoChoice(world: World, state: GameState): AutoId | undefined {
  const { hp } = state.character;
  const due = (id: AutoId) => (100 * hp.current) / hp.max <= (state.auto?.[id] ?? 0);
  if (state.healing) return undefined;
  if (due('eat') && bestHealingDraught(world, state)) return 'eat';
  return due('flee') ? 'flee' : undefined;
}

/** Beats before another draught will stay down. */
export const DRAUGHT_REST = 10;

/** Percent of health a healing draught gives back, whatever its tier. */
export function draughtPercent(): number {
  return Math.round(draughtShare('health').health * 100);
}

export function draughtWait(state: GameState): number {
  return Math.max(0, (state.fight?.ready.draught ?? 0) - (state.fight?.beat ?? 0));
}

/** Why this draught would be wasted now, or nothing. */
function draughtTrouble(state: GameState, item: ItemDefinition): string | undefined {
  const { hp } = state.character;
  if (item.draught && 'spirit' in item.draught) {
    const full = playerSpirit(state) >= maxSpirit(state.character);
    if (full && !(item.draught.both && hp.current < hp.max)) return 'You have all your spirit.';
  } else if (hp.current >= hp.max) return 'You are not hurt.';
  const wait = draughtWait(state);
  return wait > 0 ? `Another would not stay down yet. Wait ${wait} more ${wait === 1 ? 'beat' : 'beats'}.` : undefined;
}

/** DRINK, in a fight: it takes the next beat. */
export function planDrink(state: GameState, item: ItemDefinition): ActionOutcome {
  const trouble = draughtTrouble(state, item);
  if (trouble) return { tier: 'failure', text: trouble };
  state.healing = item.id;
  return { tier: 'neutral', text: `You reach for the ${item.shortName}.` };
}

export function drinkDraught(state: GameState, item: ItemDefinition): ActionOutcome {
  const trouble = draughtTrouble(state, item);
  if (trouble || !item.draught) return { tier: 'neutral', text: trouble ?? 'That is not for drinking.' };
  if (state.fight) state.fight.ready.draught = state.fight.beat + DRAUGHT_REST;
  const { character } = state;
  const { effects: gone, left } = sip(state, item);
  const still = left > 0 ? ` ${left} ${left === 1 ? 'drink is' : 'drinks are'} left in the bottle.` : '';
  if ('spirit' in item.draught) {
    const share = draughtShare(item.draught.both ? 'combined' : 'spirit');
    const most = maxSpirit(character);
    character.spirit = Math.min(most, playerSpirit(state) + Math.round(most * share.spirit));
    const mended = Math.min(character.hp.max - character.hp.current, Math.round(character.hp.max * share.health));
    return {
      tier: 'success',
      tone: 'aid',
      text: `You drink the ${item.shortName}, and your head clears. You have ${Math.floor(character.spirit)} spirit.${mended > 0 ? ` You recover ${mended}.` : ''}${still}`,
      effects: mended > 0 ? [...gone, { type: 'heal', amount: mended }] : gone,
    };
  }
  const { hp } = character;
  const healed = Math.min(hp.max - hp.current, Math.max(1, Math.round((hp.max * draughtPercent()) / 100)));
  return {
    tier: 'success',
    tone: 'aid',
    text: `You drink the ${item.shortName}. It is warm all the way down. You recover ${healed} and have ${hp.current + healed} of ${hp.max}.${still}`,
    effects: [...gone, { type: 'heal', amount: healed }],
  };
}

/** Bread and the like: no use in a hurry, and a help after one. */
export function eatFood(state: GameState, item: ItemDefinition): ActionOutcome {
  const { food } = item;
  if (!food) return { tier: 'failure', text: 'You have nothing like that to eat.' };
  const { fed } = state.character;
  if (fed && (fed.times > food.times || (fed.times === food.times && fed.beats >= food.beats))) {
    return { tier: 'neutral', text: 'You have eaten as well as that already.' };
  }
  state.character.fed = { ...food };
  return {
    tier: 'success',
    text: `You eat the ${item.shortName}. For a while your wounds will close ${food.times === 2 ? 'twice' : `${food.times} times`} as fast.`,
    effects: [{ type: 'removeItem', itemId: item.id }],
  };
}

function friendNamed(state: GameState, word: string): string | undefined {
  const friends = state.friends ?? [];
  const starts = friends.filter((name) => name.toLowerCase().startsWith(word));
  return friends.find((name) => name.toLowerCase() === word) ?? (starts.length === 1 ? starts[0] : undefined);
}

/** Why a Royal Skill cannot be used from where the player stands, or nothing. */
export function royalSkillBlock(
  world: World,
  state: GameState,
  skill: ActiveSkill,
  targetId?: MobId,
): string | undefined {
  if (!state.battlefield) return undefined;
  if (canUseRoyalSkill(state.battlefield, PLAYER_UNIT, skill.name, targetId)) return undefined;
  const range = getRoyalSkillSpec(skill.name)?.range;
  const target = targetId ? world.mobs[targetId] : undefined;
  if (range === 'adjacent-all') return `${skill.name} needs a foe beside you.`;
  if (range === 'ranged') return `${skill.name} needs room between you and the ${target?.shortName ?? 'foe'}.`;
  return `${skill.name} cannot reach the ${target?.shortName ?? 'foe'} from here.`;
}

/** A royal skill, asked for by name: it takes the next beat, as healing does. */
export function planSkill(world: World, state: GameState, name: string, who?: string): string {
  const skill = skillsReady(state).find((each) => each.name === name);
  if (!skill) {
    const known = skillNamed(name);
    return known && known.level > state.character.level
      ? `${known.name} needs level ${known.level}, and its card locked in a slot.`
      : 'You need to slot and lock the card that has that skill.';
  }
  if (!inCombat(world, state)) return `${skill.name} is for a fight. Attack something first.`;
  const wait = skillWait(state, skill);
  if (wait > 0) return `${skill.name} is ready in ${wait} ${wait === 1 ? 'beat' : 'beats'}.`;
  const cost = skillCost(state, skill);
  if (playerSpirit(state) < cost) {
    return `${skill.name} needs ${cost} spirit and you have ${Math.floor(playerSpirit(state))}.`;
  }
  let to: string | undefined;
  const foe = who && !isSupport(skill)
    ? mobsHere(world, state).find(({ def }) => def.shortName.toLowerCase() === who || def.keywords.includes(who))
    : undefined;
  if (foe) {
    state.combatTarget = foe.id;
  } else if (who) {
    if (!isSupport(skill)) return skill.aids ? `${skill.name} already reaches your whole group here. Only hearts are used on one friend.` : `${skill.name} does nothing for a friend.`;
    const own = state.character.name;
    to = /^(?:me|myself|self)$/.test(who) || who === own.toLowerCase() ? own : friendNamed(state, who);
    if (!to) return `Nobody called ${who} is in your group here.`;
  }
  const blocked = royalSkillBlock(world, state, skill, foe?.id ?? strikeTarget(world, state)?.id);
  if (blocked) return blocked;
  state.healing = `${SKILL_PREFIX}${skill.name}`;
  state.aidTo = to;
  return `You ready ${skill.name}${to && to !== state.character.name ? ` for ${to}` : ''}.`;
}

/** The skills that could be used this very beat. */
export function skillsNow(world: World, state: GameState): ActiveSkill[] {
  if (state.healing || !inCombat(world, state)) return [];
  return skillsReady(state).filter((skill) => skillWait(state, skill) === 0 && playerSpirit(state) >= skillCost(state, skill));
}

/** Who a skill can be pointed at: the ids of foes in reach, or the names of the player and their friends here. */
export function skillTargets(world: World, state: GameState, skill: ActiveSkill): string[] {
  const aim = skillAim(skill);
  if (aim === 'foe') {
    return mobsHere(world, state)
      .map((mob) => mob.id)
      .filter((id) => canUseRoyalSkill(state.battlefield, PLAYER_UNIT, skill.name, id));
  }
  // Nobody takes their own pain.
  if (aim === 'friend') return [...(skill.guard ? [] : [state.character.name]), ...(state.friends ?? [])];
  return [];
}

/** The size of a plain blow, for what is measured against one. */
function plainBlow(world: World, state: GameState): number {
  const [low, high] = playerDamage(world, state);
  return (low + high) / 2;
}

/** Small harms add up over the beats, so that none is rounded away, or up to a whole point. */
const ORC_CHIEF_PHASE2_SKILLS: MobSkill[] = [
  { name: 'Bronze Cleave', every: 2, cost: 20, power: 1.35 },
  { name: 'Concussive Overhead Chop', every: 3, cost: 25, power: 1.45, gives: 'stagger', beats: 1 },
];

/**
 * Triggers The Orc Chief's one-time Corrupted-Packet Phase-2 Rollback when his HP
 * drops to or below 50% of max HP while still alive.
 */
export function maybeTriggerOrcChiefRollback(
  world: World,
  state: GameState,
  mobId: MobId,
  mob: MobState,
): boolean {
  if (mobId !== 'orc-chief' || !mob.alive || mob.hp <= 0 || mob.phase2RollbackTriggered) {
    return false;
  }
  const base = world.mobs[mobId];
  if (!base) return false;
  const maxHp = scaled(base, mob.players).hp;
  if (mob.hp > maxHp * 0.5) return false;

  mob.phase2RollbackTriggered = true;
  mob.phase = 2;
  mob.hp = Math.round(maxHp * 0.85);
  delete mob.tags;
  delete mob.telegraph;
  mob.lookText =
    'The Orc Chief stands panting, gripping a notched bronze battleaxe he was not holding seconds ago, looking wildly between his palms.';
  addTags(state, mob, { confused: 1 }, 0);

  log(
    state,
    'narrative',
    "[SYSTEM] Warning: Entity 'orc-chief' state desync. Rolling back to cached snapshot...",
    'skill',
  );
  log(
    state,
    'narrative',
    `The Orc Chief shouts: "Wait—what?! Where'd my cleaver go?! Didn't you just—?!"`,
    'foe',
  );
  return true;
}

function harm(foe: LiveMob, amount: number, spare = 0): number {
  const owed = amount + (foe.state.carry ?? 0) + 1e-9;
  foe.state.carry = owed - Math.floor(owed);
  const done = Math.max(0, Math.min(foe.state.hp - spare, Math.floor(owed)));
  foe.state.hp -= done;
  return done;
}

function mend(world: World, state: GameState, amount: number): number {
  const { hp } = state.character;
  const healed = Math.min(
    hp.max - hp.current,
    Math.max(1, Math.round(amount * healingTimes(world, state))),
  );
  hp.current += healed;
  return healed;
}

/** A skill the others in the room should hear of. The server passes it on; alone there is nobody to tell. */
function announce(state: GameState, text: string): void {
  if (state.shared) (state.announce ??= []).push(text);
}

/** Harm that needs no aim: bleeding, burning, a storm. Returns what its death brings. */
function wear(
  world: World,
  state: GameState,
  foe: LiveMob,
  amount: number,
  from: string,
): ActionOutcome[] {
  const damage = harm(foe, amount);
  if (damage === 0) return [];
  log(state, 'success', `The ${foe.def.shortName} takes ${damage} from ${from}. It has ${foe.state.hp} left.`, 'skill');
  if (foe.state.hp > 0) maybeTriggerOrcChiefRollback(world, state, foe.id, foe.state);
  return foe.state.hp === 0 ? [fell(world, state, foe.id, 'success')] : [];
}

function healWith(world: World, state: GameState, skill: ActiveSkill, amount: number): number {
  const healed = mend(world, state, amount);
  if (healed > 0) {
    const { hp } = state.character;
    log(state, 'success', `${skill.name} heals you for ${healed} HP (${hp.current}/${hp.max}).`, 'aid');
  }
  return healed;
}

/** What earlier skills still do, at the start of a beat. Returns any deaths. */
function lingering(world: World, state: GameState): ActionOutcome[] {
  const fight = fightOf(state);
  const blow = plainBlow(world, state);
  const deaths: ActionOutcome[] = [];
  const left = fight.lingering ? fight.lingering.until - fight.beat : -1;
  const skill =
    left >= 0 ? skillsReady(state).find((own) => own.name === fight.lingering!.skill) : undefined;
  const each = skill?.each;
  if (skill?.lingers === 'heal') {
    const to = aidFor(state, skill, fight.lingering!.to);
    const heal = Math.max(1, blow * skill.power * healingTimes(world, state));
    if (to === 'self' || to === 'others') healWith(world, state, skill, blow * skill.power * sharesOf(skill).own);
    if (to !== 'self') giveAid(state, { heal, ...sharesOf(skill) }, to);
  }
  if (each?.ward) {
    const ward = Math.max(1, Math.round(blow * each.ward * wardTimes(state)));
    gainWard(state, ward);
    log(state, 'success', `${skill!.name} grants a Ward of ${ward}.`, 'aid');
    giveAid(state, { ward, ...sharesOf(skill!) });
  }
  if (each?.spirit) {
    gainSpirit(state, each.spirit);
    log(state, 'success', `${skill!.name} restores ${each.spirit} spirit.`, 'aid');
    giveAid(state, { spirit: each.spirit, ...sharesOf(skill!) });
  }
  for (const foe of hostileMobs(world, state)) {
    if (
      hasTag(state, foe.state, 'rooted') &&
      hasAspect(state, 'queen of diamonds', 'Aspect of the Quarry')
    ) {
      addTags(state, foe.state, { sunder: 3 }, blow);
    }
    const hurt = (['bleed', 'burn'] as const).filter((tag) => hasTag(state, foe.state, tag));
    // Once a beat, however many are fighting it.
    if (hurt.length > 0 && foe.state.worn !== beatNow(state)) {
      foe.state.worn = beatNow(state);
      const amount = hurt.reduce((sum, tag) => {
        const { stacks, blow: size } = foe.state.tags![tag]!;
        const worse = tag === 'bleed' && hasTag(state, foe.state, 'scythed') ? 1.15 : 1;
        return sum + (stacks * size * worse * STATE.wound) / 100;
      }, 0);
      const words = hurt.map((tag) => (tag === 'bleed' ? 'bleeding' : 'burning')).join(' and ');
      deaths.push(...wear(world, state, foe, amount, words));
    }
    if (!foe.state.alive || !skill) continue;
    const touched = each && (!each.when || hasTag(state, foe.state, each.when));
    const share = (skill.lingers === 'harm' ? skill.power : 0) + (touched ? (each.harm ?? 0) : 0);
    if (share > 0) deaths.push(...wear(world, state, foe, blow * share * weakness(foe.def, undefined, skill), skill.name));
    if (touched) addTags(state, foe.state, each.give, blow);
    if (left === 0) addTags(state, foe.state, each?.last, blow);
  }
  return deaths;
}

const named = (name: string, outcome: ActionOutcome): ActionOutcome => ({ ...outcome, text: `${name}: ${outcome.text}` });

function joined(outcomes: ActionOutcome[]): ActionOutcome {
  return {
    ...outcomes[0]!,
    text: outcomes.map((outcome) => outcome.text).join(' '),
    // A death is the news, whatever else the line says.
    tone: outcomes.some((outcome) => outcome.tone === 'kill') ? 'kill' : outcomes[0]!.tone,
    effects: outcomes.flatMap((outcome) => outcome.effects ?? []),
  };
}

/** Where a skill's help goes: to the one named, else where the skill says, else to the player. */
function aidFor(state: GameState, skill: ActiveSkill, to?: string): 'self' | Aid['to'] {
  const friends = state.friends ?? [];
  if (to && friends.includes(to)) return { name: to };
  if (to || friends.length === 0 || !skill.aids) return 'self';
  return skill.aids === 'group' ? 'others' : 'worst';
}

/** `to` is whom it should help: a friend, or the player by their own name. */
function useSkill(world: World, state: GameState, skill: ActiveSkill, to?: string): ActionOutcome {
  const fight = fightOf(state);
  const blow = plainBlow(world, state);
  const { hp } = state.character;
  const shares = sharesOf(skill);
  const { own } = shares;
  const aid = aidFor(state, skill, to);
  const mine = aid === 'self' || aid === 'others';
  fight.ready[skill.name] = fight.beat + skill.wait + 1;
  announce(state, `${state.character.name} uses ${skill.name}.`);
  fight.rested = fight.beat + SKILL_REST + 1;
  const buffs: string[] = [];
  if (skill.lingers || skill.each) {
    const beats = skill.each?.beats ?? 3;
    fight.lingering = { skill: skill.name, until: fight.beat + beats, to };
    if (skill.lingers === 'heal') buffs.push(`Healing spring (${beats} beats)`);
  }
  if (skill.dodge || (skill.shroudBelow && hp.current < hp.max * skill.shroudBelow)) {
    fight.dodge = true;
    fight.aside = skill.aside;
    buffs.push('Shrouded');
  }
  if (skill.reflect) {
    fight.reflect = skill.reflect;
    fight.brace = skill.brace;
    buffs.push(`Braced (${Math.round(skill.reflect * 100)}% reflect)`);
  }
  if (skill.slip) {
    fight.slip = fight.beat + skill.slip;
    buffs.push(`Slip away (${skill.slip} beats)`);
  }
  const foes = hostileMobs(world, state);
  const shield = (skill.ward ?? 0) + (foes.length > 1 ? (skill.crowdWard ?? 0) : 0) + (skill.guard && aid === 'self' ? GUARD_ALONE : 0);
  const ward = shield > 0 ? Math.max(1, Math.round(blow * shield * wardTimes(state))) : 0;
  // An Aspect that says the group means all of it, whoever was named.
  const everyone = skill.group || aid === 'others';
  if (everyone || aid === 'self') {
    if (ward > 0) {
      const ownWard = Math.max(1, Math.round(ward * own));
      gainWard(state, ownWard);
      buffs.push(`Ward +${ownWard}`);
    }
    if (skill.bolster) {
      bolster(state, skill.bolster, own);
      buffs.push(`Bolstered (${skill.bolster} ${skill.bolster === 1 ? 'beat' : 'beats'})`);
    }
  }
  if (ward > 0 || skill.bolster) {
    const gift = { ward, bolster: skill.bolster ?? 0, ...shares };
    if (everyone) giveAid(state, gift);
    else if (aid !== 'self') giveAid(state, gift, aid);
  }
  if (skill.guard && aid !== 'self') giveAid(state, { guard: skill.guard }, aid);
  const vBefore = fight.vengeance;
  if (skill.vengeance) gainVengeance(state, skill.vengeance);
  if (skill.name === 'Cinder Smash' && hp.current < hp.max * 0.7) gainVengeance(state, 1);
  if (fight.vengeance > vBefore) buffs.push(`Vengeance +${fight.vengeance - vBefore} (${fight.vengeance})`);
  if (skill.hush && fight.vengeance >= skill.hush) {
    for (const foe of foes) addTags(state, foe.state, { silenced: 0 }, blow);
  }
  const healing = (share: number) => Math.max(1, blow * share * healingTimes(world, state));
  const healed = skill.heal && mine ? mend(world, state, blow * skill.heal * own) : 0;
  if (healed > 0) buffs.push(`Healed +${healed} HP (${hp.current}/${hp.max})`);
  if (skill.heal && aid !== 'self') giveAid(state, { heal: healing(skill.heal), ...shares }, aid);
  if (skill.heal && skill.share) giveAid(state, { heal: healing(skill.heal * skill.share) });
  if (skill.worst) {
    const single = aid === 'others' ? 'worst' : aid;
    if (single === 'self') {
      const worstHealed = healWith(world, state, skill, blow * skill.worst * own);
      if (worstHealed > 0) buffs.push(`Healed +${worstHealed} HP (${hp.current}/${hp.max})`);
      else buffs.push('Full HP');
    } else {
      giveAid(state, { heal: healing(skill.worst), ...shares }, single);
    }
  }

  let target = strikeTarget(world, state);
  // Shadow Lunge and Meteor Charge carry the player a square in before the blow.
  const reach = getRoyalSkillSpec(skill.name);
  if (target && state.battlefield && reach?.step !== undefined) {
    const steps = reach.step === 'move' ? (state.battlefield.units[PLAYER_UNIT]?.move ?? 0) : reach.step;
    stepUnitCloser(state.battlefield, PLAYER_UNIT, target.id, steps);
  }
  // Gale Cleave sweeps what is beside the player, never a foe picked out across the room.
  if (skill.name === 'Gale Cleave' && state.battlefield) {
    target = foes.find((foe) => distanceBetween(state.battlefield!, PLAYER_UNIT, foe.id) === 1);
  }
  const others = foes.filter((foe) => foe.id !== target?.id);
  // Gale Cleave is a sweep of the blade: only the foes beside the player are caught.
  const spread =
    skill.name === 'Gale Cleave'
      ? others.filter((foe) => {
          const distance = state.battlefield
            ? distanceBetween(state.battlefield, PLAYER_UNIT, foe.id)
            : undefined;
          return distance === undefined || distance === 1;
        })
      : others;
  const health = target?.state.hp ?? 0;
  const main =
    skill.name === 'Gale Cleave'
      ? target
        ? strikeMob(world, state, target.id, skill)
        : ({ tier: 'failure', tone: 'miss', text: 'There is nothing beside you to sweep.' } as ActionOutcome)
      : autoStrike(world, state, skill);
  const dealt = health - (target?.state.hp ?? 0);
  const { splash } = skill;
  const buffText = buffs.length > 0 ? ` [${buffs.join(' · ')}]` : '';
  return joined([
    { ...main, tone: main.tone === 'kill' ? 'kill' : 'skill', text: `${skill.name}! ${main.text}${buffText}` },
    ...(skill.all ? spread.map((foe) => strikeMob(world, state, foe.id, skill, true)) : []),
    ...(splash && dealt > 0
      ? others
          .filter((foe) => hasTag(state, foe.state, splash.tag))
          .flatMap((foe) => wear(world, state, foe, dealt * splash.share, skill.name))
      : []),
  ]);
}

/** What a weapon's reach means when a blow falls short. */
function reachWords(range: RangeType): string {
  if (range === 'missile') return 'a missile weapon needs two squares between you';
  if (range === 'reach') return 'a reach weapon needs it one or two squares away';
  return 'a melee weapon needs it beside you';
}

/** The distances a weapon or skill wants to fight at. */
function rangeBounds(range: RangeType): { min: number; max: number } {
  if (range === 'melee') return { min: 1, max: 1 };
  if (range === 'reach') return { min: 1, max: 2 };
  return { min: 2, max: Number.POSITIVE_INFINITY };
}

/** A queued skill wins over the readied weapon: a bow readied does not keep a Cleave at range. */
function wantedRange(world: World, state: GameState): { min: number; max: number } {
  const planned = state.healing;
  if (planned?.startsWith(SKILL_PREFIX)) {
    const spec = getRoyalSkillSpec(planned.slice(SKILL_PREFIX.length)) as { range?: RangeType } | undefined;
    if (spec?.range) return rangeBounds(spec.range);
  }
  return rangeBounds(weaponRange(world, state));
}

/**
 * Layout 3 has no grid to drag on, so the player's feet are the engine's business.
 * Step in to the range the queued skill or readied weapon wants, and give ground
 * only when nothing is on them: an archer never drags a foe off a groupmate.
 */
export function mudReposition(world: World, state: GameState): string[] {
  const board = state.battlefield;
  const own = board?.units[PLAYER_UNIT];
  if (!board || !own) return [];
  const living = mobsHere(world, state);
  const target =
    living.find((mob) => mob.id === state.combatTarget) ??
    living.find((mob) => mob.state.engaged) ??
    living.find((mob) => mob.def.hostility === 'hostile') ??
    living[0];
  if (!target) return [];
  // Retarget before stepping, so no move is spent walking toward a corpse.
  state.combatTarget = target.id;
  const distance = distanceBetween(board, PLAYER_UNIT, target.id);
  if (distance === undefined) return [];
  const { min, max } = wantedRange(world, state);
  const name = target.def.shortName;
  const lines: string[] = [];
  if (distance > max) {
    const moved = stepUnitCloser(board, PLAYER_UNIT, target.id, own.move);
    own.move = Math.max(0, own.move - moved);
    lines.push(moved > 0 ? `You close on the ${name}.` : `Your path to the ${name} is blocked.`);
    return lines;
  }
  if (distance < min) {
    if (living.some((mob) => mob.state.engaged)) return lines;
    const moved = stepUnitAway(board, PLAYER_UNIT, target.id, Math.min(own.move, min - distance));
    own.move = Math.max(0, own.move - moved);
    lines.push(moved > 0 ? `You give ground from the ${name}.` : 'Your back is against the wall.');
  }
  return lines;
}

/** What the player does with this beat: what they asked for, or a blow. */
export function playerBeat(world: World, state: GameState): ActionOutcome {
  const { character } = state;
  fightOf(state).beat += 1;
  refreshBeatBattlefield(world, state);
  tickAfflictions(state);
  const own = state.battlefield?.units[PLAYER_UNIT];
  if (own) own.move = afflicted(state, 'rooted') ? 0 : Math.max(0, own.move - afflictedStacks(state, 'chill'));
  for (const foe of hostileMobs(world, state)) {
    const unit = state.battlefield?.units[foe.def.id];
    if (unit && hasTag(state, foe.state, 'slowed')) unit.move = Math.floor(unit.move / 2);
  }
  const made = taunter(state);
  if (made && state.mobs[made]?.alive) state.combatTarget = made;
  if (afflicted(state, 'stagger') || afflicted(state, 'unconscious')) {
    state.healing = undefined;
    state.aidTo = undefined;
    return { tier: 'failure', text: 'You are reeling, and get nothing done.' };
  }
  const planned = state.healing;
  const to = state.aidTo;
  state.healing = undefined;
  state.aidTo = undefined;
  const food = planned && hasItem(character, planned) ? world.items[planned] : undefined;
  const skill = skillsReady(state).find((each) => planned === `${SKILL_PREFIX}${each.name}`);
  const blocked = skill ? royalSkillBlock(world, state, skill, strikeTarget(world, state)?.id) : undefined;
  const art = planned?.startsWith(ART_PREFIX) ? (planned.slice(ART_PREFIX.length) as ArtId) : undefined;
  const spent = skill && !blocked ? skillCost(state, skill) : art ? tierOf(state, art)!.spirit : 0;
  const regained = maxSpirit(character) * SPIRIT_SHARE_PER_BEAT + (hasRoyal(state, 'queen of hearts') ? 2 : 0);
  character.spirit = Math.min(maxSpirit(character), playerSpirit(state) - spent + regained);

  const deaths = lingering(world, state);
  // What was burning may have been the last of them.
  if (deaths.length > 0 && !inCombat(world, state)) return joined(deaths);

  const act = (): ActionOutcome => {
    if (blocked) return { tier: 'failure', text: blocked };
    if (food?.draught) return drinkDraught(state, food);
    if (afflicted(state, 'fear')) return { tier: 'failure', text: 'You are too afraid to strike.' };
    if (skill) return useSkill(world, state, skill, to);
    if (art) return useArt(world, state, art);
    return autoStrike(world, state);
  };
  const outcome = act();
  return deaths.length > 0 ? joined([outcome, ...deaths]) : outcome;
}

/**
 * Away from a fight nothing is planned, and spirit is left as it was. The grid is
 * left standing: the player closes it, so the last square of a fight does not
 * vanish the moment the last blow lands.
 */
export function settleSpirit(state: GameState): void {
  // Spirit is left as the fight left it; it comes back with time (recovery.ts).
  delete state.healing;
  delete state.aidTo;
  delete state.joining;
  endFight(state);
  // The grid stays up for the player to close. Moving is free on it once no enemy is engaged (moveUnit),
  // so Move is left as it was: topping it up here let people cross further than their Agility allows.
  if (state.battlefield) state.battlefield.spent = true;
}

/** Damage in whole points. What is left over counts toward the next blow, or a small bonus would be rounded away. */
function whole(state: GameState, side: 'done' | 'taken', amount: number): number {
  const parts = (fightOf(state).parts ??= { done: 0.5, taken: 0.5 });
  const owed = amount + parts[side] + 1e-9;
  parts[side] = owed - Math.floor(owed);
  return Math.max(1, Math.floor(owed));
}

function swing(state: GameState, chance: number): 'miss' | 'hit' | 'critical' {
  const tier = attempt(state, chance);
  if (tier === 'critical-success') return 'critical';
  return tier === 'success' ? 'hit' : 'miss';
}

/* ----------------------------------------------------------------- blows */

/** The player's blow for this pulse: the aimed mob, else the next one standing. */
export function autoStrike(world: World, state: GameState, skill?: ActiveSkill): ActionOutcome {
  const target = strikeTarget(world, state);
  if (!target) return { tier: 'neutral', text: 'There is nothing left to fight.' };
  // Beside others a monster may stand with one of them, so the automatic blow walks over to it.
  const beside = Object.values(state.battlefield?.units ?? {}).some(
    (unit) => unit.side === 'player' && unit.id !== PLAYER_UNIT,
  );
  // With nothing chosen: what is beside you is struck, and a ranged weapon shoots what is not.
  readyFor(world, state, target.id);
  const settled = checkPlayerTargetReach(world, state, target.id).ok;
  const first = beside && !skill && !settled ? closeAndStrike(world, state, target.id) : strikeMob(world, state, target.id, skill);
  const second = skill ? undefined : offBlow(world, state, target.id);
  return second ? joined([first, second]) : first;
}

/** The share of its damage a blade does in the other hand. */
const OFF_HAND = 0.5;

/** The other hand's swing, for those who fight with two blades. */
function offBlow(world: World, state: GameState, mobId: MobId): ActionOutcome | undefined {
  const penalty = twoHandPenalty(world, state);
  const mob = state.mobs[mobId];
  const def = world.mobs[mobId];
  if (penalty === undefined || !mob?.alive || !def || !checkPlayerTargetReach(world, state, mobId).ok) return undefined;
  const blade = offWeapon(world, state.character)!;
  const rolled = swing(state, playerHitChance(world, state, def) - penalty);
  if (rolled === 'miss') return { tier: 'failure', tone: 'miss', text: `Your ${blade.shortName} misses.` };
  const damage = whole(
    state,
    'done',
    between(state, blade.damage ?? playerDamage(world, state)) *
      OFF_HAND *
      weakness(def, blade) *
      (rolled === 'critical' ? 2 : 1) *
      (1 + damageBonus(world, state, mob) / 100) *
      (1 - foeArmour(world, state, def, mob) / 100),
  );
  mob.hp -= Math.min(mob.hp, damage);
  if (mob.hp > 0) maybeTriggerOrcChiefRollback(world, state, mobId, mob);
  return mob.hp > 0
    ? { tier: 'success', tone: 'you', text: `Your ${blade.shortName} takes ${damage}. It has ${mob.hp} left.` }
    : fell(world, state, mobId, 'success');
}

/**
 * Changes weapon sets when the one in hand cannot reach and the other can: in close a
 * ranged weapon is put away for the melee set, or for fists, and at a distance it comes out.
 */
function readyFor(world: World, state: GameState, mobId: MobId): void {
  const { character } = state;
  const { ok, distance } = checkPlayerTargetReach(world, state, mobId);
  if (ok) return;
  if (character.readied ? distance !== 1 : !character.equipment.ranged || distance < 2) return;
  swapWeapons(world, character);
  const inHand = handWeapon(world, character);
  log(state, 'system', inHand ? `You ready the ${inHand.shortName}.` : 'You put your ranged weapon away and raise your fists.');
}

function strikeTarget(world: World, state: GameState): LiveMob | undefined {
  const living = mobsHere(world, state);
  return (
    living.find((mob) => mob.id === state.combatTarget) ??
    living.find((mob) => mob.state.engaged) ??
    living.find((mob) => mob.def.hostility === 'hostile') ??
    living[0]
  );
}

/**
 * Drop out of combat once the room holds nothing alive. The grid stays while
 * anything stands in the room, however far off, and stays after the last of
 * them falls: only the player closes it, or a room change does.
 */
export function endCombatIfClear(world: World, state: GameState): void {
  if (inCombat(world, state)) return;
  state.combat = false;
  state.combatTarget = undefined;
}

function engage(world: World, state: GameState, mob: MobState, mobId: MobId): void {
  mob.engaged = true;
  state.combat = true;
  state.combatTarget = mobId;
  beginBattlefield(world, state, mobId);
}

/**
 * ATTACK opens a fight with one blow. Once a fight is running the pulse does
 * the hitting, so the command only picks the target. That goes for a fight others
 * began too: a free blow for each who joins would be worth more the more there are.
 */
export function attackMob(world: World, state: GameState, mobId: MobId): ActionOutcome {
  const def = world.mobs[mobId];
  const mob = state.mobs[mobId];
  if (def && mob?.alive && (mob.players || inCombat(world, state))) {
    engage(world, state, mob, mobId);
    return { tier: 'neutral', text: `You turn on the ${def.shortName}.` };
  }
  return strikeMob(world, state, mobId);
}

/**
 * ATTACK <foe> WITH <skill>. The skill takes the place of the opening blow. In a fight already
 * running it is readied for the next beat, as the skill's name alone would be.
 */
export function attackWith(world: World, state: GameState, mobId: MobId, skill: ActiveSkill): ActionOutcome {
  const def = world.mobs[mobId];
  const mob = state.mobs[mobId];
  if (!def || !mob?.alive) return attackMob(world, state, mobId);
  const held = skillsReady(state).find((each) => each.name === skill.name);
  if (!held) return { tier: 'neutral', text: planSkill(world, state, skill.name) };
  if (mob.players || inCombat(world, state)) {
    engage(world, state, mob, mobId);
    return { tier: 'neutral', text: `You turn on the ${def.shortName}. ${planSkill(world, state, held.name)}` };
  }
  const cost = skillCost(state, held);
  if (playerSpirit(state) < cost) return { tier: 'neutral', text: `${held.name} needs ${cost} spirit.` };
  // The blow waits for the grid: it is readied, and lands on the first beat.
  engage(world, state, mob, mobId);
  return { tier: 'neutral', text: `You square up to the ${def.shortName}. ${planSkill(world, state, held.name)}` };
}

/** How much a skill would do to this foe now, in plain blows. */
export function skillWorth(world: World, state: GameState, mobId: MobId, skill: ActiveSkill): number {
  const mob = state.mobs[mobId];
  if (!mob) return 0;
  const open = (1 + damageBonus(world, state, mob, skill) / 100) * (1 + extraCritical(world, state, mob, skill) / 100);
  const foes = skill.all ? Math.max(1, hostileMobs(world, state).length) : 1;
  const def = world.mobs[mobId];
  const weapon = handWeapon(world, state.character);
  // Against a plain blow, which a cold weapon has doubled already.
  const weak = def ? weakness(def, weapon, skill) / weakness(def, weapon) : 1;
  const stays = skill.lingers === 'harm' ? skill.power * 3 : 0;
  const each = skill.each && (!skill.each.when || hasTag(state, mob, skill.each.when)) ? (skill.each.harm ?? 0) * skill.each.beats : 0;
  return (skillTimes(state, mob, skill) * open * foes + stays) * weak + each;
}

/** The player's strongest attacks usable on this foe now, strongest first. Skills that add no harm are not attacks. */
export function bestSkills(world: World, state: GameState, mobId: MobId, most = 3): ActiveSkill[] {
  const mob = state.mobs[mobId];
  if (!mob) return [];
  const plain = (1 + damageBonus(world, state, mob) / 100) * (1 + extraCritical(world, state, mob) / 100);
  return skillsReady(state)
    .filter((skill) => skillWait(state, skill) === 0 && skillCost(state, skill) <= playerSpirit(state))
    .map((skill) => ({ skill, worth: skillWorth(world, state, mobId, skill) }))
    .filter(({ worth }) => worth > plain + 1e-9)
    .sort((a, b) => b.worth - a.worth)
    .slice(0, most)
    .map(({ skill }) => skill);
}

/** What a skill multiplies a plain blow by. */
function skillTimes(state: GameState, mob: MobState, skill: ActiveSkill): number {
  const slots = lockedCards(state.character);
  // A queen or jack on its own is a little stronger, so any card is a fair first one.
  const alone = slots.length === 1 && !slots[0]!.startsWith('king') ? 1.15 : 1;
  const burst = skill.detonate ? 1 + stacksOf(state, mob, 'burn') : 1;
  const spent = skill.spend ? stacksOf(state, mob, skill.spend.tag) * skill.spend.each : 0;
  return 1 + skill.power * SKILL_SHARE * burst * alone + (skill.extra ?? 0) + spent;
}

/** For what a kill leaves, worked out apart from the fight's draws. */
const lootDraw = (state: GameState, place: number) => drawAt(state.seed, place + (state.tally.kills ?? 0));

/** The five undead barrow-lords in Trollmoore whose defeat unseals the hidden treasure chamber. */
export const TROLLMOORE_MINIBOSSES = [
  'barrow-seneschal',
  'grave-warden',
  'ashen-jarl',
  'drowned-skald',
  'peat-lich',
] as const;

export const TROLLMOORE_VAULT_SEAL = 'trollmoore-vault-seal';

export const TOYMAKER_HALTED = 'toymaker-production-halted';
export const IRON_FRONT_BUNKERS = ['bunker-mg-west', 'bunker-mg-centre', 'bunker-mg-east'] as const;
export const IRON_FRONT_TUNNELS_OPEN = 'iron-front-bunkers-cleared';
export const PALE_CANTORS = ['pale-cantor-left', 'pale-cantor-right'] as const;

/** True when a boss's wardedBy miniboss guardians are still alive. */
export function isWardedByMinibosses(state: GameState, def: MobDefinition): boolean {
  return Boolean(def.wardedBy?.some((id) => state.mobs[id]?.alive));
}

/** True when the player's current blow carries fire/burning (bypasses Pale One DR). */
export function isFireBlow(world: World, state: GameState, skill?: ActiveSkill): boolean {
  const weapon = handWeapon(world, state.character);
  if (weapon?.fire || (weapon?.powers?.burn ?? 0) > 0) return true;
  if (gearPower(world, state.character, 'burn') > 0) return true;
  if (skill && (skill.detonate || /burn|fire|flame|scorch|ember/i.test(skill.name))) return true;
  return false;
}

/** A skill that chills is made of cold: Frost Lash, Rime Squall, and any other that leaves Chill. */
const isColdSkill = (skill?: ActiveSkill): boolean => skill?.foe?.chill !== undefined;

/** How many times the usual harm a blow does this monster, for what it is weak to. Cold counts once, from the weapon or the skill. */
export function weakness(def: MobDefinition, weapon?: ItemDefinition, skill?: ActiveSkill): number {
  return def.weakTo && (weapon?.cold || isColdSkill(skill)) ? def.weakTo.cold : 1;
}

/** How often a mini-boss or boss leaves a fabled piece on top of its rare one. */
export const FABLED_CHANCE: Partial<Record<MobRank, number>> = { 'mini-boss': 0.15, boss: 0.3 };

/**
 * One kill in five leaves a piece of gear, and a mini-boss or boss always does; boosted in treasure vaults.
 * A monster with gear of its own leaves that, in a tier rolled each time, and all of it the first time it is
 * killed. Any other leaves a piece made for its level.
 */
function gearFrom(world: World, state: GameState, def: MobDefinition): string[] {
  const own = (def.loot ?? []).map((id) => world.items[id]).filter((item): item is ItemDefinition => Boolean(item?.slot));
  const first = own.length > 0 && !state.tally[`kill:${kindOf(def.id)}`];
  const seed = 1 + Math.floor(lootDraw(state, 7_000_000) * 1e6);
  // One of its own pieces, or one for its level, in this tier or in whatever tier comes up.
  const piece = (place: number, tier?: Rarity, item = own[place % own.length]): string => {
    if (item) return ownId(item, tier ?? tierAt(lootDraw(state, 7_700_000 + place * 100_000)), seed + place);
    return tier ? pieceOf(def.level, seed + place, tier) : genId(def.level, seed + place);
  };
  const pick = seed % Math.max(1, own.length);
  const fabled = FABLED_CHANCE[def.prize ?? def.rank];
  if (fabled !== undefined) {
    const drops = first ? own.map((item, index) => piece(index, 'rare', item)) : [piece(pick, 'rare')];
    if (lootDraw(state, 9_000_000) < fabled * 100) drops.push(piece(pick + 1, 'legendary'));
    return drops;
  }
  const boost = world.locations[state.locationId]?.lootBoost ?? 1;
  const drops = first
    ? own.map((item, index) => piece(index, undefined, item))
    : lootDraw(state, 9_000_000) < Math.min(95, 20 * boost) ? [piece(pick)] : [];
  if (drops.length > 0 && boost > 1 && lootDraw(state, 9_500_000) < Math.min(80, 10 * boost)) drops.push(piece(pick + 1));
  return drops;
}

/** Loot that is not worn is unique: a respawned mob does not drop what the world already holds. */
function lootFrom(world: World, state: GameState, def: MobDefinition): string[] {
  const onGround = new Set(
    Object.entries(state.ground)
      // On a server a blade someone else dropped must not cost you yours.
      .filter(([key]) => !state.shared || key.startsWith(insideKey('')))
      .flatMap(([, pile]) => pile)
      .map((entry) => entry.itemId),
  );
  return (def.loot ?? []).filter((itemId) => {
    const item = world.items[itemId];
    return item && !item.slot && !hasItem(state.character, itemId) && !onGround.has(itemId);
  });
}

/** A combat skill, asked for by name: it takes the next beat. */
export function planArt(world: World, state: GameState, id: ArtId, who?: string): string {
  const art = ARTS[id];
  const tier = tierOf(state, id);
  if (!tier) return `You have not learned ${art.name}. Type learn ${art.name.toLowerCase()}.`;
  if ('passive' in art) return `${art.name} is always at work: there is nothing to type.`;
  if (!usable(id)) return `${art.name} is learned, but cannot be used in a fight yet.`;
  if (!inCombat(world, state)) return `${art.name} is for a fight. Attack something first.`;
  const wait = Math.max(0, (fightOf(state).ready[art.name] ?? 0) - fightOf(state).beat - 1);
  if (wait > 0) return `${art.name} is ready in ${wait} ${wait === 1 ? 'beat' : 'beats'}.`;
  if (playerSpirit(state) < tier.spirit) return `${art.name} needs ${tier.spirit} spirit and you have ${Math.floor(playerSpirit(state))}.`;
  const blocked = artBlock(world, state, id);
  if (blocked) return blocked;
  if (who) {
    const foe = mobsHere(world, state).find(({ def }) => def.shortName.toLowerCase() === who || def.keywords.includes(who));
    if (!foe) return `There is no ${who} to use it on.`;
    state.combatTarget = foe.id;
  }
  state.healing = `${ART_PREFIX}${id}`;
  return `You ready ${art.name}.`;
}

/** Spirit an ambush costs. */
const AMBUSH_SPIRIT = 12;

/**
 * AMBUSH opens a fight from stealth that nothing has seen through: half as much
 * again, more for Stealth, a quarter better to go critical, and the foe is left
 * bleeding and staggered. It cannot be done once a fight is running.
 */
export function ambush(world: World, state: GameState, mobId: MobId): ActionOutcome {
  const def = world.mobs[mobId];
  const mob = state.mobs[mobId];
  if (!def || !mob?.alive) return { tier: 'failure', text: 'There is nothing there to ambush.' };
  if (inCombat(world, state)) return { tier: 'failure', text: 'An ambush opens a fight, and this one has begun.' };
  if (state.unseen !== state.locationId) {
    return { tier: 'failure', text: 'You have been seen. Type stealth, and come in unnoticed.' };
  }
  if (playerSpirit(state) < AMBUSH_SPIRIT) return { tier: 'failure', text: `Ambush needs ${AMBUSH_SPIRIT} spirit.` };
  state.character.spirit = playerSpirit(state) - AMBUSH_SPIRIT;
  delete state.unseen;
  mob.engaged = true;
  state.combat = true;
  state.combatTarget = mobId;
  const ranged = handWeapon(world, state.character)?.rangeType === 'missile';
  stageAmbush(world, state, mobId, ranged);
  const rolled = swing(state, playerHitChance(world, state, def));
  if (rolled === 'miss') {
    return { tier: 'failure', tone: 'miss', text: `You ${ranged ? 'shoot' : 'swing'} at the ${def.shortName} and miss.` };
  }
  const critical = rolled === 'critical' || happens(state, extraCritical(world, state, mob, undefined) + 25);
  const share = 1.5 + skillModifier(world, state.character, 'stealth') * 0.005;
  const damage = whole(
    state,
    'done',
    between(state, playerDamage(world, state)) *
      share *
      weakness(def, handWeapon(world, state.character)) *
      (critical ? 2 : 1) *
      (1 + damageBonus(world, state, mob) / 100) *
      (1 - foeArmour(world, state, def, mob) / 100),
  );
  mob.hp -= Math.min(mob.hp, damage);
  if (mob.hp <= 0) return named('Ambush', fell(world, state, mobId, critical ? 'critical-success' : 'success'));
  addTags(state, mob, { bleed: 3, prone: 1 }, plainBlow(world, state));
  maybeTriggerOrcChiefRollback(world, state, mobId, mob);
  return {
    tier: critical ? 'critical-success' : 'success',
    tone: critical ? 'crit' : 'you',
    text: `Ambush! You ${critical ? 'critically ' : ''}hit the ${def.shortName} for ${damage}. It is bleeding and staggered, with ${mob.hp} left.`,
  };
}

/**
 * TAUNT makes a foe come for you, against its Resolve. The second tier calls a
 * second foe, and the third every foe in the room.
 */
function taunt(world: World, state: GameState, mobId: MobId, beats: number, said: ActionOutcome[]): void {
  const rank = state.character.arts?.taunt ?? 1;
  const others = mobsHere(world, state).map((mob) => mob.id).filter((id) => id !== mobId);
  const called = [mobId, ...others.slice(0, rank >= 3 ? others.length : rank - 1)];
  const fight = fightOf(state);
  for (const id of called) {
    const def = world.mobs[id]!;
    const chance = Math.min(90, Math.max(10, 60 + 2 * (attributeValue(world, state.character, 'resolve') - def.attributes.resolve)));
    if (!happens(state, chance)) {
      said.push({ tier: 'failure', tone: 'miss', text: `The ${def.shortName} ignores your taunt.` });
      continue;
    }
    fight.taunts = { ...fight.taunts, [id]: fight.beat + beats };
    said.push({ tier: 'success', text: `The ${def.shortName} comes for you.` });
  }
}

/** Stat against stat: even odds when matched, two in the hundred for each point between. */
export const contestChance = (mine: number, theirs: number, bonus = 0): number =>
  Math.min(90, Math.max(10, 50 + 2 * (mine - theirs) + bonus));

function contest(world: World, state: GameState, mobId: MobId, stat: 'might' | 'agility', bonus: number): boolean {
  return happens(state, contestChance(attributeValue(world, state.character, stat), world.mobs[mobId]!.attributes[stat], bonus));
}

function artOps(world: World, state: GameState, mobId: MobId, name: string, ops: ArtOp[], said: ActionOutcome[]): void {
  for (const op of ops) {
    // What a skill does to yourself needs no foe.
    const def = world.mobs[mobId]!;
    const mob = state.mobs[mobId]!;
    // Passive: they work in the foes' swings, not on a beat of your own.
    if (op.op === 'parry' || op.op === 'evade') continue;
    if (op.op === 'brace') {
      fightOf(state).turtle = { block: op.block, until: fightOf(state).beat + op.rooted - 1 };
      const own = state.battlefield?.units[PLAYER_UNIT];
      if (own) own.move = 0;
      said.push({ tier: 'success', text: `${name}: you get down behind your shield.` });
      continue;
    }
    if (!mob.alive) continue;
    if (op.op === 'strike') {
      for (let blow = 0; blow < (op.hits ?? 1) && mob.alive; blow += 1) {
        const landed = swing(state, Math.min(95, playerHitChance(world, state, def) + (op.accuracy ?? 0)));
        // A combat skill goes critical as often as a plain blow, so Wits is worth the same to both.
        const rolled = landed === 'hit' && happens(state, extraCritical(world, state, mob)) ? 'critical' : landed;
        if (rolled === 'miss') {
          said.push({ tier: 'failure', tone: 'miss', text: `${name} misses the ${def.shortName}.` });
          continue;
        }
        const extra = op.perStat ? attributeValue(world, state.character, op.perStat[0]) * op.perStat[1] : 0;
        const damage = whole(
          state,
          'done',
          (between(state, playerDamage(world, state)) * op.share + extra) *
            (rolled === 'critical' ? 2 : 1) *
            weakness(def, handWeapon(world, state.character)) *
            (1 + damageBonus(world, state, mob) / 100) *
            (1 - foeArmour(world, state, def, mob, op.armour) / 100),
        );
        mob.hp -= Math.min(mob.hp, damage);
        const critical = rolled === 'critical';
        if (critical && hasRoyal(state, 'king of spades')) addTags(state, mob, { bleed: 3 }, plainBlow(world, state));
        if (mob.hp > 0) maybeTriggerOrcChiefRollback(world, state, mobId, mob);
        const tier = critical ? 'critical-success' : 'success';
        said.push(
          mob.hp > 0
            ? { tier, tone: critical ? 'crit' : 'you', text: `${name} ${critical ? 'critically ' : ''}hits the ${def.shortName} for ${damage}. It has ${mob.hp} left.` }
            : named(name, fell(world, state, mobId, tier)),
        );
      }
    } else if (op.op === 'apply' && op.effect === 'taunted') {
      taunt(world, state, mobId, op.beats, said);
    } else if (op.op === 'apply' && op.effect === 'ward') {
      const ward = Math.round(state.character.hp.max * 0.1);
      gainWard(state, ward);
      said.push({ tier: 'success', text: `You brace behind a ward of ${ward}.` });
    } else if (op.op === 'apply') {
      if (op.to === 'self' || (op.chance !== undefined && !happens(state, op.chance))) continue;
      const tag = op.effect === 'stagger' || op.effect === 'unconscious' ? 'prone' : op.effect === 'bleed' || op.effect === 'marked' ? op.effect : op.effect === 'slow' ? 'slowed' : undefined;
      if (!tag) continue;
      addTags(state, mob, { [tag]: op.beats }, plainBlow(world, state));
      said.push({ tier: 'success', text: `The ${def.shortName} ${tag === 'prone' ? 'is staggered' : tag === 'bleed' ? 'is bleeding' : tag === 'slowed' ? 'is slowed' : 'is marked'}.` });
    } else if (op.op === 'contest') {
      const won = contest(world, state, mobId, op.stat, op.bonus);
      if (!won) said.push({ tier: 'failure', tone: 'miss', text: `The ${def.shortName} holds against your ${name}.` });
      artOps(world, state, mobId, name, won ? op.then : (op.otherwise ?? []), said);
    } else if (op.op === 'push' && state.battlefield) {
      const moved = stepUnitAway(state.battlefield, mobId, PLAYER_UNIT, op.squares);
      if (moved > 0) said.push({ tier: 'success', text: `The ${def.shortName} is driven back.` });
      if (moved < op.squares && op.wallStaggers) {
        addTags(state, mob, { prone: 1 }, plainBlow(world, state));
        said.push({ tier: 'success', text: `The ${def.shortName} slams into something and is staggered.` });
      }
    }
  }
}

function useArt(world: World, state: GameState, id: ArtId): ActionOutcome {
  const art = ARTS[id];
  const tier = tierOf(state, id)!;
  const fight = fightOf(state);
  fight.ready[art.name] = fight.beat + art.wait + 1;
  announce(state, `${state.character.name} uses ${art.name}.`);
  const said: ActionOutcome[] = [];
  if (art.target === 'self') {
    artOps(world, state, '', art.name, tier.does, said);
  } else {
    const target = strikeTarget(world, state);
    if (!target) return { tier: 'neutral', text: 'There is nothing left to fight.' };
    const foes = art.target === 'around'
      ? mobsHere(world, state).filter((mob) => state.battlefield && distanceBetween(state.battlefield, PLAYER_UNIT, mob.id) === 1).map((mob) => mob.id)
      : [target.id];
    for (const mobId of foes) {
      engage(world, state, state.mobs[mobId]!, mobId);
      const reach = checkPlayerTargetReach(world, state, mobId);
      if (!reach.ok) {
        said.push({ tier: 'failure', tone: 'miss', text: `${art.name} cannot reach the ${world.mobs[mobId]!.shortName} from here.` });
        continue;
      }
      artOps(world, state, mobId, art.name, tier.does, said);
    }
    if (foes.length === 0) said.push({ tier: 'failure', tone: 'miss', text: `${art.name} finds nobody beside you.` });
  }
  return said.length > 0 ? joined(said) : { tier: 'neutral', text: `You use ${art.name}.` };
}

export function strikeMob(
  world: World,
  state: GameState,
  mobId: MobId,
  skill?: ActiveSkill,
  /** Caught by a skill aimed at another, so it is not the new target. */
  caught = false,
): ActionOutcome {
  const def = world.mobs[mobId];
  const mob = state.mobs[mobId];
  if (!def || !mob) return { tier: 'neutral', text: 'There is nothing there to fight.' };
  if (!mob.alive) return { tier: 'neutral', text: `${def.name} is already down.` };

  if (!caught) engage(world, state, mob, mobId);
  // A blow only lands on a foe the weapon actually reaches; the grid is not walked for you.
  if (!caught) {
    if (!skill) readyFor(world, state, mobId);
    const reach = checkPlayerTargetReach(world, state, mobId);
    if (!reach.ok) {
      return {
        tier: 'failure',
        tone: 'miss',
        text: `You cannot reach the ${def.shortName} from here: ${reachWords(reach.range)}.`,
      };
    }
  }

  const rolled = swing(state, playerHitChance(world, state, def) - (skill ? 0 : (twoHandPenalty(world, state) ?? 0)));
  const keen = extraCritical(world, state, mob, skill);
  const result =
    rolled === 'hit' && happens(state, keen) ? 'critical' : rolled;
  if (result === 'miss') {
    return { tier: 'failure', tone: 'miss', text: `You ${handWeapon(world, state.character)?.rangeType === 'missile' ? 'shoot' : 'swing'} at the ${def.shortName} and miss.` };
  }

  const critical = result === 'critical';
  const times = skill ? skillTimes(state, mob, skill) : 1;
  const warded = isWardedByMinibosses(state, def);
  const paleResisted = !warded && Boolean(def.fireVulnerable) && !isFireBlow(world, state, skill);
  const wardFactor = warded ? 0.05 : paleResisted ? 0.45 : 1;
  const weak = weakness(def, handWeapon(world, state.character), skill);
  const damage = whole(
    state,
    'done',
    between(state, playerDamage(world, state)) *
      (critical ? 2 : 1) *
      times *
      (1 + damageBonus(world, state, mob, skill) / 100) *
      (1 - foeArmour(world, state, def, mob) / 100) *
      wardFactor *
      weak,
  );
  // The tether heals by what the blow took, not by what it might have.
  const taken = Math.min(mob.hp, damage);
  mob.hp -= taken;
  weaponPowers(world, state, mob, taken);
  if (hasTag(state, mob, 'tethered')) {
    const share = hasRoyal(state, 'king of hearts') ? OWN_HEARTS : 1;
    const tetheredHeal = mend(world, state, (taken * STATE.tether * share) / 100);
    if (tetheredHeal > 0) {
      const { hp } = state.character;
      log(state, 'success', `Tether heals you for ${tetheredHeal} HP (${hp.current}/${hp.max}).`, 'aid');
    }
  }
  if (skill) leaveStates(world, state, mob, skill, caught);
  if (critical && hasRoyal(state, 'king of spades')) {
    addTags(state, mob, { bleed: 3 }, plainBlow(world, state));
  }
  if (mob.hp > 0) maybeTriggerOrcChiefRollback(world, state, mobId, mob);
  const tier = critical ? 'critical-success' : 'success';

  if (mob.hp > 0) {
    const wardNote = warded
      ? ' The Pale Cantors’ magic ward turns nearly the whole blow aside — kill both guardians first!'
      : paleResisted
        ? ' Its dense pale hide resists steel — use fire!'
        : weak > 1
          ? ' The cold goes in twice as deep.'
          : '';
    return {
      tier,
      tone: critical ? 'crit' : 'you',
      text: `You ${critical ? 'critically ' : ''}${yourBlow(handWeapon(world, state.character), damage, scaled(def, mob.players).hp)} the ${def.shortName} for ${damage}. It has ${mob.hp} left.${wardNote}`,
    };
  }

  return fell(world, state, mobId, tier);
}

/** The foe's armour against your own weapon, which a piercing one gets partly past. */
function foeArmour(world: World, state: GameState, def: MobDefinition, mob: MobState, ignore = 0): number {
  return mobArmour(state, def, mob, ignore + gearPower(world, state.character, 'pierce') / 100);
}

/** What a made weapon does besides the damage, after a blow that took \`taken\`. */
function weaponPowers(world: World, state: GameState, mob: MobState, taken: number): void {
  const has = (power: PowerId) => gearPower(world, state.character, power);
  const leech = has('leech');
  if (leech > 0) {
    const healed = mend(world, state, (taken * leech) / 100);
    if (healed > 0) log(state, 'success', `Your weapon gives you back ${healed} HP.`, 'aid');
  }
  if (mob.hp <= 0) return;
  const comes = (power: PowerId) => has(power) > 0 && happens(state, has(power));
  if (comes('bleed')) addTags(state, mob, { bleed: 3 }, plainBlow(world, state));
  if (comes('burn')) addTags(state, mob, { burn: 3 }, plainBlow(world, state));
  if (comes('stagger')) addTags(state, mob, { prone: 1 }, plainBlow(world, state));
}

/**
 * Walk to the nearest square the weapon reaches the foe from, then swing. A foe
 * already in reach is struck where you stand; one the Move cannot bring into
 * range is closed on as far as the beat allows, and the blow waits for the next.
 */
export function closeAndStrike(world: World, state: GameState, mobId: MobId): ActionOutcome {
  const def = world.mobs[mobId];
  const mob = state.mobs[mobId];
  if (!def || !mob) return { tier: 'neutral', text: 'There is nothing there to fight.' };
  if (!mob.alive) return { tier: 'neutral', text: `${def.name} is already down.` };

  engage(world, state, mob, mobId);
  const before = checkPlayerTargetReach(world, state, mobId);
  if (before.ok || before.distance === undefined) return strikeMob(world, state, mobId);

  const battlefield = state.battlefield;
  const target = battlefield?.units[mobId];
  const player = battlefield?.units[PLAYER_UNIT];
  if (!battlefield || !target || !player) return strikeMob(world, state, mobId);

  const living = Object.values(battlefield.units)
    .filter((unit) => (unit.side === 'player' ? state.character.hp.current > 0 : state.mobs[unit.id]?.alive))
    .map((unit) => unit.id);
  const free = getLegalMoveSquares(battlefield, PLAYER_UNIT, living);
  // A firing square is worth a longer walk than a nearer one that cannot shoot.
  const firing = free.filter((cell) => inWeaponRange(before.range, chebyshev(cell, target)));
  const closing = free.filter((cell) => chebyshev(cell, target) < before.distance!);
  const order = (cell: GridCoord) => [
    chebyshev(cell, target),
    chebyshev(player, cell),
    Math.abs(cell.row - player.row),
    Math.abs(cell.col - player.col),
  ];
  const pick = (firing.length > 0 ? firing : closing)
    .sort((one, other) => {
      const [a, b] = [order(one), order(other)];
      return a[0]! - b[0]! || a[1]! - b[1]! || a[2]! - b[2]! || a[3]! - b[3]!;
    })[0];
  if (!pick) return { tier: 'neutral', text: `You have no room to close on the ${def.shortName}.` };

  moveUnit(state, PLAYER_UNIT, pick.col, pick.row);
  const after = checkPlayerTargetReach(world, state, mobId);
  if (after.ok) return strikeMob(world, state, mobId);
  return {
    tier: 'neutral',
    text: `You close on the ${def.shortName}, ${after.distance} squares off. ${player.move} Move left this beat.`,
  };
}

/** What a skill that has hit does to the foe's states, and gains from them. */
function leaveStates(
  world: World,
  state: GameState,
  mob: MobState,
  skill: ActiveSkill,
  caught: boolean,
): void {
  const blow = plainBlow(world, state);
  const give = (tags: ActiveSkill['foe']) => addTags(state, mob, tags, blow);
  // These ask what the foe was in before the blow.
  const had = (tag: FoeTag) => hasTag(state, mob, tag);
  const silences = skill.name === 'Frost Lash' && had('chill');
  const kindled = skill.kindle && had(skill.kindle.when) ? skill.kindle.give : undefined;
  const promoted =
    skill.promote && stacksOf(state, mob, skill.promote.from) >= PROMOTE_AT
      ? skill.promote.to
      : undefined;
  if (skill.restore?.when.some(had)) {
    gainSpirit(state, skill.restore.spirit);
    log(state, 'success', `${skill.name} restores ${skill.restore.spirit} spirit.`, 'aid');
  }

  if (skill.detonate) delete mob.tags?.burn;
  if (skill.spend) delete mob.tags?.[skill.spend.tag];
  give(skill.foe);
  for (const tag of skill.more ?? []) give({ [tag]: 0 });
  if (silences) give({ silenced: 1 });
  give(kindled);
  give(promoted);
  if (skill.perHit) {
    const vBefore = fightOf(state).vengeance;
    gainVengeance(state, skill.perHit);
    if (fightOf(state).vengeance > vBefore) {
      log(state, 'success', `${skill.name} grants +${fightOf(state).vengeance - vBefore} Vengeance (${fightOf(state).vengeance}).`, 'aid');
    }
  }
  if (caught) return;
  give(skill.target);
  if (!skill.everyone) return;
  for (const foe of hostileMobs(world, state)) addTags(state, foe.state, skill.everyone, blow);
}

/** A monster's death: what it leaves, and what its killer gains. */
function fell(
  world: World,
  state: GameState,
  mobId: MobId,
  tier: ActionOutcome['tier'],
): ActionOutcome {
  const def = world.mobs[mobId]!;
  const mob = state.mobs[mobId]!;
  if (hasRoyal(state, 'jack of clubs')) gainSpirit(state, 15);
  if (hasTag(state, mob, 'marked') && hasAspect(state, 'king of diamonds', 'Aspect of the Appraiser')) {
    gainSpirit(state, 15);
  }
  mob.alive = false;
  mob.diedTurn = state.turn;
  delete mob.at;
  delete mob.wandering;
  removeBattlefieldUnit(state, mobId);
  const spoils = takeSpoils(world, state, def);
  // In the arena the next wave comes at once, with no rest.
  for (const message of tickArena(world, state)) {
    log(state, 'discovery', message);
  }
  return { tier, tone: 'kill', ...spoils };
}

/** The coins from a kill, divided among everyone in the group here. Alone, all of it. */
export function coinShare(world: World, state: GameState, def: MobDefinition): number {
  if (!world.items[COINS]) return 0;
  const whole = moneyFrom(def.rank, def.level, lootDraw(state, 5_000_000));
  const group = 1 + (state.friends?.length ?? 0);
  return whole > 0 ? Math.max(1, Math.floor(whole / group)) : 0;
}

/** What a kill gives one character. Miniatures & CR stay personal; gear & consumables drop to the room floor once. */
export function takeSpoils(
  world: World,
  state: GameState,
  def: MobDefinition,
  dropGround = true,
): Pick<ActionOutcome, 'text' | 'effects'> {
  const miniature = miniatureId(def.id);
  const dropped = dropGround ? [...lootFrom(world, state, def), ...gearFrom(world, state, def)] : [];
  if (dropped.length > 0) {
    const pile = (state.ground[state.locationId] ??= []);
    for (const itemId of dropped) {
      const existing = pile.find((entry) => entry.itemId === itemId);
      if (existing) existing.qty += 1;
      else pile.push({ itemId, qty: 1 });
    }
  }
  const personal: string[] = [];
  // Experience comes from miniatures, so a group shares it: each of them keeps one kill in every group-size.
  const group = 1 + (state.friends?.length ?? 0);
  if (world.items[miniature] && (state.tally.kills ?? 0) % group === 0) {
    addItem(state.character, miniature);
    personal.push(world.items[miniature]!.name);
  }
  const coins = coinShare(world, state, def);
  if (coins > 0) {
    addItem(state.character, COINS, coins);
    personal.push(money(coins));
  }
  const dropText = dropped.map((itemId) => world.items[itemId]?.name ?? itemId).join(', ');
  const personalText = personal.join(', ');

  let vaultNote = '';
  const slainKind = kindOf(def.id);
  if (
    (TROLLMOORE_MINIBOSSES as readonly string[]).includes(slainKind) &&
    !state.discovered.includes(TROLLMOORE_VAULT_SEAL) &&
    TROLLMOORE_MINIBOSSES.every((id) => id === slainKind || (state.tally[`kill:${id}`] ?? 0) > 0)
  ) {
    state.discovered.push(TROLLMOORE_VAULT_SEAL);
    vaultNote +=
      ' With all five barrow-lords laid to rest, a deep grinding rumble echoes from the Sunken Ossuary — the hidden treasure chamber has unsealed!';
  }
  if (
    (PALE_CANTORS as readonly string[]).includes(slainKind) &&
    PALE_CANTORS.every((id) => id === slainKind || !state.mobs[id]?.alive)
  ) {
    vaultNote += ' Both Pale Cantors have fallen — the magic ward shielding The Pale Sovereign shatters!';
  }
  if (
    (IRON_FRONT_BUNKERS as readonly string[]).includes(slainKind) &&
    !state.discovered.includes(IRON_FRONT_TUNNELS_OPEN) &&
    IRON_FRONT_BUNKERS.every((id) => id === slainKind || (state.tally[`kill:${id}`] ?? 0) > 0)
  ) {
    state.discovered.push(IRON_FRONT_TUNNELS_OPEN);
    vaultNote +=
      ' All three machine-gun bunkers are silent! The steel blast bulkhead inside the Centre Bunker blows open into the Command Tunnels!';
  }
  if (
    slainKind === 'boss-chunky' &&
    state.discovered.includes(TOYMAKER_HALTED) &&
    !state.tried?.includes('quest:toymaker-done')
  ) {
    (state.tried ??= []).push('quest:toymaker-done');
    const qRewards: string[] = [];
    if (world.items['geppo-chronometer']) {
      addItem(state.character, 'geppo-chronometer');
      qRewards.push(world.items['geppo-chronometer']!.name);
    }
    if (world.items[COINS]) {
      addItem(state.character, COINS, 3500);
      qRewards.push(money(3500));
    }
    vaultNote += ` With production halted and Chunky destroyed, Master Geppo’s workshop falls quiet at last! You receive ${qRewards.join(', ')}.`;
  }

  return {
    text: `${def.deathText ?? `${def.name} falls and does not rise.`}${
      personalText ? ` You take ${personalText}.` : ''
    }${dropText ? ` It drops ${dropText} on the ground.` : ''}${vaultNote}`,
    // Experience comes from giving the miniature to the temple.
    effects: dropsCard(state, def.prize ?? def.rank) ? [{ type: 'findCard', rank: def.prize ?? def.rank }] : [],
  };
}

/** The skill that will fire on this mob's very next beat, or undefined if none (or silenced). */
export function peekMobSkill(state: GameState, def: MobDefinition, mob: MobState): string | undefined {
  if (!mob.alive || def.skills.length === 0) return undefined;
  const hushed = hasTag(state, mob, 'silenced');
  const beats = (mob.beats ?? 0) + 1;
  const spirit = Math.min(def.spirit, (mob.spirit ?? def.spirit) + spiritBack(def.attributes.resolve));
  const skill = chosenSkill(def, mob, beats, spirit, hushed);
  if (!skill) return undefined;
  // Do not promise a blow the monster cannot land from where it stands.
  if (!canUseMonsterSkill(state.battlefield, def.id, skill.name, PLAYER_UNIT)) return undefined;
  return skill.name;
}

/**
 * The skill a monster picks from those whose beat this is: the one worth most now. A bite that heals
 * counts for its healing only while the monster is hurt. A silenced monster can still do what needs no voice.
 */
function chosenSkill(def: MobDefinition, mob: MobState, beats: number, spirit: number, hushed: boolean): MobSkill | undefined {
  const pool = def.id === 'orc-chief' && mob.phase === 2 ? ORC_CHIEF_PHASE2_SKILLS : def.skills;
  const hurt = 1 - mob.hp / def.hp;
  const worth = (skill: MobSkill) => skill.power * (1 + (skill.aim ?? 0) / 100) * (1 + 2 * (skill.heals ?? 0) * hurt);
  return pool
    .filter((each) => !(hushed && each.vocal) && beats % each.every === 0 && spirit >= each.cost)
    .sort((one, other) => worth(other) - worth(one))[0];
}

/** The skill to use this beat, if the mob has the spirit and the reach for it. */
function nextSkill(world: World, state: GameState, def: MobDefinition, mob: MobState): MobSkill | undefined {
  mob.beats = (mob.beats ?? 0) + 1;
  mob.spirit = Math.min(def.spirit, (mob.spirit ?? def.spirit) + spiritBack(def.attributes.resolve));
  const { beats, spirit } = mob;
  const hushed = hasTag(state, mob, 'silenced');
  const skill = chosenSkill(def, mob, beats, spirit, hushed);
  if (!skill) return undefined;

  const battlefield = state.battlefield;
  const unit = battlefield?.units[def.id];
  // Ground covered here comes out of the beat's Move, so a plain blow cannot walk it again.
  const close = (steps: number): void => {
    if (!battlefield || !unit) return;
    unit.move = Math.max(0, unit.move - stepUnitCloser(battlefield, def.id, PLAYER_UNIT, steps));
  };
  const reach = getMonsterSkillSpec(skill.name);
  // A skill with no reach of its own is a blow like any other: it needs a neighbour, so the
  // monster walks in first rather than striking across the board.
  if (battlefield && !reach && distanceBetween(battlefield, def.id, PLAYER_UNIT) !== 1) {
    close(unit?.move ?? 0);
    return undefined;
  }
  if (battlefield && reach) {
    // A bow or a thrown rock wants room: back off a square when the player is on top of it.
    if (reach.range === 'ranged' && distanceBetween(battlefield, def.id, PLAYER_UNIT) === 1) {
      if (unit && unit.move > 0) {
        const from = { col: unit.col, row: unit.row };
        unit.move -= stepUnitAway(battlefield, def.id, PLAYER_UNIT, 1);
        chaseBlow(world, state, def.id, from);
        if (!mob.alive) return undefined;
      }
    }
    const steps = reach.step === 'move' ? (unit?.move ?? 0) : (reach.step ?? 0);
    if (steps > 0) close(steps);
    const usable =
      reach.range === 'charge'
        ? distanceBetween(battlefield, def.id, PLAYER_UNIT) === 1
        : canUseMonsterSkill(battlefield, def.id, skill.name, PLAYER_UNIT);
    if (!usable) {
      // Out of reach: close what ground the beat allows and swing plainly instead.
      if (steps === 0) close(unit?.move ?? 0);
      return undefined;
    }
  }
  mob.spirit -= skill.cost;
  return skill;
}

/** How far off the player can still catch someone leaving: a bow catches nobody. */
function playerReach(world: World, state: GameState): number {
  const range = handWeapon(world, state.character)?.rangeType;
  if (state.character.readied === 'ranged' || range === 'missile') return 0;
  return range === 'reach' ? 2 : 1;
}

/** One free blow a beat for each side, as anyone has only so many chances to strike. */
function takeChance(state: GameState, who: string): boolean {
  const fight = fightOf(state);
  if ((fight.chances ??= {})[who] === fight.beat) return false;
  fight.chances[who] = fight.beat;
  return true;
}

/** The player's free blow at a monster that has just drawn off from `from`. */
function chaseBlow(world: World, state: GameState, mobId: MobId, from: { col: number; row: number }): void {
  const units = state.battlefield?.units;
  const me = units?.[PLAYER_UNIT];
  const foe = units?.[mobId];
  const reach = playerReach(world, state);
  if (!me || !foe || chebyshev(me, from) > reach || chebyshev(me, foe) <= reach) return;
  if (afflicted(state, 'fear') || afflicted(state, 'stagger') || afflicted(state, 'unconscious')) return;
  if (!takeChance(state, PLAYER_UNIT)) return;
  // `caught`: it has left reach, so the reach check is not made, and the aim stays where it was.
  const outcome = strikeMob(world, state, mobId, undefined, true);
  log(state, outcome.tier === 'failure' ? 'failure' : 'success', `It draws off, and you take your chance. ${outcome.text}`, outcome.tone);
  const report = applyEffects(outcome.effects, world, state);
  for (const message of report.messages) log(state, 'narrative', message);
  for (const message of report.discoveries) log(state, 'discovery', message);
}

/**
 * The player walks on the grid. Whoever was beside them and is left behind gets a free blow,
 * unless they are slipping away. A shove or a monster's own step is not the player leaving.
 */
export function stepAway(world: World, state: GameState, id: string, col: number, row: number): boolean {
  const unit = state.battlefield?.units[id];
  const from = unit && { col: unit.col, row: unit.row };
  if (!moveUnit(state, id, col, row)) return false;
  if (id === PLAYER_UNIT && from) leftBehind(world, state, state.battlefield!, from, { col, row });
  return true;
}

/**
 * Free blows at whoever `state` belongs to, for walking on `board` from `from` to `to`. The board
 * may be someone else's, as when a helper is led about.
 */
export function leftBehind(
  world: World,
  state: GameState,
  board: BattlefieldState,
  from: { col: number; row: number },
  to: { col: number; row: number },
): void {
  const fight = state.fight;
  if (!fight || (fight.slip ?? -1) >= fight.beat) return;
  const left = hostileMobs(world, state).filter((foe) => {
    const at = board.units[foe.def.id];
    return at && chebyshev(at, from) === 1 && chebyshev(at, to) > 1 && takeChance(state, foe.def.id);
  });
  if (left.length === 0) return;
  log(state, 'narrative', 'You turn your back to get clear.', 'miss');
  mobSwings(world, state, left, true);
}

/** Every hostile mob takes its swing. A server passes only those aiming at this player. */
export function mobSwings(
  world: World,
  state: GameState,
  foes: LiveMob[] = hostileMobs(world, state),
  /** A free blow at someone leaving their reach: plain, from where they stand, and costing no beat. */
  free = false,
): void {
  const { hp } = state.character;
  if (foes.length === 0) return;
  const fight = fightOf(state);
  const reflect = (fight.reflect ?? 0) + (hasRoyal(state, 'queen of clubs') ? 0.1 : 0);
  const { brace } = fight;
  if (!free) {
    delete fight.reflect;
    delete fight.brace;
  }
  if (!free && brace?.cash && fight.vengeance > 0) {
    gainSpirit(state, fight.vengeance * 8);
    log(state, 'success', `Your Vengeance becomes ${fight.vengeance * 8} spirit.`, 'aid');
    fight.vengeance = 0;
  }
  for (const foe of foes) {
    const { def, state: mob } = foe;
    if (hasTag(state, mob, 'prone')) {
      delete mob.tags!.prone;
      log(state, 'narrative', `${def.name} is still getting up.`, 'miss');
      continue;
    }
    if (hasTag(state, mob, 'confused')) {
      delete mob.tags!.confused;
      log(state, 'narrative', `${def.name} stares in disbelief at the notched bronze battleaxe in his hands and loses his swing.`, 'miss');
      continue;
    }
    if (hasRoyal(state, 'queen of spades') && fight.beat % 10 === 5) {
      log(state, 'narrative', `${def.name} falters and loses its swing.`, 'miss');
      continue;
    }
    if (fight.dodge) {
      delete fight.dodge;
      log(state, 'narrative', `${def.name} swings where you were.`, 'miss');
      const { aside } = fight;
      delete fight.aside;
      if (aside?.quick && fight.rested) fight.rested -= 1;
      continue;
    }
    const skill = free ? undefined : nextSkill(world, state, def, mob);
    // Their back was turned as they drew off, and that may have been the end of them.
    if (!mob.alive) continue;
    // A plain blow is a swing from where the monster stands: it walks in first, or it does not land.
    if (!free && !skill && state.battlefield) {
      const unit = state.battlefield.units[def.id];
      if (unit && (unit.move ?? 0) > 0) {
        unit.move -= stepUnitCloser(state.battlefield, def.id, PLAYER_UNIT, unit.move);
      }
      const distance = distanceBetween(state.battlefield, def.id, PLAYER_UNIT);
      if (distance !== undefined && distance !== 1) {
        log(state, 'narrative', `${def.name} closes in.`, 'miss');
        continue;
      }
    }
    const using = skill ? ` uses ${skill.name} and` : '';
    if (skill) announce(state, `${def.name} uses ${skill.name} on ${state.character.name}.`);
    const evading = tierOf(state, 'dodge')?.does[0];
    const dodging = evading?.op === 'evade' ? evading.percent : 0;
    const chance = Math.max(5, Math.min(95, mobHitChance(world, state, def) + (skill?.aim ?? 0)) - dodging);
    let result = swing(state, chance);
    if (result === 'miss') {
      log(state, 'narrative', skill ? `${def.name}${using} misses.` : `${def.name} swings at you and misses.`, 'miss');
      continue;
    }
    // A warded piece can turn a critical into a plain blow.
    const ward = gearPower(world, state.character, 'critward');
    if (result === 'critical' && ward > 0 && happens(state, ward)) result = 'hit';
    const beside = !state.battlefield || distanceBetween(state.battlefield, def.id, PLAYER_UNIT) === 1;
    const parrying = tierOf(state, 'parry')?.does[0];
    if (parrying?.op === 'parry' && beside) {
      const chance = contestChance(attributeValue(world, state.character, 'agility'), def.attributes.agility) * parrying.share;
      if (happens(state, chance)) {
        log(state, 'success', skill ? `${def.name} uses ${skill.name}. You parry it.` : `You parry ${def.name}.`, 'aid');
        if (parrying.riposte) {
          const done = harm(foe, plainBlow(world, state) * weakness(def, handWeapon(world, state.character)) * (1 - foeArmour(world, state, def, mob) / 100), 1);
          if (done > 0) log(state, 'success', `Your riposte takes ${done} from the ${def.shortName}.`, 'you');
        }
        continue;
      }
    }
    const braced = fight.turtle && fight.turtle.until >= fight.beat ? 1 - fight.turtle.block / 100 : 1;
    const full = whole(
      state,
      'taken',
      braced *
      between(state, def.damage) *
        (skill?.power ?? 1) *
        (result === 'critical' ? 2 : 1) *
        harmTimes(world, state) *
        // Rent armour turns a quarter less for each stack.
        (1 + (gearSoak(world, state.character) * 0.25 * afflictedStacks(state, 'sunder')) / 100),
    );
    const soaked = Math.min(fight.ward, full);
    fight.ward -= soaked;
    if (soaked > 0) log(state, 'success', `Your ward takes ${soaked}.`, 'aid');
    // Then the shield in your hand, which is another thing and goes by its own name.
    const blocked = takeOnShield(world, state.character, Math.round((full - soaked) * (1 - 0.25 * afflictedStacks(state, 'sunder'))));
    const landed = full - soaked - blocked;
    const { guarded } = fight;
    const spared = guarded && guarded.until >= fight.beat && state.friends?.includes(guarded.by) ? Math.round(landed * guarded.share) : 0;
    const damage = landed - spared;
    if (spared > 0) {
      giveAid(state, { harm: spared }, { name: guarded!.by });
      log(state, 'success', `${guarded!.by} takes ${spared} of it for you.`, 'aid');
    }
    if (blocked > 0) {
      const shield = heldShield(world, state.character)!;
      log(state, 'success', `Your ${shield.item.shortName} takes ${blocked}. It can take ${shield.left} more.`, 'aid');
    }
    const healed = Math.min(def.hp - mob.hp, hasTag(state, mob, 'scorch') ? 0 : Math.round(damage * (skill?.heals ?? 0)));
    if (healed > 0) mob.hp += healed;
    hp.current = Math.max(0, hp.current - damage);
    log(
      state,
      'harm',
      `${def.name}${using} ${result === 'critical' ? 'critically ' : ''}${theirBlow(damage, hp.max)} you for ${damage}. You have ${hp.current} of ${hp.max}.${healed > 0 ? ` It recovers ${healed}.` : ''}`,
      result === 'critical' ? 'foecrit' : skill ? 'foeskill' : 'foe',
    );
    if (hp.current <= 0) {
      downPlayer(world, state, `${def.name} puts you down.`);
      return;
    }
    // Never the last of its health, so a death always comes on the player's own beat.
    const thorns = reflect + gearPower(world, state.character, 'thorns') / 100;
    const back = thorns > 0 ? harm(foe, damage * thorns, 1) : 0;
    if (brace?.sunder) addTags(state, mob, { sunder: 3 }, plainBlow(world, state));
    const resist = gearPower(world, state.character, 'resist');
    if (skill && !(resist > 0 && happens(state, resist))) afflict(state, skill, def);
    if (back > 0) {
      log(state, 'success', `${def.name} takes ${back} back. It has ${mob.hp} left.`, 'you');
    }
  }
}

/**
 * The body keeps what was in the pack. What you were using stays on you, and so
 * do keys, so that death can never lock you away from your own corpse. Dying
 * again moves everything to the new body.
 */
function leaveCorpse(world: World, state: GameState): void {
  if (!world.objects[CORPSE_ID]) return;
  const { character } = state;
  const pile = (state.ground[insideKey(CORPSE_ID)] ??= []);
  const kept: InventoryEntry[] = [];
  const wearing = new Set<string>();
  for (const entry of character.inventory) {
    const item = world.items[entry.itemId];
    const worn = item !== undefined && placesFor(item).some((slot) => character.equipment[slot] === item.id);
    // Bound things stay too: taking them back off a corpse would lose the binding.
    const stays = item?.keyFor || entry.outcasteBound ? entry.qty : worn && !wearing.has(entry.itemId) ? 1 : 0;
    if (stays > 0 && worn) wearing.add(entry.itemId);
    if (stays > 0) kept.push({ ...entry, qty: stays });
    if (entry.qty === stays) continue;
    const lying = pile.find((slot) => slot.itemId === entry.itemId);
    if (lying) lying.qty += entry.qty - stays;
    else pile.push({ ...entry, qty: entry.qty - stays });
  }
  character.inventory = kept;
  state.corpse = state.locationId;
}

/** Death, however it comes, is a setback: wake at the start on one hit point. */
export function downPlayer(world: World, state: GameState, cause: string): void {
  for (const mob of Object.values(state.mobs)) mob.engaged = false;
  state.combat = false;
  state.combatTarget = undefined;
  clearBattlefield(state);
  // Logged once the fight is over, so the story itself says how you fell.
  log(state, 'harm', cause, 'death');
  const fell = getLocation(world, state.locationId);
  const fellIn = fell.name;
  // A place for beginners wakes them nearby, and they keep what they carried.
  const wake = fell.wakeAt ?? world.startLocation;
  if (!fell.wakeAt) leaveCorpse(world, state);
  tally(state, 'deaths');
  state.character.hp.current = 1;
  delete state.character.shieldUsed;
  state.locationId = wake;
  // Waking is no walk: the side of the room the player came in by is not known.
  delete state.arrivedFrom;
  if (!state.visited.includes(wake)) state.visited.push(wake);
  goHome(state);
  const location = getLocation(world, wake);
  log(state, 'location', location.name);
  log(state, 'narrative', location.description);
  log(state, 'narrative', 'You come to where you started, barely on your feet.');
  if (state.corpse && !fell.wakeAt) {
    log(state, 'system', `Your corpse lies in ${fellIn}, with everything you were not using.`);
  }
}

/**
 * The zone reset of older MUDs, cut down to one player: what you are not fighting
 * mends, and rooms you are not in refill, in time, with what you killed.
 */
export function tickWorld(world: World, state: GameState): void {
  // The gauntlet is the player's own, so it runs in the shared world too.
  for (const message of tickArena(world, state)) {
    log(state, 'discovery', message);
  }
  if (state.shared) return;
  const blocked = inCombat(world, state) ? new Set([state.locationId]) : new Set<string>();
  wanderStep(world, state.mobs, state.turn, state.seed, blocked);
  for (const location of Object.values(world.locations)) {
    const here = location.id === state.locationId;
    if (here && inCombat(world, state)) continue;
    for (const mobId of location.mobs ?? []) {
      const def = world.mobs[mobId];
      const mob = state.mobs[mobId];
      if (!def || !mob) continue;
      if (mob.alive) {
        if (def.rank === 'training' && !here) delete mob.engaged;
        mendMob(def, mob);
        continue;
      }
      if (here || def.respawn === false || mob.diedTurn === undefined) continue;
      if (state.turn - mob.diedTurn >= (def.respawn ?? RESPAWN_TURNS)) {
        state.mobs[mobId] = { hp: def.hp, alive: true };
      }
    }
  }
  for (const message of tickWastePurge(world, state)) {
    log(state, 'discovery', message);
  }
  for (const message of tickFrostpeakTrial(world, state)) {
    log(state, 'discovery', message);
  }
}

/** CONSIDER: the odds before you commit to them. */
export function considerMob(world: World, state: GameState, base: MobDefinition): string {
  const def = scaled(base, state.mobs[base.id]?.players);
  const rank = RANK_LABELS[def.rank];
  const armour = armourWords(def);
  return `${weigh(world, state, def)}${rank ? ` It is ${rank}.` : ''}${armour ? ` ${armour}` : ''} ${temperWords(def, state.mobs[base.id]?.engaged)} ${alertWords(def)} You would land ${Math.round(playerHitChance(world, state, def))}% of your blows, and it would land ${Math.round(mobHitChance(world, state, def))}%. ${loreOf(world, state, def)}`;
}

/** How long you would last, next to how long it would. Wounds count. */
function weigh(world: World, state: GameState, def: MobDefinition): string {
  const mean = ([low, high]: [number, number]) => (low + high) / 2;
  const yours =
    mean(playerDamage(world, state)) *
    (1 + strength(world, state) / 100) *
    (1 - mobArmour(state, def, state.mobs[def.id]) / 100) *
    playerHitChance(world, state, def);
  const its = mean(def.damage) * harmTimes(world, state) * mobHitChance(world, state, def);
  const health = state.mobs[def.id]?.hp ?? def.hp;
  const odds = (state.character.hp.current * yours) / (health * its);
  if (odds > 4) return `The ${def.shortName} would not slow you down.`;
  if (odds > 1.5) return `You have the better of the ${def.shortName}.`;
  if (odds > 0.75) return `You and the ${def.shortName} are evenly matched.`;
  if (odds > 0.4) return `The ${def.shortName} could hurt you badly.`;
  return `The ${def.shortName} would very likely kill you.`;
}
