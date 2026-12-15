import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { validateWorld, visibleExits } from '@/models/world';
import { playTurn, searchRound, type Game  } from '@/engine/game';
import { towerGame } from './fixtures/tower';
import { buildContext } from '@/engine/rules';
import { drawAt } from '@/engine/chance';
import { inspectWorld } from '@/engine/inspector';

/** Seed whose first `count` draws a skilled character always succeeds at. */
function safeSeed(count: number): number {
  for (let seed = 0; seed < 200000; seed += 1) {
    let safe = true;
    for (let index = 0; index < count; index += 1) {
      if (drawAt(seed, index) >= 95) {
        safe = false;
        break;
      }
    }
    if (safe) return seed;
  }
  throw new Error('no safe seed');
}

function capableGame(): Game {
  return towerGame({
    seed: safeSeed(40),
    character: {
      name: 'Tester',
      attributes: { might: 5, precision: 5, agility: 5, endurance: 5, wits: 5, resolve: 5 },
      skills: { athletics: 100, lockpicking: 100, perception: 100, combat: 100 },
    },
  });
}

function texts(game: Game, input: string): string[] {
  return playTurn(game, input).entries.map((entry) => entry.text);
}

/** Searches the room and lets the clock run until it is done. */
function sweep(game: ReturnType<typeof towerGame>): void {
  playTurn(game, 'search');
  for (let i = 0; i < 50 && searchRound(game); i += 1);
}

describe('watchtower content', () => {
  it('validates cleanly', () => {
    expect(validateWorld(world)).toEqual([]);
  });

  it('has no orphans or missing actions', () => {
    const summary = inspectWorld(world);
    expect(summary.orphans).toEqual([]);
    expect(summary.unusedActions).toEqual([]);
    expect(summary.locations).toBe(Object.keys(world.locations).length);
    expect(summary.objects).toBeGreaterThanOrEqual(15);
    expect(summary.items).toBeGreaterThanOrEqual(8);
  });

  it('gives every location a description, keywords and at least one exit', () => {
    for (const location of Object.values(world.locations)) {
      expect(location.description.length, location.id).toBeGreaterThan(40);
      expect(location.keywords.length, location.id).toBeGreaterThan(0);
      expect(location.exits.length, location.id).toBeGreaterThan(0);
      expect(location.map, location.id).toBeDefined();
    }
  });

  it('gives every object keywords and a description', () => {
    for (const object of Object.values(world.objects)) {
      expect(object.keywords.length, object.id).toBeGreaterThan(0);
      expect(object.description.length, object.id).toBeGreaterThan(10);
      for (const actionId of object.actions) {
        expect(world.actions[actionId], `${object.id} -> ${actionId}`).toBeDefined();
      }
    }
  });
});

describe('playthrough', () => {
  it('starts outside the gatehouse with starting gear', () => {
    const game = towerGame();
    expect(game.state.locationId).toBe('gatehouse');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toEqual([
      'dagger',
      'short-bow',
      't-shirt',
      'jeans',
      'athletic-shoes',
      'tinderbox',
    ]);
    expect(texts(game, 'look').join(' ')).toContain('Ivy, rubble');
  });

  it('blocks the door until it is opened', () => {
    const game = towerGame();
    const blocked = playTurn(game, 'go door');
    expect(blocked.execution?.ok).toBe(false);
    expect(blocked.execution?.text).toContain('shut fast');
    expect(game.state.locationId).toBe('gatehouse');
  });

  it('sweeps every searchable thing in the room, a turn at a time', () => {
    const game = towerGame();
    const before = game.state.turn;
    const swept = playTurn(game, 'search');
    expect(swept.execution?.text).toBe('You search the room, one thing at a time.');
    expect(game.state.turn).toBe(before);

    // Ivy on the first tick, rubble on the second, and nothing left for a third.
    const first = searchRound(game)!.entries.map((entry) => entry.text).join(' ');
    expect(first).toContain('Thick Ivy');
    expect(first).not.toContain('Rubble');
    expect(game.state.discovered).toContain('rusted-hook');
    expect(game.state.turn).toBe(before + 1);

    const second = searchRound(game)!.entries.map((entry) => entry.text).join(' ');
    expect(second).toContain('Rubble');
    expect(second).toContain('searched everything');
    expect(game.state.turn).toBe(before + 2);
    expect(searchRound(game)).toBeNull();
  });

  it('leaves nothing in a room beyond the reach of a sweep', () => {
    for (const location of Object.values(towerGame().world.locations)) {
      const game = towerGame();
      game.state.locationId = location.id;
      for (const id of location.mobs ?? []) game.state.mobs[id]!.alive = false;
      sweep(game);

      const hidden = location.objects.filter((id) => world.objects[id]?.hidden);
      for (const id of hidden) {
        expect(
          game.state.discovered,
          `${id} in ${location.id} survives a sweep`,
        ).toContain(id);
      }
    }
  });

  it('shows what a thing looks like before what searching it turns up', () => {
    const game = capableGame();
    game.state.locationId = 'hall';

    const searched = playTurn(game, 'search armor');
    const text = searched.execution?.text ?? '';
    expect(text.startsWith('The armor is empty')).toBe(true);
    expect(text).toContain('a brass key lies in the dark inside it');
  });

  it('leaves an armed trap alone when sweeping a room', () => {
    const game = capableGame();
    game.state.locationId = 'cellar';
    const hp = game.state.character.hp.current;

    sweep(game);
    const text = game.state.log.map((entry) => entry.text).join(' ');
    expect(text).toContain('You leave the strongbox alone');
    expect(game.state.objectStates['strongbox']?.trap).toBeUndefined();
    expect(game.state.character.hp.current).toBe(hp);
  });

  it('plays the tower end to end with commands only', () => {
    const game = capableGame();

    // Gatehouse: find the key, open the door, go in.
    expect(texts(game, 'search ivy').join(' ')).toContain('rusted hook');
    expect(game.state.discovered).toContain('rusted-hook');

    playTurn(game, 'take hook');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toContain('iron-key');

    expect(playTurn(game, 'unlock door with key').execution?.ok).toBe(true);
    expect(playTurn(game, 'open door').execution?.ok).toBe(true);
    const entered = playTurn(game, 'go door');
    expect(entered.moved).toBe(true);
    expect(game.state.locationId).toBe('hall');
    expect(entered.entries.map((entry) => entry.text)).toContain('Watchtower Ground Floor');

    // Chest is locked until picked.
    const locked = playTurn(game, 'open chest');
    expect(locked.execution?.ok).toBe(false);
    expect(locked.execution?.text).toContain('locked');

    expect(playTurn(game, 'pick lock on chest').execution?.ok).toBe(true);
    const opened = playTurn(game, 'open chest');
    expect(opened.execution?.ok).toBe(true);
    expect(opened.execution?.text).toContain('Silver Locket');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).not.toContain('silver-locket');
    playTurn(game, 'get all chest');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toContain('silver-locket');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toContain('journal-page');

    // Armor hides a brass key.
    playTurn(game, 'search armor');
    expect(game.state.discovered).toContain('armor-cavity');
    const takenKey = playTurn(game, 'take brass key');
    expect(takenKey.execution?.text).toBe('You take the brass key.');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toContain('brass-key');

    // Wall gives up a letter.
    expect(playTurn(game, 'push wall').execution?.ok).toBe(true);
    expect(game.state.discovered).toContain('sealed-letter');
    playTurn(game, 'take letter');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toContain('sealed-letter');

    // Footprints lead to the cellar.
    expect(playTurn(game, 'follow the footprints carefully').execution?.ok).toBe(true);
    expect(game.state.discovered).toContain('trapdoor');
    playTurn(game, 'open trapdoor');
    const descended = playTurn(game, 'go down');
    expect(descended.moved).toBe(true);
    expect(game.state.locationId).toBe('cellar');

    // Strongbox is locked and trapped: look, disarm, then open.
    expect(playTurn(game, 'unlock strongbox with brass key').execution?.ok).toBe(true);
    expect(playTurn(game, 'examine strongbox').execution?.text).toContain('needle');
    for (let attempt = 0; attempt < 20; attempt += 1) {
      const trap = game.state.objectStates['strongbox']?.trap;
      if (trap === 'disarmed' || trap === 'sprung') break;
      playTurn(game, 'disarm strongbox');
    }
    expect(playTurn(game, 'open strongbox').execution?.ok).toBe(true);
    expect(game.state.objectStates['strongbox']?.looted).toBe(true);

    // Back up, then climb to the bell floor.
    playTurn(game, 'go up');
    expect(game.state.locationId).toBe('hall');
    const climbed = playTurn(game, 'climb staircase');
    expect(climbed.moved).toBe(true);
    expect(game.state.locationId).toBe('upper');

    playTurn(game, 'search nest');
    expect(game.state.discovered).toContain('raven-feather');
    playTurn(game, 'take feather');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toContain('raven-feather');

    // Everything visited, nothing broken.
    expect(game.state.visited.sort()).toEqual(['cellar', 'gatehouse', 'hall', 'upper']);
    expect(game.state.gameOver).toBe(false);
    expect(validateWorld(world)).toEqual([]);
  });

  it('offers the commands an answer points at, so they can be tapped', () => {
    const game = towerGame();

    const examined = playTurn(game, 'examine ivy');
    expect(examined.execution?.hints).toContain('search ivy');
    expect(examined.execution?.text).toContain('Try: search ivy');

    const looked = playTurn(game, 'look');
    expect(looked.execution?.hints ?? []).toEqual([]);
  });

  it('lets the wall be searched the way its prose suggests', () => {
    const game = towerGame();
    game.state.locationId = 'hall';

    const examined = playTurn(game, 'examine wall');
    expect(examined.execution?.text).toContain('something pale wedged in it');
    expect(examined.execution?.text).toContain('Try: search wall, push wall');

    const searched = playTurn(game, 'search wall');
    expect(searched.entries.some((entry) => entry.kind === 'discovery')).toBe(true);
    expect(game.state.discovered).toContain('sealed-letter');

    const taken = playTurn(game, 'take letter');
    expect(taken.execution?.text).toBe('You take the sealed letter.');
    expect(game.state.character.inventory.map((entry) => entry.itemId)).toContain('sealed-letter');
  });

  it('treats go as generic movement', () => {
    const game = capableGame();
    game.state.locationId = 'cellar';

    const well = playTurn(game, 'go well');
    expect(well.execution?.tier).toBe('failure');
    expect(well.execution?.text).toContain('not a passage');
    expect(game.state.locationId).toBe('cellar');

    const oneWay = playTurn(game, 'go');
    expect(oneWay.execution?.tier).not.toBe('failure');
    expect(game.state.locationId).toBe('hall');

    game.state.locationId = 'hall';
    const many = playTurn(game, 'go');
    expect(many.execution).toBeUndefined();
    expect(many.error?.message).toContain('Exits:');
  });

  it('climbs the staircase when go names it', () => {
    const game = towerGame();
    game.state.locationId = 'hall';
    for (let attempt = 0; attempt < 20 && game.state.locationId !== 'upper'; attempt += 1) {
      playTurn(game, 'go staircase');
    }
    expect(game.state.locationId).toBe('upper');
  });

  it('springs the strongbox trap when it is searched or opened', () => {
    const game = capableGame();
    game.state.locationId = 'cellar';
    const hpBefore = game.state.character.hp.current;

    const searched = playTurn(game, 'search strongbox');
    expect(searched.execution?.tier).toBe('failure');
    expect(searched.execution?.text).toContain('needle snaps up');
    expect(game.state.objectStates['strongbox']?.trap).toBe('sprung');
    expect(game.state.character.hp.current).toBe(hpBefore - 3);

    // The sprung trap is spent, so a second search is safe.
    const again = playTurn(game, 'search strongbox');
    expect(again.execution?.text).not.toContain('needle');
  });

  it('lets a careful look and a steady hand disarm the trap', () => {
    const game = capableGame();
    game.state.locationId = 'cellar';

    const blind = playTurn(game, 'disarm strongbox');
    expect(blind.execution?.tier).toBe('failure');
    expect(blind.execution?.text).toContain('look closely');

    const look = playTurn(game, 'examine strongbox');
    expect(look.execution?.text).toContain('needle sits in the lock plate');
    expect(game.state.objectStates['strongbox']?.trapSeen).toBe(true);

    for (let attempt = 0; attempt < 20 && game.state.objectStates['strongbox']?.trap !== 'disarmed'; attempt += 1) {
      playTurn(game, 'disarm strongbox');
    }
    expect(game.state.objectStates['strongbox']?.trap).toBe('disarmed');

    // Opening the disarmed box touches off nothing.
    const opened = playTurn(game, 'open strongbox');
    expect(opened.execution?.text).toContain('locked');
    expect(game.state.objectStates['strongbox']?.trap).toBe('disarmed');
  });

  it('refuses to climb or enter the well instead of climbing the trapdoor', () => {
    const game = towerGame();
    game.state.locationId = 'cellar';

    const climbed = playTurn(game, 'climb well');
    expect(climbed.execution?.tier).toBe('failure');
    expect(climbed.execution?.text).toContain('Only the bucket goes down there');
    expect(game.state.locationId).toBe('cellar');

    const entered = playTurn(game, 'enter well');
    expect(entered.execution?.tier).toBe('failure');
    expect(entered.execution?.text).toContain('not a passage');
    expect(game.state.locationId).toBe('cellar');

    const chest = playTurn(game, 'climb strongbox');
    expect(chest.execution?.text).toBe('You cannot climb the strongbox.');
    expect(game.state.locationId).toBe('cellar');
  });

  it('takes the trapdoor when the trapdoor is named', () => {
    const game = capableGame();
    game.state.locationId = 'hall';
    game.state.discovered.push('trapdoor');
    game.state.objectStates['trapdoor'] = { open: true };

    const down = playTurn(game, 'descend trapdoor');
    expect(down.execution?.text).toContain('down through the trapdoor');
    expect(game.state.locationId).toBe('cellar');

    let up = playTurn(game, 'climb trapdoor');
    for (let attempt = 0; attempt < 20 && game.state.locationId !== 'hall'; attempt += 1) {
      up = playTurn(game, 'climb trapdoor');
    }
    expect(game.state.locationId).toBe('hall');
    expect(up.execution?.text).toContain('up through the trapdoor');
  });

  it('still climbs the staircase by name', () => {
    const game = towerGame();
    game.state.locationId = 'hall';
    const up = playTurn(game, 'climb staircase');
    if (game.state.locationId !== 'upper') {
      // Athletics can fail; the point is that it never lands on another exit.
      expect(up.execution?.tier).toBe('failure');
      expect(up.execution?.text).toContain('grip');
    }
  });

  it('hides the trapdoor exit until the trapdoor is found', () => {
    const game = towerGame();
    game.state.locationId = 'hall';

    const before = visibleExits(game.world, game.state, 'hall').map((exit) => exit.label);
    expect(before).toEqual(['door', 'staircase']);

    const look = playTurn(game, 'look');
    expect(look.execution?.text).not.toContain('Exits');
    expect(look.execution?.text).not.toContain('trapdoor');

    const refused = playTurn(game, 'go trapdoor');
    expect(refused.moved).toBe(false);
    expect(refused.entries.map((entry) => entry.text).join(' ')).not.toContain('closed');

    for (let attempt = 0; attempt < 20 && !game.state.discovered.includes('trapdoor'); attempt += 1) {
      playTurn(game, 'follow footprints');
    }
    const after = visibleExits(game.world, game.state, 'hall').map((exit) => exit.label);
    expect(after).toEqual(['door', 'staircase', 'trapdoor']);

    const map = playTurn(game, 'map');
    const line = map.entries.map((entry) => entry.text).join(' ');
    expect(line).toContain('trapdoor');
  });

  it('keeps undiscovered exits out of the map command', () => {
    const game = towerGame();
    game.state.locationId = 'hall';
    const line = playTurn(game, 'map').entries.map((entry) => entry.text).join(' ');
    expect(line).toContain('staircase');
    expect(line).not.toContain('trapdoor');
  });

  it('opens and reads the letter without lying about its seal', () => {
    const game = towerGame();
    game.state.locationId = 'hall';
    playTurn(game, 'search wall');
    playTurn(game, 'take letter');

    const sealed = playTurn(game, 'read letter');
    expect(sealed.execution?.text).toContain('never been opened');

    const opened = playTurn(game, 'open letter');
    expect(opened.execution?.text).toContain('break the wax');

    const read = playTurn(game, 'read letter');
    expect(read.execution?.text).toContain('the bell rang at the third hour');
    expect(read.execution?.text).not.toContain('never been opened');

    const again = playTurn(game, 'open letter');
    expect(again.execution?.tier).toBe('failure');
    expect(again.execution?.text).toContain('already open');
  });

  it('keeps the letter open when it is carried away', () => {
    const game = towerGame();
    game.state.locationId = 'hall';
    playTurn(game, 'search wall');
    playTurn(game, 'open letter');
    playTurn(game, 'take letter');

    expect(playTurn(game, 'read letter').execution?.text).toContain(
      'the bell rang at the third hour',
    );
  });

  it('refuses to open an item that has no inside', () => {
    const game = towerGame();
    playTurn(game, 'search ivy');
    playTurn(game, 'take key');

    const opened = playTurn(game, 'open key');
    expect(opened.execution?.tier).toBe('failure');
    expect(opened.execution?.text).toBe('Iron Key is not something that opens.');
  });

  it('keeps a named staircase out of the trapdoor exit', () => {
    const game = towerGame();
    game.state.locationId = 'hall';

    const refused = playTurn(game, 'descend staircase');
    expect(refused.execution?.text).toBe('The staircase does not lead down from here.');
    expect(game.state.locationId).toBe('hall');

    game.state.locationId = 'upper';
    let text = '';
    for (let attempt = 0; attempt < 20 && game.state.locationId !== 'hall'; attempt += 1) {
      text = playTurn(game, 'descend staircase').execution?.text ?? '';
    }
    expect(game.state.locationId).toBe('hall');
    expect(text).toBe('You make your way down the staircase.');
  });

  it('describes a staircase by travel direction, not by verb', () => {
    const climb = world.actions['climb']!;
    const success = { chance: 95, tier: 'success' as const };

    const upstairs = towerGame();
    const tower = upstairs.world;
    upstairs.state.locationId = 'hall';
    expect(
      climb.resolve!(buildContext(tower, upstairs.state, { action: climb }, success)).text,
    ).toBe('You make your way up the staircase.');

    const downstairs = towerGame();
    downstairs.state.locationId = 'upper';
    const down = climb.resolve!(buildContext(tower, downstairs.state, { action: climb }, success));
    expect(down.text).toBe('You make your way down the staircase.');
    expect(down.effects).toContainEqual({ type: 'move', to: 'hall' });
  });

  it('answers natural language the same way as terse commands', () => {
    const terse = capableGame();
    const natural = capableGame();

    terse.state.objectStates['wooden-door']!.locked = false;
    natural.state.objectStates['wooden-door']!.locked = false;

    playTurn(terse, 'open door');
    playTurn(natural, "I want to open the door.");

    expect(terse.state.objectStates['wooden-door']!.open).toBe(true);
    expect(natural.state.objectStates['wooden-door']!.open).toBe(true);
  });

  it('records every turn in the log', () => {
    const game = towerGame();
    playTurn(game, 'look');
    playTurn(game, 'dance');
    const kinds = game.state.log.map((entry) => entry.kind);
    expect(kinds).toContain('player');
    expect(kinds).toContain('system');
  });

  it('is reproducible from the same seed', () => {
    const a = capableGame();
    const b = capableGame();
    for (const command of ['pick lock on door', 'pick lock on door', 'examine door']) {
      expect(playTurn(a, command).entries.map((e) => e.text)).toEqual(
        playTurn(b, command).entries.map((e) => e.text),
      );
    }
  });
});
