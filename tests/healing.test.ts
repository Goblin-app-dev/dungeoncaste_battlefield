import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { inCombat, peekMobSkill } from '@/engine/combat';
import { miniatureId, xpFor } from '@/engine/foes';
import { combatRound, createGame, playTurn } from '@/engine/game';
import { nextSteps } from '@/engine/suggest';
import { addItem, inventoryQty } from '@/models/character';
import { towerGame } from './fixtures/tower';

const MINI = miniatureId('ghoul');

function ghoulFight() {
  const game = towerGame({ seed: 5 });
  game.state.locationId = 'chapel';
  game.state.character.hp = { current: 400, max: 1000 };
  playTurn(game, 'attack ghoul');
  game.state.mobs.ghoul!.hp = 5000;
  return game;
}
const said = (turn: ReturnType<typeof combatRound>) => turn!.entries.map((entry) => entry.text).join(' ');

describe('healing in a fight', () => {
  it('is no longer something anyone can just do', () => {
    const game = ghoulFight();
    expect(playTurn(game, 'heal').execution?.text).toContain('no time for that');
    expect(game.state.healing).toBeUndefined();
    expect(said(combatRound(game))).not.toContain('bind your wounds');
  });

  it('is the same as resting outside one', () => {
    const game = towerGame();
    game.state.character.hp.current = 5;
    playTurn(game, 'heal');
    expect(game.state.resting).toBe(true);
  });
});

describe('miniatures', () => {
  it('are left by every monster, every time, and never mistaken for it', () => {
    for (const id of Object.keys(world.mobs)) expect(world.items[miniatureId(id)]?.miniature).toBeDefined();
    const game = ghoulFight();
    addItem(game.state.character, MINI);
    playTurn(game, 'attack ghoul');
    expect(game.state.combatTarget).toBe('ghoul');
    game.state.mobs.ghoul!.hp = 1;
    for (let i = 0; i < 40 && game.state.mobs.ghoul!.alive; i += 1) combatRound(game);
    expect(inventoryQty(game.state.character, MINI)).toBe(2);
  });

  it('cannot be eaten in or out of combat', () => {
    const game = ghoulFight();
    addItem(game.state.character, MINI);
    expect(playTurn(game, 'eat ghoul miniature').execution?.text).toContain('not for eating');
    expect(inventoryQty(game.state.character, MINI)).toBe(1);

    const safe = towerGame();
    safe.state.character.hp.current = 1;
    addItem(safe.state.character, MINI);
    expect(playTurn(safe, 'eat mini').execution?.text).toContain('not for eating');
    expect(inventoryQty(safe.state.character, MINI)).toBe(1);
  });

  it.each(['offer miniatures', 'offer all', 'turn in miniatures', 'sacrifice miniature', 'offer'])(
    'buy experience at the altar with "%s"',
    (input) => {
      const game = createGame({ startAt: 'temple-altar' });
      addItem(game.state.character, MINI);
      expect(nextSteps(game.world, game.state)).toContainEqual({ command: 'offer miniatures', ready: true });
      playTurn(game, input);
      expect(inventoryQty(game.state.character, MINI)).toBe(0);
      expect(game.state.character.xp).toBe(xpFor(world.mobs.ghoul!));
    },
  );

  it('takes every kind at once, and only in the temple', () => {
    const game = createGame({ startAt: 'temple-square' });
    addItem(game.state.character, MINI, 2);
    addItem(game.state.character, miniatureId('zombie'));
    expect(playTurn(game, 'offer miniatures').execution?.text).toContain('nowhere here');
    playTurn(game, 'north');
    playTurn(game, 'north');
    playTurn(game, 'offer miniatures');
    expect(game.state.character.inventory.some((entry) => world.items[entry.itemId]?.miniature)).toBe(false);
  });
});

describe('what happens by itself', () => {
  it('is off until asked for, and set by the names other MUDs use', () => {
    const game = towerGame();
    expect(game.state.auto).toBeUndefined();
    for (const [input, auto] of [
      ['wimpy 20', { flee: 20 }],
      ['autodrink 50', { flee: 20, eat: 50 }],
      ['auto flee off', { flee: 0, eat: 50 }],
      ['autoeat at 500%', { flee: 0, eat: 95 }],
      ['wimpy', { flee: 0, eat: 95 }],
    ] as const) {
      playTurn(game, input);
      expect(game.state.auto).toEqual(auto);
    }
  });

  it('drinks a healing draught once health falls to the threshold, and not before', () => {
    const game = ghoulFight();
    addItem(game.state.character, 'thin-draught');
    playTurn(game, 'autodrink 30');
    combatRound(game);
    expect(inventoryQty(game.state.character, 'thin-draught')).toBe(1);
    game.state.character.hp.current = 290;
    expect(said(combatRound(game))).toContain('thin draught');
    expect(inventoryQty(game.state.character, 'thin-draught')).toBe(0);
  });

  it('flees at the threshold, one try a beat, after healing draughts run out', () => {
    const game = ghoulFight();
    addItem(game.state.character, 'thin-draught');
    playTurn(game, 'autodrink 50');
    playTurn(game, 'wimpy 50');
    combatRound(game);
    expect(inventoryQty(game.state.character, 'thin-draught')).toBe(0);
    expect(game.state.locationId).toBe('chapel');
    game.state.character.hp.current = 300;
    for (let i = 0; i < 40 && inCombat(game.world, game.state); i += 1) {
      const beat = said(combatRound(game));
      expect(beat).not.toMatch(/You [a-z ]+ the ghoul for/);
    }
    expect(game.state.locationId).toBe('graveyard-end');
    expect(game.state.mobs.ghoul!.alive).toBe(true);
  });
});

describe('calibration exit gate', () => {
  it.each(['enter gate', 'go gate', 'go north'])('leaves calib-vestibule to temple-altar with "%s"', (cmd) => {
    const game = createGame({ startAt: 'calib-vestibule', seed: 1 });
    playTurn(game, cmd);
    expect(game.state.locationId).toBe('temple-altar');
  });
});

describe('tactical combat actions & telegraphs', () => {
  it('allows canceling or swapping a queued draught before the beat lands', () => {
    const game = ghoulFight();
    addItem(game.state.character, 'thin-draught');
    addItem(game.state.character, 'clear-draught');
    game.state.character.spirit = 20;
    playTurn(game, 'drink thin draught');
    expect(game.state.healing).toBe('thin-draught');
    // Swap to clear draught before the beat lands.
    playTurn(game, 'drink clear draught');
    expect(game.state.healing).toBe('clear-draught');
    // Cancel before the beat lands.
    expect(playTurn(game, 'cancel').entries.at(-1)!.text).toContain('Queued action canceled');
    expect(game.state.healing).toBeUndefined();
    expect(inventoryQty(game.state.character, 'thin-draught')).toBe(1);
    expect(inventoryQty(game.state.character, 'clear-draught')).toBe(1);
  });

  it('telegraphs a mob skill one beat before it fires', () => {
    const skilled = Object.values(world.mobs).find((mob) => mob.skills.length > 0)!;
    const game = createGame({ seed: 1 });
    const mob = game.state.mobs[skilled.id]!;
    mob.alive = true;
    mob.beats = skilled.skills[0]!.every - 1;
    mob.spirit = skilled.spirit;
    expect(peekMobSkill(game.state, skilled, mob)).toBe(skilled.skills[0]!.name);
  });
});
