import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn, type Game } from '@/engine/game';

function at(room: string, seed = 1): Game {
  const game = createGame({ seed, startAt: room });
  for (const mob of Object.values(game.state.mobs)) mob.alive = false;
  return game;
}

function said(game: Game, command: string): string {
  const from = game.state.log.length;
  playTurn(game, command);
  return game.state.log.slice(from).filter((entry) => entry.kind !== 'player').map((entry) => entry.text).join(' ');
}

describe('what the words mention', () => {
  it('answers a part with its whole, and scenery plainly', () => {
    expect(said(at('temple-altar'), 'examine beard')).toContain('long, gray hair');
    expect(said(at('temple'), 'examine roof')).toContain('Nothing about the roof stands out');
    expect(said(at('temple'), 'take roof')).toContain('not something you can take');
    expect(said(at('temple'), 'examine zebra')).toContain('You do not see any');
  });

  it('has its own words for the things a player is sure to look at', () => {
    expect(said(at('bakery'), 'examine axe')).toContain('very good axe');
    expect(said(at('dump'), 'look at monocle')).toContain('cracked lens');
  });

  it('never calls a natural word unknown', () => {
    for (const verb of ['smell', 'sniff', 'touch', 'turn', 'pry', 'ring', 'lift', 'pet', 'sing', 'bury']) {
      expect(said(at('calib-cistern'), `${verb} valve`), verb).not.toContain('You cannot "');
    }
    expect(said(at('calib-cistern'), 'turn valve')).toContain('seized');
  });

  it('answers the obvious command', () => {
    expect(said(at('temple'), 'open gate')).toContain('open already');
    expect(said(at('sewer-pool'), 'drink from water')).toContain('think better');
    expect(said(at('gatehouse'), 'climb ivy')).toContain('not strong enough');
    expect(said(at('upper'), 'ring bell')).toContain('booms');
    const sewer = at('sewer-junction', 3);
    sewer.state.character.skills.athletics = 20;
    for (let tries = 0; tries < 30 && sewer.state.locationId !== 'dump'; tries += 1) {
      sewer.state.character.hp.current = sewer.state.character.hp.max;
      playTurn(sewer, 'climb ladder');
    }
    expect(sewer.state.locationId).toBe('dump');
  });

  it('gives up what is in the log hole once, and a drink from the well', () => {
    const fallen = at('haon-fallen');
    const coins = () => fallen.state.character.inventory.find((entry) => entry.itemId === 'coins')?.qty ?? 0;
    const before = coins();
    expect(said(fallen, 'reach into hole')).toContain('few coins');
    expect(coins()).toBe(before + 6);
    said(fallen, 'reach into hole');
    expect(coins()).toBe(before + 6);

    const cellar = at('cellar');
    expect(said(cellar, 'haul bucket')).toContain('clear water');
    cellar.state.character.hp.current = 5;
    said(cellar, 'drink from well');
    expect(cellar.state.character.hp.current).toBeGreaterThanOrEqual(6);
  });

  it('lets any ordinary tree be climbed, for a look round or a bruise', () => {
    const outcomes = new Set<string>();
    for (let seed = 1; seed < 40 && outcomes.size < 2; seed += 1) {
      const game = at('miden-deep', seed);
      const before = game.state.character.hp.current;
      const text = said(game, 'climb tree');
      expect(game.state.locationId).toBe('miden-deep');
      if (text.includes('platforms')) outcomes.add('up');
      else {
        expect(text).toContain('slip');
        expect(game.state.character.hp.current).toBeLessThan(before);
        outcomes.add('slip');
      }
    }
    expect(outcomes.size).toBe(2);
    expect(world.locations['haon-oak']!.exits.some((exit) => exit.label === 'up')).toBe(true);
  });

  it('turns every purse and handful of coins into coins', () => {
    const money = Object.values(world.items).filter(
      (item) => item.id !== 'coins' && !item.slot && /\b(purse|coins)\b/i.test(item.name),
    );
    expect(money.length).toBeGreaterThanOrEqual(6);
    for (const item of money) expect(item.coins, item.id).toBe(item.value);

    const game = at('temple');
    game.state.character.inventory.push({ itemId: 'heavy-purse', qty: 2 });
    said(game, 'open heavy purse');
    expect(game.state.character.inventory.some((entry) => entry.itemId === 'heavy-purse')).toBe(false);
    expect(game.state.character.inventory.find((entry) => entry.itemId === 'coins')!.qty).toBeGreaterThanOrEqual(180);
  });

  it('leaves nothing in a pack that has neither a use nor a price', () => {
    // Keys, and things a quest or an achievement waits on.
    const kept = ['iron-key', 'brass-key', 'sealed-letter', 'vulture-collar', 'frostpeak-gate-key', 'frostpeak-barracks-key', 'frostpeak-warden-key'];
    const dead = Object.values(world.items).filter(
      (item) => !item.slot && !item.miniature && !item.food && !item.draught && !item.value && !item.price && !item.keyFor && !kept.includes(item.id),
    );
    expect(dead.map((item) => item.id)).toEqual([]);
  });

  it('drops what the owner asked for', () => {
    expect(world.mobs['goblin-archer']!.loot).toContain('goblin-bow');
    expect(world.mobs['dwarf-surgeon']!.loot).toContain('surgeons-hammer');
    expect(world.mobs['carrion-vulture']!.loot).toContain('vulture-collar');
  });
});
