import { useState } from 'react';
import { describeCard } from '../engine/cards';
import { cardOffer, isFlagged } from '../engine/deck';
import { shopsHere } from '../engine/shop';
import { money } from '../models/gear';
import { lockedCards, royalOf } from '../models/royals';
import { pipCardSrc } from '../data/cardIcons';
import { Wares } from './Wares';
import { DeckTableBody } from './DeckTable';
import {
  CARD_VALUES,
  SUITS,
  SUIT_LABELS,
  SUIT_MARKS,
  cardId,
  suitText,
  suitTotal,
} from '../models/cards';
import type { GameState, World } from '../models/types';

interface CardsPaneProps {
  world: World;
  state: GameState;
  fighting?: boolean;
  onCommand: (command: string) => void;
}

/** Tab 3 (Cards): split into Royal Cards (3-tier deck table) and Pip Cards (waiting + suit album). */
export function CardsPane({ world, state, fighting = false, onCommand }: CardsPaneProps) {
  const [subTab, setSubTab] = useState<'royals' | 'pips'>('royals');
  const { character } = state;
  const heldNumbers = (state.heldCards ?? []).filter((card) => !royalOf(card));
  const lockedCount = lockedCards(character).length;
  const scholar = shopsHere(world, state).find((keeper) => keeper.shop?.cards);

  return (
    <div className="character__pane cards-pane">
      <div className="cards-pane__bar">
        <div className="cards-pane__tabs" role="tablist" aria-label="Card sections">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'royals'}
            className={`cards-pane__tab${subTab === 'royals' ? ' is-active' : ''}`}
            onClick={() => setSubTab('royals')}
          >
            Royal Cards ({lockedCount}/3)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'pips'}
            className={`cards-pane__tab${subTab === 'pips' ? ' is-active' : ''}`}
            onClick={() => setSubTab('pips')}
          >
            Pip Cards ({character.cards.length}
            {heldNumbers.length > 0 ? ` · +${heldNumbers.length} waiting` : ''})
          </button>
        </div>
        <div className="deck__actions">
          <button type="button" onClick={() => onCommand('royals')}>
            Royal card guide
          </button>
        </div>
      </div>

      {subTab === 'royals' ? (
        <section className="etched-frame cards-pane__deck" aria-label="Royal Card Deck">
          <DeckTableBody state={state} fighting={fighting} onCommand={onCommand} />
        </section>
      ) : (
        <>
          <section className="etched-frame" aria-labelledby="held-numbers-title">
            <h3 id="held-numbers-title" className="etched-head">
              Waiting Pip Cards ({heldNumbers.length})
            </h3>
            <ul className="deck">
              {heldNumbers.length === 0 && <li className="muted">No pip cards waiting.</li>}
              {heldNumbers.map((card) => {
                const flagged = isFlagged(state, card);
                const art = pipCardSrc(card);
                return (
                  <li key={card} className="deck__card">
                    {art && <img className="deck__card-art" src={art} alt="" loading="lazy" />}
                    <div className="deck__card-text">
                      <strong>{card}</strong>
                      <span className="faint">{describeCard(card)}</span>
                    </div>
                    <div className="deck__actions">
                      <button type="button" onClick={() => onCommand(`use ${card}`)}>
                        Use
                      </button>
                      <button
                        type="button"
                        aria-pressed={flagged}
                        className={flagged ? 'is-active' : ''}
                        onClick={() => onCommand(`${flagged ? 'unflag' : 'flag'} ${card}`)}
                      >
                        {flagged ? 'Flagged' : 'Flag'}
                      </button>
                      {scholar && (
                        <button type="button" disabled={flagged} onClick={() => onCommand(`sell ${card}`)}>
                          Sell for {money(cardOffer(card))}
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {scholar && <Wares world={world} state={state} keeper={scholar} onCommand={onCommand} />}

          <section className="etched-frame" aria-labelledby="album-title">
            <h3 id="album-title" className="etched-head">
              Active Pip Cards ({character.cards.length})
            </h3>
            <table className="album">
              <tbody>
                {SUITS.map((suit) => (
                  <tr key={suit}>
                    <th scope="row">
                      {SUIT_MARKS[suit]} {SUIT_LABELS[suit]}
                    </th>
                    {CARD_VALUES.map((value) => {
                      const id = cardId(value, suit);
                      const held = character.cards.includes(id);
                      return (
                        <td
                          key={value}
                          className={held ? 'album__cell is-held' : 'album__cell'}
                          title={`${id}${held ? ' — in use' : ''}`}
                        >
                          <img className="album__art" src={pipCardSrc(id)} alt="" loading="lazy" />
                          <span className="album__value" aria-hidden="true">
                            {value}
                          </span>
                          {held && <span className="visually-hidden"> held</span>}
                        </td>
                      );
                    })}
                    <td className="album__total">{suitText(suit, suitTotal(character, suit))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
}
