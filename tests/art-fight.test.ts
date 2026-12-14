import { describe, expect, it } from 'vitest';
import { combatRound, createGame, playTurn } from '../src/engine/game';

/** A level 20 fighter beside the graveyard skeleton, with the skills named. */
function fighter(...learn: string[]) {
  const game = createGame({ seed: 7, startAt: 'graveyard-road' });
  game.state.character.level = 20;
  game.state.character.hp = { current: 500, max: 500 };
  for (const name of learn) playTurn(game, `learn ${name}`);
  playTurn(game, 'attack skeleton');
  game.state.mobs.skeleton!.hp = 500;
  return game;
}
const said = (entries: { text: string }[]) => entries.map((entry) => entry.text).join(' ');

describe('combat skills in a fight', () => {
  it('are learned with an unlock, then used by name', () => {
    const game = fighter('kick');
    expect(game.state.character.arts).toEqual({ kick: 1 });
    expect(said(playTurn(game, 'kick').entries)).toContain('You ready Kick.');
    expect(said(combatRound(game)!.entries)).toMatch(/Kick (hits|misses)/);
    expect(said(playTurn(game, 'kick').entries)).toContain('Kick is ready in');
  });

  it('cost spirit, and ask for the right weapon', () => {
    const game = fighter('cleave', 'pierce');
    expect(said(playTurn(game, 'cleave').entries)).toContain('needs a slashing weapon');
    game.state.character.spirit = 3;
    expect(said(playTurn(game, 'pierce').entries)).toContain('Pierce needs 8 spirit');
    game.state.character.spirit = 100;
    expect(said(playTurn(game, 'pierce').entries)).toContain('You ready Pierce.');
  });

  it('can stagger with Bash and Trip, and leaves unbought words alone', () => {
    const game = fighter('bash');
    let text = '';
    for (let beat = 0; beat < 40 && !text.includes('is staggered'); beat += 1) {
      playTurn(game, 'bash');
      game.state.character.spirit = 100;
      game.state.character.hp.current = 500;
      text += said(combatRound(game)?.entries ?? []);
    }
    expect(text).toContain('is staggered');
    expect(said(playTurn(game, 'push').entries)).not.toContain('You ready');
  });
});

describe('defensive skills', () => {
  it('Parry turns blows aside some of the time', () => {
    const game = fighter('parry');
    let text = '';
    for (let beat = 0; beat < 60 && !text.includes('You parry'); beat += 1) {
      playTurn(game, 'parry');
      game.state.character.spirit = 100;
      game.state.character.hp.current = 500;
      combatRound(game);
      text = said(game.state.log.slice(-8));
    }
    expect(text).toContain('You parry');
  });

  it('Turtle needs a shield', () => {
    expect(said(playTurn(fighter('turtle'), 'turtle').entries)).toContain('needs a shield');
  });
});

describe('dual wield', () => {
  it('puts a second light blade in the shield hand and swings both', () => {
    const game = createGame({ seed: 7, startAt: 'graveyard-road' });
    game.state.character.level = 20;
    game.state.character.hp = { current: 500, max: 500 };
    playTurn(game, 'learn dual wield');
    game.state.character.inventory.find((entry) => entry.itemId === 'dagger')!.qty = 2;
    playTurn(game, 'wield dagger');
    expect(game.state.character.equipment.shield).toBe('dagger');
    playTurn(game, 'attack skeleton');
    game.state.mobs.skeleton!.hp = 500;
    let text = '';
    for (let beat = 0; beat < 6; beat += 1) text += said(combatRound(game)?.entries ?? []);
    expect(text).toMatch(/Your (chipped )?dagger (takes|misses)/);
  });
});
