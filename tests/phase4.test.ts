import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { mobIdsIn, WANDER_ROOM_CAP, wanderStep } from '@/engine/din';
import { createGame } from '@/engine/game';
import { addItem } from '@/models/character';
import { COINS } from '@/models/gear';
import { Realm } from '../server/realm';
import { BACK_AFTER, LOW_PLAYER_THRESHOLD } from '../server/synthetics';
import { menuFor } from '@/engine/menu';
import { enter } from './fixtures/realm';

describe('wandering mobs', () => {
  it('marks tutorial and safe zones noWander and keeps wandering mobs within the 2-mob room cap', () => {
    for (const id of ['calib-cell', 'temple-square', 'training-yard', 'west-gate']) {
      expect(world.locations[id]!.noWander, id).toBe(true);
    }

    const game = createGame({ seed: 42 });
    let anyMoved = false;
    for (let tick = 4; tick <= 80; tick += 4) {
      const moved = wanderStep(world, game.state.mobs, tick, game.state.seed);
      if (moved.length > 0) anyMoved = true;
      for (const move of moved) {
        const dest = world.locations[move.to]!;
        expect(dest.noWander).toBeUndefined();
        expect(dest.sheltered).toBeUndefined();
        const living = mobIdsIn(world, game.state, move.to).filter((id) => game.state.mobs[id]?.alive);
        expect(living.length).toBeLessThanOrEqual(WANDER_ROOM_CAP);
      }
    }
    expect(anyMoved).toBe(true);
  });
});

describe('Synthetic Anomalies', () => {
  it('supports recruit, follow, barter, and dismiss when online player count is low', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    addItem(ann.player.state.character, COINS, 100);

    ann.does('recruit Vex');
    expect(ann.said()).toContain('You recruit Vex');

    // Moving moves Vex along with Ann.
    ann.does('north');
    expect(realm.synthetics.activeInRoom(ann.player.state.locationId, realm.players.size).some((s) => s.name === 'Vex')).toBe(true);

    // Barter for a loaf with coins.
    ann.does('barter Vex');
    expect(ann.said()).toContain('Vex offers for barter');
    ann.does('barter Vex 10 coins for loaf');
    expect(ann.said()).toContain('You barter');
    expect(ann.player.state.character.inventory.some((entry) => entry.itemId === 'loaf')).toBe(true);

    ann.does('dismiss Vex');
    expect(ann.said()).toContain('You dismiss Vex');

    // `group invite <synthetic>` recruits them directly.
    ann.does('south');
    ann.does('group invite Vex');
    expect(ann.said()).toContain('You recruit Vex');
  });

  it('steps back when online player count reaches LOW_PLAYER_THRESHOLD', () => {
    const realm = new Realm();
    const players = [];
    const names = ['Ann', 'Bob', 'Cat', 'Dan', 'Eve'];
    for (let i = 0; i < LOW_PLAYER_THRESHOLD; i += 1) {
      players.push(enter(realm, names[i]!, 'temple-square'));
    }
    players[0]!.does('recruit Vex');
    expect(players[0]!.said()).toContain('step back');
  });

  const recruited = () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'temple-square');
    ann.does('recruit Vex');
    const vex = realm.synthetics.roster.find((each) => each.name === 'Vex')!;
    const room = Object.values(world.locations).find((each) => each.mobs?.includes('ghoul'))!.id;
    ann.player.state.locationId = room;
    realm.synthetics.follow(realm, 'Ann', room);
    ann.player.state.character.hp = { current: 5000, max: 5000 };
    return { realm, ann, vex, room };
  };

  it('brings a recruit into the group and its fights, where it strikes, is struck and has portrait and health', () => {
    const { realm, ann, vex } = recruited();
    vex.body.state.character.hp = { current: 5000, max: 5000 };
    ann.does('attack ghoul');
    expect(realm.fighting(vex.body)).toBe(true);
    const { mobs } = realm.toFile();
    expect(mobs.ghoul!.players).toBe(2);
    mobs.ghoul!.hp = 5000;
    for (let beat = 0; beat < 60; beat += 1) realm.beat();
    expect(ann.said()).toMatch(/Vex hits the ghoul for/);
    expect(ann.said()).toMatch(/hits? Vex for/);
    realm.flush();
    const shown = ann.got.filter((message) => message.type === 'update').at(-1)!;
    expect(shown.company.group.map((each) => [each.name, each.portrait])).toContainEqual(['Vex', 'brawler']);
    expect(shown.company.here.find((each) => each.name === 'Vex')?.synthetic).toBe('ann');
    expect(shown.company.online).toEqual(['Ann']);
    expect(realm.toFile().players.length).toBe(1);
  });

  it('sends home one that falls, and has it back later', () => {
    const { realm, ann, vex } = recruited();
    ann.does('attack ghoul');
    realm.toFile().mobs.ghoul!.hp = 5000;
    vex.body.state.character.hp.current = 1;
    for (let beat = 0; beat < 200 && !vex.gone; beat += 1) {
      realm.takeOver(vex.body, ['ghoul']);
      realm.beat();
    }
    expect(ann.said()).toContain('Vex falls');
    expect(ann.player.party).toBeUndefined();
    expect(vex.recruitedBy).toBeUndefined();
    expect(realm.synthetics.activeInRoom('temple-square', 1)).not.toContain(vex);
    for (let beat = 0; beat < BACK_AFTER; beat += 1) realm.beat();
    expect(realm.synthetics.activeInRoom('temple-square', 1)).toContain(vex);
    expect(vex.body.state.character.hp.current).toBe(vex.body.state.character.hp.max);
  });

  it('never leads, cannot be attacked, and its name is taken', () => {
    const { realm, ann, vex } = recruited();
    ann.does('group leader vex');
    expect(ann.player.party!.leader).toBe(ann.player);
    ann.does('attack vex');
    expect(ann.last()).toContain('do not see');
    expect(realm.nameTrouble('Vex')).toBeTruthy();
    ann.does('group leave');
    expect([ann.player.party, vex.body.party, vex.recruitedBy]).toEqual([undefined, undefined, undefined]);
  });

  it('can be helped with a heart, and an attack skill can be aimed at a monster by name', () => {
    const { realm, ann, vex } = recruited();
    Object.assign(ann.player.state.character, { slots: ['jack of hearts', 'king of spades'], locked: ['jack of hearts', 'king of spades'] });
    ann.does('attack ghoul');
    realm.toFile().mobs.ghoul!.hp = 5000;
    vex.body.state.character.hp.current = 500;
    vex.body.state.character.hp.max = 5000;
    realm.flush();
    const help = menuFor(world, ann.player.state, { kind: 'self' })!.entries.map((each) => each.label);
    expect(help).toContain('Mending Tide');
    expect(help).not.toContain('Sever');
    const foe = menuFor(world, ann.player.state, { kind: 'mob', id: 'ghoul' })!.entries;
    expect(foe.map((each) => each.label)).toContain('Sever');
    expect(foe.map((each) => each.label)).not.toContain('Mending Tide');
    ann.does('sever on vex');
    expect(ann.last()).toContain('does nothing for a friend');
    ann.does(foe.find((each) => each.label === 'Sever')!.command!);
    expect(ann.last()).toContain('You ready Sever');
    // One skill rests the others for some beats.
    for (let beat = 0; beat < 6; beat += 1) realm.beat();
    ann.does('mending tide on vex');
    expect(ann.last()).toContain('You ready Mending Tide for Vex');
  });
});
