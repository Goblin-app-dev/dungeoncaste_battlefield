import { useState } from 'react';
import { THEMES, chooseTheme, savedTheme, type ThemeId } from '../app/theme';

export function ThemePicker() {
  const [theme, setTheme] = useState(savedTheme);
  return (
    <label className="theme-picker">
      <span>Theme</span>
      <select
        value={theme}
        onChange={(event) => {
          const chosen = event.target.value as ThemeId;
          setTheme(chosen);
          chooseTheme(chosen);
        }}
      >
        {THEMES.map(({ id, label }) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
