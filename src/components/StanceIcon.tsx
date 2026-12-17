/**
 * One icon for both stances: a swap glyph, with a dot in a corner saying which
 * is readied — upper left for melee, lower right for ranged.
 */
export function StanceIcon({ ranged }: { ranged: boolean }) {
  return (
    <span className={`stance-icon ${ranged ? 'stance-icon--ranged' : 'stance-icon--melee'}`} aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 5.5h10M10 3l2.5 2.5L10 8" />
        <path d="M13.5 10.5h-10M6 8l-2.5 2.5L6 13" />
      </svg>
    </span>
  );
}
