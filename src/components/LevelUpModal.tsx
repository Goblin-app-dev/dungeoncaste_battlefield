import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { playTrumpetFanfare } from '../app/sound';
import { xpForLevel } from '../models/progression';
import { LEVEL_MOST, POINTS_PER_LEVEL } from '../models/stats';

export interface LevelUpCelebration {
  fromLevel: number;
  toLevel: number;
  fromXp: number;
  toXp: number;
}

interface LevelUpModalProps {
  celebration: LevelUpCelebration;
  soundEnabled: boolean;
  onClose: () => void;
  onSpendPoints: () => void;
}

const MOTE_COUNT = 26;
const MOTE_TONES = ['gold', 'xp', 'chalk', 'aid'] as const;

interface LightMote {
  id: number;
  left: number;
  delay: number;
  duration: number;
  drift: number;
  tone: (typeof MOTE_TONES)[number];
  size: number;
}

function makeMotes(seed: number): LightMote[] {
  const motes: LightMote[] = [];
  for (let i = 0; i < MOTE_COUNT; i += 1) {
    const h = (i * 37 + seed * 97) % 100;
    const h2 = (i * 53 + seed * 41) % 100;
    motes.push({
      id: i,
      left: 6 + ((i * 29 + seed * 13) % 88),
      delay: (h % 24) * 26,
      duration: 1500 + (h2 % 40) * 25,
      drift: ((h % 19) - 9) * 4,
      tone: MOTE_TONES[(i + seed) % MOTE_TONES.length]!,
      size: 3 + (h % 4),
    });
  }
  return motes;
}

function pctInLevel(level: number, xp: number): number {
  if (level >= LEVEL_MOST) return 100;
  const floor = xpForLevel(level);
  const span = Math.max(1, xpForLevel(level + 1) - floor);
  return Math.max(0, Math.min(100, ((xp - floor) / span) * 100));
}

export function LevelUpModal({ celebration, soundEnabled, onClose, onSpendPoints }: LevelUpModalProps) {
  const { fromLevel, toLevel, fromXp, toXp } = celebration;
  const totalGained = Math.max(1, toLevel - fromLevel);
  const statGained = totalGained * POINTS_PER_LEVEL;

  const [displayLevel, setDisplayLevel] = useState(fromLevel);
  const [fillPct, setFillPct] = useState(() => pctInLevel(fromLevel, fromXp));
  const [fillMs, setFillMs] = useState(0);
  const [burst, setBurst] = useState(0);
  const [announced, setAnnounced] = useState(false);
  const [done, setDone] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const skippedRef = useRef(false);

  const motes = useMemo(() => (burst > 0 ? makeMotes(burst) : []), [burst]);

  useEffect(() => {
    skippedRef.current = false;
    const timers: number[] = [];
    const after = (ms: number, fn: () => void) => {
      const id = window.setTimeout(() => {
        if (!skippedRef.current) fn();
      }, ms);
      timers.push(id);
    };

    const runCycle = (level: number, idx: number, startPct: number) => {
      setDisplayLevel(level);
      setStepIndex(idx);
      setAnnounced(false);
      setFillMs(0);
      setFillPct(startPct);

      // Smooth, unhurried XP bar fill to 100%.
      after(90, () => {
        setFillMs(1100);
        setFillPct(100);
      });

      // Announce level up with modern harmonic chime & rising light motes.
      after(1220, () => {
        const nextLevel = level + 1;
        setDisplayLevel(nextLevel);
        setAnnounced(true);
        setBurst((b) => b + 1);
        playTrumpetFanfare(soundEnabled);
      });

      // Hold cleanly, then cycle next level or settle final remainder.
      after(2780, () => {
        const nextLevel = level + 1;
        if (nextLevel < toLevel) {
          runCycle(nextLevel, idx + 1, 0);
        } else {
          const finalPct = pctInLevel(toLevel, toXp);
          setFillMs(0);
          setFillPct(0);
          after(60, () => {
            setFillMs(850);
            setFillPct(finalPct);
          });
          after(950, () => {
            setDone(true);
          });
        }
      });
    };

    runCycle(fromLevel, 1, pctInLevel(fromLevel, fromXp));

    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, [fromLevel, toLevel, fromXp, toXp, soundEnabled]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && done) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, onClose]);

  const handleSkip = () => {
    skippedRef.current = true;
    setDisplayLevel(toLevel);
    setStepIndex(totalGained);
    setAnnounced(true);
    setFillMs(400);
    setFillPct(pctInLevel(toLevel, toXp));
    setBurst((b) => b + 1);
    setDone(true);
  };

  const floor = xpForLevel(displayLevel);
  const nextNeed = displayLevel >= LEVEL_MOST ? 1 : Math.max(1, xpForLevel(displayLevel + 1) - floor);
  const shownXp = done
    ? Math.max(0, toXp - floor)
    : announced
      ? nextNeed
      : Math.round((fillPct / 100) * nextNeed);

  const ringCirc = 2 * Math.PI * 38;
  const ringOffset = ringCirc * (1 - fillPct / 100);

  return (
    <div className="modal-backdrop modal-backdrop--levelup" role="dialog" aria-modal="true" aria-labelledby="levelup-title">
      <div className={`levelup-card${announced ? ' is-celebrating' : ''}`}>
        <div className="levelup-card__aura" aria-hidden="true" />

        {burst > 0 && (
          <div key={burst} className="levelup-motes" aria-hidden="true">
            {motes.map((mote) => (
              <span
                key={mote.id}
                className={`levelup-mote levelup-mote--${mote.tone}`}
                style={
                  {
                    left: `${mote.left}%`,
                    width: `${mote.size}px`,
                    height: `${mote.size}px`,
                    animationDelay: `${mote.delay}ms`,
                    animationDuration: `${mote.duration}ms`,
                    '--drift': `${mote.drift}px`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}

        <div className="levelup-card__crest" aria-hidden="true">
          <svg className="levelup-card__ring" viewBox="0 0 88 88">
            <circle cx="44" cy="44" r="38" className="levelup-card__ring-bg" />
            <circle
              cx="44"
              cy="44"
              r="38"
              className="levelup-card__ring-fill"
              style={{
                strokeDasharray: ringCirc,
                strokeDashoffset: ringOffset,
                transitionDuration: `${fillMs}ms`,
              }}
            />
          </svg>
          <span className={`levelup-card__level-num${announced ? ' is-pop' : ''}`} key={displayLevel}>
            {displayLevel}
          </span>
        </div>

        <p className="levelup-card__kicker">
          {totalGained > 1
            ? `Ascension · ${Math.min(stepIndex, totalGained)} of ${totalGained}`
            : 'Level Reached'}
        </p>

        <h2 id="levelup-title" className={`levelup-card__title${announced ? ' is-pop' : ''}`} key={`t-${displayLevel}-${announced}`}>
          {announced ? 'Congratulations, you leveled!' : 'Experience Rising…'}
        </h2>

        <p className="levelup-card__sub">
          {announced
            ? `You attained Level ${displayLevel}.`
            : `Advancing toward Level ${displayLevel + 1}…`}
        </p>

        <div className="levelup-xp">
          <div className="levelup-xp__labels">
            <span>Level {displayLevel}</span>
            <span>
              {shownXp} / {nextNeed} XP
            </span>
          </div>
          <div className="levelup-xp__track">
            <div
              className="levelup-xp__fill"
              style={{
                width: `${fillPct}%`,
                transitionDuration: `${fillMs}ms`,
              }}
            />
          </div>
        </div>

        <div className={`levelup-rewards${announced ? ' is-shown' : ''}`}>
          <span className="levelup-reward">HP Restored</span>
          <span className="levelup-reward">+{statGained} Stat {statGained === 1 ? 'Pt' : 'Pts'}</span>
          <span className="levelup-reward">+{totalGained} Skill {totalGained === 1 ? 'Pt' : 'Pts'}</span>
        </div>

        <div className="levelup-card__actions">
          {!done ? (
            <button type="button" className="levelup-card__skip" onClick={handleSkip}>
              Skip
            </button>
          ) : (
            <>
              <button
                type="button"
                className="levelup-card__primary"
                onClick={() => {
                  onClose();
                  onSpendPoints();
                }}
              >
                Spend Points
              </button>
              <button type="button" className="levelup-card__secondary" onClick={onClose}>
                Continue
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
