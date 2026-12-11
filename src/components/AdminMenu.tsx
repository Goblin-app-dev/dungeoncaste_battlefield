import { useState } from 'react';
import { Dialog } from './Dialog';

interface AdminMenuProps {
  /** The same words an admin could type. The server checks who is asking, and answers in the story. */
  onCommand: (command: string) => void;
  onClose: () => void;
  combatBeatMs?: number;
}

/** Those that put somebody out, so they are asked about twice. */
const GRAVE = [
  ['kick', 'Send out'],
  ['ban', 'Ban'],
  ['resetpassword', 'Reset password'],
] as const;

export function AdminMenu({ onCommand, onClose, combatBeatMs = 3000 }: AdminMenuProps) {
  const [words, setWords] = useState('');
  const [name, setName] = useState('');
  /** The grave order waiting for a second press. */
  const [armed, setArmed] = useState<string | null>(null);
  const run = (command: string) => {
    onCommand(command);
    onClose();
  };
  const whom = name.trim();
  const button = (label: string, command: string, disabled = false) => (
    <button type="button" disabled={disabled} onClick={() => run(command)}>
      {label}
    </button>
  );

  return (
    <Dialog className="admin" labelledBy="admin-title" onClose={onClose}>
      <h2 id="admin-title">Admin</h2>
      <form
        className="admin__line"
        onSubmit={(event) => {
          event.preventDefault();
          if (words.trim()) run(`announce ${words.trim()}`);
        }}
      >
        <input aria-label="Announcement" placeholder="Tell everyone…" maxLength={200} value={words} onChange={(event) => setWords(event.target.value)} />
        <button type="submit" disabled={!words.trim()}>
          Announce
        </button>
      </form>
      <div className="dialog__actions">
        {button('Who is playing', 'who')}
        {button('Banned and muted', 'banned')}
        {button('Allow new accounts', 'newcomers on')}
        {button('Stop new accounts', 'newcomers off')}
        {button('Back up now', 'backup')}
      </div>

      <h3>Combat beat pacing ({(combatBeatMs / 1000).toFixed(1)}s)</h3>
      <div className="dialog__actions">
        <button type="button" className={combatBeatMs === 2500 ? 'is-active' : ''} onClick={() => run('combatbeat 2.5')}>
          2.5s (brisk)
        </button>
        <button type="button" className={combatBeatMs === 3000 ? 'is-active' : ''} onClick={() => run('combatbeat 3.0')}>
          3.0s (tactical)
        </button>
      </div>

      <h3>One player</h3>
      <div className="admin__line">
        <input
          aria-label="Character or account name"
          placeholder="Character or account name"
          maxLength={16}
          autoComplete="off"
          value={name}
          onChange={(event) => {
            setName(event.target.value.replace(/\s/g, ''));
            setArmed(null);
          }}
        />
      </div>
      <div className="dialog__actions">
        {button('Mute', `mute ${whom}`, !whom)}
        {button('Unmute', `unmute ${whom}`, !whom)}
        {button('Unban', `unban ${whom}`, !whom)}
        {GRAVE.map(([word, label]) => (
          <button
            key={word}
            type="button"
            className="is-danger"
            disabled={!whom}
            onClick={() => (armed === word ? run(`${word} ${whom}`) : setArmed(word))}
          >
            {armed === word ? `${label} ${whom}: sure?` : label}
          </button>
        ))}
      </div>

      <div className="dialog__actions">
        <button type="button" autoFocus onClick={onClose}>
          Close
        </button>
      </div>
    </Dialog>
  );
}
