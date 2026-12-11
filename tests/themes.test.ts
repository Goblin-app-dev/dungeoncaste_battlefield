import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { THEMES } from '@/app/theme';

const css = (file: string) => readFileSync(`src/styles/${file}`, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

/** The solid colours of a theme: what it sets itself, over what every theme begins with. */
function coloursOf(theme: string): Record<string, string> {
  const found: Record<string, string> = {};
  for (const [, selector = '', body = ''] of css('themes.css').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!selector.includes(`'${theme}'`) && !/:root\s*,/.test(selector)) continue;
    for (const [, name = '', value = ''] of body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\s*;/gi)) found[name] = value;
  }
  return found;
}

const channels = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));

/** As WCAG 2.2 defines them. */
function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = channels(hex).map((value) => {
    const share = value / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const GROUNDS = ['ink', 'page', 'page-raised', 'signal-wash'];
const WORDS = ['chalk', 'text', 'text-dim', 'text-faint', 'signal', 'blood', 'hit', 'ally', 'skill', 'aid', 'crit', 'ai', 'mob'];
const EDGES = ['rule-strong', 'signal-dim', 'signal', 'focus', 'blood', 'hit'];

describe('themes', () => {
  it('measures contrast as WCAG does', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
  });

  it.each([
    ['midnight', 4.5, 3],
    ['daylight', 4.5, 3],
    ['contrast', 7, 4.5],
  ])('%s is readable on every ground', (theme, words, edges) => {
    const colour = coloursOf(theme);
    const weak: string[] = [];
    const check = (over: string, under: string, least: number) => {
      const ratio = contrast(colour[over]!, colour[under]!);
      if (!(ratio >= least)) weak.push(`${over} on ${under}: ${ratio.toFixed(2)}, needs ${least}`);
    };
    for (const ground of GROUNDS) {
      for (const word of WORDS) check(word, ground, words);
      for (const edge of EDGES) check(edge, ground, edges);
    }
    check('on-signal', 'signal', words);
    // Selected text.
    check('ink', 'chalk', words);
    // The face of a card is the same black in every theme.
    expect(contrast(colour['card-mark']!, '#0b1018')).toBeGreaterThan(words);
    expect(weak).toEqual([]);
  });

  it('keeps sepia out: no ground, line or plain text is warm', () => {
    for (const { id } of THEMES) {
      const colour = coloursOf(id);
      for (const name of [...GROUNDS, 'rule', 'rule-strong', 'chalk', 'text', 'text-dim', 'text-faint']) {
        const [red = 0, , blue = 0] = channels(colour[name]!);
        expect(red, `${id} ${name}`).toBeLessThanOrEqual(blue);
      }
    }
  });

  it('holds every colour in the game', () => {
    const written = ['game.css', 'global.css'].flatMap((file) => css(file).match(/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl)a?\(/gi) ?? []);
    const inComponents = readdirSync('src/components').filter((file) =>
      /#[0-9a-f]{6}\b/i.test(readFileSync(`src/components/${file}`, 'utf8')),
    );
    expect([...written, ...inComponents]).toEqual([]);
  });

  it('are all listed in the picker', () => {
    const styled = [...css('themes.css').matchAll(/data-theme='(\w+)'/g)].map(([, id]) => id);
    expect(THEMES.map(({ id }) => id)).toEqual(styled);
  });
});
