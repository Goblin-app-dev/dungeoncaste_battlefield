import { useEffect, useRef, useState } from 'react';
import type { GameState } from '../models/types';

export interface BoardAlert {
  id: string;
  text: string;
  tone: 'gear' | 'warn' | 'danger';
}

/** Long enough to read, short enough not to pile up over the board. */
const SHOWN_MS = 2600;
/** Health at or under this share of the most is worth shouting about. */
const LOW_HEALTH = 0.25;

/** What a new log line is worth saying beside the token, if anything. */
export function alertFor(line: string): Omit<BoardAlert, 'id'> | undefined {
  const readied = /^You ready the (.+)\.$/.exec(line);
  if (readied) return { text: `Readied ${readied[1]}`, tone: 'gear' };
  if (/^You put (the|your) ranged weapon away/.test(line)) return { text: 'Bow away', tone: 'gear' };
  if (/ cannot reach /.test(line)) return { text: 'Out of reach', tone: 'warn' };
  return undefined;
}

/** The things on the player's own token that must not be missed: gear changes, reach and low health. */
export function useBoardAlerts(state: GameState): BoardAlert[] {
  const [alerts, setAlerts] = useState<BoardAlert[]>([]);
  const seen = useRef<Set<string> | null>(null);
  const wasLow = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  useEffect(() => {
    const fresh: BoardAlert[] = [];
    // What was already written when the page opened is old news.
    if (seen.current) {
      for (const entry of state.log) {
        if (seen.current.has(entry.id)) continue;
        const alert = alertFor(entry.text);
        if (alert) fresh.push({ id: entry.id, ...alert });
      }
    }
    seen.current = new Set(state.log.map((entry) => entry.id));

    const { current, max } = state.character.hp;
    const low = current > 0 && current <= max * LOW_HEALTH;
    if (low && !wasLow.current) fresh.push({ id: `low-${state.turn}-${current}`, text: 'Low health', tone: 'danger' });
    wasLow.current = low;

    if (!fresh.length) return;
    setAlerts((old) => [...old, ...fresh].slice(-3));
    const ids = new Set(fresh.map((alert) => alert.id));
    timers.current.push(window.setTimeout(() => setAlerts((old) => old.filter((alert) => !ids.has(alert.id))), SHOWN_MS));
  });

  return alerts;
}
