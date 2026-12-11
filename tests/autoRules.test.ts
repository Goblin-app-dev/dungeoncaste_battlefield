import { describe, expect, it } from 'vitest';
import { createGame, playTurn } from '@/engine/game';
import { evaluateAutoRules, type AutoRule } from '@/engine/autoRules';
import { addItem } from '@/models/character';

describe('automated combat IF/THEN rules', () => {
  it('triggers drink_hp when my HP drops below threshold and respects priority order', () => {
    const game = createGame({ seed: 7 });
    game.state.locationId = 'graveyard-road';
    const draught = Object.values(game.world.items).find((item) => item.draught && !('spirit' in item.draught))!;
    addItem(game.state.character, draught.id);
    playTurn(game, 'attack zombie');

    const rules: AutoRule[] = [
      { id: '1', enabled: true, condition: 'my_hp_lte', percent: 30, action: 'flee', target: 'self' },
      { id: '2', enabled: true, condition: 'my_hp_lte', percent: 60, action: 'drink_hp', target: 'self' },
    ];

    // At 50% HP: rule 1 (<=30%) skipped, rule 2 (<=60%) fires drink_hp
    game.state.character.hp.current = Math.floor(game.state.character.hp.max * 0.5);
    expect(evaluateAutoRules(game.world, game.state, rules)).toMatch(/^drink /);

    // At 20% HP: rule 1 (<=30%) fires flee first
    game.state.character.hp.current = Math.floor(game.state.character.hp.max * 0.2);
    expect(evaluateAutoRules(game.world, game.state, rules)).toBe('flee');
  });

  it('targets lowest HP ally for support Royal skills when ally_hp_lte matches', () => {
    const game = createGame({ seed: 9 });
    game.state.locationId = 'graveyard-road';
    game.state.character.level = 5;
    game.state.character.slots = ['jack of hearts'];
    game.state.character.locked = ['jack of hearts'];
    playTurn(game, 'attack zombie');

    const rules: AutoRule[] = [
      { id: '1', enabled: true, condition: 'ally_hp_lte', percent: 50, action: 'skill:Riptide Ward', target: 'ally' },
    ];
    const party = [
      { name: game.state.character.name, hp: { current: 50, max: 50 } },
      { name: 'Vex', hp: { current: 15, max: 40 } },
      { name: 'Sera', hp: { current: 35, max: 40 } },
    ];

    expect(evaluateAutoRules(game.world, game.state, rules, party)).toBe('Riptide Ward on Vex');
  });

  it('skips disabled rules and never double-queues when state.healing is already set', () => {
    const game = createGame({ seed: 11 });
    game.state.locationId = 'graveyard-road';
    playTurn(game, 'attack zombie');

    const disabledRule: AutoRule[] = [
      { id: '1', enabled: false, condition: 'always', percent: 100, action: 'flee', target: 'self' },
    ];
    expect(evaluateAutoRules(game.world, game.state, disabledRule)).toBeUndefined();

    const enabledRule: AutoRule[] = [
      { id: '2', enabled: true, condition: 'always', percent: 100, action: 'flee', target: 'self' },
    ];
    game.state.healing = 'healing-draught';
    expect(evaluateAutoRules(game.world, game.state, enabledRule)).toBeUndefined();
  });
});
