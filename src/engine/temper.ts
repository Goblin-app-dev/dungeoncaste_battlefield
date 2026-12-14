import type { MobDefinition } from '../models/types';
import { kindOf } from './foes';

/**
 * Whether a monster goes for a player, and why. Every rule about that is here, so that
 * smarter behaviour can take its place.
 */

/** Why it attacks: it was struck, it saw you, you disturbed something, or there is a fight to join. */
export type Reason = 'struck' | 'sight' | 'provoked' | 'kin' | 'brawl';

export interface Moment {
  /** Struck, or already roused against this player. */
  engaged?: boolean;
  /** The player slipped in without being seen. */
  unseen?: boolean;
  /** The player has just been loud, or opened, broken or taken something here. */
  provoked?: boolean;
  /** Monsters in the room already fighting this player. */
  fighting?: string[];
}

export function whyAttacks(def: MobDefinition, moment: Moment): Reason | undefined {
  if (moment.engaged) return 'struck';
  // Practice foes only ever answer a blow, so nothing joins in where beginners are.
  if (def.rank === 'training' || def.hostility === 'peaceful') return undefined;
  if (def.hostility === 'hostile' && !moment.unseen) return 'sight';
  if (def.hostility === 'wary' && moment.provoked) return 'provoked';
  const others = (moment.fighting ?? []).filter((id) => id !== def.id);
  if (def.hostility === 'hostile') return others.length > 0 ? 'brawl' : undefined;
  return others.some((id) => kindOf(id) === kindOf(def.id)) ? 'kin' : undefined;
}

/** How likely it is to be the one that comes to see about a noise. None, if never. */
export function noseFor(def: MobDefinition): number {
  if (def.rank !== 'normal') return 0;
  return def.hostility === 'hostile' ? 2 : def.hostility === 'wary' ? 1 : 0;
}

/** Said by LOOK and CONSIDER. */
export function temperWords(def: MobDefinition, engaged?: boolean): string {
  if (engaged) return 'It means to fight you.';
  if (def.hostility === 'hostile') return 'It attacks on sight.';
  if (def.hostility === 'wary') return 'It is wary: it will leave you be until you disturb something here.';
  return 'It will not start a fight.';
}

const NOTICES = {
  dull: 'It is not paying much attention.',
  ordinary: 'It keeps an ordinary lookout.',
  watchful: 'It is watchful.',
  keen: 'Very little gets past it.',
} as const;

/** What CONSIDER says of how hard it would be to slip past. */
export const alertWords = (def: MobDefinition): string => NOTICES[def.alertness];

/** Said by EXAMINE and CONSIDER when a foe's hide or mail turns part of a blow. */
export function armourWords(def: MobDefinition): string {
  if (!def.armour) return '';
  if (def.armour >= 20) return `It is heavily armoured (${def.armour}%).`;
  if (def.armour >= 10) return `It is armoured (${def.armour}%).`;
  return `It is lightly armoured (${def.armour}%).`;
}

export const TEMPER_LABELS = { peaceful: 'peaceful', wary: 'wary', hostile: 'hostile' } as const;
