import { plainId } from '@/engine/gearGen';
import { describe, expect, it } from 'vitest';
import { combatRound, playTurn, type Game } from '@/engine/game';
import { towerGame } from './fixtures/tower';
import { aimAt, inCombat } from '@/engine/combat';
import { playerRecovery } from '@/engine/recovery';

/** Runs the pulse until `done`, as the interface does on its timer. */
function fightUntil(game: Game, done: () => boolean): void {
  game.state.character.hp = { current: 500, max: 500 };
  for (let i = 0; i < 100 && !done(); i += 1) combatRound(game);
}

describe('the graveyard', () => {
  it('is reached by walking south from the gatehouse', () => {
    const game = towerGame();
    const turn = playTurn(game, 'south');
    expect(turn.execution?.tier).toBe('success');
    expect(game.state.locationId).toBe('graveyard-north');
  });

  it('brings the player back north through the iron grate', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-north';
    playTurn(game, 'north');
    expect(game.state.locationId).toBe('gatehouse');
  });

  it('holds a skeleton that falls and leaves its blade on the ground', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';

    playTurn(game, 'attack skeleton');
    fightUntil(game, () => !game.state.mobs.skeleton!.alive);
    expect(game.state.log.map((entry) => entry.text).join(' ')).toContain('comes apart');
    expect(game.state.ground['graveyard-road']?.map((entry) => plainId(entry.itemId))).toContain('rusty-blade');
    playTurn(game, 'take rusty blade');
    expect(game.state.character.inventory.map((entry) => plainId(entry.itemId))).toContain('rusty-blade');
  });

  it('keeps fight lines out of the story scroll', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    playTurn(game, 'look');
    playTurn(game, 'attack skeleton');
    fightUntil(game, () => !game.state.mobs.skeleton!.alive);

    const story = game.state.log.filter((entry) => !entry.combat).map((entry) => entry.text);
    const fight = game.state.log.filter((entry) => entry.combat).map((entry) => entry.text);

    expect(fight.join(' ')).toContain('The skeleton comes apart');
    expect(story.join(' ')).not.toContain('The skeleton comes apart');
  });

  it('answers examine on a mob with its own description', () => {
    const game = towerGame();
    game.state.locationId = 'chapel';
    const turn = playTurn(game, 'examine ghoul');
    expect(turn.execution?.text).toContain('Pale, quick, and hungry');
  });

  it('strikes the opening blow, then waits for the pulse', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    game.state.mobs.zombie!.alive = false;
    game.state.mobs.skeleton!.hp = 100;
    const hpBefore = game.state.character.hp.current;
    const draws = game.state.draws;

    playTurn(game, 'attack skeleton');
    expect(game.state.draws).toBeGreaterThan(draws);
    expect(game.state.combat).toBe(true);
    expect(game.state.character.hp.current).toBe(hpBefore);
  });

  it('lets a ghoul be worn down over several pulses', () => {
    const game = towerGame();
    game.state.locationId = 'chapel';
    playTurn(game, 'attack ghoul');
    const turn = game.state.turn;
    fightUntil(game, () => !game.state.mobs.ghoul!.alive);
    expect(game.state.mobs.ghoul!.alive).toBe(false);
    expect(game.state.turn - turn).toBeGreaterThan(1);
  });

  it('turns hostile when an aggressive mob shares the room', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    expect(inCombat(game.world, game.state)).toBe(true);
    game.state.locationId = 'graveyard-north';
    expect(inCombat(game.world, game.state)).toBe(false);
  });
});

describe('a fight once begun', () => {
  it('runs beat by beat: one player blow, then one from every mob', () => {
    const game = towerGame();
    game.state.locationId = 'chapel';
    playTurn(game, 'attack ghoul');

    const lines = combatRound(game)!.entries.map((entry) => entry.text);
    expect(lines).toHaveLength(2);
    expect(lines[0]).toMatch(/^You (swing at|(critically )?[a-z ]+) the ghoul/);
    expect(lines[1]).toMatch(/^A Ghoul (swings at|(critically )?(grazes|hits|batters|mauls)) you/);
  });

  it('keeps the fight going after the aggressive mob falls', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    game.state.mobs.skeleton!.hp = 1000;
    playTurn(game, 'attack zombie');
    fightUntil(game, () => !game.state.mobs.zombie!.alive);

    expect(game.state.mobs.zombie?.alive).toBe(false);
    expect(inCombat(game.world, game.state)).toBe(true);
  });

  it('strikes whichever mob the player aimed at', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    playTurn(game, 'attack zombie');

    expect(aimAt(game.world, game.state, 'skeleton')).toBe(true);
    fightUntil(game, () => !game.state.mobs.skeleton!.alive);
    expect(game.state.mobs.zombie!.hp).toBe(game.world.mobs.zombie!.hp);
    expect(game.state.mobs.skeleton!.alive).toBe(false);
  });

  it('will not aim at a mob that is not in the room', () => {
    const game = towerGame();
    expect(aimAt(game.world, game.state, 'ghoul')).toBe(false);
  });

  it('ends once the room is cleared', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    playTurn(game, 'attack zombie');
    fightUntil(game, () => !inCombat(game.world, game.state));

    expect(game.state.mobs.zombie?.alive).toBe(false);
    expect(game.state.mobs.skeleton?.alive).toBe(false);
    expect(inCombat(game.world, game.state)).toBe(false);
    expect(combatRound(game)).toBeNull();
  });

  it('starts when a passive mob is struck, and keeps running', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    game.state.mobs.zombie!.alive = false;
    game.state.mobs.skeleton!.hp = 15;
    expect(inCombat(game.world, game.state)).toBe(false);

    playTurn(game, 'attack skeleton');
    expect(game.state.combat).toBe(true);
    expect(inCombat(game.world, game.state)).toBe(true);
  });

  it('can be slipped past before the first blow lands', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    playTurn(game, 'north');
    expect(game.state.locationId).toBe('graveyard-north');
    expect(inCombat(game.world, game.state)).toBe(false);
  });
});

describe('health', () => {
  it('comes back slowly once nothing is fighting', () => {
    const game = towerGame();
    game.state.character.hp.current = 10;
    for (let turn = 0; turn < 10; turn += 1) playTurn(game, 'look');
    const { hp } = game.state.character;
    expect(hp.current).toBe(10 + Math.floor((hp.max * playerRecovery(game.world, game.state)) / 10));
  });

  it('never heals past the maximum', () => {
    const game = towerGame();
    game.state.character.hp.current = game.state.character.hp.max - 1;
    for (let turn = 0; turn < 20; turn += 1) playTurn(game, 'look');
    expect(game.state.character.hp.current).toBe(game.state.character.hp.max);
  });

  it('does not heal on a turn that cost health', () => {
    const game = towerGame();
    game.state.locationId = 'cellar';
    game.state.character.hp.current = 20;
    // Searching the trapped strongbox costs three and should not be healed back.
    playTurn(game, 'search strongbox');
    expect(game.state.character.hp.current).toBe(17);
  });

  it('wakes at the fountain on one hit point', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    game.state.character.hp.current = 1;
    game.state.mobs.zombie!.hp = 1000;

    for (let i = 0; i < 100 && game.state.locationId !== 'temple-square'; i += 1) combatRound(game);
    expect(game.state.locationId).toBe('temple-square');
    expect(game.state.character.hp.current).toBe(1);
  });
});

describe('the chapel', () => {
  it('opens its unlocked door on the way through', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-end';

    const entered = playTurn(game, 'go chapel');
    expect(entered.execution?.text).toContain('and go through');
    expect(game.state.locationId).toBe('chapel');
    expect(game.state.objectStates['chapel-door']?.open).toBe(true);
  });
});
