import { known } from '../engine/lore';
import { rarityClass } from '../engine/gearGen';
import { gearText } from '../engine/describe';
import { gearPreview } from '../engine/gearStats';
import { callIt, numberOf } from '../engine/itemNames';
import { goodsText, identifyFee, shopsHere } from '../engine/shop';
import { hiding } from '../engine/lore';
import { money } from '../models/gear';
import { buyPrice, sellPrice, wearTrouble, placesFor } from '../models/gear';
import type { GameState, ItemDefinition, World } from '../models/types';
import { Coins } from './Coins';
import { Dialog } from './Dialog';
import { ItemIcon } from './Icons';

interface ItemCardProps {
  world: World;
  state: GameState;
  item: ItemDefinition;
  /** Without it, the card only tells. */
  onCommand?: (command: string) => void;
  onClose: () => void;
}

/** Everything about one thing, and what putting it on or off would do to your numbers. */
export function ItemCard({ world, state, item, onCommand, onClose }: ItemCardProps) {
  const { character } = state;
  const place = placesFor(item)[0];
  const worn = placesFor(item).some((slot) => character.equipment[slot] === item.id);
  const inPlace = place ? world.items[character.equipment[place] ?? ''] : undefined;
  const carried = character.inventory.some((entry) => entry.itemId === item.id);
  const trouble = item.slot ? wearTrouble(character, item) : undefined;
  const rows = item.slot && !trouble ? gearPreview(world, state, worn ? [item.slot] : [item]) : [];
  const goods = goodsText(item);
  const does = item.slot ? gearText(known(item)) : goods;

  return (
    <Dialog className="item-card" labelledBy="item-card-title" onClose={onClose}>
      <div className="item-card__head">
        <ItemIcon item={item} size={44} className="item-card__icon" />
        <h2 id="item-card-title" className={rarityClass(item)}>{known(item).name}{numberOf(world, state.character, item)}</h2>
        <div className="win-controls look-card__controls" role="group" aria-label="Item dialog controls">
          <button type="button" className="win-btn win-btn--close" title="Close" aria-label="Close item details" onClick={onClose}>
            ×
          </button>
        </div>
      </div>
      <p>{item.description}</p>
      {does && (
        <ul className="item-card__does">
          {does.split(', ').map((each) => (
            <li key={each}>{each}</li>
          ))}
        </ul>
      )}
      {sellPrice(item) > 0 && (
        <p className="muted">
          A shop gives <Coins amount={sellPrice(item)} />
          {item.slot && (
            <>
              {' '}
              and asks <Coins amount={buyPrice(item)} />
            </>
          )}
          .
        </p>
      )}
      {trouble && <p className="item-card__trouble">{trouble}</p>}
      {item.slot && !trouble && (
        <>
          <h3>
            {worn ? 'If you take it off' : inPlace ? `In place of ${inPlace.name}` : 'If you use it'}
          </h3>
          {rows.length === 0 ? (
            <p className="muted">None of your numbers change.</p>
          ) : (
            <table className="changes">
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>
                      {row.from} → {row.to}
                    </td>
                    <td className={row.better ? 'is-better' : 'is-worse'}>{row.by}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
      <div className="dialog__actions">
        {onCommand && carried && hiding(world, character, item) && shopsHere(world, state).length > 0 && (
          <button type="button" onClick={() => onCommand(`identify ${callIt(world, state.character, item)}`)}>
            Identify ({money(identifyFee(state, item))})
          </button>
        )}
        {onCommand && item.slot && carried && !trouble && (
          <button
            type="button"
            className="is-primary"
            onClick={() => {
              onCommand(`${worn ? 'remove' : 'wear'} ${item.name.toLowerCase()}`);
              onClose();
            }}
          >
            {worn ? 'Take off' : item.slot === 'weapon' ? 'Wield' : 'Wear'}
          </button>
        )}
        <button type="button" autoFocus onClick={onClose}>
          Close
        </button>
      </div>
    </Dialog>
  );
}
