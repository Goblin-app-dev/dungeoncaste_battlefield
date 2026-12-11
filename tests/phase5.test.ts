import { describe, expect, it } from 'vitest';
import { world } from '@/data/world';
import { createGame, playTurn } from '@/engine/game';
import { parseCommand } from '@/engine/interpreter';
import { addItem } from '@/models/character';

describe('Phase 5 QoL and scan fixes', () => {
  it('supports offer all, offer all altar, and the oa alias', () => {
    const game = createGame({ seed: 1, startAt: 'temple-altar' });
    addItem(game.state.character, 'miniature-pillbug', 2);
    addItem(game.state.character, 'miniature-cave-roach', 1);
    const xpBefore = game.state.character.xp;

    playTurn(game, 'offer all');
    expect(game.state.character.xp).toBeGreaterThan(xpBefore);
    expect(game.state.character.inventory.some((entry) => entry.itemId.startsWith('miniature-'))).toBe(false);

    addItem(game.state.character, 'miniature-pillbug', 1);
    const parsedAltar = parseCommand('offer all altar', world, game.state);
    expect(parsedAltar.kind).toBe('action');
    if (parsedAltar.kind === 'action') expect(parsedAltar.request.all).toBe(true);

    const parsedAlias = parseCommand('oa', world, game.state);
    expect(parsedAlias.kind).toBe('action');
    if (parsedAlias.kind === 'action') expect(parsedAlias.request.all).toBe(true);
  });

  it('expands new command aliases cleanly', () => {
    const game = createGame({ seed: 1, startAt: 'temple-square' });
    expect(parseCommand('sk', world, game.state).kind).toBe('meta');
    expect(parseCommand('ca', world, game.state).kind).toBe('meta');
    expect(parseCommand('sc', world, game.state).kind).toBe('meta');

    game.state.locationId = 'graveyard-road';
    const atk = parseCommand('atk skeleton', world, game.state);
    expect(atk.kind === 'action' && atk.request.action.id).toBe('attack');

    const con = parseCommand('con skeleton', world, game.state);
    expect(con.kind === 'action' && con.request.action.id).toBe('consider');

    const rec = parseCommand('rec', world, game.state);
    expect(rec.kind === 'action' && rec.request.action.id).toBe('recall');

    const h = parseCommand('h', world, game.state);
    expect(h.kind === 'action' && h.request.action.id).toBe('heal');

    const f = parseCommand('f', world, game.state);
    expect(f.kind === 'action' && f.request.action.id).toBe('flee');

    addItem(game.state.character, 'thin-draught', 1);
    const q = parseCommand('quaff draught', world, game.state);
    expect(q.kind === 'action' && q.request.action.id).toBe('drink');

    const rem = parseCommand('rem cloak', world, game.state);
    expect(rem.kind === 'action' && rem.request.action.id).toBe('remove');
  });
});
