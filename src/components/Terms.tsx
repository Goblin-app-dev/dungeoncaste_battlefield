import { useId, useState } from 'react';
import { withTerms, type Term } from '../models/glossary';

const WIDTH = 272;

function Word({ word, term, inButton }: { word: string; term: Term; inButton: boolean }) {
  const id = useId();
  const [at, setAt] = useState<{ left: number; top?: number; bottom?: number } | null>(null);
  const show = (element: HTMLElement) => {
    const box = element.getBoundingClientRect();
    const left = Math.max(8, Math.min(box.left, window.innerWidth - WIDTH - 8));
    // Below the word, unless there is more room above.
    setAt(
      box.bottom > window.innerHeight * 0.65
        ? { left, bottom: window.innerHeight - box.top + 4 }
        : { left, top: box.bottom + 4 },
    );
  };
  const hide = () => setAt(null);
  return (
    <span
      className="term"
      // A button already takes the focus, and its words must not.
      {...(inButton ? {} : { tabIndex: 0, onFocus: (event) => show(event.currentTarget), onBlur: hide })}
      aria-describedby={at ? id : undefined}
      onMouseEnter={(event) => show(event.currentTarget)}
      onMouseLeave={hide}
    >
      {word}
      {at && (
        <span role="tooltip" id={id} className="term__meaning" style={{ ...at, width: WIDTH }}>
          <strong>{term.name}</strong> {term.text}
          {term.later && ' Not in the game yet.'}
        </span>
      )}
    </span>
  );
}

/** Text whose game words say what they mean under the mouse, the finger or the Tab key. */
export function Terms({ text, inButton = false }: { text: string; inButton?: boolean }) {
  return withTerms(text).map((part, index) =>
    typeof part === 'string' ? (
      part
    ) : (
      <Word key={index} word={part.word} term={part.term} inButton={inButton} />
    ),
  );
}
