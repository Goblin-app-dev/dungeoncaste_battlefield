import { ACTIVE_SKILLS, ROYAL_KITS, isHeart, type ActiveSkill, type Aspect, type FoeTag } from '../data/skills';
import { gearPower } from '../models/gear';
import { suitTotal } from '../models/cards';
import { lockedCards } from '../models/royals';
import { attributeValue } from '../models/character';
import { gearSoak } from '../models/gear';
import { statPercent } from '../models/stats';
import type { Aid, AttributeId, GameState, MobDefinition, MobState, World } from '../models/types';
import { maxSpirit } from '../models/rework';
import { afflicted } from './afflictions';

/** How much of a skill's written power is added to a plain blow. */
export const SKILL_SHARE = 0.2;
/** Beats off balance after any skill, before another can be used. */
export const SKILL_REST = 3;
export const SKILL_PREFIX = 'skill:';
/** The level at which a card takes an Aspect. */
export const ASPECT_LEVEL = 5;
/** Stacks at which one state brings on another. */
export const PROMOTE_AT = 3;
export const MOST_STACKS = 5;
/** How long a friend takes part of the damage, and the Ward that Soul Tether is alone, as a share of a blow. */
export const GUARD_BEATS = 4;
export const GUARD_ALONE = 0.35;

/** What each state does, in percent. The glossary is written from these. */
export const STATE = {
  open: 12,
  sunderExtra: 2,
  vengeance: 3,
  vengeanceKing: 7,
  chill: 4,
  chillExtra: 2,
  rooted: 5,
  blind: 10,
  bolstered: 20,
  wound: 12,
  tether: 20,
  slip: 25,
};

/** These end when the notes say. The rest must outlast `SKILL_REST`, or no skill could build on another. */
const BRIEF: FoeTag[] = ['prone', 'silenced', 'blind', 'confused'];

export const hasRoyal = (state: GameState, card: string) =>
  lockedCards(state.character).includes(card);

/** The Aspect a locked card is using, if the player is of the level for one. */
export function aspectOf(state: GameState, card: string): Aspect | undefined {
  const chosen = state.character.aspects?.[card];
  return chosen !== undefined && hasRoyal(state, card) && state.character.level >= ASPECT_LEVEL
    ? ROYAL_KITS[card]?.aspects[chosen]
    : undefined;
}

export const hasAspect = (state: GameState, card: string, name: string) =>
  aspectOf(state, card)?.name === name;

/** The running side of a fight: made on its first beat, gone when it ends. */
export function fightOf(state: GameState): NonNullable<GameState['fight']> {
  return (state.fight ??= {
    beat: 0,
    ward: 0,
    bolstered: 0,
    vengeance: hasRoyal(state, 'jack of clubs') ? 1 : 0,
    ready: {},
  });
}

export function endFight(state: GameState): void {
  delete state.fight;
  // Others may still be fighting them, so a server clears its own.
  if (state.shared) return;
  for (const mob of Object.values(state.mobs)) clearStates(mob);
}

export function clearStates(mob: MobState): void {
  delete mob.tags;
  delete mob.worn;
  delete mob.carry;
}

/* ---------------------------------------------------------- states on a foe */

/** The beat that states on a foe are counted by, which everyone fighting it shares. */
export const beatNow = (state: GameState) => state.now ?? state.fight?.beat ?? 0;

export const hasTag = (state: GameState, mob: MobState, tag: FoeTag) =>
  (mob.tags?.[tag]?.until ?? -1) >= beatNow(state);

export const stacksOf = (state: GameState, mob: MobState, tag: FoeTag) =>
  hasTag(state, mob, tag) ? mob.tags![tag]!.stacks : 0;

/** `blow` is the size of the giver's plain blow, which Bleed and Burn go by. */
export function addTags(state: GameState, mob: MobState, tags: ActiveSkill['foe'], blow: number): void {
  for (const [tag, beats] of Object.entries(tags ?? {}) as [FoeTag, number][]) {
    const held = hasTag(state, mob, tag) ? mob.tags![tag]! : { until: 0, stacks: 0, blow: 0 };
    const lasts = beats + (BRIEF.includes(tag) ? 0 : SKILL_REST);
    (mob.tags ??= {})[tag] = {
      until: Math.max(held.until, beatNow(state) + lasts),
      stacks: Math.min(MOST_STACKS, held.stacks + 1),
      blow: Math.max(held.blow, blow),
    };
  }
}

/* ------------------------------------------------------------------ skills */

function withAspect(state: GameState, card: string, index: 0 | 1): ActiveSkill {
  const skill = ROYAL_KITS[card]!.skills[index];
  const mod = aspectOf(state, card)?.mods[index];
  return mod ? { ...skill, ...mod, foe: { ...skill.foe, ...mod.foe } } : skill;
}

/** Every skill the locked cards and the player's level allow, as their Aspects make them. */
export function skillsReady(state: GameState): ActiveSkill[] {
  return lockedCards(state.character)
    .filter((card) => ROYAL_KITS[card])
    .flatMap((card) => [withAspect(state, card, 0), withAspect(state, card, 1), ROYAL_KITS[card]!.third ?? []])
    .flat()
    .filter((skill) => skill.level <= state.character.level);
}

/** The six skills the fight panel draws, in the order its 1–6 keys run them. */
export function hotbarSkills(state: GameState): ActiveSkill[] {
  return skillsReady(state).slice(0, 6);
}

/** Hearts that shield, heal or steady can be used on one friend. What other suits share goes to the whole group. */
export const isSupport = (skill: ActiveSkill) =>
  isHeart(skill) &&
  Boolean(skill.ward || skill.guard || skill.heal || skill.worst || skill.bolster || skill.lingers === 'heal');

/**
 * Whom a skill has to be pointed at: one friend, one foe, or nobody. What helps the whole
 * group, and what strikes every foe, needs no pointing.
 */
export function skillAim(skill: ActiveSkill): 'friend' | 'foe' | undefined {
  if (isSupport(skill)) return skill.aids === 'worst' ? 'friend' : undefined;
  return skill.all ? undefined : 'foe';
}

/** What a skill does, with what the card's Aspect adds. */
export function skillText(state: GameState, skill: ActiveSkill): string {
  const card = lockedCards(state.character).find((each) =>
    ROYAL_KITS[each]?.skills.some((own) => own.name === skill.name),
  );
  if (!card) return skill.does;
  const index = ROYAL_KITS[card]!.skills[0].name === skill.name ? 0 : 1;
  return [skill.does, aspectOf(state, card)?.does[index]].filter(Boolean).join(' ');
}

export function skillCost(state: GameState, skill: ActiveSkill): number {
  if (skill.freeAt && (state.fight?.vengeance ?? 0) >= skill.freeAt) return 0;
  return Math.round(skill.cost * (hasRoyal(state, 'jack of hearts') ? 0.85 : 1));
}

/** Beats until it can be used. */
export function skillWait(state: GameState, skill: ActiveSkill): number {
  const { fight } = state;
  if (!fight) return 0;
  const ready = Math.max(fight.ready[skill.name] ?? 0, fight.rested ?? 0);
  return Math.max(0, ready - fight.beat - 1);
}

export function skillNamed(name: string): ActiveSkill | undefined {
  return ACTIVE_SKILLS.find((skill) => skill.name.toLowerCase() === name.toLowerCase());
}

/* ----------------------------------------------------------------- numbers */

const percentOf = (world: World, state: GameState, id: AttributeId) =>
  statPercent(id, attributeValue(world, state.character, id));

/** Percent added to every blow by Might and clubs. */
export function strength(world: World, state: GameState): number {
  return percentOf(world, state, 'might') + suitTotal(state.character, 'clubs');
}

/** Percent of plain hits that Wits makes critical. */
export function insight(world: World, state: GameState): number {
  return percentOf(world, state, 'wits');
}

/** Only the king strengthens shields. */
export function wardTimes(state: GameState): number {
  return hasRoyal(state, 'king of hearts') ? 1.15 : 1;
}

export function healingTimes(world: World, state: GameState): number {
  return (
    wardTimes(state) +
    (hasRoyal(state, 'queen of hearts') ? 0.1 : 0) +
    percentOf(world, state, 'resolve') / 100
  ) * (afflicted(state, 'curse') ? 0.5 : 1);
}

/** Percent of weapon damage a foe's armour turns now, after Sunder (25% per stack, two at most) and Pierce. */
export function mobArmour(state: GameState, def: MobDefinition, mob?: MobState, ignore = 0): number {
  const base = def.armour ?? 0;
  if (base <= 0 || ignore >= 1) return 0;
  const sundered = Math.min(2, mob ? stacksOf(state, mob, 'sunder') : 0);
  return base * (1 - 0.25 * sundered) * (1 - Math.max(0, Math.min(1, ignore)));
}

/** Percent added to a blow on this foe. Bonuses add up and never multiply one another. */
export function damageBonus(world: World, state: GameState, mob: MobState, skill?: ActiveSkill): number {
  const each = hasRoyal(state, 'king of clubs') ? STATE.vengeanceKing : STATE.vengeance;
  const open = (['sunder', 'marked', 'scorch'] as const).filter((tag) => hasTag(state, mob, tag));
  const better = skill?.better?.when.some((tag) => hasTag(state, mob, tag)) ? skill.better.times : 1;
  return (
    strength(world, state) +
    gearPower(world, state.character, 'damage') +
    (state.fight?.vengeance ?? 0) * each +
    open.length * STATE.open +
    Math.max(0, stacksOf(state, mob, 'sunder') - 1) * STATE.sunderExtra +
    (better - 1) * 100
  );
}

/** Percent of plain hits that become critical ones. */
export function extraCritical(world: World, state: GameState, mob: MobState, skill?: ActiveSkill): number {
  const open = hasTag(state, mob, 'sunder') || hasTag(state, mob, 'marked');
  return (
    insight(world, state) +
    gearPower(world, state.character, 'critical') +
    (open && hasRoyal(state, 'king of diamonds') ? 15 : 0) +
    (skill?.crit && hasTag(state, mob, skill.crit.when) ? skill.crit.percent : 0)
  );
}

/** What damage to the player is multiplied by. Each takes its share of what the last left. */
export function harmTimes(world: World, state: GameState): number {
  const { fight } = state;
  const bolstered = fight && fight.bolstered > 0 && fight.bolstered >= fight.beat;
  return (
    (1 - suitTotal(state.character, 'diamonds') / 100) *
    (1 - gearSoak(world, state.character) / 100) *
    (bolstered ? 1 - (STATE.bolstered * (fight.bolsterShare ?? 1)) / 100 : 1) *
    (hasRoyal(state, 'queen of diamonds') ? 0.92 : 1) *
    (hasRoyal(state, 'jack of diamonds') ? 0.95 : 1)
  );
}

/** Taken off a foe's chance to hit. */
export function hitPenalty(state: GameState, mob: MobState | undefined): number {
  const chill = mob ? stacksOf(state, mob, 'chill') : 0;
  return (
    (hasRoyal(state, 'jack of spades') ? 5 : 0) +
    (chill > 0 ? STATE.chill + (chill - 1) * STATE.chillExtra : 0) +
    (mob && hasTag(state, mob, 'rooted') ? STATE.rooted : 0) +
    (mob && hasTag(state, mob, 'blind') ? STATE.blind : 0)
  );
}

/** Added to the chance to get away. */
export function slipAway(state: GameState): number {
  return state.fight?.slip !== undefined && state.fight.slip >= state.fight.beat ? STATE.slip : 0;
}

/* ------------------------------------------------------------------- gains */

export function gainVengeance(state: GameState, amount: number): void {
  const fight = fightOf(state);
  fight.vengeance = Math.min(MOST_STACKS, fight.vengeance + amount);
}

export function gainSpirit(state: GameState, amount: number): void {
  const most = maxSpirit(state.character);
  state.character.spirit = Math.min(most, (state.character.spirit ?? most) + amount);
}

/** Shields do not add up: the larger one stays. */
export function gainWard(state: GameState, amount: number): void {
  const fight = fightOf(state);
  fight.ward = Math.max(fight.ward, amount);
}

/** For this many beats of swings, this beat's included. */
export function bolster(state: GameState, beats: number, share = 1): void {
  const fight = fightOf(state);
  const still = fight.bolstered > 0 && fight.bolstered >= fight.beat;
  fight.bolsterShare = Math.max(share, still ? (fight.bolsterShare ?? 1) : 0);
  fight.bolstered = Math.max(fight.bolstered, fight.beat + beats - 1);
}

/** Something for others in the group. The server hands it out; alone, there is nobody. */
export function giveAid(state: GameState, gift: Omit<Aid, 'from' | 'to'>, to: Aid['to'] = 'others'): void {
  if (state.shared) (state.aid ??= []).push({ ...gift, from: state.character.name, to });
}

/** Takes what a skill gives. Says what that was, or nothing if it made no difference. */
export function receiveAid(state: GameState, gift: Aid, fighting: boolean): string | undefined {
  const { hp } = state.character;
  const share = gift.from === state.character.name ? (gift.own ?? 1) : (gift.share ?? 1);
  const spirit = Math.round((gift.spirit ?? 0) * share);
  const healed = Math.min(hp.max - hp.current, Math.round((gift.heal ?? 0) * share));
  hp.current += healed;
  if (fighting) {
    if (gift.ward) gainWard(state, Math.max(1, Math.round(gift.ward * share)));
    // Their own beat may still be to come.
    if (gift.bolster) bolster(state, gift.bolster + 1, share);
    if (spirit) gainSpirit(state, spirit);
    if (gift.guard) {
      const fight = fightOf(state);
      fight.guarded = { by: gift.from, share: gift.guard, until: fight.beat + GUARD_BEATS };
    }
  }
  const got = [
    healed > 0 ? `${healed} health` : '',
    fighting && gift.ward ? 'a Ward' : '',
    fighting && gift.bolster ? 'a moment Bolstered' : '',
    fighting && spirit ? `${spirit} spirit` : '',
    fighting && gift.guard ? 'a Soul Tether' : '',
  ].filter(Boolean);
  return got.length > 0 ? got.join(' and ') : undefined;
}
