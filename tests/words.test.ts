import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn, type Game } from '@/engine/game';
import { helpText } from '@/data/help';
import { purse } from '@/engine/shop';
import { areas } from '@/data/areas';
import { Realm } from '../server/realm';
import { enter } from './fixtures/realm';

const at = (room: string) => {
  const game = createGame({ startAt: room, seed: 2 });
  game.state.character.hp = { current: 5000, max: 5000 };
  return game;
};
const say = (game: Game, typed: string) =>
  playTurn(game, typed)
    .entries.slice(1)
    .map((entry) => entry.text)
    .join(' ');

describe('knock', () => {
  it('has answers of its own, and a plain one', () => {
    expect(say(at('graveyard-end'), 'knock on door')).toContain('stops chewing');
    expect(say(at('graveyard-end'), 'rap on chapel door')).toContain('stops chewing');
    expect(say(at('temple'), 'knock gate')).toBe('You knock. Nothing answers.');
    expect(say(at('temple-square'), 'knock fountain')).toContain('not a thing that answers');
  });
});

describe('peek', () => {
  it('shows the next room without going there', () => {
    const game = at('temple-square');
    const exit = world.locations['temple-square']!.exits.find((each) => each.label === 'north')!;
    for (const typed of ['peek north', 'peer n']) {
      expect(say(game, typed)).toContain(world.locations[exit.to]!.name);
      expect(game.state.locationId).toBe('temple-square');
    }
    expect(game.state.visited).not.toContain(exit.to);
    expect(say(game, 'peek sideways')).toContain('no way like that');
  });

  it('does not look through a shut door or show a way not yet found', () => {
    expect(say(at('gatehouse'), 'peek door')).toContain('shut');
    for (const room of Object.values(world.locations)) {
      for (const exit of room.exits.filter((each) => each.revealedBy)) {
        const said = say(at(room.id), `peek ${exit.label}`);
        const others = room.exits.some((each) => each !== exit && !each.revealedBy && each.label === exit.label);
        if (!others) expect(said, room.id).not.toContain(world.locations[exit.to]!.name);
      }
    }
  });

  it('shows no portal’s far side', () => {
    const portal = world.locations['calib-vestibule']!.exits.find((exit) => exit.portal)!;
    expect(say(at('calib-vestibule'), `peek ${portal.label}`)).toContain('portal');
  });
});

describe('dig', () => {
  it('gives each find once', () => {
    const game = at('graveyard-road');
    for (const mob of Object.values(game.state.mobs)) mob.alive = false;
    const before = purse(game.state);
    expect(say(game, 'dig')).toContain('You take 12 CR');
    expect(say(game, 'dig grave')).toContain('already');
    expect(purse(game.state)).toBe(before + 12);
    expect(say(at('temple-square'), 'dig')).toContain('no ground');
  });

  it('is not a way to get rich', () => {
    const finds = Object.values(world.locations).flatMap((room) => (room.dig?.coins ? [room.dig.coins] : []));
    expect(finds.length).toBeLessThan(8);
    expect(finds.reduce((sum, coins) => sum + coins, 0)).toBeLessThan(200);
  });
});

describe('compare, areas and affects', () => {
  it('sets a thing against what is used in its place', () => {
    const game = at('temple-square');
    game.state.character.inventory.push({ itemId: 'training-sword', qty: 1 });
    const said = say(game, 'compare training sword');
    expect(said).toContain('You are using');
    expect(said).toMatch(/Changing would give you|nothing between them/);
    expect(say(game, 'compare dagger')).toContain('You are using the dagger');
    expect(say(game, 'compare moon')).toContain('nothing like that');
    expect(say(game, 'compare')).toContain('Compare what');
  });

  it('lists the areas as help does, from the one list', () => {
    const said = say(at('temple-square'), 'areas');
    const help = helpText('areas').join(' ');
    for (const area of areas.filter((each) => each.way)) {
      expect(said).toContain(area.title);
      expect(help).toContain(area.title);
    }
    expect(said).not.toContain('the city below');
  });

  it('says what is on you', () => {
    const game = at('temple-square');
    expect(say(game, 'affects')).toBe('Nothing is on you.');
    game.state.character.fed = { times: 2, beats: 30 };
    expect(say(game, 'aff')).toContain('2 times as fast for 30 more beats');
  });
});

describe('postures', () => {
  it('sit to rest, stand up, and get nothing from an altar', () => {
    const game = at('temple-square');
    game.state.character.hp = { current: 5, max: 50 };
    playTurn(game, 'sit');
    expect(game.state.resting).toBe(true);
    expect(say(game, 'stand')).toBe('You get to your feet.');
    expect(game.state.resting).toBeUndefined();
    expect(say(game, 'stand up')).toBe('You are on your feet.');
    const altar = at('temple-altar');
    altar.state.character.hp = { current: 5, max: 50 };
    for (const typed of ['pray', 'kneel', 'light brazier', 'douse']) expect(say(altar, typed)).not.toBe('');
    expect(altar.state.character.hp.current).toBe(5);
  });

  it('leaves the old abbreviations alone', () => {
    const game = at('temple-square');
    for (const [typed, meant] of [['p', 'put'], ['sc', 'score'], ['com', 'commands'], ['r', 'rest']] as const) {
      expect(say(game, typed), `${typed} is ${meant}`).not.toMatch(/Peek|Compare what|nobody to split/);
    }
  });
});

/** The road with only the skeleton on it, so there is one thing to be rescued from. */
const road = { ...world, locations: { ...world.locations, 'graveyard-road': { ...world.locations['graveyard-road']!, mobs: ['skeleton'] } } };

function pair(room = 'graveyard-road') {
  const realm = new Realm(road);
  const ann = enter(realm, 'Ann', room);
  const bob = enter(realm, 'Bob', room);
  for (const each of [ann, bob]) each.player.state.character.hp = { current: 5000, max: 5000 };
  ann.does('group invite bob');
  bob.does('accept');
  return { realm, ann, bob };
}

const coins = (who: ReturnType<typeof enter>) => purse(who.player.state);
const give = (who: ReturnType<typeof enter>, qty: number) => {
  who.player.state.character.inventory = who.player.state.character.inventory.filter((entry) => entry.itemId !== 'coins');
  who.player.state.character.inventory.push({ itemId: 'coins', qty });
};

describe('split', () => {
  it('never makes or loses a coin, whatever is asked', () => {
    const { realm, ann, bob } = pair('temple');
    const cat = enter(realm, 'Cat', 'temple');
    ann.does('group invite cat');
    cat.does('accept');
    give(ann, 1000);
    give(bob, 7);
    const all = () => coins(ann) + coins(bob) + coins(cat);
    const total = all();
    for (const words of ['100', '7', '2', '1', '0', '-5', '2.5', 'all', '', '1e3', '999999999999999999', '5000', '3', '11']) {
      ann.does(`split ${words}`);
      expect(all(), words).toBe(total);
    }
    expect(coins(bob)).toBe(7 + 33 + 2 + 1 + 3);
    expect(coins(cat)).toBe(33 + 2 + 1 + 3);
  });

  it('wants a group, and someone of it in the room', () => {
    const { ann, bob } = pair('temple');
    give(ann, 50);
    bob.player.state.locationId = 'market';
    ann.does('split 10');
    expect(ann.last()).toBe('Nobody from your group is here.');
    const lone = new Realm();
    const dee = enter(lone, 'Dee', 'temple');
    dee.does('split 10');
    expect(dee.last()).toContain('nobody to split');
    expect(say(at('temple'), 'split 10')).toContain('nobody');
  });
});

describe('rescue', () => {
  it('turns the foe onto the rescuer, with the chance shown', () => {
    const { realm, ann, bob } = pair();
    bob.does('assist off');
    ann.does('attack skeleton');
    realm.beat();
    expect(realm.aimingAt(ann.player)).toEqual(['skeleton']);
    for (let tries = 0; tries < 20 && realm.aimingAt(bob.player).length === 0; tries += 1) {
      bob.does('rescue ann');
      realm.beat();
      realm.beat();
    }
    expect(bob.said()).toMatch(/You step in front of Ann.*\(\d+% chance\)/);
    expect(ann.said()).toContain('Bob steps in front of you');
    expect(realm.aimingAt(bob.player)).toEqual(['skeleton']);
    expect(realm.aimingAt(ann.player)).toEqual([]);
    expect(bob.player.state.achievements).toContain('got-between');
  });

  it('says why not, with and without a group', () => {
    const { ann, bob } = pair();
    bob.does('rescue ann');
    expect(bob.last()).toBe('Nothing is going for Ann.');
    bob.does('rescue zed');
    expect(bob.last()).toContain('Nobody in your group');
    ann.does('rescue ann');
    expect(ann.last()).toContain('flee');
    const lone = new Realm();
    const dee = enter(lone, 'Dee', 'temple');
    dee.does('rescue ann');
    expect(dee.last()).toContain('alone');
    expect(say(at('temple'), 'rescue ann')).toContain('alone');
  });
});
