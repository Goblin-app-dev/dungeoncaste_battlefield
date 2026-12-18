import type { ArtId } from './combatSkills';
import type { AttributeId, SkillId } from '../models/types';

/**
 * Painted 128×128 WebP icons under `public/images/skills/`, cut from the sheets in art/skill-icons
 * by art/skill-icons/slice-skill-icons.mjs (Roar of Defiance comes from the command sheet): the 25
 * Royal abilities (by name, below), the skills, the combat techniques and the six stats.
 */
export const SKILL_ICON_FILE: Record<string, string> = {
  'Sever': 'sever.webp',
  'Gale Cleave': 'gale-cleave.webp',
  'Frost Lash': 'frost-lash.webp',
  'Rime Squall': 'rime-squall.webp',
  'Shadow Lunge': 'shadow-lunge.webp',
  'Riposte': 'riposte.webp',
  'Tide Surge': 'tide-surge.webp',
  'Sympathetic Lance': 'sympathetic-lance.webp',
  'Soul Tether': 'soul-tether.webp',
  'Spring of Grace': 'spring-of-grace.webp',
  'Riptide Ward': 'riptide-ward.webp',
  'Undertow': 'undertow.webp',
  'Mending Tide': 'mending-tide.webp',
  'Crushing Blow': 'crushing-blow.webp',
  'Pinpoint Spike': 'pinpoint-spike.webp',
  'Spire Thrust': 'spire-thrust.webp',
  'Obsidian Sanctum': 'obsidian-sanctum.webp',
  'Shrapnel Snare': 'shrapnel-snare.webp',
  'Brace Impact': 'brace-impact.webp',
  'Cinder Smash': 'cinder-smash.webp',
  'Pyre Detonation': 'pyre-detonation.webp',
  'Searing Brand': 'searing-brand.webp',
  'Blazing Ring': 'blazing-ring.webp',
  'Meteor Charge': 'meteor-charge.webp',
  'Roar of Defiance': 'roar-of-defiance.webp',
};

/** A stat's picture. */
export const attributeIconSrc = (id: AttributeId): string => `/images/skills/${id}.webp`;

/** A skill's picture, Combat included. */
export const trainableIconSrc = (id: SkillId): string => `/images/skills/${id}.webp`;

/** A combat technique's picture: its id in kebab case (dualWield is dual-wield). */
export const artIconSrc = (id: ArtId): string =>
  `/images/skills/${id.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}.webp`;

export function skillIconSrc(name: string): string | undefined {
  const file = SKILL_ICON_FILE[name];
  return file ? `/images/skills/${file}` : undefined;
}
