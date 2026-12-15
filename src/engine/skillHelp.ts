/**
 * What each skill does, with the player's own numbers. Every figure comes from the function the
 * game itself uses, so the page cannot drift from the rules.
 */
import { ARTS, type ArtId, type ArtOp } from '../data/combatSkills';
import { SKILL_ATTRIBUTES, SKILL_LABELS } from '../data/skills';
import { attributeValue, ratingParts, skillModifier, skillRanks, skillRating } from '../models/character';
import { ALERTNESS, DIFFICULTY, POINT_PERCENT, POINTS_MOST, RATING_MOST, harmFrom } from '../models/difficulty';
import { maxSpirit } from '../models/rework';
import { ATTRIBUTE_LABELS } from '../models/stats';
import type { GameState, SkillId, World } from '../models/types';
import { LEVEL_PERCENT, taskChance } from './chance';
import { contestChance, playerDamage } from './combat';
import { AID_REST, bandagePercent } from './commands';
import { combatNumbers, tenth } from './gearStats';
import { loreForTrait } from './lore';
import { meditatePercent } from './recovery';
import { haggled } from './shop';

export interface SkillHelp {
  about: string;
  /** Label and figure, for the table of numbers. */
  numbers: [string, string][];
}

const pct = (value: number) => `${tenth(value)}%`;
const signed = (value: number) => (value < 0 ? `−${Math.abs(tenth(value))}` : `+${tenth(value)}`);

const ABOUT: Record<string, string> = {
  athletics: 'Climbing, forcing and shoving. A failed climb can hurt.',
  lockpicking: 'Opening locks quietly, without the key.',
  disarm: 'Making a spotted trap safe before it goes off.',
  haggling: 'Lower prices when you buy, higher when you sell.',
  meditation: 'Getting spirit back quickly while you sit still. You heal nothing meanwhile.',
  firstaid: 'Binding your own wounds between fights.',
  tracking: 'Finding the way to a creature you name: type tracks and its name.',
  perception: 'Reading faint signs and following trails.',
  stealth: 'Entering a room unnoticed, then striking first.',
  lore: 'Reading what else a piece of gear does, and knowing your enemy.',
};

/** The odds of each difficulty of task made for the character's own level. */
function odds(world: World, state: GameState, skill: SkillId): [string, string][] {
  const { character } = state;
  return (Object.keys(DIFFICULTY) as (keyof typeof DIFFICULTY)[]).map((difficulty) => [
    `${difficulty[0]!.toUpperCase()}${difficulty.slice(1)} task (${signed(DIFFICULTY[difficulty])})`,
    pct(taskChance(world, character, skill, difficulty, character.level)),
  ]);
}

export function skillHelp(world: World, state: GameState, skill: SkillId): SkillHelp {
  const { character } = state;
  const parts = ratingParts(world, character, skill);
  const trained = (character.training as Partial<Record<SkillId, number>> | undefined)?.[skill] ?? 0;
  const attribute = ATTRIBUTE_LABELS[SKILL_ATTRIBUTES[skill]];
  const rating: [string, string][] = [
    [`Rating: ${parts.base} + ${parts.stat} ${attribute} + ${parts.points} trained${parts.gear ? ` ${signed(parts.gear)} gear` : ''}`, `${Math.round(skillRating(world, character, skill))} of ${RATING_MOST}`],
    [`Points (${POINT_PERCENT}% each)`, `${trained} of ${POINTS_MOST}`],
  ];
  const checked = [
    ...odds(world, state, skill),
    ['Each level the task is above you', `−${LEVEL_PERCENT}%`] as [string, string],
    ['Limits, and the extremes', '5–95%; lowest 5 rolls are a critical success, highest 5 a critical failure'] as [string, string],
  ];
  const hurt = (kind: 'fall' | 'trap') => `${harmFrom(kind, character.level)} health at your level`;
  const locked: [string, string] = ['Status', skillRanks(character, skill) ? 'Trained' : 'Locked until you put a point in'];
  const own: Partial<Record<SkillId, [string, string][]>> = {
    athletics: [...checked, ['A fall costs', hurt('fall')]],
    lockpicking: checked,
    perception: checked,
    disarm: [...checked, ['A sprung trap costs', hurt('trap')]],
    stealth: [
      ...Object.entries(ALERTNESS).map(
        ([watcher, difficulty]): [string, string] => [`Slip past a ${watcher} foe of your level`, pct(taskChance(world, character, 'stealth', difficulty, character.level))],
      ),
      ['Several watchers', 'You roll once, at the worst of their odds'],
      ['Opening blow from unseen', `×${tenth(1.5 + skillModifier(world, character, 'stealth') * 0.005)} damage, critical chance +25%`],
      ['Heavy armour', 'No stealth at all'],
    ],
    lore: [
      ...[0, 1, 2].map((index): [string, string] => [
        `${['First', 'Second', 'Third'][index]} extra is readable on gear up to level`,
        `${Math.max(0, Math.round(skillRating(world, character, 'lore') - loreForTrait({ level: 0 }, index)))}`,
      ]),
      ['Recognising a foe’s skills (your level)', pct(taskChance(world, character, 'lore', 'average', character.level))],
      ['Paying a shopkeeper to identify', 'Shows every extra, for good'],
    ],
    haggling: [
      ['Off what you pay, on what you get', `${haggled(state)}% (2% a point, 20% at most)`],
      ['A 100 CR price becomes', `${Math.round(100 - haggled(state))} CR`],
      ['Selling something worth 100 CR', `${Math.round(100 + haggled(state))} CR`],
    ],
    firstaid: [
      locked,
      ['One bandage restores', `${pct(bandagePercent(world, character))} = ${Math.round((character.hp.max * bandagePercent(world, character)) / 100)} of ${character.hp.max} health`],
      ['Formula', '20% + half your First Aid bonus, 50% at most'],
      ['Wait between bandages', `${AID_REST} beats, never in a fight`],
    ],
    tracking: [locked, ['Shows', 'The way to the nearest creature of that name in this area'], ['Range', 'Up to 12 rooms'], ['Check', 'Tracking, average difficulty, against the creature\u2019s level']],
    meditation: [
      ['Spirit per beat', `${pct(meditatePercent(world, character))} = ${tenth((maxSpirit(character) * meditatePercent(world, character)) / 100)} of ${Math.round(maxSpirit(character))}`],
      ['Formula', '8% + a quarter of your Meditation bonus'],
      ['Ends when', 'You move, act or are attacked'],
    ],
  };
  return { about: ABOUT[skill] ?? SKILL_LABELS[skill], numbers: [...rating, ...(own[skill] ?? checked)] };
}

/** One operation of a combat skill, in the character's own figures. */
function opNumbers(world: World, state: GameState, op: ArtOp): [string, string][] {
  const { character } = state;
  if (op.op === 'strike') {
    const [low, high] = playerDamage(world, state);
    const bonus = 1 + combatNumbers(world, state).bonus / 100;
    const extra = op.perStat ? attributeValue(world, character, op.perStat[0]) * op.perStat[1] : 0;
    const hit = (value: number) => Math.round((value * op.share + extra) * bonus);
    return [
      [
        `Damage${op.hits ? ` (each of ${op.hits} blows)` : ''}: ${Math.round(op.share * 100)}% of a weapon blow${op.perStat ? ` + ${op.perStat[1]} × ${ATTRIBUTE_LABELS[op.perStat[0]]}` : ''}`,
        `${hit(low)}–${hit(high)} before armour; critical doubles, as often as a plain blow`,
      ],
      ...(op.accuracy ? [['Accuracy', `+${op.accuracy}% to hit`] as [string, string]] : []),
      ...(op.armour ? [['Armour ignored', pct(op.armour * 100)] as [string, string]] : []),
    ];
  }
  if (op.op === 'contest') {
    const mine = attributeValue(world, character, op.stat);
    return [
      [`Your ${ATTRIBUTE_LABELS[op.stat]} ${mine} against theirs`, `${contestChance(mine, mine, op.bonus)}% if equal, ±2% a point (10–90%)`],
      ...op.then.flatMap((each) => opNumbers(world, state, each)),
      ...(op.otherwise ?? []).flatMap((each) => opNumbers(world, state, each).map(([label, value]): [string, string] => [`If it fails: ${label}`, value])),
    ];
  }
  if (op.op === 'apply' && op.effect === 'ward') return [['Ward on you', `${Math.round(character.hp.max * 0.1)} (10% of your health)`]];
  if (op.op === 'apply') return [[`${op.chance ? `${op.chance}% chance of` : 'Applies'} ${op.effect}`, `${op.beats} beat${op.beats === 1 ? '' : 's'}`]];
  if (op.op === 'push') return [['Pushes', `${op.squares} square${op.squares === 1 ? '' : 's'}${op.wallStaggers ? '; a wall or body staggers' : ''}`]];
  if (op.op === 'evade') return [['Foes’ chance to hit you', `−${op.percent}%, always`]];
  if (op.op === 'parry') {
    const agility = attributeValue(world, character, 'agility');
    return [
      ['Chance to turn each blow from beside you', `${Math.round(contestChance(agility, agility) * op.share)}% if Agility is equal (${Math.round(10 * op.share)}–${Math.round(90 * op.share)}%)`],
      ...(op.riposte ? [['Riposte', 'Each blow turned is answered with one of yours'] as [string, string]] : []),
    ];
  }
  if (op.op === 'brace') return [['Damage blocked', `${op.block}% for ${op.rooted} beat, and you cannot move`]];
  return [['Off each hand’s chance to hit', `−${op.penalty}%`]];
}

/** A combat skill at the rank held, or the first rank if not learnt. */
export function artHelp(world: World, state: GameState, id: ArtId): SkillHelp {
  const art = ARTS[id] as (typeof ARTS)[ArtId] & { needs?: { damageType?: string; shield?: true; range?: 'close' }; passive?: true; vocal?: true };
  const held = state.character.arts?.[id] ?? 0;
  const tier = art.tiers[Math.max(0, Math.min(2, held - 1))]!;
  const needs = [art.needs?.damageType && `a ${art.needs.damageType} weapon`, art.needs?.shield && 'a shield', art.needs?.range && 'a close weapon'].filter(Boolean);
  return {
    about: `${tier.says}${held ? '' : ' (Not learnt: these are rank 1 figures.)'}`,
    numbers: [
      ['Cost and wait', art.passive ? 'Always on' : `${tier.spirit} spirit, ${art.wait} beat${art.wait === 1 ? '' : 's'} between uses`],
      ...(needs.length ? [['Needs', needs.join(', ')] as [string, string]] : []),
      ...(art.vocal ? [['Shouted', 'Cannot be used while silenced'] as [string, string]] : []),
      ...tier.does.flatMap((op) => opNumbers(world, state, op)),
      ...art.tiers.map((each, index): [string, string] => [`Rank ${index + 1}${index + 1 === held ? ' (yours)' : ''}`, each.says]),
    ],
  };
}
