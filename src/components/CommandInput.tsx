import type { NextStep } from '../engine/suggest';
import { loadCommandHistory, saveCommandHistory } from '../engine/aliases';
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type RefObject } from 'react';

export type ChatMode = 'cmd' | 'say' | 'gossip' | 'group';

const CHAT_MODES: { id: ChatMode; label: string; prefix: string; placeholder: string }[] = [
  { id: 'cmd', label: 'Cmd', prefix: '', placeholder: 'What do you do? (Tab to complete, / to focus)' },
  { id: 'say', label: 'Say', prefix: 'say ', placeholder: 'Say to this room… (Enter to send)' },
  { id: 'gossip', label: 'Gossip', prefix: 'gossip ', placeholder: 'Gossip to everyone online… (Enter to send)' },
  { id: 'group', label: 'Group', prefix: 'gtell ', placeholder: 'Tell your group… (Enter to send)' },
];

export interface BusyBar {
  label: string;
  /** 0 to 1 fill share (indeterminate pulse when omitted). */
  share?: number;
  stopCommand: string;
  stopLabel?: string;
}

interface CommandInputProps {
  onSubmit: (value: string) => void;
  /** A tapped chip runs at once, through the same check warning as any tap. */
  onTap?: (command: string) => void;
  /** What to do next, in order. Steps that are not ready wait on earlier ones. */
  steps?: NextStep[];
  /** Other commands that make sense here. */
  hints?: string[];
  /** Candidate commands & target words for Tab autocomplete. */
  completions?: string[];
  /** Ref allowing global `/` or `Enter` hotkey to focus the command box. */
  inputRef?: RefObject<HTMLInputElement | null>;
  /** Something running on the clock, such as a search. */
  status?: string;
  /** Slim progress bar with a Stop button when resting, searching, or traveling. */
  busyBar?: BusyBar;
  /** Show one-click chat channel selector (Cmd / Say / Gossip / Group) when online. */
  online?: boolean;
  /** Optional external prefill (e.g. clicking Tell in Who popup). */
  draft?: { id: number; text: string } | null;
  disabled?: boolean;
}

export function CommandInput({
  onSubmit,
  onTap,
  steps = [],
  hints = [],
  completions = [],
  inputRef,
  status,
  busyBar,
  online = false,
  draft,
  disabled,
}: CommandInputProps) {
  const [value, setValue] = useState('');
  const [mode, setMode] = useState<ChatMode>('cmd');
  const [history, setHistory] = useState<string[]>(() => loadCommandHistory());
  const [cursor, setCursor] = useState<number | null>(null);
  const tabCycle = useRef<{ seed: string; matches: string[]; index: number } | null>(null);

  useEffect(() => {
    if (!draft) return;
    setMode('cmd');
    setValue(draft.text);
    window.setTimeout(() => inputRef?.current?.focus(), 0);
  }, [draft, inputRef]);

  const activeMode = (online ? CHAT_MODES.find((m) => m.id === mode) : CHAT_MODES[0]) ?? CHAT_MODES[0]!;

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    // Allow leading `/` to run a raw command even while a chat channel is toggled on.
    const outgoing =
      activeMode.prefix && !trimmed.startsWith('/')
        ? `${activeMode.prefix}${trimmed}`
        : trimmed.startsWith('/') && activeMode.prefix
          ? trimmed.slice(1).trim()
          : trimmed;
    if (!outgoing) return;
    onSubmit(outgoing);
    setHistory((previous) => {
      const next = previous.at(-1) === trimmed ? previous : [...previous, trimmed].slice(-80);
      saveCommandHistory(next);
      return next;
    });
    setCursor(null);
    tabCycle.current = null;
    setValue('');
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Tab') {
      if (completions.length === 0) return;
      event.preventDefault();
      const raw = value;
      const lower = raw.toLowerCase();
      // Continue cycling if the input still equals the previous tab completion.
      if (tabCycle.current && tabCycle.current.matches[tabCycle.current.index] === raw) {
        const len = tabCycle.current.matches.length;
        const nextIdx = (tabCycle.current.index + (event.shiftKey ? len - 1 : 1)) % len;
        tabCycle.current.index = nextIdx;
        setValue(tabCycle.current.matches[nextIdx]!);
        return;
      }
      // Match either full phrase prefix or last token prefix.
      const lastSpace = lower.lastIndexOf(' ');
      const prefix = lastSpace >= 0 ? raw.slice(0, lastSpace + 1) : '';
      const token = lastSpace >= 0 ? lower.slice(lastSpace + 1) : lower;
      const fullMatches = lower
        ? completions.filter((word) => word.toLowerCase().startsWith(lower))
        : completions;
      const tokenMatches =
        lastSpace >= 0 && token
          ? completions
              .filter((word) => word.toLowerCase().startsWith(token))
              .map((word) => `${prefix}${word}`)
          : [];
      const matches = [...new Set([...fullMatches, ...tokenMatches])];
      if (matches.length === 0) return;
      tabCycle.current = { seed: raw, matches, index: 0 };
      setValue(matches[0]!);
      return;
    }
    tabCycle.current = null;

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next] ?? '');
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue('');
      } else {
        setCursor(next);
        setValue(history[next] ?? '');
      }
    }
  };

  const runTap = onTap ?? onSubmit;

  return (
    <div className="command">
      {busyBar ? (
        <div className="command__busy" role="status">
          <span className="command__busy-label">{busyBar.label}</span>
          <span className="command__busy-track" aria-hidden="true">
            <span
              className={`command__busy-fill${busyBar.share === undefined ? ' is-indeterminate' : ''}`}
              style={busyBar.share !== undefined ? { width: `${Math.round(busyBar.share * 100)}%` } : undefined}
            />
          </span>
          <button
            type="button"
            className="command__busy-stop"
            disabled={disabled}
            onClick={() => onSubmit(busyBar.stopCommand)}
          >
            {busyBar.stopLabel ?? 'Stop'}
          </button>
        </div>
      ) : (
        status && (
          <p className="command__status" role="status">
            {status}
          </p>
        )
      )}
      {(steps.length > 0 || hints.length > 0) && (
        <div className="command__hints" aria-label="Suggested commands">
          {steps.map((step) => (
            <button
              key={step.command}
              type="button"
              className="command__hint command__hint--step"
              onClick={() => runTap(step.command)}
              disabled={disabled || !step.ready}
              title={step.ready ? undefined : 'Something has to come first'}
            >
              {step.command}
            </button>
          ))}
          {hints.map((command) => (
            <button
              key={command}
              type="button"
              className="command__hint"
              onClick={() => runTap(command)}
              disabled={disabled}
            >
              {command}
            </button>
          ))}
        </div>
      )}
      <form className="command__bar" onSubmit={submit}>
        {online && (
          <div className="command__modes" role="group" aria-label="Input channel">
            {CHAT_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`command__mode${mode === m.id ? ' is-active' : ''}`}
                aria-pressed={mode === m.id}
                title={m.id === 'cmd' ? 'Normal game command' : `Prefix messages with ${m.prefix.trim()}`}
                onClick={() => {
                  setMode(m.id);
                  inputRef?.current?.focus();
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
        <span className="command__prompt" aria-hidden="true">
          ›
        </span>
        <input
          ref={inputRef}
          className="command__input"
          value={value}
          onChange={(event) => {
            tabCycle.current = null;
            setValue(event.target.value);
          }}
          onKeyDown={onKeyDown}
          placeholder={activeMode.placeholder}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="send"
          aria-label="Command"
          disabled={disabled}
        />
        <button type="submit" className="command__send" disabled={disabled || !value.trim()}>
          {activeMode.id === 'cmd' ? 'Do' : 'Send'}
        </button>
      </form>
    </div>
  );
}
