import { afterEach, describe, expect, it } from 'vitest';
import { evenStats } from '@/models/stats';
import { WebSocket } from 'ws';
import type { ClientMessage, ServerMessage } from '@/net/protocol';
import { Accounts } from '../server/accounts';
import { listen, type Listening } from '../server/listen';
import { Realm } from '../server/realm';

const make = (password: string) => ({ how: 'new' as const, password });
const enterWith = (password: string) => ({ how: 'password' as const, password });

describe('accounts', () => {
  it('are made once, and need their own password', async () => {
    const accounts = new Accounts();
    expect(await accounts.signIn('Ann', enterWith('lantern oil'))).toContain('no account of that name');
    expect(await accounts.signIn('Ann', make('short'))).toContain('8 characters');
    expect(await accounts.signIn('Ann', make('lantern oil'))).toHaveProperty('token');
    expect(await accounts.signIn('ANN', make('another one'))).toContain('taken');
    expect(await accounts.signIn('ann', enterWith('lantern oi'))).toBe('That is not the password.');
    expect(await accounts.signIn('ann', enterWith('lantern oil'))).toHaveProperty('token');
  });

  it('cannot be made twice at the same moment', async () => {
    const accounts = new Accounts();
    const both = await Promise.all([
      accounts.signIn('Ann', make('lantern oil')),
      accounts.signIn('Ann', make('candle wax')),
    ]);
    expect(both.filter((each) => typeof each === 'string')).toHaveLength(1);
  });

  it('keep no password, and survive a restart without their tokens', async () => {
    const accounts = new Accounts();
    const first = (await accounts.signIn('Ann', make('lantern oil'))) as { token: string };
    const text = JSON.stringify(accounts.toFile());
    expect(text).not.toContain('lantern oil');
    expect(text).not.toContain(first.token);
    expect(await accounts.signIn('Ann', { how: 'token', ...first })).toEqual(first);
    expect(await accounts.signIn('Bob', { how: 'token', ...first })).toBe('Please sign in again.');
    expect(await accounts.signIn('Ann', { how: 'token', token: '' })).toBe('Please sign in again.');

    const again = new Accounts(JSON.parse(text));
    expect(await again.signIn('Ann', { how: 'token', ...first })).toBe('Please sign in again.');
    expect(await again.signIn('Ann', enterWith('lantern oil'))).toHaveProperty('token');
  });

  it('stop someone guessing, even all at once', async () => {
    const accounts = new Accounts();
    await accounts.signIn('Ann', make('lantern oil'));
    const answers = await Promise.all(
      Array.from({ length: 8 }, (_, index) => accounts.signIn('Ann', enterWith(`guess ${index}`))),
    );
    expect(answers.filter((each) => each === 'That is not the password.')).toHaveLength(5);
    expect(await accounts.signIn('Ann', enterWith('lantern oil'))).toContain('Too many tries');
  });

  it('can have a forgotten password cleared, and the first to sign up looks after the game', async () => {
    const accounts = new Accounts();
    await accounts.signIn('Ann', make('lantern oil'));
    await accounts.signIn('Bob', make('candle wax'));
    expect([accounts.isAdmin('Ann'), accounts.isAdmin('Bob')]).toEqual([true, false]);
    expect(accounts.forget('Bob')).toBe(true);
    expect(await accounts.signIn('Bob', make('a new one'))).toHaveProperty('token');
    expect(new Accounts(accounts.toFile()).isAdmin('ann')).toBe(true);
  });
});

describe('characters', () => {
  it('belong to one account, six at most, and outlive a restart and a forgotten password', async () => {
    const accounts = new Accounts();
    await accounts.signIn('Ann', make('lantern oil'));
    const names = ['Ash', 'Birch', 'Cedar', 'Elm', 'Fir', 'Hazel'];
    for (const name of names) expect(accounts.addCharacter('Ann', name)).toBeUndefined();
    expect(accounts.addCharacter('ann', 'Larch')).toContain('6 characters');
    expect(accounts.addCharacter('Bob', 'ASH')).toContain('taken');
    expect([accounts.owns('ANN', 'ash'), accounts.owns('Bob', 'Ash')]).toEqual([true, false]);

    accounts.forget('Ann');
    const again = new Accounts(JSON.parse(JSON.stringify(accounts.toFile())));
    await again.signIn('Ann', make('a new one'));
    expect(again.charactersOf('Ann')).toHaveLength(6);
  });
});

describe('signing in to the server', () => {
  let open: Listening | undefined;
  afterEach(async () => {
    await open?.close();
    open = undefined;
  });

  async function page(...messages: ClientMessage[]) {
    const socket = new WebSocket(`ws://127.0.0.1:${open!.port}`);
    const got: ServerMessage[] = [];
    let code = 0;
    socket.on('message', (data) => got.push(JSON.parse(String(data)) as ServerMessage));
    socket.on('close', (closed) => (code = closed));
    await new Promise((ready) => socket.once('open', ready));
    const send = (message: ClientMessage) => socket.send(JSON.stringify(message));
    messages.forEach(send);
    return { got, send, code: () => code, types: () => got.map((each) => each.type) };
  }

  it('refuses the wrong password and leaves whoever is playing alone', async () => {
    const realm = new Realm();
    open = await listen(realm, new Accounts(), 0, 20);
    const ann = await page({ type: 'join', name: 'Ann', how: 'new', password: 'lantern oil' });
    await expect.poll(ann.types).toEqual(['welcome']);
    ann.send({ type: 'create', name: 'Ash' });
    await expect.poll(ann.types).toContain('update');
    const thief = await page(
      { type: 'join', name: 'Ann', how: 'password', password: 'lantern?' },
      { type: 'play', input: 'drop all' },
    );
    await expect.poll(thief.code).toBe(4002);
    expect(thief.types()).toEqual(['refused']);
    expect(ann.types()).not.toContain('refused');
    expect(JSON.stringify(ann.got)).not.toContain('lantern oil');

    const welcome = ann.got.find((each) => each.type === 'welcome')!;
    const reload = await page({ type: 'join', name: 'Ann', how: 'token', token: welcome.token });
    await expect.poll(() => reload.got[0]).toMatchObject({ characters: [{ name: 'Ash', level: 1 }] });
    expect(ann.code()).toBe(0);
    reload.send({ type: 'enter', name: 'Ash' });
    await expect.poll(reload.types).toContain('update');
    await expect.poll(ann.code).toBe(4001);
  });

  it('takes stats that add up, and refuses any others', async () => {
    const realm = new Realm();
    open = await listen(realm, new Accounts(), 0, 20);
    const ann = await page({ type: 'join', name: 'Ann', how: 'new', password: 'lantern oil' });
    await expect.poll(ann.types).toEqual(['welcome']);
    const stats = { ...evenStats(), might: 15, wits: 0, resolve: 0 };
    ann.send({ type: 'create', name: 'Ash', stats: { ...stats, wits: 15 } });
    await expect.poll(ann.types).toEqual(['welcome', 'unavailable']);
    ann.send({ type: 'create', name: 'Ash', stats });
    await expect.poll(ann.types).toContain('update');
    expect(realm.players.get('ash')!.state.character.attributes).toEqual(stats);
  });

  it('takes a portrait from the set, keeps it, and shows it to the room', async () => {
    const realm = new Realm();
    open = await listen(realm, new Accounts(), 0, 20);
    const ann = await page({ type: 'join', name: 'Ann', how: 'new', password: 'lantern oil' });
    await expect.poll(ann.types).toEqual(['welcome']);
    ann.send({ type: 'create', name: 'Ash', portrait: '../../secrets' });
    await expect.poll(ann.types).toEqual(['welcome', 'unavailable']);
    // Refused before anything was made, so the name is still free.
    ann.send({ type: 'create', name: 'Ash', portrait: 'low-hood' });
    await expect.poll(ann.types).toContain('update');

    const bob = await page({ type: 'join', name: 'Bob', how: 'new', password: 'candle wax' });
    await expect.poll(bob.types).toEqual(['welcome']);
    bob.send({ type: 'create', name: 'Birch' });
    await expect
      .poll(() => bob.got.flatMap((each) => (each.type === 'update' ? [each.company.here] : [])).at(-1))
      .toMatchObject([{ name: 'Ash', portrait: 'low-hood', look: expect.stringMatching(/^Ash keeps a ragged hood/) }]);

    // A card that was won is told of once, or its window would open again after every command.
    realm.players.get('ash')!.state.newCards = ['7 of clubs'];
    ann.send({ type: 'play', input: 'look' });
    ann.send({ type: 'play', input: 'look' });
    const told = () => ann.got.flatMap((each) => (each.type === 'update' ? [each.state.newCards] : []));
    await expect.poll(() => told().at(-2)).toEqual(['7 of clubs']);
    expect(told().at(-1)).toBeUndefined();

    expect(new Realm(undefined, realm.toFile()).summaryOf('ash').portrait).toBe('low-hood');
  });

  it('lets only the admin change the records', async () => {
    const realm = new Realm();
    open = await listen(realm, new Accounts(), 0, 20);
    const ann = await page({ type: 'join', name: 'Ann', how: 'new', password: 'lantern oil' });
    await expect.poll(ann.types).toContain('welcome');
    ann.send({ type: 'create', name: 'Ash' });
    await expect.poll(ann.types).toContain('update');
    const bob = await page({ type: 'join', name: 'Bob', how: 'new', password: 'candle wax' });
    await expect.poll(bob.types).toContain('welcome');
    // Someone else's character, and a name that is a monster's. Both can be tried again.
    bob.send({ type: 'enter', name: 'Ash' });
    bob.send({ type: 'create', name: 'Ash' });
    bob.send({ type: 'create', name: 'zombie' });
    await expect.poll(bob.types).toEqual(['welcome', 'unavailable', 'unavailable', 'unavailable']);
    // Named like the admin's account, which must not make it the admin.
    bob.send({ type: 'create', name: 'Ann' });
    await expect.poll(bob.types).toContain('update');
    bob.send({ type: 'records', order: 'pause' });
    await expect.poll(() => JSON.stringify(bob.got)).toContain('Only whoever looks after');
    expect(realm.records.paused).toBe(false);
    ann.send({ type: 'records', order: 'pause' });
    await expect.poll(() => realm.records.paused).toBe(true);
  });
});
