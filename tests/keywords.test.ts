import { describe, expect, it } from 'vitest';
import {
  buildKeywordIndex,
  normalizeWord,
  resolveTarget,
  scoreKeywords,
  singularize,
  suggestKeywords,
  tokenize,
  wordForms,
  type Matchable,
} from '@/engine/keywords';

const chest: Matchable = {
  id: 'chest',
  name: 'Wooden Chest',
  keywords: ['chest', 'container', 'wooden', 'box'],
  kind: 'object',
};
const armor: Matchable = {
  id: 'armor',
  name: 'Suit of Armor',
  keywords: ['armor', 'suit', 'knight', 'statue'],
  kind: 'object',
};
const ironChest: Matchable = {
  id: 'iron-chest',
  name: 'Iron Chest',
  keywords: ['chest', 'container', 'iron', 'box'],
  kind: 'object',
};

describe('normalisation', () => {
  it('strips punctuation and lowercases', () => {
    expect(normalizeWord('Chest,')).toBe('chest');
    expect(normalizeWord('"Door!"')).toBe('door');
  });

  it('singularises common noun endings', () => {
    expect(singularize('chests')).toBe('chest');
    expect(singularize('boxes')).toBe('box');
    expect(singularize('keys')).toBe('key');
    expect(singularize('berries')).toBe('berry');
    expect(singularize('glass')).toBe('glass');
  });

  it('generates both singular and plural forms', () => {
    expect(wordForms('box')).toEqual(expect.arrayContaining(['box', 'boxes']));
    expect(wordForms('chest')).toEqual(expect.arrayContaining(['chest', 'chests']));
  });

  it('drops stop words from commands', () => {
    expect(tokenize('look at the wooden chest')).toEqual(['look', 'wooden', 'chest']);
  });
});

describe('keyword scoring', () => {
  it('prefers an exact phrase over a partial token', () => {
    const exact = scoreKeywords('wooden chest', chest.keywords);
    const partial = scoreKeywords('wood', chest.keywords);
    expect(exact.score).toBeGreaterThan(partial.score);
    expect(exact.score).toBeGreaterThan(0);
  });

  it('matches plurals', () => {
    expect(scoreKeywords('chests', chest.keywords).score).toBeGreaterThan(0);
  });

  it('matches synonyms', () => {
    expect(scoreKeywords('box', chest.keywords).keyword).toBe('box');
  });

  it('scores unrelated words at zero', () => {
    expect(scoreKeywords('dragon', chest.keywords).score).toBe(0);
  });
});

describe('target resolution', () => {
  it('resolves a unique target', () => {
    const result = resolveTarget('the wooden chest', [chest, armor]);
    expect(result.status).toBe('match');
    if (result.status === 'match') expect(result.target.id).toBe('chest');
  });

  it('reports ambiguity when a shared keyword matches equally', () => {
    const result = resolveTarget('chest', [chest, ironChest]);
    expect(result.status).toBe('ambiguous');
    if (result.status === 'ambiguous') {
      expect(result.candidates.map((c) => c.id).sort()).toEqual(['chest', 'iron-chest']);
    }
  });

  it('disambiguates using a distinguishing keyword', () => {
    const result = resolveTarget('iron chest', [chest, ironChest]);
    expect(result.status).toBe('match');
    if (result.status === 'match') expect(result.target.id).toBe('iron-chest');
  });

  it('suggests a close keyword when nothing matches', () => {
    const result = resolveTarget('cheast', [chest, armor]);
    expect(result.status).toBe('none');
    if (result.status === 'none') expect(result.suggestions).toContain('chest');
  });

  it('ignores stop words entirely', () => {
    const result = resolveTarget('look at the suit', [chest, armor]);
    expect(result.status).toBe('match');
    if (result.status === 'match') expect(result.target.id).toBe('armor');
  });
});

describe('keyword index', () => {
  it('groups entities by every word form and reports collisions', () => {
    const index = buildKeywordIndex([chest, ironChest, armor]);
    expect(index.byKeyword['chest']).toEqual(['chest', 'iron-chest']);
    expect(index.collisions.map((c) => c.keyword)).toEqual(
      expect.arrayContaining(['chest', 'box', 'container']),
    );
  });

  it('suggests across the whole vocabulary', () => {
    expect(suggestKeywords('armour', ['armor', 'suit', 'knight'])).toContain('armor');
  });
});
