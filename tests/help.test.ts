import { describe, expect, it } from 'vitest';
import { HELP, helpOn, helpText } from '@/data/help';
import { world } from '@/data/world';
import { createGame, playTurn, combatRound } from '@/engine/game';
import { inCombat } from '@/engine/combat';
import { guideStep } from '@/engine/guide';
import { SOCIAL_WORDS } from '../server/social/commands';
import { KEEPER_WORDS } from '../server/keeper';

describe('help', () => {
  it('has a page for every command there is', () => {
    const words = [...Object.keys(world.actions), ...SOCIAL_WORDS, 'inventory', 'equipment', 'score', 'skills', 'list', 'exits', 'scan', 'map', 'save', 'credits', 'buy', 'sell', 'value', 'train', 'wimpy', 'autoeat', 'use', 'slot', 'unslot', 'unlocks', 'travel', 'deck', 'flag', 'aspect', 'royals', 'talk', 'ask', 'guide', 'deposit', 'withdraw', 'balance', 'aim'];
    expect(words.filter((word) => !helpOn(word))).toEqual([]);
    expect(KEEPER_WORDS.filter((word) => helpOn(word, true)?.name !== 'keeping')).toEqual([]);
  });

  it('lists its pages, and keeps the keeper’s to the keeper', () => {
    const game = createGame({ seed: 1 });
    playTurn(game, 'help');
    expect(game.state.log.at(-1)!.text).toContain('Help is open');
    expect(helpText().join(' ')).toContain('royal cards');
    expect(helpText().join(' ')).not.toContain('keeping');
    expect(helpText('ban').join(' ')).not.toContain('whole account');
    playTurn(game, 'help rest');
    expect(game.state.log.map((entry) => entry.text).join(' ')).toContain('Wounds close');
    playTurn(game, 'help constructor');
    expect(game.state.log.map((entry) => entry.text).join(' ')).toContain('no help on "constructor"');
  });

  it('names no page or keyword twice', () => {
    const all = HELP.flatMap((topic) => [topic.name, ...topic.keywords]);
    expect(all.filter((word, index) => all.indexOf(word) !== index)).toEqual([]);
  });
});

describe('the first steps', () => {
  it('lead a new player to level 2 and beyond by pressing the button alone', () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const game = createGame({ seed });
      const { state } = game;
      let step = guideStep(world, state);
      expect(step?.number).toBe(1);
      for (let turn = 0; step && turn < 3000; turn += 1) {
        if (inCombat(world, state)) combatRound(game);
        else if (step.command === 'character') {
          for (const stat of ['might', 'endurance', 'precision']) playTurn(game, `train ${stat}`);
        } else playTurn(game, step.command ?? 'wait');
        step = guideStep(world, state);
      }
      expect(step).toBeUndefined();
      expect(state.character.level).toBeGreaterThan(1);
      if (state.character.level < 3) expect(state.heldCards?.some((card) => card.startsWith('jack'))).toBe(true);
    }
  });

  it('bring a jack from the scholar at the first talk, and only then', () => {
    const jacks = (seed: number) => {
      const game = createGame({ seed, startAt: 'temple' });
      const { state } = game;
      const held = () => (state.heldCards ?? []).filter((card) => card.startsWith('jack'));
      expect(held()).toEqual([]);
      playTurn(game, 'talk to scholar');
      playTurn(game, 'talk to scholar');
      expect(held()).toHaveLength(1);
      playTurn(game, `slot ${held()[0]}`);
      expect(state.character.slots).toHaveLength(1);
      return state.character.slots![0];
    };
    expect(new Set([1, 2, 3, 4, 5, 6, 7, 8].map(jacks)).size).toBeGreaterThan(1);
  });

  it('can be sent away and called back', () => {
    const game = createGame({ seed: 1 });
    playTurn(game, 'guide off');
    expect(guideStep(world, game.state)).toBeUndefined();
    playTurn(game, 'guide on');
    expect(guideStep(world, game.state)?.command).toBe('go north');
  });
});
