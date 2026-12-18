import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';
import { createGameState } from '@/engine/state';
import type { ServerMessage } from '@/net/protocol';
import { afterUpdate } from '@/net/update';
import { Accounts } from '../server/accounts';
import { listen, type Listening } from '../server/listen';
import { LINGER, Realm } from '../server/realm';
import { enter } from './fixtures/realm';

const closers: (() => unknown)[] = [];
afterEach(async () => {
  for (const close of closers.splice(0)) await close();
});

const bound = (server: Server, host: string, port: number) =>
  new Promise<number>((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => resolve((server.address() as AddressInfo).port));
  });
const shut = (server: Server) => new Promise((done) => server.close(done));

// This container has no IPv6 loopback, so the test below cannot occupy ::1 here.
// The product path (listen() skipping EADDRNOTAVAIL) still runs on machines that do.
const hasIpv6Loopback = await new Promise<boolean>((resolve) => {
  const probe = createServer();
  probe.once('error', () => resolve(false));
  probe.listen(0, '::1', () => probe.close(() => resolve(true)));
});

describe('new cards on a page', () => {
  const update = (fresh: boolean, newCards?: string[]) =>
    ({ type: 'update', fresh, log: [], state: { ...createGameState(world), newCards } }) as unknown as Extract<ServerMessage, { type: 'update' }>;
  const held = { ...createGameState(world), newCards: ['2 of clubs'] };

  it('are added to those not yet seen', () => {
    expect(afterUpdate(world, held, update(false, ['3 of hearts'])).newCards).toEqual(['2 of clubs', '3 of hearts']);
  });

  it('are only the server’s when the state is fresh', () => {
    expect(afterUpdate(world, held, update(true, ['3 of hearts'])).newCards).toEqual(['3 of hearts']);
    expect(afterUpdate(world, held, update(true)).newCards).toEqual([]);
  });
});

describe('a room patch', () => {
  const held = createGameState(world);
  const room = held.locationId;
  const home = world.locations[room]!;
  const here = Object.fromEntries((home.mobs ?? []).map((id) => [id, held.mobs[id]!]));
  const elsewhere = Object.keys(held.objectStates).find((id) => !home.objects.includes(id))!;

  const patch = (mobs: typeof held.mobs, ground: typeof held.ground = {}) =>
    ({ type: 'update', fresh: false, log: [], state: { ...held, mobs, objectStates: {}, ground } }) as unknown as Extract<ServerMessage, { type: 'update' }>;

  it('replaces the monster table with the room’s own', () => {
    const next = afterUpdate(world, held, patch(here));
    expect(Object.keys(next.mobs).sort()).toEqual(Object.keys(here).sort());
  });

  it('replaces the room’s ground and leaves other rooms alone', () => {
    const other = 'another-room';
    const before = {
      ...held.ground,
      [other]: [{ itemId: 'coins', qty: 3 }],
      [room]: [{ itemId: 'torch', qty: 1 }],
    };
    const next = afterUpdate(world, { ...held, ground: before }, patch(here, { [room]: [{ itemId: 'rope', qty: 2 }] }));
    expect(next.ground[room]).toEqual([{ itemId: 'rope', qty: 2 }]);
    expect(next.ground[other]).toEqual([{ itemId: 'coins', qty: 3 }]);
  });

  it('keeps object states the patch does not mention', () => {
    const next = afterUpdate(world, held, patch(here));
    expect(next.objectStates[elsewhere]).toEqual(held.objectStates[elsewhere]);
  });
});

describe('the server’s two addresses', () => {
  it.skipIf(!hasIpv6Loopback)('leaves neither open when the second cannot be had', async () => {
    const blocker = createServer();
    const port = await bound(blocker, '::1', 0);
    closers.push(() => shut(blocker));
    await expect(listen(new Realm(), new Accounts(), port, 60_000)).rejects.toThrow();
    const after = createServer();
    await expect(bound(after, '127.0.0.1', port)).resolves.toBe(port);
    await shut(after);
  });

  it('takes a bug report whatever follows the path', async () => {
    const file = join(mkdtempSync(join(tmpdir(), 'bugs-')), 'bugs.md');
    const open: Listening = await listen(new Realm(), new Accounts(), 0, 60_000, 'dist', file);
    closers.push(() => open.close());
    const answer = await fetch(`http://127.0.0.1:${open.port}/bugs?x=1`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: 'The door sticks.' }),
    });
    expect(answer.ok).toBe(true);
    expect(existsSync(file)).toBe(true);
  });
});

describe('account names', () => {
  it('are read the same way by every method', async () => {
    const accounts = new Accounts();
    await accounts.signIn('rob', { how: 'new', password: 'candle wax' });
    accounts.ban(' Rob ', 'shouting');
    expect(accounts.banText('rob')).toContain('shouting');
    expect(accounts.banText(' ROB')).toContain('shouting');
    expect(accounts.unban('Rob ')).toBe(true);
    accounts.setMuted(' Rob', true);
    expect(accounts.isMuted('rob')).toBe(true);
    accounts.setMuted('ROB ', false);
    expect(accounts.isMuted('rob')).toBe(false);
    expect(accounts.forget(' Rob ')).toBe(true);
  });
});

describe('asking whether someone is fighting', () => {
  it('changes nothing', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    const bob = enter(realm, 'Bob', 'graveyard-north');
    // Something in the world moves on after Ann last looked.
    bob.player.state.character.hp = { current: 5000, max: 5000 };
    bob.player.state.locationId = Object.values(world.locations).find((room) => room.mobs?.includes('ghoul'))!.id;
    bob.does('attack ghoul');
    for (let beat = 0; beat < 3; beat += 1) realm.beat();
    ann.player.state.mobs.ghoul = { hp: 1, alive: true };
    const before = JSON.stringify(ann.player.state);
    expect(realm.fighting(ann.player)).toBe(false);
    expect(JSON.stringify(ann.player.state)).toBe(before);
  });
});

describe('aiming', () => {
  const twoFoes = () => {
    const room = Object.values(world.locations).find((each) => each.id === 'training-pen')!;
    return room;
  };

  it('is a command that costs nothing, alone and together', () => {
    const [first, second] = twoFoes().mobs!.map((id) => world.mobs[id]!);
    const game = createGame({ startAt: 'training-pen', seed: 3 });
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'training-pen');
    for (const { state, does } of [
      { state: game.state, does: (input: string) => void playTurn(game, input) },
      { state: ann.player.state, does: ann.does },
    ]) {
      state.character.hp = { current: 500, max: 500 };
      // So that the opening blow cannot end the fight.
      state.mobs[first!.id]!.hp = 500;
      realm.toFile().mobs[first!.id]!.hp = 500;
      does(`attack ${first!.shortName}`);
      const turn = state.turn;
      does(`aim ${second!.shortName}`);
      expect(state.combatTarget).toBe(second!.id);
      expect(state.turn).toBe(turn);
      // It has not been struck, so it has no quarrel yet.
      expect(state.mobs[second!.id]!.engaged).toBeUndefined();
    }
  });

  it('is only for a fight', () => {
    const game = createGame({ startAt: 'training-pen', seed: 3 });
    playTurn(game, `aim at ${world.mobs[twoFoes().mobs![0]!]!.shortName}`);
    expect(game.state.log.at(-1)!.text).toContain('not in a fight');
    expect(game.state.combatTarget).toBeUndefined();
  });
});

describe('the realm’s beat', () => {
  it('counts a turn for someone resting, as playing alone does', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    ann.player.state.character.hp.current = 1;
    ann.does('rest');
    expect(ann.player.state.resting).toBe(true);
    const { turn } = ann.player.state;
    realm.beat();
    realm.beat();
    expect(ann.player.state.turn).toBe(turn + 2);
    expect(realm.clock).toBe(2);
  });

  it('counts someone gone who drops out in the middle of a search', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'hall');
    ann.player.state.sweep = Array.from({ length: LINGER + 10 }, () => 'hearth');
    realm.drop(ann.player, ann.send);
    for (let beat = 0; beat <= LINGER; beat += 1) realm.beat();
    expect(realm.players.has('ann')).toBe(false);
  });
});
