import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { playSound } from '../app/sound';
import { healthState } from '../engine/describe';
import type { MenuWho } from '../engine/menu';
import type { Neighbour } from '../net/protocol';
import type { ItemDefinition } from '../models/types';
import { roomLike } from '../data/portraits';
import { CombatEndBanner, type CombatSummary } from './CombatEndBanner';
import { Gauge } from './Gauge';
import { ItemIcon, iconForItem, toneForItem } from './Icons';
import type { HoverItem } from './ItemTooltip';
import { Portrait } from './Portrait';
import type { DragPayload } from './useItemDrag';
import type { MenuTrigger } from './useMenuTrigger';

export interface ArtGroundItem {
  item: ItemDefinition;
  qty: number;
  upgrade?: boolean;
}

export interface StatusPill {
  label: string;
  tone: 'bad' | 'good' | 'skill';
  title: string;
}

export interface ArtMob {
  id: string;
  name: string;
  shortName: string;
  hp: number;
  maxHp: number;
  rank?: 'training' | 'normal' | 'mini-boss' | 'boss';
  /** Special skill winding up for the next beat. */
  telegraph?: string;
  /** Who this mob is currently swinging at. */
  target?: string;
  statuses?: StatusPill[];
}

/** Someone on the player's side of a fight. */
export interface ArtFriend {
  name: string;
  portrait: string;
  hp: { current: number; max: number };
  leads?: boolean;
  statuses?: StatusPill[];
  /** Tooltip when unspent stat/skill points or waiting cards need attention (self only). */
  badge?: string;
}

interface FloatPop {
  id: number;
  key: string;
  kind: 'harm' | 'heal' | 'buff' | 'debuff';
  text: string;
  heavy?: boolean;
  offset: number;
}

interface HitFx {
  id: number;
  key: string;
  kind: 'slash-player' | 'slash-foe' | 'attacker' | 'heal' | 'buff' | 'debuff';
}

interface LocationArtProps {
  locationId: string;
  locationName: string;
  mobs: ArtMob[];
  /** People who belong to the place, such as a shopkeeper. */
  locals: { id: string; name: string; shop?: unknown }[];
  /** Other players in the room. */
  players: Neighbour[];
  /** The player and any of their group here. */
  party: ArtFriend[];
  /** With a skill in hand: the mob ids and names it can be used on. */
  aims?: string[];
  onPick: (target: string) => void;
  /** A fight is on: the party stands on the left and the mobs on the right. */
  combat: boolean;
  /** The mob the player's blows are aimed at. */
  targetId?: string;
  onMob: (shortName: string) => void;
  onLocal: (id: string) => void;
  onPlayer: (player: Neighbour) => void;
  /** Double-click on the player portrait opens the character menu. */
  onCharacter: () => void;
  /** The right button or a long press on someone. */
  menu: MenuTrigger<MenuWho>;
  /** Icon-only ground loot shown at bottom-center of the room viewport out of combat. */
  groundItems?: ArtGroundItem[];
  onTakeGround?: (itemName: string) => void;
  onTakeAll?: () => void;
  pickUp?: (payload: DragPayload) => (event: React.PointerEvent<HTMLElement>) => void;
  wasDragged?: () => boolean;
  onHoverItem?: (hover: HoverItem | null) => void;
  /** Optional latest heal event on the player (so heals still pop even when offset by mob damage on the same beat). */
  lastHeal?: { id: string; amount: number } | null;
  /** Synced combat beat duration in ms (2500 or 3000) for evenly pacing attacks across the pulse. */
  combatBeatMs?: number;
  /** Optional Victory / Escaped banner centered inside the room picture frame. */
  combatSummary?: CombatSummary | null;
  soundEnabled?: boolean;
  onDismissCombatSummary?: () => void;
  disabled?: boolean;
}

const openMenu = (on: HTMLElement) => on.dispatchEvent(new globalThis.MouseEvent('contextmenu', { bubbles: true, cancelable: true }));

/** Portraits shrink as a room fills. The smallest is still big enough for a finger. */
export function crowdSize(count: number): 'large' | 'medium' | 'small' | 'tiny' {
  return count <= 3 ? 'large' : count <= 8 ? 'medium' : count <= 18 ? 'small' : 'tiny';
}

/** The room's plate, with everyone in it laid over the picture. Foes are square and people are round. */
export function LocationArt({
  locationId,
  locationName,
  mobs,
  locals,
  players,
  party,
  aims,
  onPick,
  combat,
  targetId,
  onMob,
  onLocal,
  onPlayer,
  onCharacter,
  menu,
  groundItems,
  onTakeGround,
  onTakeAll,
  pickUp,
  wasDragged,
  onHoverItem,
  lastHeal,
  combatBeatMs = 3000,
  combatSummary,
  soundEnabled = true,
  onDismissCombatSummary,
  disabled,
}: LocationArtProps) {
  const [photoReady, setPhotoReady] = useState(false);
  /** Its own picture is still to be drawn, so one of a place like it is shown. */
  const [likeness, setLikeness] = useState(false);
  const [pops, setPops] = useState<FloatPop[]>([]);
  const [fx, setFx] = useState<HitFx[]>([]);
  const prevHp = useRef<Map<string, number>>(new Map());
  const prevStatuses = useRef<Map<string, Set<string>>>(new Map());
  const lastHealIdRef = useRef<string | undefined>(undefined);
  const popSeq = useRef(0);
  const activeTimers = useRef<Set<number>>(new Set());

  // Clear any pending combat FX timers on unmount or when leaving combat.
  useEffect(() => {
    if (!combat) {
      for (const id of activeTimers.current) window.clearTimeout(id);
      activeTimers.current.clear();
    }
  }, [combat]);

  useEffect(() => {
    const timers = activeTimers.current;
    return () => {
      for (const id of timers) window.clearTimeout(id);
      timers.clear();
    };
  }, []);

  useEffect(() => {
    setPhotoReady(false);
    setLikeness(false);
  }, [locationId]);

  // Track HP & status changes on portraits to spawn Eye-of-the-Beholder-style damage splats, staggered 1-2 slash FX, and effect callouts during combat.
  useEffect(() => {
    const nextHp = new Map<string, number>();
    const nextStatuses = new Map<string, Set<string>>();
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

    const selfKey = party[0] ? `p:${party[0].name}` : undefined;
    const explicitHeal =
      combat && lastHeal && lastHeal.id !== lastHealIdRef.current && lastHeal.amount > 0 ? lastHeal.amount : 0;
    if (lastHeal) lastHealIdRef.current = lastHeal.id;

    // 1) Check mob HP & debuffs (Phase 1: Player's attack).
    let mobWasHurt = false;
    for (const mob of mobs) {
      const key = `m:${mob.id}`;
      nextHp.set(key, mob.hp);
      if (combat) {
        const before = prevHp.current.get(key);
        if (before !== undefined && mob.hp < before) {
          mobWasHurt = true;
          const delta = mob.hp - before;
          const heavy = mob.maxHp > 0 && Math.abs(delta) / mob.maxHp >= 0.18;
          pushPop(phase1Pops, key, 'harm', `${delta}`, heavy);
          pushFx(phase1Fx, key, 'slash-player');
        }
      }
      const labels = new Set((mob.statuses ?? []).map((s) => s.label));
      nextStatuses.set(key, labels);
      if (combat) {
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
    }
    if (mobWasHurt && selfKey) {
      pushFx(phase1Fx, selfKey, 'attacker');
    }

    // 2) Check player/party healing & buffs (Phase 1) and incoming damage (Phase 2 if staggered).
    const hurtFriends: string[] = [];
    for (const friend of party) {
      const key = `p:${friend.name}`;
      const isSelf = key === selfKey;
      nextHp.set(key, friend.hp.current);
      if (combat) {
        const before = prevHp.current.get(key);
        const netDelta = before !== undefined ? friend.hp.current - before : 0;
        if (isSelf && explicitHeal > 0) {
          // Always show the explicit heal pop in Phase 1; if net HP dropped below (before + heal), show the real mob hit in Phase 2!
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
      }
      const labels = new Set((friend.statuses ?? []).map((s) => s.label));
      nextStatuses.set(key, labels);
      if (combat) {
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
    }
    if (hurtFriends.length > 0) {
      const attackers = mobs.filter((m) => (m.target ? hurtFriends.includes(m.target) : true));
      for (const attacker of attackers.length > 0 ? attackers : mobs.slice(0, 1)) {
        pushFx(phase2Fx, `m:${attacker.id}`, 'attacker');
      }
    }

    prevHp.current = nextHp;
    prevStatuses.current = nextStatuses;
    if (!combat) {
      setPops([]);
      setFx([]);
      return;
    }

    const hasPhase1 = phase1Pops.length > 0 || phase1Fx.length > 0;
    const hasPhase2 = phase2Pops.length > 0 || phase2Fx.length > 0;
    if (!hasPhase1 && !hasPhase2) return;

    // Build an ordered list of attack waves so every actor gets its own crisp moment spread evenly across the beat pulse.
    const waves: { pops: FloatPop[]; fx: HitFx[] }[] = [];
    if (hasPhase1) waves.push({ pops: phase1Pops, fx: phase1Fx });

    if (hasPhase2) {
      const mobAttackers = phase2Fx.filter((f) => f.kind === 'attacker' && f.key.startsWith('m:'));
      if (mobAttackers.length > 1) {
        // Split incoming mob swings into separate evenly-spaced beats (one mob lunging & slashing at a time).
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

    const scheduleWave = (wavePops: FloatPop[], waveFx: HitFx[], delayMs: number) => {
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
      else scheduleTimer(run, delayMs);
    };

    // Spread waves evenly across ~78% of the combat beat so each attack has a clean visual pause after it.
    const stepMs =
      waves.length <= 1
        ? 0
        : Math.max(420, Math.min(1150, Math.round((combatBeatMs * 0.78) / waves.length)));

    waves.forEach((wave, index) => {
      scheduleWave(wave.pops, wave.fx, index * stepMs);
    });
  }, [party, mobs, combat, lastHeal, combatBeatMs]);

  // Whoever stands in the party's cluster is not shown twice.
  const others = players.filter((player) => !party.some((each) => each.name === player.name));
  const people = locals.length + others.length;
  const lit = (target: string) => (!aims ? '' : aims.includes(target) ? ' being--lit' : ' being--unlit');
  /** In a fight a portrait takes the skill in hand, and with none in hand says what can be done. */
  const press = (target: string) => (event: MouseEvent<HTMLElement>) => {
    if (aims?.includes(target)) onPick(target);
    else if (!aims) openMenu(event.currentTarget);
  };
  // Whoever you are fighting keeps their size, name and health, however many are watching.
  const size = crowdSize(combat ? mobs.length : mobs.length + people);
  const peopleSize = combat && mobs.length > 0 ? (people > 8 ? 'tiny' : 'small') : crowdSize(mobs.length + people);

  const fxClasses = (key: string) => {
    const mine = fx.filter((item) => item.key === key);
    if (mine.length === 0) return '';
    return [
      mine.some((item) => item.kind === 'attacker') ? ' being--attacking' : '',
      mine.some((item) => item.kind === 'slash-player' || item.kind === 'slash-foe') ? ' being--hit' : '',
      mine.some((item) => item.kind === 'heal') ? ' being--healed' : '',
      mine.some((item) => item.kind === 'buff') ? ' being--buffed' : '',
      mine.some((item) => item.kind === 'debuff') ? ' being--debuffed' : '',
    ].join('');
  };

  const renderSlash = (key: string) => {
    const slashes = fx.filter((item) => item.key === key && (item.kind === 'slash-player' || item.kind === 'slash-foe'));
    if (slashes.length === 0) return null;
    const latest = slashes[slashes.length - 1]!;
    return (
      <span
        key={latest.id}
        className={`being__slash ${latest.kind === 'slash-foe' ? 'being__slash--foe' : 'being__slash--player'}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            className="being__slash-arc"
            d="M 14 84 Q 48 46 86 14"
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            className="being__slash-core"
            d="M 16 82 Q 49 47 84 16"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  };

  const renderPops = (key: string) => {
    const mine = pops.filter((pop) => pop.key === key);
    if (mine.length === 0) return null;
    return (
      <span className="being__pops" aria-hidden="true">
        {mine.map((pop) => (
          <span
            key={pop.id}
            className={`being__pop being__pop--${pop.kind}${pop.heavy ? ' being__pop--heavy' : ''}`}
            style={{ top: `${18 + pop.offset * 18}%` }}
          >
            {pop.kind === 'harm' && (
              <svg className="being__splat" viewBox="0 0 64 64" aria-hidden="true">
                <polygon points="32,2 39,17 56,10 47,25 62,32 47,39 56,54 39,47 32,62 25,47 8,54 17,39 2,32 17,25 8,10 25,17" />
              </svg>
            )}
            {pop.kind === 'heal' && (
              <svg className="being__heart" viewBox="0 0 64 64" aria-hidden="true">
                <path d="M32 58 C29 55 6 40 6 22 C6 12 14 6 22 6 C27 6 30.5 8.8 32 12 C33.5 8.8 37 6 42 6 C50 6 58 12 58 22 C58 40 35 55 32 58 Z" />
              </svg>
            )}
            <span className="being__pop-text">{pop.text}</span>
          </span>
        ))}
      </span>
    );
  };

  const renderStatuses = (statuses?: StatusPill[], side: 'right' | 'left' = 'right') => {
    if (!statuses || statuses.length === 0) return null;
    return (
      <span className={`being__statuses being__statuses--${side}`}>
        {statuses.map((pill) => (
          <span key={pill.label} className={`status-pill status-pill--${pill.tone}`} title={pill.title}>
            {pill.label}
          </span>
        ))}
      </span>
    );
  };

  const renderParty = (idle: boolean) => (
    <ul className={idle ? 'crowd__party crowd__party--idle' : 'crowd__party'} aria-label="Your side">
      {party.map((friend, index) => {
        const isSelf = index === 0;
        const lowHp = friend.hp.max > 0 && friend.hp.current > 0 && friend.hp.current / friend.hp.max <= 0.25;
        const label = isSelf
          ? `You${friend.leads ? ' (leader)' : ''}, ${friend.hp.current} of ${friend.hp.max} health. Double-click for character menu.`
          : `${friend.name}${friend.leads ? ' (leader)' : ''}, ${friend.hp.current} of ${friend.hp.max} health`;
        return (
          <li key={friend.name}>
            <button
              type="button"
              data-drop={isSelf ? 'portrait:self' : `portrait:player:${friend.name}`}
              className={`being being--person${isSelf ? ' being--self' : ''}${lowHp ? ' being--low-hp' : ''}${lit(friend.name)}${fxClasses(`p:${friend.name}`)}`}
              aria-disabled={Boolean(aims && !aims.includes(friend.name))}
              aria-label={label}
              title={
                isSelf
                  ? `${friend.name}${friend.badge ? ` — ${friend.badge}` : ''} (click for character menu)`
                  : `${friend.name}${friend.leads ? ' (Group leader)' : ''} — drop items or CR here to give`
              }
              onClick={
                isSelf
                  ? (event) => {
                      if (aims?.includes(friend.name)) onPick(friend.name);
                      else if (!aims) onCharacter();
                      else press(friend.name)(event);
                    }
                  : press(friend.name)
              }
              {...(isSelf ? {} : menu({ kind: 'player', name: friend.name }))}
            >
              <Portrait of="people" id={friend.portrait} name={friend.name} />
              {friend.leads && (
                <span className="being__leader" title="Group leader">
                  ★ Leader
                </span>
              )}
              {isSelf && friend.badge && (
                <span className="being__alert-dot" title={friend.badge} aria-label={friend.badge} />
              )}
              <span className="being__name">{isSelf ? 'You' : friend.name}</span>
              <span className="being__health">
                {!idle && (
                  <span className="being__number">
                    {friend.hp.current}/{friend.hp.max} HP
                  </span>
                )}
                <Gauge value={friend.hp.current} max={friend.hp.max} />
              </span>
              {renderStatuses(friend.statuses, 'right')}
              {renderSlash(`p:${friend.name}`)}
              {renderPops(`p:${friend.name}`)}
            </button>
          </li>
        );
      })}
    </ul>
  );

  const selfName = party[0]?.name;
  const selfLowHp = Boolean(party[0] && party[0].hp.max > 0 && party[0].hp.current > 0 && party[0].hp.current / party[0].hp.max <= 0.25);
  const bossCritical =
    combat &&
    mobs.some((m) => (m.rank === 'boss' || m.rank === 'mini-boss') && m.maxHp > 0 && m.hp > 0 && m.hp / m.maxHp < 0.25);

  return (
    <figure className={`art${selfLowHp ? ' art--low-hp' : ''}${bossCritical ? ' art--boss-critical' : ''}`}>
      <div className="art__frame">
        <img
          className="art__photo"
          src={`/images/rooms/${likeness ? roomLike(locationId) : locationId}.jpg`}
          alt={likeness ? 'Artwork of a place like this one' : `Artwork of ${locationName}`}
          hidden={!photoReady}
          onLoad={() => setPhotoReady(true)}
          onError={() => {
            setPhotoReady(false);
            setLikeness(true);
          }}
        />
        <figcaption className="art__caption">{locationName}</figcaption>
        {combatSummary && !combat && onDismissCombatSummary && (
          <CombatEndBanner
            summary={combatSummary}
            soundEnabled={soundEnabled}
            onDismiss={onDismissCombatSummary}
          />
        )}
        {!combat && party.length > 0 && renderParty(true)}
        {!combat && groundItems && groundItems.length > 0 && (
          <div className="art__loot" data-drop="ground" aria-label="Ground loot">
            {groundItems.map(({ item, qty, upgrade }) => {
              const tone = toneForItem(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`art__loot-tile item-tile--${tone}`}
                  disabled={disabled}
                  aria-label={`Take ${item.name}${qty > 1 ? ` (×${qty})` : ''}`}
                  title={`${item.name} — click to take, or drag onto You or an ally`}
                  onPointerDown={
                    pickUp && !disabled
                      ? (event) => {
                          onHoverItem?.(null);
                          pickUp({
                            kind: 'ground',
                            itemId: item.id,
                            qty,
                            label: item.shortName,
                            icon: iconForItem(item),
                            tone,
                          })(event);
                        }
                      : undefined
                  }
                  onMouseEnter={onHoverItem ? (e) => onHoverItem({ item, x: e.clientX, y: e.clientY }) : undefined}
                  onMouseMove={onHoverItem ? (e) => onHoverItem({ item, x: e.clientX, y: e.clientY }) : undefined}
                  onMouseLeave={onHoverItem ? () => onHoverItem(null) : undefined}
                  onClick={() => {
                    onHoverItem?.(null);
                    if (!wasDragged?.()) onTakeGround?.(item.name);
                  }}
                >
                  {upgrade && (
                    <span className="item-tile__up" title="Stat upgrade over current gear" aria-label="Upgrade">
                      ▲
                    </span>
                  )}
                  {qty > 1 && <span className="item-tile__qty">×{qty}</span>}
                  <ItemIcon item={item} size={40} className="art__loot-icon" />
                </button>
              );
            })}
            {groundItems.length > 1 && onTakeAll && (
              <button
                type="button"
                className="art__loot-all"
                disabled={disabled}
                title="Pick up everything on the ground"
                onClick={onTakeAll}
              >
                Take All
              </button>
            )}
          </div>
        )}
        {(combat || mobs.length + people > 0) && (
          <div className={combat ? 'crowd crowd--combat' : 'crowd'}>
            {combat && renderParty(false)}
            {mobs.length > 0 && (
              <ul className={`crowd__mobs crowd--${size}`} aria-label="Creatures here">
                {mobs.map((mob) => (
                  <li key={mob.id}>
                    <button
                      type="button"
                      className={`being${mob.id === targetId ? ' being--targeted' : ''}${mob.telegraph ? ' being--telegraphing' : ''}${lit(mob.id)}${fxClasses(`m:${mob.id}`)}`}
                      aria-disabled={Boolean(aims && !aims.includes(mob.id))}
                      aria-label={`${combat ? '' : 'Attack '}${mob.name}, ${mob.hp} of ${mob.maxHp} health${mob.id === targetId ? ', your target' : ''}${mob.telegraph ? `, preparing ${mob.telegraph}` : ''}`}
                      title={`${combat ? '' : 'Attack '}${mob.name} (${healthState(mob.hp, mob.maxHp)})${mob.telegraph ? ` — Preparing: ${mob.telegraph}` : ''}`}
                      onClick={combat || aims ? press(mob.id) : () => onMob(mob.shortName)}
                      {...menu({ kind: 'mob', id: mob.id })}
                    >
                      <Portrait of="mobs" id={mob.id} name={mob.name} />
                      {combat && mob.telegraph && (
                        <span className="being__telegraph" title={`Preparing ${mob.telegraph} for next beat`}>
                          ⚠ {mob.telegraph}
                        </span>
                      )}
                      {combat && mob.target && (
                        <span className="being__aggro" title={`Attacking ${mob.target}`}>
                          → {mob.target === selfName ? 'You' : mob.target}
                        </span>
                      )}
                      <span className="being__name">{mob.name}</span>
                      <span className="being__health">
                        <span className="being__number">
                          {mob.hp}/{mob.maxHp} HP
                          {combat && mob.hp < mob.maxHp && (
                            <span className="being__cond"> · {healthState(mob.hp, mob.maxHp)}</span>
                          )}
                        </span>
                        <Gauge value={mob.hp} max={mob.maxHp} />
                      </span>
                      {renderStatuses(mob.statuses, 'left')}
                      {renderSlash(`m:${mob.id}`)}
                      {renderPops(`m:${mob.id}`)}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {people > 0 && (
              <ul className={`crowd__people crowd--${peopleSize}`} aria-label="People here">
                {locals.map((local) => (
                  <li key={local.id}>
                    <button
                      type="button"
                      className="being being--person being--local"
                      aria-label={`${local.name}: ${local.shop ? 'see what is for sale' : 'talk'}`}
                      title={`${local.name}: ${local.shop ? 'see what is for sale' : 'talk'}`}
                      onClick={() => onLocal(local.id)}
                      {...menu({ kind: 'local', id: local.id })}
                    >
                      <Portrait of="people" id={local.id} name={local.name} />
                      <span className="being__name">{local.name}</span>
                    </button>
                  </li>
                ))}
                {others.map((player) => (
                  <li key={player.name}>
                    <button
                      type="button"
                      data-drop={`portrait:player:${player.name}`}
                      className="being being--person"
                      aria-label={`${player.name}: ${player.synthetic ? 'what you can do' : 'look, or send a message'}`}
                      title={`${player.name}: ${player.synthetic ? 'what you can do' : 'look, message, or drop items/CR to give'}`}
                      onClick={(event) => (player.synthetic ? openMenu(event.currentTarget) : onPlayer(player))}
                      {...menu({ kind: 'player', name: player.name })}
                    >
                      <Portrait of="people" id={player.portrait} name={player.name} />
                      <span className="being__name">{player.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </figure>
  );
}
