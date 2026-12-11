/** The colours of each are in src/styles/themes.css. */
export const THEMES = [
  { id: 'midnight', label: 'Midnight' },
  { id: 'daylight', label: 'Daylight' },
  { id: 'contrast', label: 'High contrast' },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];

const KEY = 'watchtower-theme';

/** The one the player chose before, or else Midnight, whatever the computer's own settings are. */
export function savedTheme(): ThemeId {
  try {
    const saved = THEMES.find(({ id }) => id === localStorage.getItem(KEY));
    if (saved) return saved.id;
  } catch {
    // Storage can be closed to us. The choice then lasts until the page is.
  }
  return 'midnight';
}

export function applyTheme(id: ThemeId): void {
  const root = document.documentElement;
  root.dataset.theme = id;
  const bar = getComputedStyle(root).getPropertyValue('--ink').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bar);
}

export function chooseTheme(id: ThemeId): void {
  applyTheme(id);
  try {
    localStorage.setItem(KEY, id);
  } catch {
    // As above.
  }
}
