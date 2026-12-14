import { describe, expect, it } from 'vitest';
import { createGame, playTurn } from '../src/engine/game';

const said = (entries: { text: string }[]) => entries.map((each) => each.text).join(' ');

describe('non-combat skills', () => {
  it('bandages a wound between fights, and then has to wait', () => {
    const game = createGame({ seed: 4 });
    game.state.character.skills.firstaid = 1;
    game.state.character.hp = { current: 10, max: 100 };
    expect(said(playTurn(game, 'bandage').entries)).toMatch(/recover 2\d/);
    expect(said(playTurn(game, 'bandage').entries)).toMatch(/still fresh|not hurt/);
  });

  it('needs a point before it does anything', () => {
    const game = createGame({ seed: 4 });
    expect(said(playTurn(game, 'bandage').entries)).toMatch(/not trained/);
    expect(said(playTurn(game, 'tracks').entries)).toMatch(/not trained/);
  });

  it('takes a skill point for each', () => {
    const game = createGame({ seed: 4 });
    game.state.character.level = 10;
    for (const name of ['disarm', 'haggling', 'first aid', 'tracking']) playTurn(game, `train ${name} 1`);
    expect(game.state.character.training).toMatchObject({ disarm: 1, haggling: 1, firstaid: 1, tracking: 1 });
  });
});
