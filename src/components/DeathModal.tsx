import { useEffect, useRef } from 'react';
import { playDeathChord } from '../app/sound';

export interface DeathNotice {
  cause: string;
  corpseRoom?: string;
  wakeRoom: string;
}

interface DeathModalProps {
  notice: DeathNotice;
  soundEnabled: boolean;
  onRise: () => void;
}

/** Definitive, atmospheric death overlay when the player falls in battle. */
export function DeathModal({ notice, soundEnabled, onRise }: DeathModalProps) {
  const onRiseRef = useRef(onRise);
  onRiseRef.current = onRise;

  useEffect(() => {
    playDeathChord(soundEnabled);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter') onRiseRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="death-backdrop" role="dialog" aria-modal="true" aria-labelledby="death-modal-title">
      <img className="death-backdrop__art" src="/images/ui/death.webp?v=3" alt="" aria-hidden="true" />
      <div className="death-card">
        <p className="death-card__kicker">Defeated</p>
        <h2 id="death-modal-title" className="death-card__title">
          You Have Fallen
        </h2>
        <p className="death-card__cause">{notice.cause}</p>

        <div className="death-card__details">
          <div className="death-card__row">
            <span className="death-card__label">Awakened</span>
            <span className="death-card__val">{notice.wakeRoom} (1 HP)</span>
          </div>
          <div className="death-card__row">
            <span className="death-card__label">Gear &amp; Corpse</span>
            <span className="death-card__val">
              {notice.corpseRoom
                ? `Unworn gear lies with your corpse in ${notice.corpseRoom}`
                : 'Beginner area — all belongings kept'}
            </span>
          </div>
        </div>

        <div className="death-card__actions">
          <button type="button" className="death-card__primary" onClick={onRise}>
            Rise &amp; Recover
          </button>
        </div>
      </div>
    </div>
  );
}
