import { rarityClass } from '../engine/gearGen';
import { known } from '../engine/lore';
import { useState, type DragEvent } from 'react';
import { describeCard } from '../engine/cards';
import { cardOffer, cardPrice, scholarStock, sellableCards } from '../engine/deck';
import { gearText } from '../engine/describe';
import { goodsText, keeperBuys, purse, sellable, shopStock } from '../engine/shop';
import { buyPrice, money, sellPrice } from '../models/gear';
import { pipCardSrc } from '../data/cardIcons';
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

const SUIT_MARK: Record<string, string> = { clubs: '♣', spades: '♠', diamonds: '♦', hearts: '♥' };

/** A playing card as a token: its painted pip face, or its rank and suit for a royal. */
function CardToken({ card }: { card: string }) {
  const art = pipCardSrc(card);
  if (art) {
    return <img className="card-token card-token--art" src={art} alt="" loading="lazy" />;
  }
  const [rank, suit] = card.split(' of ') as [string, string];
  const mark = SUIT_MARK[suit] ?? '?';
  const face = /^\d+$/.test(rank) ? rank : rank[0]!.toUpperCase();
  return (
    <span className={`card-token card-token--${suit === 'hearts' || suit === 'diamonds' ? 'red' : 'black'}`} aria-hidden="true">
      <span className="card-token__rank">{face}</span>
      <span className="card-token__suit">{mark}</span>
    </span>
  );
}

/** The scholar's counter: what he has on the left, your cards on the right. He deals in cards and nothing else. */
function CardCounter({ state, keeper, onCommand }: Pick<WaresProps, 'state' | 'keeper' | 'onCommand'>) {
  const coins = purse(state);
  const stock = scholarStock(state);
  const own = sellableCards(state);
  return (
    <div className="exchange__cols">
      <section className="exchange__pane" aria-label={`${keeper.name} cards`}>
        <header className="exchange__pane-head">
          <h3>{keeper.name}</h3>
          <span className="faint">{stock.length} cards</span>
        </header>
        {stock.length === 0 ? (
          <p className="muted exchange__empty">Nothing left. Come back when you have grown.</p>
        ) : (
          <div className="exchange__grid">
            {stock.map((card) => (
              <button
                key={card}
                type="button"
                className={`exchange__tile${coins < cardPrice(card) ? ' is-unaffordable' : ''}`}
                disabled={coins < cardPrice(card)}
                title={`${card}: ${describeCard(card)}`}
                aria-label={`Buy ${card} for ${money(cardPrice(card))}`}
                onClick={() => onCommand(`buy ${card}`)}
              >
                <CardToken card={card} />
                <span className="exchange__name">{card}</span>
                <span className="exchange__price">{money(cardPrice(card))}</span>
              </button>
            ))}
          </div>
        )}
      </section>
      <section className="exchange__pane" aria-label="Your cards">
        <header className="exchange__pane-head">
          <h3>Your Cards</h3>
          <span className="faint">{own.length} to sell</span>
        </header>
        {own.length === 0 ? (
          <p className="muted exchange__empty">No spare cards. Flagged cards are never sold.</p>
        ) : (
          <div className="exchange__grid">
            {own.map((card, index) => (
              <button
                key={`${card}-${index}`}
                type="button"
                className="exchange__tile"
                title={`${card}: ${describeCard(card)}`}
                aria-label={`Sell ${card} for ${money(cardOffer(card))}`}
                onClick={() => onCommand(`sell ${card}`)}
              >
                <CardToken card={card} />
                <span className="exchange__name">{card}</span>
                <span className="exchange__price">Sell {money(cardOffer(card))}</span>
              </button>
            ))}
          </div>
        )}
      </section>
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
  const gear = shopStock(world, state, keeper);
  const own = sellable(world, state);
  const packLabels = itemLabels(world, state.character);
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

      {keeper.shop?.cards && <CardCounter state={state} keeper={keeper} onCommand={onCommand} />}

      {/* Side-by-side Drag-and-Drop Shop Counter */}
      {(gear.length > 0 || !keeper.shop?.cards) && (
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
                      aria-label={`${known(item).name} — ${money(price)}`}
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
                      <span className={`exchange__name ${rarityClass(item)}`}>{known(item).shortName}</span>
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
                      aria-label={
                        accepted
                          ? `${known(item).name} — sell for ${money(price)}`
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
                      <span className={`exchange__name ${rarityClass(item)}`}>{packLabels.get(item.id) ?? known(item).shortName}</span>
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
