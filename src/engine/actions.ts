import type { ActionDefinition, World } from '../models/types';
import { normalizePhrase, stripLeadingArticles } from './keywords';

export interface ActionMatch {
  action: ActionDefinition;
  /** Text after the matched verb phrase. */
  rest: string;
  /** The phrase that matched, as authored. */
  matched: string;
}

interface PhraseEntry {
  phrase: string;
  action: ActionDefinition;
}

/** All verbs and phrases in the world, longest first so "pick up" beats "pick". */
export function buildPhraseTable(world: World): PhraseEntry[] {
  const entries: PhraseEntry[] = [];
  for (const action of Object.values(world.actions)) {
    for (const phrase of [...action.verbs, ...(action.phrases ?? [])]) {
      const normalized = normalizePhrase(phrase);
      if (normalized) entries.push({ phrase: normalized, action });
    }
  }
  return entries.sort((a, b) => {
    const words = b.phrase.split(' ').length - a.phrase.split(' ').length;
    return words !== 0 ? words : b.phrase.length - a.phrase.length;
  });
}

/**
 * Match the leading verb phrase of a command. Returns the action and the
 * remainder, so the interpreter can parse the target separately.
 */
export function matchAction(input: string, world: World): ActionMatch | null {
  const normalized = normalizePhrase(input);
  if (!normalized) return null;

  for (const entry of buildPhraseTable(world)) {
    if (normalized === entry.phrase) {
      return { action: entry.action, rest: '', matched: entry.phrase };
    }
    if (normalized.startsWith(`${entry.phrase} `)) {
      return {
        action: entry.action,
        rest: stripLeadingArticles(normalized.slice(entry.phrase.length + 1)),
        matched: entry.phrase,
      };
    }
  }
  return null;
}

/**
 * MUD-style shortening: the first verb the typed word is the start of, so
 * "exa door" examines it. Tried only once nothing matches in full.
 */
export function matchAbbreviatedAction(input: string, world: World): ActionMatch | null {
  const [head = '', ...rest] = normalizePhrase(input).split(' ');
  if (head.length < 3) return null;
  for (const action of Object.values(world.actions)) {
    const verb = action.verbs.find((candidate) => candidate.startsWith(head));
    if (verb) return matchAction([verb, ...rest].join(' '), world);
  }
  return null;
}
