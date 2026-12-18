import { Icon, type IconKind } from './Icons';
import { known } from '../engine/lore';
import { ARTS, ART_IDS } from '../data/combatSkills';
import { tierOf, usable } from '../engine/artFight';
import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { heldShield, tooHeavy } from '../models/gear';
import {
  nextDraught,
  draughtWait,
  fleeChance,
  mobsHere,
  playerSpirit,
  type DraughtKind,
} from '../engine/combat';
import type { MenuWho } from '../engine/menu';
import { COMBAT_BEAT_CHOICES, DEFAULT_COMBAT_BEAT_MS, type CombatBeatMs } from '../net/protocol';
import type { GridCoord } from '../engine/battlefield';
import { PLAYER_UNIT, canUseRoyalSkill } from '../engine/battlefield';
import type { MenuTrigger } from './useMenuTrigger';
import {
  ASPECT_LEVEL,
  SKILL_PREFIX,
  isSupport,
  skillAim,
  skillCost,
  skillText,
  skillWait,
  skillsReady,
} from '../engine/royalFight';
import { ROYAL_KITS } from '../data/skills';
import { lockedCards } from '../models/royals';
import { draughtShare, maxSpirit } from '../models/rework';
import type { NextStep } from '../engine/suggest';
import type { GameObject, GameState, World } from '../models/types';
import { miniatureXp } from '../models/character';
import { Portrait } from './Portrait';
import { BattlefieldOverlay } from './BattlefieldOverlay';
import { DockContext } from './DockablePanel';
import type { BoardPlace } from './BoardSlot';
import type { FxFriend, FxMob } from '../app/useCombatFx';
import { artIconSrc, skillIconSrc, trainableIconSrc } from '../data/skillIcons';
import type { HoverItem } from './ItemTooltip';
import type { DragPayload } from './useItemDrag';
import { useActionTileFit } from './useActionTileFit';

interface ActionPanelProps {
  /** Where the battle board is drawn when this panel is too narrow for it (Layout 2). */
  boardSlot?: BoardPlace | null;
  /** The versus screen is up or this layout keeps the grid off-screen. */
  hideBoard?: boolean;
  /** False where the room's description is shown elsewhere (Layout 2). */
  showProse?: boolean;
  /** The altar's own Offer All button is on screen, so the chip would be a second control. */
  altarButton?: boolean;
  world: World;
  state: GameState;
  fighting: boolean;
  /** Ways that can be run for in combat, by label. */
  ways: string[];
  /** Suggested next steps (merged into the action section out of combat). */
  steps: NextStep[];
  /** Room-contextual actions (take, look, examine, search room, etc.). */
  hints: string[];
  onAim: (shortName: string) => void;
  onCommand: (command: string) => void;
  /** Runs a room action with check-odds preview when applicable. */
  onTap: (command: string) => void;
  menu: MenuTrigger<MenuWho>;
  /** The skill in hand, waiting for a portrait. */
  aiming?: string;
  /** Uses a skill, aims it at a portrait, or cancels it. */
  onSkill: (name: string) => void;
  /** Moves a unit on the tactical grid. */
  onMove?: (unitId: string, dest: GridCoord) => void;
  /** Aims the skill in hand at a foe on the grid. */
  onSkillTarget?: (mobId: string) => void;
  /** Uses a skill on a friend on the grid, without aiming it first. */
  onUseSkillOn?: (skill: string, unitId: string) => void;
  /** The room's foes as the picture reads them, so the board can draw the blows. */
  fxMobs?: FxMob[];
  /** The player and their group, the player first. */
  party?: FxFriend[];
  /** The latest heal on the player. */
  lastHeal?: { id: string; amount: number } | null;
  soundEnabled?: boolean;
  /** The player leads their group, so its other units take orders. */
  leading?: boolean;
  /** Pointer drag starter for Room Loot icons. */
  pickUp?: (payload: DragPayload) => (event: React.PointerEvent<HTMLElement>) => void;
  wasDragged?: () => boolean;
  onHoverItem?: (hover: HoverItem | null) => void;
  /** The player closed the tactical grid, which then stays closed until a fight opens it again. */
  onCloseBattlefield?: () => void;
  /** Commands for loot dragged off the grid. */
  onLoot?: (commands: string[]) => void;
  /** On a phone the board has no window of its own, so it renders in this panel. */
  inlineBoard?: boolean;

  /** The combat beat length the realm runs (ms). */
  combatBeatMs?: number;
  /** Sets how long every combat round lasts. */
  onPace?: (ms: CombatBeatMs) => void;
  /** Epoch ms when the next combat beat fires. */
  nextCombatAt?: number;
  disabled?: boolean;
}

/** Live Next Beat countdown bar synced to the server's combat beat clock. */
function BeatTimer({ beatMs, nextAt }: { beatMs: number; nextAt?: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 80);
    return () => window.clearInterval(id);
  }, []);
  const left = nextAt ? Math.max(0, nextAt - now) : beatMs;
  const pct = Math.max(0, Math.min(100, (1 - left / beatMs) * 100));
  return (
    <div className="beat-bar" aria-label={`Next combat beat in ${(left / 1000).toFixed(1)} seconds`}>
      <span className="beat-bar__label">Next beat</span>
      <span className="beat-bar__track" aria-hidden="true">
        <span className="beat-bar__fill" style={{ width: `${pct}%` }} />
      </span>
      <span className="beat-bar__time">{(left / 1000).toFixed(1)}s</span>
    </div>
  );
}

/** Persistent action section below the room art: player skills, combat controls, aspects, and room actions. */
/** A draught kind's bottle, with how many drinks of it you carry in its corner. */
function DraughtIcon({ kind, count }: { kind: DraughtKind; count: number }) {
  return (
    <span className={`draught-icon${count === 0 ? ' draught-icon--empty' : ''}`} aria-hidden="true">
      <img src={`/images/ui/draught-${kind}.webp`} alt="" />
      <span className="draught-icon__count">{count}</span>
    </span>
  );
}

export function ActionPanel({
  boardSlot,
  hideBoard,
  showProse = true,
  altarButton = false,
  world,
  state,
  fighting,
  ways,
  steps,
  hints,
  onAim: _onAim,
  onCommand,
  onTap,
  menu: _menu,
  aiming,
  onSkill,
  onMove,
  onSkillTarget,
  onUseSkillOn,
  fxMobs,
  party,
  lastHeal,
  soundEnabled,
  leading = false,
  pickUp: _pickUp,
  wasDragged: _wasDragged,
  onHoverItem: _onHoverItem,
  onCloseBattlefield,
  onLoot,
  inlineBoard = false,

  combatBeatMs = DEFAULT_COMBAT_BEAT_MS,
  onPace,
  nextCombatAt,
  disabled,
}: ActionPanelProps) {
  const { character } = state;
  const { hp } = character;
  const spirit = Math.floor(playerSpirit(state));
  const shield = heldShield(world, character);
  const skills = skillsReady(state);
  /** Skills that must be pointed at one friend, for the menu on an ally's token. */
  const friendSkills = skills.filter((skill) => skillAim(skill) === 'friend').map((skill) => skill.name);
  const mobs = mobsHere(world, state);
  const chance = Math.round(fleeChance(world, state));
  const target = mobs.find((mob) => mob.id === state.combatTarget);
  const hurt = hp.current < hp.max;
  const wait = draughtWait(state);
  const heavy = tooHeavy(world, character);
  const locked = lockedCards(character);

  const consumables = character.inventory.filter(({ itemId }) => {
    const item = world.items[itemId];
    if (!item) return false;
    if (item.draught) return true;
    if (!fighting && item.food) return true;
    return false;
  });

  // The three draughts on both boards: what you would drink next of each, and how many drinks you carry.
  const mostSpirit = maxSpirit(character);
  const draughtSlots = (['health', 'spirit', 'twin'] as const).map((kind) => {
    const { item, drinks } = nextDraught(world, state, kind);
    const share = draughtShare(kind === 'twin' ? 'combined' : kind);
    return {
      kind,
      item,
      drinks,
      needed: kind === 'health' ? hurt : kind === 'spirit' ? spirit < mostSpirit : hurt || spirit < mostSpirit,
      gain:
        kind === 'health'
          ? `+${Math.round(share.health * 100)}% HP`
          : kind === 'spirit'
            ? `+${Math.round(share.spirit * 100)}% SP`
            : `+${Math.round(share.health * 100)}% HP & SP`,
      label: kind === 'health' ? 'HP Draught' : kind === 'spirit' ? 'SP Draught' : 'Twin Draught',
      key: kind === 'health' ? 'H' : kind === 'spirit' ? 'S' : 'T',
    };
  });
  const renderDraught = (slot: (typeof draughtSlots)[number], inFight: boolean) => {
    const queued = inFight && Boolean(slot.item && state.healing === slot.item.id);
    const ready = Boolean(slot.item && !disabled && slot.needed && wait === 0);
    const status = queued ? 'queued' : !slot.item ? 'none' : wait > 0 ? `wait ${wait}b` : !slot.needed ? 'full' : slot.gain;
    return (
      <button
        key={slot.kind}
        type="button"
        className={`micro-card micro-card--draught${queued ? ' is-active' : ''}`}
        aria-pressed={inFight ? queued : undefined}
        disabled={!slot.item || (!ready && !queued)}
        title={
          slot.item
            ? `${slot.item.name}: ${slot.gain} a drink, ${slot.drinks} ${slot.drinks === 1 ? 'drink' : 'drinks'} carried`
            : `No ${slot.label.toLowerCase()}`
        }
        onClick={() => {
          if (queued) onCommand('cancel');
          else if (ready && slot.item) onCommand(`drink ${slot.item.name.toLowerCase()}`);
        }}
      >
        <DraughtIcon kind={slot.kind} count={slot.drinks} />
        <span className="micro-card__label">
          {slot.label}
          <small>{status}</small>
        </span>
        <span className={`micro-card__key${slot.kind === 'health' ? ' micro-card__key--hp' : ''}`}>{slot.key}</span>
      </button>
    );
  };

  /** Stealth and the weapon stance: tiles of their own, just ahead of the draughts. */
  const renderStance = (inFight: boolean) => {
    const ranged = state.character.readied === 'ranged';
    return (
      <>
        <button
          type="button"
          className={`micro-card micro-card--stance${state.stealth ? ' is-active' : ''}`}
          aria-pressed={Boolean(state.stealth)}
          aria-disabled={inFight || undefined}
          disabled={inFight || disabled || (!state.stealth && Boolean(heavy))}
          title={
            inFight
              ? 'Stealth cannot change in a fight'
              : heavy
                ? `Blocked by heavy ${heavy.shortName}`
                : state.stealth
                  ? 'Turn stealth off'
                  : 'Move quietly into rooms'
          }
          onClick={() => !inFight && onCommand('stealth')}
        >
          <img className="micro-card__icon" src={trainableIconSrc('stealth')} alt="" draggable={false} />
          <span className="micro-card__label">Stealth: {state.stealth ? 'On' : 'Off'}</span>
        </button>
        <button
          type="button"
          className={`micro-card micro-card--stance${ranged ? ' is-active' : ''}`}
          aria-pressed={ranged}
          aria-label={ranged ? 'Weapon stance: Ranged. Switch to melee' : 'Weapon stance: Melee. Switch to ranged'}
          disabled={disabled}
          title={ranged ? 'Fighting ranged — switch to melee (swap)' : 'Fighting melee — switch to ranged (swap)'}
          onClick={() => onCommand('swap')}
        >
          <span className={`micro-card__icon stance-icon stance-icon--${ranged ? 'ranged' : 'melee'}`} aria-hidden="true">
            <img src="/images/commands/swap.webp" alt="" draggable={false} />
          </span>
          <span className="micro-card__label">Stance: {ranged ? 'Ranged' : 'Melee'}</span>
        </button>
      </>
    );
  };

  // Human-readable name of whatever is queued for the next combat beat.
  const queuedLabel = state.healing
    ? state.healing.startsWith(SKILL_PREFIX)
      ? `${state.healing.slice(SKILL_PREFIX.length)}${state.aidTo && state.aidTo !== character.name ? ` → ${state.aidTo}` : ''}`
      : `Drink ${world.items[state.healing]?.name ?? state.healing}`
    : undefined;

  /** Compact Aspects strip: clickable out of combat, live read-only readout in combat. */
  const renderAspects = () => {
    if (locked.length === 0) return null;
    if (fighting) {
      const active = locked
        .map((card) => {
          const kit = ROYAL_KITS[card];
          const chosen = character.aspects?.[card];
          const aspect = chosen !== undefined ? kit?.aspects[chosen] : undefined;
          return aspect ? { card, name: aspect.name, does: aspect.does.join(' ') } : null;
        })
        .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
      if (active.length === 0) return null;
      return (
        <div className="aspect-strip aspect-strip--combat" aria-label="Active aspects">
          <span className="aspect-strip__title">Aspects</span>
          {active.map((entry) => (
            <span key={entry.card} className="aspect-pill" title={`${entry.card}: ${entry.does}`}>
              {entry.name}
            </span>
          ))}
        </div>
      );
    }
    return (
      <div className="action-panel__group">
        <div className="action-panel__head">
          <h3>Aspects</h3>
          {character.level < ASPECT_LEVEL && (
            <span className="faint action-panel__empty">Unlocks at level {ASPECT_LEVEL}</span>
          )}
        </div>
        <div className="aspect-strip">
          {locked.map((card) => {
            const kit = ROYAL_KITS[card];
            if (!kit) return null;
            return (
              <div key={card} className="aspect-strip__card">
                <span className="faint aspect-strip__card-name">{card}</span>
                {kit.aspects.map((aspect, index) => {
                  const chosen = character.aspects?.[card] === index;
                  return (
                    <button
                      key={aspect.name}
                      type="button"
                      className={`command__hint${chosen ? ' is-active' : ''}`}
                      aria-pressed={chosen}
                      disabled={disabled || character.level < ASPECT_LEVEL}
                      title={aspect.does.join(' ')}
                      onClick={() => onCommand(aspect.name)}
                    >
                      {aspect.name.replace(/^Aspect of (?:the )?/i, '')}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Which of the player's units takes the next order. A Synthetic Anomaly in the group can be led the same way.
  const [selectedUnitId, setSelectedUnitId] = useState(PLAYER_UNIT);
  const wanted = selectedUnitId === PLAYER_UNIT || leading ? selectedUnitId : PLAYER_UNIT;
  const selectedUnit = state.battlefield?.units[wanted] ? wanted : PLAYER_UNIT;

  // The grid stays in the scene after combat while living mobs or loot remain.
  const board = state.battlefield && !hideBoard ? (
    <BattlefieldOverlay
      world={world}
      state={state}
      mobs={mobs}
      selectedUnitId={selectedUnit}
      aimingSkill={aiming}
      onSelectUnit={(unitId) => {
        if (unitId === PLAYER_UNIT || leading) setSelectedUnitId(unitId);
      }}
      onMoveUnit={onMove}
      onSelectTarget={onSkillTarget}
      onUseSkillOn={onUseSkillOn}
      supportSkills={friendSkills}
      fxMobs={fxMobs}
      party={party}
      lastHeal={lastHeal}
      active={fighting}
      combatBeatMs={combatBeatMs}
      soundEnabled={soundEnabled}
      onClose={onCloseBattlefield}
      onLoot={onLoot}
      onCommand={onCommand}
    />
  ) : null;
  // Away from this panel the board stands in a window of its own, not this panel's.
  // A missing slot must not fall back to this panel on desktop: that paints the grid under the action tiles.
  const battlefield =
    board && boardSlot
      ? createPortal(<DockContext.Provider value={boardSlot.dock}>{board}</DockContext.Provider>, boardSlot.element)
      : board && inlineBoard
        ? board
        : null;

  if (fighting) {

    const arts = ART_IDS.filter((id) => state.character.arts?.[id] && usable(id) && !('passive' in ARTS[id]));
    const canAmbush = Boolean(target && state.unseen === state.locationId && !state.combat);

    return (
      <section className="action-panel action-panel--combat" aria-label="Combat command panel">
        {battlefield}

        <div className="fight-panel__header combat-bar">
          <BeatTimer beatMs={combatBeatMs} nextAt={nextCombatAt} />
          {onPace && (
            <label
              className="fight-panel__pace"
              title="How long each combat round lasts. Longer rounds give you more time to plan; everyone in a shared realm beats together."
            >
              <span>Round</span>
              <select
                value={combatBeatMs}
                disabled={disabled}
                onChange={(event) => onPace(Number(event.target.value) as CombatBeatMs)}
              >
                {COMBAT_BEAT_CHOICES.map((ms) => (
                  <option key={ms} value={ms}>
                    {(ms / 1000).toFixed(1)}s
                  </option>
                ))}
              </select>
            </label>
          )}
          {shield && (
            <span className="fight-panel__shield" title={`${known(shield.item).name}: ${shield.left}/${shield.of}`}>
              Shield {shield.left}/{shield.of}
            </span>
          )}
          <span className="combat-bar__badge">Fighting</span>
        </div>

        {(renderAspects() || queuedLabel) && (
          <div className="fight-panel__header">
            {renderAspects()}
            {queuedLabel && (
              <div className="fight-panel__queued" role="status">
                <span>
                  Next: <strong>{queuedLabel}</strong>
                </span>
                <button type="button" disabled={disabled} onClick={() => onCommand('cancel')}>
                  ×
                </button>
              </div>
            )}
          </div>
        )}

        {aiming && (
          <p className="fight-panel__aiming" role="status">
            {aiming}: click a lit portrait.
            <button type="button" onClick={() => onSkill(aiming)}>
              Cancel
            </button>
          </p>
        )}

        {selectedUnit !== PLAYER_UNIT && (
          <p className="fight-panel__aiming" role="status">
            Leading {selectedUnit}.
            <button type="button" onClick={() => setSelectedUnitId(PLAYER_UNIT)}>
              Back to me
            </button>
          </p>
        )}

        {skills.length === 0 && (
          <p className="hotbar__empty faint">Auto-attacking each beat · lock a Royal card on the Deck tab for abilities.</p>
        )}

        {/* Every command is a tile in one free-flowing grid: the Royal skills, weapon techniques,
            stance, draughts and the fight's three commands all take their turn in the flow. */}
        <ActionTiles
          count={
            skills.length +
            (canAmbush && target ? 1 : 0) +
            arts.length +
            2 +
            draughtSlots.length +
            3
          }
          label="Combat commands"
        >
          {skills.map((skill, index) => {
            const skillCooldown = skillWait(state, skill);
            const cost = skillCost(state, skill);
            const queued = state.healing === `${SKILL_PREFIX}${skill.name}`;
            const inRange = canUseRoyalSkill(state.battlefield, PLAYER_UNIT, skill.name, state.combatTarget);
            const ready = !disabled && skillCooldown === 0 && spirit >= cost && inRange;
            const unready = !ready && !queued;
            const metaText = queued
              ? 'queued · click to cancel'
              : !inRange
                ? 'out of range'
                : skillCooldown > 0
                  ? `wait ${skillCooldown}b`
                  : spirit < cost
                    ? `need ${cost} SP`
                    : `${cost} SP`;
            const iconSrc = skillIconSrc(skill.name);
            return (
              <button
                key={`hotbar-${skill.name}`}
                type="button"
                className={[
                  'action-card',
                  'action-card--skill',
                  aiming === skill.name || queued ? 'is-active' : '',
                  unready ? 'is-unready' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={aiming === skill.name || queued}
                aria-disabled={unready}
                title={skillText(state, skill)}
                onClick={() => {
                  if (queued) onCommand('cancel');
                  else if (ready) onSkill(skill.name);
                }}
              >
                <span className="action-card__icon" aria-hidden="true">
                  {iconSrc && <img src={iconSrc} alt="" draggable={false} />}
                </span>
                <span className="action-card__text">
                  <span className="action-card__title">{skill.name}</span>
                  <span className={`action-card__sub${ready ? ' action-card__sub--sp' : ''}`}>{metaText}</span>
                </span>
                {index < 6 && <span className="action-card__key">{index + 1}</span>}
              </button>
            );
          })}

          {canAmbush && target && (
            <button
              type="button"
              className="micro-card micro-card--skill"
              disabled={disabled}
              title="Strike before you are seen"
              onClick={() => onCommand(`ambush ${target.def.shortName.toLowerCase()}`)}
            >
              <img className="micro-card__icon" src={trainableIconSrc('stealth')} alt="" draggable={false} />
              <span className="micro-card__label">Ambush</span>
            </button>
          )}
          {arts.map((id) => (
            <button
              key={id}
              type="button"
              className="micro-card micro-card--skill"
              disabled={disabled || !target}
              title={tierOf(state, id)?.says}
              onClick={() => onCommand(ARTS[id].name.toLowerCase())}
            >
              <img className="micro-card__icon" src={artIconSrc(id)} alt="" draggable={false} />
              <span className="micro-card__label">{ARTS[id].name}</span>
              <span className="micro-card__key">{tierOf(state, id)?.spirit ? `${tierOf(state, id)?.spirit} SP` : 'free'}</span>
            </button>
          ))}

          {renderStance(true)}

          {draughtSlots.map((slot) => renderDraught(slot, true))}

          <button
            type="button"
            className="micro-card micro-card--attack"
            disabled={disabled || !target}
            title={target ? `Strike the ${target.def.shortName}` : 'No foe chosen'}
            onClick={() => target && onCommand(`attack ${target.def.shortName}`)}
          >
            <span className="micro-card__icon micro-card__icon--tile" aria-hidden="true">
              <CommandPicture command="attack" size={36} />
            </span>
            <span className="micro-card__label">Attack {target ? capital(target.def.shortName) : ''}</span>
            <span className="micro-card__key">A</span>
          </button>
          <button
            type="button"
            className="micro-card"
            disabled={disabled || !target}
            title={target ? `Size up the ${target.def.shortName}` : 'No foe chosen'}
            onClick={() => target && onCommand(`consider ${target.def.shortName}`)}
          >
            <span className="micro-card__icon micro-card__icon--tile" aria-hidden="true">
              <CommandPicture command="look" size={36} />
            </span>
            <span className="micro-card__label">Consider</span>
            <span className="micro-card__key">C</span>
          </button>
          <button
            type="button"
            className="micro-card micro-card--flee"
            disabled={disabled || ways.length === 0}
            title={ways.length > 0 ? `Flee any way (${chance}% chance)` : 'There is no way out'}
            onClick={() => onCommand('flee')}
          >
            <span className="micro-card__icon micro-card__icon--tile" aria-hidden="true">
              <CommandPicture command="go" size={36} />
            </span>
            <span className="micro-card__label">Flee {chance}%</span>
            <span className="micro-card__key">F</span>
          </button>
        </ActionTiles>
      </section>
    );
  }

  // Out of combat: only show opening skills when a foe is present in the room.
  const openSkills = mobs.length > 0 ? skills.filter((skill) => !isSupport(skill)) : [];

  const room = world.locations[state.locationId];
  const roomObjects = (room?.objects ?? [])
    .map((id) => world.objects[id])
    .filter((obj): obj is GameObject => Boolean(obj));
  const hasGroundLoot = (state.ground[state.locationId]?.length ?? 0) > 0;
  const atAltar = roomObjects.some((obj) => obj.actions.includes('offer'));
  const offerXp = atAltar ? miniatureXp(world, character) : 0;

  /** Every room command once, the room's own first: up to three become cards, the rest a grid that wraps. */
  const actions: RoomAction[] = [];
  const seen = new Set<string>();
  const add = (action: RoomAction) => {
    const key = action.command.toLowerCase().replace(/\s+/g, ' ').trim();
    if (seen.has(key)) return;
    seen.add(key);
    actions.push(action);
  };
  if (offerXp > 0 && !altarButton) {
    add({ command: 'offer miniatures', title: 'Offer Miniatures', sub: `+${offerXp} XP`, lead: true, gold: true });
  }
  for (const step of [...steps]
    .filter((step) => !altarButton || step.command.toLowerCase() !== 'offer miniatures')
    .sort((a, b) => Number(b.ready) - Number(a.ready))) {
    add({ ...describeCommand(step.command, roomObjects), tap: true, ready: step.ready, lead: true });
  }
  for (const command of hints) {
    add({ ...describeCommand(command, roomObjects), tap: true, lead: !GENERAL.has(command.toLowerCase()) });
  }
  if (hasGroundLoot) add({ command: 'get all', title: 'Get All' });
  for (const command of ['look', 'scan', 'search room']) add({ command, title: capital(command) });
  if (state.resting) add({ command: 'stand', title: 'Stand Up' });
  else if (hurt) add({ command: 'rest', title: 'Rest' });
  for (const { itemId, qty } of consumables) {
    const item = world.items[itemId];
    if (item?.food) add({ command: `eat ${item.name.toLowerCase()}`, title: `Eat ${item.shortName}${qty > 1 ? ` ×${qty}` : ''}` });
  }
  add({ command: 'affects', title: 'Affects' });
  add({ command: 'recall', title: 'Recall' });

  // The altar first, then whoever is here to talk to, then the rest of the room.
  const rank = (action: RoomAction) => (action.gold ? 0 : TALK.has(action.command.split(' ')[0] ?? '') ? 1 : 2);
  const leads = actions
    .filter((action) => action.lead && action.ready !== false)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 3);
  const rest = actions.filter((action) => !leads.includes(action));
  const ordered = [...leads, ...rest];
  const keyOf = (action: RoomAction) => {
    const index = ordered.indexOf(action);
    return index < 9 ? String(index + 1) : index === 9 ? '0' : undefined;
  };
  const run = (action: RoomAction) => {
    if (action.ready === false) return;
    if (action.tap) onTap(action.command);
    else onCommand(action.command);
  };


  return (
    <section className="action-panel action-panel--explore" aria-label="Exploration command panel">
      {battlefield}
      {aiming && (
        <p className="fight-panel__aiming" role="status">
          {aiming}: choose a lit foe portrait to open the fight.
          <button type="button" onClick={() => onSkill(aiming)}>
            Cancel
          </button>
        </p>
      )}

      {!disabled && <DigitKeys actions={ordered} onRun={run} />}
      {showProse && room && <p className="stage-prose">{room.description}</p>}

      {/* Every command is a tile in one free-flowing grid. Nothing is pinned to a row or a corner:
          the room's own actions, skills, stance and draughts all share the same flow. */}
      <ActionTiles
        count={leads.length + openSkills.length + rest.length + 2 + draughtSlots.length}
        label="Room actions"
      >
        {leads.map((action) => (
          <button
            key={action.command}
            type="button"
            className={`action-card${action.gold ? ' action-card--primary' : ''}`}
            disabled={disabled || action.ready === false}
            title={action.ready === false ? 'Something has to come first' : action.command}
            onClick={() => run(action)}
          >
            <span className="action-card__icon" aria-hidden="true">
              {action.face ? (
                <Portrait of="people" id={action.face.id} name={action.face.name} />
              ) : (
                <CommandPicture command={action.command} size={24} />
              )}
            </span>
            <span className="action-card__text">
              <span className="action-card__title">{action.title}</span>
              {action.sub && <span className="action-card__sub">{action.sub}</span>}
            </span>
            {keyOf(action) && <span className="action-card__key">{keyOf(action)}</span>}
          </button>
        ))}

        {openSkills.map((skill) => {
          const cost = skillCost(state, skill);
          const canOpen = !disabled && spirit >= cost;
          const iconSrc = skillIconSrc(skill.name);
          return (
            <button
              key={skill.name}
              type="button"
              className={`micro-card micro-card--skill${aiming === skill.name ? ' is-active' : ''}`}
              aria-pressed={aiming === skill.name}
              disabled={!canOpen}
              title={`${skill.name} (${cost} sp): ${skillText(state, skill)}`}
              onClick={() => {
                if (canOpen) onSkill(skill.name);
              }}
            >
              {iconSrc && <img className="micro-card__icon" src={iconSrc} alt="" draggable={false} />}
              <span className="micro-card__label">{skill.name}</span>
              <span className="micro-card__key">{cost} sp</span>
            </button>
          );
        })}

        {rest.map((action) => (
          <button
            key={action.command}
            type="button"
            className="micro-card"
            data-command={action.command}
            disabled={disabled || action.ready === false}
            title={action.ready === false ? 'Something has to come first' : action.command}
            onClick={() => run(action)}
          >
            <span className="micro-card__icon" aria-hidden="true">
              <CommandPicture command={action.command} size={18} />
            </span>
            <span className="micro-card__label">{action.title}</span>
            {keyOf(action) && <span className="micro-card__key">{keyOf(action)}</span>}
          </button>
        ))}

        {renderStance(false)}

        {draughtSlots.map((slot) => renderDraught(slot, false))}
      </ActionTiles>
    </section>
  );
}

function ActionTiles({ count, label, children }: { count: number; label: string; children: ReactNode }) {
  const { ref, style } = useActionTileFit(count);
  return (
    <div ref={ref} className="micro-grid action-tiles" aria-label={label} style={style}>
      {children}
    </div>
  );
}

interface RoomAction {
  command: string;
  title: string;
  sub?: string;
  /** Sent as a tap, which may ask before it rolls. */
  tap?: boolean;
  /** False while something has to come first. */
  ready?: boolean;
  /** One of the room's own: it may take a card. */
  lead?: boolean;
  gold?: boolean;
  /** Whose face goes on the card. */
  face?: { id: string; name: string };
}

const TALK = new Set(['talk', 'ask', 'greet', 'hail']);

/** The painted picture for a command, in public/images/commands, by the verb it starts with. */
function commandFile(command: string): string | undefined {
  const lower = command.trim().toLowerCase();
  const verb = lower.split(/\s+/)[0] ?? '';
  if (lower.startsWith('search')) return 'search';
  if (lower.startsWith('offer')) return 'offer';
  if (lower.startsWith('get all') || ['get', 'take', 'loot'].includes(verb)) return 'get-all';
  const by: Record<string, string> = {
    look: 'look', examine: 'look', inspect: 'look', scan: 'scan', read: 'read', affects: 'affects', status: 'affects',
    areas: 'areas', map: 'areas', travel: 'areas', recall: 'recall', home: 'recall', rest: 'rest', sleep: 'rest',
    meditate: 'meditate', stand: 'stand', drink: 'drink', list: 'shop-list', buy: 'shop-list', sell: 'shop-list', shop: 'shop-list',
    go: 'exit', enter: 'exit', climb: 'exit', descend: 'exit', open: 'open', unlock: 'open', pick: 'pick',
    attack: 'attack', kill: 'attack', fight: 'attack', stealth: 'stealth', hide: 'stealth', sneak: 'stealth',
    pull: 'pull', push: 'pull', lever: 'pull', talk: 'talk', ask: 'talk', greet: 'talk', hail: 'talk', group: 'group', follow: 'group',
    swap: 'swap', switch: 'swap',
    listen: 'listen', hear: 'listen', eavesdrop: 'listen', disarm: 'disarm', defuse: 'disarm', disable: 'disarm',
    force: 'force', pry: 'force', equip: 'equip', wield: 'equip', wear: 'equip', don: 'equip', hold: 'equip',
    eat: 'eat', swallow: 'eat', dig: 'dig', excavate: 'dig',
    cut: 'cut', slash: 'cut', slice: 'cut', saw: 'cut', rip: 'cut', tear: 'cut', hack: 'cut',
  };
  return by[verb];
}

/** A command's painted picture, or the old line icon where it has none yet. */
function CommandPicture({ command, size }: { command: string; size: number }) {
  const file = commandFile(command);
  return file ? (
    <img src={`/images/commands/${file}.webp`} alt="" width={size} height={size} className="command-picture" />
  ) : (
    <Icon kind={commandIcon(command)} size={size} />
  );
}

/** Maps a room or utility command to a crisp monochrome icon from Icons.tsx. */
function commandIcon(command: string): IconKind {
  const lower = command.trim().toLowerCase();
  const verb = lower.split(/\s+/)[0] ?? '';
  if (lower.startsWith('search') || verb === 'scan') return 'perception';
  if (verb === 'look' || verb === 'examine' || verb === 'read' || verb === 'inspect') return 'lore';
  if (verb === 'recall' || verb === 'home') return 'map_altar';
  if (verb === 'areas' || verb === 'map' || verb === 'travel') return 'tracking';
  if (verb === 'affects' || verb === 'status') return 'shield';
  if (verb === 'rest' || verb === 'meditate' || verb === 'sleep' || verb === 'drink') return 'meditation';
  if (verb === 'list' || verb === 'buy' || verb === 'sell' || verb === 'shop') return 'map_shop';
  if (verb === 'go' || verb === 'enter' || verb === 'climb' || verb === 'descend') return 'map_exit';
  if (verb === 'open' || verb === 'unlock' || verb === 'pick') return 'lockpicking';
  if (verb === 'get' || verb === 'take' || verb === 'loot') return 'coins';
  if (verb === 'attack' || verb === 'kill' || verb === 'fight') return 'combat';
  if (verb === 'stealth' || verb === 'hide' || verb === 'sneak') return 'stealth';
  if (verb === 'pull' || verb === 'push' || verb === 'lever') return 'athletics';
  if (verb === 'offer') return 'miniature';
  if (TALK.has(verb)) return 'haggling';
  if (verb === 'listen' || verb === 'hear' || verb === 'eavesdrop') return 'perception';
  if (verb === 'disarm' || verb === 'defuse' || verb === 'disable') return 'disarm';
  if (verb === 'force' || verb === 'pry' || verb === 'dig' || verb === 'excavate') return 'athletics';
  if (verb === 'equip' || verb === 'wield' || verb === 'wear' || verb === 'don' || verb === 'hold') return 'weapon';
  if (verb === 'eat' || verb === 'swallow') return 'food';
  if (verb === 'cut' || verb === 'slash' || verb === 'slice' || verb === 'saw' || verb === 'rip' || verb === 'tear' || verb === 'hack') return 'misc';
  return 'perception';
}

/** Commands every room has: they go in the grid, never on a card. */
const GENERAL = new Set(['look', 'scan', 'search', 'search room', 'recall', 'affects', 'get all']);
const SMALL = new Set(['a', 'an', 'the', 'to', 'of', 'at', 'on', 'in', 'with', 'from', 'about', 'into']);

function capital(text: string): string {
  return text
    .split(' ')
    .map((word, index) => (index > 0 && SMALL.has(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(' ');
}

const VERB_NOTE: Record<string, string> = {
  examine: 'Look closer',
  look: 'Look closer',
  read: 'Read it',
  talk: 'Speak',
  ask: 'Ask',
  greet: 'Greet',
  open: 'Open it',
  get: 'Take it',
  take: 'Take it',
  search: 'Search',
  climb: 'Climb',
  pull: 'Pull',
  push: 'Push',
  list: 'See wares',
  buy: 'Buy',
  sell: 'Sell',
};

/** "talk to ashlin" → Talk to Ashlin the Scholar, with the face of whoever it names. */
function describeCommand(command: string, objects: GameObject[]): RoomAction {
  const words = command.toLowerCase().split(/\s+/);
  const at = words.findIndex((word, index) => index > 0 && objects.some((obj) => obj.keywords.includes(word)));
  const obj = at > 0 ? objects.find((each) => each.keywords.includes(words[at]!)) : undefined;
  const verb = words[0] ?? '';
  const title = obj ? `${capital(words.slice(0, at).join(' '))} ${capital(obj.shortName)}` : capital(command);
  const person = obj && (obj.greeting || obj.topics?.length || TALK.has(verb)) ? obj : undefined;
  return {
    command,
    title,
    sub: obj && obj.name.toLowerCase() !== obj.shortName.toLowerCase() ? obj.name : (VERB_NOTE[verb] ?? undefined),
    face: person ? { id: person.id, name: person.name } : undefined,
  };
}

/** Number keys run the room's actions in the order they are drawn. The keypad walks, so only the top row counts. */
function DigitKeys({ actions, onRun }: { actions: RoomAction[]; onRun: (action: RoomAction) => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || !event.code.startsWith('Digit')) return;
      const active = document.activeElement;
      if (active instanceof HTMLElement && (active.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName))) return;
      if (document.querySelector('dialog[open]')) return;
      const digit = event.code.slice('Digit'.length);
      const action = actions[digit === '0' ? 9 : Number(digit) - 1];
      if (!action || action.ready === false) return;
      event.preventDefault();
      onRun(action);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return null;
}
