import { useEffect, useRef, useState } from 'react';
import { PLAYER_UNIT } from '../engine/battlefield';
import { ARROW_HIT_EVENT, playSound } from './sound';

/** A foe as the effects need it: how hurt it is, what it carries, who it swings at. */
export interface FxMob {
  id: string;
  hp: number;
  maxHp: number;
  statuses?: { label: string }[];
  target?: string;
  phase?: number;
}

/** Someone on the player's side, the player first. */
export interface FxFriend {
  name: string;
  hp: { current: number; max: number };
  statuses?: { label: string }[];
}

export interface FloatPop {
  id: number;
  /** The board unit the number belongs to. */
  key: string;
  kind: 'harm' | 'heal' | 'buff' | 'debuff';
  text: string;
  heavy?: boolean;
  offset: number;
}

export interface HitFx {
  id: number;
  key: string;
  kind: 'slash-player' | 'slash-foe' | 'attacker' | 'heal' | 'buff' | 'debuff' | 'glitch';
}

export interface CombatFx {
  pops: FloatPop[];
  fx: HitFx[];
}

interface CombatFxOptions {
  mobs: FxMob[];
  party: FxFriend[];
  /** The latest heal on the player, so it still pops when mob damage lands on the same beat. */
  lastHeal?: { id: string; amount: number } | null;
  /** Synced combat beat duration in ms (2500 or 3000) for evenly pacing the blows across the pulse. */
  beatMs?: number;
  soundEnabled?: boolean;
  /** A fight is running. Once it is not, nothing pending is allowed to land or sound. */
  active?: boolean;
  /** The player shoots: their hit lands when the arrow does, near the end of its sound. */
  ranged?: boolean;
}

/** Into arrow-hit.mp3 (2.75 s long), where the arrow strikes. */
export const ARROW_LANDS_MS = 2450;

/**
 * Watches health and statuses across a beat and turns each change into a splat, a slash and a
 * callout on the unit it happened to. Keys are board unit ids, so the tokens can draw their own.
 */
export function useCombatFx({
  mobs,
  party,
  lastHeal,
  beatMs = 3000,
  soundEnabled = true,
  active = true,
  ranged = false,
}: CombatFxOptions): CombatFx {
  const [pops, setPops] = useState<FloatPop[]>([]);
  const [fx, setFx] = useState<HitFx[]>([]);
  const prevHp = useRef<Map<string, number>>(new Map());
  const prevStatuses = useRef<Map<string, Set<string>>>(new Map());
  const prevPhase = useRef<Map<string, number>>(new Map());
  const lastHealIdRef = useRef<string | undefined>(undefined);
  const popSeq = useRef(0);
  const activeTimers = useRef<Set<number>>(new Set());
  const pendingArrow = useRef<{ timerId: number; run: () => void } | null>(null);

  useEffect(() => {
    const timers = activeTimers.current;
    return () => {
      for (const id of timers) window.clearTimeout(id);
      timers.clear();
      pendingArrow.current = null;
    };
  }, []);

  useEffect(() => {
    const rescheduleArrow = (event: Event) => {
      const impactMs = (event as CustomEvent<unknown>).detail;
      const pending = pendingArrow.current;
      if (!pending || typeof impactMs !== 'number' || !Number.isFinite(impactMs) || impactMs < 0) return;
      window.clearTimeout(pending.timerId);
      activeTimers.current.delete(pending.timerId);
      const timerId = window.setTimeout(() => {
        activeTimers.current.delete(timerId);
        pendingArrow.current = null;
        pending.run();
      }, impactMs);
      activeTimers.current.add(timerId);
      pendingArrow.current = { timerId, run: pending.run };
    };
    window.addEventListener(ARROW_HIT_EVENT, rescheduleArrow);
    return () => window.removeEventListener(ARROW_HIT_EVENT, rescheduleArrow);
  }, []);

  // A wave still waiting on its moment must not land after the fight is over, or sound after it.
  useEffect(() => {
    if (active) return;
    for (const id of activeTimers.current) window.clearTimeout(id);
    activeTimers.current.clear();
    pendingArrow.current = null;
    setPops([]);
    setFx([]);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const nextHp = new Map<string, number>();
    const nextStatuses = new Map<string, Set<string>>();
    const nextPhase = new Map<string, number>();
    const phase1Pops: FloatPop[] = [];
    const phase1Fx: HitFx[] = [];
    const phase2Pops: FloatPop[] = [];
    const phase2Fx: HitFx[] = [];
    const perKeyCount = new Map<string, number>();
    const nextOffset = (key: string) => {
      const n = perKeyCount.get(key) ?? 0;
      perKeyCount.set(key, n + 1);
      return n;
    };
    const pushPop = (list: FloatPop[], key: string, kind: FloatPop['kind'], text: string, heavy = false) => {
      popSeq.current += 1;
      list.push({ id: popSeq.current, key, kind, text, heavy, offset: nextOffset(key) });
    };
    const pushFx = (list: HitFx[], key: string, kind: HitFx['kind']) => {
      popSeq.current += 1;
      list.push({ id: popSeq.current, key, kind });
    };

    const selfKey = party[0] ? PLAYER_UNIT : undefined;
    const explicitHeal = lastHeal && lastHeal.id !== lastHealIdRef.current && lastHeal.amount > 0 ? lastHeal.amount : 0;
    if (lastHeal) lastHealIdRef.current = lastHeal.id;

    // 1) Check mob HP & debuffs (Phase 1: the player's attack).
    let mobWasHurt = false;
    for (const mob of mobs) {
      const key = mob.id;
      nextHp.set(key, mob.hp);
      if (mob.phase !== undefined) nextPhase.set(key, mob.phase);
      const beforePhase = prevPhase.current.get(key);
      if (mob.phase === 2 && beforePhase !== 2) {
        pushFx(phase1Fx, key, 'glitch');
        pushPop(phase1Pops, key, 'buff', 'DESYNC 85%');
      }
      const before = prevHp.current.get(key);
      if (before !== undefined && mob.hp < before) {
        mobWasHurt = true;
        const delta = mob.hp - before;
        const heavy = mob.maxHp > 0 && Math.abs(delta) / mob.maxHp >= 0.18;
        pushPop(phase1Pops, key, 'harm', `${delta}`, heavy);
        pushFx(phase1Fx, key, 'slash-player');
      }
      const labels = new Set((mob.statuses ?? []).map((s) => s.label));
      nextStatuses.set(key, labels);
      const beforeS = prevStatuses.current.get(key);
      if (beforeS) {
        let added = false;
        for (const label of labels) {
          if (!beforeS.has(label)) {
            pushPop(phase1Pops, key, 'debuff', label.toUpperCase());
            added = true;
          }
        }
        if (added) pushFx(phase1Fx, key, 'debuff');
      }
    }
    if (mobWasHurt && selfKey) pushFx(phase1Fx, selfKey, 'attacker');

    // 2) Check player/party healing & buffs (Phase 1) and incoming damage (Phase 2 if staggered).
    const hurtFriends: string[] = [];
    for (const friend of party) {
      const key = selfKey && friend.name === party[0]?.name ? selfKey : friend.name;
      const isSelf = key === selfKey;
      nextHp.set(key, friend.hp.current);
      const before = prevHp.current.get(key);
      const netDelta = before !== undefined ? friend.hp.current - before : 0;
      if (isSelf && explicitHeal > 0) {
        // The heal is Phase 1; if health fell below (before + heal) a mob hit lands in Phase 2.
        pushPop(phase1Pops, key, 'heal', `+${explicitHeal}`);
        pushFx(phase1Fx, key, 'heal');
        const mobDamage = before !== undefined ? before + explicitHeal - friend.hp.current : 0;
        if (mobDamage > 0) {
          hurtFriends.push(friend.name);
          const heavy = friend.hp.max > 0 && mobDamage / friend.hp.max >= 0.18;
          pushPop(phase2Pops, key, 'harm', `-${mobDamage}`, heavy);
          pushFx(phase2Fx, key, 'slash-foe');
        }
      } else if (netDelta > 0) {
        pushPop(phase1Pops, key, 'heal', `+${netDelta}`);
        pushFx(phase1Fx, key, 'heal');
      } else if (netDelta < 0) {
        hurtFriends.push(friend.name);
        const heavy = friend.hp.max > 0 && Math.abs(netDelta) / friend.hp.max >= 0.18;
        pushPop(phase2Pops, key, 'harm', `${netDelta}`, heavy);
        pushFx(phase2Fx, key, 'slash-foe');
      }
      const labels = new Set((friend.statuses ?? []).map((s) => s.label));
      nextStatuses.set(key, labels);
      const beforeS = prevStatuses.current.get(key);
      if (beforeS) {
        let added = false;
        for (const label of labels) {
          if (!beforeS.has(label) && !/^Stealth$|^Unseen$|^Fed /.test(label)) {
            pushPop(phase1Pops, key, 'buff', label.toUpperCase());
            added = true;
          }
        }
        if (added) pushFx(phase1Fx, key, 'buff');
      }
    }
    if (hurtFriends.length > 0) {
      const attackers = mobs.filter((m) => (m.target ? hurtFriends.includes(m.target) : true));
      for (const attacker of attackers.length > 0 ? attackers : mobs.slice(0, 1)) {
        pushFx(phase2Fx, attacker.id, 'attacker');
      }
    }

    prevHp.current = nextHp;
    prevStatuses.current = nextStatuses;
    prevPhase.current = nextPhase;

    const hasPhase1 = phase1Pops.length > 0 || phase1Fx.length > 0;
    const hasPhase2 = phase2Pops.length > 0 || phase2Fx.length > 0;
    if (!hasPhase1 && !hasPhase2) return;

    // One wave per actor, spread across the beat, so each blow gets its own moment.
    const waves: { pops: FloatPop[]; fx: HitFx[] }[] = [];
    if (hasPhase1) waves.push({ pops: phase1Pops, fx: phase1Fx });

    if (hasPhase2) {
      const mobKeys = new Set(mobs.map((mob) => mob.id));
      const mobAttackers = phase2Fx.filter((f) => f.kind === 'attacker' && mobKeys.has(f.key));
      if (mobAttackers.length > 1) {
        // Split the incoming swings into separate beats, one mob lunging at a time.
        const harmPop = phase2Pops.find((p) => p.kind === 'harm');
        const slashFx = phase2Fx.find((f) => f.kind === 'slash-foe');
        const totalDmg = harmPop ? Math.abs(Number(harmPop.text)) : 0;
        const perMob = totalDmg > 0 ? Math.max(1, Math.floor(totalDmg / mobAttackers.length)) : 0;
        let remainder = totalDmg - perMob * mobAttackers.length;
        for (const attacker of mobAttackers) {
          const hitAmt = perMob + (remainder > 0 ? (remainder -= 1, 1) : 0);
          const wavePops: FloatPop[] = [];
          const waveFx: HitFx[] = [attacker];
          if (harmPop && hitAmt > 0) {
            popSeq.current += 1;
            wavePops.push({ ...harmPop, id: popSeq.current, text: `-${hitAmt}` });
          }
          if (slashFx) {
            popSeq.current += 1;
            waveFx.push({ ...slashFx, id: popSeq.current });
          }
          waves.push({ pops: wavePops, fx: waveFx });
        }
      } else {
        waves.push({ pops: phase2Pops, fx: phase2Fx });
      }
    }

    const scheduleTimer = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        activeTimers.current.delete(id);
        fn();
      }, ms);
      activeTimers.current.add(id);
    };

    const scheduleWave = (wavePops: FloatPop[], waveFx: HitFx[], delayMs: number, arrow = false) => {
      if (wavePops.length === 0 && waveFx.length === 0) return;
      const run = () => {
        if (wavePops.length > 0) setPops((current) => [...current.slice(-18), ...wavePops]);
        if (waveFx.length > 0) setFx((current) => [...current.slice(-18), ...waveFx]);
        if (soundEnabled && selfKey && waveFx.some((f) => f.key === selfKey && f.kind === 'slash-foe')) {
          playSound('hurt', true);
        }
        const popIds = new Set(wavePops.map((p) => p.id));
        const fxIds = new Set(waveFx.map((f) => f.id));
        scheduleTimer(() => setPops((cur) => cur.filter((p) => !popIds.has(p.id))), 1050);
        scheduleTimer(() => setFx((cur) => cur.filter((f) => !fxIds.has(f.id))), 480);
      };
      if (delayMs === 0) run();
      else if (arrow) {
        const timerId = window.setTimeout(() => {
          activeTimers.current.delete(timerId);
          pendingArrow.current = null;
          run();
        }, delayMs);
        activeTimers.current.add(timerId);
        pendingArrow.current = { timerId, run };
      } else scheduleTimer(run, delayMs);
    };

    const stepMs = waves.length <= 1 ? 0 : Math.max(420, Math.min(1150, Math.round((beatMs * 0.78) / waves.length)));

    // An arrow that hits waits for its own sound; everyone else keeps their place in the beat.
    const arrow = ranged && mobWasHurt && hasPhase1;
    waves.forEach((wave, index) => {
      if (arrow && index === 0) scheduleWave(wave.pops, wave.fx, ARROW_LANDS_MS, true);
      else scheduleWave(wave.pops, wave.fx, (arrow ? index - 1 : index) * stepMs);
    });
  }, [party, mobs, lastHeal, beatMs, soundEnabled, active, ranged]);

  return { pops, fx };
}
