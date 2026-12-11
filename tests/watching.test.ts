import { createServer, type InlineConfig } from 'vite';
import { expect, it } from 'vitest';
// @ts-expect-error: plain JavaScript, as node runs it.
import { serverOptions } from '../server/options.mjs';

it('the game server watches no files, so a locked one cannot stop it', async () => {
  const vite = await createServer(serverOptions as InlineConfig);
  try {
    expect(vite.config.server.watch).toBeNull();
    await new Promise((done) => setTimeout(done, 1500));
    expect(Object.keys(vite.watcher.getWatched())).toEqual([]);
  } finally {
    await vite.close();
  }
});
