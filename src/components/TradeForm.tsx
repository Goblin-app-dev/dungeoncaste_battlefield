import { callIt, itemLabels } from '../engine/itemNames';
import { known } from '../engine/lore';
import { useState, type DragEvent } from 'react';
import { COINS, money } from '../models/gear';
import { spareQty } from '../models/character';
import { purse } from '../engine/shop';
import type { GameState, ItemDefinition, World } from '../models/types';
import { Coins } from './Coins';
import { ItemIcon, ItemIconById, toneForItem } from './Icons';

interface TradeFormProps {
  world: World;
  state: GameState;
  name: string;
  onCommand: (command: string) => void;
}

/**
 * Simple side-by-side drag-and-drop Trade & Barter board:
 * Drag any item or CR from Your Pack (left) into the Trade Tray (right),
 * optionally set a CR price, and click Give or Offer.
 */
export function TradeForm({ world, state, name, onCommand }: TradeFormProps) {
  const things = state.character.inventory
    .flatMap((entry) => world.items[entry.itemId] ?? [])
    .filter((item) => !item.miniature)
    .map((item) => ({ item, spare: item.id === COINS ? purse(state) : spareQty(state.character, item) }))
    .filter(({ spare }) => spare > 0);

  const [staged, setStaged] = useState<{ item: ItemDefinition; spare: number } | null>(null);
  const [count, setCount] = useState('1');
  const [price, setPrice] = useState('');
  const [dropOver, setDropOver] = useState(false);

  const labels = itemLabels(world, state.character);

  if (things.length === 0) return null;

  const currentStaged = staged ? things.find((each) => each.item.id === staged.item.id) ?? null : null;
  const isMoney = currentStaged?.item.id === COINS;
  const qty = Number(count);
  const asked = isMoney ? 0 : Number(price || '0');
  const fine =
    Boolean(currentStaged) &&
    Number.isInteger(qty) &&
    qty >= 1 &&
    qty <= (currentStaged?.spare ?? 0) &&
    Number.isInteger(asked) &&
    asked >= 0;

  const stageEntry = (entry: { item: ItemDefinition; spare: number }) => {
    setStaged(entry);
    setCount(entry.item.id === COINS ? String(Math.min(10, entry.spare)) : '1');
    setPrice('');
  };

  const onDragStart = (itemId: string) => (event: DragEvent<HTMLButtonElement>) => {
    event.dataTransfer.setData('application/x-dc-trade', itemId);
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDrop = (event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    setDropOver(false);
    const id = event.dataTransfer.getData('application/x-dc-trade');
    const found = things.find((each) => each.item.id === id);
    if (found) stageEntry(found);
  };

  const submitTrade = () => {
    if (!fine || !currentStaged) return;
    const what = isMoney ? `${qty} coins` : `${qty} ${callIt(world, state.character, currentStaged.item)}`;
    onCommand(asked > 0 ? `trade ${name} ${what} for ${asked} coins` : `give ${what} to ${name}`);
    setStaged(null);
    setPrice('');
  };

  return (
    <div className="exchange exchange--player">
      <div className="exchange__head">
        <span className="exchange__tip">Drag from Your Pack into {name}&apos;s Trade Tray (or click an item).</span>
      </div>
      <div className="exchange__cols">
        <section className="exchange__pane" aria-label="Your tradeable pack">
          <header className="exchange__pane-head">
            <h3>Your Pack</h3>
            <span className="faint">{things.length} items</span>
          </header>
          <div className="exchange__grid">
            {things.map((entry) => {
              const { item, spare } = entry;
              const isCoins = item.id === COINS;
              const tone = isCoins ? 'coins' : toneForItem(item);
              const isSel = currentStaged?.item.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable
                  className={`exchange__tile item-tile--${tone}${isSel ? ' is-selected' : ''}`}
                  title={isCoins ? `Drag to give CR (${money(spare)})` : `Drag ${known(item).name} to trade or give`}
                  onDragStart={onDragStart(item.id)}
                  onClick={() => stageEntry(entry)}
                >
                  {isCoins ? (
                    <ItemIconById itemId={COINS} fallback="coins" size={44} className="exchange__icon" />
                  ) : (
                    <ItemIcon item={item} size={44} className="exchange__icon" />
                  )}
                  <span className="exchange__name">{isCoins ? money(spare) : labels.get(item.id) ?? known(item).shortName}</span>
                  {!isCoins && spare > 1 && <span className="item-tile__qty">×{spare}</span>}
                </button>
              );
            })}
          </div>
        </section>

        <section
          className={`exchange__pane exchange__tray${dropOver ? ' is-drop-over' : ''}`}
          aria-label={`Trade tray for ${name}`}
          onDragOver={(event) => {
            event.preventDefault();
            if (!dropOver) setDropOver(true);
          }}
          onDragLeave={() => setDropOver(false)}
          onDrop={onDrop}
        >
          <header className="exchange__pane-head">
            <h3>Offer to {name}</h3>
            {currentStaged && (
              <button type="button" className="sci-btn" onClick={() => setStaged(null)}>
                Clear
              </button>
            )}
          </header>
          {!currentStaged ? (
            <p className="muted exchange__empty">Drop an item or CR here to give or barter.</p>
          ) : (
            <div className="exchange__staged">
              <div className="exchange__staged-item">
                {isMoney ? (
                  <ItemIconById itemId={COINS} fallback="coins" size={34} />
                ) : (
                  <ItemIcon item={currentStaged.item} size={34} />
                )}
                <strong>{isMoney ? 'CR Coins' : known(currentStaged.item).name}</strong>
              </div>
              <div className="exchange__fields">
                <label>
                  Qty (max {currentStaged.spare})
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={currentStaged.spare}
                    value={count}
                    onChange={(event) => setCount(event.target.value)}
                  />
                </label>
                {!isMoney && (
                  <label>
                    Ask CR (0 = gift)
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={price}
                      placeholder="0"
                      onChange={(event) => setPrice(event.target.value)}
                    />
                  </label>
                )}
              </div>
              <button type="button" className="is-primary exchange__send" disabled={!fine} onClick={submitTrade}>
                {asked > 0 ? (
                  <>
                    Offer for <Coins amount={asked} />
                  </>
                ) : (
                  `Give to ${name}`
                )}
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
