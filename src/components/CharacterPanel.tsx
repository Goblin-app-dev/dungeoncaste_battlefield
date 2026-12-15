import { known } from '../engine/lore';
import { ARTS, ART_IDS, type Art, type ArtId, type ArtOp, type ArtStat } from '../data/combatSkills';
import { usable } from '../engine/artFight';
import { unlocksLeft, whyNotLearn, TRADE_LEVEL, whyNotTrade } from '../models/arts';
import { useRef, useState, type CSSProperties } from 'react';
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
  attributeValue,
} from '../models/character';
import { asPercent } from '../engine/chance';
import { POINTS_MOST } from '../models/difficulty';
import { artHelp, skillHelp } from '../engine/skillHelp';
import { HelpNumbers } from './Hint';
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

const TAB_TITLES: Record<PanelTab, string> = {
  character: 'Character',
  skills: 'Skills & Techniques',
  cards: 'Deck',
  inventory: 'Inventory',
  map: 'Map',
};

type TrainableSkill = Exclude<SkillId, 'combat'>;

/**
 * An etched relief from public/images/icons, or a monogram until that picture is drawn.
 * Attributes: icons/attributes/<might|precision|...>.png. Techniques: icons/arts/<art id>.png.
 */
function Relief({ src, letter, className }: { src: string; letter: string; className: string }) {
  const [missing, setMissing] = useState(false);
  return missing ? (
    <span className={className} aria-hidden="true">
      {letter}
    </span>
  ) : (
    <img className={`${className} relief`} src={src} alt="" aria-hidden="true" onError={() => setMissing(true)} />
  );
}

/** What the skills inspector shows: a skill or a combat technique. */
type Pick = { kind: 'skill'; id: TrainableSkill } | { kind: 'art'; id: ArtId };

/** The stat a technique is decided by: its first contest, stat-scaled blow or parry. */
function artStat(id: ArtId): ArtStat | undefined {
  const find = (ops: ArtOp[]): ArtStat | undefined => {
    for (const op of ops) {
      if (op.op === 'contest') return op.stat;
      if (op.op === 'strike' && op.perStat) return op.perStat[0];
      if (op.op === 'parry') return 'agility';
    }
    return undefined;
  };
  return ARTS[id].tiers.map((tier) => find(tier.does)).find(Boolean);
}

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
  const numbers = combatNumbers(world, state);
  const [shown, setShown] = useState<string | null>(null);
  const [pinned, setPinned] = useState<Pick>({ kind: 'skill', id: 'athletics' });
  const [hovered, setHovered] = useState<Pick | null>(null);
  const shownPick = hovered ?? pinned;
  const selectedSkill: TrainableSkill = shownPick.kind === 'skill' ? shownPick.id : 'athletics';
  const inspectorRef = useRef<HTMLElement>(null);
  /** Keep a row in the inspector; on a phone the inspector sits below the list, so bring it into view. */
  const choose = (pick: Pick) => {
    setPinned(pick);
    setHovered(null);
    if (narrow) inspectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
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
          {TAB_TITLES[tab]}
        </h2>
      )}
      {/* The workspace bar above the stage picks the tab; a floating window keeps a bar to drag by. */}
      {isFloating ? (
        <div
          className={`character__header-bar${!maximized ? ' is-draggable' : ''}`}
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
          <span className="character__float-title">{TAB_TITLES[tab]}</span>
          <div className="win-controls" role="group" aria-label="Window controls">
            <button
              type="button"
              className="win-btn"
              aria-label={undocked && tab !== 'map' ? 'Dock window' : minimized ? 'Restore window' : 'Minimize window'}
              title={undocked && tab !== 'map' ? 'Dock back' : minimized ? 'Restore' : 'Minimize'}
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
                aria-label="Close and return to the stage"
                title="Close"
              >
                ×
              </button>
            )}
          </div>
        </div>
      ) : (
        !narrow &&
        tab !== 'map' && (
          <button
            type="button"
            className="dockable__pop-btn character__pop"
            title={`Undock ${TAB_TITLES[tab]} to move and resize freely`}
            aria-label={`Undock ${TAB_TITLES[tab]}`}
            onClick={() => {
              setMaximized(false);
              setMinimized(false);
              toggleUndock();
            }}
          >
            ⧉
          </button>
        )
      )}

      {/* Keyed by tab, so a new tab starts at its top. */}
      <div key={tab} className="character__body">
        {tab === 'character' && (
          <div className="character__pane sheet">
            <header className="sheet__identity">
              {/* A medallion: two metal rings and four studs, drawn in theme tokens. */}
              <div className="medallion">
                <span className="medallion__stud medallion__stud--n" aria-hidden="true" />
                <span className="medallion__stud medallion__stud--e" aria-hidden="true" />
                <span className="medallion__stud medallion__stud--s" aria-hidden="true" />
                <span className="medallion__stud medallion__stud--w" aria-hidden="true" />
                <div className="sheet__portrait">
                  <Portrait of="people" id={portraitOf(character).id} name={character.name} />
                </div>
              </div>
              <div className="sheet__who">
                <h2 className="sheet__name">{character.name}</h2>
                <p className="sheet__caste">{casteTitle(character)}</p>
                <p className="sheet__level">
                  Level {character.level}
                  {character.level < LEVEL_MOST
                    ? ` · ${progress.needed - progress.current} XP to level ${character.level + 1}`
                    : ' · Highest level'}
                </p>
              </div>
              {pointsLeft > 0 && (
                <p className="sheet__points" role="status">
                  <strong>
                    {pointsLeft} attribute {pointsLeft === 1 ? 'point' : 'points'} available
                  </strong>
                  <span aria-hidden="true"> · </span>
                  <span>A point spent stays where you put it.</span>
                </p>
              )}
            </header>

            <section aria-labelledby="attr-heading">
              <h3 id="attr-heading" className="sheet__label">
                Attributes
              </h3>
              <div className="attr-grid" role="list">
                {ATTRIBUTES.map((attribute) => {
                  const score = attributeValue(world, character, attribute);
                  return (
                    <div key={attribute} className="attr-grid__row" role="listitem" title={ATTRIBUTE_USES[attribute]}>
                      <Relief
                        src={`/images/icons/attributes/${attribute}.png`}
                        letter={ATTRIBUTE_LABELS[attribute].slice(0, 1)}
                        className="attr-grid__icon"
                      />
                      <span className="attr-grid__name">{ATTRIBUTE_LABELS[attribute]}</span>
                      <span className="attr-grid__value">
                        <strong className="attr-grid__score">{score}</strong>
                        <span className="attr-grid__effect">+{statEffect(attribute, score)}</span>
                      </span>
                      {pointsLeft > 0 ? (
                        <button
                          type="button"
                          className="stepper"
                          aria-label={`Raise ${ATTRIBUTE_LABELS[attribute]}`}
                          disabled={state.combat || character.attributes[attribute] >= statMost(character.level)}
                          onClick={() => onCommand(`train ${attribute}`)}
                        >
                          +
                        </button>
                      ) : (
                        <span aria-hidden="true" />
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="sheet__split">
              <section className="sheet__card" aria-labelledby="offence-heading">
                <h3 id="offence-heading" className="sheet__label">
                  Offence
                </h3>
                <dl className="figures">
                  <div>
                    <dt>Damage / hit</dt>
                    <dd>
                      {numbers.hit.join('–')} <span className="faint">(avg {numbers.average})</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Weapon &amp; bonus</dt>
                    <dd>
                      {numbers.weapon.join('–')}, {asPercent(numbers.bonus)}
                    </dd>
                  </div>
                  <div>
                    <dt>Critical chance</dt>
                    <dd>
                      {asPercent(numbers.critical)} <span className="faint">(5% of swings, ×2)</span>
                    </dd>
                  </div>
                  <div>
                    <dt>To hit</dt>
                    <dd>{asPercent(numbers.toHit)}</dd>
                  </div>
                  <div>
                    <dt>Spirit</dt>
                    <dd>
                      {spirit}/{maxSpirit(character)} <span className="faint">(+{spiritRegen}/beat)</span>
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="sheet__card" aria-labelledby="defence-heading">
                <h3 id="defence-heading" className="sheet__label">
                  Defence
                </h3>
                <dl className="figures">
                  <div>
                    <dt>Damage soak</dt>
                    <dd>
                      {numbers.soak}% <span className="faint">(armour {numbers.gearSoak}/{GEAR_MOST.soak})</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Evasion</dt>
                    <dd>
                      {numbers.evasion}% <span className="faint">(gear {numbers.gearEvasion}/{GEAR_MOST.evasion})</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Shield ward</dt>
                    <dd>
                      {shield ? (
                        <>
                          {shield.left} / {shield.of} <span className="faint">({known(shield.item).shortName})</span>
                        </>
                      ) : (
                        <span className="faint">No shield</span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>Health</dt>
                    <dd>
                      {tenth(character.hp.current)} / {character.hp.max}
                    </dd>
                  </div>
                  <div>
                    <dt>Recovery</dt>
                    <dd>
                      {asPercent(playerRecovery(world, state))}/beat{state.resting ? ' (resting)' : ''}
                    </dd>
                  </div>
                  <div>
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
              <h2 className="pane__title">Skills &amp; Techniques</h2>
              {skillPts > 0 && (
                <span className="skills-pane__points" role="status">
                  {skillPts} skill {skillPts === 1 ? 'point' : 'points'} to spend
                </span>
              )}
            </div>

            <div className="skills-split">
              {/* The list: hover or focus shows a row in the inspector, a click keeps it there. */}
              <div className="skill-list" onMouseLeave={() => setHovered(null)}>
                <div className="skill-list__cols" aria-hidden="true">
                  <span>Skill</span>
                  <span title="The base 15 plus the stat this skill leans on.">Stat</span>
                  <span title="2% for each skill point, 20 points at most. The figure in brackets is the points held.">
                    <span className="cols-wide">Trained</span>
                    <span className="cols-narrow">Pts</span>
                  </span>
                  <span title="What you wear and anything in effect. Heavy things count against stealth.">Gear</span>
                  <span title="Your rating, 100 at most. A task adds its difficulty; results stay between 5% and 95%.">Total</span>
                  <span>Train</span>
                </div>
                <ul className="skill-list__rows" aria-label="Skills">
                  {TRAINABLE.map((skill) => {
                    const parts = ratingParts(world, character, skill);
                    const held = character.training?.[skill] ?? 0;
                    const rating = Math.round(skillRating(world, character, skill));
                    const blocked = skill === 'stealth' && Boolean(heavy);
                    const pick: Pick = { kind: 'skill', id: skill };
                    const shownNow = shownPick.kind === 'skill' && shownPick.id === skill;
                    return (
                      <li
                        key={skill}
                        className={`skill-row${shownNow ? ' is-selected' : ''}${blocked ? ' is-warn' : ''}`}
                        onMouseEnter={() => setHovered(pick)}
                        onClick={() => choose(pick)}
                      >
                        <button
                          type="button"
                          className="skill-row__name"
                          aria-pressed={pinned.kind === 'skill' && pinned.id === skill}
                          onFocus={() => setHovered(pick)}
                          onBlur={() => setHovered(null)}
                        >
                          <Icon kind={skill} size={18} className="skill-row__icon" />
                          <span className="skill-row__label">
                            {SKILL_LABELS[skill]}
                            <small> ({ATTRIBUTE_LABELS[SKILL_ATTRIBUTES[skill]]})</small>
                          </span>
                        </button>
                        <span className="skill-row__num">{parts.base + parts.stat}</span>
                        <span className="skill-row__num">
                          +{parts.points}
                          <small> ({held})</small>
                        </span>
                        <span className={`skill-row__num${parts.gear < 0 ? ' is-worse' : parts.gear > 0 ? ' is-better' : ''}`}>
                          {parts.gear === 0 ? '–' : parts.gear > 0 ? `+${parts.gear}` : `−${Math.abs(parts.gear)}`}
                        </span>
                        <strong className="skill-row__num skill-row__total">{blocked ? '0*' : rating}</strong>
                        {skillPts > 0 ? (
                          <button
                            type="button"
                            className="stepper stepper--small"
                            aria-label={`Train ${SKILL_LABELS[skill]}`}
                            disabled={state.combat || held >= POINTS_MOST}
                            onClick={(event) => {
                              event.stopPropagation();
                              onCommand(`train ${skill}`);
                            }}
                          >
                            +
                          </button>
                        ) : (
                          <span aria-hidden="true" />
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="skill-list__section">
                  <h3 id="arts-heading">
                    Combat Techniques{' '}
                    <span className="skill-list__unlocks">
                      ({unlocksLeft(character)} unlock{unlocksLeft(character) === 1 ? '' : 's'} to spend)
                    </span>
                  </h3>
                  {character.level >= TRADE_LEVEL && (
                    <button
                      type="button"
                      className="skill-list__trade"
                      disabled={state.combat || Boolean(whyNotTrade(character))}
                      onClick={() => onCommand('trade unlock')}
                    >
                      Trade an unlock for a stat point
                    </button>
                  )}
                </div>
                <div className="skill-list__cols" aria-hidden="true">
                  <span>Technique</span>
                  <span>Stat</span>
                  <span>Rank</span>
                  <span title="Spirit each use">SP</span>
                  <span>Wait</span>
                  <span>Learn</span>
                </div>
                <ul className="skill-list__rows" aria-labelledby="arts-heading">
                  {ART_IDS.map((id) => {
                    const art: Art = ARTS[id];
                    const held = character.arts?.[id] ?? 0;
                    const no = whyNotLearn(character, id);
                    const stat = artStat(id);
                    const pick: Pick = { kind: 'art', id };
                    const shownNow = shownPick.kind === 'art' && shownPick.id === id;
                    return (
                      <li
                        key={id}
                        className={`skill-row skill-row--art${shownNow ? ' is-selected' : ''}`}
                        onMouseEnter={() => setHovered(pick)}
                        onClick={() => choose(pick)}
                      >
                        <button
                          type="button"
                          className="skill-row__name"
                          aria-pressed={pinned.kind === 'art' && pinned.id === id}
                          onFocus={() => setHovered(pick)}
                          onBlur={() => setHovered(null)}
                        >
                          <Relief src={`/images/icons/arts/${id}.png`} letter={art.name.slice(0, 1)} className="skill-row__mono" />
                          <span className="skill-row__label">
                            {art.name}
                            {!usable(id) && <small> (not in fights yet)</small>}
                          </span>
                        </button>
                        <span className="skill-row__stat">{stat ? ATTRIBUTE_LABELS[stat] : '–'}</span>
                        <span className="skill-row__num">{held}/3</span>
                        <span className="skill-row__num">{art.passive ? '–' : art.tiers[Math.max(0, held - 1)]!.spirit}</span>
                        <span className="skill-row__num">{art.passive ? '–' : art.wait}</span>
                        <button
                          type="button"
                          className="stepper stepper--small"
                          aria-label={`Learn ${art.name}`}
                          title={no ?? `Learn ${art.name} ${held + 1}`}
                          disabled={state.combat || Boolean(no)}
                          onClick={(event) => {
                            event.stopPropagation();
                            onCommand(`learn ${art.name.toLowerCase()}`);
                          }}
                        >
                          +
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* The inspector: whatever the list points at, in full. */}
              <section
                ref={inspectorRef}
                className="skill-inspector"
                aria-live="polite"
                aria-label={`${shownPick.kind === 'skill' ? SKILL_LABELS[shownPick.id] : ARTS[shownPick.id].name} details`}
              >
                {shownPick.kind === 'skill' ? (
                  <>
                    <div className="skill-inspector__head">
                      <Icon kind={shownPick.id} size={40} className="skill-inspector__icon" />
                      <div>
                        <h3>{SKILL_LABELS[shownPick.id]}</h3>
                        <p className="skill-inspector__sub">{ATTRIBUTE_LABELS[SKILL_ATTRIBUTES[shownPick.id]]}-based skill</p>
                      </div>
                    </div>
                    <div className="skill-inspector__scroll">
                    <p className="skill-inspector__about">{skillHelp(world, state, shownPick.id).about}</p>
                    <HelpNumbers help={skillHelp(world, state, shownPick.id)} />
                    {shownPick.id === 'stealth' && heavy && (
                      <p className="skill-detail__warn" role="status">
                        Your <strong>{heavy.name}</strong> stops you slipping into rooms unseen.
                      </p>
                    )}
                    <h4 className="skill-inspector__label">Used by</h4>
                    <ul className="skill-detail__actions">
                      {activeSkillInfo.actions.map((action) => (
                        <li key={action.cmd}>
                          <code>{action.cmd}</code> <span>{action.note}</span>
                        </li>
                      ))}
                    </ul>
                    {skillGear.length > 0 && (
                      <>
                        <h4 className="skill-inspector__label">Gear worn</h4>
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
                    </div>
                    {skillPts > 0 && (
                      <div className="skill-inspector__cta">
                        <button
                          type="button"
                          className="btn-primary"
                          disabled={state.combat || activeSkillHeld >= POINTS_MOST}
                          onClick={() => onCommand(`train ${shownPick.id}`)}
                        >
                          <span className="btn-primary__plus" aria-hidden="true">+</span>
                          Train +1 ({activeSkillHeld}/{POINTS_MOST})
                        </button>
                        <p>
                          {skillPts} skill {skillPts === 1 ? 'point' : 'points'} remaining
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="skill-inspector__head">
                      <Relief
                        key={shownPick.id}
                        src={`/images/icons/arts/${shownPick.id}.png`}
                        letter={ARTS[shownPick.id].name.slice(0, 1)}
                        className="skill-row__mono skill-row__mono--big"
                      />
                      <div>
                        <h3>{ARTS[shownPick.id].name}</h3>
                        <p className="skill-inspector__sub">
                          {artStat(shownPick.id) ? `${ATTRIBUTE_LABELS[artStat(shownPick.id)!]}-contested` : 'Combat'} technique ·
                          rank {character.arts?.[shownPick.id] ?? 0} of 3
                        </p>
                      </div>
                    </div>
                    <div className="skill-inspector__scroll">
                    <p className="skill-inspector__about">{artHelp(world, state, shownPick.id).about}</p>
                    <HelpNumbers help={artHelp(world, state, shownPick.id)} />
                    </div>
                    <div className="skill-inspector__cta">
                      <button
                        type="button"
                        className="btn-primary"
                        disabled={state.combat || Boolean(whyNotLearn(character, shownPick.id))}
                        onClick={() => onCommand(`learn ${ARTS[shownPick.id].name.toLowerCase()}`)}
                      >
                        <span className="btn-primary__plus" aria-hidden="true">+</span>
                        Learn rank {Math.min(3, (character.arts?.[shownPick.id] ?? 0) + 1)}
                      </button>
                      <p>
                        {whyNotLearn(character, shownPick.id) ??
                          `${unlocksLeft(character)} unlock${unlocksLeft(character) === 1 ? '' : 's'} to spend. One comes with every level.`}
                      </p>
                    </div>
                  </>
                )}
              </section>
            </div>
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
