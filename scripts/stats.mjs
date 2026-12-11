/**
 * Prints whether any stat is a trap or a must: how often a character with one stat
 * raised as far as its level allows, and the rest even, beats a plain foe of that level.
 *
 *   node scripts/stats.mjs
 */
import { createServer } from 'vite';

const server = await createServer({ cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
try {
  const { statTrial } = await server.ssrLoadModule('/tests/fixtures/roster.ts');
  const { ATTRIBUTES, ATTRIBUTE_LABELS } = await server.ssrLoadModule('/src/models/stats.ts');
  const levels = [1, 5, 10, 25, 50];
  console.log(`| Raised | ${levels.map((level) => `Level ${level}`).join(' | ')} | All |`);
  console.log(`| --- |${' --- |'.repeat(levels.length + 1)}`);
  for (const id of [undefined, ...ATTRIBUTES]) {
    const wins = levels.map((level) => statTrial(level, id, 600));
    const all = wins.reduce((total, each) => total + each, 0) / wins.length;
    console.log(`| ${id ? ATTRIBUTE_LABELS[id] : 'Even'} | ${[...wins, all].map((each) => `${Math.round(each * 100)}%`).join(' | ')} |`);
  }
} finally {
  await server.close();
}
