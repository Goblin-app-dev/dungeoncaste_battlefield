import {
  ATTRIBUTES,
  ATTRIBUTE_LABELS,
  ATTRIBUTE_USES,
  statEffect,
  statMost,
  statsLeft,
  type Stats,
} from '../models/stats';

interface StatPickerProps {
  value: Stats;
  onChange: (stats: Stats) => void;
}

/** Six stats and the same points for everyone. They begin even, so leaving them alone is a fair choice. */
export function StatPicker({ value, onChange }: StatPickerProps) {
  const left = statsLeft(value);
  return (
    <fieldset className="stats">
      <legend>Stats</legend>
      <p className="stats__left" role="status">
        {left > 0 ? `${left} ${left === 1 ? 'point' : 'points'} to spend` : 'Lower one to raise another. You get more points with every level.'}
      </p>
      {ATTRIBUTES.map((id) => {
        const score = value[id];
        const label = ATTRIBUTE_LABELS[id];
        return (
          <div key={id} className="stats__row" role="group" aria-label={label}>
            <div className="stats__what">
              <strong>{label}</strong>
              <span className="faint">{ATTRIBUTE_USES[id]}</span>
            </div>
            <span className="stats__effect">{statEffect(id, score)}</span>
            <button
              type="button"
              aria-label={`Lower ${label}`}
              disabled={score <= 0}
              onClick={() => onChange({ ...value, [id]: score - 1 })}
            >
              −
            </button>
            <output>{score}</output>
            <button
              type="button"
              aria-label={`Raise ${label}`}
              disabled={score >= statMost(1) || left === 0}
              onClick={() => onChange({ ...value, [id]: score + 1 })}
            >
              +
            </button>
          </div>
        );
      })}
    </fieldset>
  );
}
