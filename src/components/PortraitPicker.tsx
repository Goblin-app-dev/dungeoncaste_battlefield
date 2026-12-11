import { PORTRAITS } from '../data/portraits';
import { Portrait } from './Portrait';

interface PortraitPickerProps {
  value: string;
  onChange: (id: string) => void;
}

export function PortraitPicker({ value, onChange }: PortraitPickerProps) {
  return (
    <fieldset className="picker">
      <legend>Portrait</legend>
      <div className="picker__faces">
        {PORTRAITS.map((each) => (
          <label key={each.id} className="picker__face">
            <input
              type="radio"
              name="portrait"
              className="visually-hidden"
              value={each.id}
              checked={each.id === value}
              onChange={() => onChange(each.id)}
            />
            <Portrait of="people" id={each.id} name={each.label} />
            <span>{each.label}</span>
          </label>
        ))}
        <button type="button" className="picker__upload" disabled>
          Upload your own
          <span>Coming later</span>
        </button>
      </div>
    </fieldset>
  );
}

/** A different face is offered first each time, so that not everybody has the same one. */
export function anyPortrait(): string {
  return PORTRAITS[Math.floor(Math.random() * PORTRAITS.length)]!.id;
}
