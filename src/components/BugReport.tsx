import { useEffect, useRef, useState } from 'react';
import { BUG_STORY_LINES, BUG_TEXT_MOST, sendBug } from '../net/bugs';
import type { GameLocation, GameState } from '../models/types';
import { Dialog } from './Dialog';

interface BugReportProps {
  state: GameState;
  room: GameLocation;
  together: boolean;
  onClose: () => void;
}

/** For while the game is being made: one window for anything that is wrong. */
export function BugReport({ state, room, together, onClose }: BugReportProps) {
  // Where they were on opening it, even if something moves them while they write.
  const [here] = useState({ id: room.id, name: room.name });
  const [story] = useState(() =>
    state.log
      .filter((entry) => entry.kind !== 'chat')
      .slice(-BUG_STORY_LINES)
      .map((entry) => entry.text),
  );
  const [inRoom, setInRoom] = useState(true);
  const [text, setText] = useState('');
  const [stage, setStage] = useState<'writing' | 'sending' | 'sent'>('writing');
  const [trouble, setTrouble] = useState<string>();

  // Once the dialog is open, or it would give the focus to the first choice.
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => box.current?.focus(), []);

  const send = async () => {
    setStage('sending');
    setTrouble(undefined);
    const { name, level } = state.character;
    const failed = await sendBug({
      text: text.trim(),
      ...(inRoom ? { room: here } : {}),
      character: name,
      level,
      mode: together ? 'together' : 'alone',
      story,
    });
    setTrouble(failed);
    setStage(failed ? 'writing' : 'sent');
  };

  return (
    <Dialog className="bug-report" labelledBy="bug-report-title" onClose={onClose}>
      <h2 id="bug-report-title">Report a bug</h2>
      {stage === 'sent' ? (
        <>
          <p role="status">Logged. Thank you.</p>
          <footer className="dialog__actions">
            <button type="button" autoFocus onClick={onClose}>
              Close
            </button>
          </footer>
        </>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (text.trim() && stage === 'writing') void send();
          }}
        >
          <fieldset>
            <legend>What is it about?</legend>
            <label>
              <input type="radio" name="bug-about" checked={inRoom} onChange={() => setInRoom(true)} />
              <span>
                This room: {here.name} <span className="faint">({here.id})</span>
              </span>
            </label>
            <label>
              <input type="radio" name="bug-about" checked={!inRoom} onChange={() => setInRoom(false)} />
              <span>Something else</span>
            </label>
          </fieldset>
          <label className="bug-report__text">
            What went wrong?
            <textarea
              ref={box}
              rows={5}
              value={text}
              maxLength={BUG_TEXT_MOST}
              onChange={(event) => setText(event.target.value)}
            />
          </label>
          <p className="faint hint">
            Your character, your browser and the last few lines of the story go with it. Messages between players do not.
          </p>
          {trouble && <p role="alert">{trouble}</p>}
          <footer className="dialog__actions">
            <button type="submit" className="is-primary" disabled={!text.trim() || stage === 'sending'}>
              {stage === 'sending' ? 'Sending…' : 'Send'}
            </button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </footer>
        </form>
      )}
    </Dialog>
  );
}
