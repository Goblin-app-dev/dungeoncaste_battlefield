import { known } from '../engine/lore';
import { rarityClass } from '../engine/gearGen';
import { gearText } from '../engine/describe';
import { gearPreview } from '../engine/gearStats';
import { numberOf } from '../engine/itemNames';
import { goodsText } from '../engine/shop';
import { money, sellPrice, wearTrouble } from '../models/gear';
import type { GameState, ItemDefinition, World } from '../models/types';
import { ItemIcon, toneForItem } from './Icons';

export interface HoverItem {
  item: ItemDefinition;
  x: number;
  y: number;
}

interface ItemTooltipProps {
  world: World;
  state: GameState;
  hover: HoverItem;
}

/** Non-blocking hover stat-comparison card for pack, room loot, and shop items. */
export function ItemTooltip({ world, state, hover }: ItemTooltipProps) {
  const { item, x, y } = hover;
  const trouble = item.slot ? wearTrouble(state.character, item) : undefined;
  const changes = item.slot && !trouble ? gearPreview(world, state, [item]) : [];
  const does = item.slot ? gearText(known(item)) : goodsText(state, item);
  const tone = toneForItem(item);

  // Clamp near viewport edges so tooltip never clips off-screen.
  const left = typeof window !== 'undefined' ? Math.min(window.innerWidth - 280, Math.max(12, x + 14)) : x + 14;
  const top = typeof window !== 'undefined' ? Math.min(window.innerHeight - 220, Math.max(12, y + 14)) : y + 14;

  return (
    <aside
      className={`item-tooltip item-tile--${tone}`}
      style={{ left, top }}
      role="tooltip"
    >
      <div className="item-tooltip__head">
        <ItemIcon item={item} size={24} className="item-tile__icon" />
        <strong className={rarityClass(item)}>{known(item).name}{numberOf(world, state.character, item)}</strong>
        {item.level ? <span className="faint item-tooltip__lv">Lv {item.level}</span> : null}
      </div>
      {does && <p className="item-tooltip__does">{does}</p>}
      {trouble && <p className="item-tooltip__trouble">{trouble}</p>}
      {changes.length > 0 && (
        <ul className="item-tooltip__deltas">
          {changes.map((row) => (
            <li key={row.label} className={row.better ? 'is-better' : 'is-worse'}>
              <span>{row.label}</span>
              <span>
                {row.from} → {row.to} ({row.by})
              </span>
            </li>
          ))}
        </ul>
      )}
      {sellPrice(item) > 0 && (
        <p className="faint item-tooltip__price">Value: {money(sellPrice(item))}</p>
      )}
    </aside>
  );
}
