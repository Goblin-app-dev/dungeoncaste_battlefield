import { describe, expect, it } from 'vitest';
import { createGame, playTurn } from '@/engine/game';

const developed = (level = 8) => {
  const game = createGame({ seed: 1 });
  game.state.character.level = level;
  game.state.locationId = 'temple-square';
  return game;
};
const ask = (game: ReturnType<typeof developed>, words: string) =>
  playTurn(game, words).entries.filter((entry) => entry.guide).map((entry) => entry.text).join('\n');

describe('the guide', () => {
  it('reminds of unspent points, names a hunting ground and the way there', () => {
    const said = ask(developed(), 'guide');
    expect(said).toContain('stat point');
    expect(said).toMatch(/Hunt in .+, levels \d+ to \d+\..+Start with: go /);
  });
  it('answers about an area, a stat and a help word', () => {
    expect(ask(developed(), 'guide where is haon-dor')).toContain('levels 3 to 6');
    expect(ask(developed(), 'guide what does wits do?')).toContain('Your Wits is');
    expect(ask(developed(), 'guide how do i rest')).toMatch(/rest/i);
    expect(ask(developed(), 'guide zzz qqq')).toContain('I do not know that one');
  });
  it('says nothing of points once they are spent', () => {
    const game = developed(1);
    for (let n = 0; n < 60; n += 1) playTurn(game, 'train might');
    expect(ask(game, 'guide points')).not.toMatch(/stat point/);
  });
});
