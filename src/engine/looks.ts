import { portraitOf } from '../data/portraits';
import { EQUIP_SLOTS } from '../models/character';
import type { Character, Target, World } from '../models/types';

/**
 * A short look is exactly two sentences: GLANCE, or a tap on a portrait.
 * A long look is the whole description: LOOK or EXAMINE.
 */

function health({ hp }: Character): string {
  const share = (100 * hp.current) / hp.max;
  return share >= 100 ? 'unhurt' : share > 60 ? 'scratched' : share > 25 ? 'badly hurt' : 'close to death';
}

export function shortLookOf(character: Character): string {
  const { name, level } = character;
  return `${name} ${portraitOf(character).short}. They are level ${level} and ${health(character)}.`;
}

export function longLookOf(world: World, character: Character): string {
  const using = EQUIP_SLOTS.flatMap((slot) => world.items[character.equipment[slot] ?? '']?.name ?? []);
  const { name, level } = character;
  const face = portraitOf(character);
  return `${name} ${face.short}. ${face.long} They are level ${level} and ${health(character)}. Using: ${using.join(', ') || 'nothing'}.`;
}

/** Of a mob, or of anything else in the room that has been given one. */
export function shortLook(world: World, { ref }: Target): string | undefined {
  if (ref.type === 'mob') return world.mobs[ref.id]?.shortLook;
  return ref.type === 'object' ? world.objects[ref.id]?.shortLook : undefined;
}
