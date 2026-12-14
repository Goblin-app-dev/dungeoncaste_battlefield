/**
 * Deterministic keyword matching.
 *
 * Every object, exit, item and location exposes a keyword list. Player input is
 * normalised, singularised and scored against those lists so that synonyms,
 * plurals and shared keywords all behave predictably.
 */

import type { Matchable, TargetKind } from '../models/types';

export type { Matchable, TargetKind };

/** Objects outrank mobs, items, rooms and exits, in that order. */
const KIND_PRIORITY: Record<TargetKind, number> = {
  object: 4,
  mob: 3,
  item: 2,
  location: 1,
  exit: 0,
};

export type TargetResolution<T extends Matchable = Matchable> =
  | { status: 'match'; target: T; score: number; matchedKeyword: string }
  | { status: 'ambiguous'; candidates: T[]; query: string }
  | { status: 'none'; query: string; suggestions: string[] };

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'at', 'to', 'of', 'in', 'on', 'with', 'my', 'some', 'this', 'that',
  'it', 'its', 'and', 'around', 'carefully', 'quickly', 'again',
]);

export function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    // An underscore is part of a player's name.
    .replace(/[^a-z0-9'_-]/g, '')
    .replace(/^['_-]+|['_-]+$/g, '');
}

/** Very small English singulariser; enough for noun keywords. */
export function singularize(word: string): string {
  if (word.length <= 3) return word;
  if (word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (/(ses|xes|zes|ches|shes)$/.test(word)) return word.slice(0, -2);
  if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

/** Lowercases and cleans a multi-word phrase while keeping word boundaries. */
export function normalizePhrase(text: string): string {
  return text
    .split(/\s+/)
    .map(normalizeWord)
    .filter(Boolean)
    .join(' ');
}

/** All forms a keyword can appear as in text (plural included). */
export function wordForms(word: string): string[] {
  const base = normalizePhrase(word);
  if (!base) return [];

  const words = base.split(' ');
  const last = words[words.length - 1] ?? '';
  const singularLast = singularize(last);

  const forms = new Set<string>([base]);
  if (singularLast !== last) forms.add([...words.slice(0, -1), singularLast].join(' '));

  if (singularLast === last) {
    const plural = /(s|x|z|ch|sh)$/.test(last)
      ? `${last}es`
      : /[^aeiou]y$/.test(last)
        ? `${last.slice(0, -1)}ies`
        : `${last}s`;
    forms.add([...words.slice(0, -1), plural].join(' '));
  }
  return [...forms];
}

const LEADING_ARTICLES = /^(?:a|an|the|my|your|some|that|this)\s+/;

/** Removes a leading article so "the door" becomes "door". */
export function stripLeadingArticles(text: string): string {
  let result = text.trim();
  while (LEADING_ARTICLES.test(result)) result = result.replace(LEADING_ARTICLES, '');
  return result;
}

export function tokenize(text: string, options: { keepStopWords?: boolean } = {}): string[] {
  return text
    .split(/\s+/)
    .map(normalizeWord)
    .filter((word) => word.length > 0)
    .filter((word) => options.keepStopWords || !STOP_WORDS.has(word));
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        (current[j - 1] ?? 0) + 1,
        (previous[j] ?? 0) + 1,
        (previous[j - 1] ?? 0) + cost,
      );
    }
    previous = current;
  }
  return previous[b.length] ?? 0;
}

/**
 * Score a free-text phrase against one keyword list.
 * Exact phrase matches dominate; otherwise every recognised token contributes.
 * 0 means no relation.
 */
export function scoreKeywords(query: string, keywords: string[]): { score: number; keyword: string } {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return { score: 0, keyword: '' };

  const normalizedQuery = queryTokens.join(' ');
  const prepared = keywords.map((keyword) => ({ keyword, forms: wordForms(keyword) }));

  for (const { keyword, forms } of prepared) {
    if (forms.includes(normalizedQuery)) {
      return { score: 200 + normalizedQuery.length, keyword };
    }
  }

  let total = 0;
  let bestKeyword = '';
  let bestTokenScore = 0;

  for (const token of queryTokens) {
    let tokenScore = 0;
    let tokenKeyword = '';
    for (const { keyword, forms } of prepared) {
      for (const form of forms) {
        let score = 0;
        if (form === token) score = 40;
        else if (form.split(' ').includes(token)) score = 20;
        else if (
          token.length >= 3 &&
          form.length >= 3 &&
          !form.includes(' ') &&
          (form.startsWith(token) || token.startsWith(form))
        ) {
          score = 12;
        }
        if (score > tokenScore) {
          tokenScore = score;
          tokenKeyword = keyword;
        }
      }
    }
    total += tokenScore;
    if (tokenScore > bestTokenScore) {
      bestTokenScore = tokenScore;
      bestKeyword = tokenKeyword;
    }
  }

  return { score: total, keyword: bestKeyword };
}

/** Closest keywords to an unknown word, for "did you mean" hints. */
export function suggestKeywords(query: string, keywords: string[], limit = 3): string[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const scored: { keyword: string; distance: number }[] = [];

  for (const keyword of keywords) {
    const forms = wordForms(keyword);
    let distance = Number.POSITIVE_INFINITY;
    for (const form of forms) {
      for (const token of tokens) {
        distance = Math.min(distance, levenshtein(token, form));
      }
    }
    if (distance <= Math.max(1, Math.floor(tokens.join(' ').length / 3))) {
      scored.push({ keyword, distance });
    }
  }

  return scored
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit)
    .map((entry) => entry.keyword);
}

/**
 * Resolve a phrase to a single candidate. Ties at the top score are reported as
 * ambiguous so the caller can ask the player to disambiguate.
 */
export function resolveTarget<T extends Matchable>(
  query: string,
  candidates: T[],
): TargetResolution<T> {
  const scored = candidates
    .map((candidate) => {
      const byKeyword = scoreKeywords(query, candidate.keywords);
      const byName = scoreKeywords(query, [candidate.name]);
      const best = byName.score >= byKeyword.score ? byName : byKeyword;
      return { candidate, score: best.score, matchedKeyword: best.keyword };
    })
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || KIND_PRIORITY[b.candidate.kind] - KIND_PRIORITY[a.candidate.kind],
    );

  // "halberd 2" names one particular piece in the pack.
  const exact = tokenize(query).join(' ');
  const labelled = candidates.find((candidate) => candidate.label && tokenize(candidate.label).join(' ') === exact);
  if (labelled) return { status: 'match', target: labelled, score: 300, matchedKeyword: labelled.label! };

  const top = scored[0];
  if (!top) {
    const vocabulary = [...new Set(candidates.flatMap((candidate) => candidate.keywords))];
    return { status: 'none', query, suggestions: suggestKeywords(query, vocabulary) };
  }

  // A concrete object beats the exit or room that shares its name.
  // One thing held as two entries, a bound copy and an ordinary one, is still one name.
  const tied = scored.filter(
    (entry, index) =>
      entry.score === top.score &&
      KIND_PRIORITY[entry.candidate.kind] === KIND_PRIORITY[top.candidate.kind] &&
      scored.findIndex(({ candidate }) => candidate.id === entry.candidate.id && candidate.kind === entry.candidate.kind) === index,
  );
  if (tied.length > 1) {
    // The thing called "armor" beats the cavity that only mentions it.
    const spoken = tokenize(query).join(' ');
    const called = tied.filter((entry) => entry.candidate.shortName?.toLowerCase() === spoken);
    // Several that go by exactly the same name are no choice to make: the first will do.
    const named = tied.filter((entry) => entry.candidate.name.toLowerCase() === spoken);
    const [only] = named.length > 0 ? named : called;
    if (only && (named.length > 0 || called.length === 1)) {
      return { status: 'match', target: only.candidate, score: only.score, matchedKeyword: only.matchedKeyword };
    }
    return { status: 'ambiguous', candidates: tied.map((entry) => entry.candidate), query };
  }

  return { status: 'match', target: top.candidate, score: top.score, matchedKeyword: top.matchedKeyword };
}

/** keyword -> entity ids, plus keywords claimed by more than one entity. */
export interface KeywordIndex {
  byKeyword: Record<string, string[]>;
  collisions: { keyword: string; ids: string[] }[];
}

export function buildKeywordIndex(entities: Matchable[]): KeywordIndex {
  const byKeyword: Record<string, string[]> = {};

  for (const entity of entities) {
    const forms = new Set<string>();
    for (const keyword of [...entity.keywords, entity.name]) {
      for (const form of wordForms(keyword)) forms.add(form);
    }
    for (const form of forms) {
      const bucket = byKeyword[form] ?? [];
      if (!bucket.includes(entity.id)) bucket.push(entity.id);
      byKeyword[form] = bucket;
    }
  }

  const collisions = Object.entries(byKeyword)
    .filter(([, ids]) => ids.length > 1)
    .map(([keyword, ids]) => ({ keyword, ids }))
    .sort((a, b) => a.keyword.localeCompare(b.keyword));

  return { byKeyword, collisions };
}
