import { useEffect, useRef, useState } from 'react';
import { BOARD_OPTION_LABELS, toggleBoardOption, useBoardOptions, type BoardOptions } from '../app/boardOptions';
import { ThemePicker } from './ThemePicker';

/** The theme, sounds and what the battlefield shows, behind one button in the header. */
export function OptionsMenu({ soundOn, onToggleSound }: { soundOn: boolean; onToggleSound: () => void }) {
  const [open, setOpen] = useState(false);
  const show = useBoardOptions();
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
          <label>
            <input type="checkbox" checked={soundOn} onChange={onToggleSound} />
            SFX
          </label>
          {(Object.keys(BOARD_OPTION_LABELS) as (keyof BoardOptions)[]).map((option) => (
            <label key={option}>
              <input type="checkbox" checked={show[option]} onChange={() => toggleBoardOption(option)} />
              {BOARD_OPTION_LABELS[option]}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
