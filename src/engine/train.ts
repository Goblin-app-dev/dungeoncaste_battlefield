import { ATTRIBUTE_LABELS, ATTRIBUTES, statEffect, statMost, statsLeft } from '../models/stats';
import { changeHealth } from '../models/progression';
import { SKILL_LABELS, TRAINABLE, skillPointsLeft, skillRating } from '../models/character';
import { POINT_PERCENT, POINTS_MOST } from '../models/difficulty';
import { unlocksLeft } from '../models/arts';
import type { AttributeId, GameState, SkillId, World } from '../models/types';

const points = (count: number) => `${count} point${count === 1 ? '' : 's'}`;

const statsUnspent = ({ character }: GameState): string => {
  const left = statsLeft(character.attributes, character.level, character.traded);
  return left > 0 ? `You have ${points(left)} to spend: type train and a stat.` : '';
};

const skillsUnspent = ({ character }: GameState): string => {
  const left = skillPointsLeft(character);
  return left > 0 ? `You have ${left} skill point${left === 1 ? '' : 's'} to spend: type train and a skill.` : '';
};

/** What to do with points that a level has brought, or nothing if all are spent. */
const artsUnspent = ({ character }: GameState): string => {
  const left = unlocksLeft(character);
  return left > 0 ? `You have ${left} combat unlock${left === 1 ? '' : 's'} to spend: type learn.` : '';
};

export const unspentText = (state: GameState): string =>
  [statsUnspent(state), skillsUnspent(state), artsUnspent(state)].filter(Boolean).join(' ');

const isSkill = (id: string): id is (typeof TRAINABLE)[number] => (TRAINABLE as readonly string[]).includes(id);

function trainSkill(world: World, state: GameState, id: SkillId, wanted: number): string {
  const { character } = state;
  const label = SKILL_LABELS[id];
  if (state.combat) return 'Not in the middle of a fight.';
  const left = skillPointsLeft(character);
  if (left === 0) return 'You have no skill points to spend. Each level brings one.';
  const held = character.training?.[id] ?? 0;
  if (held >= POINTS_MOST) return `${label} has ${held} points, the most one skill can hold.`;
  const spent = Math.min(wanted, left, POINTS_MOST - held);
  if (!Number.isInteger(spent) || spent < 1) return 'Train it by how many points?';
  character.training = { ...character.training, [id]: held + spent };
  return [
    `${label} has ${points(held + spent)}, worth ${(held + spent) * POINT_PERCENT}%. Your rating is ${Math.round(skillRating(world, character, id))}.`,
    skillsUnspent(state),
  ]
    .filter(Boolean)
    .join(' ');
}

/** TRAIN: puts points into a stat or a skill for good. It takes no time. */
export function train(world: World, state: GameState, id: AttributeId | SkillId | undefined, wanted: number): string {
  const { character } = state;
  const { attributes, level } = character;
  if (!id) {
    const stats = ATTRIBUTES.map((each) => `${ATTRIBUTE_LABELS[each]} ${attributes[each]}`).join(', ');
    const skills = TRAINABLE.map((each) => `${SKILL_LABELS[each]} ${character.training?.[each] ?? 0}`).join(', ');
    return `${stats}. Skill points: ${skills}. ${unspentText(state) || 'You have no points to spend. Each level brings more.'}`;
  }
  if (isSkill(id)) return trainSkill(world, state, id, wanted);
  if (id === 'combat') return 'Fighting is not trained with points.';
  const stat = id as AttributeId;
  const label = ATTRIBUTE_LABELS[stat];
  if (state.combat) return 'Not in the middle of a fight.';
  const left = statsLeft(attributes, level, state.character.traded);
  if (left === 0) return 'You have no points to spend. Each level brings more.';
  const most = statMost(level);
  if (attributes[stat] >= most) return `${label} is ${attributes[stat]}, the most it can be at level ${level}.`;

  const spent = Math.min(wanted, left, most - attributes[stat]);
  if (spent < 1) return 'Train it by how many points?';
  changeHealth(world, character, () => (attributes[stat] += spent));
  return [`${label} is now ${attributes[stat]}: ${statEffect(stat, attributes[stat])}.`, statsUnspent(state)].filter(Boolean).join(' ');
}
