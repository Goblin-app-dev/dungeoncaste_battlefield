import { useEffect, useState } from 'react';
import { itemIconUrl } from '../data/itemIcons';
import { rarityOf } from '../engine/gearGen';
import type { EquipSlot, ItemDefinition, ItemId, SkillId } from '../models/types';

export type IconKind =
  | EquipSlot
  | SkillId
  | 'hp_draught'
  | 'sp_draught'
  | 'food'
  | 'key'
  | 'coins'
  | 'miniature'
  | 'misc'
  | 'map_player'
  | 'map_exit'
  | 'map_shop'
  | 'map_altar'
  | 'map_loot'
  | 'map_locked';

/** Color tone token class for differentiating item categories in the inventory & room loot grid. */
export type ItemTone = 'weapon' | 'armour' | 'jewel' | 'hp' | 'sp' | 'food' | 'key' | 'coins' | 'misc';

export function iconForItem(item: ItemDefinition): IconKind {
  if (item.id === 'coins') return 'coins';
  if (item.miniature) return 'miniature';
  if (item.draught) return 'spirit' in item.draught ? 'sp_draught' : 'hp_draught';
  if (item.food) return 'food';
  if (item.keyFor) return 'key';
  if (item.slot) return item.slot;
  return 'misc';
}

export function toneForItem(item: ItemDefinition): ItemTone {
  if (item.id === 'coins') return 'coins';
  if (item.draught) return 'spirit' in item.draught ? 'sp' : 'hp';
  if (item.food) return 'food';
  if (item.keyFor) return 'key';
  if (item.slot === 'weapon') return 'weapon';
  if (item.slot === 'ring' || item.slot === 'ring2' || item.slot === 'neck' || item.slot === 'trinket') return 'jewel';
  if (item.slot) return 'armour';
  return 'misc';
}

interface IconProps {
  kind: IconKind;
  size?: number;
  className?: string;
}

/** Crisp monochrome etched-line SVG icons colored purely via currentColor & theme tokens. */
export function Icon({ kind, size = 20, className }: IconProps) {
  const paths = (): React.ReactNode => {
    switch (kind) {
      /* ---------------- Skills ---------------- */
      case 'athletics':
        return (
          <>
            <path d="M4 18 10 6l4 6 2-3 4 9z" />
            <path d="M8.5 11.5h3.5" />
          </>
        );
      case 'lockpicking':
        return (
          <>
            <rect x="5" y="10" width="14" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            <circle cx="12" cy="15" r="1.4" />
            <path d="M12 16.4V18" />
          </>
        );
      case 'disarm':
        return (
          <>
            <path d="M4 15h16" />
            <path d="m6 15 2-5 2 5 2-5 2 5 2-5 2 5" />
          </>
        );
      case 'haggling':
        return (
          <>
            <circle cx="9" cy="9" r="5" />
            <circle cx="15" cy="15" r="5" />
          </>
        );
      case 'meditation':
        return (
          <>
            <circle cx="12" cy="6" r="3" />
            <path d="M4 20c2-5 5-7 8-7s6 2 8 7z" />
          </>
        );
      case 'firstaid':
        return <path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z" />;
      case 'tracking':
        return (
          <>
            <ellipse cx="8" cy="8" rx="2.5" ry="4" />
            <ellipse cx="16" cy="15" rx="2.5" ry="4" />
          </>
        );
      case 'perception':
        return (
          <>
            <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
            <circle cx="12" cy="12" r="2.7" />
          </>
        );
      case 'stealth':
        return (
          <>
            <path d="M12 3 5 11l2 9h10l2-9-7-8z" />
            <path d="M8.5 12.5 12 14l3.5-1.5" />
          </>
        );
      case 'lore':
        return (
          <>
            <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H12v15H5.5A2.5 2.5 0 0 0 3 21.5z" />
            <path d="M21 6.5A2.5 2.5 0 0 0 18.5 4H12v15h6.5A2.5 2.5 0 0 1 21 21.5z" />
          </>
        );
      case 'combat':
      case 'weapon':
        return (
          <>
            <path d="M19 4 9 14" />
            <path d="M15 4h4v4" />
            <path d="m7 12 5 5" />
            <path d="m5 19 3-3" />
          </>
        );

      /* ---------------- Equipment Slots ---------------- */
      case 'shield':
        return (
          <>
            <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3z" />
            <path d="M12 6v11" />
          </>
        );
      case 'head':
        return (
          <>
            <path d="M5 14v-2a7 7 0 0 1 14 0v2l-2 4H7l-2-4z" />
            <path d="M8 13h8" />
            <path d="M12 13v5" />
          </>
        );
      case 'neck':
        return (
          <>
            <path d="M6 5c0 4 2.5 7 6 7s6-3 6-7" />
            <path d="m12 12 3 4-3 4-3-4 3-4z" />
          </>
        );
      case 'body':
        return (
          <>
            <path d="M7 4 4 8l2 2v10h12V10l2-2-3-4-3 2h-4L7 4z" />
            <path d="M12 6v14" />
          </>
        );
      case 'arms':
        return (
          <>
            <path d="M5 6h6l2 5-2 7H6l-1-6z" />
            <path d="M13 6h6l-1 6-1 6h-5" />
          </>
        );
      case 'hands':
        return (
          <>
            <path d="M7 11V6a1 1 0 0 1 2 0v4m0-5a1 1 0 0 1 2 0v5m0-4a1 1 0 0 1 2 0v4m0-3a1 1 0 0 1 2 0v6a5 5 0 0 1-5 5H9a4 4 0 0 1-4-4v-3a1 1 0 0 1 2 0" />
          </>
        );
      case 'waist':
        return (
          <>
            <rect x="3" y="9" width="18" height="6" rx="1.5" />
            <rect x="9.5" y="8" width="5" height="8" rx="1" />
          </>
        );
      case 'legs':
        return (
          <>
            <path d="M6 4h12l-1 16h-4l-1-9-1 9H7L6 4z" />
          </>
        );
      case 'feet':
        return (
          <>
            <path d="M7 5h5v9l5 2v3H6V5z" />
          </>
        );
      case 'wrist':
        return (
          <>
            <rect x="6" y="7" width="12" height="10" rx="3" />
            <path d="M6 12h12" />
          </>
        );
      case 'ring':
      case 'ring2':
        return (
          <>
            <circle cx="12" cy="14" r="5.5" />
            <path d="m9.5 6.5 2.5-2.5 2.5 2.5-2.5 2-2.5-2z" />
          </>
        );
      case 'trinket':
        return (
          <>
            <path d="m12 3 2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5L12 3z" />
          </>
        );

      /* ---------------- Consumables & Misc ---------------- */
      case 'hp_draught':
      case 'sp_draught':
        return (
          <>
            <path d="M9 3h6M10 3v4l-5 8a3 3 0 0 0 2.6 4.5h8.8A3 3 0 0 0 19 15l-5-8V3" />
            <path d="M7.5 14h9" />
          </>
        );
      case 'food':
        return (
          <>
            <path d="M4 14c0-4 3.5-7 8-7s8 3 8 7v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3z" />
            <path d="M9 10.5 7.5 13M13 10 11.5 13M16.5 11 15 13" />
          </>
        );
      case 'key':
        return (
          <>
            <circle cx="8" cy="12" r="3.5" />
            <path d="M11.5 12H20M17 12v3M20 12v2.5" />
          </>
        );
      case 'coins':
        return (
          <>
            <ellipse cx="10" cy="8" rx="5.5" ry="2.5" />
            <path d="M4.5 8v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V8" />
            <path d="M8.5 14.5v2.5c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4c0-1-1.3-1.8-3.3-2.2" />
          </>
        );
      case 'miniature':
        return (
          <>
            <circle cx="12" cy="7" r="2.5" />
            <path d="M8.5 16 10 10.5h4L15.5 16" />
            <rect x="6" y="16" width="12" height="3.5" rx="1" />
          </>
        );
      case 'map_player':
        return <circle cx="12" cy="12" r="5" />;
      case 'map_exit':
        return <path d="M4 18h5v-4h5v-4h6" />;
      case 'map_shop':
        return (
          <>
            <path d="M4 10h16l-1.5 9h-13L4 10z" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </>
        );
      case 'map_altar':
        return (
          <>
            <path d="M5 10h14M7 10v8M17 10v8M4 18h16M12 4v4" />
          </>
        );
      case 'map_loot':
        return (
          <>
            <rect x="4" y="8" width="16" height="11" rx="1.5" />
            <path d="M4 12h16M11 12v3h2v-3" />
          </>
        );
      case 'map_locked':
        return (
          <>
            <rect x="6" y="11" width="12" height="9" rx="1.5" />
            <path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
          </>
        );
      default:
        return (
          <>
            <path d="M7 9c0-2 2-4 5-4s5 2 5 4l2 8a2.5 2.5 0 0 1-2.5 3h-9A2.5 2.5 0 0 1 5 17l2-8z" />
            <path d="M9 9h6" />
          </>
        );
    }
  };

  return (
    <svg
      className={className ? `icon ${className}` : 'icon'}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths()}
    </svg>
  );
}

interface ItemIconByIdProps {
  itemId: ItemId;
  item?: ItemDefinition;
  fallback: IconKind;
  size?: number;
  className?: string;
}

/** Painted WebP item icon by item ID, falling back to the monochrome SVG category icon. */
export function ItemIconById({ itemId, item, fallback, size = 28, className }: ItemIconByIdProps) {
  const src = itemIconUrl(itemId, item);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return <Icon kind={fallback} size={size} className={className} />;
  }

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={className ? `item-art-icon ${className}` : 'item-art-icon'}
    />
  );
}

interface ItemIconProps {
  item: ItemDefinition;
  size?: number;
  className?: string;
}

/** Painted WebP icon for an item definition, falling back to its monochrome SVG icon. */
export function ItemIcon({ item, size = 28, className }: ItemIconProps) {
  // Equipment wears its rarity round the icon, in the colour of its name.
  const gear = item.slot ? `gear gear--${rarityOf(item)}` : '';
  return <ItemIconById itemId={item.id} item={item} fallback={iconForItem(item)} size={size} className={[className, gear].filter(Boolean).join(' ') || undefined} />;
}
