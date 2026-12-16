import { useId, useState } from 'react';
import {
  CONDITION_LABELS,
  CONDITION_NEEDS_PERCENT,
  TARGET_LABELS,
  loadAutoRules,
  saveAutoRules,
  type AutoCondition,
  type AutoRule,
  type AutoTarget,
} from '../engine/autoRules';
import { isSupport, skillAim, skillsReady } from '../engine/royalFight';
import type { AutoId, GameState } from '../models/types';
import { Dialog } from './Dialog';

const CHOICES: { id: AutoId; label: string; command: string }[] = [
  { id: 'eat', label: 'Drink a healing draught', command: 'autodrink' },
  { id: 'flee', label: 'Flee (random direction)', command: 'wimpy' },
];
const LEVELS = [10, 20, 30, 40, 50, 60, 70, 80, 90];
const RULE_PERCENTS = [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 100];

const CONDITIONS: AutoCondition[] = [
  'my_hp_lte',
  'my_sp_lte',
  'my_sp_gte',
  'ally_hp_lte',
  'target_hp_lte',
  'enemy_telegraph',
  'always',
];

interface AutoSettingsProps {
  state: GameState;
  onCommand: (command: string) => void;
  /** Shown as a small strip button when the panel owns its own opening. */
  compact?: boolean;
  /** Controlled from outside, as when Options opens it; no button of its own is drawn. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** What the automation is set to do, in a few words, for the Options button. */
export function autoSummary(state: GameState): string {
  const drinkAt = state.auto?.eat ?? 0;
  const fleeAt = state.auto?.flee ?? 0;
  const active = loadAutoRules(state.character.name).filter((rule) => rule.enabled).length;
  const parts: string[] = [];
  if (drinkAt > 0) parts.push(`drink ${drinkAt}%`);
  if (fleeAt > 0) parts.push(`flee ${fleeAt}%`);
  if (active > 0) parts.push(`${active} ${active === 1 ? 'rule' : 'rules'}`);
  return parts.length > 0 ? parts.join(' · ') : 'off';
}

/** Automated Commands: built-in HP thresholds + customizable IF / THEN combat rule builder. */
export function AutoSettings({ state, onCommand, compact = false, open: openProp, onOpenChange }: AutoSettingsProps) {
  const [ownOpen, setOwnOpen] = useState(false);
  const open = openProp ?? ownOpen;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOwnOpen(next);
    onOpenChange?.(next);
  };
  const title = useId();
  const charName = state.character.name;
  const [rules, setRules] = useState<AutoRule[]>(() => loadAutoRules(charName));

  // New-rule builder fields
  const [cond, setCond] = useState<AutoCondition>('my_hp_lte');
  const [pct, setPct] = useState(50);
  const [action, setAction] = useState<string>('drink_hp');
  const [target, setTarget] = useState<AutoTarget>('self');

  const skills = skillsReady(state);
  const drinkAt = state.auto?.eat ?? 0;
  const fleeAt = state.auto?.flee ?? 0;
  const activeRuleCount = rules.filter((r) => r.enabled).length;

  const updateRules = (next: AutoRule[]) => {
    setRules(next);
    saveAutoRules(charName, next);
    window.dispatchEvent(new CustomEvent('watchtower-auto-rules-changed', { detail: { charName } }));
  };

  const actionOptions: { value: string; label: string; needsTarget: boolean; defaultTarget: AutoTarget }[] = [
    { value: 'drink_hp', label: 'Drink HP Draught', needsTarget: false, defaultTarget: 'self' },
    { value: 'drink_sp', label: 'Drink SP Draught', needsTarget: false, defaultTarget: 'self' },
    { value: 'flee', label: 'Flee (random direction)', needsTarget: false, defaultTarget: 'self' },
    ...skills.map((skill) => ({
      value: `skill:${skill.name}`,
      label: `Use ${skill.name}`,
      needsTarget: Boolean(skillAim(skill)),
      defaultTarget: (isSupport(skill) ? 'self' : 'enemy') as AutoTarget,
    })),
  ];

  const selectedActionMeta = actionOptions.find((opt) => opt.value === action) ?? actionOptions[0]!;

  const addRule = () => {
    const newRule: AutoRule = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      enabled: true,
      condition: cond,
      percent: pct,
      action,
      target: selectedActionMeta.needsTarget ? target : selectedActionMeta.defaultTarget,
    };
    updateRules([...rules, newRule]);
  };

  const moveRule = (index: number, delta: -1 | 1) => {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= rules.length) return;
    const copy = [...rules];
    const [item] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, item!);
    updateRules(copy);
  };

  const summaryParts: string[] = [];
  if (drinkAt > 0) summaryParts.push(`drink ${drinkAt}%`);
  if (fleeAt > 0) summaryParts.push(`flee ${fleeAt}%`);
  if (activeRuleCount > 0) summaryParts.push(`${activeRuleCount} ${activeRuleCount === 1 ? 'rule' : 'rules'}`);
  const summaryText = summaryParts.length > 0 ? summaryParts.join(' · ') : 'off';

  const describeAction = (act: string) =>
    act === 'drink_hp'
      ? 'Drink HP Draught'
      : act === 'drink_sp'
        ? 'Drink SP Draught'
        : act === 'flee'
          ? 'Flee (random)'
          : act.startsWith('skill:')
            ? act.slice('skill:'.length)
            : act;

  return (
    <div className="auto-settings">
      {openProp === undefined && (
        <button
          type="button"
          className={compact ? 'utility-strip__toggle' : 'auto-settings__open'}
          title={compact ? `Automated Commands: ${summaryText}` : undefined}
          onClick={() => setOpen(true)}
        >
          {compact ? `Auto: ${summaryParts.length > 0 ? 'On' : 'Off'}` : 'Automated Commands'}
          {!compact && <span className="faint">{summaryText}</span>}
        </button>
      )}
      {open && (
        <Dialog className="auto-settings auto-settings--wide" labelledBy={title} onClose={() => setOpen(false)}>
          <h2 id={title}>Automated Commands</h2>

          <div className="auto-bar" aria-label="Visual HP thresholds">
            <div className="auto-bar__track">
              <span className="auto-bar__zone auto-bar__zone--low" />
              <span className="auto-bar__zone auto-bar__zone--mid" />
              <span className="auto-bar__zone auto-bar__zone--high" />
              {fleeAt > 0 && (
                <span className="auto-bar__marker auto-bar__marker--flee" style={{ left: `${fleeAt}%` }} title={`Flee at ${fleeAt}% HP`}>
                  Flee {fleeAt}%
                </span>
              )}
              {drinkAt > 0 && (
                <span className="auto-bar__marker auto-bar__marker--eat" style={{ left: `${drinkAt}%` }} title={`Drink at ${drinkAt}% HP`}>
                  Drink {drinkAt}%
                </span>
              )}
            </div>
          </div>

          <div className="auto-quick-grid">
            {CHOICES.map(({ id, label, command }) => {
              const current = state.auto?.[id] ?? 0;
              return (
                <label key={id}>
                  {label}
                  <select value={current} onChange={(event) => onCommand(`${command} ${event.target.value}`)}>
                    <option value={0}>never</option>
                    {[...new Set([...LEVELS, ...(current ? [current] : [])])]
                      .sort((a, b) => a - b)
                      .map((level) => (
                        <option key={level} value={level}>
                          at {level}% health
                        </option>
                      ))}
                  </select>
                </label>
              );
            })}
          </div>

          {/* Easy IF / THEN Combat Rule Builder */}
          <div className="auto-rules">
            <h3 className="etched-head">Combat IF / THEN Rules (priority order)</h3>
            <div className="auto-builder">
              <div className="auto-builder__row">
                <span className="auto-builder__kw">IF</span>
                <select
                  aria-label="Condition"
                  value={cond}
                  onChange={(event) => setCond(event.target.value as AutoCondition)}
                >
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c}>
                      {CONDITION_LABELS[c]}
                    </option>
                  ))}
                </select>
                {CONDITION_NEEDS_PERCENT[cond] && (
                  <select
                    aria-label="Threshold percent"
                    value={pct}
                    onChange={(event) => setPct(Number(event.target.value))}
                  >
                    {RULE_PERCENTS.map((p) => (
                      <option key={p} value={p}>
                        {p}%
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="auto-builder__row">
                <span className="auto-builder__kw">THEN</span>
                <select
                  aria-label="Action"
                  value={action}
                  onChange={(event) => {
                    const nextAct = event.target.value;
                    setAction(nextAct);
                    const meta = actionOptions.find((opt) => opt.value === nextAct);
                    if (meta) setTarget(meta.defaultTarget);
                  }}
                >
                  {actionOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                {selectedActionMeta.needsTarget && (
                  <>
                    <span className="auto-builder__kw">ON</span>
                    <select
                      aria-label="Target"
                      value={target}
                      onChange={(event) => setTarget(event.target.value as AutoTarget)}
                    >
                      <option value="self">{TARGET_LABELS.self}</option>
                      <option value="ally">{TARGET_LABELS.ally}</option>
                      <option value="enemy">{TARGET_LABELS.enemy}</option>
                    </select>
                  </>
                )}

                <button type="button" className="is-primary auto-builder__add" onClick={addRule}>
                  + Add
                </button>
              </div>
            </div>

            {rules.length === 0 ? (
              <p className="muted auto-rules__empty">
                No IF / THEN rules yet. Add rules above to automatically cast abilities, heal allies, drink draughts, or flee.
              </p>
            ) : (
              <ul className="auto-rules__list">
                {rules.map((rule, idx) => (
                  <li key={rule.id} className={`auto-rule${rule.enabled ? '' : ' is-off'}`}>
                    <input
                      type="checkbox"
                      checked={rule.enabled}
                      aria-label="Enable rule"
                      onChange={() =>
                        updateRules(rules.map((r) => (r.id === rule.id ? { ...r, enabled: !r.enabled } : r)))
                      }
                    />
                    <span className="auto-rule__text">
                      <b>IF</b> {CONDITION_LABELS[rule.condition]}
                      {CONDITION_NEEDS_PERCENT[rule.condition] ? ` ${rule.percent}%` : ''} <b>THEN</b>{' '}
                      {describeAction(rule.action)}
                      {rule.action.startsWith('skill:') ? ` (${TARGET_LABELS[rule.target]})` : ''}
                    </span>
                    <div className="auto-rule__btns">
                      <button
                        type="button"
                        aria-label="Move rule up"
                        disabled={idx === 0}
                        onClick={() => moveRule(idx, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        aria-label="Move rule down"
                        disabled={idx === rules.length - 1}
                        onClick={() => moveRule(idx, 1)}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        aria-label="Delete rule"
                        onClick={() => updateRules(rules.filter((r) => r.id !== rule.id))}
                      >
                        ×
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="dialog__actions">
            <button type="button" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
