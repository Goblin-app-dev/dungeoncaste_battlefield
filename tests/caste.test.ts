import { describe, expect, it } from 'vitest';
import { createGame, playTurn } from '@/engine/game';
import { applyEffects } from '@/engine/rules';
import { casteTitle } from '@/models/caste';
import { NUMBER_CARDS } from '@/models/cards';

describe('caste titles', () => {
  it('follow the level and the cards in use', () => {
    expect(casteTitle({ level: 1, cards: [] })).toBe('Null Caste');
    const hearts = NUMBER_CARDS.find((card) => card.startsWith('9') && card.endsWith('hearts'))!;
    const clubs = NUMBER_CARDS.find((card) => card.startsWith('2') && card.endsWith('clubs'))!;
    expect(casteTitle({ level: 2, cards: [clubs, hearts] })).toBe('Pip Caste of Hearts');
    for (const [level, rank] of [[11, 'Jack'], [16, 'Queen'], [21, 'King'], [25, 'Arcane']] as const) {
      expect(casteTitle({ level, cards: [] })).toBe(`${rank} Caste`);
    }
    expect(casteTitle({ level: 40, cards: [] })).toBe('Sovereign');
    expect(casteTitle({ level: 40, cards: [hearts] })).toBe('Sovereign of Hearts');
  });

  it('announces a promotion', () => {
    const game = createGame({ seed: 1 });
    const report = applyEffects([{ type: 'awardXp', amount: 100 }], game.world, game.state);
    expect(report.discoveries.join(' ')).toContain('You are now Pip Caste');
  });

  it('shows in score', () => {
    const game = createGame({ seed: 1 });
    playTurn(game, 'score');
    expect(game.state.log.at(-1)!.text).toContain('Null Caste');
  });
});
