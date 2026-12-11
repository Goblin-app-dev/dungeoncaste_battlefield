import { existsSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { WebSocket } from 'ws';
import type { ClientMessage, ServerMessage } from '@/net/protocol';
import { Accounts } from '../server/accounts';
import { listen, type Listening } from '../server/listen';
import { Realm } from '../server/realm';
import { backupHourly, backupNow } from '../server/store';
import { enter } from './fixtures/realm';

let open: Listening | undefined;
afterEach(async () => {
  await open?.close();
  open = undefined;
});

async function world() {
  const realm = new Realm();
  const accounts = new Accounts();
  open = await listen(realm, accounts, 0, 60_000);
  const { port } = open;
  const page = async (name: string, how: 'new' | 'password', password: string) => {
    const socket = new WebSocket(`ws://127.0.0.1:${port}`);
    const got: ServerMessage[] = [];
    socket.on('message', (data) => got.push(JSON.parse(String(data)) as ServerMessage));
    await new Promise((done) => socket.once('open', done));
    const send = (message: ClientMessage) => socket.send(JSON.stringify(message));
    const until = async (test: (message: ServerMessage) => boolean) => {
      for (let tries = 0; tries < 300; tries += 1) {
        const index = got.findIndex(test);
        if (index >= 0) return got.splice(0, index + 1).at(-1)!;
        await new Promise((done) => setTimeout(done, 10));
      }
      throw new Error(`Nothing like that came. ${JSON.stringify(got).slice(0, 300)}`);
    };
    send({ type: 'join', name, how, password });
    const first = await until((message) => message.type === 'welcome' || message.type === 'refused');
    return {
      first,
      send,
      until,
      play: async (character: string) => {
        send({ type: 'create', name: character });
        await until((message) => message.type === 'entered');
      },
      does: async (input: string, answer: RegExp) => {
        send({ type: 'play', input });
        await until((message) => message.type === 'update' && message.log.some((entry) => answer.test(entry.text)));
      },
    };
  };
  return { realm, accounts, page };
}

describe('whoever looks after the world', () => {
  it('can shut an account out by any character on it, and let it back', async () => {
    const { page } = await world();
    const keeper = await page('boss', 'new', 'lantern oil');
    await keeper.play('Ann');
    const bob = await page('rob', 'new', 'candle wax');
    await bob.play('Bob');
    await keeper.does('ban bob for shouting', /account rob is closed/);
    expect(await bob.until((message) => message.type === 'refused')).toMatchObject({ reason: 'This account has been closed. for shouting' });
    expect((await page('rob', 'password', 'candle wax')).first).toMatchObject({ type: 'refused', reason: expect.stringContaining('closed') });
    // Whoever does not have the password learns nothing.
    expect((await page('rob', 'password', 'guess guess')).first).toMatchObject({ reason: 'That is not the password.' });
    await keeper.does('ban ann', /That is you/);
    await keeper.does('unban rob', /open again/);
    expect((await page('rob', 'password', 'candle wax')).first.type).toBe('welcome');
  });

  it('is the only one who can give orders', async () => {
    const { accounts, page } = await world();
    await (await page('boss', 'new', 'lantern oil')).play('Ann');
    const bob = await page('rob', 'new', 'candle wax');
    await bob.play('Bob');
    for (const order of ['ban ann', 'mute ann', 'newcomers off', 'announce hello']) bob.send({ type: 'play', input: order });
    await bob.does('score', /level 1/);
    expect(accounts.shutOut()).toEqual({ banned: [], muted: [] });
    expect(accounts.newcomers).toBe(true);
  });

  it('can mute, send out, announce and stop newcomers', async () => {
    const { realm, accounts, page } = await world();
    const keeper = await page('boss', 'new', 'lantern oil');
    await keeper.play('Ann');
    const bob = await page('rob', 'new', 'candle wax');
    await bob.play('Bob');
    await keeper.does('announce Back at six', /1?\d* told/);
    await bob.until((message) => message.type === 'update' && message.log.some((entry) => entry.text === 'ANNOUNCEMENT: Back at six'));
    await keeper.does('mute bob', /rob is muted/);
    await bob.does('gossip can anyone hear', /Nobody will hear you/);
    expect(realm.players.get('ann')!.state.log.some((entry) => entry.text.includes('can anyone hear'))).toBe(false);
    await keeper.does('newcomers off', /Nobody can make/);
    expect((await page('new', 'new', 'a new password')).first).toMatchObject({ reason: expect.stringContaining('No new accounts') });
    await keeper.does('kick bob', /sent out/);
    expect(await bob.until((message) => message.type === 'refused')).toMatchObject({ reason: expect.stringContaining('come back') });
    const kept = new Accounts(JSON.parse(JSON.stringify(accounts.toFile())));
    expect([kept.newcomers, kept.isMuted('rob')]).toEqual([false, true]);
  });
});

describe('an account', () => {
  it('can change its password, which signs its other pages out', async () => {
    const { accounts, page } = await world();
    const one = await page('rob', 'new', 'candle wax');
    const two = await page('rob', 'password', 'candle wax');
    const old = (two.first as { token: string }).token;
    one.send({ type: 'password', old: 'not this one', password: 'beeswax beeswax' });
    await one.until((message) => message.type === 'unavailable');
    one.send({ type: 'password', old: 'candle wax', password: 'short' });
    await one.until((message) => message.type === 'unavailable');
    one.send({ type: 'password', old: 'candle wax', password: 'beeswax beeswax' });
    const answer = await one.until((message) => message.type === 'welcome');
    expect(answer).toMatchObject({ notice: expect.stringContaining('changed') });
    await two.until((message) => message.type === 'refused');
    expect(await accounts.signIn('rob', { how: 'token', token: old })).toBe('Please sign in again.');
    expect(await accounts.signIn('rob', { how: 'password', password: 'candle wax' })).toBe('That is not the password.');
    expect(await accounts.signIn('rob', { how: 'password', password: 'beeswax beeswax' })).toHaveProperty('token');
  });

  it('can delete its own characters and nobody else’s', async () => {
    const { realm, accounts, page } = await world();
    const boss = await page('boss', 'new', 'lantern oil');
    await boss.play('Ann');
    const one = await page('rob', 'new', 'candle wax');
    await one.play('Bob');
    const two = await page('rob', 'password', 'candle wax');
    two.send({ type: 'erase', name: 'ann' });
    expect(await two.until((message) => message.type === 'unavailable')).toMatchObject({ reason: 'You have no character of that name.' });
    two.send({ type: 'erase', name: 'Bob' });
    expect(await two.until((message) => message.type === 'unavailable')).toMatchObject({ reason: expect.stringContaining('being played') });
    realm.players.get('bob')!.send = undefined;
    two.send({ type: 'erase', name: 'Bob' });
    expect(await two.until((message) => message.type === 'welcome')).toMatchObject({ characters: [] });
    expect([realm.has('bob'), realm.has('ann'), accounts.owns('rob', 'bob')]).toEqual([false, true, false]);
  });
});

describe('a character who is gone', () => {
  it('leaves the guild to the next in rank, and no grudge on the name', () => {
    const realm = new Realm();
    const [ann, bob, cat] = ['Ann', 'Bob', 'Cat'].map((name) => enter(realm, name));
    ann!.does('guild create The Lamps');
    for (const who of [bob!, cat!]) {
      ann!.does(`guild invite ${who.player.name}`);
      who.does('accept');
    }
    ann!.does('guild promote cat');
    bob!.does('ignore ann');
    ann!.player.send = undefined;
    expect(realm.erase('ANN')).toBeUndefined();
    expect(realm.guilds[0]!.members).toEqual([{ name: 'Bob', rank: 'member' }, { name: 'Cat', rank: 'leader' }]);
    expect(bob!.player.ignored).toEqual([]);
    expect(realm.toFile().players).toHaveLength(2);
  });
});

describe('backups', () => {
  it('are one an hour for a day and one a day for two weeks, and leave other files alone', () => {
    const folder = mkdtempSync(join(tmpdir(), 'realm-'));
    const path = join(folder, 'realm.json');
    const start = Date.UTC(2026, 0, 1);
    backupHourly(path, new Date(start));
    expect(existsSync(join(folder, 'backups'))).toBe(false);
    writeFileSync(path, '{"first":true}');
    const byHand = backupNow(path, new Date(start));
    writeFileSync(join(folder, 'backups', 'realm-before-update.json'), 'mine');
    for (let hour = 0; hour < 24 * 16; hour += 1) backupHourly(path, new Date(start + hour * 3_600_000));
    const kept = readdirSync(join(folder, 'backups'));
    expect(existsSync(byHand)).toBe(true);
    expect(kept).toContain('realm-before-update.json');
    const hourly = kept.filter((name) => /T\d\d\.json$/.test(name) && !name.includes('hand'));
    expect(hourly).toHaveLength(24 + 13);
    expect(hourly.at(-1)).toBe('realm-2026-01-16T23.json');
  }, 300_000);
});
