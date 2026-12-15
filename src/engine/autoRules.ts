import { bestHealingDraught, draughtWait, hostileMobs, peekMobSkill, playerSpirit, royalSkillBlock } from './combat';
import { maxSpirit } from '../models/rework';
import { isSupport, skillAim, skillCost, skillWait, skillsReady } from './royalFight';
import type { GameState, World } from '../models/types';

export type AutoCondition =
  | 'my_hp_lte'
  | 'my_sp_lte'
  | 'my_sp_gte'
  | 'ally_hp_lte'
  | 'target_hp_lte'
  | 'enemy_telegraph'
  | 'always';

export type AutoTarget = 'self' | 'ally' | 'enemy';

export interface AutoRule {
  id: string;
  enabled: boolean;
  condition: AutoCondition;
  /** Percent threshold (10..100) for percentage-based conditions. */
  percent: number;
  /** 'drink_hp' | 'drink_sp' | 'flee' | `skill:${skillName}` */
  action: string;
  target: AutoTarget;
}

export interface AutoPartyMember {
  name: string;
  hp: { current: number; max: number };
}

export const CONDITION_LABELS: Record<AutoCondition, string> = {
  my_hp_lte: 'My HP ≤',
  my_sp_lte: 'My SP ≤',
  my_sp_gte: 'My SP ≥',
  ally_hp_lte: 'Ally HP ≤',
  target_hp_lte: 'Enemy HP ≤',
  enemy_telegraph: 'Enemy telegraphing',
  always: 'Always (on beat)',
};

export const CONDITION_NEEDS_PERCENT: Record<AutoCondition, boolean> = {
  my_hp_lte: true,
  my_sp_lte: true,
  my_sp_gte: true,
  ally_hp_lte: true,
  target_hp_lte: true,
  enemy_telegraph: false,
  always: false,
};

export const TARGET_LABELS: Record<AutoTarget, string> = {
  self: 'Self',
  ally: 'Team (Lowest HP Ally)',
  enemy: 'Current Enemy',
};

const STORAGE_PREFIX = 'watchtower-auto-rules:';

export function loadAutoRules(characterName: string): AutoRule[] {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${characterName}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AutoRule[]) : [];
  } catch {
    return [];
  }
}

export function saveAutoRules(characterName: string, rules: AutoRule[]): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${characterName}`, JSON.stringify(rules));
  } catch {
    // Storage blocked; rules stay active for the current session.
  }
}

function pctOf(current: number, max: number): number {
  return max > 0 ? (current / max) * 100 : 0;
}

/**
 * Evaluates user-defined IF/THEN combat automation rules in priority order.
 * Returns the first executable command string for this combat beat, or undefined.
 */
export function evaluateAutoRules(
  world: World,
  state: GameState,
  rules: AutoRule[],
  party: AutoPartyMember[] = [],
): string | undefined {
  if (!state.combat || state.healing || state.gameOver || rules.length === 0) return undefined;

  const { character } = state;
  const myHpPct = pctOf(character.hp.current, character.hp.max);
  const spirit = playerSpirit(state);
  const mySpPct = pctOf(spirit, maxSpirit(state.character));
  const foes = hostileMobs(world, state);
  if (foes.length === 0) return undefined;

  const targetMob = foes.find((f) => f.id === state.combatTarget) ?? foes[0]!;
  // Already scaled for the group by hostileMobs.
  const targetHpPct = pctOf(targetMob.state.hp, targetMob.def.hp);
  const anyTelegraph = foes.some((f) => Boolean(peekMobSkill(state, f.def, f.state)));

  // Allies other than self, sorted by lowest HP percentage.
  const allies = party
    .filter((p) => p.name !== character.name && p.hp.current > 0 && p.hp.max > 0)
    .sort((a, b) => pctOf(a.hp.current, a.hp.max) - pctOf(b.hp.current, b.hp.max));
  const lowestAlly = allies[0];
  const lowestAllyPct = lowestAlly ? pctOf(lowestAlly.hp.current, lowestAlly.hp.max) : 100;

  const readySkills = skillsReady(state);
  const waitDraught = draughtWait(state);

  for (const rule of rules) {
    if (!rule.enabled) continue;

    // 1. Check IF condition
    let matched = false;
    switch (rule.condition) {
      case 'my_hp_lte':
        matched = myHpPct <= rule.percent;
        break;
      case 'my_sp_lte':
        matched = mySpPct <= rule.percent;
        break;
      case 'my_sp_gte':
        matched = mySpPct >= rule.percent;
        break;
      case 'ally_hp_lte':
        matched = Boolean(lowestAlly && lowestAllyPct <= rule.percent);
        break;
      case 'target_hp_lte':
        matched = targetHpPct <= rule.percent;
        break;
      case 'enemy_telegraph':
        matched = anyTelegraph;
        break;
      case 'always':
        matched = true;
        break;
    }
    if (!matched) continue;

    // 2. Check THEN action executability & build command
    if (rule.action === 'flee') {
      return 'flee';
    }

    if (rule.action === 'drink_hp') {
      if (waitDraught > 0 || character.hp.current >= character.hp.max) continue;
      const best = bestHealingDraught(world, state);
      if (best) return `drink ${best.name.toLowerCase()}`;
      continue;
    }

    if (rule.action === 'drink_sp') {
      if (waitDraught > 0 || spirit >= maxSpirit(state.character)) continue;
      const spEntry = character.inventory.find(({ itemId }) => {
        const item = world.items[itemId];
        return Boolean(item?.draught && 'spirit' in item.draught);
      });
      const spItem = spEntry ? world.items[spEntry.itemId] : undefined;
      if (spItem) return `drink ${spItem.name.toLowerCase()}`;
      continue;
    }

    if (rule.action.startsWith('skill:')) {
      const skillName = rule.action.slice('skill:'.length);
      const skill = readySkills.find((s) => s.name === skillName);
      if (!skill) continue;
      if (skillWait(state, skill) > 0 || spirit < skillCost(state, skill)) continue;
      // Out of reach: let a later rule have the beat.
      if (royalSkillBlock(world, state, skill, targetMob.id)) continue;

      if (!skillAim(skill)) return skill.name;
      if (isSupport(skill)) {
        if (rule.target === 'ally' && lowestAlly) return `${skill.name} on ${lowestAlly.name}`;
        return `${skill.name} on me`;
      }
      return `${skill.name} on ${targetMob.def.shortName}`;
    }
  }

  return undefined;
}
