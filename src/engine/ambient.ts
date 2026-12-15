/**
 * Subtle, atmospheric zone-based ambient lines for idle rooms.
 * Pure data + non-repeating picker so rooms feel alive without spamming.
 */

const BY_AREA: Record<string, string[]> = {
  midgaard: [
    'Distant market voices carry across the flagstones and fade.',
    'A temple bell tolls once, low and clear, over the rooftops.',
    'Cart wheels rattle over cobblestones somewhere down the lane.',
    'A cool breeze stirs the dust along the stone steps.',
  ],
  streets: [
    'Footsteps echo briefly around a corner and disappear.',
    'A lantern creaks softly in the draft above the street.',
    'The smell of fresh bread and woodsmoke drifts past.',
  ],
  sewers: [
    'Water drips steadily from a cracked pipe in the dark.',
    'Something small splashes in a distant culvert and goes still.',
    'A damp draft carries the sharp tang of moss and iron.',
  ],
  graveyard: [
    'Cold mist coils lazily around the weathered headstones.',
    'Dry leaves scrape across the gravel path in the wind.',
    'A crow calls once from a dead branch and falls silent.',
  ],
  watchtower: [
    'Wind whistles through the narrow arrow slits above.',
    'Old timber settles with a faint, dry creak.',
    'Dust motes drift through a pale shaft of light.',
  ],
  arachnos: [
    'A taut silk strand vibrates overhead, then goes still.',
    'Dry twigs snap softly somewhere deeper in the canopy.',
    'Shadows shift slowly across the webbed boughs.',
  ],
  haondor: [
    'High branches sway and rustle in a passing gust.',
    'A distant bird calls from somewhere deep in the wood.',
    'Pine needles drift down onto the forest floor.',
  ],
  'blizzard-pass': [
    'Biting wind howls across the snowdrifts.',
    'Fine spindrift hisses against the frozen rock.',
    'Ice groans softly somewhere high on the ridge.',
  ],
  'under blizzard pass': [
    'Somewhere below, a great many feet shift at once, and are still.',
    'Warm air breathes up out of the rock, and then cold.',
    'A door closes a long way off, and nobody has come through it.',
  ],
  mines: [
    'Pebbles trickle down a distant shaft with a hollow clatter.',
    'The stale air smells faintly of damp slate and old iron.',
    'A timber brace groans under the weight of the mountain.',
  ],
  default: [
    'A faint draft stirs the dust and settles again.',
    'Silence hangs heavy for a moment before the air shifts.',
    'Distant echoes fade into the stillness.',
  ],
};

/** Picks a subtle ambient line for the given area, avoiding immediate repeats. */
export function pickAmbientLine(area: string | undefined, lastLine?: string): string {
  const key = (area ?? '').toLowerCase();
  const pool =
    Object.entries(BY_AREA).find(([k]) => k !== 'default' && key.includes(k))?.[1] ?? BY_AREA.default!;
  const choices = pool.length > 1 && lastLine ? pool.filter((line) => line !== lastLine) : pool;
  return choices[Math.floor(Math.random() * choices.length)] ?? pool[0]!;
}
