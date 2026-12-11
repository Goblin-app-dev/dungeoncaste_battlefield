import type { LogEntry } from '../models/types';
import { useDragHeight } from './useDragHeight';
import { usePinnedScroll } from './usePinnedScroll';

interface CombatLogProps {
  entries: LogEntry[];
  fighting: boolean;
  /** The edge that faces its neighbour, and so the one to drag. */
  edge: 'top' | 'bottom';
}

/** The numbers in a line stand out, as they are what a fight is read for. */
function withNumbers(text: string) {
  return text.split(/(\d+)/).map((part, index) => (index % 2 ? <b key={index}>{part}</b> : part));
}

/** Blows land here so the story column keeps its shape during a fight. */
export function CombatLog({ entries, fighting, edge }: CombatLogProps) {
  const scroller = usePinnedScroll(entries.at(-1)?.id);

  const { panel, height, grip } = useDragHeight(`watchtower-combat-height-${edge}`, edge);

  return (
    <section
      ref={panel}
      className={`combat-log combat-log--grip-${edge}${fighting ? ' combat-log--live' : ''}`}
      style={height === null ? undefined : { height }}
      aria-label="Combat"
    >
      <div
        className="combat-log__grip"
        role="separator"
        aria-orientation="horizontal"
        aria-label="Resize the combat window"
        title="Drag to resize. Double-click to reset."
        tabIndex={0}
        {...grip}
      />
      <header className="combat-log__header">
        <h2 className="combat-log__title">Combat</h2>
        {fighting && <span className="combat-log__badge">fighting</span>}
      </header>
      <div className="combat-log__scroll" ref={scroller} role="log" aria-live="polite">
        {entries.length === 0 ? (
          <p className="combat-log__empty">Nothing has swung at you yet.</p>
        ) : (
          entries.map((entry) => (
            <p key={entry.id} className={`combat-log__line combat-log__line--${entry.tone ? `tone-${entry.tone}` : entry.kind}`}>
              {withNumbers(entry.text)}
            </p>
          ))
        )}
      </div>
    </section>
  );
}
