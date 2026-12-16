import { describe, expect, it } from 'vitest';
import {
  NO_ENCOUNTER,
  encounterSpoils,
  encounterStep,
  type EncounterBeat,
  type EncounterEvent,
  type EncounterState,
} from '@/app/encounter';

const beat = (over: Partial<EncounterBeat> = {}): EncounterBeat => ({
  fighting: false,
  wasFighting: false,
  boardOpen: false,
  wasBoardOpen: false,
  justDied: false,
  sameRoom: true,
  bossOnField: false,
  livingCombatants: false,
  hasKills: false,
  logTailId: 'L0',
  ...over,
});

/** Runs the beats in order, as App does on each render. */
function run(steps: EncounterBeat[], from: EncounterState = NO_ENCOUNTER) {
  let state = from;
  const events: EncounterEvent[] = [];
  for (const step of steps) {
    const next = encounterStep(state, step);
    state = next.state;
    events.push(...next.events);
  }
  return { state, events };
}

const log = [
  { id: 'L0', text: 'You draw your blade.' },
  { id: 'L1', tone: 'kill', text: 'The ghoul falls. You take a cracked amulet.' },
  { id: 'L2', tone: 'kill', text: 'It drops a rusted blade on the ground.' },
];

const opens = (over: Partial<EncounterBeat> = {}) =>
  beat({ fighting: true, boardOpen: true, livingCombatants: true, logTailId: 'L0', ...over });
const clears = (over: Partial<EncounterBeat> = {}) =>
  beat({ wasFighting: true, boardOpen: true, wasBoardOpen: true, hasKills: true, ...over });

describe('a combat encounter', () => {
  it('shows its one Victory over the open grid and not again when the grid shuts', () => {
    const started = encounterStep(NO_ENCOUNTER, opens());
    expect(started.events).toEqual(['start']);
    expect(started.state.active).toBe(true);

    const cleared = encounterStep(started.state, clears());
    expect(cleared.events).toEqual(['victory']);
    expect(cleared.state.victoryShown).toBe(true);

    const shut = encounterStep(cleared.state, beat({ boardOpen: false, wasBoardOpen: true }));
    expect(shut.events).toEqual(['clear-summary']);
    expect(shut.events).not.toContain('victory');
  });

  it('waits while a passive combatant still stands, then fires when the grid shuts', () => {
    const { state, events } = run([opens(), clears({ livingCombatants: true })]);
    expect(events).toEqual(['start']);
    expect(state.victoryShown).toBe(false);

    const shut = encounterStep(state, beat({ boardOpen: false, wasBoardOpen: true, hasKills: true }));
    expect(shut.events).toEqual(['victory']);
  });

  it('keeps counting through a second engagement on the same grid', () => {
    const { state, events } = run([
      opens({ bossOnField: true }),
      clears({ livingCombatants: true }),
      opens(),
      clears({ livingCombatants: false }),
    ]);
    expect(events).toEqual(['start', 'victory']);
    expect(state.boss).toBe(true);
    expect(encounterSpoils(log, state.startLogId)).toEqual({
      kills: 2,
      spoils: ['a cracked amulet', 'Dropped: a rusted blade'],
    });
  });

  it('fires on the grid shutting with a third foe still standing, and counts both kills', () => {
    const { state, events } = run([
      opens(),
      clears({ livingCombatants: true }),
      opens(),
      clears({ livingCombatants: true }),
      beat({ boardOpen: false, wasBoardOpen: true, hasKills: true }),
    ]);
    expect(events).toEqual(['start', 'victory']);
    expect(encounterSpoils(log, state.startLogId).kills).toBe(2);
  });

  it('sounds its Victory only once, even when the grid shuts while it shows', () => {
    const { events } = run([
      opens(),
      clears(),
      beat({ boardOpen: false, wasBoardOpen: true }),
      beat({ boardOpen: false, wasBoardOpen: false }),
    ]);
    expect(events.filter((event) => event === 'victory')).toHaveLength(1);
  });

  it('fires when a fight ends with no grid at all', () => {
    const { events } = run([
      beat({ fighting: true, livingCombatants: true }),
      beat({ wasFighting: true, hasKills: true }),
    ]);
    expect(events).toEqual(['start', 'victory']);
  });

  it('forgets the encounter when the player dies', () => {
    const { state, events } = run([opens(), clears({ justDied: true })]);
    expect(events).toEqual(['start', 'clear-summary']);
    expect(state).toEqual({ active: false, boss: false, victoryShown: false });
  });

  it('tells of an escape, not a victory, when the player leaves the room mid-fight', () => {
    const { state, events } = run([opens(), clears({ sameRoom: false })]);
    expect(events).toEqual(['start', 'escaped']);
    expect(state.active).toBe(false);
    expect(events).not.toContain('victory');
  });
});

describe('the spoils of an encounter', () => {
  it('gathers every kill and spoil since it began', () => {
    expect(encounterSpoils(log, 'L0')).toEqual({
      kills: 2,
      spoils: ['a cracked amulet', 'Dropped: a rusted blade'],
    });
    expect(encounterSpoils(log, 'L1')).toEqual({ kills: 1, spoils: ['Dropped: a rusted blade'] });
    expect(encounterSpoils(log, undefined).kills).toBe(2);
  });
});
