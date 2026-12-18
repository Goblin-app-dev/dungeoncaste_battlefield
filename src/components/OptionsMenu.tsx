import { useEffect, useRef, useState } from 'react';
import { BOARD_OPTION_LABELS, toggleBoardOption, useBoardOptions, type BoardOptions } from '../app/boardOptions';
import { LAYOUTS, PARTY_SIDES, chooseLayout, choosePartySide, useChosenLayout, useChosenPartySide, type LayoutId, type PartySide } from '../app/layout';
import { ThemePicker } from './ThemePicker';

/** The theme, layout, sounds and what the battlefield shows, behind one button in the header. */
export function OptionsMenu({
  soundOn,
  onToggleSound,
  fightMusicOn,
  onToggleFightMusic,
  autoLabel,
  onOpenAuto,
  compact = false,
  inspector = false,
  onToggleInspector,
  onSave,
  onResetLayout,
}: {
  soundOn: boolean;
  onToggleSound: () => void;
  fightMusicOn: boolean;
  onToggleFightMusic: () => void;
  /** What the automation is set to, shown beside its entry. */
  autoLabel?: string;
  onOpenAuto?: () => void;
  /** The header has folded its secondary buttons in here. */
  compact?: boolean;
  inspector?: boolean;
  onToggleInspector?: () => void;
  onSave?: () => void;
  onResetLayout?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [sfxOpen, setSfxOpen] = useState(false);
  const show = useBoardOptions();
  const layout = useChosenLayout();
  const partySide = useChosenPartySide();
  const box = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', away);
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('pointerdown', away);
      window.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div className="options-menu" ref={box}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((was) => !was)}>
        Options
      </button>
      {open && (
        <div className="options-menu__panel" role="group" aria-label="Options">
          <ThemePicker />
          <label className="theme-picker options-menu__layout">
            <span>Layout</span>
            <select value={layout} onChange={(event) => chooseLayout(event.target.value as LayoutId)}>
              {LAYOUTS.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="theme-picker options-menu__layout">
            <span>Party on grid</span>
            <select value={partySide} onChange={(event) => choosePartySide(event.target.value as PartySide)}>
              {PARTY_SIDES.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <div className="options-menu__sound">
            <button
              type="button"
              className="options-menu__section"
              aria-expanded={sfxOpen}
              onClick={() => setSfxOpen((was) => !was)}
            >
              SFX <span aria-hidden="true">{sfxOpen ? '−' : '+'}</span>
            </button>
            {sfxOpen && (
              <div className="options-menu__sound-options" role="group" aria-label="Sound options">
                <label>
                  <input type="checkbox" checked={soundOn} onChange={onToggleSound} />
                  Sound effects
                </label>
                <label>
                  <input type="checkbox" checked={fightMusicOn} onChange={onToggleFightMusic} />
                  Fight Music
                </label>
              </div>
            )}
          </div>
          {compact && onToggleInspector && (
            <label>
              <input type="checkbox" checked={inspector} onChange={onToggleInspector} />
              Inspector
            </label>
          )}
          {compact && (onSave || onResetLayout) && (
            <div className="options-menu__actions">
              {onSave && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onSave();
                  }}
                >
                  Save now
                </button>
              )}
              {onResetLayout && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onResetLayout();
                  }}
                >
                  Reset layout
                </button>
              )}
            </div>
          )}
          {(Object.keys(BOARD_OPTION_LABELS) as (keyof BoardOptions)[]).map((option) => (
            <label key={option}>
              <input type="checkbox" checked={show[option]} onChange={() => toggleBoardOption(option)} />
              {BOARD_OPTION_LABELS[option]}
            </label>
          ))}
          {onOpenAuto && (
            <button
              type="button"
              className="options-menu__auto"
              title="Set when you drink, flee and answer a fight"
              onClick={() => {
                // Shut the menu first: its dialog is drawn outside it, and a press inside would close it anyway.
                setOpen(false);
                onOpenAuto();
              }}
            >
              Automated Commands…
              <span className="faint">{autoLabel ?? 'off'}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
