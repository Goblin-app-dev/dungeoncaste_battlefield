import { useState, type ReactNode } from 'react';
import { Dialog } from './Dialog';
import { Portrait } from './Portrait';

interface LookCardProps {
  id: string;
  name: string;
  /** The short look. */
  look: string;
  /** Asks for the long look, which is told in the story. */
  onLook: () => void;
  onClose: () => void;
  /** What can be done about them. */
  children: ReactNode;
}

/** Opened by tapping a person: the short look, and then what you came for. */
export function LookCard({ id, name, look, onLook, onClose, children }: LookCardProps) {
  return (
    <Dialog className="look-card" labelledBy="look-card-title" onClose={onClose}>
      <header className="look-card__head">
        <Portrait of="people" id={id} name={name} />
        <div className="look-card__title-wrap">
          <h2 id="look-card-title">{name}</h2>
          <p>{look}</p>
        </div>
        <div className="win-controls look-card__controls" role="group" aria-label={`${name} window controls`}>
          <button type="button" className="win-btn win-btn--close" title="Close" aria-label={`Close ${name}`} onClick={onClose}>
            ×
          </button>
        </div>
      </header>
      {children}
      <footer className="dialog__actions">
        <button type="button" onClick={onLook}>
          Look closer
        </button>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </footer>
    </Dialog>
  );
}

/** A line to one person, sent as TELL. */
export function MessageForm({ name, onSend }: { name: string; onSend: (words: string) => void }) {
  const [words, setWords] = useState('');
  return (
    <form
      className="look-card__message"
      onSubmit={(event) => {
        event.preventDefault();
        if (words.trim()) onSend(words.trim());
      }}
    >
      <label>
        Message to {name}
        <input
          autoFocus
          value={words}
          maxLength={240}
          autoComplete="off"
          onChange={(event) => setWords(event.target.value)}
        />
      </label>
      <button type="submit" className="is-primary" disabled={!words.trim()}>
        Send
      </button>
    </form>
  );
}
