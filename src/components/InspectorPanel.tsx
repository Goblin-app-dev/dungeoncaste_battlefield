import type { GameState, Requirement, World } from '../models/types';
import { inspectLocation, inspectWorld } from '../engine/inspector';
import { canRun } from '../engine/rules';
import { describeFirst } from '../engine/records';
import type { StoredRecords } from '../storage/records';

interface InspectorPanelProps {
  world: World;
  state: GameState;
  records: StoredRecords;
  onResetRecords: () => void;
  onPauseRecords: (paused: boolean) => void;
  onClose: () => void;
}

function describeRequirement(requirement: Requirement): string {
  const value = requirement.value === undefined ? '' : ` ${String(requirement.value)}`;
  switch (requirement.kind) {
    case 'skill':
      return `${requirement.id} ${requirement.op ?? '>='}${value}`;
    case 'attribute':
      return `${requirement.id} ${requirement.op ?? '>='}${value}`;
    case 'item':
      return `carry ${requirement.id}`;
    case 'flag':
      return `flag ${requirement.id}`;
    case 'objectState':
      return `${requirement.id} ${requirement.op ?? '=='}${value}`;
    case 'location':
      return `in ${requirement.id}`;
    case 'hp':
      return `hp ${requirement.op ?? '>='}${value}`;
    default:
      return requirement.kind;
  }
}

export function InspectorPanel({
  world,
  state,
  records,
  onResetRecords,
  onPauseRecords,
  onClose,
}: InspectorPanelProps) {
  const { firsts, largest } = records.book;
  const firstKeys = Object.keys(firsts);
  const mobName = (id: string) => world.mobs[id]?.name ?? id;
  const inspection = inspectLocation(world, state, state.locationId, (action, target) => {
    const result = canRun(world, state, action, target);
    return { available: result.ok, reasons: result.reason ? [result.reason] : [] };
  });
  const summary = inspectWorld(world);

  return (
    <aside className="inspector" aria-label="World inspector">
      <header className="inspector__header">
        <div>
          <p className="faint inspector__eyebrow">World inspector</p>
          <h2>{inspection.name}</h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close inspector">
          ✕
        </button>
      </header>

      <div className="inspector__stats">
        <span>{summary.locations} locations</span>
        <span>{summary.objects} objects</span>
        <span>{summary.items} items</span>
        <span>{summary.actions} actions</span>
        <span>{summary.keywords} keywords</span>
      </div>

      <section className="inspector__section">
        <h3>Records</h3>
        <p className="muted">
          {largest
            ? `Largest killed: ${mobName(largest.mobId)}, by ${largest.by}.`
            : 'Nothing killed yet.'}
        </p>
        <details>
          <summary>Firsts: {firstKeys.length}</summary>
          <ul>
            {firstKeys.map((key) => (
              <li key={key}>
                {describeFirst(world, key)}: {firsts[key]!.by}
              </li>
            ))}
          </ul>
        </details>
        <label>
          <input
            type="checkbox"
            checked={records.paused}
            onChange={(event) => onPauseRecords(event.target.checked)}
          />{' '}
          Testing: set no records
        </label>
        <p>
          <button type="button" onClick={onResetRecords} disabled={!largest && firstKeys.length === 0}>
            Reset records
          </button>
        </p>
      </section>

      {inspection.collisions.length > 0 && (
        <section className="inspector__section">
          <h3>Shared keywords</h3>
          <ul className="inspector__collisions">
            {inspection.collisions.slice(0, 12).map((collision) => (
              <li key={collision.keyword}>
                <code>{collision.keyword}</code>
                <span className="faint"> → {collision.ids.join(', ')}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="inspector__section">
        <h3>Entities here</h3>
        {inspection.entities.map((entity) => (
          <article key={entity.id} className="inspector__entity">
            <header>
              <strong>{entity.name}</strong>
              <span className="tag">{entity.kind}</span>
              {entity.hidden && <span className="tag">hidden</span>}
              {!entity.visible && <span className="tag">undiscovered</span>}
            </header>

            {entity.state && (
              <p className="inspector__state">
                {Object.entries(entity.state).map(([key, value]) => (
                  <span key={key} className="tag">
                    {key}: {String(value)}
                  </span>
                ))}
              </p>
            )}

            <p className="inspector__keywords">
              {entity.keywords.map((keyword) => (
                <code key={keyword}>{keyword}</code>
              ))}
            </p>

            {entity.missingActions.length > 0 && (
              <p className="inspector__warning">
                Missing actions: {entity.missingActions.join(', ')}
              </p>
            )}

            <ul className="inspector__actions">
              {entity.actions.map((action) => (
                <li key={action.id} className={action.available === false ? 'is-blocked' : ''}>
                  <span
                    className={`inspector__dot${
                      action.available === null
                        ? ' is-unknown'
                        : action.available
                          ? ' is-ok'
                          : ' is-blocked'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="inspector__action-name">{action.label}</span>
                  {action.check && (
                    <span className="faint">
                      {action.check.skill}, {action.check.difficulty}
                    </span>
                  )}
                  {action.requirements.length > 0 && (
                    <span className="faint">
                      needs {action.requirements.map(describeRequirement).join(', ')}
                    </span>
                  )}
                  {action.reasons.length > 0 && (
                    <span className="inspector__reason">{action.reasons[0]}</span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="inspector__section">
        <h3>World health</h3>
        <ul className="inspector__collisions">
          <li>
            Orphaned objects: <span className="faint">{summary.orphans.join(', ') || 'none'}</span>
          </li>
          <li>
            Unused actions: <span className="faint">{summary.unusedActions.join(', ') || 'none'}</span>
          </li>
        </ul>
      </section>
    </aside>
  );
}
