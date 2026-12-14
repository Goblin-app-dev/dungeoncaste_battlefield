/**
 * Lore is passive: a thing's plain self can always be read, and each extra it carries, with its
 * prefix or suffix, shows once the reader's Lore rating reaches it. Hidden bonuses still work.
 */
import { skillRating } from '../models/character';
import type { Character, ItemDefinition, ItemTrait, World } from '../models/types';
import { MADE, rarityOf } from './gearGen';

/** Over the item's level: the rating its first extra asks, and how much more each one after. */
const FIRST = 20;
const STEP = 10;

export const loreOf = (world: World, character: Character): number => skillRating(world, character, 'lore');

export const loreForTrait = (item: ItemDefinition, index: number): number => (item.level ?? 1) + FIRST + STEP * index;

const traitsOf = (item: ItemDefinition): ItemTrait[] =>
  item.traits ?? [
    ...Object.keys(item.stats ?? {}).map((stat) => ({ stat }) as ItemTrait),
    ...Object.keys(item.bonus ?? {}).map((skill) => ({ skill }) as ItemTrait),
    ...(item.soak ? [{ soak: true }] : []),
    ...(item.evasion ? [{ evasion: true }] : []),
  ];

/** The item as somebody with this rating can read it. */
export function asKnown(item: ItemDefinition, rating: number): ItemDefinition {
  if (!item.slot) return item;
  const traits = traitsOf(item);
  const read = traits.filter((_, index) => rating >= loreForTrait(item, index)).length;
  if (read === traits.length) return item;
  const stats = { ...item.stats };
  const bonus = { ...item.bonus };
  const known: ItemDefinition = { ...item, rarity: rarityOf(item), traits: traits.slice(0, read) };
  for (const trait of traits.slice(read)) {
    if (trait.stat) delete stats[trait.stat];
    if (trait.skill) delete bonus[trait.skill];
    if (trait.soak) delete known.soak;
    if (trait.evasion) delete known.evasion;
  }
  known.stats = stats;
  known.bonus = bonus;
  // Only made gear carries its extras in its name. The first is its prefix, the second its suffix.
  if (item.base) {
    known.name = [traits[0] && read > 0 ? traits[0].word : '', item.base, read > 1 ? traits[1]!.word : ''].filter(Boolean).join(' ');
    known.shortName = known.name.toLowerCase();
  }
  return known;
}

/* The page has one reader, so what it draws can ask without passing the rating about. */
let reader = 0;
export const readAs = (rating: number): void => void (reader = rating);
export const known = (item: ItemDefinition): ItemDefinition => asKnown(item, reader);

/** A made item's full name, as the reader knows it; any other name is left alone. */
export function knownName(name: string): string {
  const made = MADE.get(name.toLowerCase());
  return made ? known(made).name : name;
}
