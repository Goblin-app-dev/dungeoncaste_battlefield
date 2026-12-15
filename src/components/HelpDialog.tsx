import { useState } from 'react';
import { CREDITS } from '../data/credits';
import { HELP, helpOn } from '../data/help';
import { APP_BUILD_LABEL } from '../version';
import { Dialog } from './Dialog';

interface HelpDialogProps {
  keeper: boolean;
  onCommand: (command: string) => void;
  onClose: () => void;
}

/** What typing `credits` shows. */
export function CreditsDialog({ onClose }: { onClose: () => void }) {
  return (
    <Dialog className="help" labelledBy="credits-title" onClose={onClose}>
      <header>
        <h2 id="credits-title">Credits</h2>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </header>
      {CREDITS.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </Dialog>
  );
}

/** Every page of HELP. */
export function HelpDialog({ keeper, onCommand, onClose }: HelpDialogProps) {
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase();
  const best = helpOn(words, keeper);
  const found = HELP.filter(
    (topic) =>
      (keeper || !topic.keeper) &&
      (topic === best || [topic.name, ...topic.keywords, ...topic.text].some((text) => text.toLowerCase().includes(words))),
  ).sort((a, b) => Number(b === best) - Number(a === best));
  return (
    <Dialog className="help" labelledBy="help-title" onClose={onClose}>
      <header>
        <h2 id="help-title">Help</h2>
        <span className="app-header__version">Build {APP_BUILD_LABEL}</span>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </header>
      <p className="muted">Type what you want to do, or click and tap. Typing help and a word shows these pages too.</p>
      <label>
        Search
        <input type="search" value={query} placeholder="rest, miniatures, bank" onChange={(event) => setQuery(event.target.value)} />
      </label>
      <p className="muted" aria-live="polite">
        {found.length} {found.length === 1 ? 'page' : 'pages'}
      </p>
      {found.map((topic) => (
        <details key={topic.name} open={words ? topic === best : topic.name === 'newbie'}>
          <summary>{topic.name}</summary>
          {topic.text.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </details>
      ))}
      <button
        type="button"
        onClick={() => {
          onClose();
          onCommand('royals');
        }}
      >
        Search every royal card
      </button>
    </Dialog>
  );
}
