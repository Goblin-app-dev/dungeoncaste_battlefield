import { useEffect, useState } from 'react';
import type { BattlefieldState } from '@/models/types';

/** Just longer than a piece's glide, so each square is seen to be landed on. */
const STEP_MS = 340;

type Spots = Record<string, { col: number; row: number }>;

const spotsOf = (bf: BattlefieldState): Spots =>
  Object.fromEntries(Object.values(bf.units).map((unit) => [unit.id, { col: unit.col, row: unit.row }]));

/**
 * Where to draw each monster: it walks to where it really is one square at a time,
 * instead of crossing the whole distance in one glide. Only the picture lags; the
 * rules always go by the real square.
 */
export function useStepped(bf: BattlefieldState | undefined, on: boolean): Spots {
  const [shown, setShown] = useState<Spots>(() => (bf ? spotsOf(bf) : {}));
  const real = bf ? spotsOf(bf) : {};
  const want = JSON.stringify(real);

  useEffect(() => {
    const goal = JSON.parse(want) as Spots;
    const step = (from: Spots): Spots =>
      Object.fromEntries(
        Object.entries(goal).map(([id, to]) => {
          const at = from[id];
          if (!on || !at || bf?.units[id]?.side !== 'monster') return [id, to];
          return [id, { col: at.col + Math.sign(to.col - at.col), row: at.row + Math.sign(to.row - at.row) }];
        }),
      );
    setShown(step);
    const timer = setInterval(() => {
      setShown((from) => (JSON.stringify(from) === want ? from : step(from)));
    }, STEP_MS);
    return () => clearInterval(timer);
    // `bf` is read only for each unit's side, which never changes.
  }, [want, on]);

  return shown;
}
