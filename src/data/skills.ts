import type { AttributeId, MobSkill, SkillId } from '../models/types';

/**
 * Every skill in the game: the six that are checked, what monsters do in place
 * of a plain blow, and what the royal cards give the player.
 */

/* ------------------------------------------------------------------ checks */

export const SKILLS: SkillId[] = [
  'athletics',
  'lockpicking',
  'perception',
  'stealth',
  'lore',
  'disarm',
  'haggling',
  'firstaid',
  'tracking',
  'meditation',
  'combat',
];

/** Each skill leans on one attribute. */
export const SKILL_ATTRIBUTES: Record<SkillId, AttributeId> = {
  athletics: 'might',
  lockpicking: 'precision',
  perception: 'wits',
  stealth: 'agility',
  lore: 'wits',
  disarm: 'precision',
  haggling: 'wits',
  firstaid: 'resolve',
  tracking: 'wits',
  meditation: 'resolve',
  combat: 'precision',
};

export const SKILL_LABELS: Record<SkillId, string> = {
  athletics: 'Athletics',
  lockpicking: 'Lockpicking',
  perception: 'Perception',
  stealth: 'Stealth',
  lore: 'Lore',
  disarm: 'Disarm',
  haggling: 'Haggling',
  firstaid: 'First Aid',
  tracking: 'Tracking',
  meditation: 'Meditation',
  combat: 'Combat',
};

export const SKILL_SOURCE = 'A rating is 15, your stat, 2 for each skill point, and what you wear. The task adds its difficulty.';

/* ---------------------------------------------------------------- monsters */

const MONSTER_SKILLS = {
  'Swinging Arm': { cost: 12, every: 4, power: 1.4 },
  'Wing Buffet': { cost: 12, every: 3, power: 1.3 },
  'Vinegar Spray': { cost: 14, every: 4, power: 1.4 },
  'Worrying Bite': { cost: 14, every: 4, power: 1.5 },
  Gnaw: { cost: 10, every: 3, power: 1.3 },
  'Husking Jaws': { cost: 14, every: 4, power: 1.5 },
  'Rusted Cleave': { cost: 14, every: 3, power: 1.5 },
  'Dead Weight': { cost: 18, every: 4, power: 1.8 },
  'Carrion Bite': { cost: 18, every: 3, power: 1, heals: 0.5 },
  Frenzy: { cost: 22, every: 5, power: 1.8 },
  Pounce: { cost: 14, every: 3, power: 1.2, aim: 20 },
  'Starved Bite': { cost: 14, every: 3, power: 1, heals: 0.75 },
  Ambush: { cost: 18, every: 4, power: 1.6, aim: 20 },
  'Venom Bite': { cost: 22, every: 5, power: 2 },
  'Crushing Legs': { cost: 14, every: 3, power: 1.2, aim: 20 },
  'Drink Deep': { cost: 22, every: 7, power: 1, heals: 1 },
  // Haon-Dor to the deep city.
  'Antler Charge': { cost: 18, every: 4, power: 1.8 },
  'Black Arrow': { cost: 14, every: 3, power: 1.3, aim: 15 },
  'Marching Beat': { cost: 12, every: 2, power: 1.2 },
  'Riding Cut': { cost: 16, every: 3, power: 1.5, aim: 10 },
  'Piercing Gaze': { cost: 18, every: 4, power: 1.4, aim: 25 },
  'Scalding Pipe': { cost: 22, every: 5, power: 2 },
  'Hurled Rock': { cost: 20, every: 4, power: 1.9 },
  // For imported areas.
  Strike: { cost: 14, every: 3, power: 1.4 },
  'Heavy Bash': { cost: 16, every: 3, power: 1.5 },
  'Savage Bite': { cost: 14, every: 3, power: 1.4, heals: 0.3 },
  'Cinder Bolt': { cost: 20, every: 4, power: 1.8 },
  'Venomous Strike': { cost: 16, every: 4, power: 1.5 },
} satisfies Record<string, Omit<MobSkill, 'name'>>;

export type MobSkillName = keyof typeof MONSTER_SKILLS;

export function mobSkill(name: MobSkillName): MobSkill {
  return { name, ...MONSTER_SKILLS[name] };
}

/* ------------------------------------------------------------- royal cards */

/**
 * What the royal cards do in a fight: for each card, one skill that is always on and
 * two the player uses. From level 5 each card also takes one of two Aspects, which change
 * both. Costs and powers are from docs/deck-of-fate. What the notes hang on a system this
 * game lacks, such as traps or worn gear, is turned into something it has.
 */
export type FoeTag =
  | 'bleed'
  | 'burn'
  | 'chill'
  | 'sunder'
  | 'marked'
  | 'scorch'
  | 'rooted'
  | 'prone'
  /** Moves half as far. */
  | 'slowed'
  | 'silenced'
  | 'tethered'
  | 'blind'
  | 'confused'
  /** Not shown: Bleed does more to it. */
  | 'scythed';

type Tags = Partial<Record<FoeTag, number>>;

export interface ActiveSkill {
  name: string;
  level: number;
  cost: number;
  /** Beats before it can be used again. */
  wait: number;
  /** Added to a plain blow, as a share of it, through `SKILL_SHARE`. */
  power: number;
  does: string;
  /** States put on what it hits, with how many beats they last. */
  foe?: Tags;
  /** Does more to a foe already in one of these states. */
  better?: { when: FoeTag[]; times: number };
  /** Strikes everything fighting the player. */
  all?: boolean;
  /** A shield, and healing, as a share of a plain blow. */
  ward?: number;
  heal?: number;
  /** Beats of taking less damage. */
  bolster?: number;
  vengeance?: number;
  /** The next blow at the player misses. */
  dodge?: boolean;
  /** Share of damage taken that is thrown back for the next beat. */
  reflect?: number;
  /** Spends every Burn on the foe for extra damage. */
  detonate?: boolean;
  /** Stays for the next three beats, harming or healing on each. */
  lingers?: 'harm' | 'heal';
  /** Whom it shields, heals or steadies when no name is given. Without this, only the player. */
  aids?: 'group' | 'worst';

  // The rest come from Aspects. Shares are of a plain blow, whole, not through `SKILL_SHARE`.
  extra?: number;
  /** States for the one aimed at, and for every foe in the fight. */
  target?: Tags;
  everyone?: Tags;
  /** A second stack of these. */
  more?: FoeTag[];
  /** Takes every stack of a state for extra damage. */
  spend?: { tag: FoeTag; each: number };
  crit?: { when: FoeTag; percent: number };
  /** At `PROMOTE_AT` stacks of one state, gives another. */
  promote?: { from: FoeTag; to: Tags };
  /** States for a foe already in one. */
  kindle?: { when: FoeTag; give: Tags };
  restore?: { when: FoeTag[]; spirit: number };
  splash?: { tag: FoeTag; share: number };
  /** For `GUARD_BEATS`, this share of the damage done to a friend comes to the player. */
  guard?: number;
  /** Heals whoever is worst hurt. */
  worst?: number;
  /** Share of the healing that others in the group get too. */
  share?: number;
  /** The ward and the bolster go to the group too. */
  group?: boolean;
  shroudBelow?: number;
  /** A shield, if two or more foes are fighting. */
  crowdWard?: number;
  slip?: number;
  aside?: { quick?: boolean };
  brace?: { sunder?: boolean; cash?: boolean };
  /** Costs nothing with this much Vengeance. */
  freeAt?: number;
  /** Vengeance for each foe hit. */
  perHit?: number;
  /** With this much Vengeance, silences every foe. */
  hush?: number;
  /** On each of the next beats, to foes in a state or to all. Wards and spirit go to the group too. */
  each?: { beats: number; when?: FoeTag; harm?: number; give?: Tags; last?: Tags; ward?: number; spirit?: number };
}

/** A choice for a whole card: what it does to each of the two skills. */
export interface Aspect {
  name: string;
  does: [string, string];
  mods: [Partial<ActiveSkill>, Partial<ActiveSkill>];
}

/**
 * What most of a card is for. The owner's rule is six of offence, three of support and three of defence.
 * The king of clubs, the queen of hearts and the jack of spades are all of one; the rest are mixed.
 */
export type CardRole = 'offence' | 'support' | 'defence';

export interface RoyalKit {
  role: CardRole;
  passive: string;
  skills: [ActiveSkill, ActiveSkill];
  /** One more, which no Aspect changes. Not from the notes: the owner asked for it. */
  third?: ActiveSkill;
  aspects: [Aspect, Aspect];
}

export const ROYAL_KITS: Record<string, RoyalKit> = {
  'king of spades': {
    role: 'offence',
    passive: 'Your critical hits make a foe bleed.',
    skills: [
      { name: 'Sever', level: 1, cost: 12, wait: 0, power: 0.9, better: { when: ['bleed', 'chill'], times: 1.25 }, does: 'A hard cut, a quarter harder against a bleeding or chilled foe.' },
      { name: 'Gale Cleave', level: 5, cost: 22, wait: 6, power: 1.05, all: true, foe: { chill: 3 }, does: 'Strikes every foe fighting you and chills them, so they hit you less often.' },
    ],
    aspects: [
      {
        name: 'Aspect of the Razor',
        does: [
          'Sever spends all Bleed on the foe. Each stack adds 22% of a plain blow.',
          'Gale Cleave also makes your target bleed.',
        ],
        mods: [{ spend: { tag: 'bleed', each: 0.22 } }, { target: { bleed: 3 } }],
      },
      {
        name: 'Aspect of the North Wind',
        does: [
          'Sever is 10% more likely to be critical against a chilled foe.',
          'Gale Cleave gives two stacks of Chill, not one.',
        ],
        mods: [{ crit: { when: 'chill', percent: 10 } }, { more: ['chill'] }],
      },
    ],
  },
  'queen of spades': {
    role: 'defence',
    passive: 'On one beat in ten, every foe loses its swing.',
    skills: [
      { name: 'Frost Lash', level: 1, cost: 14, wait: 1, power: 0.8, foe: { chill: 3 }, does: 'Chills a foe, so it hits you less often. One already chilled is also silenced for two beats.' },
      { name: 'Rime Squall', level: 5, cost: 24, wait: 7, power: 0.35, all: true, lingers: 'harm', foe: { chill: 4 }, does: 'A storm that chills every foe fighting you and hurts them for three beats.' },
    ],
    aspects: [
      {
        name: 'Aspect of Stillness',
        does: [
          'Frost Lash also blinds the foe for two beats.',
          'Rime Squall blinds every foe on its third beat.',
        ],
        mods: [{ foe: { blind: 1 } }, { each: { beats: 3, last: { blind: 0 } } }],
      },
      {
        name: 'Aspect of the Scythe',
        does: [
          'A foe hit by Frost Lash takes 15% more from Bleed while the cold lasts.',
          'Each beat of Rime Squall hurts a bleeding foe by 15% of a plain blow more.',
        ],
        mods: [{ foe: { scythed: 3 } }, { each: { beats: 3, when: 'bleed', harm: 0.15 } }],
      },
    ],
  },
  'jack of spades': {
    role: 'defence',
    passive: 'Foes are 5% less likely to hit you.',
    skills: [
      { name: 'Shadow Lunge', level: 1, cost: 14, wait: 7, power: 0.8, dodge: true, does: 'Strikes from behind and leaves you Shrouded, so the next blow at you misses.' },
      { name: 'Riposte', level: 5, cost: 18, wait: 10, power: 0.65, dodge: true, foe: { chill: 4 }, does: 'Turns the next blow aside and chills the foe, so it hits less often.' },
    ],
    aspects: [
      {
        name: 'Aspect of the Duelist',
        does: [
          'Shadow Lunge also leaves you Bolstered for two beats.',
          'Riposte also leaves you Bolstered for three beats.',
        ],
        mods: [{ bolster: 2 }, { bolster: 3 }],
      },
      {
        name: 'Aspect of the Zephyr',
        does: [
          'For three beats after Shadow Lunge, you are 25% more likely to get away when you flee.',
          'When Riposte turns a blow aside, your next skill is ready a beat sooner.',
        ],
        mods: [{ slip: 3 }, { aside: { quick: true } }],
      },
    ],
  },
  'king of hearts': {
    role: 'support',
    passive: 'Your healing and shields are 15% stronger.',
    skills: [
      { name: 'Tide Surge', level: 1, cost: 14, wait: 0, power: 0.85, bolster: 2, aids: 'group', does: 'A blow of water that leaves you and your group here Bolstered for two beats. You get 75% of it yourself.' },
      { name: 'Sympathetic Lance', level: 5, cost: 22, wait: 6, power: 1.1, better: { when: ['tethered'], times: 1.35 }, heal: 0.4, aids: 'worst', does: 'A heavy blow, a third harder against a tethered foe. It heals whoever is worst hurt, you or one of your group here. You get 75% of it yourself.' },
    ],
    aspects: [
      {
        name: 'Aspect of the Chalice',
        does: [
          'Tide Surge heals whoever is worst hurt, you or one of your group here, by 45% of a plain blow. You get 75% of it yourself.',
          'Sympathetic Lance also heals each of your group here by half as much.',
        ],
        mods: [{ worst: 0.45 }, { share: 0.5 }],
      },
      {
        name: 'Aspect of the Blood-Tide',
        does: [
          'Tide Surge also tethers the foe.',
          'Sympathetic Lance does 30% of its damage to every other tethered foe.',
        ],
        mods: [{ foe: { tethered: 3 } }, { splash: { tag: 'tethered', share: 0.3 } }],
      },
    ],
  },
  'queen of hearts': {
    role: 'support',
    passive: 'Your healing is 10% stronger, and you regain 2 more spirit a beat.',
    skills: [
      { name: 'Soul Tether', level: 1, cost: 14, wait: 1, power: 0.75, guard: 0.3, aids: 'worst', does: 'A blow, and you share the pain of a friend: the one you name, or whoever else in your group here is worst hurt. For four beats you take 30% of the damage done to them. It never takes your last point of health. Alone, you get a small Ward.' },
      { name: 'Spring of Grace', level: 5, cost: 24, wait: 7, power: 0.35, lingers: 'heal', aids: 'group', does: 'A blow, and a spring that heals you and your group here for three beats. You get 75% of it yourself.' },
    ],
    aspects: [
      {
        name: 'Aspect of Empathy',
        does: [
          'Soul Tether gives you and your group here a Ward of 25% of a plain blow. You get 75% of it yourself.',
          'Spring of Grace leaves you and your group here Bolstered for a beat, you at 75%.',
        ],
        mods: [{ ward: 0.25, group: true }, { bolster: 1, group: true }],
      },
      {
        name: 'Aspect of Mercy',
        does: [
          'With Soul Tether you take 45% of the damage done to your friend, not 30%.',
          'Each beat of Spring of Grace heals by 50% of a plain blow, not 35%.',
        ],
        mods: [{ guard: 0.45 }, { power: 0.5 }],
      },
    ],
  },
  'jack of hearts': {
    role: 'support',
    passive: 'Your skills cost 15% less spirit.',
    skills: [
      { name: 'Riptide Ward', level: 1, cost: 14, wait: 1, power: 0.75, ward: 0.55, aids: 'worst', does: 'A blow, and a Ward that soaks up damage for whoever is worst hurt, you or one of your group here. You get 75% of it yourself.' },
      { name: 'Undertow', level: 5, cost: 18, wait: 6, power: 0.5, dodge: true, does: 'Drags the foe off balance and leaves you Shrouded, so the next blow at you misses.' },
    ],
    third: { name: 'Mending Tide', level: 1, cost: 14, wait: 1, power: 0, worst: 0.9, aids: 'worst', does: 'A blow, and healing for whoever is worst hurt, you or one of your group here. You get 75% of it yourself.' },
    aspects: [
      {
        name: 'Aspect of Mist',
        does: [
          'Used below half health, Riptide Ward also leaves you Shrouded.',
          'Undertow leaves you and your group here Bolstered for a beat, you at 75%.',
        ],
        mods: [{ shroudBelow: 0.5 }, { bolster: 1, group: true }],
      },
      {
        name: 'Aspect of Rebound',
        does: [
          'Riptide Ward hits for 15% of a plain blow more, and chills the foe.',
          'Undertow hits for 75% of a plain blow more, and blinds the foe for a beat.',
        ],
        mods: [{ extra: 0.15, foe: { chill: 3 } }, { extra: 0.75, foe: { blind: 0 } }],
      },
    ],
  },
  'king of diamonds': {
    role: 'offence',
    passive: 'A hit on a Sundered or Marked foe is 15% more likely to be critical.',
    skills: [
      { name: 'Crushing Blow', level: 1, cost: 12, wait: 0, power: 0.9, foe: { sunder: 3 }, does: 'Sunders a foe, so it takes more damage.' },
      { name: 'Pinpoint Spike', level: 5, cost: 22, wait: 6, power: 1.05, foe: { marked: 4 }, bolster: 2, does: 'A heavy blow that marks a foe, so it takes more damage. It leaves you Bolstered for two beats.' },
    ],
    aspects: [
      {
        name: 'Aspect of the Anvil',
        does: [
          'Crushing Blow does 35% more to a foe that is Prone or Rooted.',
          'Pinpoint Spike also gives a stack of Sunder.',
        ],
        mods: [{ better: { when: ['prone', 'rooted'], times: 1.35 } }, { foe: { sunder: 3 } }],
      },
      {
        name: 'Aspect of the Appraiser',
        does: [
          'Crushing Blow marks a foe that already has three stacks of Sunder.',
          'A foe you kill while it is Marked gives you back 15 spirit.',
        ],
        mods: [{ promote: { from: 'sunder', to: { marked: 4 } } }, {}],
      },
    ],
  },
  'queen of diamonds': {
    role: 'defence',
    passive: 'You take 8% less damage.',
    skills: [
      { name: 'Spire Thrust', level: 1, cost: 14, wait: 1, power: 0.8, foe: { rooted: 2 }, does: 'Roots a foe, so it hits you less often and is easier to flee.' },
      { name: 'Obsidian Sanctum', level: 5, cost: 24, wait: 7, power: 0.25, bolster: 4, aids: 'group', does: 'Raises black stone around you. You are Bolstered for four beats, and your group here half as much.' },
    ],
    aspects: [
      {
        name: 'Aspect of the Quarry',
        does: [
          'A foe that is Rooted gains a stack of Sunder each beat.',
          'Obsidian Sanctum roots the foe, and harms every rooted foe by 15% of a plain blow on each of its four beats.',
        ],
        mods: [{}, { foe: { rooted: 2 }, each: { beats: 4, when: 'rooted', harm: 0.15 } }],
      },
      {
        name: 'Aspect of the Vault',
        does: [
          'Spire Thrust gives you a Ward of 35% of a plain blow.',
          'Obsidian Sanctum gives you 4 spirit on each of its four beats, and each of your group here 2.',
        ],
        mods: [{ ward: 0.35 }, { each: { beats: 4, spirit: 4 } }],
      },
    ],
  },
  'jack of diamonds': {
    role: 'offence',
    passive: 'You take 5% less damage.',
    skills: [
      { name: 'Shrapnel Snare', level: 1, cost: 14, wait: 1, power: 0.8, foe: { sunder: 3 }, does: 'Sunders a foe, so it takes more damage.' },
      { name: 'Brace Impact', level: 5, cost: 18, wait: 6, power: 1, reflect: 0.75, vengeance: 1, does: 'A hard blow from behind your guard. A foe that hits you this beat takes three quarters of the damage back. Gives you Vengeance.' },
    ],
    aspects: [
      {
        name: 'Aspect of Sabotage',
        does: [
          'Shrapnel Snare also silences the foe for a beat.',
          'A foe that hits you while you are braced gains a stack of Sunder.',
        ],
        mods: [{ foe: { silenced: 0 } }, { brace: { sunder: true } }],
      },
      {
        name: 'Aspect of the Broker',
        does: [
          'Shrapnel Snare gives back 6 spirit if the foe is already Sundered or Marked.',
          'When the brace ends, all your Vengeance turns into spirit, 8 for each stack.',
        ],
        mods: [{ restore: { when: ['sunder', 'marked'], spirit: 6 } }, { brace: { cash: true } }],
      },
    ],
  },
  'king of clubs': {
    role: 'offence',
    passive: 'Each Vengeance adds 7% to your damage, not 3%.',
    skills: [
      { name: 'Cinder Smash', level: 1, cost: 12, wait: 0, power: 0.9, foe: { burn: 3 }, does: 'Sets a foe burning. Below 70% health it also gives you Vengeance.' },
      { name: 'Pyre Detonation', level: 5, cost: 22, wait: 6, power: 0.45, all: true, detonate: true, does: 'Strikes every foe fighting you and blows up any Burn on them.' },
    ],
    aspects: [
      {
        name: 'Aspect of the Pyre',
        does: [
          'Cinder Smash scorches a foe that already has three stacks of Burn.',
          'Pyre Detonation scorches every foe it hits.',
        ],
        mods: [{ promote: { from: 'burn', to: { scorch: 3 } } }, { foe: { scorch: 3 } }],
      },
      {
        name: 'Aspect of the Berserker',
        does: [
          'Cinder Smash costs no spirit while you have four or more Vengeance.',
          'Pyre Detonation gives you Vengeance for each foe it hits.',
        ],
        mods: [{ freeAt: 4 }, { perHit: 1 }],
      },
    ],
  },
  'queen of clubs': {
    role: 'offence',
    passive: 'Foes that hit you take 10% of the damage back.',
    skills: [
      { name: 'Searing Brand', level: 1, cost: 14, wait: 1, power: 0.8, foe: { scorch: 3 }, does: 'Scorches a foe, so it takes more damage and cannot heal.' },
      { name: 'Blazing Ring', level: 5, cost: 24, wait: 7, power: 0.35, all: true, lingers: 'harm', foe: { burn: 3 }, does: 'A ring of fire that burns every foe fighting you for three beats.' },
    ],
    aspects: [
      {
        name: 'Aspect of the Hearth',
        does: [
          'Searing Brand gives back 8 spirit if the foe is already Scorched.',
          'Each beat of Blazing Ring gives you a Ward of 20% of a plain blow, and each of your group here half of that.',
        ],
        mods: [{ restore: { when: ['scorch'], spirit: 8 } }, { each: { beats: 3, ward: 0.2 } }],
      },
      {
        name: 'Aspect of Cinders',
        does: [
          'Searing Brand also gives Burn to a foe that is already Scorched.',
          'Each beat of Blazing Ring gives every scorched foe another stack of Burn.',
        ],
        mods: [{ kindle: { when: 'scorch', give: { burn: 3 } } }, { each: { beats: 3, when: 'scorch', give: { burn: 3 } } }],
      },
    ],
  },
  'jack of clubs': {
    role: 'offence',
    passive: 'You start each fight with one Vengeance, and a kill gives 15 spirit.',
    skills: [
      { name: 'Meteor Charge', level: 1, cost: 14, wait: 2, power: 1.4, foe: { prone: 1 }, does: 'A crashing blow that knocks a foe down, so it loses its next swing.' },
      { name: 'Roar of Defiance', level: 5, cost: 18, wait: 6, power: 0.5, bolster: 3, aids: 'group', vengeance: 2, does: 'You gain two Vengeance and are Bolstered for three beats. Your group here is Bolstered half as much.' },
    ],
    aspects: [
      {
        name: 'Aspect of the Vanguard',
        does: [
          'Meteor Charge leaves a trail of fire: every foe fighting you gains a stack of Burn.',
          'If two or more foes are fighting you, Roar of Defiance gives you a Ward of 40% of a plain blow, and each of your group here half of that.',
        ],
        mods: [{ everyone: { burn: 3 } }, { crowdWard: 0.4 }],
      },
      {
        name: 'Aspect of the Lion',
        does: [
          'Meteor Charge also gives you Vengeance when it hits.',
          'With three or more Vengeance, Roar of Defiance silences every foe fighting you for a beat.',
        ],
        mods: [{ perHit: 1 }, { hush: 3 }],
      },
    ],
  },
};

/** The owner's rule: hearts help others in full, and the player who holds them by this share. */
export const OWN_HEARTS = 0.75;
const heartSkills = new Set(
  Object.entries(ROYAL_KITS)
    .filter(([card]) => card.endsWith('hearts'))
    .flatMap(([, kit]) => [...kit.skills, kit.third].map((skill) => skill?.name)),
);
export const isHeart = (skill: ActiveSkill) => heartSkills.has(skill.name);
/** Other suits help the one who holds them in full, and what they share reaches others by this much. */
export const OTHERS_SHARE = 0.5;
/** From here up, a skill of any suit helps everyone alike. None of them are built yet. */
export const HIGH_LEVEL = 25;
/** How much of a skill's help its user gets, and how much each friend. */
export function sharesOf(skill: ActiveSkill): { own: number; share: number } {
  if (skill.level >= HIGH_LEVEL) return { own: 1, share: 1 };
  return isHeart(skill) ? { own: OWN_HEARTS, share: 1 } : { own: 1, share: OTHERS_SHARE };
}

export const ACTIVE_SKILLS = Object.values(ROYAL_KITS).flatMap((kit) => [...kit.skills, ...(kit.third ? [kit.third] : [])]);
