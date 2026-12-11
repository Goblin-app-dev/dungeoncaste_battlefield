import cardPicture from '../assets/card.svg';
import { describeCard } from '../engine/cards';
import { SUIT_MARKS, suitOf } from '../models/cards';
import { royalOf } from '../models/royals';
import { Dialog } from './Dialog';

interface CardPopupProps {
  card: string;
  onClose: () => void;
  onUse: () => void;
}

/** The short face of a card: 7♠, K♥. */
export function cardFace(card: string): string {
  const value = card.split(' ')[0]!;
  return `${/^\d/.test(value) ? value : value[0]!.toUpperCase()}${SUIT_MARKS[suitOf(card)]}`;
}

/** Shows a card the moment it is won. Every card shares one picture for now. */
export function CardPopup({ card, onClose, onUse }: CardPopupProps) {
  return (
    <Dialog className="card-popup" labelledBy="card-popup-title" onClose={onClose}>
      <div className="card-popup__card" aria-hidden="true">
        <img src={cardPicture} alt="" />
        <span>{cardFace(card)}</span>
      </div>
      <h2 id="card-popup-title">{card}</h2>
      <p>{describeCard(card)}</p>
      <div className="dialog__actions">
        <button type="button" onClick={onClose}>
          Keep in deck
        </button>
        <button type="button" onClick={onUse}>
          {royalOf(card) ? 'Open the Deck table' : 'Use now'}
        </button>
      </div>
    </Dialog>
  );
}
