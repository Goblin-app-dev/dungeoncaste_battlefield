import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WebSocket } from 'ws';
import { world } from '@/data/world';
import { PLAYER_UNIT, getLegalMoveSquares } from '@/engine/battlefield';
import type { ServerMessage } from '@/net/protocol';
import { enter } from './fixtures/realm';
import { Accounts } from '../server/accounts';
import { allowedOrigin, listen, type Listening } from '../server/listen';
import { DOOR_RESET, LONG_RESPAWN, Realm, type Player } from '../server/realm';

type Update = Extract<ServerMessage, { type: 'update' }>;

const tough = (player: Player) => (player.state.character.hp = { current: 5000, max: 5000 });

describe('names', () => {
  it('must be plain, free and no monster', () => {
    const realm = new Realm();
    const join = (name: string) => realm.join(name, () => undefined);
    expect(join('A')).toContain('2 to 16');
    expect(join('Ann the Great')).toContain('2 to 16');
    expect(join('ghoul')).toContain('something else');
    expect((join('  aNN ') as Player).name).toBe('Ann');
    expect((join('constructor') as Player).name).toBe('Constructor');
  });

  it('pass to a new page, and the old page is told', () => {
    const realm = new Realm();
    const first = enter(realm, 'Ann');
    const second = enter(realm, 'ann');
    expect(second.player).toBe(first.player);
    expect(first.got.at(-1)).toMatchObject({ type: 'refused' });
    realm.drop(first.player, first.send);
    expect(realm.players.has('ann')).toBe(true);
  });
});

describe('a shared world', () => {
  it('shows people arriving, leaving and what they drop', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'graveyard-north');
    const bob = enter(realm, 'Bob', 'graveyard-north');
    ann.does('drop all');
    expect(bob.said()).toMatch(/Ann drops the /);
    expect(bob.player.state.locationId).toBe('graveyard-north');
    bob.does('get all');
    expect(ann.said()).toMatch(/Bob picks up the /);
    ann.does('look');
    expect(ann.said()).toContain('Bob is here.');
    bob.does('go south');
    expect(ann.said()).toMatch(/Bob leaves by the /);
  });

  it('shares doors, and keeps chests and finds to each player', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'gatehouse');
    const bob = enter(realm, 'Bob', 'gatehouse');
    ann.player.state.character.inventory.push({ itemId: 'iron-key', qty: 1 });
    ann.does('unlock door with key');
    ann.does('open door');
    expect(bob.said()).toContain('Ann opens the ');
    bob.does('go door');
    expect(bob.player.state.locationId).toBe('hall');

    const chest = Object.values(world.locations).find((room) => room.objects.includes('chest'))!.id;
    for (const each of [ann, bob]) each.player.state.locationId = chest;
    ann.player.state.objectStates.chest!.locked = false;
    ann.does('open chest');
    expect(ann.player.state.objectStates.chest!.open).toBe(true);
    expect(bob.player.state.objectStates.chest!.open).not.toBe(true);
    expect(bob.player.state.achievements).not.toContain('what-was-kept');
  });

  it('shuts a door again once nobody has been near it for a while', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'gatehouse');
    ann.player.state.character.inventory.push({ itemId: 'iron-key', qty: 1 });
    ann.does('unlock door with key');
    ann.does('open door');
    for (let beat = 0; beat < DOOR_RESET + 1; beat += 1) realm.beat();
    expect(realm.toFile().doors['wooden-door']!.open).toBe(true);
    ann.player.state.locationId = 'temple';
    for (let beat = 0; beat < DOOR_RESET + 1; beat += 1) realm.beat();
    expect(realm.toFile().doors['wooden-door']).toEqual({ open: false, locked: true });
  });
});

describe('fighting together', () => {
  const roomOf = (mobId: string) =>
    Object.values(world.locations).find((room) => room.mobs?.includes(mobId))!.id;

  it('shares one monster, which swings once a beat at whoever fought it first', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', roomOf('ghoul'));
    const bob = enter(realm, 'Bob', roomOf('ghoul'));
    tough(ann.player);
    tough(bob.player);
    ann.does('attack ghoul');
    bob.does('attack ghoul');
    realm.toFile().mobs.ghoul!.hp = 5000;
    for (let beat = 0; beat < 20; beat += 1) realm.beat();
    expect(bob.said()).toMatch(/Ann hits the ghoul for \d+/);
    expect(ann.said()).toMatch(/Bob hits the ghoul for \d+/);
    expect(ann.player.state.character.hp.current).toBeLessThan(5000);
    expect(bob.player.state.character.hp.current).toBe(5000);
    expect(realm.toFile().mobs.ghoul!.beats).toBe(20);

    ann.player.state.locationId = 'temple';
    for (let beat = 0; beat < 10; beat += 1) realm.beat();
    expect(bob.player.state.character.hp.current).toBeLessThan(5000);
  });

  it('pays everyone who fought, and nobody who watched', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', roomOf('ghoul'));
    const bob = enter(realm, 'Bob', roomOf('ghoul'));
    const cat = enter(realm, 'Cat', 'temple');
    for (const each of [ann, bob]) {
      tough(each.player);
      each.does('attack ghoul');
    }
    for (let beat = 0; beat < 200 && realm.toFile().mobs.ghoul!.alive; beat += 1) realm.beat();
    expect(realm.toFile().mobs.ghoul!.alive).toBe(false);
    for (const each of [ann, bob]) {
      const { character, tally } = each.player.state;
      expect(tally['kill:ghoul']).toBe(1);
      expect(each.player.state.achievements).toContain('first-mini-boss');
      expect(character.inventory.some((entry) => entry.itemId === 'miniature-ghoul')).toBe(true);
      expect(realm.fighting(each.player)).toBe(false);
    }
    expect(cat.player.state.character.xp).toBe(0);
    expect(cat.player.state.achievements).not.toContain('first-mini-boss');
  });

  it('counts a first for the group standing there, though they never struck', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', roomOf('straw-dummy'));
    const bob = enter(realm, 'Bob', roomOf('straw-dummy'));
    const cat = enter(realm, 'Cat', roomOf('straw-dummy'));
    ann.does('group invite bob');
    bob.does('accept');
    bob.does('assist off');
    tough(ann.player);
    ann.does('attack dummy');
    for (let beat = 0; beat < 200 && realm.toFile().mobs['straw-dummy']!.alive; beat += 1) realm.beat();
    expect(bob.player.state.tally['feat:straw-dummy']).toBe(1);
    expect(bob.player.state.tally.kills).toBeUndefined();
    expect(cat.player.state.tally['feat:straw-dummy']).toBeUndefined();
  });

  it('brings back even the monsters that never return alone, once the room is empty', () => {
    const realm = new Realm();
    const file = realm.toFile();
    file.mobs['queen-spider'] = { hp: 0, alive: false, diedTurn: 0 };
    for (let beat = 0; beat < LONG_RESPAWN; beat += 1) realm.beat();
    expect(realm.toFile().mobs['queen-spider']!.alive).toBe(true);
  });

  it('is seen through by someone whose page closes', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', roomOf('ghoul'));
    tough(ann.player);
    ann.does('attack ghoul');
    realm.drop(ann.player, ann.send);
    expect(realm.players.has('ann')).toBe(true);
    for (let beat = 0; beat < 300 && realm.players.has('ann'); beat += 1) realm.beat();
    expect(realm.players.has('ann')).toBe(false);
    expect(enter(realm, 'Ann').player.state.tally['kill:ghoul']).toBe(1);
  });
});

describe('the clock', () => {
  it('heals, and typing does not', () => {
    const realm = new Realm();
    const { player, does } = enter(realm, 'Ann', 'temple-square');
    player.state.character.hp = { current: 1, max: 100 };
    for (let count = 0; count < 5; count += 1) does('look');
    expect(player.state.character.hp.current).toBe(1);
    const { hp } = player.state.character;
    const beats = (count: number) => {
      const before = hp.current;
      for (let beat = 0; beat < count; beat += 1) realm.beat();
      return hp.current - before;
    };
    // At 5 Endurance, 1.1 a beat standing, and ten times that resting by the fountain.
    expect(beats(10)).toBe(11);
    does('rest');
    expect(beats(5)).toBe(56);
    does('look');
    expect(beats(10)).toBe(11);
  });
});

describe('keeping', () => {
  it('survives a restart', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'hall');
    ann.does('drop all');
    ann.player.state.character.xp = 42;
    const again = new Realm(world, JSON.parse(JSON.stringify(realm.toFile())));
    const back = enter(again, 'Ann');
    expect(back.player.state.character.xp).toBe(42);
    expect(back.player.state.locationId).toBe('hall');
    back.does('get all');
    expect(back.player.state.character.inventory.length).toBeGreaterThan(0);
  });

  it('decouples worldBeat from combatBeat and supports live 2.5s / 3.0s toggling', () => {
    const realm = new Realm();
    expect(realm.combatBeatMs).toBe(3000);
    const ann = enter(realm, 'Ann', 'temple-square');
    realm.setCombatBeatMs(2500);
    realm.flush();
    expect(realm.combatBeatMs).toBe(2500);
    const lastUpdate = ann.got.filter((m) => m.type === 'update').at(-1);
    expect(lastUpdate?.company.combatBeatMs).toBe(2500);
    expect(typeof lastUpdate?.company.nextCombatAt).toBe('number');

    // Resting advances on worldBeat without running combatBeat.
    ann.player.state.character.hp.current = 1;
    ann.does('rest');
    realm.worldBeat();
    expect(ann.player.state.character.hp.current).toBeGreaterThan(1);
  });

  it('applies a grid drag on the server, refuses what the grid forbids, and keeps it in the save', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'graveyard-road');
    tough(ann.player);
    ann.does('kill skeleton');
    const bf = ann.player.state.battlefield!;
    expect(bf).toBeDefined();
    const dest = getLegalMoveSquares(bf, PLAYER_UNIT)[0]!;
    realm.moveUnit(ann.player, PLAYER_UNIT, dest.col, dest.row);
    expect(bf.units[PLAYER_UNIT]).toMatchObject(dest);
    realm.flush();
    const update = ann.got.filter((m) => m.type === 'update').at(-1) as Update;
    expect(update.state.battlefield?.units[PLAYER_UNIT]).toMatchObject(dest);

    // A square a foe holds is refused, and said so.
    const foe = Object.values(bf.units).find((unit) => unit.side === 'monster')!;
    realm.moveUnit(ann.player, PLAYER_UNIT, foe.col, foe.row);
    expect(bf.units[PLAYER_UNIT]).toMatchObject(dest);
    expect(ann.said()).toContain('You cannot move there.');
    // Nobody drags a monster about.
    const was = { col: foe.col, row: foe.row };
    const free = getLegalMoveSquares(bf, foe.id)[0]!;
    realm.moveUnit(ann.player, foe.id, free.col, free.row);
    expect(bf.units[foe.id]).toMatchObject(was);

    const again = new Realm(world, JSON.parse(JSON.stringify(realm.toFile())));
    const back = enter(again, 'Ann');
    expect(back.player.state.battlefield?.units[PLAYER_UNIT]).toMatchObject(dest);
  });
});

describe('the server', () => {
  let open: Listening | undefined;
  afterEach(async () => {
    await open?.close();
    open = undefined;
  });

  it('turns away pages from other sites', () => {
    expect(allowedOrigin('http://localhost:12000')).toBe(true);
    expect(allowedOrigin('http://[::1]:12000')).toBe(true);
    expect(allowedOrigin('https://example.com')).toBe(false);
    expect(allowedOrigin('http://localhost.example.com')).toBe(false);
    expect(allowedOrigin('null')).toBe(false);
    const tunnel = 'a-b-c.trycloudflare.com';
    expect(allowedOrigin(`https://${tunnel}`, tunnel)).toBe(true);
    expect(allowedOrigin('https://other.trycloudflare.com', tunnel)).toBe(false);
    expect(allowedOrigin('https://example.com', 'example.com')).toBe(false);
  });

  it('lets the operator list their own hosts, exactly and no wider', async () => {
    const before = process.env.WATCHTOWER_ORIGINS;
    const withOrigins = async (value: string | undefined) => {
      if (value === undefined) delete process.env.WATCHTOWER_ORIGINS;
      else process.env.WATCHTOWER_ORIGINS = value;
      vi.resetModules();
      return (await import('../server/listen')).allowedOrigin;
    };
    try {
      const listed = await withOrigins('mud.example.com, 203.0.113.7:12001');
      expect(listed('https://mud.example.com')).toBe(true);
      expect(listed('http://203.0.113.7:12001')).toBe(true);
      // Exact host only: no subdomain, no suffix, no other port.
      expect(listed('https://evil.mud.example.com')).toBe(false);
      expect(listed('https://mud.example.com.evil.com')).toBe(false);
      expect(listed('http://203.0.113.7:9999')).toBe(false);
      expect(listed('https://example.com')).toBe(false);
      // The old rules still hold alongside the list.
      expect(listed('http://localhost:12000')).toBe(true);
      const tunnel = 'a-b-c.trycloudflare.com';
      expect(listed(`https://${tunnel}`, tunnel)).toBe(true);
      expect(listed('https://other.trycloudflare.com', tunnel)).toBe(false);

      // Empty or unset behaves exactly as before.
      for (const value of ['', undefined]) {
        const plain = await withOrigins(value);
        expect(plain('https://mud.example.com')).toBe(false);
        expect(plain('http://localhost:12000')).toBe(true);
        expect(plain('https://example.com')).toBe(false);
      }
    } finally {
      if (before === undefined) delete process.env.WATCHTOWER_ORIGINS;
      else process.env.WATCHTOWER_ORIGINS = before;
      vi.resetModules();
    }
  });

  it('hands out the built game and nothing beside it', async () => {
    const folder = mkdtempSync(join(tmpdir(), 'watchtower-'));
    mkdirSync(join(folder, 'dist'));
    writeFileSync(join(folder, 'dist', 'index.html'), 'the game');
    writeFileSync(join(folder, 'realm.json'), 'secret');
    open = await listen(new Realm(), new Accounts(), 0, 20, join(folder, 'dist'));
    const site = `http://127.0.0.1:${open.port}`;
    expect(await (await fetch(site)).text()).toBe('the game');
    for (const path of ['/..%2Frealm.json', '/..%5Crealm.json', '/%00.json', '/none.js']) {
      expect((await fetch(site + path)).status).toBe(404);
    }
    expect((await fetch(`${site}/%zz`)).status).toBe(400);
    rmSync(folder, { recursive: true });
  });

  it('lets two browsers play in one world', async () => {
    open = await listen(new Realm(), new Accounts(), 0, 20);
    const join = async (name: string) => {
      const socket = new WebSocket(`ws://127.0.0.1:${open!.port}`);
      const updates: Update[] = [];
      socket.on('message', (data) => {
        const message = JSON.parse(String(data)) as ServerMessage;
        if (message.type === 'update') updates.push(message);
      });
      await new Promise((ready) => socket.once('open', ready));
      socket.send(JSON.stringify({ type: 'join', name, how: 'new', password: `${name} test pass` }));
      await new Promise((welcomed) => socket.once('message', welcomed));
      socket.send(JSON.stringify({ type: 'create', name }));
      return { socket, updates, play: (input: string) => socket.send(JSON.stringify({ type: 'play', input })) };
    };
    const ann = await join('Ann');
    await expect.poll(() => ann.updates.length).toBeGreaterThan(0);
    expect(ann.updates[0]!.fresh).toBe(true);
    const bob = await join('Bob');
    await expect.poll(() => ann.updates.at(-1)!.company.here).toMatchObject([{ name: 'Bob' }]);
    ann.socket.send('not json');
    bob.play('drop all');
    await expect
      .poll(() => ann.updates.flatMap((update) => update.log).map((entry) => entry.text).join('\n'))
      .toContain('Bob drops');
    bob.socket.close();
    await expect.poll(() => ann.updates.at(-1)!.company.online, { timeout: 4000 }).toEqual(['Ann']);
  });

  it('carries a grid drag over the socket, and ignores a malformed one', async () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'graveyard-road');
    tough(ann.player);
    for (const mob of Object.values(ann.player.state.mobs)) mob.hp = 5000;
    ann.does('kill skeleton');
    const bf = ann.player.state.battlefield!;
    const dest = getLegalMoveSquares(bf, PLAYER_UNIT)[0]!;
    // The account must own the character the fixture already put in the world.
    const accounts = new Accounts();
    await accounts.signIn('Ann', { how: 'new', password: 'Ann test pass' });
    accounts.addCharacter('Ann', 'Ann');
    // Default pacing: the first combat beat is seconds away, so the grid holds still for the drag.
    open = await listen(realm, accounts, 0);
    const socket = new WebSocket(`ws://127.0.0.1:${open.port}`);
    const updates: Update[] = [];
    socket.on('message', (data) => {
      const message = JSON.parse(String(data)) as ServerMessage;
      if (message.type === 'update') updates.push(message);
    });
    await new Promise((ready) => socket.once('open', ready));
    socket.send(JSON.stringify({ type: 'join', name: 'Ann', how: 'password', password: 'Ann test pass' }));
    await new Promise((welcomed) => socket.once('message', welcomed));
    socket.send(JSON.stringify({ type: 'enter', name: 'Ann' }));
    await expect.poll(() => updates.length).toBeGreaterThan(0);

    socket.send(JSON.stringify({ type: 'move', unitId: PLAYER_UNIT, col: dest.col, row: dest.row }));
    await expect
      .poll(() => updates.at(-1)?.state.battlefield?.units[PLAYER_UNIT])
      .toMatchObject(dest);

    // A fractional square is nobody's move; the next real command still works.
    const count = updates.length;
    socket.send(JSON.stringify({ type: 'move', unitId: PLAYER_UNIT, col: 1.5, row: 0 }));
    socket.send(JSON.stringify({ type: 'play', input: 'look' }));
    await expect.poll(() => updates.length).toBeGreaterThan(count);
    expect(updates.at(-1)?.state.battlefield?.units[PLAYER_UNIT]).toMatchObject(dest);
    socket.close();
  });
});

describe('skills', () => {
  it('are told to everyone in the room, by player and monster alike', () => {
    const realm = new Realm();
    const ann = enter(realm, 'Ann', 'chapel');
    const bob = enter(realm, 'Bob', 'chapel');
    tough(ann.player);
    tough(bob.player);
    ann.does('attack ghoul');
    for (let beat = 0; beat < 12; beat += 1) realm.beat();
    expect(bob.said()).toMatch(/A Ghoul uses .+ on Ann\./);
  });
});
