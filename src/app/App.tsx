import { loreOf, readAs } from '../engine/lore';
import { wasteStatus } from '../engine/waste';
import { frostpeakStatus } from '../engine/frostpeak';
import { waveLevelFor } from '../engine/arena';
import { useCallback, useEffect, useLayoutEffect, useRef, useMemo, useState, type CSSProperties } from 'react';
import type { UseGame } from './useGame';
import {
  CombatSoundQueue,
  playDeathChord,
  playFightMusic,
  playSound,
  playVictoryChime,
  savedFightMusic,
  savedSound,
  setFightMusicEnabled,
  setSoundEnabled,
  stopFightMusic,
  warmFightMusic,
  warmSoundClips,
  type CombatSoundCue,
} from './sound';
import { shouldShowBattlefield, shouldShowVersusOnBattlefieldOpen, useCompactHeader, useDesk, useLayout } from './layout';
import { NO_ENCOUNTER, encounterSpoils, encounterStep, type EncounterState } from './encounter';
import { OptionsMenu } from '../components/OptionsMenu';
import { APP_BUILD_LABEL, APP_VERSION } from '../version';
import { NarrativeLog, type InlineKeyword } from '../components/NarrativeLog';
import { ActionPanel } from '../components/ActionPanel';
import { CombatLog } from '../components/CombatLog';
import { CommandInput, type BusyBar } from '../components/CommandInput';
import { ExitBar } from '../components/ExitBar';
import { CheckPrompt } from '../components/CheckPrompt';
import { LocationArt, type StatusPill } from '../components/LocationArt';
import { ContextMenu } from '../components/ContextMenu';
import { Prologue } from '../components/Prologue';
import { useMenuTrigger, type MenuPoint } from '../components/useMenuTrigger';
import { useDragSize } from '../components/useDragSize';
import { BoardSlot, BoardSplitter, type BoardPlace } from '../components/BoardSlot';
import { menuFor, type MenuEntry, type MenuWho } from '../engine/menu';
import { CardPopup } from '../components/CardPopup';
import type { CombatSummary } from '../components/CombatEndBanner';
import { AutoSettings, autoSummary } from '../components/AutoSettings';
import { DeathModal, type DeathNotice } from '../components/DeathModal';
import { LevelUpModal, type LevelUpCelebration } from '../components/LevelUpModal';
import { TipPopup, useSeenTips } from '../components/TipPopup';
import { dueTip } from '../engine/tips';
import { CreditsDialog, HelpDialog } from '../components/HelpDialog';
import { RoyalHelp } from '../components/RoyalHelp';
import { WorldMap } from '../components/WorldMap';
import { royalOf } from '../models/royals';
import { LookCard, MessageForm } from '../components/LookCard';
import { NewGame } from '../components/NewGame';
import { AdminMenu } from '../components/AdminMenu';
import { ZoneWarning } from '../components/ZoneWarning';
import { tooHard, zoneAhead, type Zone } from '../engine/zones';
import { BugReport } from '../components/BugReport';
import { TradeForm } from '../components/TradeForm';
import { Coins } from '../components/Coins';
import { purse, shopsHere } from '../engine/shop';
import { PersonCard } from '../components/PersonCard';
import { CharacterPanel, type PanelTab } from '../components/CharacterPanel';
import { DockControls, DockablePanel, resetAllDockablePanels } from '../components/DockablePanel';
import { isGearUpgrade } from '../components/InventoryPane';
import { callIt } from '../engine/itemNames';
import { Dialog } from '../components/Dialog';
import { ItemIconById } from '../components/Icons';
import { ItemCard } from '../components/ItemCard';
import { ItemTooltip, type HoverItem } from '../components/ItemTooltip';
import { ToastStack, type ToastItem } from '../components/ToastStack';
import { useItemDrag, type DragPayload } from '../components/useItemDrag';
import { CompanyBar } from '../components/CompanyBar';
import { DockedRadar, OverlayRadar } from '../components/RadarMinimap';
import { WhoPopup } from '../components/WhoPopup';
import { InspectorPanel } from '../components/InspectorPanel';
import { Gauge } from '../components/Gauge';
import { levelProgress } from '../models/progression';
import { miniatureXp, skillPointsLeft, TRAINABLE } from '../models/character';
import { expandAlias, handleAliasCommand, loadAliases, saveAliases } from '../engine/aliases';
import { pickAmbientLine } from '../engine/ambient';
import { log as appendLog } from '../engine/state';
import { placesFor, isLight } from '../models/gear';
import { statsLeft } from '../models/stats';
import type { ItemDefinition } from '../models/types';
import { getLocation, inCompassOrder, visibleExits, visibleObjects } from '../models/world';
import { exitGate, previewCheck, type CheckPreview } from '../engine/rules';
import { evaluateAutoRules, loadAutoRules, type AutoRule } from '../engine/autoRules';
import {
  bestHealingDraught,
  nextDraught,
  draughtWait,
  inCombat,
  mobsHere,
  peekMobSkill,
  playerSpirit,
  skillTargets,
} from '../engine/combat';
import { findVisitedPath, type PathStep } from '../engine/pathfind';
import { beatNow, hotbarSkills, isSupport, skillAim, skillCost, skillWait, skillsReady } from '../engine/royalFight';
import { PLAYER_UNIT, canUseRoyalSkill } from '../engine/battlefield';
import { scaled } from '../engine/foes';
import { maxSpirit } from '../models/rework';
import { portraitOf } from '../data/portraits';
import { hasTried, sweepQueue } from '../engine/search';
import { guideStep } from '../engine/guide';
import { nextSteps } from '../engine/suggest';
import { asPercent } from '../engine/chance';
import { peopleHere } from '../engine/talk';
import { playerRecovery } from '../engine/recovery';
import {
  COMBAT_BEAT_CHOICES,
  DEFAULT_COMBAT_BEAT_MS,
  TICK_MS,
  VERSUS_SCREEN_BEATS,
  type CombatBeatMs,
  type Company,
  type Neighbour,
} from '../net/protocol';
import '../styles/game.css';

type MobileTab = 'play' | 'log';

interface AppProps {
  session: UseGame;
  /** Present when a server runs the game. */
  online?: { company: Company; trouble: string | null; onLeave: () => void; onSwitch: () => void };
  /** Present when playing alone: the way into the shared world. */
  onSignIn?: () => void;
  /** Alone: open making a new character at once. */
  startNew?: boolean;
  /** Alone: the game is saved, and this goes back to the title. */
  onQuit?: () => void;
}

const PACE_KEY = 'watchtower-combat-beat';

/** The pace this browser last chose; the realm's own beat wins whenever a server runs the game. */
function savedPace(): CombatBeatMs {
  const raw = Number(localStorage.getItem(PACE_KEY));
  return COMBAT_BEAT_CHOICES.includes(raw as CombatBeatMs)
    ? (raw as CombatBeatMs)
    : DEFAULT_COMBAT_BEAT_MS;
}

export function App({ session, online, onSignIn, onQuit, startNew = false }: AppProps) {
  const {
    game,
    log,
    play,
    moveUnit,
    closeBattlefield,
    tick,
    reset,
    refresh,
    revision,
    ready,
    fresh,
    savedAt,
    saveFailed,
    saveNow,
    storageName,
    records,
    resetRecords,
    pauseRecords,
  } = session;
  const { world, state } = game;
  // Item names and bonuses are drawn as this character can read them.
  readAs(loreOf(world, state.character), state.character.identified);

  const [panelTab, setPanelTab] = useState<PanelTab>('character');
  const [characterOpen, setCharacterOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('play');
  const [walkPath, setWalkPath] = useState<{ target: string; steps: PathStep[]; total: number } | null>(null);
  const [worldMapOpen, setWorldMapOpen] = useState(false);
  const [royalsOpen, setRoyalsOpen] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [pendingCheck, setPendingCheck] = useState<{ command: string; preview: CheckPreview } | null>(
    null,
  );
  const logSize = useDragSize('watchtower-log-width', 'watchtower-log-height');

  const layout = useLayout();
  /** Layout 3: text first. The picture and the grid are not shown, but `state.battlefield` stays for the group. */
  const classicMud = layout === '3';
  /** Layout 2 and Classic MUD keep the log left, with the radar and commands stacked at right. */
  const swapped = layout === '2' || classicMud;
  useEffect(() => {
    session.setMode?.(classicMud);
  }, [classicMud, session]);
  const desk = useDesk();
  const compactHeader = useCompactHeader();
  const [boardSlot, setBoardSlot] = useState<BoardPlace | null>(null);
  const [boardHeight, setBoardHeight] = useState<number | null>(() => {
    try {
      return Number(localStorage.getItem('watchtower-board-height')) || null;
    } catch {
      return null;
    }
  });
  const sizeBoard = (next: number | null, done: boolean) => {
    setBoardHeight(next);
    if (!done) return;
    try {
      if (next === null) localStorage.removeItem('watchtower-board-height');
      else localStorage.setItem('watchtower-board-height', String(next));
    } catch {
      // Storage blocked; height still persists for this session.
    }
  };
  useEffect(() => {
    const onReset = () => setBoardHeight(null);
    window.addEventListener('watchtower-layout-reset', onReset);
    return () => window.removeEventListener('watchtower-layout-reset', onReset);
  }, []);

  const [makingNew, setMakingNew] = useState(startNew);
  /** The opening story has been read or skipped. */
  const [woken, setWoken] = useState(false);
  const [admining, setAdmining] = useState(false);
  const [whoOpen, setWhoOpen] = useState(false);
  const [radarOverlay, setRadarOverlay] = useState(false);
  const [commandDraft, setCommandDraft] = useState<{ id: number; text: string } | null>(null);
  const aliasesRef = useRef(loadAliases());
  const lastAmbientRef = useRef<string | undefined>(undefined);
  const [warning, setWarning] = useState<(Zone & { command?: string }) | null>(null);
  /** Areas the player has said they will risk, until the page is left. */
  const bravedZones = useRef(new Set<string>());
  /** The levels of the character and any of their group in the room. */
  const near = online?.company.group.filter((member) => member.near).map((member) => member.level) ?? [];
  const walking = near.length > 0 ? near : [state.character.level];
  const following = online?.company.group.some((member) => member.name === state.character.name && !member.leads);
  const areaWas = useRef(world.locations[state.locationId]?.area);
  // A follower is carried in without typing anything, so is told on arrival.
  useEffect(() => {
    const area = world.locations[state.locationId]?.area;
    const was = areaWas.current;
    areaWas.current = area;
    if (!following || area === was) return;
    const zone = tooHard(world, state.locationId, walking);
    if (!zone || bravedZones.current.has(zone.area)) return;
    bravedZones.current.add(zone.area);
    setWarning(zone);
    // Only a change of room asks.
  }, [state.locationId]);
  const [reporting, setReporting] = useState(false);
  const [helping, setHelping] = useState(false);
  const [crediting, setCrediting] = useState(false);
  /** Who has been tapped: another player, or the id of someone who belongs here. */
  const [lookingAt, setLookingAt] = useState<Neighbour | string | null>(null);
  const isOnline = online !== undefined;
  /** The right-click menu, while one is open. */
  const [menuAt, setMenuAt] = useState<{ who: MenuWho; at: MenuPoint } | null>(null);
  const menuTrigger = useMenuTrigger<MenuWho>((who, at) => setMenuAt({ who, at }));
  const closeMenu = useCallback(() => setMenuAt(null), []);
  const openCharacter = useCallback((tab?: PanelTab) => {
    closeMenu();
    if (tab) setPanelTab(tab);
    setCharacterOpen(true);
  }, [closeMenu]);

  const storyRef = useRef<HTMLElement>(null);
  const [artHeight, setArtHeight] = useState<number | null>(() => {
    try {
      const saved = Number(localStorage.getItem('watchtower-art-height'));
      return Number.isFinite(saved) && saved >= 140 ? saved : null;
    } catch {
      return null;
    }
  });
  const artDrag = useRef<{ startY: number; startH: number } | null>(null);
  const saveArtHeight = (next: number | null) => {
    setArtHeight(next);
    try {
      if (next === null) localStorage.removeItem('watchtower-art-height');
      else localStorage.setItem('watchtower-art-height', String(Math.round(next)));
    } catch {
      // Storage blocked; height still persists for this session.
    }
  };
  const clampArtHeight = (wanted: number) => {
    const total = storyRef.current?.clientHeight || window.innerHeight - 80;
    return Math.round(Math.max(110, Math.min(Math.max(140, total - (desk ? 220 : 170)), wanted)));
  };

  /** The description band and the command bar, each sized by its own splitter. */
  const [proseHeight, setProseHeight] = useState<number | null>(() => {
    try {
      const saved = Number(localStorage.getItem('watchtower-prose-height'));
      return Number.isFinite(saved) && saved >= 80 ? saved : null;
    } catch {
      return null;
    }
  });
  const [inputHeight, setInputHeight] = useState<number | null>(() => {
    try {
      const saved = Number(localStorage.getItem('watchtower-input-height'));
      return Number.isFinite(saved) && saved >= 44 ? saved : null;
    } catch {
      return null;
    }
  });
  const paneDrag = useRef<{ kind: 'prose' | 'input'; startY: number; startH: number } | null>(null);
  const savePane = (kind: 'prose' | 'input', next: number | null) => {
    const key = kind === 'prose' ? 'watchtower-prose-height' : 'watchtower-input-height';
    if (kind === 'prose') setProseHeight(next);
    else setInputHeight(next);
    if (storyRef.current) {
      const name = kind === 'prose' ? '--prose-height' : '--input-height';
      if (next === null) storyRef.current.style.removeProperty(name);
      else storyRef.current.style.setProperty(name, `${Math.round(next)}px`);
    }
    try {
      if (next === null) localStorage.removeItem(key);
      else localStorage.setItem(key, String(Math.round(next)));
    } catch {
      // Storage blocked; the size still lasts until the page closes.
    }
  };
  const clampPane = (wanted: number, floor: number, reserve: number) => {
    const total = storyRef.current?.clientHeight || window.innerHeight - 80;
    return Math.round(Math.max(floor, Math.min(Math.max(floor, total - reserve), wanted)));
  };
  /** The band's own height it is holding now, for a key press that starts from the default. */
  const paneNow = (kind: 'prose' | 'input', floor: number) => {
    const selector = kind === 'prose' ? '.game__prose' : '.story-pane__input';
    return storyRef.current?.querySelector<HTMLElement>(selector)?.offsetHeight ?? floor;
  };
  const paneSplitter = (kind: 'prose' | 'input', label: string, floor: number, reserve: number) => {
    // The description grows as the splitter is dragged down; the command bar shrinks.
    const sign = kind === 'prose' ? 1 : -1;
    const heightAt = (startH: number, dy: number) => clampPane(startH + sign * dy, floor, reserve);
    return (
      <div
        className="art-splitter art-splitter--pane"
        role="separator"
        aria-orientation="horizontal"
        aria-label={label}
        title={`${label}. Drag, or use the arrow keys. Double-click to reset.`}
        tabIndex={0}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          paneDrag.current = { kind, startY: event.clientY, startH: paneNow(kind, floor) };
        }}
        onPointerMove={(event) => {
          const drag = paneDrag.current;
          if (!drag || drag.kind !== kind || !storyRef.current) return;
          const next = heightAt(drag.startH, event.clientY - drag.startY);
          storyRef.current.style.setProperty(kind === 'prose' ? '--prose-height' : '--input-height', `${next}px`);
        }}
        onPointerUp={(event) => {
          const drag = paneDrag.current;
          if (!drag || drag.kind !== kind) return;
          paneDrag.current = null;
          savePane(kind, heightAt(drag.startH, event.clientY - drag.startY));
        }}
        onPointerCancel={() => {
          paneDrag.current = null;
        }}
        onDoubleClick={() => savePane(kind, null)}
        onKeyDown={(event) => {
          if (event.key === 'Home') {
            event.preventDefault();
            savePane(kind, null);
            return;
          }
          const step = event.key === 'ArrowDown' ? 24 : event.key === 'ArrowUp' ? -24 : 0;
          if (!step) return;
          event.preventDefault();
          savePane(kind, clampPane(paneNow(kind, floor) + sign * step, floor, reserve));
        }}
      />
    );
  };

  useEffect(() => {
    const onReset = () => {
      setArtHeight(null);
      setProseHeight(null);
      setInputHeight(null);
      if (storyRef.current) {
        storyRef.current.style.removeProperty('--art-height');
        storyRef.current.style.removeProperty('--prose-height');
        storyRef.current.style.removeProperty('--input-height');
      }
    };
    window.addEventListener('watchtower-layout-reset', onReset);
    return () => window.removeEventListener('watchtower-layout-reset', onReset);
  }, []);

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;
    if (proseHeight === null) story.style.removeProperty('--prose-height');
    else story.style.setProperty('--prose-height', `${proseHeight}px`);
    if (inputHeight === null) story.style.removeProperty('--input-height');
    else story.style.setProperty('--input-height', `${inputHeight}px`);
  }, [proseHeight, inputHeight]);

  const { character } = state;
  const progress = levelProgress(character);
  const spirit = Math.floor(playerSpirit(state));
  const location = getLocation(world, state.locationId);
  const [fightMusicOn, setFightMusicOn] = useState<boolean>(() => savedFightMusic());
  const fighting = inCombat(world, state);
  const battlefieldOpen = Boolean(state.battlefield);
  const [versus, setVersus] = useState(false);
  const wasFighting = useRef(fighting);
  const wasBattlefieldOpen = useRef(battlefieldOpen);
  useLayoutEffect(() => {
    const showVersus = shouldShowVersusOnBattlefieldOpen(wasBattlefieldOpen.current, battlefieldOpen, fighting);
    if (showVersus && fightMusicOn) playFightMusic();
    wasFighting.current = fighting;
    wasBattlefieldOpen.current = battlefieldOpen;
    if (!fighting || !battlefieldOpen) setVersus(false);
    else if (showVersus) setVersus(true);
  }, [battlefieldOpen, fighting, fightMusicOn]);
  const boardUp = battlefieldOpen && !versus;
  const boardShown = shouldShowBattlefield(layout, battlefieldOpen, versus, Boolean(state.newCards?.[0]));
  const combatAudioReady = !versus && (boardShown || classicMud) && (!fighting || wasFighting.current);
  const pendingCombatSoundsRef = useRef(new CombatSoundQueue());
  // Auto-minimize the translucent overlay map back into the sidebar when combat starts.
  useEffect(() => {
    if (fighting && radarOverlay) setRadarOverlay(false);
  }, [fighting, radarOverlay]);
  const mobs = mobsHere(world, state);
  // `group leader <name>` is the only place leadership is set; the group roster carries it back.
  const leadsGroup = Boolean(
    online?.company.group.find((member) => member.name === character.name)?.leads,
  );
  // The log array is mutated in place, so filter on every render rather than memoise.
  const combatLog = log.filter((entry) => entry.combat);

  /** The room's foes, as the picture and the blows drawn on the board both read them. */
  const artMobs = mobs.map((mob) => {
    const nowBeat = beatNow(state);
    const mobStatuses: StatusPill[] = Object.entries(mob.state.tags ?? {})
      .filter(([name, tag]) => name !== 'scythed' && tag.until >= nowBeat)
      .map(([name, tag]) => ({
        label: `${name[0]!.toUpperCase()}${name.slice(1)}${tag.stacks > 1 ? ` \u00d7${tag.stacks}` : ''}`,
        tone: 'bad' as const,
        title: `${name}${tag.stacks > 1 ? ` \u00d7${tag.stacks}` : ''} (${tag.until - nowBeat + 1}b left)`,
      }));
    return {
      id: mob.id,
      name: mob.def.name,
      shortName: mob.def.shortName,
      hp: mob.state.hp,
      maxHp: scaled(mob.def, mob.state.players).hp,
      rank: mob.def.rank,
      phase: mob.state.phase,
      telegraph: fighting ? peekMobSkill(state, mob.def, mob.state) : undefined,
      target: fighting ? (mob.state.target ?? character.name) : undefined,
      statuses: mobStatuses,
    };
  });

  /** The latest heal on the player, so it still pops when a mob hits on the same beat. */
  const lastHeal = (() => {
    if (!fighting) return null;
    for (let i = combatLog.length - 1; i >= Math.max(0, combatLog.length - 6); i -= 1) {
      const entry = combatLog[i]!;
      const m = /(?:heals you for (\d+)|gives you (\d+) health|You recover (\d+)|Healed \+(\d+) HP)/i.exec(entry.text);
      const amount = m ? Number(m[1] ?? m[2] ?? m[3] ?? m[4]) : 0;
      if (amount > 0 && (entry.tone === 'aid' || entry.tone === 'skill')) {
        return { id: entry.id, amount };
      }
    }
    return null;
  })();
  const objects = useMemo(
    () => visibleObjects(world, state, state.locationId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [world, state.locationId, state.discovered, state.objectStates, revision],
  );

  // The altar's own button is the one control; the command chip would be a second.
  const altarOffer =
    !desk &&
    boardUp &&
    !fighting &&
    objects.some((object) => object.actions.includes('offer')) &&
    miniatureXp(world, character) > 0;

  const people = peopleHere(world, state);
  const person = people.find((each) => each.id === lookingAt);

  const exits = useMemo(
    () => inCompassOrder(world, state.locationId, visibleExits(world, state, state.locationId)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [world, state.locationId, state.discovered, revision],
  );

  // What to do next with the thing at hand, then what else the room offers.
  const searching = state.sweep?.length ?? 0;
  const steps = nextSteps(world, state);
  const offered = new Set(steps.map((step) => step.command));
  const unexamined = objects.filter((object) => !hasTried(state, 'examine', object.id));
  const lesson = guideStep(world, state);
  const tips = useSeenTips(character.name);
  /** Put off until the next visit. */
  const [skippedTips, setSkippedTips] = useState<string[]>([]);
  // One thing at a time for someone new, and room to read the story.
  const hints = fighting
    ? []
    : lesson
      ? [lesson.command].filter((command): command is string => Boolean(command) && !offered.has(command!))
      : [
        ...unexamined.map((object) => `examine ${object.shortName}`),
        ...(searching === 0 && sweepQueue(world, state).length > 0 ? ['search room'] : []),
        'look',
      ].filter((command) => !offered.has(command));

  const busy = fighting || searching > 0 || state.resting === true || Boolean(state.travel);
  const [paceMs, setPaceMs] = useState<CombatBeatMs>(savedPace);
  // A shared realm runs one clock: the server's beat, whatever this browser would prefer.
  const combatBeatMs = online?.company.combatBeatMs ?? paceMs;
  useEffect(() => {
    if (!versus) {
      stopFightMusic();
      return;
    }
    const timer = window.setTimeout(() => {
      setVersus(false);
      stopFightMusic();
    }, combatBeatMs * VERSUS_SCREEN_BEATS);
    return () => window.clearTimeout(timer);
  }, [versus, combatBeatMs]);
  const [soloNextCombatAt, setSoloNextCombatAt] = useState<number>(() => Date.now() + paceMs);
  const nextCombatAt = online?.company.nextCombatAt ?? soloNextCombatAt;
  const searchTotalRef = useRef(0);
  useEffect(() => {
    if (searching === 0) searchTotalRef.current = 0;
    else if (searching > searchTotalRef.current) searchTotalRef.current = searching;
  }, [searching]);

  // On a phone, combat controls live on the play tab; jump there when a fight begins.
  useEffect(() => {
    if (fighting) setMobileTab('play');
  }, [fighting]);
  useEffect(() => {
    // A server beats for everyone.
    if (isOnline || !busy || !ready || state.gameOver) return;
    const interval = fighting ? combatBeatMs : TICK_MS;
    if (fighting) setSoloNextCombatAt(Date.now() + interval);
    // The first two beats of a fight are the versus screen and the grid.
    let opening = fighting ? 1 : 0;
    const timer = window.setInterval(() => {
      if (opening-- > 0) return;
      tick();
      if (fighting) setSoloNextCombatAt(Date.now() + interval);
    }, interval);
    return () => window.clearInterval(timer);
  }, [isOnline, busy, fighting, combatBeatMs, ready, state.gameOver, tick]);

  /** `braved` is a warning already answered. */
  const handleCommand = (rawInput: string, braved = false, keepWalk = false) => {
    // Handle local `alias` / `unalias` commands before anything else.
    const aliasResult = handleAliasCommand(rawInput, aliasesRef.current);
    if (aliasResult) {
      aliasesRef.current = aliasResult.aliases;
      saveAliases(aliasResult.aliases);
      appendLog(state, 'system', aliasResult.message);
      refresh();
      return;
    }
    const input = expandAlias(rawInput, aliasesRef.current);
    // Any manual command moves the moment on, canceling pending checks and auto-walk.
    setPendingCheck(null);
    if (!keepWalk) setWalkPath(null);
    const zone = braved ? undefined : zoneAhead(world, state, input, walking);
    if (zone && !bravedZones.current.has(zone.area)) {
      setWalkPath(null);
      setWarning({ ...zone, command: input });
      return;
    }
    const result = play(input);
    if (result.meta === 'deck') openCharacter('cards');
    if (result.meta === 'travel') setWorldMapOpen(true);
    if (result.meta === 'royals') setRoyalsOpen(true);
    if (result.meta === 'help') setHelping(true);
    if (result.meta === 'credits') setCrediting(true);
    if (result.meta === 'list') {
      const keeper = shopsHere(world, state)[0];
      if (keeper) setLookingAt(keeper.id);
    }
    if (result.meta === 'skills' || result.meta === 'cards') openCharacter(result.meta);
    if (result.meta === 'character' || result.meta === 'equipment') openCharacter('character');
    if (result.meta === 'inventory') openCharacter('inventory');
    if (result.meta === 'map') openCharacter('map');
    if (result.meta === 'save') void saveNow();
    // Together, the server decides, and says when the character has gone.
    if (result.meta === 'quit' && !online) void saveNow().then(onQuit);
  };

  /**
   * How long a combat round lasts. Alone, this browser keeps the clock; in a shared realm the
   * server does, so the choice is sent on and every page's rounds change together.
   */
  const setPace = (ms: CombatBeatMs) => {
    setPaceMs(ms);
    localStorage.setItem(PACE_KEY, String(ms));
    if (online) handleCommand(`combatbeat ${ms / 1000}`);
  };

  /** Taps show the odds before they commit; typed commands go straight through. */
  const tapCommand = (input: string) => {
    const preview = previewCheck(world, state, input);
    if (preview) {
      setPendingCheck({ command: input, preview });
      return;
    }
    setPendingCheck(null);
    handleCommand(input);
  };

  /** A mob portrait starts the fight, or picks a new target once it is running. Its short look comes first. */
  const handleMobClick = (shortName: string) => {
    const mob = mobs.find((candidate) => candidate.def.shortName === shortName);
    if (!mob || (fighting && mob.id === state.combatTarget)) return;
    handleCommand(`glance ${shortName}`);
    handleCommand(`${fighting ? 'aim' : 'attack'} ${shortName}`);
  };

  // A skill stays in hand only while it could be used right now (in combat, even to swap a queued action, or to open a fight).
  const [inHand, setInHand] = useState<string | null>(null);
  const usableSkills = fighting
    ? skillsReady(state).filter((skill) => skillWait(state, skill) === 0 && spirit >= skillCost(state, skill))
    : mobs.length > 0
      ? skillsReady(state).filter((skill) => !isSupport(skill) && spirit >= skillCost(state, skill))
      : [];
  const aiming = usableSkills.find((skill) => skill.name === inHand);
  const aims = aiming && (fighting ? skillTargets(world, state, aiming) : mobs.map((mob) => mob.id));
  const dropped = inHand !== null && !aiming;
  useEffect(() => {
    if (dropped) setInHand(null);
  }, [dropped]);
  useEffect(() => {
    if (!inHand) return;
    const cancel = (event: KeyboardEvent) => event.key === 'Escape' && setInHand(null);
    window.addEventListener('keydown', cancel);
    return () => window.removeEventListener('keydown', cancel);
  }, [inHand]);
  const useSkillOn = (name: string, target: string) => {
    setInHand(null);
    const foe = mobs.find((mob) => mob.id === target);
    if (!fighting) {
      if (foe) handleCommand(`attack ${foe.def.shortName} with ${name.toLowerCase()}`);
      return;
    }
    handleCommand(`${name} on ${foe ? foe.def.shortName : target === character.name ? 'me' : target}`);
  };
  const handleSkill = (name: string) => {
    if (name === inHand) return setInHand(null);
    const skill = usableSkills.find((each) => each.name === name);
    if (!skill) return;
    if (!fighting) {
      if (mobs.length === 1) useSkillOn(name, mobs[0]!.id);
      else if (mobs.length > 1) setInHand(name);
      return;
    }
    const targets = skillTargets(world, state, skill);
    // With nobody to choose between, there is nothing to ask.
    if (!skillAim(skill) || targets.length === 0) {
      setInHand(null);
      handleCommand(name);
    } else if (targets.length === 1) useSkillOn(name, targets[0]!);
    else setInHand(name);
  };

  // Build active status/stack pills and unspent-points/cards alert badge for the player portrait.
  const selfStatuses: StatusPill[] = [];
  const waste = wasteStatus(world, state);
  if (waste.inWaste || waste.active) {
    if (waste.cleared) {
      selfStatuses.push({
        label: `Waste Purged · ${waste.total}/${waste.total}`,
        tone: 'good',
        title: 'All corrupted chimeras in The Waste have been purged.',
      });
    } else if (waste.active) {
      selfStatuses.push({
        label: `Waste Purge · ${waste.turnsLeft}t · ${waste.remaining}/${waste.total}`,
        tone: waste.turnsLeft <= 25 ? 'bad' : 'skill',
        title: `Hunt down all ${waste.remaining} remaining corrupted chimeras in The Waste within ${waste.turnsLeft} ${waste.turnsLeft === 1 ? 'turn' : 'turns'} before the sector resets.`,
      });
    }
  }
  const frostpeak = frostpeakStatus(world, state);
  if (frostpeak.inFrostpeak || frostpeak.active) {
    if (frostpeak.saved) {
      selfStatuses.push({
        label: 'Frostpeak · Prisoner Saved',
        tone: 'good',
        title: 'Jarl-King Thrym has fallen and Prisoner Astrid is free.',
      });
    } else if (frostpeak.active) {
      selfStatuses.push({
        label: `Frostpeak Rescue · ${frostpeak.turnsLeft}t left`,
        tone: frostpeak.turnsLeft <= 20 ? 'bad' : 'skill',
        title: `Fight through all three keyed giant checkpoints and slay Jarl-King Thrym within ${frostpeak.turnsLeft} ${frostpeak.turnsLeft === 1 ? 'turn' : 'turns'} to save Prisoner Astrid.`,
      });
    }
  }
  if (state.arena?.active) {
    const lv = waveLevelFor(state.arena.baseLevel, state.arena.wave - 1);
    selfStatuses.push({
      label: `Arena · Wave ${state.arena.wave}/${state.arena.totalWaves} (Lv ${lv})`,
      tone: state.arena.wave >= 4 ? 'bad' : 'skill',
      title: `Midgaard Arena 5-wave gauntlet — Wave ${state.arena.wave} of ${state.arena.totalWaves} (no rest between waves).`,
    });
  }
  if (state.stealth) {
    selfStatuses.push({
      label: state.unseen === state.locationId ? 'Unseen' : 'Stealth',
      tone: 'skill',
      title: state.unseen === state.locationId ? 'Hidden from foes in this room' : 'Moving quietly into rooms',
    });
  }
  if (state.fight?.vengeance) {
    selfStatuses.push({
      label: `Vengeance ×${state.fight.vengeance}`,
      tone: 'skill',
      title: `${state.fight.vengeance} Vengeance ${state.fight.vengeance === 1 ? 'stack' : 'stacks'} (boosts damage)`,
    });
  }
  if (state.fight?.ward) {
    selfStatuses.push({
      label: `Ward ${state.fight.ward}`,
      tone: 'good',
      title: `Ward absorbs the next ${state.fight.ward} damage`,
    });
  }
  if (state.fight && state.fight.bolstered > 0 && state.fight.bolstered >= state.fight.beat) {
    const left = state.fight.bolstered - state.fight.beat + 1;
    selfStatuses.push({
      label: `Bolstered ${left}b`,
      tone: 'good',
      title: `Bolstered — taking reduced damage (${left} ${left === 1 ? 'beat' : 'beats'} left)`,
    });
  }
  if (state.fight?.dodge) {
    selfStatuses.push({
      label: 'Shrouded',
      tone: 'good',
      title: 'Shrouded — the next blow against you misses',
    });
  }
  if (state.fight?.reflect) {
    selfStatuses.push({
      label: `Braced ${Math.round(state.fight.reflect * 100)}%`,
      tone: 'good',
      title: `Braced — reflects ${Math.round(state.fight.reflect * 100)}% of damage taken this beat`,
    });
  }
  if (state.fight?.lingering && state.fight.lingering.until >= state.fight.beat) {
    const left = state.fight.lingering.until - state.fight.beat + 1;
    selfStatuses.push({
      label: `${state.fight.lingering.skill} ${left}b`,
      tone: 'skill',
      title: `${state.fight.lingering.skill} active (${left} ${left === 1 ? 'beat' : 'beats'} left)`,
    });
  }
  if (state.fight?.guarded && state.fight.guarded.until >= state.fight.beat) {
    const left = state.fight.guarded.until - state.fight.beat + 1;
    selfStatuses.push({
      label: `Tether ${left}b`,
      tone: 'good',
      title: `${state.fight.guarded.by} shares incoming damage (${left} ${left === 1 ? 'beat' : 'beats'} left)`,
    });
  }
  if (state.fight?.slip !== undefined && state.fight.slip >= state.fight.beat) {
    const left = state.fight.slip - state.fight.beat + 1;
    selfStatuses.push({
      label: `Slip ${left}b`,
      tone: 'good',
      title: `+25% chance to flee (${left} ${left === 1 ? 'beat' : 'beats'} left)`,
    });
  }
  if (character.fed && character.fed.beats > 0) {
    selfStatuses.push({ label: `Fed ×${character.fed.times}`, tone: 'good', title: `Faster healing (${character.fed.beats} beats left)` });
  }
  const statPts = statsLeft(character.attributes, character.level, character.traded);
  const skillPts = skillPointsLeft(character);
  const waitingCards = state.heldCards?.length ?? 0;
  const badgeParts = [
    statPts > 0 ? `${statPts} stat ${statPts === 1 ? 'pt' : 'pts'}` : '',
    skillPts > 0 ? `${skillPts} skill ${skillPts === 1 ? 'pt' : 'pts'}` : '',
    waitingCards > 0 ? `${waitingCards} ${waitingCards === 1 ? 'card' : 'cards'}` : '',
  ].filter(Boolean);
  const selfGroup = online?.company.group.find((member) => member.name === character.name);
  const party = [
    {
      name: character.name,
      portrait: portraitOf(character).id,
      hp: character.hp,
      leads: Boolean(selfGroup?.leads && (online?.company.group.length ?? 0) > 1),
      statuses: selfStatuses,
      badge: badgeParts.length > 0 ? badgeParts.join(', ') : undefined,
    },
    ...(online?.company.group ?? [])
      .filter((member) => member.near && member.name !== character.name)
      .map((member) => ({
        name: member.name,
        portrait: member.portrait,
        hp: member.hp,
        leads: member.leads,
      })),
  ];

  // Worked out afresh on each render, so it never offers what has just stopped being possible.
  const menu = menuAt ? menuFor(world, state, menuAt.who, online?.company) : undefined;
  // Gone with whoever it was about, so it cannot come back by itself.
  const stale = menuAt !== null && !menu;
  useEffect(() => {
    if (stale) setMenuAt(null);
  }, [stale]);
  useEffect(() => setMenuAt(null), [state.locationId]);
  const chooseFromMenu = ({ command }: MenuEntry) => {
    if (command) return handleCommand(command);
    const who = menuAt?.who;
    if (who?.kind === 'self') openCharacter('character');
    if (who?.kind === 'local') setLookingAt(who.id);
    if (who?.kind === 'player') setLookingAt(online?.company.here.find((each) => each.name === who.name) ?? null);
  };

  const newCard = state.newCards?.[0];
  const nextCard = () => {
    state.newCards?.shift();
    refresh();
  };

  // One pop-up at a time: the story first, then a card, then a tip.
  const prologue =
    ready && !fresh && !makingNew && !woken && state.turn === 0 && state.locationId === world.arrival && state.visited.length === 1;
  const tip = ready && !fresh && !makingNew && !prologue && !newCard && !fighting ? dueTip(world, state, new Set([...tips.seen, ...skippedTips])) : undefined;

  // Click-to-pathfind on the Room Map: walk multi-room paths step-by-step, pausing if combat begins.
  const travelTo = (locationId: string) => {
    if (fighting || state.gameOver) return;
    const direct = exits.find((candidate) => candidate.to === locationId);
    if (direct) {
      setWalkPath(null);
      setMobileTab('play');
      tapCommand(`go ${direct.label}`);
      return;
    }
    const path = findVisitedPath(world, state, locationId);
    if (!path || path.length === 0) return;
    setMobileTab('play');
    const [first, ...rest] = path;
    if (rest.length > 0) setWalkPath({ target: locationId, steps: rest, total: path.length });
    else setWalkPath(null);
    handleCommand(`go ${first!.label}`, false, true);
  };

  useEffect(() => {
    if (!walkPath) return;
    if (fighting || state.gameOver || warning) {
      setWalkPath(null);
      return;
    }
    if (state.locationId === walkPath.target || walkPath.steps.length === 0) {
      setWalkPath(null);
      return;
    }
    const timer = window.setTimeout(() => {
      const [next, ...rest] = walkPath.steps;
      if (!next) {
        setWalkPath(null);
        return;
      }
      setWalkPath(rest.length > 0 ? { ...walkPath, steps: rest } : null);
      handleCommand(`go ${next.label}`, false, true);
    }, 340);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walkPath, state.locationId, fighting, state.gameOver, warning]);

  const commandInputRef = useRef<HTMLInputElement>(null);
  const [hoverItem, setHoverItem] = useState<HoverItem | null>(null);
  const [logInspectedItem, setLogInspectedItem] = useState<ItemDefinition | null>(null);
  const [soundOn, setSoundOn] = useState<boolean>(() => savedSound());
  useEffect(() => {
    if (!fighting && !battlefieldOpen) {
      pendingCombatSoundsRef.current.clear();
      return;
    }
    if (combatAudioReady) pendingCombatSoundsRef.current.flush(soundOn);
  }, [battlefieldOpen, combatAudioReady, fighting, soundOn]);
  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) {
      warmSoundClips();
      playSound('ui', true);
    }
  };
  const toggleFightMusic = () => {
    const next = !fightMusicOn;
    setFightMusicOn(next);
    setFightMusicEnabled(next);
  };
  useEffect(() => {
    if (soundOn) warmSoundClips();
  }, [soundOn]);
  useEffect(() => {
    if (fightMusicOn) warmFightMusic();
    else stopFightMusic();
  }, [fightMusicOn]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(0);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastItem, 'id'>) => {
      const id = ++toastIdRef.current;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4800);
    },
    [],
  );

  // Clear any lingering hover tooltip when switching tabs, rooms, or dialogs.
  useEffect(() => {
    setHoverItem(null);
  }, [characterOpen, panelTab, state.locationId]);

  // One notice when the browser refuses to save. A later success clears it so a new failure can speak again.
  const warnedSave = useRef(false);
  useEffect(() => {
    if (saveFailed && !warnedSave.current) {
      warnedSave.current = true;
      pushToast({
        tone: 'warn',
        title: 'Not saved',
        body: 'This browser refused to save your progress. It may be lost when the page closes.',
      });
    } else if (!saveFailed) {
      warnedSave.current = false;
    }
  }, [saveFailed, pushToast]);

  // Celebration toasts, level-up popup & audio cues (skipping initial hydrate/mount).
  const hydratedRef = useRef(false);
  const prevLevelRef = useRef(character.level);
  const prevXpRef = useRef(character.xp);
  const prevDeathsRef = useRef(state.tally.deaths ?? 0);
  const prevFightingRef = useRef(fighting);
  const prevBoardOpenRef = useRef(Boolean(state.battlefield));
  const prevLocIdRef = useRef(state.locationId);
  const encounterRef = useRef<EncounterState>(NO_ENCOUNTER);
  const [levelUp, setLevelUp] = useState<LevelUpCelebration | null>(null);
  const [deathNotice, setDeathNotice] = useState<DeathNotice | null>(null);
  const [combatSummary, setCombatSummary] = useState<CombatSummary | null>(null);
  const [autoOpen, setAutoOpen] = useState(false);
  // The rules live in the browser, so the Options label follows their own change event.
  const [autoRulesRev, setAutoRulesRev] = useState(0);
  useEffect(() => {
    const bump = () => setAutoRulesRev((was) => was + 1);
    window.addEventListener('watchtower-auto-rules-changed', bump);
    return () => window.removeEventListener('watchtower-auto-rules-changed', bump);
  }, []);
  const autoLabel = useMemo(() => autoSummary(state), [state, autoRulesRev]);
  const prevAchRef = useRef(state.achievements.length);
  const prevHeldRef = useRef((state.heldCards?.length ?? 0) + (state.newCards?.length ?? 0));
  const prevOfferRef = useRef<string | undefined>(online?.company.offer);
  const prevLogIdRef = useRef<string | undefined>(log.at(-1)?.id);

  useEffect(() => {
    if (!ready) return;
    if (!hydratedRef.current) {
      hydratedRef.current = true;
      prevLevelRef.current = character.level;
      prevXpRef.current = character.xp;
      prevDeathsRef.current = state.tally.deaths ?? 0;
      prevFightingRef.current = fighting;
      prevLocIdRef.current = state.locationId;
      prevBoardOpenRef.current = Boolean(state.battlefield);
      encounterRef.current = { ...NO_ENCOUNTER };
      prevAchRef.current = state.achievements.length;
      prevHeldRef.current = (state.heldCards?.length ?? 0) + (state.newCards?.length ?? 0);
      prevOfferRef.current = online?.company.offer;
      prevLogIdRef.current = log.at(-1)?.id;
      return;
    }

    // Definitive Death notification
    const deathsNow = state.tally.deaths ?? 0;
    const justDied = deathsNow > prevDeathsRef.current;
    if (justDied) {
      const causeEntry = [...log].reverse().find((e) => e.tone === 'death');
      const corpseRoom =
        state.corpse && state.corpse !== state.locationId
          ? (world.locations[state.corpse]?.name ?? state.corpse)
          : undefined;
      setCombatSummary(null);
      setDeathNotice({
        cause: causeEntry?.text ?? 'You fell in battle.',
        corpseRoom,
        wakeRoom: location.name,
      });
    }
    prevDeathsRef.current = deathsNow;

    // Noted while they are on the board, as the dead may be gone from it by the end.
    const bossOnField =
      fighting && Object.keys(state.battlefield?.units ?? {}).some((id) => /boss/.test(world.mobs[id]?.rank ?? ''));
    const spoils = encounterSpoils(log, encounterRef.current.startLogId);
    const step = encounterStep(encounterRef.current, {
      fighting,
      wasFighting: prevFightingRef.current,
      boardOpen: battlefieldOpen,
      wasBoardOpen: prevBoardOpenRef.current,
      justDied,
      sameRoom: state.locationId === prevLocIdRef.current,
      bossOnField,
      livingCombatants: mobs.length > 0,
      hasKills: spoils.kills > 0,
      logTailId: log.at(-1)?.id,
    });
    encounterRef.current = step.state;

    // Combat End: one Victory per encounter, however many foes it took.
    if (step.events.includes('start')) setCombatSummary(null);
    if (step.events.includes('escaped')) {
      setCombatSummary({ id: Date.now(), outcome: 'escaped', kills: 0, spoils: [] });
    }
    if (step.events.includes('victory')) {
      const summary: CombatSummary = {
        id: Date.now(),
        outcome: 'victory',
        kills: spoils.kills,
        spoils: spoils.spoils,
        boss: step.state.boss,
      };
      setCombatSummary(summary);
      // Played where the summary is made, so a banner mounting again cannot replay it.
      playVictoryChime(soundOn, summary.boss);
    }
    if (step.events.includes('clear-summary')) setCombatSummary(null);
    prevFightingRef.current = fighting;
    prevLocIdRef.current = state.locationId;
    prevBoardOpenRef.current = Boolean(state.battlefield);
    if (character.level > prevLevelRef.current) {
      const fromLevel = prevLevelRef.current;
      const fromXp = prevXpRef.current;
      const toLevel = character.level;
      const toXp = character.xp;
      setLevelUp((current) =>
        current
          ? { ...current, toLevel: Math.max(current.toLevel, toLevel), toXp: Math.max(current.toXp, toXp) }
          : { fromLevel, toLevel, fromXp, toXp },
      );
      pushToast({
        tone: 'level',
        title: `Level ${character.level}!`,
        body: 'Congratulations, you leveled! New points await.',
        actionLabel: 'Spend points',
        onAction: () => openCharacter('character'),
      });
    }
    prevLevelRef.current = character.level;
    prevXpRef.current = character.xp;

    /** What the last line of its kind named, so that a pop-up can say it too. */
    const named = (line: RegExp) => [...log].reverse().map((entry) => line.exec(entry.text)).find(Boolean);
    if (state.achievements.length > prevAchRef.current) {
      pushToast({
        tone: 'achieve',
        title: 'Achievement Unlocked',
        body: named(/^Achievement: (.+)\.$/)?.[1] ?? 'A new mark is recorded in your Character log.',
        actionLabel: 'View',
        onAction: () => openCharacter('character'),
      });
      playSound('level', soundOn);
    }
    prevAchRef.current = state.achievements.length;

    const cardCount = (state.heldCards?.length ?? 0) + (state.newCards?.length ?? 0);
    if (cardCount > prevHeldRef.current) {
      const card = named(/^You earn the ([^:]+): (.+?)\. It is in your deck/);
      pushToast({
        tone: 'card',
        title: card ? `New Card: ${card[1]}` : 'New Card Found',
        body: card ? `${card[2]}.` : 'A card was added to your collection.',
        actionLabel: 'Open Deck',
        onAction: () => openCharacter('cards'),
      });
      playSound('card', soundOn);
    }
    prevHeldRef.current = cardCount;

    const offer = online?.company.offer;
    if (offer && offer !== prevOfferRef.current) {
      pushToast({
        tone: 'offer',
        title: 'Incoming Offer',
        body: offer,
        actionLabel: 'Accept',
        onAction: () => handleCommand('accept'),
      });
      playSound('ui', soundOn);
    }
    prevOfferRef.current = offer;

    const latest = log.at(-1);
    if (latest && latest.id !== prevLogIdRef.current) {
      const prevIdx = prevLogIdRef.current ? log.findIndex((e) => e.id === prevLogIdRef.current) : -1;
      const freshEntries = prevIdx >= 0 ? log.slice(prevIdx + 1) : [latest];
      prevLogIdRef.current = latest.id;
      const audioOn = soundOn;
      const combatSound = (cue: CombatSoundCue) => {
        if (fighting || battlefieldOpen) {
          pendingCombatSoundsRef.current.play(cue, audioOn, combatAudioReady);
        } else if (cue === 'deathChord') {
          playDeathChord(audioOn);
        } else {
          playSound(cue, audioOn);
        }
      };
      const kicking = freshEntries.some((e) => /^(Kick|Boxing)(:| hits| misses)/.test(e.text));
      const bashing = freshEntries.some((e) => /^Bash(:| hits)/.test(e.text));
      const playerDied = freshEntries.some((e) => e.tone === 'death') && !justDied;
      const critical = freshEntries.some((e) => e.tone === 'crit' || (e.tone === 'skill' && /\bcritically\b/i.test(e.text)));
      const arrowMiss = freshEntries.some((e) => e.tone === 'miss' && /^You shoot at\b/i.test(e.text));
      const playerMiss = freshEntries.some(
        (e) =>
          (e.tone === 'miss' && (/^You swing at\b/.test(e.text) || /\bfor 0\b/i.test(e.text))) ||
          (e.tone === 'skill' && /\band miss\b/i.test(e.text)),
      );
      const landed = freshEntries.some((e) => e.tone === 'you' || e.tone === 'skill' || e.tone === 'kill');
      const attackCue: CombatSoundCue | undefined = kicking
        ? 'kick'
        : bashing
          ? 'bash'
          : playerDied
            ? 'deathChord'
            : critical
              ? 'crit'
              : arrowMiss
                ? 'arrowMiss'
                : playerMiss
                  ? 'miss'
                  : landed
                    ? character.readied === 'ranged'
                      ? 'arrowHit'
                      : 'hit'
                    : undefined;
      if (attackCue) combatSound(attackCue);
      if (attackCue && critical && attackCue !== 'crit') combatSound('crit');

      // A shield's own line, which sounds alongside whatever the player's swing did.
      const blocked = (e: (typeof log)[number]) => e.tone === 'aid' && /^Your .+ takes \d+\. It can take \d+ more\.$/.test(e.text);
      // The blow that uses the last of it breaks it instead.
      if (freshEntries.some((e) => blocked(e) && e.text.endsWith(' 0 more.'))) combatSound('shieldBreak');
      else if (freshEntries.some(blocked)) combatSound('block');
      const parried = (e: (typeof log)[number]) => e.tone === 'aid' && /^You parry /.test(e.text);
      if (freshEntries.some(parried)) combatSound('parry');
      // A legendary piece falling. White and blue ones drop quietly.
      if (freshEntries.some((e) => /It drops .*\bfabled /i.test(e.text))) combatSound('legendary');
      const drank = (e: (typeof log)[number]) => /^You drink the /.test(e.text);
      if (freshEntries.some(drank)) combatSound('drink');
      // Being healed, or healing someone else. Wards and blocks are also 'aid', and are not this.
      if (freshEntries.some((e) => e.tone === 'aid' && /(heals you for|gives you |^You give )/.test(e.text))) combatSound('heal');
      // Money changing hands, not merely being counted or priced.
      if (freshEntries.some((e) => /(You (take|sell|buy|find|collect|pick up)\b[^.]*\d CR\b|(gives you|holds) [\d,]+ CR\b)/.test(e.text))) combatSound('coin');
      // Orc Chief corrupted-packet rollback glitch + confused grunt.
      if (freshEntries.some((e) => e.text.includes("Entity 'orc-chief' state desync"))) {
        combatSound('sfx_orc_rollback_glitch');
        window.setTimeout(() => combatSound('sfx_orc_chief_confused_grunt'), 480);
      }
      // A foe's swing or shot going past. The player's own misses all begin "You" or "Your".
      const dodged = freshEntries.find((e) => e.tone === 'miss' && !/^You/.test(e.text) && /(misses|where you were)\.$/.test(e.text));
      if (dodged) combatSound(/Arrow/.test(dodged.text) ? 'arrowMiss' : 'foeMiss');
      if (!attackCue) {
        if (freshEntries.some((e) => e.tone === 'death') && !justDied) {
          combatSound('deathChord');
        } else if (freshEntries.some((e) => e.tone === 'crit' || (e.tone === 'skill' && /\bcritically\b/i.test(e.text)))) {
          combatSound('crit');
        } else if (freshEntries.some((e) => e.tone === 'miss' && /^You shoot at\b/i.test(e.text))) {
          combatSound('arrowMiss');
        } else if (
          freshEntries.some(
            (e) =>
              (e.tone === 'miss' && /^You swing at\b/i.test(e.text)) ||
              (e.tone === 'skill' && /\band miss\b/i.test(e.text)) ||
              /\bfor 0\b/i.test(e.text),
          )
        ) {
          combatSound('miss');
        } else if (freshEntries.some((e) => e.tone === 'you' || e.tone === 'skill' || e.tone === 'kill')) {
          combatSound(character.readied === 'ranged' ? 'arrowHit' : 'hit');
        }
      }
      // Over the blow that did it.
      if (freshEntries.some((e) => e.tone === 'kill')) combatSound('foeDeath');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, character.level, state.achievements.length, state.heldCards?.length, state.newCards?.length, online?.company.offer, revision, soundOn, combatAudioReady]);

  // Area 12 (Orc Enclave) room-entry audio cues.
  const prevOrcRoomRef = useRef(state.locationId);
  useEffect(() => {
    const prev = prevOrcRoomRef.current;
    prevOrcRoomRef.current = state.locationId;
    if (prev === state.locationId) return;
    const audioOn = soundOn;
    if (!audioOn) return;
    switch (state.locationId) {
      case 'orc-clearing':
        playSound('sfx_orc_bird_glitch_cutoff', true);
        break;
      case 'orc-hall':
        playSound('sfx_orc_unison_exhale', true);
        break;
      case 'orc-barrier':
      case 'skull-poles':
        playSound('sfx_orc_barrier_hum', true);
        break;
      case 'orc-lab':
        playSound('sfx_orc_lab_crackle', true);
        break;
    }
  }, [state.locationId, soundOn]);

  // Swapping between blade and bow, whether you asked for it or a foe closed.
  const readiedRef = useRef(character.readied);
  useEffect(() => {
    const was = readiedRef.current;
    readiedRef.current = character.readied;
    if (was !== character.readied) {
      pendingCombatSoundsRef.current.play('drawBlade', soundOn, combatAudioReady || !fighting);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character.readied, combatAudioReady, fighting, soundOn]);

  // Load & run user-defined IF / THEN Automated Commands once per combat beat.
  const [autoRules, setAutoRules] = useState<AutoRule[]>(() => loadAutoRules(character.name));
  useEffect(() => {
    setAutoRules(loadAutoRules(character.name));
    const onChanged = () => setAutoRules(loadAutoRules(character.name));
    window.addEventListener('watchtower-auto-rules-changed', onChanged);
    return () => window.removeEventListener('watchtower-auto-rules-changed', onChanged);
  }, [character.name]);

  const lastAutoBeatRef = useRef<number>(-1);
  const currentBeat = state.fight?.beat ?? -1;
  useEffect(() => {
    if (!fighting) {
      lastAutoBeatRef.current = -1;
      return;
    }
    if (state.healing || state.gameOver || autoRules.length === 0) return;
    if (currentBeat === lastAutoBeatRef.current) return;
    const cmd = evaluateAutoRules(world, state, autoRules, party);
    if (cmd) {
      lastAutoBeatRef.current = currentBeat;
      handleCommand(cmd);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fighting, currentBeat, state.healing, state.gameOver, autoRules, revision]);

  // Room-contextual clickable keywords for the Story Log (exits, visible objects, NPCs).
  const logKeywords: InlineKeyword[] = useMemo(() => {
    const out: InlineKeyword[] = [];
    for (const exit of exits) {
      out.push({ word: exit.label, command: `go ${exit.label}`, title: `Go ${exit.label}` });
    }
    for (const obj of objects) {
      out.push({ word: obj.shortName, command: `examine ${obj.shortName}`, title: `Examine ${obj.name}` });
    }
    for (const local of people) {
      out.push({ word: local.shortName, command: `talk ${local.shortName}`, title: `Talk to ${local.name}` });
    }
    return out;
  }, [exits, objects, people]);

  // Candidate commands & target words for Tab autocomplete in CommandInput.
  const commandCompletions = useMemo(() => {
    const list: string[] = [
      'look',
      'search room',
      'rest',
      'stand',
      'stealth',
      'flee',
      'cancel',
      'get all',
      'offer miniatures',
      'deck',
      'inventory',
      'skills',
      'map',
      'travel',
      'who',
      'affects',
      'help',
    ];
    for (const exit of exits) {
      list.push(exit.label, `go ${exit.label}`);
    }
    for (const obj of objects) {
      list.push(`examine ${obj.shortName}`, obj.shortName);
    }
    for (const mob of mobs) {
      list.push(`attack ${mob.def.shortName}`, `consider ${mob.def.shortName}`, mob.def.shortName);
    }
    for (const local of people) {
      list.push(`talk ${local.shortName}`, local.shortName);
    }
    for (const neighbour of online?.company.here ?? []) {
      list.push(neighbour.name, `tell ${neighbour.name}`, `give `, `group invite ${neighbour.name}`);
    }
    for (const skill of TRAINABLE) {
      list.push(`train ${skill}`);
    }
    for (const royal of skillsReady(state)) {
      list.push(royal.name.toLowerCase());
    }
    for (const entry of character.inventory) {
      const item = world.items[entry.itemId];
      if (!item || item.miniature || item.id === 'coins') continue;
      const lower = callIt(world, character, item);
      list.push(lower);
      if (item.draught) list.push(`drink ${lower}`);
      else if (item.slot) list.push(`wear ${lower}`);
    }
    for (const entry of state.ground[state.locationId] ?? []) {
      const item = world.items[entry.itemId];
      if (item) list.push(`take ${item.name.toLowerCase()}`);
    }
    return [...new Set(list.map((s) => s.trim()).filter(Boolean))];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exits, objects, mobs, people, online?.company.here, character.inventory, state.ground, state.locationId, revision]);

  useEffect(() => {
    const DIR_KEYS: Record<string, string> = {
      ArrowUp: 'north',
      Numpad8: 'north',
      ArrowDown: 'south',
      Numpad2: 'south',
      ArrowRight: 'east',
      Numpad6: 'east',
      ArrowLeft: 'west',
      Numpad4: 'west',
      Numpad9: 'up',
      PageUp: 'up',
      Numpad3: 'down',
      PageDown: 'down',
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const active = document.activeElement as HTMLElement | null;
      if (
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.tagName === 'SELECT' ||
          active.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'Escape' && characterOpen && !document.querySelector('dialog[open]')) {
        event.preventDefault();
        setCharacterOpen(false);
        return;
      }
      if (
        worldMapOpen ||
        whoOpen ||
        levelUp ||
        deathNotice ||
        royalsOpen ||
        helping ||
        crediting ||
        admining ||
        reporting ||
        makingNew ||
        fresh
      ) {
        return;
      }
      // Any other window too, such as a card or a person's.
      if (document.querySelector('dialog[open]')) return;

      // Focus command bar from anywhere with `/` or `Enter` (when not pressing a focused button).
      if (event.key === '/' || (event.key === 'Enter' && active?.tagName !== 'BUTTON')) {
        event.preventDefault();
        commandInputRef.current?.focus();
        return;
      }

      const key = event.key.toLowerCase();
      // In a fight A, C and F are the strip under the board: attack, consider, flee.
      const foe = fighting && !characterOpen ? state.combatTarget ? mobs.find((m) => m.id === state.combatTarget) : undefined : undefined;
      if (foe && (key === 'a' || key === 'c')) {
        event.preventDefault();
        handleCommand(`${key === 'a' ? 'attack' : 'consider'} ${foe.def.shortName}`);
      } else if (fighting && !characterOpen && key === 'f') {
        event.preventDefault();
        handleCommand('flee');
      } else if (key === 'c') {
        event.preventDefault();
        setCharacterOpen((open) => (open && panelTab === 'character' ? false : (setPanelTab('character'), true)));
      } else if (key === 'd') {
        event.preventDefault();
        setCharacterOpen((open) => (open && panelTab === 'cards' ? false : (setPanelTab('cards'), true)));
      } else if (key === 'm') {
        event.preventDefault();
        setWorldMapOpen(true);
      } else if (fighting && !characterOpen && key >= '1' && key <= '6') {
        const index = Number(key) - 1;
        const skill = hotbarSkills(state)[index];
        if (
          skill &&
          skillWait(state, skill) === 0 &&
          spirit >= skillCost(state, skill) &&
          canUseRoyalSkill(state.battlefield, PLAYER_UNIT, skill.name, state.combatTarget)
        ) {
          event.preventDefault();
          handleSkill(skill.name);
        }
      } else if (fighting && !characterOpen && event.key === 'Tab' && mobs.length > 1) {
        event.preventDefault();
        const curIdx = mobs.findIndex((m) => m.id === state.combatTarget);
        const nextMob = mobs[(curIdx + 1) % mobs.length]!;
        handleMobClick(nextMob.def.shortName);
      } else if (!characterOpen && key === 'h') {
        const bestHeal = bestHealingDraught(world, state);
        if (bestHeal && character.hp.current < character.hp.max && draughtWait(state) === 0) {
          event.preventDefault();
          handleCommand(`drink ${bestHeal.name.toLowerCase()}`);
        }
      } else if (!characterOpen && key === 's') {
        const spItem = nextDraught(world, state, 'spirit').item;
        if (spItem && spirit < maxSpirit(character) && draughtWait(state) === 0) {
          event.preventDefault();
          handleCommand(`drink ${spItem.name.toLowerCase()}`);
        }
      } else if (!characterOpen && key === 't') {
        const twin = nextDraught(world, state, 'twin').item;
        if (twin && (spirit < maxSpirit(character) || character.hp.current < character.hp.max) && draughtWait(state) === 0) {
          event.preventDefault();
          handleCommand(`drink ${twin.name.toLowerCase()}`);
        }
      } else if (!fighting && !characterOpen && key === 'r') {
        if (state.resting) {
          event.preventDefault();
          handleCommand('stand');
        } else if (character.hp.current < character.hp.max) {
          event.preventDefault();
          handleCommand('rest');
        }
      } else if (!fighting && !characterOpen) {
        const dir = DIR_KEYS[event.key] ?? DIR_KEYS[event.code];
        if (dir) {
          const match = exits.find((e) => e.label.toLowerCase() === dir);
          if (match) {
            event.preventDefault();
            tapCommand(`go ${match.label}`);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [characterOpen, panelTab, worldMapOpen, whoOpen, levelUp, royalsOpen, helping, crediting, admining, reporting, makingNew, fresh, fighting, state, spirit, mobs, exits]);

  // Subtle ambient room flavor ticks while idle (~55s, paused in combat/travel/modals/hidden tab).
  useEffect(() => {
    if (!ready || fighting || state.travel || state.sweep || state.resting || state.gameOver) return;
    const timer = window.setInterval(() => {
      if (document.hidden || characterOpen || worldMapOpen || whoOpen || levelUp) return;
      const line = pickAmbientLine(location.area, lastAmbientRef.current);
      lastAmbientRef.current = line;
      appendLog(state, 'narrative', line);
      refresh();
    }, 55_000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, fighting, state.travel, state.sweep, state.resting, state.gameOver, location.area, characterOpen, worldMapOpen, whoOpen, levelUp]);

  const busyBar: BusyBar | undefined = walkPath
    ? {
        label: `Walking to ${world.locations[walkPath.target]?.name ?? walkPath.target} (${walkPath.steps.length} ${walkPath.steps.length === 1 ? 'step' : 'steps'} left)`,
        share: Math.max(0.08, (walkPath.total - walkPath.steps.length) / walkPath.total),
        stopCommand: 'cancel',
        stopLabel: 'Stop',
      }
    : state.travel
      ? {
          label: `Traveling to ${state.travel.place} (${state.travel.beats} ${state.travel.beats === 1 ? 'beat' : 'beats'} left)`,
          share: Math.max(0.05, Math.min(1, (5 - state.travel.beats) / 5)),
          stopCommand: 'cancel',
          stopLabel: 'Stop',
        }
      : searching > 0
        ? {
            label: `Searching room (${searching} ${searching === 1 ? 'thing' : 'things'} left)`,
            share: searchTotalRef.current > 0 ? Math.max(0.08, (searchTotalRef.current - searching) / searchTotalRef.current) : undefined,
            stopCommand: 'cancel',
            stopLabel: 'Stop',
          }
        : state.resting
          ? {
              label: `Resting (${asPercent(playerRecovery(world, state))} HP/beat)`,
              share: character.hp.max > 0 ? character.hp.current / character.hp.max : 1,
              stopCommand: 'stand',
              stopLabel: 'Stand',
            }
          : undefined;

  const [splitPrompt, setSplitPrompt] = useState<{
    to: string;
    kind: 'coins' | 'item';
    itemName?: string;
    max: number;
    amount: string;
  } | null>(null);

  const handleItemDrop = (payload: DragPayload, target: string) => {
    if (fighting || state.gameOver) return;
    if (payload.kind === 'pack') {
      const item = world.items[payload.itemId];
      if (!item) return;
      if (target.startsWith('slot:')) {
        const slot = target.slice('slot:'.length);
        const offHand = slot === 'shield' && isLight(item) && Boolean(state.character.arts?.dualWield);
        if (offHand || placesFor(item).includes(slot as typeof item.slot & string)) {
          handleCommand(`wear ${callIt(world, state.character, item)}`);
        }
        return;
      }
      if (target === 'ground') {
        handleCommand(`drop ${callIt(world, state.character, item)}`);
        return;
      }
      if (target.startsWith('portrait:player:')) {
        const to = target.slice('portrait:player:'.length);
        if (payload.qty > 1) {
          setSplitPrompt({ to, kind: 'item', itemName: callIt(world, state.character, item), max: payload.qty, amount: '1' });
        } else {
          handleCommand(`give ${callIt(world, state.character, item)} to ${to}`);
        }
      }
      return;
    }
    if (payload.kind === 'equipped') {
      const item = world.items[payload.itemId];
      if (!item) return;
      if (target === 'pack') {
        handleCommand(`remove ${callIt(world, state.character, item)}`);
      }
      return;
    }
    if (payload.kind === 'coins') {
      if (target.startsWith('portrait:player:')) {
        const to = target.slice('portrait:player:'.length);
        setSplitPrompt({
          to,
          kind: 'coins',
          max: payload.amount,
          amount: String(Math.min(payload.amount, 10)),
        });
      }
      return;
    }
    if (payload.kind === 'ground') {
      const item = world.items[payload.itemId];
      if (!item) return;
      if (target === 'portrait:self' || target === 'pack') {
        handleCommand(`take ${item.name.toLowerCase()}`);
      } else if (target.startsWith('portrait:player:')) {
        const to = target.slice('portrait:player:'.length);
        handleCommand(`take ${item.name.toLowerCase()}`);
        handleCommand(`give ${item.name.toLowerCase()} to ${to}`);
      }
    }
  };

  const itemDrag = useItemDrag(handleItemDrop);

  const commandStatus = undefined;

  const sideHeight: CSSProperties | undefined =
    logSize.height !== null ? { height: logSize.height, flex: '0 0 auto' } : undefined;

  const radarView = !radarOverlay && (
    <DockedRadar
      windowed={swapped}
      world={world}
      state={state}
      fighting={fighting}
      onExpandOverlay={() => setRadarOverlay(true)}
      onTravel={travelTo}
    />
  );

  /** Beside the commands the radar is a window like the others; in the log it is part of the log's. */
  const radar = radarView && swapped ? (
    <DockablePanel
      id="radar"
      title="Radar"
      className="dock-part--radar"
      defaultRect={{ x: 800, y: 62, w: 420, h: 300 }}
      minWidth={240}
      minHeight={180}
    >
      {radarView}
    </DockablePanel>
  ) : radarView;

  /** The side column's bottom edge and corner, on whichever panel stands there. */
  const sideGrips = (
    <>
      <div
        className="story-pane__grip-y"
        role="separator"
        aria-orientation="horizontal"
        aria-label="Resize story and battle scroll height"
        title="Drag to resize height. Double-click to reset."
        tabIndex={0}
        {...logSize.heightGrip}
      />
      <div
        className="story-pane__grip-corner"
        role="separator"
        aria-label="Resize story and battle scroll width and height"
        title="Drag to resize both dimensions. Double-click to reset."
        tabIndex={0}
        {...logSize.cornerGrip}
      />
    </>
  );

  const commandPanel = (
    <DockablePanel
      key="command"
      id="command"
      title={fighting ? 'Command Panel · Combat' : 'Command Panel · Exploration'}
      className="dock-part--command"
      defaultRect={{ x: 24, y: 424, w: 760, h: 245 }}
      minWidth={420}
      minHeight={460}
    >
      <div className="game__log panel">
        {desk && (
          <div className="side-exits">
            {!fighting && <ExitBar exits={exits} onGo={(label) => tapCommand(`go ${label}`)} />}
          </div>
        )}
        <div className="game__scroll">
          <ActionPanel
            boardSlot={desk ? boardSlot : null}
            showProse={!desk}
            altarButton={altarOffer}
            world={world}
            state={state}
            fighting={fighting}
            ways={exits
              .filter((exit) => exitGate(world, state, exit).ok)
              .map((exit) => exit.label)}
            steps={fighting ? [] : steps}
            hints={hints}
            onAim={handleMobClick}
            onCommand={handleCommand}
            onTap={tapCommand}
            menu={menuTrigger}
            aiming={aiming?.name}
            onSkill={handleSkill}
            onMove={(unitId, dest) => moveUnit(unitId, dest.col, dest.row)}
            onCloseBattlefield={closeBattlefield}
            hideBoard={!boardShown}
            inlineBoard={!desk}
            onLoot={(commands) => commands.forEach((command) => handleCommand(command))}
            onSkillTarget={(mobId) => aiming && useSkillOn(aiming.name, mobId)}
            leading={leadsGroup}
            pickUp={itemDrag.pickUp}
            wasDragged={itemDrag.wasDragged}
            onHoverItem={setHoverItem}
            combatBeatMs={combatBeatMs}
            onPace={setPace}
            nextCombatAt={nextCombatAt}
            fxMobs={artMobs}
            party={party}
            lastHeal={lastHeal}
            soundEnabled={soundOn}
            onUseSkillOn={(skill, unitId) => useSkillOn(skill, unitId)}
            disabled={state.gameOver}
          />
        </div>
        {pendingCheck && (
          <CheckPrompt
            preview={pendingCheck.preview}
            command={pendingCheck.command}
            onConfirm={() => {
              const { command } = pendingCheck;
              setPendingCheck(null);
              handleCommand(command);
            }}
            onCancel={() => setPendingCheck(null)}
          />
        )}
      </div>
    </DockablePanel>
  );

  const logPanel = (
    <DockablePanel
      key="log"
      id="log"
      title="Story & Battle Log"
      className="dock-part--log"
      defaultRect={{ x: 800, y: 62, w: 420, h: 740 }}
      minWidth={260}
      minHeight={200}
    >
      <section
        ref={swapped ? undefined : logSize.panel}
        className={`panel story-pane${fighting ? ' story-pane--live' : ''}`}
        style={swapped ? undefined : sideHeight}
        aria-label="Story and battle log"
      >
        {fighting && <span className="story-pane__badge">fighting</span>}
        {!swapped && radar}
        <NarrativeLog
          entries={log}
          keywords={logKeywords}
          onCommand={tapCommand}
          onInspectItem={setLogInspectedItem}
          onOpenCards={() => openCharacter('cards')}
        />
        {paneSplitter('input', 'Resize the command bar', 44, 160)}
        <div className="story-pane__input">
          {online && (
            <CompanyBar
              hideHere={desk && !boardUp}
              company={online.company}
              onCommand={handleCommand}
              menu={menuTrigger}
            />
          )}
          <CommandInput
            onSubmit={handleCommand}
            completions={commandCompletions}
            inputRef={commandInputRef}
            status={commandStatus}
            busyBar={busyBar}
            online={Boolean(online)}
            draft={commandDraft}
            disabled={state.gameOver}
          />
          {!desk && (
          <div className="game__footer">
            {fighting ? (
              <span className="game__footer-status">In combat</span>
            ) : (
              <span />
            )}
            <button type="button" className="game__help" onClick={() => setHelping(true)}>
              Help
            </button>
          </div>
          )}
        </div>
        {!swapped && sideGrips}
      </section>
    </DockablePanel>
  );

  return (
    <div className="game">
      <header className="app-header">
        <h1 className="app-header__title" aria-label="DungeonCaste">
          <span className="app-header__title-long" aria-hidden="true">
            DungeonCaste
          </span>
          <span className="app-header__title-short" aria-hidden="true">
            DungeonCaste
          </span>
        </h1>
        <span className="app-header__version" title={`Build ${APP_BUILD_LABEL}`}>
          {APP_VERSION}
        </span>
        <div className="vitals">
          <span className="vital vital--hp" title="Health">
            <span className="vital__label">HP</span>
            <Gauge value={character.hp.current} max={character.hp.max} kind="hp" />
            <span className="vital__num">
              {character.hp.current}/{character.hp.max}
            </span>
          </span>
          <span className="vital vital--sp" title="Spirit">
            <span className="vital__label">SP</span>
            <Gauge value={spirit} max={maxSpirit(character)} kind="sp" />
            <span className="vital__num">
              {spirit}/{maxSpirit(character)}
            </span>
          </span>
          <span className="vital vital--xp" title={`Experience (Level ${character.level})`}>
            <span className="vital__xp-row">
              <span className="vital__label">XP</span>
              <Gauge value={progress.current} max={progress.needed} kind="xp" />
              <span className="vital__num">
                {progress.current}/{progress.needed}
              </span>
            </span>
            <span className="vitals__level">Level {character.level}</span>
          </span>
          <span className="app-header__purse" title="Coins on you">
            <Coins amount={purse(state)} />
          </span>
        </div>
        <div className="app-header__actions">
          {online && (
            <button
              type="button"
              className={whoOpen ? 'is-active' : ''}
              title="See who is online"
              onClick={() => setWhoOpen(true)}
            >
              {online.company.online.length} online
            </button>
          )}
          <OptionsMenu
            soundOn={soundOn}
            onToggleSound={toggleSound}
            fightMusicOn={fightMusicOn}
            onToggleFightMusic={toggleFightMusic}
            autoLabel={autoLabel}
            onOpenAuto={() => setAutoOpen(true)}
            compact={compactHeader}
            inspector={inspectorOpen}
            onToggleInspector={() => setInspectorOpen((open) => !open)}
            onSave={online ? undefined : () => void saveNow()}
            onResetLayout={() => resetAllDockablePanels()}
          />
          {online?.company.keeper && (
            <button type="button" onClick={() => setAdmining(true)}>
              Admin
            </button>
          )}
          <button type="button" onClick={() => setReporting(true)} aria-label="Report a bug" title="Report a bug">
            Bug
          </button>
          {desk && (
            <button type="button" onClick={() => setHelping(true)}>
              Help
            </button>
          )}
          {!compactHeader && (
            <button
              type="button"
              className="app-header__wide"
              title="Dock all floating panels and reset panel sizes"
              onClick={() => resetAllDockablePanels()}
            >
              Reset Layout
            </button>
          )}
          {!compactHeader && (
            <button
              type="button"
              className={`app-header__wide${inspectorOpen ? ' is-active' : ''}`}
              onClick={() => setInspectorOpen((open) => !open)}
              aria-pressed={inspectorOpen}
            >
              Inspector
            </button>
          )}
          {!online && !compactHeader && (
            <button
              type="button"
              className="app-header__wide"
              title={
                savedAt
                  ? `Saved to ${storageName} at ${new Date(savedAt).toLocaleTimeString()}`
                  : 'Not saved yet'
              }
              onClick={() => void saveNow()}
            >
              Save
            </button>
          )}
          <button
            type="button"
            disabled={fighting}
            title={fighting ? 'Not in a fight. Flee first.' : undefined}
            // Home to the fountain, saved, and gone. Not out of a place there is no way back into.
            // With no server to ask, only the page can leave.
            onClick={() => (online?.trouble ? online.onSwitch() : handleCommand(location.wakeAt ? 'quit' : 'camp'))}
          >
            Log out
          </button>
        </div>
      </header>

      {warning && (
        <ZoneWarning
          zone={warning}
          levels={walking}
          followed={warning.command === undefined}
          onGo={() => {
            bravedZones.current.add(warning.area);
            setWarning(null);
            if (warning.command !== undefined) handleCommand(warning.command, true);
          }}
          onRecall={() => {
            setWarning(null);
            handleCommand('recall', true);
          }}
          onClose={() => setWarning(null)}
        />
      )}

      {admining && (
        <AdminMenu
          combatBeatMs={combatBeatMs}
          onCommand={(command) => {
            setMobileTab('log');
            handleCommand(command);
          }}
          onClose={() => setAdmining(false)}
        />
      )}

      {reporting && (
        <BugReport
          state={state}
          room={location}
          together={isOnline}
          onClose={() => setReporting(false)}
        />
      )}

      {crediting && <CreditsDialog onClose={() => setCrediting(false)} />}
      {helping && (
        <HelpDialog keeper={Boolean(online?.company.keeper)} onCommand={handleCommand} onClose={() => setHelping(false)} />
      )}

      {!ready && (
        <div className="game__loading">
          <p>{online?.trouble ?? 'Loading your game…'}</p>
          {online?.trouble && (
            <button type="button" onClick={online.onLeave}>
              Back to signing in
            </button>
          )}
        </div>
      )}

      <main
        ref={logSize.main}
        className="game__main"
        data-layout={layout}
        data-desk={desk ? '' : undefined}
        data-tab={mobileTab}
        style={logSize.width !== null ? ({ '--side-width': `${logSize.width}px` } as CSSProperties) : undefined}
      >
        <section
          ref={storyRef}
          className="game__story"
          data-workspace={characterOpen ? panelTab : 'stage'}
          style={artHeight !== null ? ({ '--art-height': `${artHeight}px` } as CSSProperties) : undefined}
        >
          <nav className="workspace-tabs" aria-label="Workspace">
            {desk && (
              <h2 className="stage-head__title workspace-tabs__place">
                <span className="workspace-tabs__room">{location.name}</span>
                {location.area && <span className="stage-head__area">{location.area}</span>}
              </h2>
            )}
            {WORKSPACE_TABS.map(({ tab, label }) => {
              const count = tab === 'character' ? statPts : tab === 'skills' ? skillPts : tab === 'cards' ? waitingCards : 0;
              const active = tab === null ? !characterOpen : characterOpen && panelTab === tab;
              return (
                <button
                  key={label}
                  type="button"
                  className={`workspace-tabs__tab${active ? ' is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  data-loot-to={tab === 'inventory' ? '' : undefined}
                  onClick={() => (tab === null ? setCharacterOpen(false) : openCharacter(tab))}
                >
                  {label}
                  {count > 0 && <span className="workspace-tabs__count">{count}</span>}
                </button>
              );
            })}
          </nav>

          {!classicMud && !boardShown && (
            <>
          <DockablePanel
            id="room"
            title="Room Scene"
            className="dock-part--room"
            defaultRect={{ x: 24, y: 62, w: 760, h: 350 }}
            minWidth={320}
            minHeight={180}
          >
            <div className="stage-head">
              <h2 className="stage-head__title">
                {location.name}
                {location.area && <span className="stage-head__area">{location.area}</span>}
              </h2>
              {!desk && <ExitBar exits={exits} onGo={(label) => tapCommand(`go ${label}`)} />}
              <DockControls className="stage-head__controls" />
            </div>
            <LocationArt
              locationId={state.locationId}
              locationName={location.name}
              mobs={artMobs}
              combat={fighting}
              versus={versus}
              targetId={state.combatTarget}
              onMob={handleMobClick}
              locals={people}
              onLocal={setLookingAt}
              players={online?.company.here ?? []}
              party={party}
              aims={aims}
              onPick={(target) => aiming && useSkillOn(aiming.name, target)}
              onPlayer={setLookingAt}
              onCharacter={() => openCharacter()}
              menu={menuTrigger}
              groundItems={(state.ground[state.locationId] ?? [])
                .map((entry) => {
                  const item = world.items[entry.itemId];
                  return item ? { item, qty: entry.qty, upgrade: isGearUpgrade(world, state, item) } : null;
                })
                .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))}
              onTakeGround={(itemName) => handleCommand(`take ${itemName.toLowerCase()}`)}
              onTakeAll={() => handleCommand('take all')}
              pickUp={itemDrag.pickUp}
              wasDragged={itemDrag.wasDragged}
              onHoverItem={setHoverItem}
              combatSummary={!fighting && !deathNotice && !newCard && !boardShown ? combatSummary : null}
              onDismissCombatSummary={() => setCombatSummary(null)}
              disabled={state.gameOver}
            />
          </DockablePanel>

          {/* Adjustable horizontal splitter between Room Art and Command Panel */}
          <div
            className="art-splitter"
            role="separator"
            aria-orientation="horizontal"
            aria-label="Resize room picture and command panel"
            title="Drag up or down to resize room picture and command panel. Double-click to reset."
            tabIndex={0}
            onPointerDown={(event) => {
              if (event.button !== 0 || !storyRef.current) return;
              const frame = storyRef.current.querySelector<HTMLElement>('.art__frame');
              if (!frame) return;
              event.preventDefault();
              event.currentTarget.setPointerCapture(event.pointerId);
              artDrag.current = { startY: event.clientY, startH: frame.offsetHeight };
            }}
            onPointerMove={(event) => {
              if (!artDrag.current || !storyRef.current) return;
              const next = clampArtHeight(artDrag.current.startH + (event.clientY - artDrag.current.startY));
              storyRef.current.style.setProperty('--art-height', `${next}px`);
            }}
            onPointerUp={(event) => {
              if (!artDrag.current) return;
              const next = clampArtHeight(artDrag.current.startH + (event.clientY - artDrag.current.startY));
              artDrag.current = null;
              saveArtHeight(next);
            }}
            onPointerCancel={() => {
              artDrag.current = null;
            }}
            onDoubleClick={() => saveArtHeight(null)}
            onKeyDown={(event) => {
              if (!storyRef.current) return;
              const frame = storyRef.current.querySelector<HTMLElement>('.art__frame');
              const cur = artHeight ?? frame?.offsetHeight ?? 300;
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                saveArtHeight(clampArtHeight(cur + 24));
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                saveArtHeight(clampArtHeight(cur - 24));
              } else if (event.key === 'Home') {
                event.preventDefault();
                saveArtHeight(null);
              }
            }}
          />

            </>
          )}

          {/* Navigation exits bar + Altar Offer All + Corpse compass right between the room picture and command panel */}
          {!desk && ((boardUp && !fighting) || (state.corpse && state.corpse !== state.locationId)) && (
            <div className="game__exits-strip">
              {boardUp && !fighting && <ExitBar exits={exits} onGo={(label) => tapCommand(`go ${label}`)} />}
              <div className="game__exits-extras">
                {altarOffer && (
                  <button
                    type="button"
                    className="game__offer-all"
                    title="Offer all carried miniatures on the altar for XP"
                    onClick={() => handleCommand('offer miniatures')}
                  >
                    Offer All Miniatures (+{miniatureXp(world, character)} XP)
                  </button>
                )}
                {state.corpse && state.corpse !== state.locationId && (
                  <button
                    type="button"
                    className="game__corpse-badge"
                    title={`Your corpse lies in ${world.locations[state.corpse]?.name ?? state.corpse} — click to open Map`}
                    onClick={() => openCharacter('map')}
                  >
                    ☠ Corpse: {world.locations[state.corpse]?.name ?? state.corpse}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* On a phone the side column is another tab, so keep live blows visible during a fight. */}
          {fighting && (
            <div className="game__fight">
              <CombatLog entries={combatLog} fighting edge="bottom" />
            </div>
          )}

          {/* On a desktop the battle board has the wide place, where the picture was. */}
          {!classicMud && desk && boardShown && (
            <>
              <DockablePanel
                id="board"
                title="Battle Board"
                className="dock-part--board"
                defaultRect={{ x: 24, y: 62, w: 760, h: 420 }}
                minWidth={380}
                minHeight={260}
                dockedStyle={boardHeight !== null ? { flex: `0 1 ${boardHeight}px` } : undefined}
              >
                <BoardSlot onPlace={setBoardSlot} />
              </DockablePanel>
              <BoardSplitter height={boardHeight} onHeight={sizeBoard} />
            </>
          )}
          {desk && !fighting && <p className="stage-prose game__prose">{location.description}</p>}
          {desk && !fighting && swapped && paneSplitter('prose', 'Resize the room description', 80, 260)}

          {swapped ? logPanel : commandPanel}

          {characterOpen && (
            <CharacterPanel
              world={world}
              state={state}
              tab={panelTab}
              onHoverItem={setHoverItem}
              nearbyPlayers={online?.company.here ?? []}
              pickUp={itemDrag.pickUp}
              wasDragged={itemDrag.wasDragged}
              draggingSlot={itemDrag.drag?.payload.kind === 'pack' ? itemDrag.drag.payload.slot : undefined}
              fighting={fighting}
              pathTarget={walkPath?.target}
              onCommand={(command) => {
                if (command === 'travel') setCharacterOpen(false);
                handleCommand(command);
              }}
              onTravel={travelTo}
              titleId="character-dialog-title"
              onClose={() => setCharacterOpen(false)}
            />
          )}
        </section>

        <aside ref={logSize.side} className="game__side">
          <div
            className="story-pane__grip-x"
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize story and battle scroll width"
            title="Drag to resize width. Double-click to reset."
            tabIndex={0}
            {...logSize.widthGrip}
          />
          {swapped ? (
            <section ref={logSize.panel} className="side-stack" style={sideHeight} aria-label="Radar and commands">
              {radar}
              {commandPanel}
              {sideGrips}
            </section>
          ) : (
            logPanel
          )}
        </aside>
      </main>

      <nav className="game__tabs" aria-label="Sections">
        <button
          type="button"
          className={mobileTab === 'play' && !characterOpen ? 'is-active' : ''}
          aria-pressed={mobileTab === 'play' && !characterOpen}
          onClick={() => {
            setCharacterOpen(false);
            setMobileTab('play');
          }}
        >
          Play
        </button>
        <button
          type="button"
          className={mobileTab === 'log' ? 'is-active' : ''}
          aria-pressed={mobileTab === 'log'}
          onClick={() => setMobileTab('log')}
        >
          Log{fighting ? ' •' : ''}
        </button>
        <button
          type="button"
          className={mobileTab === 'play' && characterOpen && panelTab !== 'map' ? 'is-active' : ''}
          onClick={() => {
            setMobileTab('play');
            openCharacter('character');
          }}
        >
          Character
        </button>
        <button
          type="button"
          className={mobileTab === 'play' && characterOpen && panelTab === 'map' ? 'is-active' : ''}
          onClick={() => {
            setMobileTab('play');
            openCharacter('map');
          }}
        >
          Map
        </button>
      </nav>

      {itemDrag.drag && (
        <div
          className={`item-drag-ghost item-tile--${itemDrag.drag.payload.tone}`}
          style={{ left: itemDrag.drag.x, top: itemDrag.drag.y }}
          aria-hidden="true"
        >
          <ItemIconById
            itemId={itemDrag.drag.payload.kind === 'coins' ? 'coins' : itemDrag.drag.payload.itemId}
            fallback={itemDrag.drag.payload.icon}
            size={24}
            className="item-tile__icon"
          />
          <span>{itemDrag.drag.payload.label}</span>
        </div>
      )}

      {splitPrompt && (
        <Dialog className="split-prompt" labelledBy="split-prompt-title" onClose={() => setSplitPrompt(null)}>
          <h2 id="split-prompt-title">
            Give {splitPrompt.kind === 'coins' ? 'CR' : splitPrompt.itemName} to {splitPrompt.to}
          </h2>
          <form
            className="split-prompt__form"
            onSubmit={(event) => {
              event.preventDefault();
              const qty = Number(splitPrompt.amount);
              if (!Number.isInteger(qty) || qty < 1 || qty > splitPrompt.max) return;
              const cmd =
                splitPrompt.kind === 'coins'
                  ? `give ${qty} cr to ${splitPrompt.to}`
                  : `give ${qty} ${splitPrompt.itemName!.toLowerCase()} to ${splitPrompt.to}`;
              setSplitPrompt(null);
              handleCommand(cmd);
            }}
          >
            <label>
              How many? (1 – {splitPrompt.max})
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={splitPrompt.max}
                autoFocus
                value={splitPrompt.amount}
                onChange={(event) => setSplitPrompt({ ...splitPrompt, amount: event.target.value })}
              />
            </label>
            <div className="split-prompt__quick">
              <button type="button" onClick={() => setSplitPrompt({ ...splitPrompt, amount: '1' })}>
                1
              </button>
              {splitPrompt.max >= 2 && (
                <button
                  type="button"
                  onClick={() => setSplitPrompt({ ...splitPrompt, amount: String(Math.max(1, Math.floor(splitPrompt.max / 2))) })}
                >
                  Half ({Math.max(1, Math.floor(splitPrompt.max / 2))})
                </button>
              )}
              <button type="button" onClick={() => setSplitPrompt({ ...splitPrompt, amount: String(splitPrompt.max) })}>
                All ({splitPrompt.max})
              </button>
            </div>
            <div className="dialog__actions">
              <button
                type="submit"
                className="is-primary"
                disabled={
                  !Number.isInteger(Number(splitPrompt.amount)) ||
                  Number(splitPrompt.amount) < 1 ||
                  Number(splitPrompt.amount) > splitPrompt.max
                }
              >
                Give
              </button>
              <button type="button" onClick={() => setSplitPrompt(null)}>
                Cancel
              </button>
            </div>
          </form>
        </Dialog>
      )}

      {menu && menuAt && (
        <ContextMenu menu={menu} at={menuAt.at} onChoose={chooseFromMenu} onClose={closeMenu} />
      )}

      {worldMapOpen && (
        <WorldMap
          world={world}
          state={state}
          fighting={fighting}
          onCommand={(command) => {
            setMobileTab('play');
            handleCommand(command);
          }}
          onClose={() => setWorldMapOpen(false)}
        />
      )}

      {royalsOpen && (
        <RoyalHelp state={state} onCommand={handleCommand} onClose={() => setRoyalsOpen(false)} />
      )}

      {/* Only before a new character's first step. */}
      {prologue && (
        <Prologue
          hp={character.hp.max}
          onClose={() => {
            // A new character hears everything again, whoever had the name before.
            tips.forget();
            setWoken(true);
          }}
        />
      )}

      {tip && (
        <TipPopup
          key={tip.id}
          tip={tip}
          onClose={() => tips.see(tip.id)}
          onSkip={() => setSkippedTips((ids) => [...ids, tip.id])}
          onOff={() => handleCommand('guide off')}
        />
      )}

      {ready && (makingNew || fresh) && (
        <NewGame
          erases={!fresh}
          onBegin={(character) => {
            setMakingNew(false);
            setWoken(false);
            setPendingCheck(null);
            reset({ character });
            setCharacterOpen(false);
            setMobileTab('play');
            setPanelTab('character');
          }}
          onClose={() => (fresh ? reset() : setMakingNew(false))}
          {...(fresh ? { onTogether: onSignIn } : {})}
        />
      )}

      {person && !fighting && (
        <PersonCard
          key={person.id}
          world={world}
          state={state}
          person={person}
          guild={online?.company.guild}
          onCommand={handleCommand}
          onClose={() => setLookingAt(null)}
        />
      )}
      {lookingAt && typeof lookingAt !== 'string' && (
        <LookCard
          id={lookingAt.portrait}
          name={lookingAt.name}
          look={lookingAt.look}
          onLook={() => {
            setLookingAt(null);
            handleCommand(`look ${lookingAt.name}`);
          }}
          onClose={() => setLookingAt(null)}
        >
          <MessageForm
            name={lookingAt.name}
            onSend={(words) => {
              setLookingAt(null);
              handleCommand(`tell ${lookingAt.name} ${words}`);
            }}
          />
          {!fighting && (
            <TradeForm
              world={world}
              state={state}
              name={lookingAt.name}
              onCommand={(command) => {
                setLookingAt(null);
                handleCommand(command);
              }}
            />
          )}
          <p>
            <button
              type="button"
              onClick={() => {
                setLookingAt(null);
                handleCommand(`ignore ${lookingAt.name}`);
              }}
            >
              Ignore {lookingAt.name}
            </button>
          </p>
        </LookCard>
      )}

      {radarOverlay && (
        <OverlayRadar world={world} state={state} onDock={() => setRadarOverlay(false)} />
      )}

      {whoOpen && online && (
        <WhoPopup
          roster={
            online.company.roster ??
            online.company.online.map((name) => ({
              name,
              level: name === character.name ? character.level : 1,
              portrait: name === character.name ? portraitOf(character).id : 'wanderer',
              caste: '',
              place: '',
            }))
          }
          selfName={character.name}
          onTell={(name) => setCommandDraft({ id: Date.now(), text: `tell ${name.toLowerCase()} ` })}
          onCommand={handleCommand}
          onClose={() => setWhoOpen(false)}
        />
      )}

      {ready && deathNotice && (
        <DeathModal
          notice={deathNotice}
          soundEnabled={soundOn}
          onRise={() => setDeathNotice(null)}
        />
      )}

      {/* The rules builder, opened from Options so its own dialog cannot close the menu. */}
      <AutoSettings state={state} onCommand={handleCommand} open={autoOpen} onOpenChange={setAutoOpen} />

      {ready && levelUp && !deathNotice && (
        <LevelUpModal
          celebration={levelUp}
          soundEnabled={soundOn}
          onClose={() => setLevelUp(null)}
          onSpendPoints={() => openCharacter('character')}
        />
      )}

      {/* A card won in a fight is shown once the fight is over. */}
      {ready && newCard && !fighting && !levelUp && !deathNotice && (
        <CardPopup
          key={newCard}
          card={newCard}
          onClose={nextCard}
          onUse={() => {
            nextCard();
            handleCommand(royalOf(newCard) ? 'deck' : `use ${newCard}`);
          }}
        />
      )}

      {inspectorOpen && (
        <>
          <div
            className="inspector__scrim"
            onClick={() => setInspectorOpen(false)}
            aria-hidden="true"
          />
          <InspectorPanel
            world={world}
            state={state}
            records={records}
            onResetRecords={resetRecords}
            onPauseRecords={pauseRecords}
            onClose={() => setInspectorOpen(false)}
          />
        </>
      )}
      {hoverItem && !itemDrag.drag && <ItemTooltip world={world} state={state} hover={hoverItem} />}

      {logInspectedItem && (
        <ItemCard
          world={world}
          state={state}
          item={logInspectedItem}
          onCommand={handleCommand}
          onClose={() => setLogInspectedItem(null)}
        />
      )}

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

/** One bar for every workspace, the same in a fight. Null is the stage itself. */
const WORKSPACE_TABS: { tab: PanelTab | null; label: string }[] = [
  { tab: null, label: 'Exploration' },
  { tab: 'character', label: 'Character' },
  { tab: 'skills', label: 'Skills' },
  { tab: 'cards', label: 'Deck' },
  { tab: 'inventory', label: 'Inventory' },
  { tab: 'map', label: 'Map' },
];
