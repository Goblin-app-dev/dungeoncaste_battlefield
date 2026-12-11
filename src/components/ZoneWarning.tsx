import { strength, type Zone } from '../engine/zones';
import { Dialog } from './Dialog';

interface ZoneWarningProps {
  zone: Zone;
  /** Yours, and any of your group in the room. */
  levels: number[];
  /** Already there, having followed someone. */
  followed: boolean;
  onGo: () => void;
  onRecall: () => void;
  onClose: () => void;
}

/** Asked before a step into somewhere too hard, or on arriving there behind a leader. */
export function ZoneWarning({ zone, levels, followed, onGo, onRecall, onClose }: ZoneWarningProps) {
  const name = zone.area.charAt(0).toUpperCase() + zone.area.slice(1);
  return (
    <Dialog className="confirm" labelledBy="zone-title" onClose={onClose}>
      <h2 id="zone-title">{followed ? 'You followed into danger' : 'Dangerous ahead'}</h2>
      <p className="machine">
        {name}: levels {zone.levels[0]} to {zone.levels[1]}.{' '}
        {levels.length > 1 ? `Your group of ${levels.length} here counts as level ${strength(levels)}.` : `You are level ${levels[0]}.`}
      </p>
      <div className="dialog__actions">
        {followed ? (
          <>
            <button type="button" autoFocus onClick={onRecall}>
              Recall home
            </button>
            <button type="button" className="is-danger" onClick={onGo}>
              Stay
            </button>
          </>
        ) : (
          <>
            <button type="button" autoFocus onClick={onClose}>
              Turn back
            </button>
            <button type="button" className="is-danger" onClick={onGo}>
              Go anyway
            </button>
          </>
        )}
      </div>
    </Dialog>
  );
}
