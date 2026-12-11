import { describe, expect, it } from 'vitest';
import { LINGER, Realm } from '../server/realm';
import { enter } from './fixtures/realm';

function founded() {
  const realm = new Realm();
  const ann = enter(realm, 'Ann', 'temple');
  const bob = enter(realm, 'Bob', 'market');
  const cat = enter(realm, 'Cat', 'hall');
  ann.does('guild create The Grey Company');
  for (const each of [bob, cat]) {
    ann.does(`guild invite ${each.player.name}`);
    each.does('accept guild');
  }
  return { realm, ann, bob, cat, guild: () => realm.guilds[0]! };
}

const ranks = (realm: Realm) =>
  Object.fromEntries(realm.guilds[0]!.members.map((member) => [member.name, member.rank]));

describe('a guild', () => {
  it('is founded, named once and joined by invitation', () => {
    const { realm, ann } = founded();
    expect(ranks(realm)).toEqual({ Ann: 'leader', Bob: 'member', Cat: 'member' });
    ann.does('guild create Another');
    expect(ann.last()).toBe('You are in a guild already.');
    const dan = enter(realm, 'Dan');
    dan.does('guild create the grey company');
    expect(dan.last()).toBe('There is a guild of that name.');
    dan.does('guild create X');
    expect(dan.last()).toContain('3 to 24 letters');
    dan.does('guild');
    expect(dan.last()).toContain('You are not in a guild.');
  });

  it('talks across the world, and only to its own', () => {
    const { realm, ann, bob, cat } = founded();
    const dan = enter(realm, 'Dan');
    ann.does('guildtell to the tower');
    for (const each of [bob, cat]) expect(each.last()).toBe('Ann tells the guild, “to the tower”');
    expect(dan.said()).not.toContain('to the tower');
    dan.does('gu hello');
    expect(dan.last()).toBe('You are not in a guild.');
  });

  it('keeps each rank to its powers', () => {
    const { realm, ann, bob, cat } = founded();
    bob.does('guild kick cat');
    expect(bob.last()).toBe('Only the leader and officers can do that.');
    ann.does('guild promote bob');
    ann.does('guild promote cat');
    bob.does('guild kick cat');
    expect(bob.last()).toBe('Only the leader can do that to an officer.');
    bob.does('guild kick ann');
    expect(realm.guilds[0]!.members).toHaveLength(3);
    bob.does('guild promote cat');
    expect(bob.last()).toBe('Only the leader can do that.');
    ann.does('guild demote cat');
    bob.does('guild kick cat');
    expect(ranks(realm)).toEqual({ Ann: 'leader', Bob: 'officer' });
    expect(cat.said()).toContain('Bob puts Cat out of The Grey Company.');
  });

  it('is never left without a leader, and ends only when named', () => {
    const { realm, ann, bob } = founded();
    ann.does('guild leave');
    expect(ann.last()).toContain('Hand the guild over first');
    ann.does('guild leader bob');
    expect(ranks(realm)).toEqual({ Ann: 'officer', Bob: 'leader', Cat: 'member' });
    ann.does('guild leave');
    expect(ranks(realm)).toEqual({ Bob: 'leader', Cat: 'member' });
    bob.does('guild disband');
    expect(realm.guilds).toHaveLength(1);
    bob.does('guild disband The Grey Company');
    expect(realm.guilds).toHaveLength(0);
  });

  it('refuses an invitation whose sender has since lost the right', () => {
    const { realm, ann, bob } = founded();
    const dan = enter(realm, 'Dan');
    ann.does('guild promote bob');
    bob.does('guild invite dan');
    ann.does('guild demote bob');
    dan.does('accept');
    expect(dan.last()).toBe('That invitation no longer stands.');
  });

  it('is kept with its message, roster and those who are away', () => {
    const { realm, ann, bob } = founded();
    ann.does('guild motd Meet at the fountain.');
    realm.drop(bob.player, bob.send);
    for (let beat = 0; beat <= LINGER; beat += 1) realm.beat();
    ann.does('guild');
    expect(ann.last()).toContain('Bob (member, level 1)');
    expect(ann.last()).toContain('Ann (leader, level 1, playing)');

    const again = new Realm(undefined, JSON.parse(JSON.stringify(realm.toFile())));
    const back = enter(again, 'Ann');
    expect(back.last()).toBe('The Grey Company: Meet at the fountain.');
    enter(again, 'Bob');
    expect(back.last()).toBe('Bob of your guild is here to play.');
    back.does('guild kick cat');
    expect(ranks(again)).toEqual({ Ann: 'leader', Bob: 'member' });
    back.does('who');
    expect(back.last()).toContain('Ann (level 1, Null Caste, The Grey Company)');
  });
});
