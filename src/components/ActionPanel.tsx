import { known } from '../engine/lore';
import { ARTS, ART_IDS } from '../data/combatSkills';
import { tierOf, usable } from '../engine/artFight';
import { useEffect, useState } from 'react';
import { heldShield, tooHeavy } from '../models/gear';
import {
  bestHealingDraught,
  draughtPercent,
  draughtWait,
  fleeChance,
  mobsHere,
  playerSpirit,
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
import type { GameState, World } from '../models/types';
import { AutoSettings } from './AutoSettings';
import { BattlefieldOverlay } from './BattlefieldOverlay';
import type { FxFriend, FxMob } from '../app/useCombatFx';
import { skillIconSrc } from '../data/skillIcons';
import type { HoverItem } from './ItemTooltip';
import type { DragPayload } from './useItemDrag';

interface ActionPanelProps {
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
export function ActionPanel({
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
  const hasRestStep = steps.some((step) => step.command === 'rest');
  const heavy = tooHeavy(world, character);
  const locked = lockedCards(character);

  const consumables = character.inventory.filter(({ itemId }) => {
    const item = world.items[itemId];
    if (!item) return false;
    if (item.draught) return true;
    if (!fighting && item.food) return true;
    return false;
  });

  const bestHeal = bestHealingDraught(world, state);
  const bestHealQty = bestHeal
    ? character.inventory
        .filter(({ itemId }) => itemId === bestHeal.id)
        .reduce((sum, entry) => sum + entry.qty, 0)
    : 0;
  const spiritEntry = character.inventory.find(({ itemId }) => {
    const item = world.items[itemId];
    return Boolean(item?.draught && 'spirit' in item.draught);
  });
  const spiritItem = spiritEntry ? world.items[spiritEntry.itemId] : undefined;
  const spiritAmt = spiritItem ? Math.round(maxSpirit(state.character) * draughtShare('spirit', state.character.level).spirit) : 0;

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

  const [autoOpen, setAutoOpen] = useState(false);
  // Which of the player's units takes the next order. A Synthetic Anomaly in the group can be led the same way.
  const [selectedUnitId, setSelectedUnitId] = useState(PLAYER_UNIT);
  const wanted = selectedUnitId === PLAYER_UNIT || leading ? selectedUnitId : PLAYER_UNIT;
  const selectedUnit = state.battlefield?.units[wanted] ? wanted : PLAYER_UNIT;

  /**
   * The grid outlives the fight: it stays while anything stands in the room and
   * after the last of them falls, until the player closes it.
   */
  const battlefield = state.battlefield ? (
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

  if (fighting) {
    const hpQueued = Boolean(bestHeal && state.healing === bestHeal.id);
    const hpReady = Boolean(bestHeal && !disabled && hurt && wait === 0);
    const spQueued = Boolean(spiritItem && state.healing === spiritItem.id);
    const spReady = Boolean(spiritItem && !disabled && spirit < maxSpirit(state.character) && wait === 0);

    return (
      <section className="action-panel action-panel--combat" aria-label="Combat command panel">
        {/* Row 1: Next Beat countdown + Shield + Active Aspects + Queued/Aiming status */}
        <div className="fight-panel__header">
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

        {battlefield}

        {/* Row 1: Abilities 1-6 */}
        <div className="fight-panel__hotbar" aria-label="Combat abilities">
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
                    ? `need ${cost} sp`
                    : `${cost} sp`;
            const iconSrc = skillIconSrc(skill.name);
            return (
              <button
                key={`hotbar-${skill.name}`}
                type="button"
                className={[
                  'hotbar__btn',
                  'hotbar__btn--skill',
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
                <span className="hotbar__key" aria-hidden="true">
                  {index + 1}
                </span>
                {iconSrc && (
                  <span className="sk-icon-box" aria-hidden="true">
                    <img src={iconSrc} alt="" draggable={false} />
                  </span>
                )}
                <span className="hotbar__info">
                  <span className="hotbar__name">{skill.name}</span>
                  <span className="hotbar__meta">{metaText}</span>
                </span>
              </button>
            );
          })}
          {skills.length === 0 && (
            <span className="hotbar__empty faint">
              Auto-attacking each beat · lock a Royal card on the Cards tab for abilities.
            </span>
          )}
        </div>

        {/* Row 2: Matching Commands Row (HP Draught, SP Draught, Flee, Auto) */}
        <div className="fight-panel__commands" aria-label="Combat commands">
          {bestHeal && (
            <button
              type="button"
              className={[
                'hotbar__btn',
                'hotbar__btn--hp',
                hpQueued ? 'is-active' : '',
                !hpReady && !hpQueued ? 'is-unready' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-pressed={hpQueued}
              aria-disabled={!hpReady && !hpQueued}
              onClick={() => {
                if (hpQueued) onCommand('cancel');
                else if (hpReady) onCommand(`drink ${bestHeal.name.toLowerCase()}`);
              }}
              title={`${bestHeal.name}: +${draughtPercent(state, bestHeal.level)}% health`}
            >
              <span className="hotbar__key" aria-hidden="true">
                H
              </span>
              <span className="hotbar__name">HP Draught{bestHealQty > 1 ? ` ×${bestHealQty}` : ''}</span>
              <span className="hotbar__meta">
                {hpQueued
                  ? 'queued'
                  : wait > 0
                    ? `wait ${wait}b`
                    : !hurt
                      ? 'full HP'
                      : `+${draughtPercent(state, bestHeal.level)}% HP`}
              </span>
            </button>
          )}

          {spiritItem && (
            <button
              type="button"
              className={[
                'hotbar__btn',
                'hotbar__btn--sp',
                spQueued ? 'is-active' : '',
                !spReady && !spQueued ? 'is-unready' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-pressed={spQueued}
              aria-disabled={!spReady && !spQueued}
              onClick={() => {
                if (spQueued) onCommand('cancel');
                else if (spReady) onCommand(`drink ${spiritItem.name.toLowerCase()}`);
              }}
              title={`${spiritItem.name}: +${spiritAmt} spirit`}
            >
              <span className="hotbar__key" aria-hidden="true">
                S
              </span>
              <span className="hotbar__name">
                SP Draught{spiritEntry && spiritEntry.qty > 1 ? ` ×${spiritEntry.qty}` : ''}
              </span>
              <span className="hotbar__meta">
                {spQueued ? 'queued' : wait > 0 ? `wait ${wait}b` : spirit >= maxSpirit(state.character) ? 'full SP' : `+${spiritAmt} sp`}
              </span>
            </button>
          )}

          <button
            type="button"
            className="hotbar__btn hotbar__btn--attack"
            disabled={disabled || !target}
            title={target ? `Strike the ${target.def.shortName}` : 'No foe chosen'}
            onClick={() => target && onCommand(`attack ${target.def.shortName}`)}
          >
            <span className="hotbar__key" aria-hidden="true">
              A
            </span>
            <span className="hotbar__name">Attack</span>
            <span className="hotbar__meta">{target ? target.def.shortName : 'no target'}</span>
          </button>

          <button
            type="button"
            className="hotbar__btn hotbar__btn--consider"
            disabled={disabled || !target}
            title={target ? `Size up the ${target.def.shortName}` : 'No foe chosen'}
            onClick={() => target && onCommand(`consider ${target.def.shortName}`)}
          >
            <span className="hotbar__key" aria-hidden="true">
              C
            </span>
            <span className="hotbar__name">Consider</span>
            <span className="hotbar__meta">size it up</span>
          </button>

          <button
            type="button"
            className="hotbar__btn"
            disabled={disabled}
            aria-pressed={state.character.readied === 'ranged'}
            title="Switch between your melee set and your ranged weapon"
            onClick={() => onCommand('swap')}
          >
            <span className="hotbar__name">{state.character.readied ? 'Ranged' : 'Melee'}</span>
            <span className="hotbar__meta">switch weapons</span>
          </button>

          {target && state.unseen === state.locationId && !state.combat && (
            <button type="button" className="hotbar__btn" disabled={disabled} title="Strike before you are seen" onClick={() => onCommand(`ambush ${target.def.shortName.toLowerCase()}`)}>
              <span className="hotbar__name">Ambush</span>
              <span className="hotbar__meta">12</span>
            </button>
          )}

          {ART_IDS.filter((id) => state.character.arts?.[id] && usable(id) && !('passive' in ARTS[id])).map((id) => (
            <button
              key={id}
              type="button"
              className="hotbar__btn"
              disabled={disabled || !target}
              title={tierOf(state, id)?.says}
              onClick={() => onCommand(ARTS[id].name.toLowerCase())}
            >
              <span className="hotbar__name">{ARTS[id].name}</span>
              <span className="hotbar__meta">{tierOf(state, id)?.spirit || 'free'}</span>
            </button>
          ))}

          {ways.length > 0 && (
            <button
              type="button"
              className="hotbar__btn hotbar__btn--flee"
              disabled={disabled}
              title={`Flee any way (${chance}% chance)`}
              onClick={() => onCommand('flee')}
            >
              <span className="hotbar__name">Flee</span>
              <span className="hotbar__meta">{chance}%</span>
            </button>
          )}

          <button
            type="button"
            className={`hotbar__btn hotbar__btn--auto${autoOpen ? ' is-active' : ''}`}
            aria-expanded={autoOpen}
            onClick={() => setAutoOpen((open) => !open)}
          >
            <span className="hotbar__name">Auto</span>
            <span className="hotbar__meta">{autoOpen ? 'open' : 'settings'}</span>
          </button>
        </div>

        {autoOpen && (
          <div className="fight-panel__auto">
            <AutoSettings state={state} onCommand={onCommand} />
          </div>
        )}
      </section>
    );
  }

  // Out of combat: only show opening skills when a foe is present in the room.
  const openSkills = mobs.length > 0 ? skills.filter((skill) => !isSupport(skill)) : [];

  // Split room-contextual commands into 2 dedicated lines at the bottom of the Command Panel:
  // Line 1: Room object/scenery/NPC interactions & next steps.
  // Line 2: General room & self actions (look, search room, get all, offer, rest/stand, consumables).
  const isGeneralHint = (cmd: string) => cmd === 'look' || cmd === 'search room' || cmd === 'search';
  const roomSpecificHints = hints.filter((cmd) => !isGeneralHint(cmd));
  const roomGeneralHints = hints.filter((cmd) => isGeneralHint(cmd));
  const hasGroundLoot = (state.ground[state.locationId]?.length ?? 0) > 0;
  const atAltar = world.locations[state.locationId]?.objects.some((id) => world.objects[id]?.actions.includes('offer'));
  const hasMiniatures = character.inventory.some(({ itemId }) => Boolean(world.items[itemId]?.miniature));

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

      {/* Top: RPG Panel & Stance Dock (Inventory, Deck, Maps, Stealth, Automated Commands) */}
      <div className="explore-dock" aria-label="Game panels and stance">
        <div className="explore-dock__panels" role="group" aria-label="Open panels">
          <button
            type="button"
            className="dock-btn"
            disabled={disabled}
            title="Open Equipment & Pack (I)"
            onClick={() => onCommand('inventory')}
          >
            <span className="dock-btn__icon" aria-hidden="true">
              🎒
            </span>
            <span className="dock-btn__label">Inventory</span>
            <kbd className="dock-btn__key">I</kbd>
          </button>
          <button
            type="button"
            className="dock-btn"
            disabled={disabled}
            title="Open Royal & Pip Card Deck (C)"
            onClick={() => onCommand('deck')}
          >
            <span className="dock-btn__icon" aria-hidden="true">
              ♠
            </span>
            <span className="dock-btn__label">Deck</span>
            <kbd className="dock-btn__key">C</kbd>
          </button>
          <button
            type="button"
            className="dock-btn"
            disabled={disabled}
            title="Open Area Map"
            onClick={() => onCommand('map')}
          >
            <span className="dock-btn__icon" aria-hidden="true">
              ✦
            </span>
            <span className="dock-btn__label">Area Map</span>
          </button>
          <button
            type="button"
            className="dock-btn"
            disabled={disabled}
            title="Open World Map (M)"
            onClick={() => onCommand('travel')}
          >
            <span className="dock-btn__icon" aria-hidden="true">
              ◎
            </span>
            <span className="dock-btn__label">World Map</span>
            <kbd className="dock-btn__key">M</kbd>
          </button>
        </div>

        <div className="explore-dock__stance">
          <button
            type="button"
            className={`dock-stance${state.stealth ? ' is-active' : ''}`}
            aria-pressed={Boolean(state.stealth)}
            disabled={disabled || (!state.stealth && Boolean(heavy))}
            title={heavy ? `Blocked by heavy ${heavy.shortName}` : state.stealth ? 'Turn stealth off' : 'Move quietly into rooms'}
            onClick={() => onCommand('stealth')}
          >
            <span className="dock-stance__dot" aria-hidden="true" />
            {state.stealth ? 'Stealth: On' : 'Stealth: Off'}
          </button>
          <button
            type="button"
            className="dock-stance"
            disabled={disabled}
            aria-pressed={state.character.readied === 'ranged'}
            title="Switch between your melee set and your ranged weapon"
            onClick={() => onCommand('swap')}
          >
            Weapon: {state.character.readied ? 'Ranged' : 'Melee'}
          </button>
          <AutoSettings state={state} onCommand={onCommand} />
        </div>
      </div>

      {openSkills.length > 0 && (
        <div className="action-panel__group">
          <div className="action-panel__head">
            <h3>Open Fight</h3>
          </div>
          <div className="action-panel__chips">
            {openSkills.map((skill) => {
              const cost = skillCost(state, skill);
              const canOpen = !disabled && spirit >= cost;
              const iconSrc = skillIconSrc(skill.name);
              return (
                <button
                  key={skill.name}
                  type="button"
                  className={`hotbar__btn hotbar__btn--skill${aiming === skill.name ? ' is-active' : ''}${!canOpen ? ' is-unready' : ''}`}
                  aria-pressed={aiming === skill.name}
                  disabled={!canOpen}
                  title={`${skill.name} (${cost} sp): ${skillText(state, skill)}`}
                  onClick={() => {
                    if (canOpen) onSkill(skill.name);
                  }}
                >
                  {iconSrc && (
                    <span className="sk-icon-box" aria-hidden="true">
                      <img src={iconSrc} alt="" draggable={false} />
                    </span>
                  )}
                  <span className="hotbar__info">
                    <span className="hotbar__name">{skill.name}</span>
                    <span className="hotbar__meta">{cost} sp</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom: Always-present core commands (recall, look, scan, search room) + generous room context commands */}
      <div className="cmd-context" aria-label="Room context commands">
        <div className="cmd-context__row" aria-label="Core exploration commands">
          <button
            type="button"
            className="command__hint command__hint--core"
            disabled={disabled}
            title="Recall back to safety in Midgaard"
            onClick={() => onCommand('recall')}
          >
            recall
          </button>
          <button
            type="button"
            className="command__hint command__hint--core"
            disabled={disabled}
            title="Look closely at this room"
            onClick={() => onCommand('look')}
          >
            look
          </button>
          <button
            type="button"
            className="command__hint command__hint--core"
            disabled={disabled}
            title="Scan every open exit for creatures and people nearby"
            onClick={() => onCommand('scan')}
          >
            scan
          </button>
          <button
            type="button"
            className="command__hint command__hint--core"
            disabled={disabled}
            title="Search the room thoroughly for hidden things"
            onClick={() => onCommand('search room')}
          >
            search room
          </button>
          {hasGroundLoot && (
            <button
              type="button"
              className="command__hint command__hint--step"
              disabled={disabled}
              onClick={() => onCommand('get all')}
            >
              get all
            </button>
          )}
          {atAltar && hasMiniatures && (
            <button
              type="button"
              className="command__hint command__hint--step"
              disabled={disabled}
              onClick={() => onCommand('offer miniatures')}
            >
              offer miniatures
            </button>
          )}
          {state.resting ? (
            <button type="button" className="command__hint command__hint--util" disabled={disabled} onClick={() => onCommand('stand')}>
              stand up
            </button>
          ) : (
            hurt && !hasRestStep && (
              <button type="button" className="command__hint command__hint--util" disabled={disabled} onClick={() => onCommand('rest')}>
                rest
              </button>
            )
          )}
          <button
            type="button"
            className="command__hint command__hint--util"
            disabled={disabled}
            title="Show active buffs and effects"
            onClick={() => onCommand('affects')}
          >
            affects
          </button>
          <button
            type="button"
            className="command__hint command__hint--util"
            disabled={disabled}
            title="List known areas and level ranges"
            onClick={() => onCommand('areas')}
          >
            areas
          </button>
          {consumables.map(({ itemId, qty }) => {
            const item = world.items[itemId];
            if (!item) return null;
            if (item.draught) {
              const spirits = 'spirit' in item.draught;
              if (spirits ? spirit >= maxSpirit(state.character) : !hurt) return null;
              return (
                <button
                  key={itemId}
                  type="button"
                  className="command__hint command__hint--util"
                  disabled={disabled || wait > 0}
                  onClick={() => onCommand(`drink ${item.name.toLowerCase()}`)}
                >
                  drink {item.shortName}
                  {qty > 1 ? ` ×${qty}` : ''}
                </button>
              );
            }
            if (item.food) {
              return (
                <button
                  key={itemId}
                  type="button"
                  className="command__hint command__hint--util"
                  disabled={disabled}
                  onClick={() => onCommand(`eat ${item.name.toLowerCase()}`)}
                >
                  eat {item.shortName}
                  {qty > 1 ? ` ×${qty}` : ''}
                </button>
              );
            }
            return null;
          })}
        </div>

        <div className="cmd-context__row" aria-label="Room context interactions">
          {steps.map((step) => (
            <button
              key={step.command}
              type="button"
              className="command__hint command__hint--step"
              onClick={() => onTap(step.command)}
              disabled={disabled || !step.ready}
              title={step.ready ? undefined : 'Something has to come first'}
            >
              {step.command}
            </button>
          ))}
          {roomSpecificHints
            .filter(
              (cmd) =>
                !['recall', 'look', 'scan', 'search room', 'affects', 'areas'].includes(cmd.toLowerCase()) &&
                !steps.some((s) => s.command.toLowerCase() === cmd.toLowerCase()),
            )
            .map((command) => (
              <button
                key={command}
                type="button"
                className="command__hint"
                onClick={() => onTap(command)}
                disabled={disabled}
              >
                {command}
              </button>
            ))}
          {roomGeneralHints
            .filter(
              (cmd) =>
                !['recall', 'look', 'scan', 'search room', 'affects', 'areas'].includes(cmd.toLowerCase()) &&
                !steps.some((s) => s.command.toLowerCase() === cmd.toLowerCase()) &&
                !roomSpecificHints.some((h) => h.toLowerCase() === cmd.toLowerCase()),
            )
            .map((command) => (
              <button
                key={command}
                type="button"
                className="command__hint"
                onClick={() => onTap(command)}
                disabled={disabled}
              >
                {command}
              </button>
            ))}
        </div>
      </div>

      {/* Room description under available commands when exploring (hidden in combat) */}
      {(() => {
        const room = world.locations[state.locationId];
        if (!room) return null;
        return (
          <div className="explore-room-desc" aria-label="Room description">
            <div className="explore-room-desc__head">
              <strong className="explore-room-desc__name">{room.name}</strong>
              {room.area && <span className="explore-room-desc__area">{room.area}</span>}
            </div>
            <p className="explore-room-desc__body">{room.description}</p>
          </div>
        );
      })()}
    </section>
  );
}
