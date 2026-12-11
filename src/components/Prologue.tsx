import { useEffect, useRef } from 'react';
import { PROLOGUE } from '../data/prologue';
import { Dialog } from './Dialog';

/** The opening story, once, before a new character's first step. Escape skips it. */
export function Prologue({ hp, onClose }: { hp: number; onClose: () => void }) {
  const title = useRef<HTMLHeadingElement>(null);
  // The button below has the focus, which would open a long story at its end.
  // In braces: some browsers answer a scroll with a promise, which React would take for a clean-up.
  useEffect(() => {
    title.current?.scrollIntoView({ block: 'center' });
  }, []);
  return (
    <Dialog className="prologue" labelledBy="prologue-title" onClose={onClose}>
      <h2 id="prologue-title" ref={title}>Dungeon Group 10023</h2>
      {PROLOGUE.map((line) => (
        <p key={line} className={line.startsWith('[') ? 'prologue__system' : undefined}>
          {line.replaceAll('{hp}', String(hp))}
        </p>
      ))}
      <p className="prologue__prompt" aria-hidden="true">
        &gt; <span>_</span>
      </p>
      <div className="dialog__actions">
        <button type="button" className="is-primary" autoFocus onClick={onClose}>
          Wake up
        </button>
        <button type="button" onClick={onClose}>
          Skip
        </button>
      </div>
    </Dialog>
  );
}
