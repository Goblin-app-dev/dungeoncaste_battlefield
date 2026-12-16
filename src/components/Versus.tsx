import { useMirrored } from '../app/layout';
import { Portrait } from './Portrait';

interface VersusProps {
  party: { name: string; portrait: string }[];
  mobs: { id: string; name: string }[];
}

/** The two sides, large over the room picture, for the beat before the grid comes up. */
export function Versus({ party, mobs }: VersusProps) {
  const side = (of: 'people' | 'mobs', each: { id: string; name: string }[]) => (
    <ul className="versus__side">
      {each.map((one) => (
        <li key={one.name + one.id} className="versus__one">
          <Portrait of={of} id={one.id} name={one.name} />
          <span>{one.name}</span>
        </li>
      ))}
    </ul>
  );
  const mirrored = useMirrored();
  return (
    <div className="versus" role="status">
      <p className="versus__title">Combat initiated</p>
      <div className={mirrored ? 'versus__row versus__row--mirrored' : 'versus__row'}>
        {side('people', party.map((one) => ({ id: one.portrait, name: one.name })))}
        <strong className="versus__vs">V.S.</strong>
        {side('mobs', mobs)}
      </div>
    </div>
  );
}
