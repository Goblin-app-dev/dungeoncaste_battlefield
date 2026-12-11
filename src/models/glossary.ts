import { PROMOTE_AT, MOST_STACKS, SKILL_REST, STATE } from '../engine/royalFight';
import { SPIRIT, SPIRIT_PER_BEAT } from '../engine/foes';

export interface Term {
  name: string;
  /** Every way the word is written, as a pattern. */
  words: string;
  text: string;
  /** Only in skills from level 25 up, which do nothing yet. */
  later?: boolean;
}

const LASTS = `It lasts up to ${3 + SKILL_REST} beats, and using it again starts that afresh.`;
const STACKS = `It stacks up to ${MOST_STACKS} times.`;

/** What every word in the royal card help means, with the numbers the game really uses. */
export const GLOSSARY: Term[] = [
  { name: 'Arcana', words: 'Arcana', text: 'What a king, queen and jack make together. The king and queen choose which. It does nothing until level 25.' },
  { name: 'Aspect', words: 'Aspects?', text: 'A choice you make for each royal card from level 5. It changes both skills you use. You can change it whenever you are not in a fight.' },
  { name: 'Beat', words: 'beats?|ticks?|heartbeat|\\d+t', text: 'One round of a fight, a second and a half long. You act once and each foe swings once.' },
  { name: 'Plain blow', words: 'plain blow', text: 'The middle of your weapon’s damage, with nothing added.' },
  { name: 'Spirit', words: 'spirit', text: `What skills cost. You have ${SPIRIT} at the start of a fight and regain ${SPIRIT_PER_BEAT} a beat, or more or less with your Resolve.` },
  { name: 'Critical', words: 'critical(?:ly)?(?: hits?| strikes?)?|crits?', text: 'A hit that does double damage, after every other bonus. One swing in twenty is critical by itself, and Wits adds to the chance.' },
  { name: 'Stack', words: 'stacks?|stacking', text: `How many times over something is in a state. The most is ${MOST_STACKS}. Some skills need ${PROMOTE_AT}.` },
  { name: 'Group', words: 'group|party|ally|allies|allied', text: 'Those you have joined with when playing together. Only those in the same room gain from your skills.' },

  { name: 'Bleed', words: 'bleed(?:s|ing)?', text: `Each beat a foe takes ${STATE.wound}% of a plain blow for each stack. Nothing raises or lowers it but what says so. ${STACKS} ${LASTS}` },
  { name: 'Burn', words: 'burn(?:s|ing)?', text: `Each beat a foe takes ${STATE.wound}% of a plain blow for each stack, as with Bleed, and Pyre Detonation can blow it up. ${STACKS} ${LASTS}` },
  { name: 'Chill', words: 'chill(?:s|ed)?', text: `A foe is ${STATE.chill}% less likely to hit you, and ${STATE.chillExtra}% more for each stack after the first. ${STACKS} ${LASTS}` },
  { name: 'Sunder', words: 'sunder(?:s|ed)?', text: `A foe takes ${STATE.open}% more from your blows, and ${STATE.sunderExtra}% more for each stack after the first. ${STACKS} ${LASTS}` },
  { name: 'Marked', words: 'mark(?:s|ed)', text: `A foe takes ${STATE.open}% more from your blows. It lasts up to ${4 + SKILL_REST} beats and adds to Sunder and Scorch.` },
  { name: 'Scorch', words: 'scorch(?:es|ed)?', text: `A foe takes ${STATE.open}% more from your blows and cannot heal itself. ${LASTS}` },
  { name: 'Rooted', words: 'root(?:s|ed|ing)', text: `A foe is ${STATE.rooted}% less likely to hit you, and cannot cut you off when you flee. It lasts up to ${2 + SKILL_REST} beats.` },
  { name: 'Tethered', words: 'tethers|tethered', text: `${STATE.tether}% of the damage your blows do to a foe heals you. ${LASTS}` },
  { name: 'Prone', words: 'prone', text: 'Knocked down. A foe loses its next swing getting up.' },
  { name: 'Silenced', words: 'silence[ds]?', text: 'A foe cannot use its own skills. It can still swing.' },
  { name: 'Blind', words: 'blind(?:s|ed)?', text: `A foe is ${STATE.blind}% less likely to hit you.` },

  { name: 'Ward', words: 'wards?|shields?', text: 'A shield that takes damage before your health does. A new one does not add to the old: the larger stays. It goes when the fight ends.' },
  { name: 'Bolstered', words: 'bolster(?:s|ed)?', text: `You take ${STATE.bolstered}% less damage from each hit, or three quarters of that from your own hearts. It does not stack: a longer one takes the place of a shorter.` },
  { name: 'Vengeance', words: 'vengeance', text: `Each stack adds ${STATE.vengeance}% to the damage of your blows, or ${STATE.vengeanceKing}% with the King of Clubs. ${STACKS} It lasts until the fight ends or something spends it.` },
  { name: 'Shrouded', words: 'shrouded', text: 'The next swing at you misses, whoever makes it.' },
  { name: 'Braced', words: 'braced?|braces', text: 'Ready for a blow, for the swings of one beat. A foe that hits you takes part of the damage back.' },

  { name: 'Aura', words: 'aura', text: 'The always-on part of an Arcana.', later: true },
  { name: 'Catalyst', words: 'catalysts?', text: 'The part of an Arcana that builds Resonance when you do a certain thing.', later: true },
  { name: 'Resonance', words: 'resonance|res', text: 'What a Catalyst builds, up to 5. The level 40 skill needs 3 or more, and does more for each.', later: true },
  { name: 'Power', words: 'power', text: 'How strong a skill is beside a plain blow.', later: true },
  { name: 'x', words: '\\d+(?:\\.\\d+)?x', text: 'A share of a plain blow: 0.25x is a quarter of one.', later: true },
  { name: 'Cleanse', words: 'cleanses?', text: 'Takes a harmful state off you or one of your group.', later: true },
  { name: 'Debuff', words: 'debuffs?|negative tags', text: 'Any harmful state, such as Burn or Blind.', later: true },
  { name: 'Tag', words: 'tags?', text: 'Another word for a state, such as Bleed or Ward.', later: true },
  { name: 'Proc', words: 'proc|triggers?', text: 'When one thing sets off another by itself.', later: true },
  { name: 'Overheal', words: 'overheal(?:ing)?', text: 'Healing beyond full health.', later: true },
  { name: 'Splash', words: 'splash(?:es|ing)?|AoE', text: 'Harm to foes beside the one you struck.', later: true },
  { name: 'Execution', words: 'high-execution', text: 'Does more to a foe that is nearly dead.', later: true },
  { name: 'Balance', words: 'balance', text: 'How soon you can act again after a skill.', later: true },
  { name: 'Tempo', words: 'tempo', text: 'How soon your skills are ready.', later: true },
  { name: 'Cooldown', words: 'cooldown', text: 'The beats before a skill can be used again.', later: true },
  { name: 'Parry', words: 'parry', text: 'Turning a blow aside.', later: true },
  { name: 'Telegraph', words: 'telegraphs?', text: 'A foe’s warning that it is about to do something large.', later: true },
  { name: 'Control Immunity', words: 'control immunity', text: 'A short time in which a foe cannot be stopped again.', later: true },
  { name: 'Non-propagating', words: 'non-propagating', text: 'Harm or healing that sets nothing else off, so it cannot feed on itself.', later: true },
  { name: 'Threat', words: 'threat stability', text: 'How firmly foes keep to the one they are fighting.', later: true },
  { name: 'Mitigation', words: 'mitigation|resistances?|resist|armor', text: 'Less harm taken, or a better chance to shrug off a state.', later: true },
  { name: 'Evasion', words: 'evasion', text: 'The chance that a blow misses.', later: true },
  { name: 'Hazard', words: 'hazard', text: 'Something left in the room that acts on every beat.', later: true },
  { name: 'Intercept', words: 'intercept', text: 'Taking damage meant for one of your group.', later: true },
];

const ANY = new RegExp(
  `(?<![\\w-])\\[?(?:${GLOSSARY.map((term, index) => `(?<t${index}>${term.words})`).join('|')})\\]?(?![\\w-])`,
  'gi',
);

/** Text cut up at each word that has a meaning to show. */
export function withTerms(text: string): (string | { word: string; term: Term })[] {
  const parts: (string | { word: string; term: Term })[] = [];
  let from = 0;
  for (const match of text.matchAll(ANY)) {
    const index = GLOSSARY.findIndex((_, place) => match.groups![`t${place}`] !== undefined);
    if (match.index > from) parts.push(text.slice(from, match.index));
    parts.push({ word: match.groups![`t${index}`]!, term: GLOSSARY[index]! });
    from = match.index + match[0].length;
  }
  if (from < text.length) parts.push(text.slice(from));
  return parts;
}
