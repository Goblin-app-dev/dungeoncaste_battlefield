import { areas } from '.';

/** One list of the areas and their levels, for AREAS and for HELP AREAS. */
export function areaLines(): string[] {
  const span = ([low, high]: [number, number]) => (low === high ? `Level ${low}` : `Levels ${low} to ${high}`);
  const shown = areas
    .filter((area) => area.way)
    .sort((a, b) => a.levels[0] - b.levels[0] || a.levels[1] - b.levels[1]);
  const spans = [...new Set(shown.map((area) => span(area.levels)))];
  return [
    ...spans.map(
      (levels) => `${levels}: ${shown.filter((area) => span(area.levels) === levels).map((area) => `${area.title}, ${area.way}`).join('; ')}.`,
    ),
    'Beyond that, ask somebody who has come back.',
  ];
}
