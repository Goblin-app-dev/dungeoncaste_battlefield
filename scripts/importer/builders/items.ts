import type { EquipSlot, ItemDefinition } from '../../../src/models/types';
import { slugId } from '../ids';
import type { ParsedArea, RawItem } from '../types';
import { doorsOf } from './objects';

const WEAR_TO_SLOT: Record<string, EquipSlot> = {
  wield: 'weapon',
  weapon: 'weapon',
  shield: 'shield',
  head: 'head',
  neck: 'neck',
  body: 'body',
  torso: 'body',
  // A cloak, which the game wears at the neck.
  about: 'neck',
  arms: 'arms',
  hands: 'hands',
  waist: 'waist',
  legs: 'legs',
  feet: 'feet',
  wrist: 'wrist',
  finger: 'ring',
  ring: 'ring',
  hold: 'trinket',
  light: 'trinket',
  trinket: 'trinket',
};

function resolveSlot(item: RawItem): EquipSlot | undefined {
  if (item.slot) return item.slot;
  for (const flag of item.wearFlags ?? []) {
    const mapped = WEAR_TO_SLOT[flag.toLowerCase()];
    if (mapped) return mapped;
  }
  return undefined;
}

const ARMOUR_SLOTS: ReadonlySet<EquipSlot> = new Set([
  'head',
  'body',
  'arms',
  'legs',
  'hands',
  'feet',
  'waist',
  'wrist',
]);

function inferArmourKind(item: RawItem): 'light' | 'medium' | 'heavy' {
  const hay = `${item.name} ${item.description}`.toLowerCase();
  if (/\b(plate|steel|iron|mail|chain|bronze|metal|mithril|full)\b/.test(hay)) return 'heavy';
  if (/\b(leather|hide|scale|studded|bark|bone|fur)\b/.test(hay)) return 'medium';
  return 'light';
}

function inferShieldSize(item: RawItem): 'small' | 'medium' | 'large' {
  const hay = `${item.name} ${item.description}`.toLowerCase();
  if (/\b(tower|great|huge|heavy|kite)\b/.test(hay)) return 'large';
  if (/\b(buckler|small|light|targe)\b/.test(hay)) return 'small';
  return 'medium';
}

export function buildItems(area: ParsedArea): ItemDefinition[] {
  const doors = doorsOf(area);
  return area.items.map((item) => {
    const slot = resolveSlot(item);
    const lvl = Math.max(1, item.level ?? 1);
    const def: ItemDefinition = {
      id: slugId(area.id, item.vnum),
      name: item.name,
      shortName: item.shortName,
      description: item.description,
      keywords: item.keywords,
      weight: item.weight ?? 1,
    };

    if (slot) {
      def.slot = slot;
      def.level = lvl;
      def.source = item.source ?? 'drop';
      if (ARMOUR_SLOTS.has(slot)) def.kind = inferArmourKind(item);
      if (slot === 'shield') def.size = inferShieldSize(item);
      // Without its own damage, a weapon does what its level does.
      for (const key of ['damage', 'soak', 'evasion', 'stats', 'bonus'] as const) {
        if (item[key]) Object.assign(def, { [key]: item[key] });
      }
    } else {
      def.value = item.value ?? lvl * 5;
    }
    const opens = doors.filter((door) => door.keyVnums.includes(item.vnum));
    if (opens.length > 0) def.keyFor = opens.map((door) => door.id);
    return def;
  });
}
