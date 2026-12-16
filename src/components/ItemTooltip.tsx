import { useLayoutEffect, useRef, useState } from 'react';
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

/** Non-blocking hover stat-comparison card that dynamically flips to stay inside the viewport. */
export function ItemTooltip({ world, state, hover }: ItemTooltipProps) {
  const { item, x, y } = hover;
  const ref = useRef<HTMLElement | null>(null);
  const [size, setSize] = useState({ w: 280, h: 180 });
  const trouble = item.slot ? wearTrouble(state.character, item) : undefined;
  const changes = item.slot ? gearPreview(world, state, [item]) : [];
  const does = item.slot ? gearText(known(item)) : goodsText(item);
  const tone = toneForItem(item);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setSize((prev) =>
        Math.abs(prev.w - rect.width) > 2 || Math.abs(prev.h - rect.height) > 2
          ? { w: rect.width, h: rect.height }
          : prev,
      );
    }
  }, [item.id, changes.length, does, trouble]);

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1366;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 860;
  const gap = 14;
  const rawLeft = x + gap + size.w > vw - 12 ? x - size.w - gap : x + gap;
  const rawTop = y + gap + size.h > vh - 12 ? y - size.h - gap : y + gap;
  const left = Math.max(12, Math.min(vw - size.w - 12, rawLeft));
  const top = Math.max(12, Math.min(vh - size.h - 12, rawTop));

  return (
    <aside
      ref={ref}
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
      {item.slot && !trouble && changes.length === 0 && (
        <p className="faint item-tooltip__same">Wearing it would not change your numbers.</p>
      )}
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
