import { useMemo, useState } from 'react';
import { isFlagged } from '../engine/deck';
import { GLOSSARY } from '../models/glossary';
import { COMBINATIONS, ROLE_LABELS, ROYALS, searchCombinations } from '../models/royals';
import type { GameState } from '../models/types';
import { cardFace } from './CardPopup';
import { Dialog } from './Dialog';
import { Terms } from './Terms';

interface RoyalHelpProps {
  state: GameState;
  onCommand: (command: string) => void;
  onClose: () => void;
}

const PAGE = 30;

/** Every set of one king, one queen and one jack, what it awakens, and the skills it brings. */
export function RoyalHelp({ state, onCommand, onClose }: RoyalHelpProps) {
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE);
  const found = useMemo(() => searchCombinations(query), [query]);

  return (
    <Dialog className="royal-help" labelledBy="royal-help-title" onClose={onClose}>
      <header>
        <h2 id="royal-help-title">Royal cards</h2>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </header>
      <p className="muted">
        Slot and lock one king, one queen and one jack, of any suits, to use their skills in a fight. A card that is not
        locked does nothing. Skills that heal, shield or Bolster can be used on a friend in your group.
        The first skill of each card is always on. From level 5 each card also takes one of two Aspects, the indented
        lines, chosen on the Cards tab. The king and queen choose the Arcana, and any jack completes it. Skills and
        Arcana from level 25 up do not work yet.
      </p>
      <p className="muted">
        Point at an underlined word, or tap it, to see what it means. Percentages that add to your damage are
        added together, and a critical hit then doubles the whole. Those that lower the damage you take each take
        their share of what is left. A queen or jack locked in alone makes its skills a little stronger.
      </p>
      <details>
        <summary>What every word means</summary>
        <dl className="glossary">
          {GLOSSARY.map((term) => (
            <div key={term.name}>
              <dt>{term.name}</dt>
              <dd>
                {term.text}
                {term.later && ' Not in the game yet.'}
              </dd>
            </div>
          ))}
        </dl>
      </details>
      <h3>Flag the cards you are looking for</h3>
      <p className="faint hint">A flagged card cannot be dropped or sold.</p>
      <div className="royal-help__flags">
        {ROYALS.map((card) => {
          const flagged = isFlagged(state, card.id);
          return (
            <button
              key={card.id}
              type="button"
              aria-pressed={flagged}
              aria-label={`Flag the ${card.title}`}
              className={flagged ? 'is-active' : ''}
              onClick={() => onCommand(`${flagged ? 'unflag' : 'flag'} ${card.id}`)}
            >
              {cardFace(card.id)}
            </button>
          );
        })}
      </div>
      <label>
        Search cards, Arcana, skills and effects
        <input
          type="search"
          value={query}
          placeholder="king of spades, burn"
          onChange={(event) => {
            setQuery(event.target.value);
            setShown(PAGE);
          }}
        />
      </label>
      <p className="muted" aria-live="polite">
        {found.length} of {COMBINATIONS.length} combinations
      </p>
      <div className="royal-help__list">
        {found.slice(0, shown).map(({ cards, arcana }) => (
          <details key={cards.map((card) => card.id).join()}>
            <summary>
              {cards.map((card) => card.title).join(', ')}
              <span className="muted">{arcana.title}</span>
            </summary>
            <ul>
              <li>
                <Terms text={`Aura, level 25, not working yet: ${arcana.aura}`} />
              </li>
              <li>
                <Terms text={`Catalyst, level 25, not working yet: ${arcana.catalyst}`} />
              </li>
              <li>
                {arcana.finisher.name}, level 40, not working yet: <Terms text={arcana.finisher.text} />
              </li>
            </ul>
            {cards.map((card) => (
              <div key={card.id}>
                <h4>
                  {card.title}, {ROLE_LABELS[card.role].toLowerCase()}
                </h4>
                <ul>
                  {card.skills.map((skill) => (
                    <li key={skill.name}>
                      <strong>{skill.name}</strong>, level {skill.level}
                      {skill.later && ', not working yet'}: <Terms text={skill.text} />
                      {skill.upgrades.map((text) => (
                        <p key={text} className="faint">
                          <Terms text={text} />
                        </p>
                      ))}
                      {skill.evolution && (
                        <p className="faint">
                          Level 42 and up, not working yet. <Terms text={skill.evolution} />
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </details>
        ))}
        {found.length > shown && (
          <button type="button" onClick={() => setShown(shown + PAGE)}>
            Show more
          </button>
        )}
      </div>
    </Dialog>
  );
}
