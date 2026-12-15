import { guards } from '@/models/gear';
import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { combatRound, playTurn, type Game } from '@/engine/game';
import { towerGame } from './fixtures/tower';
import { RESPAWN_TURNS, playerDamage, playerDefence } from '@/engine/combat';
import { applyEffects, previewCheck } from '@/engine/rules';
import { log, trimLog } from '@/engine/state';
import { skillModifier } from '@/models/character';
import { equipItem, gainXp, levelProgress, xpForLevel } from '@/models/progression';
import { fromSaveFile, toSaveFile } from '@/storage/save';

function carries(game: Game, itemId: string): boolean {
  return game.state.character.inventory.some((entry) => entry.itemId === itemId);
}

function say(game: Game, input: string): string {
  return playTurn(game, input)
    .entries.map((entry) => entry.text)
    .join('\n');
}

function reload(game: Game): Game {
  const copy = JSON.parse(JSON.stringify(toSaveFile(game.state)));
  return { world: game.world, state: fromSaveFile(game.world, copy)!.state };
}

describe('dropped items', () => {
  it('stay where they fall, survive a save, and can be picked up again', () => {
    const game = towerGame();
    playTurn(game, 'south');
    playTurn(game, 'drop dagger');
    expect(carries(game, 'dagger')).toBe(true);
    playTurn(game, 'remove dagger');
    playTurn(game, 'drop dagger');
    expect(carries(game, 'dagger')).toBe(false);
    expect(game.state.character.equipment.weapon).toBeNull();
    expect(say(game, 'look')).toContain('On the ground: chipped dagger');

    const loaded = reload(game);
    playTurn(loaded, 'north');
    expect(say(loaded, 'look')).not.toContain('dagger');
    playTurn(loaded, 'south');
    playTurn(loaded, 'take dagger');
    expect(carries(loaded, 'dagger')).toBe(true);
    expect(loaded.state.ground['graveyard-north']).toEqual([]);
  });

  it('never lose a key that a locked door needs', () => {
    const game = towerGame();
    playTurn(game, 'search ivy');
    playTurn(game, 'take hook');
    playTurn(game, 'south');
    playTurn(game, 'put iron key down');
    playTurn(game, 'take all');
    expect(carries(game, 'iron-key')).toBe(true);
  });

  it('keep their own state, and must be in hand to be opened', () => {
    const game = towerGame();
    applyEffects([{ type: 'addItem', itemId: 'sealed-letter' }], game.world, game.state);
    playTurn(game, 'open letter');
    playTurn(game, 'drop letter');
    expect(say(game, 'close letter')).toContain('Pick up the letter first');
    playTurn(game, 'take letter');
    expect(say(game, 'read letter')).toContain('the bell rang at the third hour');
  });
});

describe('equipment commands', () => {
  it('start the game with the dagger, bow and clothes in use', () => {
    const { state } = towerGame();
    expect(state.character.equipment.weapon).toBe('dagger');
    expect(state.character.equipment.ranged).toBe('short-bow');
    expect(state.character.equipment.body).toBe('t-shirt');
    expect(state.character.equipment.legs).toBe('jeans');
    expect(state.character.equipment.feet).toBe('athletic-shoes');
    expect(state.character.equipment.trinket).toBeNull();
  });

  it('keeps on what an older save wore in the "armor" slot', () => {
    const { state } = towerGame();
    state.character.inventory.push({ itemId: 'traveler-cloak', qty: 1 });
    state.character.equipment.neck = 'traveler-cloak';
    const file = JSON.parse(JSON.stringify(toSaveFile(state)));
    const { neck: _neck, ...rest } = state.character.equipment;
    file.state.character.equipment = { ...rest, armor: 'traveler-cloak' };
    expect(fromSaveFile(world, file)!.state.character.equipment).toEqual(state.character.equipment);
  });

  it('wield, remove and wear by name', () => {
    const game = towerGame();
    playTurn(game, 'remove dagger');
    expect(game.state.character.equipment.weapon).toBeNull();
    playTurn(game, 'wield dagger');
    expect(game.state.character.equipment.weapon).toBe('dagger');
    playTurn(game, 'take off shirt');
    expect(game.state.character.equipment.body).toBeNull();
    playTurn(game, 'put on shirt');
    expect(game.state.character.equipment.body).toBe('t-shirt');
    expect(say(game, 'wear tinderbox')).toContain('not something you wear');
  });

  it('change what a fight does', () => {
    const game = towerGame();
    const { state } = game;
    expect(playerDamage(world, state)).toEqual([3, 6]);
    applyEffects([{ type: 'addItem', itemId: 'traveler-cloak' }], world, state);
    playTurn(game, 'wear cloak');
    const dressed = playerDefence(world, state);

    playTurn(game, 'remove dagger');
    playTurn(game, 'remove cloak');
    expect(playerDamage(world, state)).toEqual([1, 3]);
    expect(playerDefence(world, state)).toBeCloseTo(dressed - guards(world.items['traveler-cloak']!).evasion);

    applyEffects([{ type: 'addItem', itemId: 'rusty-blade' }], world, state);
    expect(equipItem(world, state.character, world.items['rusty-blade']!)).toBeFalsy();
    state.character.level = 2;
    equipItem(world, state.character, world.items['rusty-blade']!);
    expect(playerDamage(world, state)).toEqual([4, 8]);
  });
});

describe('the combat pulse', () => {
  it('gives no extra blows for typing', () => {
    const game = towerGame();
    game.state.locationId = 'chapel';
    const hp = game.state.character.hp.current;
    for (let i = 0; i < 10; i += 1) playTurn(game, 'attack ghoul');
    expect(game.state.mobs.ghoul!.hp).toBe(world.mobs.ghoul!.hp);
    expect(game.state.character.hp.current).toBe(hp);
  });

  it('holds you in the room until you flee or win', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    playTurn(game, 'attack zombie');
    expect(say(game, 'north')).toContain('middle of a fight');
    expect(game.state.locationId).toBe('graveyard-road');

    for (let i = 0; i < 20 && game.state.locationId === 'graveyard-road'; i += 1) {
      playTurn(game, 'flee');
    }
    expect(game.state.locationId).not.toBe('graveyard-road');
    expect(game.state.combat).toBe(false);
  });

  it('never flees through a door that is shut', () => {
    for (let seed = 1; seed <= 40; seed += 1) {
      const game = towerGame({ seed });
      game.state.locationId = 'graveyard-road';
      playTurn(game, 'attack zombie');
      playTurn(game, 'flee');
      expect(['graveyard-road', 'graveyard-north', 'graveyard-end', 'cemetery-w', 'cemetery-e']).toContain(
        game.state.locationId,
      );
    }
    expect(say(towerGame(), 'flee')).toContain('Nothing is chasing you');
  });

  it('weighs a foe before you commit', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-lair';
    expect(say(game, 'consider queen')).toMatch(/very likely kill you.*You would land \d+% of your blows, and it would land \d+%/);
    expect(say(game, 'consider queen')).toContain('It is a boss');
    game.state.character.level = 9;
    game.state.character.hp = { current: 90, max: 90 };
    expect(say(game, 'con queen')).toContain('have the better of');
  });
});

describe('levels', () => {
  it('cost more each time and pay out in health, never in skill', () => {
    expect([1, 2, 3, 4].map(xpForLevel)).toEqual([0, 100, 300, 600]);
    const { character } = towerGame().state;
    const { max } = character.hp;
    const combat = character.skills.combat;
    character.hp.current = 3;

    expect(gainXp(world, character, 99)).toEqual([]);
    expect(gainXp(world, character, 1)).toEqual([2]);
    expect(character.hp.max).toBeGreaterThan(max);
    expect(character.hp.current).toBe(character.hp.max);
    expect(character.skills.combat).toBe(combat);
    expect(levelProgress(character)).toEqual({ current: 0, needed: 200 });
    expect(gainXp(world, character, 500)).toEqual([3, 4]);
  });
});

describe('the world between visits', () => {
  it('brings the dead back once you have been away long enough', () => {
    const game = towerGame();
    game.state.mobs.zombie = { hp: 0, alive: false, diedTurn: 0 };
    game.state.mobs['queen-spider'] = { hp: 0, alive: false, diedTurn: 0 };

    game.state.turn = RESPAWN_TURNS - 2;
    playTurn(game, 'look');
    expect(game.state.mobs.zombie.alive).toBe(false);
    playTurn(game, 'look');
    expect(game.state.mobs.zombie).toEqual({ hp: world.mobs.zombie!.hp, alive: true });
    expect(game.state.mobs['queen-spider'].alive).toBe(false);
  });

  it('does not respawn anything in front of you', () => {
    const game = towerGame();
    game.state.locationId = 'graveyard-road';
    game.state.mobs.skeleton!.alive = false;
    game.state.mobs.zombie = { hp: 0, alive: false, diedTurn: 0 };
    game.state.turn = RESPAWN_TURNS * 2;
    playTurn(game, 'look');
    expect(game.state.mobs.zombie.alive).toBe(false);
  });
});

describe('state that used to leak', () => {
  it('unlocks an exit in this game only, and keeps it through a save', () => {
    const game = towerGame();
    const before = JSON.stringify(world.locations.gatehouse);
    applyEffects([{ type: 'unlockExit', locationId: 'gatehouse', label: 'door' }], world, game.state);
    expect(JSON.stringify(world.locations.gatehouse)).toBe(before);

    const loaded = reload(game);
    playTurn(loaded, 'go door');
    expect(loaded.state.locationId).toBe('hall');

    const fresh = towerGame();
    playTurn(fresh, 'go door');
    expect(fresh.state.locationId).toBe('gatehouse');
  });

  it('keeps log ids unique after a reload', () => {
    const game = reload(towerGame());
    playTurn(game, 'look');
    const ids = game.state.log.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('caps the log without losing the newest lines', () => {
    const { state } = towerGame();
    for (let i = 0; i < 900; i += 1) log(state, 'narrative', `line ${i}`);
    trimLog(state);
    expect(state.log.length).toBe(400);
    expect(state.log.at(-1)?.text).toBe('line 899');
  });

  it('does not let a preview change what "it" means', () => {
    const game = towerGame();
    playTurn(game, 'examine ivy');
    previewCheck(game.world, game.state, 'pick lock on door');
    expect(say(game, 'search it')).toContain('ivy');
  });

  it('counts an attribute effect toward the skills built on it', () => {
    const { character } = towerGame().state;
    const before = skillModifier(world, character, 'lockpicking');
    character.effects.push({
      id: 'quick',
      name: 'Quick',
      description: '',
      remaining: null,
      modifiers: { attributes: { precision: 5 } },
    });
    expect(skillModifier(world, character, 'lockpicking')).toBeCloseTo(before + 3);
  });

  it('treats death by trap like death by blade', () => {
    const game = towerGame();
    game.state.locationId = 'cellar';
    game.state.character.hp.current = 1;
    playTurn(game, 'search strongbox');
    expect(game.state.gameOver).toBe(false);
    expect(game.state.locationId).toBe('temple-square');
    expect(game.state.character.hp.current).toBe(1);
  });

  it('tells the story, not only the combat log, what killed you', () => {
    const game = towerGame();
    game.state.locationId = 'arachnos-lair';
    playTurn(game, 'attack queen');
    game.state.mobs['queen-spider']!.hp = 1000;
    for (let i = 0; i < 300 && game.state.locationId === 'arachnos-lair'; i += 1) combatRound(game);
    const death = game.state.log.find((entry) => entry.text.endsWith('puts you down.'));
    expect(death).toBeDefined();
    expect(death!.combat).toBeFalsy();
  });

  it('lets a ruined lock be broken open', () => {
    const game = towerGame();
    game.state.locationId = 'hall';
    game.state.objectStates.chest!.lockDamaged = true;
    for (let i = 0; i < 40 && game.state.objectStates.chest!.locked; i += 1) {
      playTurn(game, 'force chest');
    }
    playTurn(game, 'get all chest');
    expect(carries(game, 'silver-locket')).toBe(true);
  });
});

describe('what each log line is', () => {
  it('heads a new room with its name and reports experience as the system', () => {
    const game = towerGame();
    const arrival = playTurn(game, 'south').entries;
    expect(arrival.find((entry) => entry.kind === 'location')?.text).toBe(
      world.locations['graveyard-north']!.name,
    );
    expect(arrival.map((entry) => entry.text)).toContain('You go south.');

    // Experience comes from offering what was taken from a kill.
    game.state.character.inventory.push({ itemId: 'miniature-ghoul', qty: 1 });
    game.state.locationId = 'temple-altar';
    playTurn(game, 'offer miniatures');
    const gained = game.state.log.filter((entry) => /^You gain/.test(entry.text));
    expect(gained.length).toBeGreaterThan(0);
    expect(gained.every((entry) => entry.kind === 'discovery')).toBe(true);
  });
});

describe('shortened verbs', () => {
  it('match the start of a command, as MUDs always have', () => {
    const game = towerGame();
    expect(playTurn(game, 'exami ivy').execution?.text).toContain('Ivy climbs');
    expect(playTurn(game, 'sea ivy').execution?.ok).toBe(true);
    expect(playTurn(game, 'zzz ivy').error?.code).toBe('unknown-command');
  });
});
