import { useState } from 'react';
import type { CharacterOptions } from '../models/character';
import { Dialog } from './Dialog';
import { PortraitPicker, anyPortrait } from './PortraitPicker';
import { StatPicker } from './StatPicker';
import { evenStats, statsLeft } from '../models/stats';

interface NewGameProps {
  /** There is a game to lose. */
  erases: boolean;
  onBegin: (character: CharacterOptions) => void;
  onClose: () => void;
  onTogether?: () => void;
}

/** Making a character to play alone. Everything has an answer already, so one press is enough. */
export function NewGame({ erases, onBegin, onClose, onTogether }: NewGameProps) {
  const [name, setName] = useState('');
  const [portrait, setPortrait] = useState(anyPortrait);
  const [attributes, setAttributes] = useState(evenStats);
  return (
    <Dialog className="new-game" labelledBy="new-game-title" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onBegin({ portrait, attributes, ...(name.trim() ? { name: name.trim() } : {}) });
        }}
      >
        <h2 id="new-game-title">New character</h2>
        <label className="new-game__name">
          Name
          <input
            value={name}
            maxLength={16}
            placeholder="Wanderer"
            autoComplete="off"
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <PortraitPicker value={portrait} onChange={setPortrait} />
        <StatPicker value={attributes} onChange={setAttributes} />
        {erases && <p className="new-game__warning">This erases the game you are playing alone now.</p>}
        <div className="dialog__actions">
          <button type="submit" className="is-primary" disabled={statsLeft(attributes) > 0}>
            {erases ? 'Erase and begin' : 'Begin'}
          </button>
          {erases && (
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          )}
          {onTogether && (
            <button type="button" onClick={onTogether}>
              Sign in instead
            </button>
          )}
        </div>
      </form>
    </Dialog>
  );
}
