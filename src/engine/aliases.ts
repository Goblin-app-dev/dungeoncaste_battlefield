/**
 * Lightweight client-side command alias & persistent history helpers.
 * Classic MUD `alias <short> <command>` / `unalias <short>` stored in localStorage.
 */

const ALIAS_KEY = 'watchtower-aliases';
const HISTORY_KEY = 'watchtower-cmd-history';
const MAX_HISTORY = 80;
const RESERVED = new Set(['alias', 'unalias']);

export type AliasMap = Record<string, string>;

export function loadAliases(): AliasMap {
  try {
    const raw = localStorage.getItem(ALIAS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: AliasMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'string' && k.trim() && v.trim() && !RESERVED.has(k.toLowerCase())) {
        out[k.toLowerCase()] = v.trim();
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function saveAliases(aliases: AliasMap): void {
  try {
    localStorage.setItem(ALIAS_KEY, JSON.stringify(aliases));
  } catch {
    // Storage unavailable.
  }
}

export function loadCommandHistory(): string[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string').slice(-MAX_HISTORY) : [];
  } catch {
    return [];
  }
}

export function saveCommandHistory(history: string[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-MAX_HISTORY)));
  } catch {
    // Storage unavailable.
  }
}

/** Expands a leading alias token once, preserving trailing arguments. */
export function expandAlias(input: string, aliases: AliasMap): string {
  const trimmed = input.trim();
  if (!trimmed) return trimmed;
  const space = trimmed.indexOf(' ');
  const head = (space >= 0 ? trimmed.slice(0, space) : trimmed).toLowerCase();
  const rest = space >= 0 ? trimmed.slice(space + 1).trim() : '';
  const target = aliases[head];
  if (!target) return trimmed;
  return rest ? `${target} ${rest}` : target;
}

export interface AliasCommandResult {
  handled: true;
  message: string;
  aliases: AliasMap;
}

/** Handles `alias` / `unalias` commands locally; returns null for any other command. */
export function handleAliasCommand(input: string, current: AliasMap): AliasCommandResult | null {
  const trimmed = input.trim();
  const m = /^(alias|unalias)(?:\s+(.*))?$/i.exec(trimmed);
  if (!m) return null;
  const verb = m[1]!.toLowerCase();
  const rest = (m[2] ?? '').trim();

  if (verb === 'unalias') {
    const name = rest.toLowerCase().split(/\s+/)[0] ?? '';
    if (!name) return { handled: true, message: 'Usage: unalias <name>', aliases: current };
    if (!Object.hasOwn(current, name)) {
      return { handled: true, message: `No alias named "${name}".`, aliases: current };
    }
    const next = { ...current };
    delete next[name];
    return { handled: true, message: `Removed alias "${name}".`, aliases: next };
  }

  if (!rest) {
    const entries = Object.entries(current);
    if (entries.length === 0) {
      return {
        handled: true,
        message: 'No aliases set. Example: alias h drink healing draught (or: unalias h).',
        aliases: current,
      };
    }
    const list = entries
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k} → ${v}`)
      .join('; ');
    return { handled: true, message: `Aliases: ${list}.`, aliases: current };
  }

  const space = rest.indexOf(' ');
  if (space < 0) {
    const key = rest.toLowerCase();
    const existing = current[key];
    return {
      handled: true,
      message: existing ? `Alias "${key}" → ${existing}` : `Usage: alias ${key} <command>`,
      aliases: current,
    };
  }

  const key = rest.slice(0, space).toLowerCase();
  const expansion = rest.slice(space + 1).trim();
  if (!/^[a-z0-9_-]{1,20}$/.test(key)) {
    return { handled: true, message: 'Alias names must be 1–20 letters, numbers, - or _.', aliases: current };
  }
  if (RESERVED.has(key)) {
    return { handled: true, message: `Cannot alias "${key}".`, aliases: current };
  }
  if (!expansion) {
    return { handled: true, message: `Usage: alias ${key} <command>`, aliases: current };
  }
  const next = { ...current, [key]: expansion };
  return { handled: true, message: `Alias set: ${key} → ${expansion}`, aliases: next };
}
