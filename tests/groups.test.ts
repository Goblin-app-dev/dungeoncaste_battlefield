import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { scaled } from '@/engine/foes';
import { Realm } from '../server/realm';
import { PARTY_LIMIT } from '../server/social/party';
import { partyTrial } from './fixtures/parties';
import { enter } from './fixtures/realm';

function pair(room = 'temple') {
  const realm = new Realm();
  const ann = enter(realm, 'Ann', room);
  const bob = enter(realm, 'Bob', room);
  const cat = enter(realm, 'Cat', 'market');
  ann.does('group invite bob');
  bob.does('accept');
  return { realm, ann, bob, cat };
}

describe('a group', () => {
  it('is joined by invitation, which can be declined', () => {
    const { realm, ann, bob, cat } = pair();
    expect([...ann.player.party!].map((each) => each.name)).toEqual(['Ann', 'Bob']);
    expect(bob.player.following).toBe(ann.player);
    ann.does('group cat');
    expect(cat.said()).toContain('Ann invites you to a group. Type accept or decline.');
    cat.does('decline');
    expect(ann.said()).toContain('Cat will not join your group.');
    cat.does('accept');
    expect(cat.last()).toBe('You have nothing to answer.');
    bob.does('group invite cat');
    expect(bob.last()).toBe('Only the leader can invite people.');
    realm.flush();
    expect(ann.got.at(-1)).toMatchObject({
      company: { group: [{ name: 'Ann', leads: true, near: true }, { name: 'Bob', leads: false, near: true }] },
    });
  });

  it('talks among itself', () => {
    const { ann, bob, cat } = pair();
    ann.does('gtell this way');
    expect(bob.last()).toBe('Ann tells the group, “this way”');
    expect(cat.said()).not.toContain('this way');
    cat.does('gtell hello');
    expect(cat.last()).toBe('You are not in a group.');
  });

  it('has a leader who can kick, hand over and disband', () => {
    const { ann, bob, cat } = pair();
    ann.does('invite cat');
    cat.does('accept ann');
    bob.does('group kick cat');
    expect(bob.last()).toBe('Only the leader can do that.');
    ann.does('group leader bob');
    expect(ann.player.party!.leader).toBe(bob.player);
    bob.does('group kick cat');
    expect(cat.player.party).toBeUndefined();
    bob.does('group disband');
    expect(ann.player.party).toBeUndefined();
    expect(bob.player.party).toBeUndefined();
  });

  it('passes to the next when the leader leaves, and ends with one left', () => {
    const { ann, bob, cat } = pair();
    ann.does('invite cat');
    cat.does('accept');
    ann.does('group leave');
    expect(bob.player.party!.leader).toBe(bob.player);
    expect(cat.player.following).toBeUndefined();
    cat.does('group leave');
    expect(bob.player.party).toBeUndefined();
  });

  it(`holds ${PARTY_LIMIT}`, () => {
    const { realm, ann } = pair('temple');
    for (const name of ['Dan', 'Eve']) {
      const each = enter(realm, name);
      ann.does(`invite ${name}`);
      each.does('accept');
    }
    ann.does('invite cat');
    expect(ann.last()).toContain('at most');
  });
});

describe('following', () => {
  it('goes where the leader goes, until told to stop', () => {
    const { ann, bob } = pair('temple-square');
    ann.does('west');
    expect(bob.player.state.locationId).toBe('gatehouse');
    bob.does('follow stop');
    ann.does('east');
    expect(bob.player.state.locationId).toBe('gatehouse');
  });

  it('shows the way through what the leader found, and needs a group', () => {
    const { realm, ann, bob, cat } = pair('hall');
    // The crows would not let anybody stop to open a door.
    const { mobs } = realm.toFile();
    for (const id of world.locations.hall!.mobs ?? []) mobs[id]!.alive = false;
    ann.player.state.discovered.push('trapdoor');
    ann.does('open trapdoor');
    ann.does('go trapdoor');
    if (ann.player.state.locationId === 'cellar') {
      expect(bob.player.state.discovered).toContain('trapdoor');
    }
    cat.does('follow ann');
    expect(cat.last()).toContain('You can follow people in your group.');
  });

  it('still follows tracks', () => {
    const { ann } = pair('hall');
    ann.does('follow tracks');
    expect(ann.said()).not.toContain('people in your group');
  });
});

describe('a group’s fight', () => {
  const room = Object.values(world.locations).find((each) => each.mobs?.includes('skeleton'))!.id;

  /** The zombie beside it attacks on sight, and would pull everyone in. */
  function quiet() {
    const all = pair(room);
    all.realm.toFile().mobs.zombie!.alive = false;
    return all;
  }

  it('is joined by those beside, and scales the monster to who is in it', () => {
    const { realm, ann, bob, cat } = quiet();
    ann.does('invite cat');
    cat.does('accept');
    ann.does('attack skeleton');
    const { skeleton } = realm.toFile().mobs;
    expect(bob.said()).toContain('You join Ann against the skeleton.');
    // Cat is in the group and not in the room.
    expect(skeleton!.players).toBe(2);
    expect(realm.fighting(cat.player)).toBe(false);
    expect(skeleton!.hp).toBeGreaterThan(world.mobs.skeleton!.hp);
  });

  it('can be sat out', () => {
    const { realm, ann, bob } = quiet();
    bob.does('assist off');
    ann.does('attack skeleton');
    expect(realm.fighting(bob.player)).toBe(false);
    const { skeleton } = realm.toFile().mobs;
    expect(skeleton!.players).toBe(1);
    // Joining later is no free blow, or a crowd would open with a volley.
    const { hp } = skeleton!;
    bob.does('attack skeleton');
    const now = realm.toFile().mobs.skeleton!;
    expect(now).toMatchObject({ players: 2, hp: hp * 2 });
  });

  it('does not get easier when someone runs, and is over when all have', () => {
    const { realm, ann, bob } = quiet();
    ann.does('attack skeleton');
    const { mobs } = realm.toFile();
    bob.player.state.locationId = 'temple';
    ann.player.state.character.hp = { current: 5000, max: 5000 };
    realm.beat();
    expect(mobs.skeleton!.players).toBe(2);
    ann.player.state.locationId = 'temple';
    realm.beat();
    expect(mobs.skeleton!.players).toBeUndefined();
    expect(mobs.skeleton!.hp).toBeLessThanOrEqual(world.mobs.skeleton!.hp);
  });

  it('counts health by the head and leaves one player’s monster alone', () => {
    const { skeleton } = world.mobs;
    expect(scaled(skeleton!, 1)).toBe(skeleton);
    expect(scaled(skeleton!, 3).hp).toBe(skeleton!.hp * 3);
  });

  it.each(Object.values(world.mobs).filter((mob, index, all) => all.findIndex((each) => each.rank === mob.rank) === index))(
    'hits four players twice as hard, as a $rank does',
    (mob) => {
      expect(scaled(mob, 4).damage[0]).toBeCloseTo(mob.damage[0] * 2);
      expect(scaled(mob, 4).damage[1]).toBeCloseTo(mob.damage[1] * 2);
    },
  );

  it('turns on whoever hurts it most, and tells the room', () => {
    const { realm, ann, bob } = quiet();
    ann.does('attack skeleton');
    const { mobs } = realm.toFile();
    for (const { player } of [ann, bob]) player.state.character.hp = { current: 50_000, max: 50_000 };
    ann.player.state.character.equipment.weapon = null;
    expect(realm.aimingAt(ann.player)).toContain('skeleton');
    for (let beat = 0; beat < 80 && !ann.said().includes('turns on Bob!'); beat += 1) {
      mobs.skeleton!.hp = 10_000;
      realm.beat();
    }
    expect(ann.said()).toContain('The skeleton turns on Bob!');
    expect(bob.said()).toContain('The skeleton turns on you!');
    expect(realm.aimingAt(bob.player)).toContain('skeleton');
  });
});

describe('monsters against a party of their own level', () => {
  // Nobody heals or runs. Alone it is about 70% for the skeleton, which waits to be hit first, then 55%, 50% and 40%.
  // Company helps: against four it hits only twice as hard. About one of the four still falls.
  const bands = [
    ['skeleton', 2, 0.74, 0.93],
    ['skeleton', 4, 0.88, 1.01],
    ['zombie', 2, 0.6, 0.82],
    ['zombie', 4, 0.88, 1.01],
    ['ghoul', 2, 0.53, 0.75],
    ['ghoul', 4, 0.77, 0.96],
    ['queen-spider', 2, 0.5, 0.72],
    ['queen-spider', 4, 0.73, 0.94],
  ] as const;
  it.each(bands)('%s is easier in company, for %i', (id, size, low, high) => {
    const { wins } = partyTrial(id, size, 400);
    expect(wins).toBeGreaterThan(low);
    expect(wins).toBeLessThan(high);
  }, 300_000);
});
