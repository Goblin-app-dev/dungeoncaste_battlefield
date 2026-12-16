/**
 * One combat encounter: from the first blow in a room until the field is cleared and the grid shut,
 * across every foe fought on that grid. It decides when the single Victory notice is due.
 */

/** Where one encounter has got to. */
export interface EncounterState {
  /** A fight has begun in this room and the encounter has not ended yet. */
  active: boolean;
  /** The log entry the encounter began after; every kill since counts towards it. */
  startLogId?: string;
  /** A boss or mini-boss was fought at some point in the encounter. */
  boss: boolean;
  /** Its one Victory has been shown. */
  victoryShown: boolean;
}

/** What has happened at this beat. */
export interface EncounterBeat {
  fighting: boolean;
  wasFighting: boolean;
  boardOpen: boolean;
  wasBoardOpen: boolean;
  justDied: boolean;
  sameRoom: boolean;
  /** A boss or mini-boss is on the field this beat. */
  bossOnField: boolean;
  /** Anything still standing in the room that can fight. */
  livingCombatants: boolean;
  /** At least one kill has been logged since the encounter began. */
  hasKills: boolean;
  /** The newest log entry, which is where a new encounter starts counting. */
  logTailId?: string;
}

export type EncounterEvent = 'start' | 'victory' | 'escaped' | 'clear-summary';

export const NO_ENCOUNTER: EncounterState = { active: false, boss: false, victoryShown: false };

/**
 * Reads one beat. A fight on an open grid continues the encounter rather than starting another,
 * so kills keep piling up and Victory is due only once, when the whole thing is over.
 */
export function encounterStep(
  state: EncounterState,
  beat: EncounterBeat,
): { state: EncounterState; events: EncounterEvent[] } {
  if (beat.justDied) return { state: { ...NO_ENCOUNTER }, events: ['clear-summary'] };

  if (!beat.sameRoom) {
    return {
      state: { ...NO_ENCOUNTER },
      events: beat.wasFighting && !beat.fighting ? ['escaped'] : [],
    };
  }

  let next = state;
  const events: EncounterEvent[] = [];

  if (!beat.wasFighting && beat.fighting && !next.active) {
    next = { active: true, startLogId: beat.logTailId, boss: false, victoryShown: false };
    events.push('start');
  }

  if (next.active && beat.bossOnField && !next.boss) next = { ...next, boss: true };

  const gridClosed = beat.wasBoardOpen && !beat.boardOpen;
  const endedWithoutBoard = beat.wasFighting && !beat.boardOpen && !beat.wasBoardOpen;

  if (next.active && !next.victoryShown && !beat.fighting && beat.hasKills) {
    // Every combatant down while the grid stands, the grid shut on the last of them, or a fight that never had one.
    if ((beat.boardOpen && !beat.livingCombatants) || gridClosed || endedWithoutBoard) {
      next = { ...next, victoryShown: true };
      events.push('victory');
    }
  } else if (next.victoryShown && gridClosed) {
    // Shown over the grid already, so it must not mount again over the room picture.
    events.push('clear-summary');
  }

  if (gridClosed || endedWithoutBoard) next = { ...next, active: false };

  return { state: next, events };
}

/** Every kill and spoil logged since the encounter began, for its one Victory. */
export function encounterSpoils(
  log: { id: string; tone?: string; text: string }[],
  startLogId?: string,
): { kills: number; spoils: string[] } {
  const startIdx = startLogId ? log.findIndex((entry) => entry.id === startLogId) : -1;
  const recent = startIdx >= 0 ? log.slice(startIdx + 1) : log.slice(-12);
  const killed = recent.filter((entry) => entry.tone === 'kill');
  const spoils: string[] = [];
  for (const kill of killed) {
    const take = /You take ([^.]+)\./.exec(kill.text);
    if (take?.[1]) spoils.push(take[1]);
    const drop = /It drops ([^.]+) on the ground\./.exec(kill.text);
    if (drop?.[1]) spoils.push(`Dropped: ${drop[1]}`);
  }
  return { kills: killed.length, spoils };
}
