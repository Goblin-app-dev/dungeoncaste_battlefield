/**
 * How Vite loads the game server's TypeScript. It must not watch files: anything locked for a moment, such as a
 * build in a worktree, would stop the game for everybody. `watch: null` given to `createServer` is lost when Vite
 * merges it with vite.config.ts, so it is set once that is done.
 */
export const serverOptions = {
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
  logLevel: 'error',
  plugins: [
    {
      name: 'no-watching',
      configResolved(config) {
        config.server.watch = null;
      },
    },
  ],
};
