import { useState } from 'react';
import { AccountForms } from './AccountForms';
import { Dialog } from './Dialog';
import { Portrait } from './Portrait';
import { PortraitPicker, anyPortrait } from './PortraitPicker';
import { StatPicker } from './StatPicker';
import { ThemePicker } from './ThemePicker';
import { evenStats, statsLeft, type Stats } from '../models/stats';
import { MOST_CHARACTERS, type CharacterSummary } from '../net/protocol';
import { APP_BUILD_LABEL, APP_VERSION } from '../version';

interface CharacterSelectProps {
  /** Nothing until the server has answered. */
  characters: CharacterSummary[] | null;
  /** Why the last choice did not work, or why there is no answer. */
  trouble: string | null;
  notice: string | null;
  onEnter: (name: string) => void;
  onCreate: (name: string, portrait: string, stats: Stats) => void;
  onErase: (name: string) => void;
  onPassword: (old: string, password: string) => void;
  onSignOut: () => void;
}

/** Where signing in leads: up to six characters, or a new one. */
export function CharacterSelect(props: CharacterSelectProps) {
  const { characters, trouble, notice, onEnter, onCreate, onErase, onPassword, onSignOut } = props;
  const [name, setName] = useState('');
  const [portrait, setPortrait] = useState(anyPortrait);
  const [stats, setStats] = useState(evenStats);
  /** Whose deletion is being asked about. */
  const [doomed, setDoomed] = useState<CharacterSummary | null>(null);
  const room = characters !== null && characters.length < MOST_CHARACTERS;
  return (
    <div className="game auth-stage">
      <img className="auth-stage__bg" src="/images/rooms/graveyard-road.jpg" alt="" aria-hidden="true" />
      <div className="auth-stage__vignette" aria-hidden="true" />
      <header className="app-header">
        <h1 className="app-header__title">DungeonCaste</h1>
        <span className="app-header__version" title={`Build ${APP_BUILD_LABEL}`}>
          {APP_VERSION}
        </span>
        <div className="app-header__actions">
          <ThemePicker />
          <button type="button" onClick={onSignOut}>
            Sign out
          </button>
        </div>
      </header>
      <main className="choose choose--select">
        <section className="select-card">
          <div className="select-card__head">
            <h2 className="auth-card__title">Choose a character</h2>
            {characters && (
              <span className="select-card__count">
                {characters.length} of {MOST_CHARACTERS} characters
              </span>
            )}
          </div>
          {trouble && (
            <p className="choose__trouble" role="alert">
              {trouble}
            </p>
          )}
          {notice && <p role="status">{notice}</p>}
          {!characters && !trouble && <p className="auth-card__sub">Signing in…</p>}
          {characters && (
            <ul className="choose__list">
              {characters.map((each) => (
                <li key={each.name}>
                  <button type="button" onClick={() => onEnter(each.name)}>
                    <Portrait of="people" id={each.portrait} name={each.name} />
                    <strong>{each.name}</strong>
                    <span className="choose__meta">
                      Level {each.level}
                      {each.caste && `, ${each.caste}`}
                    </span>
                    <span className="choose__place">{each.place}</span>
                  </button>
                  <button
                    type="button"
                    className="choose__erase"
                    aria-label={`Delete ${each.name}`}
                    title={`Delete ${each.name}`}
                    onClick={() => setDoomed(each)}
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {room && (
            <details className="choose__create" open={!characters || characters.length === 0}>
              <summary>Create a new character</summary>
              <form
                className="choose__new"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (name.trim()) onCreate(name.trim(), portrait, stats);
                }}
              >
                <label>
                  New character's name
                  <input
                    value={name}
                    maxLength={16}
                    autoComplete="off"
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>
                <PortraitPicker value={portrait} onChange={setPortrait} />
                <StatPicker value={stats} onChange={setStats} />
                <button
                  type="submit"
                  className="is-primary auth-card__submit"
                  disabled={!name.trim() || statsLeft(stats) > 0}
                >
                  Create
                </button>
              </form>
            </details>
          )}
          {characters && (
            // Afresh after each change, so no password or name stays behind in a box.
            <AccountForms key={`${characters.length} ${notice}`} onPassword={onPassword} />
          )}
        </section>
        {doomed && (
          <Dialog className="confirm" labelledBy="erase-title" onClose={() => setDoomed(null)}>
            <h2 id="erase-title">
              Delete {doomed.name}, level {doomed.level}?
            </h2>
            <p>This is for good. Everything they carry, and their money in the bank, goes with them.</p>
            <div className="dialog__actions">
              <button
                type="button"
                className="is-danger"
                onClick={() => {
                  onErase(doomed.name);
                  setDoomed(null);
                }}
              >
                Delete
              </button>
              <button type="button" autoFocus onClick={() => setDoomed(null)}>
                Keep
              </button>
            </div>
          </Dialog>
        )}
      </main>
    </div>
  );
}
