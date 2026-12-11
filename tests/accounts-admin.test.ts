import { describe, expect, it } from 'vitest';
import { Accounts } from '../server/accounts';
import { keep } from '../server/keeper';
import { orderOnAccounts } from '../server/orders';
import { Realm } from '../server/realm';
import { saveAndLoad, enter } from './fixtures/realm';

const word = () => 'candle wax';

describe('names with underscores', () => {
  it('are allowed inside, not at the ends, for accounts and characters', async () => {
    const accounts = new Accounts();
    expect(await accounts.signIn('Test_Account', { how: 'new', password: word() })).toHaveProperty('token');
    for (const bad of ['_ann', 'ann_', '_', 'a b']) {
      expect(await accounts.signIn(bad, { how: 'new', password: word() })).toContain('underscores');
      expect(new Realm().nameTrouble(bad)).toContain('underscores');
    }
    expect(new Realm().nameTrouble('Test_Bryan')).toBeUndefined();
  });

  it('are shown with a capital after the underscore, and answer to the social words', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    const other = enter(realm, 'test_bryan', 'temple-square');
    expect(other.player.name).toBe('Test_Bryan');
    expect(realm.summaryOf('test_bryan').name).toBe('Test_Bryan');
    for (const input of ['look test_bryan', 'glance Test_Bryan', 'x test_bryan']) {
      ann.does(input);
      expect(ann.last()).not.toContain('cannot');
    }
    ann.does('tell test_bryan hello there');
    expect(other.last()).toContain('hello there');
    ann.does('give 0 coins to test_bryan');
    expect(ann.last()).not.toContain('Nobody called');
    ann.does('trade test_bryan');
    expect(ann.last()).not.toContain('Nobody called');
    ann.does('group invite test_bryan');
    expect(other.last()).toContain('accept');
    ann.does('follow test_bryan');
    ann.does('ignore test_bryan');
    expect(ann.last()).toContain('Test_Bryan');
    ann.does('unignore test_bryan');
    expect(ann.player.ignored).toEqual([]);
  });
});

describe('resetting a password', () => {
  const setup = async () => {
    const realm = new Realm();
    const accounts = new Accounts();
    await accounts.signIn('boss', { how: 'new', password: word() });
    const old = (await accounts.signIn('rob_two', { how: 'new', password: word() })) as { token: string };
    const closed: string[] = [];
    const keeping = { realm, accounts, close: (account: string) => void closed.push(account), backup: () => '' };
    realm.keep = (input) => keep(keeping, input);
    return { realm, accounts, closed, old, keeping };
  };

  it('gives a temporary password that works, ends the old one, and signs pages out', async () => {
    const { accounts, closed, old, keeping } = await setup();
    const answer = keep(keeping, 'resetpassword Rob_Two') as { once: string };
    const password = /is (\S+) \./.exec(answer.once)![1]!;
    expect(closed).toEqual(['rob_two']);
    expect(await accounts.signIn('rob_two', { how: 'token', token: old.token })).toBe('Please sign in again.');
    expect(await accounts.signIn('rob_two', { how: 'password', password: word() })).toBe('That is not the password.');
    expect(await accounts.signIn('rob_two', { how: 'password', password })).toHaveProperty('token');
    expect(keep(keeping, 'resetpassword boss')).toBe('That is you.');
  });

  it('shows it to the admin once and never saves it', async () => {
    const { realm } = await setup();
    const boss = enter(realm, 'Ann', 'temple');
    boss.player.keeper = true;
    boss.does('resetpassword rob_two');
    const line = boss.last();
    const password = /is (\S+) \./.exec(line)![1]!;
    expect(JSON.stringify(saveAndLoad(realm))).not.toContain(password);
    realm.flush();
    const sent = boss.got.at(-1) as { log: { text: string }[] };
    expect(sent.log.some((entry) => entry.text === line)).toBe(true);
    expect(boss.said()).not.toContain(password);
  });
});

describe('naming another admin from the command line', () => {
  it('moves the care of the game to an account that exists', async () => {
    const accounts = new Accounts();
    await accounts.signIn('boss', { how: 'new', password: word() });
    await accounts.signIn('next_one', { how: 'new', password: word() });
    expect(orderOnAccounts(accounts, ['make-admin', 'nobody'])).toMatchObject({ ok: false });
    expect(accounts.isAdmin('boss')).toBe(true);
    expect(orderOnAccounts(accounts, ['make-admin', 'Next_One'])).toMatchObject({ ok: true });
    expect(accounts.isAdmin('boss')).toBe(false);
    expect(new Accounts(accounts.toFile()).isAdmin('next_one')).toBe(true);
    expect(orderOnAccounts(accounts, ['not-an-order'])).toBeUndefined();
  });
});
