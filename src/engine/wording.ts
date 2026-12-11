import type { ItemDefinition } from '../models/types';

/** How a blow reads: by the weapon that struck, and by how much of its target it took. */

/** Percent of full health: below the first is a scratch, and from the last it is a great blow. */
const HEAVIER = [5, 15, 30];

type Verbs = [string, string, string, string];

const KINDS: [RegExp, Verbs][] = [
  [/axe|cleaver|halberd/, ['clip', 'chop', 'hack into', 'hew']],
  [/dagger|knife|stiletto|rapier|pick|claw|spear/, ['prick', 'stab', 'pierce', 'skewer']],
  [/sword|blade|claymore|edge/, ['nick', 'slash', 'carve into', 'lay open']],
  [/lash|whip/, ['flick', 'lash', 'flay', 'scourge']],
  [/mace|hammer|club|pipe|wrench|crook|staff/, ['tap', 'thump', 'smash', 'crush']],
];
const BARE: Verbs = ['brush', 'punch', 'batter', 'pummel'];
const ANY: Verbs = ['graze', 'hit', 'batter', 'maul'];
const ITS: Verbs = ['grazes', 'hits', 'batters', 'mauls'];

const weight = (damage: number, health: number): number =>
  HEAVIER.filter((share) => (100 * damage) / Math.max(1, health) >= share).length;

/** "slash", as in "You slash the goblin". */
export function yourBlow(weapon: ItemDefinition | undefined, damage: number, health: number): string {
  const verbs = weapon ? (KINDS.find(([kind]) => kind.test(`${weapon.id} ${weapon.shortName}`))?.[1] ?? ANY) : BARE;
  return verbs[weight(damage, health)]!;
}

/** "mauls", as in "A Ghoul mauls you". */
export function theirBlow(damage: number, health: number): string {
  return ITS[weight(damage, health)]!;
}
