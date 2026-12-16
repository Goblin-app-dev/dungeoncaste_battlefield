import type { CSSProperties } from 'react';
import { useMirrored } from '../app/layout';
import { Portrait } from './Portrait';

type MobRank = 'training' | 'normal' | 'mini-boss' | 'boss';

interface VersusProps {
  party: { name: string; portrait: string }[];
  mobs: { id: string; name: string; rank?: MobRank }[];
}

/** Whose medallion it is: the player, a friend, a plain foe, or a foe worth a hero's frame. */
type Role = 'player' | 'ally' | 'foe' | 'elite';

/** The game names its monsters with an article; a nameplate reads better without one. */
const plate = (name: string) => name.replace(/^(?:an?|the)\s+/i, '');

const roleOf = (side: 'party' | 'mobs', index: number, rank?: MobRank): Role =>
  side === 'party' ? (index === 0 ? 'player' : 'ally') : rank === 'boss' || rank === 'mini-boss' ? 'elite' : 'foe';

function Combatant({
  of,
  id,
  name,
  role,
  index,
}: {
  of: 'mobs' | 'people';
  id: string;
  name: string;
  role: Role;
  index: number;
}) {
  return (
    <li className={`versus__one versus__one--${role}`} style={{ '--versus-index': index } as CSSProperties}>
      <span className={`versus__medallion versus__medallion--${role}`}>
        <Portrait of={of} id={id} name={name} />
      </span>
      <span className="versus__name">{plate(name)}</span>
    </li>
  );
}

/** The two sides, large over the room picture, for the beat before the grid comes up. */
export function Versus({ party, mobs }: VersusProps) {
  const mirrored = useMirrored();
  const side = (of: 'people' | 'mobs', each: { id: string; name: string; rank?: MobRank }[], kind: 'party' | 'mobs') => (
    <ul
      className={`versus__side versus__side--${kind}`}
      data-count={each.length > 2 ? 'many' : each.length === 2 ? 'two' : 'one'}
    >
      {each.map((one, index) => (
        <Combatant
          key={one.name + one.id}
          of={of}
          id={one.id}
          name={one.name}
          role={roleOf(kind, index, one.rank)}
          index={index}
        />
      ))}
    </ul>
  );
  return (
    <div className="versus" role="status">
      <p className="versus__title">
        <span>Combat initiated</span>
      </p>
      <div className={mirrored ? 'versus__row versus__row--mirrored' : 'versus__row'}>
        {side('people', party.map((one) => ({ id: one.portrait, name: one.name })), 'party')}
        <strong className="versus__vs" aria-hidden="true">
          V.S.
        </strong>
        {side('mobs', mobs, 'mobs')}
      </div>
    </div>
  );
}
