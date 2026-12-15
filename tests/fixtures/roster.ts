import { world } from '@/data/world';
import { NUMBER_CARDS, cardsFromLevels } from '@/models/cards';
import { ATTRIBUTES, addItem, createCharacter } from '@/models/character';
import { EQUIP_SLOTS, heldShield } from '@/models/gear';
import { equipItem, gainXp, xpForLevel } from '@/models/progression';
import { evenStats, pointsAt, spreadStats, statMost, statsLeft, type Stats } from '@/models/stats';
import type { ArmourKind, AttributeId, Character, ShieldSize } from '@/models/types';
import { playCard } from '@/engine/cards';
import { attempt, between } from '@/engine/chance';
import { combatRound, createGame, playTurn, type Game } from '@/engine/game';
import { inCombat, isFireBlow, playerAttackBonus, playerDamage, playerDefence } from '@/engine/combat';
import { harmTimes, insight, strength } from '@/engine/royalFight';
import { makeMob, type Average } from '@/engine/foes';
import { stepPlayerTowardTarget } from './grid';

/** Percent chance that a place on the body has something in it, once past the first level. */
const WORN = 60;

/** Real gear for a level: a weapon nearly up to date, and the rest as found or bought, some of it old. */
function dress(game: Game, level: number, pick: (max: number) => number) {
  if (level === 1) return;
  const { state } = game;
  // The starting bow is long left behind: kept, it would be drawn at every gap.
  state.character.equipment.ranged = null;
  for (const slot of EQUIP_SLOTS) {
    if (slot === 'ring2' || slot === 'ranged') continue;
    const weapon = slot === 'weapon';
    if (!weapon && !attempt(state, WORN).endsWith('success')) continue;
    const most = level - pick(weapon ? 2 : 4);
    const known = Object.values(world.items)
      .filter((item) => item.slot === slot && item.rangeType !== 'missile' && (item.level ?? 1) <= most && item.source !== 'starter' && !/^(?:gen|own)/.test(item.id))
      .sort((one, other) => (other.level ?? 1) - (one.level ?? 1));
    const item = known[pick(Math.min(2, known.length) - 1)];
    if (!item) continue;
    addItem(state.character, item.id);
    equipItem(world, state.character, item);
  }
}

/** About the most number cards players have found by a level. The game sets no limit, but monsters are weighed against this. */
function usualCards(level: number): number {
  let count = 4 + cardsFromLevels(level);
  for (let at = 1; at <= level; at += 1) if (at <= 10 || (at <= 43 && (at - 10) % 3 === 0)) count += 1;
  return Math.min(NUMBER_CARDS.length, count);
}

/**
 * A random character of a level, as a player might have built one: the stat
 * points spread at random, the gear that level can have found, and somewhere
 * between the cards levels give for nothing and the most that level can use.
 */
export function randomCharacter(level: number, seed: number, stats?: Stats): Game {
  const game = createGame({ seed, startAt: 'graveyard-road' });
  const { state } = game;
  const pick = (max: number) => between(state, [0, max]);

  // In lumps, as a player favours some stats over others.
  const attributes = Object.fromEntries(ATTRIBUTES.map((id) => [id, 0])) as Stats;
  for (let left = statsLeft(attributes, level); !stats && left > 0; left = statsLeft(attributes, level)) {
    const id = ATTRIBUTES[pick(ATTRIBUTES.length - 1)]!;
    attributes[id] += Math.min(left, Math.ceil(pointsAt(level) / 12), statMost(level) - attributes[id]);
  }
  const { inventory, equipment } = state.character;
  const character: Character = { ...createCharacter({ attributes: stats ?? attributes }), inventory, equipment };
  state.character = character;
  gainXp(world, character, xpForLevel(level));

  dress(game, level, pick);
  const fewest = cardsFromLevels(level);
  const cards = fewest + pick(usualCards(level) - fewest);
  while (character.cards.length < cards) {
    const left = NUMBER_CARDS.filter((card) => !character.cards.includes(card));
    playCard(world, state, left[pick(left.length - 1)]!);
  }
  character.hp.current = character.hp.max;
  return game;
}

export function averageOf(level: number, count = 1500): Average {
  const total: Average = { level, hp: 0, attack: 0, dodge: 0, damage: 0 };
  for (let seed = 1; seed <= count; seed += 1) {
    const { state, world: own } = randomCharacter(level, seed);
    const [low, high] = playerDamage(own, state);
    // What turns harm aside is worth as much as the health it saves.
    const shield = heldShield(world, state.character)?.of ?? 0;
    total.hp += (state.character.hp.max + shield) / harmTimes(world, state);
    total.attack += playerAttackBonus(own, state);
    total.dodge += playerDefence(own, state);
    // Wits doubles a share of plain hits, and those are about seven in eight of all that land.
    total.damage += ((low + high) / 2) * (1 + strength(world, state) / 100) * (1 + (insight(world, state) / 100) * 0.87);
  }
  const mean = (value: number) => Math.round((value / count) * 10) / 10;
  return { level, hp: mean(total.hp), attack: mean(total.attack), dodge: mean(total.dodge), damage: mean(total.damage) };
}

/** The fire brand that hangs at the way into The Pale Deep, for whoever comes to the Pale Ones with plain steel. */
function takeBrand({ state }: Game) {
  const brand = world.items['pitchfire-torch']!;
  if (isFireBlow(world, state) || state.character.level < brand.level!) return;
  addItem(state.character, brand.id);
  equipItem(world, state.character, brand);
}

/** Fights a monster alone with random characters of a level, in the real engine. */
export function trial(mobId: string, level = world.mobs[mobId]!.level, count = 600) {
  const room = Object.values(world.locations).find((place) => place.mobs?.includes(mobId))!;
  let wins = 0;
  let beats = 0;
  let left = 0;
  for (let seed = 1; seed <= count; seed += 1) {
    const game = randomCharacter(level, seed);
    const { state } = game;
    state.locationId = room.id;
    for (const id of room.mobs!) if (id !== mobId) state.mobs[id]!.alive = false;
    state.mobs[mobId]!.dormant = false;
    if (world.mobs[mobId]!.fireVulnerable) takeBrand(game);
    const { max } = state.character.hp;
    playTurn(game, `attack ${world.mobs[mobId]!.shortName}`);
    let health = max;
    for (; inCombat(world, state); beats += 1) {
      stepPlayerTowardTarget(world, state);
      combatRound(game);
      health = state.character.hp.current;
    }
    if (state.mobs[mobId]!.alive) continue;
    wins += 1;
    left += Math.min(1, health / max);
  }
  return { wins: wins / count, beats: beats / count, left: wins > 0 ? left / wins : 0 };
}

/** One stat as high as its level allows and the rest even. With none named, all of them are. */
export function leaning(level: number, id: AttributeId | undefined): Stats {
  const stats = evenStats(level);
  if (!id) return stats;
  const most = statMost(level);
  return { ...spreadStats({ ...evenStats(60), [id]: 0 }, pointsAt(level) - most), [id]: most };
}

/**
 * Share of fights won against a plain foe of the same level, alone. The foe is made for it, so any level will do.
 */
export function statTrial(level: number, id: AttributeId | undefined, count = 600): number {
  const foe = makeMob({ ...world.mobs.zombie!, level, attributes: evenStats(level), skills: ['Dead Weight'] });
  const room = Object.values(world.locations).find((place) => place.mobs?.includes(foe.id))!;
  let wins = 0;
  for (let seed = 1; seed <= count; seed += 1) {
    const game = randomCharacter(level, seed, leaning(level, id));
    game.world = { ...game.world, mobs: { ...game.world.mobs, [foe.id]: foe } };
    const { state } = game;
    state.locationId = room.id;
    for (const other of room.mobs!) if (other !== foe.id) state.mobs[other]!.alive = false;
    state.mobs[foe.id]!.hp = foe.hp;
    playTurn(game, `attack ${foe.shortName}`);
    while (inCombat(game.world, state)) {
      stepPlayerTowardTarget(game.world, state);
      combatRound(game);
    }
    if (!state.mobs[foe.id]!.alive) wins += 1;
  }
  return wins / count;
}

/**
 * How often random characters of a level beat ordinary monsters of it in a full plain
 * set of one kind of armour, holding a plain shield of one size. For `scripts/gear.mjs`.
 */
export function gearTrial(level: number, kind: ArmourKind, size: ShieldSize, count = 400): number {
  const foes = Object.values(world.mobs).filter(
    (mob) => mob.rank === 'normal' && !mob.dormant && Math.abs(mob.level - level) <= (level === 1 ? 0 : 1),
  );
  const best = (slot: string, sort: string) =>
    Object.values(world.items)
      .filter((item) => item.slot === slot && (item.kind ?? item.size) === sort && item.source !== 'drop' && (item.level ?? 1) <= Math.max(2, level))
      .sort((a, b) => (b.level ?? 1) - (a.level ?? 1))[0];
  let wins = 0;
  let fights = 0;
  for (let seed = 1; seed <= count; seed += 1) {
    const mob = foes[seed % foes.length]!;
    const room = Object.values(world.locations).find((place) => place.mobs?.includes(mob.id))!;
    const game = randomCharacter(level, seed);
    const { state } = game;
    const { character } = state;
    for (const slot of EQUIP_SLOTS) {
      if (slot === 'weapon' || slot === 'ring' || slot === 'ring2' || slot === 'trinket') continue;
      const item = best(slot, slot === 'shield' ? size : kind);
      character.equipment[slot] = item?.id ?? null;
      if (item) addItem(character, item.id);
    }
    state.locationId = room.id;
    for (const id of room.mobs!) if (id !== mob.id) state.mobs[id]!.alive = false;
    playTurn(game, `attack ${mob.shortName}`);
    for (let beats = 0; inCombat(world, state) && beats < 200; beats += 1) {
      stepPlayerTowardTarget(world, state);
      combatRound(game);
    }
    fights += 1;
    if (!state.mobs[mob.id]!.alive) wins += 1;
  }
  return wins / fights;
}
