import { attributeValue } from '../src/models/character';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { lootSpots } from '@/components/battlefieldLoot';
import { TERRAIN_PLATES, plateFor } from '@/data/battlefield-terrain';
import { ACTIVE_SKILLS } from '@/data/skills';
import { world as defaultWorld } from '@/data/world';
import { closeAndStrike, inCombat, mobSwings, playerSpirit, settleSpirit, stepAway, strikeMob } from '@/engine/combat';
import { combatRound, createGame, playTurn, type Game } from '@/engine/game';
import { applyEffects } from '@/engine/rules';
import { fightOf, skillWait, skillsReady } from '@/engine/royalFight';
import {
  BATTLEFIELD_COLS,
  BATTLEFIELD_ROWS,
  beginBattlefield,
  PLAYER_UNIT,
  canReachTarget,
  canStandOn,
  canUseMonsterSkill,
  canUseRoyalSkill,
  chebyshev,
  arrivalSide,
  checkPlayerTargetReach,
  classifyWeaponRange,
  clearBattlefield,
  distanceBetween,
  ensureBattlefield,
  getLegalMoveSquares,
  movePath,
  getMonsterSkillSpec,
  getRoyalSkillSpec,
  inWeaponRange,
  isUnitPlayerControlled,
  terrainOf,
  mobMove,
  moveUnit,
  playerMove,
  refreshBeatBattlefield,
  removeBattlefieldUnit,
  sameCoord,
  stepUnitAway,
  stepUnitCloser,
  unitAt,
  weaponRange,
  type SkillRange,
} from '@/engine/battlefield';
import type { BattlefieldState, ItemDefinition, World } from '@/models/types';
import { randomCharacter } from './fixtures/roster';

const graveyard = (entryWorld: World = defaultWorld): Game =>
  createGame({ world: entryWorld, startAt: 'graveyard-road' });

/** Sets Agility, whatever the gear adds, so the player has this many squares a beat. */
const giveMove = (game: Game, squares: number): Game => {
  game.state.character.attributes.agility = 0;
  const gear = attributeValue(game.world, game.state.character, 'agility');
  game.state.character.attributes.agility = (squares - 1) * 10 - gear;
  return game;
};

const bow: ItemDefinition = {
  id: 'test-bow',
  name: 'A Test Bow',
  shortName: 'bow',
  description: 'A bow strung for the test range.',
  keywords: ['bow'],
  slot: 'weapon',
  damage: [2, 4],
  rangeType: 'missile',
};

const armed: World = { ...defaultWorld, items: { ...defaultWorld.items, [bow.id]: bow } };

describe('the battlefield grid', () => {
  it('measures distance as the larger of the two steps, so a diagonal is one', () => {
    expect(chebyshev({ col: 0, row: 0 }, { col: 0, row: 0 })).toBe(0);
    expect(chebyshev({ col: 0, row: 0 }, { col: 1, row: 1 })).toBe(1);
    expect(chebyshev({ col: 0, row: 0 }, { col: 2, row: 1 })).toBe(2);
    expect(chebyshev({ col: 2, row: 1 }, { col: 5, row: 4 })).toBe(3);
    expect(chebyshev({ col: 5, row: 4 }, { col: 2, row: 1 })).toBe(3);
  });

  it('is ten columns by six rows', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state);
    expect(battlefield.cols).toBe(10);
    expect(battlefield.rows).toBe(6);
    expect(BATTLEFIELD_COLS).toBe(10);
    expect(BATTLEFIELD_ROWS).toBe(6);
  });
});

describe('weapon range', () => {
  it('melee touches only a neighbour', () => {
    expect(inWeaponRange('melee', 1)).toBe(true);
    expect(inWeaponRange('melee', 0)).toBe(false);
    expect(inWeaponRange('melee', 2)).toBe(false);
  });

  it('reach touches a neighbour or one square beyond', () => {
    expect(inWeaponRange('reach', 1)).toBe(true);
    expect(inWeaponRange('reach', 2)).toBe(true);
    expect(inWeaponRange('reach', 3)).toBe(false);
  });

  it('missile needs a gap and cannot strike a neighbour', () => {
    expect(inWeaponRange('missile', 1)).toBe(false);
    expect(inWeaponRange('missile', 2)).toBe(true);
    expect(inWeaponRange('missile', 7)).toBe(true);
  });

  it('is melee for a fist or a plain blade, and what the weapon says otherwise', () => {
    const game = graveyard();
    expect(weaponRange(game.world, game.state)).toBe('melee');

    const archer = createGame({ world: armed, startAt: 'graveyard-road' });
    archer.state.character.equipment.weapon = bow.id;
    expect(weaponRange(archer.world, archer.state)).toBe('missile');
  });
});

describe('Move', () => {
  it('gives the player 1 square, and one more for every 10 Agility', () => {
    const game = graveyard();
    game.state.character.attributes.agility = 0;
    const gear = attributeValue(game.world, game.state.character, 'agility');
    for (const [agility, squares] of [[0, 1], [9, 1], [10, 2], [25, 3], [49, 5], [50, 6]] as const) {
      game.state.character.attributes.agility = agility - gear;
      expect(playerMove(game.world, game.state)).toBe(squares);
    }
  });

  it('takes a monster from its own word, its description, or the usual 3', () => {
    const plain = { ...defaultWorld.mobs.skeleton!, description: 'Old bones in rotten mail.' };
    expect(mobMove(plain)).toBe(3);
    expect(mobMove(defaultWorld.mobs.zombie)).toBe(2);
    expect(mobMove(defaultWorld.mobs.ghoul)).toBe(4);
    expect(mobMove({ ...defaultWorld.mobs.skeleton!, move: 4 })).toBe(4);
    expect(mobMove(undefined)).toBe(3);
  });
});

describe('starting placement', () => {
  it('puts the player against the left wall and the monsters against the right', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state);

    const player = battlefield.units[PLAYER_UNIT]!;
    expect(player.col).toBe(0);
    expect(player.row).toBe(Math.floor((battlefield.rows - 1) / 2));
    expect(player.side).toBe('player');

    expect(battlefield.units.skeleton?.col).toBe(9);
    expect(battlefield.units.zombie?.col).toBe(9);
    expect(battlefield.units.skeleton?.side).toBe('monster');
  });

  it('keeps the two sides left and right whichever door the room has', () => {
    const fromSouth = graveyard();
    fromSouth.state.locationId = 'graveyard-north';
    const battlefield = ensureBattlefield(fromSouth.world, fromSouth.state);
    expect(battlefield.units[PLAYER_UNIT]?.col).toBe(0);
    expect(battlefield.units[PLAYER_UNIT]?.row).toBe(Math.floor((battlefield.rows - 1) / 2));
  });

  it('rebuilds a field saved under an older grid', () => {
    const game = graveyard();
    ensureBattlefield(game.world, game.state);
    game.state.battlefield!.cols = 10;
    game.state.battlefield!.rows = 12;

    const rebuilt = ensureBattlefield(game.world, game.state);
    expect(rebuilt.rows).toBe(6);
    expect(rebuilt.units[PLAYER_UNIT]?.col).toBe(0);
    expect(rebuilt.units.skeleton?.col).toBe(9);
  });

  it('is plain data, so a save or a shared world carries it', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state);
    expect(JSON.parse(JSON.stringify(battlefield))).toEqual(battlefield);
  });
});

describe('moving on the grid', () => {
  it('spends Move for the distance crossed', () => {
    const game = giveMove(graveyard(), 3);
    const battlefield = ensureBattlefield(game.world, game.state);
    const player = battlefield.units[PLAYER_UNIT]!;

    expect(moveUnit(game.state, PLAYER_UNIT, player.col + 1, player.row + 1)).toBe(true);
    expect(player.move).toBe(playerMove(game.world, game.state) - 1);
    expect(moveUnit(game.state, PLAYER_UNIT, player.col + 1, player.row + 1)).toBe(true);
    expect(player.move).toBe(playerMove(game.world, game.state) - 2);
  });

  it('gives no extra Move when a fight settles with a foe still on the grid', () => {
    const game = giveMove(graveyard(), 1);
    const battlefield = ensureBattlefield(game.world, game.state);
    const player = battlefield.units[PLAYER_UNIT]!;
    settleSpirit(game.state);
    expect(player.move).toBe(1);
  });

  it('refuses a step further than the Move left', () => {
    const game = giveMove(graveyard(), 3);
    const battlefield = ensureBattlefield(game.world, game.state);
    const player = battlefield.units[PLAYER_UNIT]!;
    expect(player.move).toBe(3);
    expect(moveUnit(game.state, PLAYER_UNIT, player.col + 4, player.row)).toBe(false);
    expect(player.col).toBe(0);
  });

  it('refuses a square another unit holds, and the edge of the grid', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state);
    const player = battlefield.units[PLAYER_UNIT]!;
    const skeleton = battlefield.units.skeleton!;
    player.col = skeleton.col - 1;
    player.row = skeleton.row;

    expect(unitAt(battlefield, skeleton.col, skeleton.row)?.id).toBe('skeleton');
    expect(moveUnit(game.state, PLAYER_UNIT, skeleton.col, skeleton.row)).toBe(false);
    expect(moveUnit(game.state, PLAYER_UNIT, BATTLEFIELD_COLS, skeleton.row)).toBe(false);
    expect(moveUnit(game.state, PLAYER_UNIT, player.col, player.row)).toBe(false);
  });
});

describe('closing the distance', () => {
  it('walks into reach and swings, in the one command', () => {
    const game = giveMove(graveyard(), 3);
    const battlefield = ensureBattlefield(game.world, game.state);
    const skeleton = battlefield.units.skeleton!;
    const player = battlefield.units[PLAYER_UNIT]!;
    player.col = skeleton.col - 3;
    player.row = skeleton.row;

    const outcome = closeAndStrike(game.world, game.state, 'skeleton');

    expect(distanceBetween(battlefield, PLAYER_UNIT, 'skeleton')).toBe(1);
    expect(outcome.tier).not.toBe('neutral');
    expect(outcome.text).not.toMatch(/cannot reach/i);
    expect(player.move).toBe(playerMove(game.world, game.state) - 2);
    expect(skeleton.col).toBe(BATTLEFIELD_COLS - 1);
  });

  it('backs a bow off to two squares and fires', () => {
    const game = createGame({ world: armed, startAt: 'graveyard-road' });
    game.state.character.equipment.weapon = bow.id;
    const battlefield = ensureBattlefield(game.world, game.state);
    battlefield.units[PLAYER_UNIT]!.col = battlefield.units.skeleton!.col - 1;
    battlefield.units[PLAYER_UNIT]!.row = battlefield.units.skeleton!.row;
    expect(distanceBetween(battlefield, PLAYER_UNIT, 'skeleton')).toBe(1);

    const outcome = closeAndStrike(game.world, game.state, 'skeleton');

    expect(distanceBetween(battlefield, PLAYER_UNIT, 'skeleton')).toBe(2);
    expect(outcome.tier).not.toBe('neutral');
    expect(outcome.text).not.toMatch(/cannot reach|too close/i);
  });

  it('closes as far as the Move allows, and strikes nothing', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state);
    battlefield.units[PLAYER_UNIT]!.move = 1;
    const hp = game.state.mobs.skeleton!.hp;

    const outcome = closeAndStrike(game.world, game.state, 'skeleton');

    expect(distanceBetween(battlefield, PLAYER_UNIT, 'skeleton')).toBe(BATTLEFIELD_COLS - 2);
    expect(game.state.mobs.skeleton!.hp).toBe(hp);
    expect(outcome.text).toMatch(/close on/i);
  });

  it('walks straight in rather than drifting sideways', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state);
    const player = battlefield.units[PLAYER_UNIT]!;
    const skeleton = battlefield.units.skeleton!;
    player.col = 0;
    player.row = 5;
    player.move = 3;
    skeleton.col = BATTLEFIELD_COLS - 1;
    skeleton.row = 5;

    closeAndStrike(game.world, game.state, 'skeleton');

    expect(player.row).toBe(5);
    expect(player.col).toBe(3);
    expect(player.move).toBe(0);
  });

  it('strikes where it stands when the foe is already in reach', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state);
    const player = battlefield.units[PLAYER_UNIT]!;
    player.col = battlefield.units.skeleton!.col - 1;
    player.row = battlefield.units.skeleton!.row;
    const move = player.move;

    const outcome = closeAndStrike(game.world, game.state, 'skeleton');

    expect(player.col).toBe(battlefield.units.skeleton!.col - 1);
    expect(player.move).toBe(move);
    expect(outcome.tier).not.toBe('neutral');
  });
});

describe('the beat', () => {
  it('gives every unit its Move back', () => {
    const game = giveMove(graveyard(), 3);
    const battlefield = ensureBattlefield(game.world, game.state);
    const player = battlefield.units[PLAYER_UNIT]!;
    moveUnit(game.state, PLAYER_UNIT, 3, 2);
    expect(player.move).toBe(0);

    refreshBeatBattlefield(game.world, game.state);
    expect(player.move).toBe(playerMove(game.world, game.state));
    expect(battlefield.beat).toBe(1);
  });

  it('drops the fallen from the grid', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state);
    game.state.mobs.zombie!.alive = false;

    refreshBeatBattlefield(game.world, game.state);
    expect(battlefield.units.zombie).toBeUndefined();
    game.state.mobs.skeleton!.alive = false;
    removeBattlefieldUnit(game.state, 'skeleton');
    // The square is free at once, but the token stays to draw the blow that felled it.
    const fallen = battlefield.units.skeleton!;
    expect(fallen.dying).toBe(true);
    expect(canStandOn(battlefield, fallen.col, fallen.row)).toBe(true);
    refreshBeatBattlefield(game.world, game.state);
    expect(battlefield.units.skeleton).toBeUndefined();
  });

  it('preserves positions when attacking a remaining mob on an open grid, and allows unlimited free movement while non-hostile', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state, 'skeleton');
    const player = battlefield.units[PLAYER_UNIT]!;
    // Kill the skeleton, leaving zombie non-hostile/unengaged on the open grid
    game.state.mobs.skeleton!.alive = false;
    removeBattlefieldUnit(game.state, 'skeleton');
    game.state.mobs.zombie!.engaged = false;
    battlefield.spent = true;
    player.move = 3;

    // Unlimited free movement while no remaining mob is hostile/engaged
    expect(moveUnit(game.state, PLAYER_UNIT, 3, 2)).toBe(true);
    expect(moveUnit(game.state, PLAYER_UNIT, 6, 4)).toBe(true);
    expect(moveUnit(game.state, PLAYER_UNIT, 5, 3)).toBe(true);
    expect(player.col).toBe(5);
    expect(player.row).toBe(3);

    const zombiePos = { col: battlefield.units.zombie!.col, row: battlefield.units.zombie!.row };

    // Initiating a new attack on the remaining mob does NOT reset positions
    beginBattlefield(game.world, game.state, 'zombie');
    expect(battlefield.units[PLAYER_UNIT]!.col).toBe(5);
    expect(battlefield.units[PLAYER_UNIT]!.row).toBe(3);
    expect(battlefield.units.zombie!.col).toBe(zombiePos.col);
    expect(battlefield.units.zombie!.row).toBe(zombiePos.row);
    expect(battlefield.spent).toBeUndefined();
  });

  it('leaves nothing behind when the fight is over', () => {
    const game = graveyard();
    ensureBattlefield(game.world, game.state);
    clearBattlefield(game.state);
    expect(game.state.battlefield).toBeUndefined();
  });
});

describe('fighting by typing', () => {
  const field = () => {
    const game = giveMove(graveyard(), 3);
    ensureBattlefield(game.world, game.state);
    return game;
  };
  const said = (game: Game, from: number) => game.state.log.slice(from).map((entry) => entry.text);

  it('draws the field, with the player and the foes on it', () => {
    const game = field();
    const from = game.state.log.length;
    playTurn(game, 'grid');
    const lines = said(game, from);
    const last = String.fromCharCode(65 + BATTLEFIELD_COLS - 1);
    expect(lines.join('\n')).toContain(`Columns A to ${last}`);
    expect(lines.join('\n')).toMatch(/@ is you at A\d, with 3 Move left this beat/);
    expect(lines.join('\n')).toContain(`S is A Skeleton at ${last}`);
    expect(lines.filter((line) => /^\s*\d+ [.A-Za-z@ ]+$/.test(line))).toHaveLength(BATTLEFIELD_ROWS);
  });

  it('steps a square for Move, and not for a turn', () => {
    const game = field();
    const player = game.state.battlefield!.units[PLAYER_UNIT]!;
    const started = { col: player.col, row: player.row, move: player.move };
    const from = game.state.log.length;
    playTurn(game, 'step east');
    expect(player.col).toBe(started.col + 1);
    expect(player.row).toBe(started.row);
    expect(player.move).toBe(started.move - 1);
    // A turn would bring blows; a step brings only the step.
    expect(said(game, from)).toEqual([
      'step east',
      `You step east to ${String.fromCharCode(65 + player.col)}${player.row + 1}. ${player.move} Move left this beat.`,
    ]);
  });

  it('walks the corners too, and stops at the edge and at a foe', () => {
    const game = field();
    const player = game.state.battlefield!.units[PLAYER_UNIT]!;
    player.col = 0;
    player.row = 0;
    player.move = 9;
    const from = game.state.log.length;
    playTurn(game, 'step northwest');
    expect(said(game, from).at(-1)).toBe('That is the edge of the field.');

    const foe = Object.values(game.state.battlefield!.units).find((unit) => unit.side === 'monster')!;
    foe.col = 1;
    foe.row = 0;
    const before = game.state.log.length;
    playTurn(game, 'step east');
    expect(said(game, before).at(-1)).toBe('Something is standing there.');
    expect(player.col).toBe(0);
  });

  it('refuses a step with no Move left, and a step that names no direction', () => {
    const game = field();
    const player = game.state.battlefield!.units[PLAYER_UNIT]!;
    player.move = 0;
    const from = game.state.log.length;
    playTurn(game, 'step east');
    expect(said(game, from).at(-1)).toBe('You have no Move left this beat.');

    player.move = 3;
    const next = game.state.log.length;
    playTurn(game, 'step');
    expect(said(game, next).at(-1)).toMatch(/Step which way/);
  });

  it('has no field to draw or walk when nobody is fighting', () => {
    const game = graveyard();
    expect(game.state.battlefield).toBeUndefined();
    const from = game.state.log.length;
    playTurn(game, 'grid');
    playTurn(game, 'step north');
    expect(said(game, from)).toEqual([
      'grid',
      'You are not fighting on a grid. There is no field to show.',
      'step north',
      'You are not fighting on a grid.',
    ]);
  });
});

describe('the ground a fight is fought on', () => {
  it('takes its plate from the area each room belongs to', () => {
    const game = graveyard();
    const plate = (areaTitle: string) =>
      Object.values(game.world.locations).find((room) => room.area === areaTitle)!.terrain;
    expect(game.world.locations['graveyard-road']!.terrain).toBe('ruins');
    expect(plate('Midgaard')).toBe('street');
    expect(plate('Calibration Wing 10023')).toBe('dungeon');
    expect(plate('the sewers')).toBe('dungeon');
    expect(plate('Saltreach')).toBe('water');
    expect(terrainOf(game.world, game.state)).toBe('ruins');
  });

  it('lets one room say otherwise, and draws the field on that', () => {
    const game = graveyard();
    const room = game.world.locations['graveyard-road']!;
    const before = room.terrain;
    room.terrain = 'snow';
    expect(terrainOf(game.world, game.state)).toBe('snow');
    expect(ensureBattlefield(game.world, game.state).terrain).toBe('snow');
    room.terrain = before;
  });

  it('says which side a way comes in by, and nothing about a stair', () => {
    expect(arrivalSide('north')).toBe('south');
    expect(arrivalSide('east')).toBe('west');
    expect(arrivalSide('West')).toBe('east');
    expect(arrivalSide('southwest')).toBeUndefined();
    expect(arrivalSide('up the stairs')).toBeUndefined();
    expect(arrivalSide()).toBeUndefined();
  });

  it('records the door the player walked in by, without moving the walls', () => {
    const game = graveyard();
    playTurn(game, 'north');
    expect(game.state.locationId).toBe('graveyard-north');
    expect(game.state.arrivedFrom).toBe('south');
    const battlefield = ensureBattlefield(game.world, game.state);
    // The field is a stage: the player holds the left wall whatever door was used.
    expect(battlefield.units[PLAYER_UNIT]!.col).toBe(0);
  });

  it('holds the left wall even when the player walked in from the north', () => {
    const game = graveyard();
    game.state.arrivedFrom = 'north';
    const outcome = strikeMob(game.world, game.state, 'skeleton');
    expect(outcome.tier).toBe('failure');
    const battlefield = game.state.battlefield!;
    expect(battlefield.units[PLAYER_UNIT]!.col).toBe(0);
    expect(chebyshev(battlefield.units[PLAYER_UNIT]!, battlefield.units.skeleton!)).toBe(1);
  });

  it('forgets the side when a move names no way, as a recall or a journey does', () => {
    const game = graveyard();
    game.state.arrivedFrom = 'north';
    applyEffects([{ type: 'move', to: 'temple-square' }], game.world, game.state);
    expect(game.state.locationId).toBe('temple-square');
    expect(game.state.arrivedFrom).toBeUndefined();
  });

  it('names the ground when it draws the field', () => {
    const game = graveyard();
    ensureBattlefield(game.world, game.state);
    const from = game.state.log.length;
    playTurn(game, 'grid');
    expect(game.state.log.slice(from).map((entry) => entry.text).join(' ')).toContain('on broken stone');
  });
});

describe('reaching a target', () => {
  it('says a melee blow cannot cross the room, and does not walk the grid for you', () => {
    const game = graveyard();
    game.state.character.equipment.ranged = null;
    ensureBattlefield(game.world, game.state);
    expect(checkPlayerTargetReach(game.world, game.state, 'skeleton')).toEqual({
      ok: false,
      distance: BATTLEFIELD_COLS - 1,
      range: 'melee',
    });

    const stood = { ...game.state.battlefield!.units[PLAYER_UNIT] };
    const health = game.state.mobs.skeleton!.hp;
    const outcome = strikeMob(game.world, game.state, 'skeleton');
    expect(outcome.tier).toBe('failure');
    expect(outcome.text).toMatch(/cannot reach/i);
    expect(game.state.battlefield!.units[PLAYER_UNIT]).toMatchObject({ col: stood.col, row: stood.row });
    expect(game.state.mobs.skeleton!.hp).toBe(health);
  });

  it('lets a missile weapon cross the room but not strike a neighbour', () => {
    const game = createGame({ world: armed, startAt: 'graveyard-road' });
    game.state.character.equipment.weapon = bow.id;
    const battlefield = ensureBattlefield(game.world, game.state);

    expect(checkPlayerTargetReach(game.world, game.state, 'skeleton')).toEqual({
      ok: true,
      distance: BATTLEFIELD_COLS - 1,
      range: 'missile',
    });
    battlefield.units[PLAYER_UNIT]!.col = battlefield.units.skeleton!.col - 1;
    expect(checkPlayerTargetReach(game.world, game.state, 'skeleton').ok).toBe(false);
  });
});

describe('a fight on the grid', () => {
  it('opens the battlefield with the first blow, the foe in reach', () => {
    const game = graveyard();
    game.state.character.hp = { current: 500, max: 500 };
    game.state.mobs.skeleton!.hp = 1000;

    playTurn(game, 'attack skeleton');
    const battlefield = game.state.battlefield!;
    expect(battlefield.units[PLAYER_UNIT]).toBeDefined();
    expect(battlefield.units.skeleton).toBeDefined();
    expect(checkPlayerTargetReach(game.world, game.state, 'skeleton').ok).toBe(true);

    // A neighbour costs nothing to strike, and every beat starts whole.
    combatRound(game);
    expect(battlefield.units[PLAYER_UNIT]!.move).toBe(playerMove(game.world, game.state));
  });

  it('leaves the battlefield standing once the room is cleared, until the player closes it', () => {
    const game = graveyard();
    game.state.character.hp = { current: 500, max: 500 };
    game.state.mobs.skeleton!.hp = 1;
    game.state.mobs.zombie!.alive = false;

    playTurn(game, 'attack skeleton');
    expect(game.state.battlefield).toBeDefined();
    for (let beat = 0; beat < 100 && inCombat(game.world, game.state); beat += 1) combatRound(game);
    // The last blow does not take the grid away: the player shuts it.
    expect(game.state.mobs.skeleton!.alive).toBe(false);
    expect(game.state.battlefield).toBeDefined();
    clearBattlefield(game.state);
    expect(game.state.battlefield).toBeUndefined();
  });
});

/* ------------------------------------------------------- skill targeting */

/** A grid with the player at (2,2) and foes a step, two, and five away. */
function standoff(): BattlefieldState {
  return {
    cols: 8,
    rows: 5,
    beat: 0,
    units: {
      player: { id: PLAYER_UNIT, side: 'player', col: 2, row: 2, move: 3 },
      near: { id: 'near', side: 'monster', col: 3, row: 2, move: 2 },
      mid: { id: 'mid', side: 'monster', col: 4, row: 2, move: 2 },
      far: { id: 'far', side: 'monster', col: 7, row: 2, move: 2 },
    },
  };
}

const ROYAL_RANGES: [string, SkillRange][] = [
  ['Sever', 'melee1'],
  ['Frost Lash', 'melee1'],
  ['Shadow Lunge', 'melee2'],
  ['Pinpoint Spike', 'melee1'],
  ['Cinder Smash', 'melee1'],
  ['Searing Brand', 'melee1'],
  ['Spire Thrust', 'all-enemies'],
  ['Shrapnel Snare', 'melee1'],
  ['Meteor Charge', 'melee2'],
  ['Sympathetic Lance', 'ranged'],
  ['Gale Cleave', 'adjacent-all'],
  ['Rime Squall', 'all-enemies'],
  ['Riposte', 'melee1'],
  ['Tide Surge', 'all-enemies'],
  ['Soul Tether', 'support-one'],
  ['Spring of Grace', 'support-all'],
  ['Riptide Ward', 'melee1'],
  ['Undertow', 'melee1'],
  ['Mending Tide', 'support-one'],
  ['Crushing Blow', 'melee1'],
  ['Obsidian Sanctum', 'support-all'],
  ['Brace Impact', 'melee1'],
  ['Pyre Detonation', 'all-enemies'],
  ['Blazing Ring', 'all-enemies'],
  ['Roar of Defiance', 'support-all'],
];

const MONSTER_RANGES: [string, SkillRange][] = [
  ['Swinging Arm', 'melee2'],
  ['Wing Buffet', 'melee2'],
  ['Vinegar Spray', 'ranged'],
  ['Worrying Bite', 'melee1'],
  ['Husking Jaws', 'melee1'],
  ['Rusted Cleave', 'adjacent-all'],
  ['Dead Weight', 'melee1'],
  ['Carrion Bite', 'melee1'],
  ['Starved Bite', 'melee1'],
  ['Venom Bite', 'melee1'],
  ['Crushing Legs', 'melee2'],
  ['Drink Deep', 'melee1'],
  ['Antler Charge', 'charge'],
  ['Black Arrow', 'ranged'],
  ['Marching Beat', 'melee1'],
  ['Riding Cut', 'melee1'],
  ['Piercing Gaze', 'ranged'],
  ['Scalding Pipe', 'melee1'],
  ['Hurled Rock', 'ranged'],
  ['Heavy Bash', 'melee1'],
  ['Savage Bite', 'melee1'],
  ['Cinder Bolt', 'ranged'],
  ['Venomous Strike', 'melee1'],
  ['Gnaw', 'melee1'],
  ['Pounce', 'charge'],
  ['Ambush', 'melee1'],
  ['Frenzy', 'adjacent-all'],
];

describe('Royal Skill reach', () => {
  it('has a spec for every Royal Skill a card grants', () => {
    for (const skill of ACTIVE_SKILLS) expect(getRoyalSkillSpec(skill.name), skill.name).toBeDefined();
  });

  it('knows each skill by its exact name and reach', () => {
    for (const [name, range] of ROYAL_RANGES) {
      expect(getRoyalSkillSpec(name)?.range, name).toBe(range);
    }
    expect(getRoyalSkillSpec('sever')).toBeUndefined();
  });

  it('lets a melee skill strike only a neighbour', () => {
    const battlefield = standoff();
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Sever', 'near')).toBe(true);
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Sever', 'mid')).toBe(false);
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Sever', 'far')).toBe(false);
  });

  it('lets a lunge reach two squares and steps the player in', () => {
    const battlefield = standoff();
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Shadow Lunge', 'mid')).toBe(true);
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Shadow Lunge', 'far')).toBe(false);
    expect(getRoyalSkillSpec('Shadow Lunge')?.step).toBe(1);

    // The near foe holds the straight line, so the step goes around it.
    expect(stepUnitCloser(battlefield, PLAYER_UNIT, 'mid', 1)).toBe(1);
    expect(battlefield.units[PLAYER_UNIT]).toMatchObject({ col: 3, row: 1 });
    expect(battlefield.units[PLAYER_UNIT]!.move).toBe(3);
    expect(chebyshev(battlefield.units[PLAYER_UNIT]!, battlefield.units.mid!)).toBe(1);
  });

  it('gives Meteor Charge the same two squares and step', () => {
    const battlefield = standoff();
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Meteor Charge', 'mid')).toBe(true);
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Meteor Charge', 'far')).toBe(false);
    expect(getRoyalSkillSpec('Meteor Charge')?.step).toBe(1);
  });

  it('needs a gap for a ranged skill', () => {
    const battlefield = standoff();
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Sympathetic Lance', 'mid')).toBe(true);
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Sympathetic Lance', 'far')).toBe(true);
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Sympathetic Lance', 'near')).toBe(false);
  });

  it('sweeps only what is beside the player with Gale Cleave', () => {
    const battlefield = standoff();
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Gale Cleave')).toBe(true);
    battlefield.units.near!.col = 7;
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Gale Cleave')).toBe(false);
  });

  it('reaches every foe on the grid with a storm', () => {
    const battlefield = standoff();
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Spire Thrust')).toBe(true);
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Rime Squall')).toBe(true);
    for (const id of ['near', 'mid', 'far']) delete battlefield.units[id];
    expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, 'Spire Thrust')).toBe(false);
  });

  it('asks no distance of a support skill', () => {
    const battlefield = standoff();
    for (const name of ['Soul Tether', 'Spring of Grace', 'Mending Tide', 'Obsidian Sanctum', 'Roar of Defiance']) {
      expect(canUseRoyalSkill(battlefield, PLAYER_UNIT, name), name).toBe(true);
    }
  });

  it('restricts nothing when there is no grid', () => {
    expect(canUseRoyalSkill(undefined, PLAYER_UNIT, 'Sever', 'far')).toBe(true);
  });
});

describe('Monster Skill reach', () => {
  it('knows each skill by its exact name and reach', () => {
    for (const [name, range] of MONSTER_RANGES) {
      expect(getMonsterSkillSpec(name)?.range, name).toBe(range);
    }
    expect(getMonsterSkillSpec('Strike')).toBeUndefined();
  });

  it('lets Swinging Arm, Wing Buffet and Crushing Legs reach two squares', () => {
    const battlefield = standoff();
    for (const name of ['Swinging Arm', 'Wing Buffet', 'Crushing Legs']) {
      expect(canUseMonsterSkill(battlefield, 'mid', name, PLAYER_UNIT), name).toBe(true);
    }
    expect(canUseMonsterSkill(battlefield, 'far', 'Wing Buffet', PLAYER_UNIT)).toBe(false);
  });

  it('will not loose an arrow at a neighbour', () => {
    const battlefield = standoff();
    for (const name of ['Vinegar Spray', 'Black Arrow', 'Piercing Gaze', 'Hurled Rock', 'Cinder Bolt']) {
      expect(canUseMonsterSkill(battlefield, 'mid', name, PLAYER_UNIT), name).toBe(true);
      expect(canUseMonsterSkill(battlefield, 'near', name, PLAYER_UNIT), name).toBe(false);
    }
  });

  it('cleaves and frenzies only what is beside it', () => {
    const battlefield = standoff();
    expect(canUseMonsterSkill(battlefield, 'near', 'Rusted Cleave', PLAYER_UNIT)).toBe(true);
    expect(canUseMonsterSkill(battlefield, 'mid', 'Frenzy', PLAYER_UNIT)).toBe(false);
    expect(canUseMonsterSkill(battlefield, 'near', 'Frenzy', PLAYER_UNIT)).toBe(true);
  });

  it('charges and pounces by closing the ground first', () => {
    const battlefield = standoff();
    expect(getMonsterSkillSpec('Antler Charge')?.step).toBe('move');
    expect(getMonsterSkillSpec('Pounce')?.step).toBe(1);

    // Antler Charge: up to its Move, and no further.
    battlefield.units.far!.move = 3;
    expect(stepUnitCloser(battlefield, 'far', PLAYER_UNIT, battlefield.units.far!.move)).toBe(3);
    expect(battlefield.units.far!.col).toBe(4);
    expect(battlefield.units.far!.move).toBe(3);

    // Pounce: one square, then only a neighbour is in reach.
    const pounce = standoff();
    pounce.units.mid!.move = 4;
    expect(stepUnitCloser(pounce, 'mid', PLAYER_UNIT, 1)).toBe(1);
    expect(chebyshev(pounce.units.mid!, pounce.units[PLAYER_UNIT]!)).toBe(1);
  });

  it('steps around a square another unit holds', () => {
    const battlefield = standoff();
    battlefield.units.blocker = { id: 'blocker', side: 'monster', col: 6, row: 2, move: 0 };
    expect(stepUnitCloser(battlefield, 'far', PLAYER_UNIT, 1)).toBe(1);
    expect(battlefield.units.far!.col).toBe(6);
    expect(battlefield.units.far!.row).toBe(1);
  });
});

describe('skill reach in a fight', () => {
  it('refuses a Royal Skill out of reach, spending neither spirit nor its wait', () => {
    const game = randomCharacter(5, 4);
    const { state } = game;
    state.locationId = 'graveyard-road';
    state.mobs.zombie!.alive = false;
    state.character.slots = state.character.locked = ['king of spades'];
    state.character.spirit = 60;
    playTurn(game, 'attack skeleton');

    const battlefield = state.battlefield!;
    battlefield.units[PLAYER_UNIT]!.col = 0;
    battlefield.units.skeleton!.col = 7;

    const sever = skillsReady(state).find((each) => each.name === 'Sever')!;
    expect(playTurn(game, 'sever').entries.at(-1)!.text).toContain('cannot reach');
    expect(state.healing).toBeUndefined();
    expect(playerSpirit(state)).toBe(60);

    // Queued anyway, the beat refuses it and the wait stays clear.
    state.healing = 'skill:Sever';
    const said = combatRound(game)!.entries.map((entry) => entry.text).join(' ');
    expect(said).toContain('cannot reach');
    expect(playerSpirit(state)).toBeGreaterThanOrEqual(60);
    expect(skillWait(state, sever)).toBe(0);
  });

  it('sweeps only the foes beside the player with Gale Cleave', () => {
    const game = randomCharacter(5, 4);
    const { state } = game;
    state.locationId = 'graveyard-road';
    state.character.slots = state.character.locked = ['king of spades'];
    state.character.spirit = 100;
    state.character.hp = { current: 500, max: 500 };
    playTurn(game, 'attack skeleton');

    const battlefield = state.battlefield!;
    battlefield.units[PLAYER_UNIT]!.col = 2;
    battlefield.units[PLAYER_UNIT]!.row = 2;
    Object.assign(battlefield.units.skeleton!, { col: 3, row: 2 });
    Object.assign(battlefield.units.zombie!, { col: 7, row: 2 });
    state.mobs.skeleton!.hp = 500;
    state.mobs.zombie!.hp = 500;

    playTurn(game, 'gale cleave');
    combatRound(game);
    expect(state.mobs.skeleton!.hp).toBeLessThan(500);
    expect(state.mobs.zombie!.hp).toBe(500);
  });

  it('skips a monster skill it cannot reach, keeps its spirit, and closes in', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state);
    const def = game.world.mobs.skeleton!;
    const mob = game.state.mobs.skeleton!;
    mob.alive = true;
    mob.beats = def.skills[0]!.every - 1;
    mob.spirit = def.spirit;
    battlefield.units.skeleton!.col = 7;
    battlefield.units.skeleton!.row = 2;

    mobSwings(game.world, game.state, [{ id: 'skeleton', def, state: mob }]);
    expect(mob.spirit).toBe(def.spirit);
    expect(battlefield.units.skeleton!.col).toBeLessThan(7);
  });
});

/* --------------------------------------------- leading a group, and the grid */

/** An open grid: the player west, one foe east, room between them. */
function open(): BattlefieldState {
  return {
    cols: 8,
    rows: 5,
    beat: 1,
    units: {
      player: { id: PLAYER_UNIT, side: 'player', col: 0, row: 2, move: 3 },
      far: { id: 'far', side: 'monster', col: 7, row: 2, move: 4 },
    },
  };
}

describe('Synthetic Anomaly leader control', () => {
  const party = () => {
    const game = graveyard();
    game.state.battlefield = {
      cols: 8,
      rows: 5,
      beat: 1,
      units: {
        player: { id: PLAYER_UNIT, side: 'player', col: 0, row: 2, move: 3 },
        anomaly: { id: 'anomaly', side: 'player', col: 1, row: 1, move: 2 },
        skeleton: { id: 'skeleton', side: 'monster', col: 7, row: 2, move: 1 },
      },
    };
    return game;
  };

  it('takes orders for the group, and for nobody else', () => {
    const battlefield = party().state.battlefield!;
    expect(isUnitPlayerControlled(battlefield, PLAYER_UNIT)).toBe(true);
    expect(isUnitPlayerControlled(battlefield, 'anomaly')).toBe(true);
    expect(isUnitPlayerControlled(battlefield, 'skeleton')).toBe(false);
  });

  it('spends the anomaly’s own Move, and leaves the player standing', () => {
    const game = party();
    const battlefield = game.state.battlefield!;
    expect(moveUnit(game.state, 'anomaly', 3, 1)).toBe(true);
    expect(battlefield.units.anomaly!.move).toBe(0);
    expect(battlefield.units[PLAYER_UNIT]!.move).toBe(3);
    expect(moveUnit(game.state, 'anomaly', 4, 1)).toBe(false);
  });

  it('will not walk onto a square another unit holds', () => {
    const game = party();
    expect(moveUnit(game.state, PLAYER_UNIT, 1, 1)).toBe(false);
    expect(moveUnit(game.state, PLAYER_UNIT, 7, 2)).toBe(false);
    expect(moveUnit(game.state, PLAYER_UNIT, 2, 2)).toBe(true);
  });

  it('shows every square an anomaly may step to, and no more', () => {
    const battlefield = party().state.battlefield!;
    const cells = getLegalMoveSquares(battlefield, 'anomaly', ['player', 'anomaly', 'skeleton']);
    expect(cells).toContainEqual({ col: 3, row: 1 });
    expect(cells).not.toContainEqual({ col: 4, row: 1 });
    expect(cells.some((cell) => sameCoord(cell, { col: 0, row: 2 }))).toBe(false);
  });
});

describe('the grid through a fight', () => {
  it('frees the square of a mob that falls', () => {
    const game = graveyard();
    const battlefield = ensureBattlefield(game.world, game.state, 'skeleton');
    const fallen = { col: battlefield.units.skeleton!.col, row: battlefield.units.skeleton!.row };
    expect(canStandOn(battlefield, fallen.col, fallen.row)).toBe(false);

    removeBattlefieldUnit(game.state, 'skeleton');
    expect(unitAt(battlefield, fallen.col, fallen.row)).toBeUndefined();
    expect(canStandOn(battlefield, fallen.col, fallen.row)).toBe(true);
  });

  it('gives a mob that joins mid-fight a square no one else holds', () => {
    const game = graveyard();
    game.state.mobs.zombie!.alive = false;
    const battlefield = ensureBattlefield(game.world, game.state, 'skeleton');
    expect(battlefield.units.zombie).toBeUndefined();

    game.state.mobs.zombie!.alive = true;
    game.state.mobs.zombie!.dormant = false;
    refreshBeatBattlefield(game.world, game.state);

    expect(battlefield.units.zombie).toBeDefined();
    const squares = Object.values(battlefield.units).map((unit) => `${unit.col},${unit.row}`);
    expect(new Set(squares).size).toBe(squares.length);
  });

  it('takes the whole grid away when the fight ends', () => {
    const game = graveyard();
    ensureBattlefield(game.world, game.state);
    clearBattlefield(game.state);
    expect(game.state.battlefield).toBeUndefined();
  });
});

describe('what a weapon reaches', () => {
  it('reads the weapon it is given, and calls a bare hand melee', () => {
    expect(classifyWeaponRange(undefined)).toBe('melee');
    expect(classifyWeaponRange({ rangeType: 'reach' })).toBe('reach');
    expect(classifyWeaponRange({ rangeType: 'missile' })).toBe('missile');
  });

  it('has the item data say how far every weapon reaches', () => {
    const missile = /\b(bow|crossbow|sling|javelin|dart|throwing)\b/i;
    const reach = /\b(spear|pike|lance|halberd|glaive|polearm|harpoon|trident)\b/i;
    for (const item of Object.values(defaultWorld.items)) {
      if (item.slot !== 'weapon') continue;
      const words = `${item.name} ${item.keywords.join(' ')}`;
      if (missile.test(words)) expect(item.rangeType, item.id).toBe('missile');
      else if (reach.test(words)) expect(item.rangeType, item.id).toBe('reach');
    }
  });

  it('changes reach the moment the weapon changes', () => {
    const battlefield = standoff();
    expect(canReachTarget(battlefield, PLAYER_UNIT, 'far', 'melee')).toBe(false);
    expect(canReachTarget(battlefield, PLAYER_UNIT, 'far', 'reach')).toBe(false);
    expect(canReachTarget(battlefield, PLAYER_UNIT, 'far', 'missile')).toBe(true);
    expect(canReachTarget(battlefield, PLAYER_UNIT, 'mid', 'reach')).toBe(true);
    expect(canReachTarget(battlefield, PLAYER_UNIT, 'near', 'missile')).toBe(false);
    expect(distanceBetween(battlefield, PLAYER_UNIT, 'far')).toBe(5);
  });
});

describe('closing the ground', () => {
  it('walks a lunge or a charge in until it is a neighbour', () => {
    const battlefield = open();
    expect(stepUnitCloser(battlefield, PLAYER_UNIT, 'far', 3)).toBe(3);
    expect(chebyshev(battlefield.units[PLAYER_UNIT]!, battlefield.units.far!)).toBe(4);
    expect(stepUnitCloser(battlefield, PLAYER_UNIT, 'far', 3)).toBe(3);
    expect(chebyshev(battlefield.units[PLAYER_UNIT]!, battlefield.units.far!)).toBe(1);
    expect(stepUnitCloser(battlefield, PLAYER_UNIT, 'far', 3)).toBe(0);
  });

  it('backs a bowman off a square when the player is on top of it', () => {
    const battlefield = open();
    Object.assign(battlefield.units.far!, { col: 1, row: 2 });
    expect(chebyshev(battlefield.units.far!, battlefield.units[PLAYER_UNIT]!)).toBe(1);

    expect(stepUnitAway(battlefield, 'far', PLAYER_UNIT, 1)).toBe(1);
    expect(chebyshev(battlefield.units.far!, battlefield.units[PLAYER_UNIT]!)).toBe(2);
  });
});

describe('the plates the field is drawn on', () => {
  const grounds = Object.keys(TERRAIN_PLATES) as (keyof typeof TERRAIN_PLATES)[];

  it('has a plate for each of the ten grounds, and the file is really there', () => {
    expect(grounds.sort()).toEqual(['canyon', 'cave', 'desert', 'dungeon', 'forest', 'hall', 'ruins', 'snow', 'street', 'water']);
    for (const ground of grounds) {
      const file = fileURLToPath(new URL(`../public${TERRAIN_PLATES[ground]}`, import.meta.url));
      expect(existsSync(file), `${ground} plate missing at ${TERRAIN_PLATES[ground]}`).toBe(true);
    }
  });

  it('draws an old field, saved before plates existed, on the hall', () => {
    expect(plateFor(undefined)).toBe(TERRAIN_PLATES.hall);
    expect(plateFor('snow')).toBe(TERRAIN_PLATES.snow);
  });

  it('is reached by some room in the world, so no plate is dead art', () => {
    const { world: own, state } = createGame({ seed: 1 });
    const seen = new Set<string>();
    for (const id of Object.keys(own.locations)) {
      state.locationId = id;
      seen.add(terrainOf(own, state));
    }
    expect([...seen].sort()).toEqual(['canyon', 'cave', 'desert', 'dungeon', 'forest', 'hall', 'ruins', 'snow', 'street', 'water']);
  });

  it('follows the assignments: each kind of place gets the ground it is drawn as', () => {
    const { world: own, state } = createGame({ seed: 1 });
    const groundAt = (room: string) => {
      state.locationId = room;
      return terrainOf(own, state);
    };
    // One room per ground, from `battlefield_map_assignments`.
    expect(groundAt('calib-cell')).toBe('dungeon'); // Calibration Wing 10023
    expect(groundAt('temple-square')).toBe('street'); // Midgaard's square
    expect(groundAt('graveyard-north')).toBe('ruins'); // the graveyard
    expect(groundAt('blizzard-pass-pass')).toBe('snow'); // Blizzard Pass
    expect(groundAt('ylsrim-bazaar')).toBe('desert'); // Ylsrim's bazaar
    expect(groundAt('elemental-canyon-9201')).toBe('canyon'); // the canyon floor
    expect(groundAt('saltreach-jetty')).toBe('water'); // the shore
    expect(groundAt('mine-end')).toBe('cave'); // the mines
  });
});

describe('the path of a drag', () => {
  const open = (move: number): BattlefieldState => {
    const board = standoff();
    board.units = { player: { ...board.units.player!, col: 0, row: 0, move } };
    return board;
  };

  it('ends where it is let go, when that is within Move', () => {
    expect(movePath(open(3), 'player', { col: 2, row: 1 }).at(-1)).toEqual({ col: 2, row: 1 });
  });

  it('stops as far that way as Move reaches', () => {
    const path = movePath(open(3), 'player', { col: 8, row: 4 });
    expect(path).toHaveLength(3);
    expect(path.at(-1)).toEqual({ col: 3, row: 2 });
  });

  it('is empty on the starting square, and with no Move left', () => {
    expect(movePath(open(3), 'player', { col: 0, row: 0 })).toEqual([]);
    expect(movePath(open(0), 'player', { col: 4, row: 0 })).toEqual([]);
  });
});

describe('leaving someone’s reach', () => {
  const beside = () => {
    const game = giveMove(graveyard(), 3);
    const battlefield = ensureBattlefield(game.world, game.state);
    const player = battlefield.units[PLAYER_UNIT]!;
    const foe = battlefield.units.skeleton!;
    player.col = foe.col - 1;
    player.row = foe.row;
    game.state.mobs.skeleton!.engaged = true;
    game.state.combat = true;
    fightOf(game.state);
    return { game, player };
  };
  const swung = (game: Game) => game.state.log.filter((entry) => /turn your back/.test(entry.text)).length;

  it('gives them one free blow a beat', () => {
    const { game, player } = beside();
    expect(stepAway(game.world, game.state, PLAYER_UNIT, player.col - 1, player.row)).toBe(true);
    expect(swung(game)).toBe(1);
    stepAway(game.world, game.state, PLAYER_UNIT, player.col + 1, player.row);
    stepAway(game.world, game.state, PLAYER_UNIT, player.col - 1, player.row);
    expect(swung(game)).toBe(1);
  });

  it('gives nothing to someone slipping away', () => {
    const { game, player } = beside();
    game.state.fight!.slip = game.state.fight!.beat + 1;
    stepAway(game.world, game.state, PLAYER_UNIT, player.col - 1, player.row);
    expect(swung(game)).toBe(0);
  });
});

describe('loot lying on the grid', () => {
  const squares = (spots: { col: number; row: number }[]) => spots.map((spot) => [spot.col, spot.row]);

  it('lays each item on the empty square nearest the middle', () => {
    expect(squares(lootSpots(3, 3, 4, () => false, false))).toEqual([
      [1, 1],
      [1, 0],
      [0, 1],
      [2, 1],
    ]);
  });

  it('gives every item a square of its own', () => {
    const spots = lootSpots(3, 3, 9, () => false, false);
    expect(new Set(spots.map((spot) => `${spot.col},${spot.row}`)).size).toBe(9);
  });

  it('keeps off the squares a unit stands on', () => {
    const spots = lootSpots(3, 3, 2, (col, row) => col === 1 && row === 1, false);
    expect(squares(spots)).toEqual([
      [1, 0],
      [0, 1],
    ]);
  });

  it('finds no room on a full grid', () => {
    expect(lootSpots(3, 3, 2, () => true, false)).toEqual([]);
  });

  it('draws the columns the other way round on a mirrored grid', () => {
    const plain = lootSpots(4, 1, 2, () => false, false);
    const mirrored = lootSpots(4, 1, 2, () => false, true);
    expect(squares(plain)).toEqual(squares(mirrored));
    expect(plain.map((spot) => spot.left)).toEqual(['25%', '50%']);
    expect(mirrored.map((spot) => spot.left)).toEqual(['50%', '25%']);
    expect(mirrored.map((spot) => spot.top)).toEqual(plain.map((spot) => spot.top));
  });
});
