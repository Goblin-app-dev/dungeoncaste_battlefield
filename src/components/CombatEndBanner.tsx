import { useEffect, useRef } from 'react';
import { playVictoryChime } from '../app/sound';

export interface CombatSummary {
  id: number;
  outcome: 'victory' | 'escaped';
  kills: number;
  spoils: string[];
  /** A boss or mini-boss was among the fallen. */
  boss?: boolean;
}

interface CombatEndBannerProps {
  summary: CombatSummary;
  soundEnabled: boolean;
  onDismiss: () => void;
}

/** Crisp, centered, single-fire Victory / Escaped notification when a fight concludes. */
export function CombatEndBanner({ summary, soundEnabled, onDismiss }: CombatEndBannerProps) {
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;
  const playedIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (playedIdRef.current !== summary.id) {
      playedIdRef.current = summary.id;
      if (summary.outcome === 'victory') playVictoryChime(soundEnabled, summary.boss);
    }
    const timer = window.setTimeout(() => onDismissRef.current(), 4200);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [summary.id]);

  const isWin = summary.outcome === 'victory';

  return (
    <div
      className={`combat-end-banner combat-end-banner--${summary.outcome}`}
      role="status"
      aria-live="polite"
      onClick={onDismiss}
      title="Click to dismiss"
    >
      <div className="combat-end-banner__glow" aria-hidden="true" />
      <div className="combat-end-banner__head">
        <span className="combat-end-banner__kicker">{isWin ? 'Encounter Cleared' : 'Disengaged'}</span>
        <strong className="combat-end-banner__title">{isWin ? 'Victory' : 'Escaped'}</strong>
      </div>
      {isWin && (
        <p className="combat-end-banner__meta">
          {summary.kills > 0 && (
            <span>
              {summary.kills} {summary.kills === 1 ? 'foe' : 'foes'} vanquished
            </span>
          )}
          {summary.spoils.length > 0 && <span>· {summary.spoils.slice(0, 3).join(' · ')}</span>}
        </p>
      )}
    </div>
  );
}
