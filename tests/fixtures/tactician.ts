/**
 * A tester that fights by the numbers. Each beat it prices every choice in shares of a fight: the
 * share of the foe's health it takes off, plus the share of your own it saves. The best one is typed.
 */
import { ARTS, type ArtId, type ArtOp } from '@/data/combatSkills';
import { artBlock, tierOf } from '@/engine/artFight';
import { bestHealingDraught, contestChance, inCombat, mobHitChance, playerDamage, playerHitChance, playerSpirit, royalSkillBlock } from '@/engine/combat';
import { combatRound, playTurn, type Game } from '@/engine/game';
import { SKILL_SHARE, insight, mobArmour, skillCost, skillsReady } from '@/engine/royalFight';
import { attributeValue } from '@/models/character';
import { stepPlayerTowardTarget } from './grid';

/** A blow turned aside only puts off the end of a fight, so it counts for less than one struck. */
export const GUARD = 0.6;
/** Kinds of choice left out, for trying what each is worth: royal, draught, or a combat skill. */
export const without = new Set<string>();

/** What to type this beat, or nothing for a plain blow. `allowed` limits the combat skills. */
export function decide(game: Game, allowed: ArtId[]): string | undefined {
  const { state, world } = game;
  const { character } = state;
  const id = state.combatTarget;
  const def = id ? world.mobs[id] : undefined;
  const mob = id ? state.mobs[id] : undefined;
  if (!id || !def || !mob?.alive) return undefined;

  const [low, high] = playerDamage(world, state);
  const average = (low + high) / 2;
  const sure = playerHitChance(world, state, def) / 100;
  const armour = mobArmour(state, def, mob) / 100;
  // Plain blows and combat skills alike go critical with Wits.
  const keen = 1 + insight(world, state) / 100;
  const plain = average * sure * (1 - armour) * keen;
  const theirs = mobHitChance(world, state, def) / 100;
  const incoming = theirs * ((def.damage[0] + def.damage[1]) / 2);
  const { hp } = character;
  const spirit = playerSpirit(state);
  const down = (mob.tags?.prone?.until ?? 0) >= (state.fight?.beat ?? 0);
  const worth = (dealt: number, saved: number) =>
    Math.min(dealt, mob.hp) / mob.hp + (dealt >= mob.hp ? 1 : 0) + (GUARD * Math.min(saved, hp.current)) / hp.current;

  const choices: { words?: string; value: number }[] = [{ value: worth(plain, 0) }];

  const price = (ops: ArtOp[], rank: number): [number, number] => {
    let dealt = 0;
    let saved = 0;
    for (const op of ops) {
      if (op.op === 'strike') {
        const chance = Math.min(0.95, sure + (op.accuracy ?? 0) / 100);
        const extra = op.perStat ? attributeValue(world, character, op.perStat[0]) * op.perStat[1] : 0;
        const through = 1 - armour * (1 - (op.armour ?? 0));
        dealt += (op.hits ?? 1) * chance * (average * op.share + extra) * through * keen;
      } else if (op.op === 'apply' && (op.effect === 'stagger' || op.effect === 'unconscious')) {
        if (!down) saved += incoming * ((op.chance ?? 100) / 100);
      } else if (op.op === 'apply' && op.effect === 'bleed') dealt += plain * 0.3;
      else if (op.op === 'apply' && op.effect === 'marked') dealt += plain * 0.4;
      else if (op.op === 'contest') {
        const chance = contestChance(attributeValue(world, character, op.stat), def.attributes[op.stat], op.bonus) / 100;
        const [won, spared] = price(op.then, rank);
        const [lost, kept] = price(op.otherwise ?? [], rank);
        dealt += chance * won + (1 - chance) * lost;
        saved += chance * spared + (1 - chance) * kept;
      } else if (op.op === 'brace') saved += (incoming * op.block) / 100;
    }
    return [dealt, saved];
  };

  for (const art of allowed) {
    const tier = tierOf(state, art);
    if (!tier || 'passive' in ARTS[art] || tier.spirit > spirit || artBlock(world, state, art)) continue;
    // Still cooling down.
    if ((state.fight?.ready[ARTS[art].name] ?? 0) - (state.fight?.beat ?? 0) - 1 > 0) continue;
    if (art === 'taunt' || without.has(art)) continue; // Alone there is nobody to call off a friend.
    const [dealt, saved] = price(tier.does, character.arts![art]!);
    // Spirit spent now is not there for the next.
    choices.push({ words: ARTS[art].name.toLowerCase(), value: worth(dealt, saved) - tier.spirit / 2000 });
  }

  for (const skill of without.has('royal') ? [] : skillsReady(state)) {
    const cost = skillCost(state, skill);
    if (cost > spirit || royalSkillBlock(world, state, skill, id)) continue;
    const dealt = plain * (1 + skill.power * SKILL_SHARE + (skill.extra ?? 0));
    const saved =
      (skill.heal ?? 0) * average + (skill.ward ?? 0) * average + (skill.dodge ? incoming : 0) + (skill.bolster ?? 0) * incoming * 0.25;
    choices.push({ words: skill.name.toLowerCase(), value: worth(dealt, saved) - cost / 2000 });
  }

  const missing = hp.max - hp.current;
  const draught = !without.has('draught') && hp.current < hp.max * 0.45 ? bestHealingDraught(world, state) : undefined;
  if (draught) choices.push({ words: `drink ${draught.name.toLowerCase()}`, value: worth(0, Math.min(missing, hp.max * 0.4)) });

  return choices.reduce((best, each) => (each.value > best.value ? each : best)).words;
}

export interface Fought {
  beats: number;
  used: string[];
}

/** Fights whatever has been attacked to the end. */
export function fight(game: Game, allowed: ArtId[], before?: (game: Game) => void, plain = false): Fought {
  const { state, world } = game;
  const used: string[] = [];
  let beats = 0;
  for (; inCombat(world, state) && beats < 200; beats += 1) {
    stepPlayerTowardTarget(world, state);
    before?.(game);
    const words = plain ? undefined : decide(game, allowed);
    if (words) {
      used.push(words.startsWith('drink ') ? 'draught' : words);
      playTurn(game, words);
    }
    combatRound(game);
  }
  return { beats, used };
}
