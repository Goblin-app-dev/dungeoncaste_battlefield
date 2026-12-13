import { defineConfig, type Plugin } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { BUGS_PATH } from './src/net/bugs';
import { SERVER_PORT } from './src/net/protocol';

/** Reads the service worker cache version so the visible UI badge stays in lockstep with public/sw.js. */
function readAppVersion(): string {
  try {
    const sw = readFileSync(fileURLToPath(new URL('./public/sw.js', import.meta.url)), 'utf8');
    return sw.match(/const VERSION = '([^']+)'/)?.[1] ?? 'dev';
  } catch {
    return 'dev';
  }
}

function readAppCommit(): string {
  try {
    return execSync('git rev-parse --short HEAD', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

/** Writes the built file list into sw.js so the app can start offline. */
function precacheManifest(): Plugin {
  const walk = (dir: string, prefix = ''): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory()
        ? walk(join(dir, entry.name), `${prefix}/${entry.name}`)
        : [`${prefix}/${entry.name}`],
    );

  return {
    name: 'precache-manifest',
    apply: 'build',
    closeBundle() {
      const dist = fileURLToPath(new URL('./dist', import.meta.url));
      const files = walk(dist).filter((file) => file !== '/sw.js');
      const swPath = join(dist, 'sw.js');
      const source = readFileSync(swPath, 'utf8');
      writeFileSync(swPath, source.replace('self.__PRECACHE__', JSON.stringify(files)));
    },
  };
}

/** Bug reports go to the game server, whoever hands out the page. */
const proxy = { [BUGS_PATH]: `http://127.0.0.1:${SERVER_PORT}` };

export default defineConfig({
  plugins: [react(), precacheManifest()],
  define: {
    __APP_VERSION__: JSON.stringify(readAppVersion()),
    __APP_COMMIT__: JSON.stringify(readAppCommit()),
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy,
    // The runtime hands the page out under its own name, which is not localhost.
    allowedHosts: ['.prod-runtime.all-hands.dev'],
    // Other copies of the project: a build in one locks files, which would stop this server.
    watch: { ignored: ['**/.claude/worktrees/*/dist/**'] },
    host: 'localhost',
    port: 12000,
    strictPort: true,
  },
  preview: {
    proxy,
    host: 'localhost',
    port: 12000,
    strictPort: true,
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
    setupFiles: ['./tests/setup.ts'],
    // A computer that is also drawing pictures can take longer than the usual second.
    expect: { poll: { timeout: 10_000 } },
    testTimeout: 180_000,
  },
});
