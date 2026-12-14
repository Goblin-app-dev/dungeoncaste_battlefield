/**
 * One timed-effect system for players and monsters alike: what each effect is, how it stacks, and
 * when it ends. Time is counted in whatever the caller counts (beats in a fight, turns outside),
 * so this module only compares numbers and never asks what a number is.
 */

export interface EffectRule {
  /** Most stacks it can reach. One means a fresh one only renews it. */
  most: number;
  /** Harmful effects can be cleansed and warded against; the rest are the holder's own. */
  harm: boolean;
  /** The holder loses their activation while it lasts. */
  holds?: boolean;
}

export const EFFECTS = {
  stagger: { most: 1, harm: true, holds: true },
  unconscious: { most: 1, harm: true, holds: true },
  silence: { most: 1, harm: true },
  rooted: { most: 1, harm: true },
  fear: { most: 1, harm: true },
  bleed: { most: 5, harm: true },
  burn: { most: 5, harm: true },
  poison: { most: 5, harm: true },
  curse: { most: 1, harm: true },
  sunder: { most: 2, harm: true },
  chill: { most: 5, harm: true },
  blind: { most: 1, harm: true },
  disarmed: { most: 1, harm: true },
  taunted: { most: 1, harm: true },
  revealed: { most: 1, harm: true },
  slow: { most: 1, harm: true },
  marked: { most: 1, harm: true },
  tethered: { most: 1, harm: false },
  ward: { most: 1, harm: false },
  bolstered: { most: 1, harm: false },
  dodge: { most: 1, harm: false },
  vengeance: { most: 5, harm: false },
  regen: { most: 1, harm: false },
  stealthy: { most: 1, harm: false },
  fed: { most: 1, harm: false },
  resting: { most: 1, harm: false },
  draughtWait: { most: 1, harm: false },
} satisfies Record<string, EffectRule>;

export type EffectId = keyof typeof EFFECTS;

export interface Effect {
  /** The last tick it is in force; `null` lasts until removed. */
  until: number | null;
  stacks: number;
  /** How strong: damage a stack each tick, points of ward, and so on. */
  amount?: number;
  /** Who put it there, for taunts and tethers. */
  by?: string;
}

export interface Effects {
  active: Partial<Record<EffectId, Effect>>;
  /** Effects that cannot take hold, each until a tick (`null` for good). */
  immune?: Partial<Record<EffectId, number | null>>;
}

/** Beats of grace against being held again, after being held. Bosses shake it off for longer. */
export const GRACE = { normal: 1, 'mini-boss': 2, boss: 4 } as const;
export type Grace = keyof typeof GRACE;

export const noEffects = (): Effects => ({ active: {} });

const inForce = (until: number | null | undefined, now: number): boolean => until === null || (until ?? -Infinity) >= now;

export function has(holder: Effects, id: EffectId, now: number): boolean {
  const effect = holder.active[id];
  return effect !== undefined && inForce(effect.until, now);
}

export function stacksOf(holder: Effects, id: EffectId, now: number): number {
  return has(holder, id, now) ? holder.active[id]!.stacks : 0;
}

export function immuneTo(holder: Effects, id: EffectId, now: number): boolean {
  return id in (holder.immune ?? {}) && inForce(holder.immune![id], now);
}

/** Makes these unable to take hold for `lasts` ticks, and clears any already there. */
export function grantImmunity(holder: Effects, ids: EffectId[], now: number, lasts: number | null): void {
  const until = lasts === null ? null : now + lasts - 1;
  holder.immune ??= {};
  for (const id of ids) {
    const old = holder.immune[id];
    holder.immune[id] = old === null || until === null ? null : Math.max(old ?? 0, until);
    delete holder.active[id];
  }
}

/** Puts an effect on. Returns false when the holder is immune. */
export function apply(
  holder: Effects,
  id: EffectId,
  now: number,
  lasts: number | null,
  options: { stacks?: number; amount?: number; by?: string } = {},
): boolean {
  if (immuneTo(holder, id, now)) return false;
  const old = has(holder, id, now) ? holder.active[id] : undefined;
  const until = lasts === null || old?.until === null ? null : Math.max(old?.until ?? 0, now + lasts - 1);
  const amount = Math.max(old?.amount ?? 0, options.amount ?? 0);
  holder.active[id] = {
    until,
    stacks: Math.min(EFFECTS[id].most, (old?.stacks ?? 0) + (options.stacks ?? 1)),
    ...(amount ? { amount } : {}),
    ...(options.by ?? old?.by ? { by: options.by ?? old?.by } : {}),
  };
  return true;
}

export function remove(holder: Effects, id: EffectId): boolean {
  if (!holder.active[id]) return false;
  delete holder.active[id];
  return true;
}

/** Whether the holder loses this activation. */
export function isHeld(holder: Effects, now: number): boolean {
  return (Object.keys(holder.active) as EffectId[]).some((id) => (EFFECTS[id] as EffectRule).holds && has(holder, id, now));
}

/**
 * Moves the holder on to `now`: ends what has run out, and gives the grace against being held
 * again to anyone who has just stopped being held. Returns what ended.
 */
export function settle(holder: Effects, now: number, grace: Grace = 'normal'): EffectId[] {
  const ended: EffectId[] = [];
  for (const id of Object.keys(holder.active) as EffectId[]) {
    if (inForce(holder.active[id]!.until, now)) continue;
    delete holder.active[id];
    ended.push(id);
  }
  if (ended.some((id) => (EFFECTS[id] as EffectRule).holds)) {
    grantImmunity(holder, ['stagger', 'unconscious'], now, GRACE[grace]);
  }
  for (const id of Object.keys(holder.immune ?? {}) as EffectId[]) {
    if (!inForce(holder.immune![id], now)) delete holder.immune![id];
  }
  return ended;
}

/** Damage this tick from bleeding, burning and poison, each a stack's worth times its stacks. */
export function damageOverTime(holder: Effects, now: number): number {
  return (['bleed', 'burn', 'poison'] as const).reduce(
    (sum, id) => sum + stacksOf(holder, id, now) * (has(holder, id, now) ? (holder.active[id]!.amount ?? 0) : 0),
    0,
  );
}
