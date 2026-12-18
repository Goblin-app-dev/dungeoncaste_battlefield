import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createGame, playTurn } from '../src/engine/game';
import { ensureBattlefield } from '../src/engine/battlefield';
import { mobsHere } from '../src/engine/combat';
import { BattlefieldOverlay } from '../src/components/BattlefieldOverlay';

/** A fight on the graveyard road, with the board already drawn. */
function fighting() {
  const game = createGame({ seed: 7, startAt: 'graveyard-road' });
  playTurn(game, 'attack skeleton');
  ensureBattlefield(game.world, game.state);
  return game;
}

const draw = (game: ReturnType<typeof createGame>) =>
  renderToStaticMarkup(
    <BattlefieldOverlay world={game.world} state={game.state} mobs={mobsHere(game.world, game.state)} />,
  );

describe('the battle board', () => {
  it('draws the tokens of the fight', () => {
    const markup = draw(fighting());
    expect(markup).toContain('battlefield');
    expect(markup).toContain('skeleton');
  });

  it('keeps Move and weapon stance out of the battlefield header', () => {
    const markup = draw(fighting());
    expect(markup).not.toContain('battlefield__move');
    expect(markup).not.toContain('battlefield__stance');
  });

  it('draws loot lying on the grid, which a killed monster leaves behind', () => {
    const game = fighting();
    const itemId = Object.keys(game.world.items)[0]!;
    game.state.ground[game.state.locationId] = [{ itemId, qty: 1 }];
    const markup = draw(game);
    expect(markup).toContain('battlefield__loot');
  });

  it('draws the board on a reload, where the fight is over but the grid stays', () => {
    const game = fighting();
    const itemId = Object.keys(game.world.items)[0]!;
    game.state.ground[game.state.locationId] = [{ itemId, qty: 1 }];
    game.state.fight = undefined;
    game.state.combatTarget = undefined;
    expect(() => draw(game)).not.toThrow();
  });
});
