import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Accounts } from '../server/accounts';
import { readBug } from '../server/bugs';
import { listen, type Listening } from '../server/listen';
import { Realm } from '../server/realm';
import { BUG_TEXT_MOST } from '../src/net/bugs';

const BUG = {
  text: 'The door is gone.\n## Not a heading',
  room: { id: 'hall', name: 'Great Hall' },
  character: 'Ash',
  level: 3,
  mode: 'together',
  story: ['You open the door.'],
};

describe('bug reports', () => {
  let folder: string;
  let open: Listening;
  const file = () => join(folder, 'data', 'bugs.md');
  const send = async (body: unknown, type = 'application/json') =>
    (
      await fetch(`http://127.0.0.1:${open.port}/bugs`, {
        method: 'POST',
        headers: { 'Content-Type': type },
        body: JSON.stringify(body),
      })
    ).status;

  beforeEach(async () => {
    folder = mkdtempSync(join(tmpdir(), 'bugs-'));
    open = await listen(new Realm(), new Accounts(), 0, 1000, 'dist', file());
  });
  afterEach(async () => {
    await open.close();
    rmSync(folder, { recursive: true });
  });

  it('are logged one after another, about a room or about nothing in particular', async () => {
    expect(await send(BUG)).toBe(204);
    expect(await send({ ...BUG, room: undefined, text: 'Too quiet.' })).toBe(204);
    const log = readFileSync(file(), 'utf8');
    expect(log).toContain('## Great Hall (hall), 20');
    expect(log).toContain('> The door is gone.\n> ## Not a heading');
    expect(log).toContain('From Ash, level 3, playing together.');
    expect(log).toContain('> You open the door.');
    expect(log.indexOf('## General, 20')).toBeGreaterThan(log.indexOf('Great Hall'));
  });

  it('are refused when empty, too long, from another site, or too many', async () => {
    expect(await send({ ...BUG, text: '  ' })).toBe(400);
    expect(await send(BUG, 'text/plain')).toBe(415);
    expect(await send({ ...BUG, text: 'x'.repeat(40_000) })).toBe(413);
    expect(existsSync(file())).toBe(false);
    for (let i = 0; i < 20; i += 1) expect(await send(BUG)).toBe(204);
    expect(await send(BUG)).toBe(429);
  });

  it('keep only what a report has', () => {
    expect(readBug('null')).toBeUndefined();
    expect(readBug(JSON.stringify({ text: 'x'.repeat(5000), room: 'hall', level: 'high', story: [1, 'a\nb'] }))).toEqual({
      text: 'x'.repeat(BUG_TEXT_MOST),
      character: 'unknown',
      level: 0,
      mode: 'alone',
      story: ['a b'],
    });
  });
});
