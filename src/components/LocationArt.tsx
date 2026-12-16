import { known } from '../engine/lore';
import { useEffect, useState, type MouseEvent } from 'react';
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
  /** Optional Victory / Escaped banner centered inside the room picture frame. */
  combatSummary?: CombatSummary | null;
  soundEnabled?: boolean;
  onDismissCombatSummary?: () => void;
  disabled?: boolean;
  /** What a look or examine just said: scrolls in over the picture, then fades. */
  peek?: { key: string; lines: string[] } | null;
  onPeekDone?: () => void;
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
  combatSummary,
  soundEnabled = true,
  onDismissCombatSummary,
  disabled,
  peek,
  onPeekDone,
}: LocationArtProps) {
  const [photoReady, setPhotoReady] = useState(false);
  /** Its own picture is still to be drawn, so one of a place like it is shown. */
  const [likeness, setLikeness] = useState(false);

  useEffect(() => {
    setPhotoReady(false);
    setLikeness(false);
  }, [locationId]);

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
              className={`being being--person${isSelf ? ' being--self' : ''}${lowHp ? ' being--low-hp' : ''}${lit(friend.name)}`}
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
        {peek && !combat && (
          <div className="art__peek" aria-hidden="true">
            <div
              key={peek.key}
              className="art__peek-text"
              style={{ animationDuration: `${Math.min(12, Math.max(6, peek.lines.join(' ').length * 0.05))}s` }}
              onAnimationEnd={onPeekDone}
            >
              {peek.lines.slice(-4).map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </div>
        )}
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
                  aria-label={`Take ${known(item).name}${qty > 1 ? ` (×${qty})` : ''}`}
                  title={`${known(item).name} — click to take, or drag onto You or an ally`}
                  onPointerDown={
                    pickUp && !disabled
                      ? (event) => {
                          onHoverItem?.(null);
                          pickUp({
                            kind: 'ground',
                            itemId: item.id,
                            qty,
                            label: known(item).shortName,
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
                      className={`being being--foe${mob.rank === 'boss' || mob.rank === 'mini-boss' ? ' being--elite' : ''}${mob.id === targetId ? ' being--targeted' : ''}${mob.telegraph ? ' being--telegraphing' : ''}${lit(mob.id)}`}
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
