import { known } from '../engine/lore';
import { ARTS, ART_IDS } from '../data/combatSkills';
import { usable } from '../engine/artFight';
import { unlocksLeft, whyNotLearn, TRADE_LEVEL, whyNotTrade } from '../models/arts';
import { useState, type CSSProperties } from 'react';
import { ResizeHandles, clampWindowRect, useFloatingDrag, type WindowRect } from './useFloatingWindow';
import {
  ATTRIBUTE_LABELS,
  ATTRIBUTES,
  EQUIP_SLOTS,
  TRAINABLE,
  ratingParts,
  skillPointsLeft,
  skillRating,
  SKILL_ATTRIBUTES,
  SKILL_LABELS,
  SKILL_SOURCE,
  attributeValue,
} from '../models/character';
import { asPercent } from '../engine/chance';
import { POINTS_MOST } from '../models/difficulty';
import { artHelp, skillHelp } from '../engine/skillHelp';
import { HelpNumbers, useHint } from './Hint';
import { combatNumbers, tenth } from '../engine/gearStats';
import { playerRecovery } from '../engine/recovery';
import { playerSpirit } from '../engine/combat';
import { SPIRIT_SHARE_PER_BEAT, maxSpirit } from '../models/rework';
import { achievedHere, openAchievements } from '../engine/cards';
import { describeFirst } from '../engine/records';
import { achievementMax } from '../models/cards';
import { levelProgress } from '../models/progression';
import type { Character, EquipSlot, GameState, LocationId, SkillId, World } from '../models/types';
import { GEAR_MOST, heldShield, stealthCost, tooHeavy, inUse } from '../models/gear';
import { ATTRIBUTE_USES, LEVEL_MOST, statEffect, statMost, statsLeft } from '../models/stats';
import { casteTitle } from '../models/caste';
import { CardsPane } from './CardsPane';
import { InventoryPane } from './InventoryPane';
import { Minimap } from './Minimap';
import { Portrait } from './Portrait';
import { ItemCard } from './ItemCard';
import { Icon } from './Icons';
import type { HoverItem } from './ItemTooltip';
import type { DragPayload } from './useItemDrag';
import type { Neighbour } from '../net/protocol';
import { portraitOf } from '../data/portraits';

export type PanelTab = 'character' | 'skills' | 'cards' | 'inventory' | 'map';

interface CharacterPanelProps {
  world: World;
  state: GameState;
  tab: PanelTab;
  onTab: (tab: PanelTab) => void;
  onCommand: (command: string) => void;
  onTravel: (locationId: string) => void;
  onHoverItem?: (hover: HoverItem | null) => void;
  nearbyPlayers?: Neighbour[];
  pickUp: (payload: DragPayload) => (event: React.PointerEvent<HTMLElement>) => void;
  wasDragged: () => boolean;
  draggingSlot?: EquipSlot;
  fighting?: boolean;
  pathTarget?: LocationId | null;
  titleId?: string;
  onClose?: () => void;
}

const TABS: { id: PanelTab; label: string }[] = [
  { id: 'character', label: 'Character' },
  { id: 'skills', label: 'Skills' },
  { id: 'cards', label: 'Cards' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'map', label: 'Map' },
];

type TrainableSkill = Exclude<SkillId, 'combat'>;

/** Strictly wired in-game actions for each trainable skill (audited against actions.ts & notice.ts). */
const SKILL_ACTIONS: Record<TrainableSkill, { summary: string; actions: { cmd: string; note: string }[] }> = {
  athletics: {
    summary: 'Raw physical strength and leverage for traversing obstacles and forcing shut barriers.',
    actions: [
      { cmd: 'climb', note: 'Scale walls, ledges, and steep passages.' },
      { cmd: 'descend', note: 'Climb safely down shafts and drop-offs.' },
      { cmd: 'push', note: 'Move heavy stone or obstacles to reveal hidden passages.' },
      { cmd: 'force / break / smash', note: 'Bash open locked doors, chests, and cabinets (makes noise).' },
    ],
  },
  lockpicking: {
    summary: 'Steady hands for opening locks quietly.',
    actions: [
      { cmd: 'pick lock', note: 'Open locked doors and chests without a key or noise.' },
    ],
  },
  disarm: {
    summary: 'Taking the teeth out of a trap before it closes.',
    actions: [{ cmd: 'disarm', note: 'Disable spotted traps on containers or doors before opening or breaking them.' }],
  },
  haggling: {
    summary: 'Paying less and getting more: 2% for each point, to 20%.',
    actions: [{ cmd: 'buy / sell', note: 'Better prices from shopkeepers.' }],
  },
  meditation: {
    summary: 'Gathering spirit quickly while you sit still.',
    actions: [{ cmd: 'meditate', note: 'Spirit returns much faster. Moving, acting or being attacked ends it.' }],
  },
  firstaid: {
    summary: 'Binding your own wounds between fights.',
    actions: [{ cmd: 'bandage', note: 'Recover a fifth of your health or more, out of a fight.' }],
  },
  tracking: {
    summary: 'Reading what is in the next rooms from what it left behind.',
    actions: [{ cmd: 'tracks', note: 'Add a creature\u2019s name to find the way to it.' }],
  },
  perception: {
    summary: 'Reading faint signs and keeping a quarry’s trail through wild ground.',
    actions: [
      { cmd: 'follow / track / trace', note: 'Follow tracks and faint outdoor trails to hidden destinations.' },
    ],
  },
  stealth: {
    summary: 'Moving quietly into rooms without drawing hostile-on-sight foes.',
    actions: [
      { cmd: 'stealth / hide / sneak', note: 'Toggle quiet movement on or off; rolls automatically when entering rooms.' },
      { cmd: 'slip in unseen', note: 'Enter rooms past hostile-on-sight monsters without immediately provoking them.' },
    ],
  },
  lore: {
    summary: 'Knowledge of beasts, their combat skills, and how dangerous a fight will be.',
    actions: [
      { cmd: 'consider <foe>', note: 'Size up a foe and identify its special combat skills and tactics.' },
    ],
  },
};

export function CharacterPanel({
  world,
  state,
  tab,
  onTab,
  onCommand,
  onTravel,
  onHoverItem,
  nearbyPlayers = [],
  pickUp,
  wasDragged,
  draggingSlot,
  fighting = false,
  pathTarget,
  titleId,
  onClose,
}: CharacterPanelProps) {
  const character: Character = state.character;
  const progress = levelProgress(character);
  const pointsLeft = statsLeft(character.attributes, character.level, character.traded);
  const skillPts = skillPointsLeft(character);
  const waitingCards = state.heldCards?.length ?? 0;
  const tabBadge: Partial<Record<PanelTab, number>> = {
    ...(pointsLeft > 0 ? { character: pointsLeft } : {}),
    ...(skillPts > 0 ? { skills: skillPts } : {}),
    ...(waitingCards > 0 ? { cards: waitingCards } : {}),
  };
  const numbers = combatNumbers(world, state);
  const hint = useHint();
  const [shown, setShown] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<TrainableSkill>('athletics');
  const shownItem = shown ? world.items[shown] : undefined;
  const shield = heldShield(world, character);
  const heavy = tooHeavy(world, character);
  const spirit = Math.floor(playerSpirit(state));
  const spiritRegen = tenth(maxSpirit(character) * SPIRIT_SHARE_PER_BEAT);
  const stealthPenalty = EQUIP_SLOTS.reduce((sum, slot) => {
    const id = inUse(character, slot) ? character.equipment[slot] : null;
    const item = id ? world.items[id] : undefined;
    return sum + (item ? stealthCost(item) : 0);
  }, 0);

  // Equipped items affecting the currently inspected skill.
  const skillGear = EQUIP_SLOTS.flatMap((slot) => {
    const id = inUse(character, slot) ? character.equipment[slot] : null;
    const item = id ? world.items[id] : undefined;
    if (!item) return [];
    const bonus = item.bonus?.[selectedSkill] ?? 0;
    const penalty = selectedSkill === 'stealth' ? -stealthCost(item) : 0;
    const total = bonus + penalty;
    if (total === 0 && !(selectedSkill === 'stealth' && item.kind === 'heavy')) return [];
    return [{ slot, item, total, blocksStealth: selectedSkill === 'stealth' && item.kind === 'heavy' }];
  });

  const activeSkillParts = ratingParts(world, character, selectedSkill);
  const activeSkillHeld = character.training?.[selectedSkill] ?? 0;
  const activeSkillInfo = SKILL_ACTIONS[selectedSkill];

  // Undockable floating window mode: move via header drag, resize via bottom-right corner grip.
  const [undocked, setUndocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('watchtower-char-undocked') === '1';
    } catch {
      return false;
    }
  });
  const [floatRect, setFloatRect] = useState<{ x: number; y: number; w: number; h: number }>(() => {
    try {
      const raw = localStorage.getItem('watchtower-char-rect');
      if (raw) {
        const parsed = JSON.parse(raw) as { x: number; y: number; w: number; h: number };
        if (parsed.w >= 460 && parsed.h >= 340) return parsed;
      }
    } catch {
      // Ignore storage errors.
    }
    return { x: 48, y: 68, w: 920, h: 640 };
  });
  const [mapRect, setMapRect] = useState<{ x: number; y: number; w: number; h: number }>(() => {
    try {
      const raw = localStorage.getItem('watchtower-map-rect');
      if (raw) {
        const parsed = JSON.parse(raw) as { x: number; y: number; w: number; h: number };
        if (parsed.w >= 460 && parsed.h >= 340) return parsed;
      }
    } catch {
      // Ignore storage errors.
    }
    const w = Math.round(Math.min(1280, Math.max(520, (typeof window !== 'undefined' ? window.innerWidth : 1366) * 0.88)));
    const h = Math.round(Math.min(820, Math.max(420, (typeof window !== 'undefined' ? window.innerHeight : 860) * 0.84)));
    const x = Math.round(((typeof window !== 'undefined' ? window.innerWidth : 1366) - w) / 2);
    const y = Math.max(54, Math.round(((typeof window !== 'undefined' ? window.innerHeight : 860) - h) / 2));
    return { x, y, w, h };
  });
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);

  const toggleUndock = () => {
    setUndocked((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('watchtower-char-undocked', next ? '1' : '0');
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  };

  const isMapPopup = tab === 'map';
  const activeRect: WindowRect = isMapPopup ? mapRect : floatRect;
  const setActiveRect = isMapPopup ? setMapRect : setFloatRect;
  const activeRectKey = isMapPopup ? 'watchtower-map-rect' : 'watchtower-char-rect';
  // A phone has no room for a loose window: there the panel always fills its place.
  const narrow =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(max-width: 959px), (orientation: landscape) and (max-height: 560px)').matches;
  const isFloating = !narrow && (undocked || isMapPopup);

  const commitRect = (rect: WindowRect) => {
    const next = clampWindowRect(rect, 460, 340);
    setActiveRect(next);
    try {
      localStorage.setItem(activeRectKey, JSON.stringify(next));
    } catch {
      // Ignore storage errors.
    }
  };

  const win = useFloatingDrag({
    active: isFloating,
    locked: maximized,
    rect: activeRect,
    minW: 460,
    minH: 340,
    onChange: setActiveRect,
    onCommit: commitRect,
  });

  const floatingStyle: CSSProperties | undefined =
    isFloating && !maximized
      ? minimized
        ? { left: activeRect.x, top: activeRect.y, width: activeRect.w, height: 'auto', zIndex: win.zIndex }
        : { left: activeRect.x, top: activeRect.y, width: activeRect.w, height: activeRect.h, zIndex: win.zIndex }
      : maximized
        ? { zIndex: win.zIndex }
        : undefined;

  return (
    <section
      className={[
        'panel',
        'character',
        'character--overlay',
        tab === 'map' ? 'character--map-full' : '',
        isFloating ? 'character--floating' : '',
        maximized ? 'win--maximized' : '',
        minimized ? 'win--minimized' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={floatingStyle}
      aria-labelledby={titleId}
      onPointerDown={isFloating ? () => win.bringToFront() : undefined}
    >
      {titleId && (
        <h2 id={titleId} className="visually-hidden">
          Character menu
        </h2>
      )}
      <div
        className={`character__header-bar${isFloating && !maximized ? ' is-draggable' : ''}`}
        onPointerDown={win.startMove}
        onPointerMove={win.onPointerMove}
        onPointerUp={win.onPointerUp}
        onPointerCancel={win.onPointerCancel}
        onDoubleClick={(event) => {
          if ((event.target as HTMLElement).closest('button')) return;
          setMinimized(false);
          setMaximized((prev) => !prev);
        }}
      >
        <div className="character__id-strip">
          <div className="character__id-avatar">
            <Portrait of="people" id={portraitOf(character).id} name={character.name} />
          </div>
          <div className="character__id-text">
            <span className="character__id-name">{character.name}</span>
            <span className="character__id-sub">
              Level {character.level}
              {character.level < LEVEL_MOST ? ` · ${progress.needed - progress.current} XP to next` : ' · Max level'}
            </span>
          </div>
        </div>
        <div className="character__tabs" role="tablist" aria-label="Character">
          {TABS.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={tab === entry.id}
              className={`character__tab${tab === entry.id ? ' is-active' : ''}`}
              onClick={() => onTab(entry.id)}
            >
              {entry.label}
              {tabBadge[entry.id] && (
                <span className="badge-dot" aria-label={`${tabBadge[entry.id]} waiting`}>
                  {tabBadge[entry.id]}
                </span>
              )}
            </button>
          ))}
          {tab !== 'map' && !undocked && (
            <button
              type="button"
              className="character__undock"
              aria-pressed={false}
              title="Undock to move and resize freely"
              onClick={() => {
                setMaximized(false);
                setMinimized(false);
                toggleUndock();
              }}
            >
              Undock
            </button>
          )}
          <div className="win-controls" role="group" aria-label="Window controls">
            <button
              type="button"
              className="win-btn"
              aria-label={undocked && tab !== 'map' ? 'Minimize and dock window' : minimized ? 'Restore window' : 'Minimize window'}
              title={undocked && tab !== 'map' ? 'Minimize (dock back)' : minimized ? 'Restore' : 'Minimize'}
              onClick={() => {
                if (undocked && tab !== 'map') {
                  setMaximized(false);
                  setMinimized(false);
                  toggleUndock();
                } else {
                  setMaximized(false);
                  setMinimized((prev) => !prev);
                }
              }}
            >
              ─
            </button>
            <button
              type="button"
              className="win-btn"
              aria-label={maximized ? 'Restore window size' : 'Maximize window'}
              title={maximized ? 'Restore Down' : 'Maximize'}
              onClick={() => {
                setMinimized(false);
                setMaximized((prev) => !prev);
              }}
            >
              {maximized ? '❐' : '□'}
            </button>
            {onClose && (
              <button
                type="button"
                className="win-btn win-btn--close"
                onClick={onClose}
                aria-label="Close character menu"
                title="Close"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="character__body">
        {tab === 'character' && (
          <div className="character__pane">
            <header className="character__identity etched-frame">
              <Portrait of="people" id={portraitOf(character).id} name={character.name} />
              <div>
                <h2>{character.name}</h2>
                <p className="character__caste">{casteTitle(character)}</p>
                <p className="muted">
                  Level {character.level}
                  {character.level < LEVEL_MOST && ` · ${progress.needed - progress.current} XP to level ${character.level + 1}`}
                </p>
              </div>
            </header>

            <section className="etched-frame" aria-labelledby="attr-heading">
              <h3 id="attr-heading" className="etched-head">
                Attributes
              </h3>
              {pointsLeft > 0 && (
                <p className="attributes__points" role="status">
                  {pointsLeft} {pointsLeft === 1 ? 'point' : 'points'} to spend. A point spent stays where you put it.
                </p>
              )}
              <dl className="attributes attributes--stats">
                {ATTRIBUTES.map((attribute) => {
                  const score = attributeValue(world, character, attribute);
                  return (
                    <div key={attribute} className="attributes__row" title={ATTRIBUTE_USES[attribute]}>
                      <dt>{ATTRIBUTE_LABELS[attribute]}</dt>
                      <dd>
                        <strong>{score}</strong>
                        <span className="muted">{statEffect(attribute, score)}</span>
                        {pointsLeft > 0 && (
                          <button
                            type="button"
                            aria-label={`Raise ${ATTRIBUTE_LABELS[attribute]}`}
                            disabled={state.combat || character.attributes[attribute] >= statMost(character.level)}
                            onClick={() => onCommand(`train ${attribute}`)}
                          >
                            +
                          </button>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>

            {/* Always-expanded Offence & Defence */}
            <div className="combat-stats-grid">
              <section className="etched-frame" aria-labelledby="offence-heading">
                <h3 id="offence-heading" className="etched-head">
                  Offence
                </h3>
                <dl className="attributes attributes--wide">
                  <div className="attributes__row">
                    <dt>Damage / hit</dt>
                    <dd>
                      {numbers.hit.join('–')} <span className="faint">(avg {numbers.average})</span>
                    </dd>
                  </div>
                  <div className="attributes__row">
                    <dt>Weapon &amp; bonus</dt>
                    <dd>
                      {numbers.weapon.join('–')}, {asPercent(numbers.bonus)}
                    </dd>
                  </div>
                  <div className="attributes__row">
                    <dt>To hit</dt>
                    <dd>{asPercent(numbers.toHit)}</dd>
                  </div>
                  <div className="attributes__row">
                    <dt>Critical (×2)</dt>
                    <dd>5% swings · {asPercent(numbers.critical)} hits</dd>
                  </div>
                  <div className="attributes__row">
                    <dt>Spirit</dt>
                    <dd>
                      {spirit}/{maxSpirit(character)} <span className="faint">(+{spiritRegen}/beat)</span>
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="etched-frame" aria-labelledby="defence-heading">
                <h3 id="defence-heading" className="etched-head">
                  Defence
                </h3>
                <dl className="attributes attributes--wide">
                  <div className="attributes__row">
                    <dt>Damage soak</dt>
                    <dd>
                      {numbers.soak}% <span className="faint">(armour {numbers.gearSoak}/{GEAR_MOST.soak})</span>
                    </dd>
                  </div>
                  <div className="attributes__row">
                    <dt>Evasion</dt>
                    <dd>
                      {numbers.evasion}% <span className="faint">(gear {numbers.gearEvasion}/{GEAR_MOST.evasion})</span>
                    </dd>
                  </div>
                  {shield && (
                    <div className="attributes__row">
                      <dt>Shield ({known(shield.item).shortName})</dt>
                      <dd>
                        {shield.left} / {shield.of}
                      </dd>
                    </div>
                  )}
                  <div className="attributes__row">
                    <dt>Health</dt>
                    <dd>
                      {tenth(character.hp.current)} / {character.hp.max}
                    </dd>
                  </div>
                  <div className="attributes__row">
                    <dt>Recovery</dt>
                    <dd>
                      {asPercent(playerRecovery(world, state))}/beat{state.resting ? ' (resting)' : ''}
                    </dd>
                  </div>
                  <div className="attributes__row">
                    <dt>Stealth gear</dt>
                    <dd>
                      {heavy
                        ? `Blocked (${heavy.shortName})`
                        : stealthPenalty > 0
                          ? `−${stealthPenalty} penalty`
                          : 'Unencumbered'}
                    </dd>
                  </div>
                </dl>
              </section>
            </div>

            {/* Achievements + Firsts moved to end of Character tab */}
            <section className="etched-frame" aria-labelledby="achievements-heading">
              <h3 id="achievements-heading" className="etched-head">
                Achievements ({state.achievements.length})
              </h3>
              <p className="muted">
                Each earns a card, as does every prime level. {achievedHere(state)} of {achievementMax(character.level)}{' '}
                chance achievements triggered at this level.
              </p>
              <ul className="achievements">
                {openAchievements(world, state)
                  .filter((entry) => !entry.sure || entry.progress || state.achievements.includes(entry.id))
                  .map((entry) => {
                    const done = state.achievements.includes(entry.id);
                    const [now, goal] = entry.progress?.(state, world) ?? [];
                    return (
                      <li key={entry.id} className={done ? 'is-done' : ''}>
                        <strong>{entry.name}</strong>
                        <span className="faint">
                          {done ? 'Done' : goal === undefined ? '' : `${now} of ${goal}`}
                        </span>
                        {!done && <p className="muted">{entry.hint}</p>}
                      </li>
                    );
                  })}
              </ul>
              {state.firsts.length > 0 && (
                <details className="firsts-details">
                  <summary>First ever to ({state.firsts.length})</summary>
                  <p className="muted">
                    Things you did before anyone else. Enough of them earn the Trailblazer achievement.
                  </p>
                  <ul className="muted">
                    {state.firsts.map((key) => (
                      <li key={key}>{describeFirst(world, key)}</li>
                    ))}
                  </ul>
                </details>
              )}
            </section>
          </div>
        )}

        {tab === 'skills' && (
          <div className="character__pane skills-pane">
            <div className="skills-pane__head">
              <h2 className="pane__title">Skills</h2>
              {skillPts > 0 && (
                <span className="skills-pane__points" role="status">
                  <strong>{skillPts}</strong> skill {skillPts === 1 ? 'point' : 'points'} to spend
                </span>
              )}
            </div>

            <div className="etched-frame skills-table-wrap">
              <table className="etched-table skills-table" aria-label="Character skills">
                <thead>
                  <tr>
                    <th scope="col">Skill</th>
                    <th scope="col" tabIndex={0} {...hint.on('Stat', () => ({ about: 'The base 15 plus the stat this skill leans on.', numbers: [] }))}>
                      Stat
                    </th>
                    <th scope="col" tabIndex={0} {...hint.on('Trained', () => ({ about: '2% for each skill point, 20 points at most. The figure in brackets is the points held.', numbers: [] }))}>
                      Trained
                    </th>
                    <th scope="col" tabIndex={0} {...hint.on('Gear', () => ({ about: 'What you wear and anything in effect. Heavy things count against stealth.', numbers: [] }))}>
                      Gear
                    </th>
                    <th scope="col" tabIndex={0} {...hint.on('Total', () => ({ about: 'Your rating, 100 at most. A task adds its difficulty; results stay between 5% and 95%.', numbers: [] }))}>
                      Total
                    </th>
                    {skillPts > 0 && <th scope="col">Train</th>}
                  </tr>
                </thead>
                <tbody>
                  {TRAINABLE.map((skill) => {
                    const parts = ratingParts(world, character, skill);
                    const held = character.training?.[skill] ?? 0;
                    const rating = Math.round(skillRating(world, character, skill));
                    const isSelected = selectedSkill === skill;
                    const blocked = skill === 'stealth' && Boolean(heavy);
                    return (
                      <tr
                        key={skill}
                        className={`skills-table__row${isSelected ? ' is-selected' : ''}${blocked ? ' is-warn' : ''}`}
                        onClick={() => setSelectedSkill(skill)}
                        {...hint.on(SKILL_LABELS[skill], () => skillHelp(world, state, skill))}
                      >
                        <th scope="row">
                          <button
                            type="button"
                            className="skills-table__btn"
                            aria-pressed={isSelected}
                            onFocus={() => setSelectedSkill(skill)}
                            onClick={() => setSelectedSkill(skill)}
                          >
                            <Icon kind={skill} size={18} className="skills-table__icon" />
                            <span>
                              {SKILL_LABELS[skill]}
                              <small className="faint"> ({ATTRIBUTE_LABELS[SKILL_ATTRIBUTES[skill]]})</small>
                            </span>
                          </button>
                        </th>
                        <td>{parts.base + parts.stat}</td>
                        <td>
                          +{parts.points}
                          <small className="faint"> ({held})</small>
                        </td>
                        <td className={parts.gear < 0 ? 'is-worse' : parts.gear > 0 ? 'is-better' : ''}>
                          {parts.gear === 0 ? '—' : parts.gear > 0 ? `+${parts.gear}` : `−${Math.abs(parts.gear)}`}
                        </td>
                        <td className="skills-table__total">{blocked ? '0*' : rating}</td>
                        {skillPts > 0 && (
                          <td>
                            <button
                              type="button"
                              className="skills-table__train"
                              aria-label={`Train ${SKILL_LABELS[skill]}`}
                              disabled={state.combat || held >= POINTS_MOST}
                              onClick={(event) => {
                                event.stopPropagation();
                                onCommand(`train ${skill}`);
                              }}
                            >
                              +
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* The skill last clicked, in full. */}
            <section className="etched-frame skill-detail" aria-live="polite" aria-label={`${SKILL_LABELS[selectedSkill]} details`}>
              <div className="skill-detail__head">
                <div className="skill-detail__title">
                  <Icon kind={selectedSkill} size={22} className="skills-table__icon" />
                  <div>
                    <h3>{SKILL_LABELS[selectedSkill]}</h3>
                    <p className="faint">
                      Base {activeSkillParts.base} + {activeSkillParts.stat} {ATTRIBUTE_LABELS[SKILL_ATTRIBUTES[selectedSkill]]} +{' '}
                      {activeSkillParts.points} trained ({activeSkillHeld}/{POINTS_MOST})
                      {activeSkillParts.gear !== 0 &&
                        ` ${activeSkillParts.gear > 0 ? '+' : '−'} ${Math.abs(activeSkillParts.gear)} gear`}
                    </p>
                  </div>
                </div>
                {skillPts > 0 && (
                  <button
                    type="button"
                    disabled={state.combat || activeSkillHeld >= POINTS_MOST}
                    onClick={() => onCommand(`train ${selectedSkill}`)}
                  >
                    Train +1 ({activeSkillHeld}/{POINTS_MOST})
                  </button>
                )}
              </div>

              <p className="muted">{activeSkillInfo.summary}</p>

              <h4 className="etched-head">The numbers</h4>
              <HelpNumbers help={skillHelp(world, state, selectedSkill)} />

              {selectedSkill === 'stealth' && heavy && (
                <p className="skill-detail__warn" role="status">
                  Heavy armour warning: your <strong>{heavy.name}</strong> prevents slipping into rooms unseen.
                </p>
              )}

              <h4 className="etched-head">Actions impacted</h4>
              <ul className="skill-detail__actions">
                {activeSkillInfo.actions.map((action) => (
                  <li key={action.cmd}>
                    <code>{action.cmd}</code> — <span>{action.note}</span>
                  </li>
                ))}
              </ul>

              {skillGear.length > 0 && (
                <>
                  <h4 className="etched-head">Equipped gear modifiers</h4>
                  <ul className="skill-detail__gear">
                    {skillGear.map(({ slot, item, total, blocksStealth }) => (
                      <li key={slot}>
                        <span>{item.name}</span>
                        <span className={blocksStealth || total < 0 ? 'is-worse' : 'is-better'}>
                          {blocksStealth ? 'Blocks stealth' : total > 0 ? `+${total}` : `−${Math.abs(total)}`}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="faint hint">{SKILL_SOURCE}</p>
            </section>

            <section className="etched-frame" aria-labelledby="arts-heading">
              <h3 id="arts-heading">Combat skills</h3>
              <p className="faint">
                {unlocksLeft(character)} unlock{unlocksLeft(character) === 1 ? '' : 's'} to spend. One comes with every level.
              </p>
              {character.level >= TRADE_LEVEL && (
                <button type="button" disabled={state.combat || Boolean(whyNotTrade(character))} onClick={() => onCommand('trade unlock')}>
                  Trade an unlock for a stat point
                </button>
              )}
              <ul className="arts-list">
                {ART_IDS.map((id) => {
                  const held = character.arts?.[id] ?? 0;
                  const no = whyNotLearn(character, id);
                  return (
                    <li key={id} className="arts-list__row" tabIndex={0} {...hint.on(ARTS[id].name, () => artHelp(world, state, id))}>
                      <span className="arts-list__name">
                        {ARTS[id].name} <small className="faint">{held}/3{usable(id) ? '' : ' · not in fights yet'}</small>
                      </span>
                      <span className="faint">{ARTS[id].tiers[Math.min(2, held)]!.says}</span>
                      <button
                        type="button"
                        className="skills-table__train"
                        aria-label={`Learn ${ARTS[id].name}`}
                        title={no ?? `Learn ${ARTS[id].name} ${held + 1}`}
                        disabled={state.combat || Boolean(no)}
                        onClick={() => onCommand(`learn ${ARTS[id].name.toLowerCase()}`)}
                      >
                        +
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
            {hint.box}
          </div>
        )}

        {tab === 'cards' && <CardsPane world={world} state={state} fighting={fighting} onCommand={onCommand} />}

        {tab === 'inventory' && (
          <InventoryPane
            world={world}
            state={state}
            onCommand={onCommand}
            onInspect={setShown}
            onHoverItem={onHoverItem}
            nearbyPlayers={nearbyPlayers}
            pickUp={pickUp}
            wasDragged={wasDragged}
            draggingSlot={draggingSlot}
            fighting={fighting}
          />
        )}

        {tab === 'map' && (
          <div className="character__pane character__pane--map">
            <div className="deck__actions">
              <h2 className="pane__title">Room Map</h2>
              <button type="button" onClick={() => onCommand('travel')}>
                World map
              </button>
            </div>
            <div className="map-wrap">
              <Minimap world={world} state={state} onTravel={onTravel} pathTarget={pathTarget} />
            </div>
          </div>
        )}
      </div>

      {isFloating && !maximized && !minimized && (
        <ResizeHandles
          onStart={win.startResize}
          onMove={win.onPointerMove}
          onUp={win.onPointerUp}
          onCancel={win.onPointerCancel}
        />
      )}

      {shownItem && (
        <ItemCard world={world} state={state} item={shownItem} onCommand={onCommand} onClose={() => setShown(null)} />
      )}
    </section>
  );
}
