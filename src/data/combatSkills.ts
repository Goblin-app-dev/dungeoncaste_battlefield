import type { EffectId } from '../engine/effects';

/**
 * The 13 combat skills of the rework, three tiers each, as data for one resolver to read.
 * Costs and waits are the draft's. The damage shares, chances and contest bonuses it leaves
 * unnamed are first figures, to be tuned from the balance simulations.
 */

export type ArtStat = 'might' | 'agility';

export type ArtOp =
  /** `share` of a plain blow, plus `perStat` of the named stat. */
  | {
      op: 'strike';
      share: number;
      perStat?: [ArtStat, number];
      hits?: number;
      accuracy?: number;
      armour?: number;
      shield?: number;
      ward?: number;
    }
  | { op: 'apply'; effect: EffectId; beats: number; chance?: number; to?: 'self' }
  /** Attacker's stat against the target's; what follows happens only if the attacker wins. */
  | { op: 'contest'; stat: ArtStat; bonus: number; then: ArtOp[]; otherwise?: ArtOp[] }
  | { op: 'push'; squares: number; wallStaggers?: boolean }
  /** Passive: percent off every foe's chance to hit you. */
  | { op: 'evade'; percent: number }
  /** Passive: share of an even Agility contest at which a blow from beside you is turned. */
  | { op: 'parry'; share: number; riposte?: boolean }
  | { op: 'brace'; block: number; rooted: number }
  /** Passive: what is taken off both hands' chance to hit. */
  | { op: 'twoHands'; penalty: number };

export interface ArtTier {
  spirit: number;
  does: ArtOp[];
  /** What the player is told the tier does. */
  says: string;
}

export interface Art {
  name: string;
  group: 'damage' | 'control' | 'defence';
  /** Beats before it can be used again. */
  wait: number;
  vocal?: true;
  passive?: true;
  needs?: { damageType?: 'slashing' | 'piercing'; shield?: true; range?: 'close' };
  target: 'self' | 'one' | 'two' | 'around';
  tiers: [ArtTier, ArtTier, ArtTier];
}

const tier = (spirit: number, says: string, ...does: ArtOp[]): ArtTier => ({ spirit, says, does });
const strike = (share: number, more: Omit<Extract<ArtOp, { op: 'strike' }>, 'op' | 'share'> = {}): ArtOp => ({
  op: 'strike',
  share,
  ...more,
});
const put = (effect: EffectId, beats: number, chance?: number): ArtOp => ({
  op: 'apply',
  effect,
  beats,
  ...(chance === undefined ? {} : { chance }),
});

export const ARTS = {
  kick: {
    name: 'Kick', group: 'damage', wait: 2, target: 'one',
    tiers: [
      tier(5, 'A hard kick that grows with Might.', strike(0.6, { perStat: ['might', 0.3] })),
      tier(5, 'Might counts for more.', strike(0.6, { perStat: ['might', 0.45] })),
      tier(6, 'Heavier still, and may knock them back.', strike(0.7, { perStat: ['might', 0.55] }), {
        op: 'contest', stat: 'might', bonus: 0, then: [{ op: 'push', squares: 1 }],
      }),
    ],
  },
  boxing: {
    name: 'Boxing', group: 'damage', wait: 2, target: 'one',
    tiers: [
      tier(7, 'Two quick, surer blows.', strike(0.35, { hits: 2, accuracy: 15 })),
      tier(7, 'Harder, and may knock them out.', strike(0.45, { hits: 2, accuracy: 15 }), put('unconscious', 1, 8)),
      tier(8, 'Harder again, and likelier to knock them out.', strike(0.55, { hits: 2, accuracy: 15 }), put('unconscious', 1, 15)),
    ],
  },
  cleave: {
    name: 'Cleave', group: 'damage', wait: 3, target: 'one', needs: { damageType: 'slashing' },
    tiers: [
      tier(12, 'Cuts through half a shield or ward.', strike(1.2, { shield: 0.5, ward: 0.5 })),
      tier(13, 'Through all of a shield and half a ward.', strike(1.2, { shield: 1, ward: 0.5 })),
      tier(15, 'Through any shield or ward.', strike(1.3, { shield: 1, ward: 1 })),
    ],
  },
  dualWield: {
    name: 'Dual Wield', group: 'damage', wait: 0, passive: true, target: 'self',
    tiers: [
      tier(0, 'A blade in each hand, each much less sure.', { op: 'twoHands', penalty: 25 }),
      tier(0, 'Each hand surer.', { op: 'twoHands', penalty: 10 }),
      tier(0, 'Both hands nearly as sure as one.', { op: 'twoHands', penalty: 5 }),
    ],
  },
  pierce: {
    name: 'Pierce', group: 'damage', wait: 3, target: 'one', needs: { damageType: 'piercing' },
    tiers: [
      tier(12, 'Goes through armour.', strike(1.1, { armour: 1 })),
      tier(13, 'Through armour and shield.', strike(1.1, { armour: 1, shield: 1 })),
      tier(15, 'And leaves them bleeding.', strike(1.1, { armour: 1, shield: 1 }), put('bleed', 3)),
    ],
  },
  bash: {
    name: 'Bash', group: 'control', wait: 4, target: 'one',
    tiers: [
      tier(11, 'Might against Might to stagger.', { op: 'contest', stat: 'might', bonus: 0, then: [put('stagger', 1)] }),
      tier(11, 'Far likelier to stagger.', { op: 'contest', stat: 'might', bonus: 10, then: [put('stagger', 1)] }),
      tier(12, 'Likelier still, and it hurts.', { op: 'contest', stat: 'might', bonus: 20, then: [put('stagger', 1), strike(0.8)] }),
    ],
  },
  push: {
    name: 'Push', group: 'control', wait: 3, target: 'one',
    tiers: [
      tier(9, 'Shoves them a square.', { op: 'contest', stat: 'might', bonus: 0, then: [{ op: 'push', squares: 1 }] }),
      tier(9, 'Shoves them two.', { op: 'contest', stat: 'might', bonus: 0, then: [{ op: 'push', squares: 2 }] }),
      tier(10, 'Into a wall or a body, it staggers.', {
        op: 'contest', stat: 'might', bonus: 0, then: [{ op: 'push', squares: 2, wallStaggers: true }],
      }),
    ],
  },
  trip: {
    name: 'Trip', group: 'control', wait: 4, target: 'one',
    tiers: [
      tier(11, 'Agility against Agility to stagger.', { op: 'contest', stat: 'agility', bonus: 0, then: [put('stagger', 1)] }),
      tier(11, 'Likelier, and slows them if they keep their feet.', {
        op: 'contest', stat: 'agility', bonus: 10, then: [put('stagger', 1)], otherwise: [put('slow', 2)],
      }),
      tier(12, 'Staggers and marks them.', { op: 'contest', stat: 'agility', bonus: 20, then: [put('stagger', 1), put('marked', 3)] }),
    ],
  },
  sweep: {
    name: 'Sweep', group: 'control', wait: 4, target: 'around', needs: { range: 'close' },
    tiers: [
      tier(16, 'Strikes every foe next to you.', strike(0.7)),
      tier(16, 'And does it more surely.', strike(0.7, { accuracy: 15 })),
      tier(18, 'May stagger them.', strike(0.75, { accuracy: 15 }), put('stagger', 1, 10)),
    ],
  },
  taunt: {
    name: 'Taunt', group: 'control', wait: 4, vocal: true, target: 'one',
    tiers: [
      tier(8, 'Makes one foe come for you.', put('taunted', 2)),
      tier(9, 'Or two.', put('taunted', 2)),
      tier(11, 'Every foe near, and you brace for it.', put('taunted', 2), { op: 'apply', effect: 'ward', beats: 2, to: 'self' }),
    ],
  },
  parry: {
    name: 'Parry', group: 'defence', wait: 0, passive: true, target: 'self',
    tiers: [
      tier(0, 'May turn aside a blow from beside you.', { op: 'parry', share: 0.08 }),
      tier(0, 'Turns them more often.', { op: 'parry', share: 0.12 }),
      tier(0, 'Oftener still, and answers with a blow.', { op: 'parry', share: 0.14, riposte: true }),
    ],
  },
  dodge: {
    name: 'Dodge', group: 'defence', wait: 0, passive: true, target: 'self',
    tiers: [
      tier(0, 'Always a little harder to hit.', { op: 'evade', percent: 2 }),
      tier(0, 'Harder to hit.', { op: 'evade', percent: 4 }),
      tier(0, 'Much harder to hit.', { op: 'evade', percent: 6 }),
    ],
  },
  turtle: {
    name: 'Turtle', group: 'defence', wait: 4, target: 'self', needs: { shield: true },
    tiers: [
      tier(10, 'Behind your shield, rooted for a beat.', { op: 'brace', block: 15, rooted: 1 }),
      tier(10, 'Braced harder.', { op: 'brace', block: 25, rooted: 1 }),
      tier(11, 'A wall.', { op: 'brace', block: 40, rooted: 1 }),
    ],
  },
} satisfies Record<string, Art>;

export type ArtId = keyof typeof ARTS;
export const ART_IDS = Object.keys(ARTS) as ArtId[];
