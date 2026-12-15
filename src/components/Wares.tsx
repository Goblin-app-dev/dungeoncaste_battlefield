import { known } from '../engine/lore';
import { useState, type DragEvent } from 'react';
import { describeCard } from '../engine/cards';
import { TRADE_CARDS, cardPrice, ownsCard, scholarStock, tradeCards, tradeFee } from '../engine/deck';
import { gearText } from '../engine/describe';
import { goodsText, keeperBuys, purse, sellable, shopStock } from '../engine/shop';
import { NUMBER_CARDS } from '../models/cards';
import { buyPrice, money, sellPrice, wearTrouble } from '../models/gear';
import { Coins } from './Coins';
import { ItemIcon, toneForItem } from './Icons';
import { isGearUpgrade } from './InventoryPane';
import { callIt, itemLabels } from '../engine/itemNames';
import { ItemCard } from './ItemCard';
import { ItemTooltip, type HoverItem } from './ItemTooltip';
import type { GameObject, GameState, ItemDefinition, World } from '../models/types';

interface WaresProps {
  world: World;
  state: GameState;
  keeper: GameObject;
  onCommand: (command: string) => void;
}

/** Five cards nobody needs, for the one you want. */
function CardTrade({ state, onCommand }: Pick<WaresProps, 'state' | 'onCommand'>) {
  const wanted = NUMBER_CARDS.filter((card) => !ownsCard(state, card));
  const [chosen, setChosen] = useState('');
  const card = wanted.includes(chosen) ? chosen : wanted[0];
  if (!card) return null;
  const given = tradeCards(state, card);
  const enough = given.length >= TRADE_CARDS;
  return (
    <div className="trade-card-box">
      <h3>Trade for the card you want</h3>
      <div className="card-trade">
        <select aria-label="Card you want" value={card} onChange={(event) => setChosen(event.target.value)}>
          {wanted.map((each) => (
            <option key={each} value={each}>
              {each} ({describeCard(each)})
            </option>
          ))}
        </select>
        <button type="button" disabled={!enough || purse(state) < tradeFee(card)} onClick={() => onCommand(`trade for ${card}`)}>
          Trade for <Coins amount={tradeFee(card)} />
        </button>
      </div>
      <p className="faint hint">
        {enough
          ? `You would give up: ${given.join(', ')}. Flag a card to keep it.`
          : `It takes ${TRADE_CARDS} unused number cards as high or higher. You have ${given.length}.`}
      </p>
    </div>
  );
}

/**
 * Simple, clean side-by-side drag-and-drop Shop Counter:
 * - Drag from Shop (left) -> Your Pack (right) to Buy
 * - Drag from Your Pack (right) -> Shop (left) to Sell
 * - Click any tile for quick Buy / Sell / Inspect action bar.
 */
export function Wares({ world, state, keeper, onCommand }: WaresProps) {
  const coins = purse(state);
  const cards = keeper.shop?.cards ? scholarStock(state) : [];
  const gear = shopStock(world, state, keeper);
  const own = sellable(world, state);
  const [selected, setSelected] = useState<{ side: 'shop' | 'pack'; item: ItemDefinition } | null>(null);
  const [shown, setShown] = useState<string | null>(null);
  const [hoverItem, setHoverItem] = useState<HoverItem | null>(null);
  const [dropZone, setDropZone] = useState<'shop' | 'pack' | null>(null);
  const [dragging, setDragging] = useState<{ side: 'shop' | 'pack'; item: ItemDefinition } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const shownItem = shown ? world.items[shown] : undefined;

  const canDropOn = (zone: 'shop' | 'pack'): boolean => {
    if (!dragging) return true;
    if (zone === 'shop') return dragging.side === 'pack' && keeperBuys(world, keeper, dragging.item);
    return dragging.side === 'shop' && coins >= buyPrice(dragging.item);
  };

  const onDragStart = (side: 'shop' | 'pack', item: ItemDefinition) => (event: DragEvent<HTMLButtonElement>) => {
    setHoverItem(null);
    setNotice(null);
    setDragging({ side, item });
    event.dataTransfer.setData(
      'application/x-dc-shop',
      JSON.stringify({ side, id: item.id, name: side === 'pack' ? callIt(world, state.character, item) : item.name }),
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  const allowDrop = (zone: 'shop' | 'pack') => (event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    const ok = canDropOn(zone);
    event.dataTransfer.dropEffect = ok ? 'move' : 'none';
    if (dropZone !== zone) setDropZone(zone);
  };

  const handleDrop = (target: 'shop' | 'pack') => (event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    setDropZone(null);
    const dragged = dragging;
    setDragging(null);
    const raw = event.dataTransfer.getData('application/x-dc-shop');
    if (!raw) return;
    try {
      const data = JSON.parse(raw) as { side: 'shop' | 'pack'; id?: string; name: string };
      const item = (data.id ? world.items[data.id] : undefined) ?? dragged?.item;
      if (data.side === 'shop' && target === 'pack') {
        if (item && coins < buyPrice(item)) {
          setNotice(`You need ${money(buyPrice(item))} to buy ${known(item).name}.`);
          return;
        }
        setNotice(null);
        onCommand(`buy ${data.name.toLowerCase()}`);
        setSelected(null);
      } else if (data.side === 'pack' && target === 'shop') {
        if (item && !keeperBuys(world, keeper, item)) {
          setNotice(`${keeper.name} will not buy ${known(item).name}.`);
          return;
        }
        setNotice(null);
        onCommand(`sell ${data.name.toLowerCase()}`);
        setSelected(null);
      }
    } catch {
      // Ignore malformed drops.
    }
  };

  return (
    <div className="exchange">
      <div className="exchange__head">
        <span className="exchange__tip">Drag items between panes to Buy or Sell, or click an item below.</span>
        <span className="exchange__purse">
          Purse: <Coins amount={coins} />
        </span>
      </div>
      {notice && (
        <p className="exchange__notice" role="alert">
          {notice}
        </p>
      )}

      {/* Scholar cards (when visiting the Scholar) */}
      {cards.length > 0 && (
        <div className="exchange__cards">
          <h3 className="etched-head">Cards for sale ({cards.length})</h3>
          <div className="exchange__card-grid">
            {cards.map((card) => (
              <button
                key={card}
                type="button"
                className="exchange__card-btn"
                disabled={coins < cardPrice(card)}
                title={describeCard(card)}
                onClick={() => onCommand(`buy ${card}`)}
              >
                <strong>{card}</strong>
                <span className="faint">{describeCard(card)}</span>
                <span className="exchange__price">
                  Buy · <Coins amount={cardPrice(card)} />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {keeper.shop?.cards && <CardTrade state={state} onCommand={onCommand} />}

      {/* Side-by-side Drag-and-Drop Shop Counter */}
      {(gear.length > 0 || own.length > 0 || !keeper.shop?.cards) && (
        <div className="exchange__cols">
          <section
            className={`exchange__pane${dropZone === 'shop' ? (canDropOn('shop') ? ' is-drop-over' : ' is-drop-rejected') : ''}`}
            aria-label={`${keeper.name} inventory`}
            onDragOver={allowDrop('shop')}
            onDragLeave={() => setDropZone((z) => (z === 'shop' ? null : z))}
            onDrop={handleDrop('shop')}
          >
            <header className="exchange__pane-head">
              <h3>{keeper.name}</h3>
              <span className="faint">
                {dropZone === 'shop'
                  ? canDropOn('shop')
                    ? 'Drop here to Sell'
                    : `${keeper.name} won't buy this`
                  : `${gear.length} items`}
              </span>
            </header>
            {gear.length === 0 ? (
              <p className="muted exchange__empty">Nothing in stock. Drag pack items here to sell.</p>
            ) : (
              <div className="exchange__grid">
                {gear.map((item) => {
                  const price = buyPrice(item);
                  const afford = coins >= price;
                  const upgrade = isGearUpgrade(world, state, item);
                  const tone = toneForItem(item);
                  const isSel = selected?.side === 'shop' && selected.item.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      draggable={afford}
                      className={[
                        'exchange__tile',
                        `item-tile--${tone}`,
                        !afford ? 'is-unaffordable' : '',
                        isSel ? 'is-selected' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      title={`${known(item).name} — ${money(price)}${wearTrouble(state.character, item) ? ' (above level)' : ''}\nDrag to Your Pack to buy, or click for options`}
                      onDragStart={onDragStart('shop', item)}
                      onDragEnd={() => {
                        setDropZone(null);
                        setDragging(null);
                      }}
                      onMouseEnter={(e) => setHoverItem({ item, x: e.clientX, y: e.clientY })}
                      onMouseMove={(e) => setHoverItem({ item, x: e.clientX, y: e.clientY })}
                      onMouseLeave={() => setHoverItem(null)}
                      onClick={() => setSelected(isSel ? null : { side: 'shop', item })}
                      onDoubleClick={() => {
                        if (afford) onCommand(`buy ${item.name.toLowerCase()}`);
                      }}
                    >
                      {upgrade && (
                        <span className="item-tile__up" title="Stat upgrade">
                          ▲
                        </span>
                      )}
                      <ItemIcon item={item} size={46} className="exchange__icon" />
                      <span className="exchange__name">{known(item).shortName}</span>
                      <span className="exchange__price">{money(price)}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          <section
            className={`exchange__pane${dropZone === 'pack' ? (canDropOn('pack') ? ' is-drop-over' : ' is-drop-rejected') : ''}`}
            aria-label="Your pack"
            onDragOver={allowDrop('pack')}
            onDragLeave={() => setDropZone((z) => (z === 'pack' ? null : z))}
            onDrop={handleDrop('pack')}
          >
            <header className="exchange__pane-head">
              <h3>Your Pack</h3>
              <span className="faint">
                {dropZone === 'pack'
                  ? canDropOn('pack')
                    ? 'Drop here to Buy'
                    : 'Not enough CR'
                  : `${own.length} items`}
              </span>
            </header>
            {own.length === 0 ? (
              <p className="muted exchange__empty">Drag items from {keeper.name} here to buy.</p>
            ) : (
              <div className="exchange__grid">
                {own.map((item) => {
                  const price = sellPrice(item);
                  const accepted = keeperBuys(world, keeper, item);
                  const tone = toneForItem(item);
                  const isSel = selected?.side === 'pack' && selected.item.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      draggable
                      className={`exchange__tile item-tile--${tone}${isSel ? ' is-selected' : ''}${!accepted ? ' is-unaccepted' : ''}`}
                      title={
                        accepted
                          ? `${known(item).name} — sell for ${money(price)}\nDrag to ${keeper.name} to sell, or click for options`
                          : `${known(item).name} — ${keeper.name} does not buy this item`
                      }
                      onDragStart={onDragStart('pack', item)}
                      onDragEnd={() => {
                        setDropZone(null);
                        setDragging(null);
                      }}
                      onMouseEnter={(e) => setHoverItem({ item, x: e.clientX, y: e.clientY })}
                      onMouseMove={(e) => setHoverItem({ item, x: e.clientX, y: e.clientY })}
                      onMouseLeave={() => setHoverItem(null)}
                      onClick={() => setSelected(isSel ? null : { side: 'pack', item })}
                      onDoubleClick={() => {
                        if (accepted) onCommand(`sell ${callIt(world, state.character, item)}`);
                        else setNotice(`${keeper.name} will not buy ${known(item).name}.`);
                      }}
                    >
                      <ItemIcon item={item} size={46} className="exchange__icon" />
                      <span className="exchange__name">{itemLabels(world, state.character).get(item.id) ?? known(item).shortName}</span>
                      <span className="exchange__price">{accepted ? money(price) : 'Not bought'}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Clean 1-click command bar for the currently selected tile */}
      {selected && (
        <div className="exchange__bar" role="region" aria-label="Selected item actions">
          <div className="exchange__bar-info">
            <ItemIcon item={selected.item} size={26} />
            <div>
              <strong>{known(selected.item).name}</strong>
              <span className="faint"> · {goodsText(selected.item) ?? gearText(known(selected.item))}</span>
            </div>
          </div>
          <div className="exchange__bar-actions">
            {selected.side === 'shop' ? (
              <button
                type="button"
                className="is-primary"
                disabled={coins < buyPrice(selected.item)}
                onClick={() => {
                  onCommand(`buy ${selected.item.name.toLowerCase()}`);
                  setSelected(null);
                }}
              >
                Buy for <Coins amount={buyPrice(selected.item)} />
              </button>
            ) : (
              <button
                type="button"
                className="is-primary"
                disabled={!keeperBuys(world, keeper, selected.item)}
                onClick={() => {
                  onCommand(`sell ${callIt(world, state.character, selected.item)}`);
                  setSelected(null);
                }}
              >
                {keeperBuys(world, keeper, selected.item) ? (
                  <>
                    Sell for <Coins amount={sellPrice(selected.item)} />
                  </>
                ) : (
                  'Not bought here'
                )}
              </button>
            )}
            <button type="button" onClick={() => setShown(selected.item.id)}>
              Inspect
            </button>
          </div>
        </div>
      )}

      {hoverItem && !shownItem && <ItemTooltip world={world} state={state} hover={hoverItem} />}
      {shownItem && <ItemCard world={world} state={state} item={shownItem} onCommand={onCommand} onClose={() => setShown(null)} />}
    </div>
  );
}
