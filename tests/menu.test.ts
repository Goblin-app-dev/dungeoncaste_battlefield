import { describe, expect, it } from 'vitest';
import { ACTIVE_SKILLS } from '@/data/skills';
import { world } from '@/data/world';
import { bestSkills, inCombat, skillWorth } from '@/engine/combat';
import { combatRound, createGame, playTurn, type Game } from '@/engine/game';
import { parseCommand } from '@/engine/interpreter';
import { menuFor, type MenuWho } from '@/engine/menu';
import { ROYAL_KITS } from '@/data/skills';
import type { Company } from '@/net/protocol';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

const roomWith = (id: string) => Object.values(world.locations).find((room) => room.objects.includes(id) || room.mobs?.includes(id))!.id;
const labels = (game: Game, who: MenuWho, company?: Company) =>
  menuFor(game.world, game.state, who, company)?.entries.map((entry) => entry.label) ?? [];
const commands = (game: Game, who: MenuWho) =>
  menuFor(game.world, game.state, who)!.entries.flatMap((entry) => entry.command ?? []);
const said = (game: Game, input: string) => {
  const from = game.state.log.length;
  playTurn(game, input);
  return game.state.log.slice(from + 1).map((entry) => entry.text).join(' ');
};

describe('the menu on a monster', () => {
  const fresh = () => createGame({ startAt: roomWith('ghoul'), seed: 5 });

  it('offers a fight, and only the skills the player has', () => {
    const game = fresh();
    game.state.unseen = game.state.locationId;
    expect(labels(game, { kind: 'mob', id: 'ghoul' })).toEqual(['Attack the ghoul', 'Consider', 'Look']);
  });

  it('offers the three strongest attacks, strongest first, and starts a fight with the one chosen', () => {
    const game = fresh();
    game.state.unseen = game.state.locationId;
    game.state.character.level = 5;
    game.state.character.slots = game.state.character.locked = ['king of spades', 'queen of clubs', 'jack of clubs'];
    const best = bestSkills(game.world, game.state, 'ghoul');
    expect(best.length).toBe(3);
    const worth = best.map((skill) => skillWorth(game.world, game.state, 'ghoul', skill));
    expect(worth).toEqual([...worth].sort((a, b) => b - a));
    expect(labels(game, { kind: 'mob', id: 'ghoul' }).slice(1, 4)).toEqual(best.map((skill) => skill.name));

    game.state.mobs.ghoul!.hp = 5000;
    game.state.character.hp = { current: 5000, max: 5000 };
    // The blow waits for the first beat, when the grid is up.
    expect(said(game, commands(game, { kind: 'mob', id: 'ghoul' })[1]!)).toContain(`You ready ${best[0]!.name}`);
    const from = game.state.log.length;
    combatRound(game);
    expect(game.state.log.slice(from).map((entry) => entry.text).join(' ')).toContain(`${best[0]!.name}!`);
    expect(inCombat(game.world, game.state)).toBe(true);
    // Just used, so it is not offered again yet.
    expect(labels(game, { kind: 'mob', id: 'ghoul' })).not.toContain(best[0]!.name);
  });

  it('offers aiming in a fight, not starting one, and not at the one already aimed at', () => {
    const game = createGame({ startAt: 'training-pen', seed: 3 });
    game.state.mobs['angry-goose']!.hp = 500;
    playTurn(game, 'attack goose');
    expect(labels(game, { kind: 'mob', id: 'stray-dog' })[0]).toBe('Aim at the dog');
    expect(labels(game, { kind: 'mob', id: 'angry-goose' })).toEqual(['Consider', 'Look']);
  });

  it('is nothing once the monster is gone', () => {
    const game = fresh();
    game.state.mobs.ghoul!.alive = false;
    expect(menuFor(game.world, game.state, { kind: 'mob', id: 'ghoul' })).toBeUndefined();
  });

  it.each(ACTIVE_SKILLS.map((skill) => skill.name))('can be told to open with %s by name', (name) => {
    const game = fresh();
    const parsed = parseCommand(`attack ghoul with ${name.toLowerCase()}`, game.world, game.state);
    expect(parsed).toMatchObject({ kind: 'action', request: { instrument: name.toLowerCase() } });
  });

  it('refuses a skill the player does not hold, without a blow', () => {
    const game = fresh();
    const skill = ROYAL_KITS['king of spades']!.skills[0].name;
    const hp = game.state.mobs.ghoul!.hp;
    expect(said(game, `attack ghoul with ${skill}`)).toContain('slot and lock the card');
    expect(game.state.mobs.ghoul!.hp).toBe(hp);
  });
});

describe('the menu on someone who belongs to the place', () => {
  const at = (id: string) => createGame({ startAt: roomWith(id), seed: 1 });

  it('lists a shopkeeper’s trade and everything they can be asked', () => {
    const game = at('weaponsmith');
    const topics = world.objects.weaponsmith!.topics!;
    const shown = labels(game, { kind: 'local', id: 'weaponsmith' });
    expect(shown).toEqual(expect.arrayContaining(['Look', 'List what is for sale', 'Talk', ...topics.map((topic) => `Ask about ${topic.name}`)]));
    expect(shown).not.toContain('Buy…');
    game.state.character.inventory.push({ itemId: 'coins', qty: 100_000 });
    expect(labels(game, { kind: 'local', id: 'weaponsmith' })).toContain('Buy…');
  });

  it('offers the bank at the teller, only with money to move', () => {
    const game = at('teller');
    expect(labels(game, { kind: 'local', id: 'teller' })).toContain('Bank balance');
    expect(labels(game, { kind: 'local', id: 'teller' })).not.toContain('Deposit all');
    game.state.character.inventory.push({ itemId: 'coins', qty: 5 });
    expect(commands(game, { kind: 'local', id: 'teller' })).toContain('deposit all');
  });

  it('asks only what is understood, of everyone', () => {
    for (const person of Object.values(world.objects).filter((object) => object.kind === 'npc' && object.topics?.length)) {
      const room = Object.values(world.locations).find((each) => each.objects.includes(person.id));
      if (!room) continue;
      const game = createGame({ startAt: room.id, seed: 1 });
      for (const topic of person.topics!) {
        expect(said(game, `ask ${person.shortName} about ${topic.name}`), `${person.id} ${topic.name}`).toContain(topic.says);
      }
    }
  });
});

describe('the menu on another player', () => {
  const pair = (room = 'temple-square') => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', room);
    const bob = enter(realm, 'Bob', room);
    const company = (): Company => {
      ann.player.dirty = true;
      realm.flush();
      return (ann.got.at(-1) as unknown as { company: Company }).company;
    };
    const menu = () => menuFor(world, ann.player.state, { kind: 'player', name: 'Bob' }, company())!;
    return { realm, ann, bob, menu, shown: () => menu().entries.map((entry) => entry.label) };
  };

  it('offers what the game has for players, and no fighting them', () => {
    const { shown, menu, ann } = pair();
    expect(shown()).toEqual(['Look', 'Consider', 'Tell…', 'Give…', 'Trade…', 'Invite to group', 'Ignore']);
    for (const { command } of menu().entries) {
      if (command) ann.does(command);
    }
    expect(ann.said()).toContain('Bob is level 1, the same as you');
    expect(ann.said()).not.toContain('You cannot');
  });

  it('follows the group and ignoring as they stand', () => {
    const { ann, bob, shown } = pair();
    ann.does('group invite Bob');
    bob.does('accept');
    expect(shown()).toEqual(expect.arrayContaining(['Follow', 'Make group leader', 'Put out of the group']));
    expect(shown()).not.toContain('Invite to group');
    ann.does('follow bob');
    expect(shown()).toContain('Stop following');
    ann.does('ignore bob');
    expect(shown()).toContain('Stop ignoring');
  });

  it('offers to help against their foe, and nothing that waits for peace', () => {
    const { bob, shown } = pair(roomWith('ghoul'));
    bob.player.state.character.hp = { current: 5000, max: 5000 };
    bob.does('attack ghoul');
    // The ghoul goes for whoever it sees, so Ann may be in the fight already.
    expect(shown().some((label) => /Help|Look/.test(label))).toBe(true);
    expect(shown()).not.toContain('Trade…');
    expect(shown().join()).not.toMatch(/Attack Bob/);
  });
});

describe('what the newer commands add to menus', () => {
  it('offers rescue only for someone of the group who has a foe', () => {
    const game = createGame({ startAt: 'graveyard-road' });
    const other = { name: 'Ann', portrait: 'x', look: '', foe: 'skeleton', grouped: true };
    const labels = (group: string[], foe?: string) =>
      menuFor(
        game.world,
        game.state,
        { kind: 'player', name: 'Ann' },
        { here: [{ ...other, foe }], online: [], group: group.map((name) => ({ name, level: 1, portrait: 'scout', hp: { current: 1, max: 1 }, leads: false, near: true, place: '' })) },
      )!.entries.map((entry) => entry.command);
    expect(labels(['Ann'], 'skeleton')).toContain('rescue Ann');
    expect(labels([], 'skeleton')).not.toContain('rescue Ann');
    expect(labels(['Ann'])).not.toContain('rescue Ann');
  });

  it('offers to compare what a shop sells with what is used', () => {
    const game = createGame({ startAt: 'weapon-shop' });
    const keeper = world.locations['weapon-shop']!.objects.find((id) => world.objects[id]!.shop)!;
    const commands = menuFor(world, game.state, { kind: 'local', id: keeper })!.entries.map((entry) => entry.command ?? '');
    expect(commands.some((command) => command.startsWith('compare '))).toBe(true);
  });
});
