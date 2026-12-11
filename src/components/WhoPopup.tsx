import { useEffect, useState, type MouseEvent } from 'react';
import type { WhoEntry } from '../net/protocol';
import { Portrait } from './Portrait';

interface WhoPopupProps {
  roster: WhoEntry[];
  selfName: string;
  onTell: (name: string) => void;
  onCommand: (command: string) => void;
  onClose: () => void;
}

interface WhoContextMenu {
  name: string;
  x: number;
  y: number;
}

export function WhoPopup({ roster, selfName, onTell, onCommand, onClose }: WhoPopupProps) {
  const [ctxMenu, setCtxMenu] = useState<WhoContextMenu | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (ctxMenu) setCtxMenu(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ctxMenu, onClose]);

  const openContext = (event: MouseEvent, name: string) => {
    event.preventDefault();
    event.stopPropagation();
    const x = Math.min(event.clientX, window.innerWidth - 190);
    const y = Math.min(event.clientY, window.innerHeight - 170);
    setCtxMenu({ name, x: Math.max(8, x), y: Math.max(8, y) });
  };

  const runAction = (fn: () => void) => {
    setCtxMenu(null);
    onClose();
    fn();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="who-popup-title"
      onClick={() => {
        if (ctxMenu) setCtxMenu(null);
        else onClose();
      }}
    >
      <div
        className="who-popup panel"
        onClick={(e) => {
          e.stopPropagation();
          if (ctxMenu) setCtxMenu(null);
        }}
      >
        <header className="who-popup__head">
          <h2 id="who-popup-title">Who Is Online ({roster.length})</h2>
          <button type="button" className="win-btn win-btn--close" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </header>
        <p className="who-popup__hint">Right-click any player for Tell, Group, Guild, and Ignore commands.</p>
        <ul className="who-popup__list">
          {roster.map((entry) => {
            const isSelf = entry.name === selfName;
            return (
              <li
                key={entry.name}
                className={`who-popup__row${isSelf ? ' is-self' : ' is-other'}`}
                title={isSelf ? undefined : `Right-click ${entry.name} for commands`}
                onContextMenu={!isSelf ? (e) => openContext(e, entry.name) : undefined}
              >
                <Portrait of="people" id={entry.portrait} name={entry.name} />
                <div className="who-popup__info">
                  <div className="who-popup__name-line">
                    <strong>{entry.name}</strong>
                    {isSelf && <span className="who-popup__tag">You</span>}
                    <span className="who-popup__lvl">Lvl {entry.level}</span>
                    {entry.guild && <span className="who-popup__guild">[{entry.guild}]</span>}
                    {entry.away && <span className="who-popup__away">linkless</span>}
                  </div>
                  <div className="who-popup__meta">
                    <span>{entry.caste}</span>
                    <span>·</span>
                    <span>{entry.place}</span>
                  </div>
                </div>
                {!isSelf && (
                  <div className="who-popup__actions">
                    <button type="button" onClick={() => runAction(() => onTell(entry.name))}>
                      Tell
                    </button>
                    <button type="button" onClick={() => runAction(() => onCommand(`group invite ${entry.name}`))}>
                      Invite
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {ctxMenu && (
        <div
          className="who-ctx-menu"
          role="menu"
          aria-label={`Actions for ${ctxMenu.name}`}
          style={{ left: ctxMenu.x, top: ctxMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="who-ctx-menu__head">{ctxMenu.name}</div>
          <button type="button" role="menuitem" onClick={() => runAction(() => onTell(ctxMenu.name))}>
            Tell {ctxMenu.name}
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => runAction(() => onCommand(`group invite ${ctxMenu.name}`))}
          >
            Invite to Group
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => runAction(() => onCommand(`guild invite ${ctxMenu.name}`))}
          >
            Invite to Guild
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => runAction(() => onCommand(`ignore ${ctxMenu.name}`))}
          >
            Ignore / Unignore
          </button>
        </div>
      )}
    </div>
  );
}
