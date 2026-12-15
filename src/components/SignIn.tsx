import { useState } from 'react';
import { PASSWORD_LEAST, PASSWORD_MOST, type Entry } from '../net/protocol';
import { APP_BUILD_LABEL, APP_VERSION } from '../version';
import { ThemePicker } from './ThemePicker';

/** Everyone plays in the shared world. A developer's own page can still play alone, with ?solo in the address; a built page never can. */
const SOLO_PLAY: boolean = import.meta.env.DEV && window.location.search.includes('solo');

interface SignInProps {
  onJoin: (entry: Entry) => void;
  onAlone: (fresh: boolean) => void;
  /** Why the last try did not work. */
  refused: string | null;
}

/** After the title. A character is chosen next. */
export function SignIn({ onJoin, onAlone, refused }: SignInProps) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isNew, setIsNew] = useState(false);
  const filled = name.trim() !== '' && password.length >= (isNew ? PASSWORD_LEAST : 1);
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
        </div>
      </header>
      <main className="choose choose--auth">
        <section className="auth-card">
          <div className="auth-card__head">
            <h2 className="auth-card__title">{isNew ? 'Create account' : 'Sign in'}</h2>
            <p className="auth-card__sub">Enter the shared realm to continue your run.</p>
          </div>
          {refused && (
            <p className="choose__trouble" role="alert">
              {refused}
            </p>
          )}
          <form
            className="choose__new"
            onSubmit={(event) => {
              event.preventDefault();
              if (filled) onJoin({ name: name.trim(), how: isNew ? 'new' : 'password', password });
            }}
          >
            <label>
              Account name
              <input
                autoFocus
                name="username"
                value={name}
                maxLength={16}
                autoComplete="username"
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                value={password}
                maxLength={PASSWORD_MOST}
                autoComplete={isNew ? 'new-password' : 'current-password'}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <label className="choose__check">
              <input type="checkbox" checked={isNew} onChange={(event) => setIsNew(event.target.checked)} />
              I am new here: make this account
            </label>
            {isNew && (
              <p className="auth-card__note">
                Choose a password of {PASSWORD_LEAST} characters or more, and not one you use elsewhere.
              </p>
            )}
            <button type="submit" className="is-primary auth-card__submit" disabled={!filled}>
              {isNew ? 'Create account' : 'Sign in'}
            </button>
          </form>
          {SOLO_PLAY && (
            <div className="choose__alone">
              <button type="button" onClick={() => onAlone(false)}>
                Play alone
              </button>
              <button type="button" onClick={() => onAlone(true)}>
                New solo game
              </button>
              <p className="auth-card__note">A solo game is kept in this browser only, and needs no account.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
