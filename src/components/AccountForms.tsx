import { useState } from 'react';
import { PASSWORD_LEAST, PASSWORD_MOST } from '../net/protocol';

interface AccountFormsProps {
  onPassword: (old: string, password: string) => void;
}

/** What is seldom wanted, and cannot be taken back. */
export function AccountForms({ onPassword }: AccountFormsProps) {
  const [old, setOld] = useState('');
  const [password, setPassword] = useState('');
  const [again, setAgain] = useState('');
  const differs = again !== '' && again !== password;
  return (
    <>
      <details className="choose__account">
        <summary>Change your password</summary>
        <form
          className="choose__new"
          onSubmit={(event) => {
            event.preventDefault();
            if (password === again) onPassword(old, password);
          }}
        >
          <label>
            Password now
            <input
              type="password"
              required
              maxLength={PASSWORD_MOST}
              autoComplete="current-password"
              value={old}
              onChange={(event) => setOld(event.target.value)}
            />
          </label>
          <label>
            New password, {PASSWORD_LEAST} characters or more
            <input
              type="password"
              required
              minLength={PASSWORD_LEAST}
              maxLength={PASSWORD_MOST}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <label>
            New password again
            <input
              type="password"
              required
              maxLength={PASSWORD_MOST}
              autoComplete="new-password"
              value={again}
              onChange={(event) => setAgain(event.target.value)}
            />
          </label>
          {differs && <p role="alert">The two are not the same.</p>}
          <button type="submit" disabled={!old || !password || password !== again}>
            Change password
          </button>
        </form>
      </details>
    </>
  );
}
