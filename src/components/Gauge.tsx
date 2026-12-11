import { useEffect, useRef, useState } from 'react';

interface GaugeProps {
  value: number;
  max: number;
  /** Progress the system tracks, as opposed to flesh and blood. */
  signal?: boolean;
  /** Explicit 3-way HUD gauge kind: 'hp' (>50% green / 25-50% yellow / <25% red), 'sp' (blue), 'xp' (gold). */
  kind?: 'hp' | 'sp' | 'xp';
}

/** A bar only; the number always sits beside it as text. */
export function Gauge({ value, max, signal, kind }: GaugeProps) {
  const resolvedKind = kind ?? (signal ? 'sp' : 'hp');
  const isHp = resolvedKind === 'hp';
  const share = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const [trail, setTrail] = useState(share);
  const prev = useRef(share);

  useEffect(() => {
    if (!isHp) {
      prev.current = share;
      setTrail(share);
      return;
    }
    if (share < prev.current) {
      setTrail(prev.current);
      const timer = window.setTimeout(() => setTrail(share), 220);
      prev.current = share;
      return () => window.clearTimeout(timer);
    }
    prev.current = share;
    setTrail(share);
  }, [share, isHp]);

  const tone =
    resolvedKind === 'sp'
      ? ' gauge--signal'
      : resolvedKind === 'xp'
        ? ' gauge--xp'
        : share < 0.25
          ? ' gauge--low'
          : share <= 0.5
            ? ' gauge--caution'
            : '';
  return (
    <span className={`gauge${tone}`} aria-hidden="true">
      {isHp && trail > share && <span className="gauge__trail" style={{ width: `${trail * 100}%` }} />}
      <span className="gauge__fill" style={{ width: `${share * 100}%` }} />
    </span>
  );
}
