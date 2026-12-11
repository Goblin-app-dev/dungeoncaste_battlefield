import { useState } from 'react';
import { STAND_INS } from '../data/portraits';
import { kindOf } from '../engine/foes';

interface PortraitProps {
  /** The folder under public/images that it is kept in. */
  of: 'mobs' | 'people';
  id: string;
  name: string;
}

/** A face, or the nearest drawn one until it has its own, or the first letter of the name. The name is always given beside it as text. */
export function Portrait({ of, id: own, name }: PortraitProps) {
  const id = kindOf(own);
  const files = [`${of}/${id}`, STAND_INS[id]].filter(Boolean);
  const [missing, setMissing] = useState<string[]>([]);
  const file = files.find((each) => !missing.includes(each!));
  return (
    <span className="portrait" aria-hidden="true">
      {file ? (
        <img src={`/images/${file}.jpg`} alt="" onError={() => setMissing([...missing, file])} />
      ) : (
        name.replace(/^(?:an?|the) /i, '')[0]
      )}
    </span>
  );
}
