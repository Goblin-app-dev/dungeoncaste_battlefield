import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createGame, playTurn } from '../src/engine/game';
import { ActionPanel } from '../src/components/ActionPanel';

function drawActionPanel(fighting: boolean) {
  const game = createGame({ seed: 7, startAt: 'graveyard-road' });
  if (fighting) playTurn(game, 'attack skeleton');

  return renderToStaticMarkup(
    <ActionPanel
      world={game.world}
      state={game.state}
      fighting={fighting}
      ways={[]}
      steps={[]}
      hints={[]}
      onAim={() => {}}
      onCommand={() => {}}
      onTap={() => {}}
      menu={() => ({
        'aria-haspopup': 'menu',
        onPointerDown: () => {},
        onPointerMove: () => {},
        onPointerUp: () => {},
        onPointerCancel: () => {},
        onPointerLeave: () => {},
        onClickCapture: () => {},
        onContextMenu: () => {},
        onKeyDown: () => {},
      })}
      onSkill={() => {}}
    />,
  );
}

describe('weapon stance tile ordering', () => {
  it.each([
    ['exploration', false, 'Room actions'],
    ['combat', true, 'Combat commands'],
  ])('puts weapon stance first in the %s action grid', (_mode, fighting, label) => {
    const markup = drawActionPanel(fighting);
    const gridLabel = markup.indexOf(`aria-label="${label}"`);
    const firstButton = markup.indexOf('<button', gridLabel);
    const buttonOpening = markup.slice(firstButton, markup.indexOf('>', firstButton));

    expect(gridLabel).toBeGreaterThanOrEqual(0);
    expect(buttonOpening).toContain('aria-label="Weapon stance:');
  });
});
