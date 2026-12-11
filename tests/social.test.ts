import { describe, expect, it } from 'vitest';
import { LINGER, Realm } from '../server/realm';
import { enter } from './fixtures/realm';

function three() {
  const realm = new Realm();
  return {
    realm,
    ann: enter(realm, 'Ann', 'temple'),
    bob: enter(realm, 'Bob', 'temple'),
    cat: enter(realm, 'Cat', 'market'),
  };
}

describe('channels', () => {
  it('say and emote reach the room', () => {
    const { ann, bob, cat } = three();
    ann.does('say Hello, Bob');
    expect(ann.last()).toBe('You say, “Hello, Bob”');
    expect(bob.last()).toBe('Ann says, “Hello, Bob”');
    ann.does("'no space");
    expect(bob.last()).toBe('Ann says, “no space”');
    bob.does(':bows low');
    expect(ann.last()).toBe('Bob bows low');
    expect(cat.said()).not.toMatch(/Hello|space|bows/);
  });

  it('tell finds one person, and reply finds them back', () => {
    const { ann, bob, cat } = three();
    cat.does('reply hm');
    expect(cat.last()).toContain('Nobody has told you');
    ann.does('tell ca meet me outside');
    expect(cat.last()).toBe('Ann tells you, “meet me outside”');
    cat.does('reply on my way');
    expect(ann.last()).toBe('Cat tells you, “on my way”');
    expect(bob.said()).not.toMatch(/outside|on my way/);
    ann.does('tell zed hello');
    expect(ann.last()).toBe('Nobody called zed is playing.');
  });

  it('gossip reaches everyone who has it on, and speaking turns it on again', () => {
    const { ann, bob, cat } = three();
    bob.does('gossip');
    expect(bob.last()).toBe('The gossip channel is off.');
    ann.does('chat anyone there?');
    expect(cat.last()).toBe('Ann gossips, “anyone there?”');
    expect(bob.said()).not.toContain('anyone there?');
    bob.does('gossip me');
    ann.does('gos good');
    expect(bob.last()).toBe('Ann gossips, “good”');
  });

  it('refuses tells when they are off, and says so', () => {
    const { ann, cat } = three();
    cat.does('channels tell off');
    ann.does('tell cat hello');
    expect(ann.last()).toBe('Cat is not listening to tells.');
    cat.does('channels say off');
    expect(cat.last()).toBe('The say channel is always on.');
    cat.does('channels');
    expect(cat.last()).toContain('(off)');
  });

  it('are remembered, and kept out of the combat scroll’s way', () => {
    const { realm, ann } = three();
    ann.does('channels gossip off');
    const again = new Realm(undefined, JSON.parse(JSON.stringify(realm.toFile())));
    const back = enter(again, 'Ann');
    expect(back.player.quiet).toEqual(['gossip']);
    back.does('say hello');
    expect(back.player.state.log.at(-1)!.kind).toBe('chat');
  });
});

describe('people', () => {
  it('can be listed and looked at', () => {
    const { ann, bob } = three();
    ann.does('who');
    expect(ann.last()).toMatch(/^3 playing: Ann \(level 1, Null Caste\), Bob \(level 1, Null Caste\), and Cat/);
    ann.does('look bob');
    expect(ann.last()).toMatch(/^Bob .*\. They are level 1 and unhurt\. Using: /);
    expect(bob.last()).toBe('Ann looks at you.');
    const heard = bob.said();
    ann.does('glance bob');
    expect(ann.last()).toMatch(/^Bob [^.]*\. They are level 1 and unhurt\.$/);
    expect(bob.said()).toEqual(heard);
  });

  it('leave the engine every command that is not about people', () => {
    const { ann } = three();
    ann.does('inventory');
    expect(ann.last()).toMatch(/^You carry/);
    ann.does('constructor');
    expect(ann.said()).toContain('constructor');
    expect(ann.player.state.log.at(-1)!.kind).toBe('system');
    ann.does('help');
    expect(ann.last()).toContain('Help is open');
    ann.does('say again please');
    ann.does('!');
    expect(ann.last()).toBe('You say, “again please”');
  });

  it('are still there after a short loss of connection', () => {
    const { realm, ann } = three();
    realm.drop(ann.player, ann.send);
    for (let beat = 0; beat < LINGER; beat += 1) realm.beat();
    expect(enter(realm, 'Ann').player).toBe(ann.player);
    realm.drop(ann.player, ann.player.send!);
    for (let beat = 0; beat <= LINGER; beat += 1) realm.beat();
    expect(realm.players.has('ann')).toBe(false);
  });
});
