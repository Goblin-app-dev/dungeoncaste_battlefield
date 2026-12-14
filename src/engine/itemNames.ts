/**
 * What a player calls each piece of gear they carry. Two that would read alike are told apart by
 * their fuller names, and failing that by their place in the pack: halberd 1, halberd 2.
 * Only what Lore has shown goes into a name.
 */
import type { Character, ItemDefinition, ItemId, World } from '../models/types';
import { readBy } from './lore';

const count = (names: string[]) => names.reduce((all, name) => all.set(name, (all.get(name) ?? 0) + 1), new Map<string, number>());

export function itemLabels(world: World, character: Character): Map<ItemId, string> {
  const carried = [...new Set(character.inventory.map((entry) => entry.itemId))].flatMap((id) => {
    const item = world.items[id];
    return item?.slot ? [{ id, read: readBy(world, character, item) }] : [];
  });
  const short = count(carried.map(({ read }) => read.shortName.toLowerCase()));
  const first = carried.map(({ id, read }) => ({
    id,
    name: (short.get(read.shortName.toLowerCase())! > 1 ? read.name : read.shortName).toLowerCase(),
  }));
  const shared = count(first.map(({ name }) => name));
  const seen = new Map<string, number>();
  return new Map(
    first.map(({ id, name }) => {
      if (shared.get(name)! < 2) return [id, name];
      seen.set(name, (seen.get(name) ?? 0) + 1);
      return [id, `${name} ${seen.get(name)}`];
    }),
  );
}

/** The words a command uses for one particular thing. */
export const callIt = (world: World, character: Character, item: ItemDefinition): string =>
  itemLabels(world, character).get(item.id) ?? item.name.toLowerCase();

/** The ending that tells two alike apart, such as " 2", and nothing for the rest. */
export const numberOf = (world: World, character: Character, item: ItemDefinition): string =>
  itemLabels(world, character).get(item.id)?.match(/ \d+$/)?.[0] ?? '';
