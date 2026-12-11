/** Painted 128×128 WebP icons for all 25 Royal combat abilities under `public/images/skills/`. */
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

export function skillIconSrc(name: string): string | undefined {
  const file = SKILL_ICON_FILE[name];
  return file ? `/images/skills/${file}` : undefined;
}
