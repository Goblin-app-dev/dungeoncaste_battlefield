import { describe, expect, it } from 'vitest';
import { actionLibrary } from '@/data/actions';
import { defineWorld } from '@/models/world';
import { createGameState } from '@/engine/state';
import { parseCommand, rewriteNaturalLanguage } from '@/engine/interpreter';
import { towerGame } from './fixtures/tower';
import { world as defaultWorld } from '@/data/world';
import { addItem } from '@/models/character';
import { miniWorldInput } from './fixtures/miniWorld';

const world = defineWorld({
  ...miniWorldInput,
  actions: actionLibrary,
  objects: miniWorldInput.objects.map((object) =>
    object.id === 'oak-door'
      ? { ...object, actions: ['examine', 'open', 'close', 'unlock', 'pick_lock', 'listen'] }
      : object,
  ),
});

function parse(input: string) {
  return parseCommand(input, world, createGameState(world, { silent: true }));
}

describe('natural-language rewriting', () => {
  it('maps conversational phrasing onto canonical commands', () => {
    expect(rewriteNaturalLanguage("I want to see what's inside the crate.")).toBe('search the crate');
    expect(rewriteNaturalLanguage("Can I listen through the door?")).toBe('listen through the door');
    expect(rewriteNaturalLanguage('Please open the door')).toBe('open the door');
    expect(rewriteNaturalLanguage('Where am I?')).toBe('look');
    expect(rewriteNaturalLanguage('Look around the room')).toBe('look');
    expect(rewriteNaturalLanguage('What is in the satchel')).toBe('search the satchel');
    expect(rewriteNaturalLanguage('Follow the footprints carefully')).toBe('Follow the footprints');
    expect(rewriteNaturalLanguage('look around the room quietly')).toBe('look');
  });
});

describe('command parsing', () => {
  it('parses terse commands', () => {
    const result = parse('examine crate');
    expect(result.kind).toBe('action');
    if (result.kind === 'action') {
      expect(result.request.action.id).toBe('examine');
      expect(result.request.target?.id).toBe('crate');
    }
  });

  it('parses the same action from natural language', () => {
    const terse = parse('search crate');
    const natural = parse("I want to see what's inside the crate");
    expect(terse.kind).toBe('action');
    expect(natural.kind).toBe('action');
    if (terse.kind === 'action' && natural.kind === 'action') {
      expect(natural.request.action.id).toBe(terse.request.action.id);
      expect(natural.request.target?.id).toBe(terse.request.target?.id);
    }
  });

  it('parses an instrument clause', () => {
    const result = parse('unlock door with iron key');
    expect(result.kind).toBe('action');
    if (result.kind === 'action') {
      expect(result.request.action.id).toBe('unlock');
      expect(result.request.target?.id).toBe('oak-door');
      expect(result.request.instrument).toBe('iron key');
    }
  });

  it('parses a bare direction as MOVE', () => {
    const result = parse('stairs');
    expect(result.kind).toBe('action');
    if (result.kind === 'action') {
      expect(result.request.action.id).toBe('move');
      expect(result.request.direction).toBe('stairs');
    }
  });

  it('lets go pick the movement verb the exit needs', () => {
    const result = parse('go down the stairs');
    expect(result.kind).toBe('action');
    if (result.kind === 'action') {
      expect(result.request.action.id).toBe('descend');
      expect(result.request.direction).toBe('stairs');
    }
  });

  it('parses a flat exit as MOVE', () => {
    const result = parse('go door');
    expect(result.kind).toBe('action');
    if (result.kind === 'action') {
      expect(result.request.action.id).toBe('move');
    }
  });

  it('parses meta commands', () => {
    expect(parse('inventory').kind).toBe('meta');
    const help = parse('help');
    expect(help.kind === 'meta' && help.command).toBe('help');
  });

  it('rejects an empty command', () => {
    const result = parse('   ');
    expect(result.kind === 'error' && result.code).toBe('empty');
  });

  it('reports unknown commands with suggestions', () => {
    const result = parse('dance wildly');
    expect(result.kind).toBe('error');
    if (result.kind === 'error') {
      expect(result.code).toBe('unknown-command');
      expect(result.message).toContain('dance wildly');
    }
  });

  it('asks for a target when one is required', () => {
    const result = parse('open');
    expect(result.kind === 'error');
    if (result.kind === 'error') expect(result.code).toBe('missing-target');
  });

  it('reports an unknown target with a spelling hint', () => {
    const result = parse('examine crte');
    expect(result.kind).toBe('error');
    if (result.kind === 'error') {
      expect(result.code).toBe('unknown-target');
      expect(result.suggestions).toContain('crate');
    }
  });

  it('reports ambiguity when a shared keyword matches several objects', () => {
    const result = parse('open container');
    expect(result.kind).toBe('error');
    if (result.kind === 'error') {
      expect(result.code).toBe('ambiguous-target');
      expect(result.candidates?.map((candidate) => candidate.id).sort()).toEqual([
        'crate',
        'satchel',
      ]);
    }
  });

  it('rejects actions an object does not support, and says what it does support', () => {
    const result = parse('take scratches');
    expect(result.kind).toBe('error');
    if (result.kind === 'error') {
      expect(result.code).toBe('unknown-target');
    }

    const pushCrate = parse('push crate');
    expect(pushCrate.kind).toBe('error');
    if (pushCrate.kind === 'error') {
      expect(pushCrate.code).toBe('unsupported-action');
      expect(pushCrate.message).toContain('crate');
      expect(pushCrate.suggestions).toContain('examine');
    }
  });

  it('allows actions that need no target', () => {
    const look = parse('look');
    expect(look.kind).toBe('action');
    const search = parse('search');
    expect(search.kind).toBe('action');
    if (search.kind === 'action') expect(search.request.target).toBeUndefined();
  });

  it('understands listening through a door', () => {
    const result = parse('Can I listen through the door?');
    expect(result.kind).toBe('action');
    if (result.kind === 'action') {
      expect(result.request.action.id).toBe('listen');
      expect(result.request.target?.id).toBe('oak-door');
    }
  });
});

describe('shorthand and plain speech', () => {
  const state = () => {
    const game = towerGame();
    game.state.locationId = 'hall';
    return game.state;
  };

  it('expands one-letter and clipped verbs', () => {
    const s = state();
    expect(parseCommand('i', defaultWorld, s)).toMatchObject({ kind: 'meta', command: 'inventory' });
    expect(parseCommand('l', defaultWorld, s)).toMatchObject({ kind: 'action', request: { action: { id: 'look' } } });
    expect(parseCommand('x armor', defaultWorld, s)).toMatchObject({
      kind: 'action',
      request: { action: { id: 'examine' }, target: { id: 'armor' } },
    });
    expect(parseCommand('ex chest', defaultWorld, s)).toMatchObject({
      kind: 'action',
      request: { action: { id: 'examine' }, target: { id: 'chest' } },
    });
  });

  it('reads "use key lock" as an unlock with that key', () => {
    const s = state();
    addItem(s.character, 'brass-key');
    s.locationId = 'cellar';
    const result = parseCommand('use brass key strongbox', defaultWorld, s);
    expect(result).toMatchObject({
      kind: 'action',
      request: { action: { id: 'unlock' }, target: { id: 'strongbox' } },
    });
    expect(result.kind === 'action' && result.request.instrumentTarget?.id).toBe('brass-key');
  });

  it('reads "use lock" as opening it', () => {
    const s = state();
    const result = parseCommand('use chest', defaultWorld, s);
    expect(result).toMatchObject({ kind: 'action', request: { action: { id: 'open' } } });
  });

  it('asks which key when the pack holds two', () => {
    const s = state();
    addItem(s.character, 'brass-key');
    addItem(s.character, 'iron-key');
    const result = parseCommand('put key barrels', defaultWorld, s);
    expect(result).toMatchObject({ kind: 'error', code: 'ambiguous-target' });
  });

  it('puts an item down beside a named thing', () => {
    const s = state();
    s.locationId = 'cellar';
    addItem(s.character, 'brass-key');
    const result = parseCommand('put brass key barrels', defaultWorld, s);
    expect(result).toMatchObject({
      kind: 'action',
      request: { action: { id: 'put' }, target: { id: 'brass-key' } },
    });
    expect(result.kind === 'action' && result.request.instrumentTarget?.id).toBe('barrels');
  });

  it('takes "put down" as a drop', () => {
    const s = state();
    addItem(s.character, 'brass-key');
    expect(parseCommand('put brass key down', defaultWorld, s)).toMatchObject({
      kind: 'action',
      request: { action: { id: 'drop' } },
    });
  });

  it('treats "break" and "smash" as attacks', () => {
    const s = state();
    expect(parseCommand('smash wall', defaultWorld, s)).toMatchObject({
      kind: 'action',
      request: { action: { id: 'attack' }, target: { id: 'damaged-wall' } },
    });
  });

  it('reads "look under" as examining what is under it', () => {
    const s = state();
    expect(parseCommand('look under chest', defaultWorld, s)).toMatchObject({
      kind: 'action',
      request: { action: { id: 'examine' }, target: { id: 'chest' } },
    });
  });

  it('resolves "it" to the last thing named', () => {
    const s = state();
    s.lastTarget = { type: 'object', id: 'chest' };
    expect(parseCommand('open it', defaultWorld, s)).toMatchObject({
      kind: 'action',
      request: { action: { id: 'open' }, target: { id: 'chest' } },
    });
    expect(parseCommand('it', defaultWorld, s)).toMatchObject({ kind: 'error', code: 'missing-target' });
  });

  it('takes "all" as everything loose in the room', () => {
    const s = state();
    expect(parseCommand('take all', defaultWorld, s)).toMatchObject({
      kind: 'action',
      request: { action: { id: 'take' }, all: true },
    });
  });

  it('says when a compass direction leads nowhere', () => {
    const s = state();
    expect(parseCommand('n', defaultWorld, s)).toMatchObject({
      kind: 'error',
      message: 'There is no way north from here.',
    });
  });
});
