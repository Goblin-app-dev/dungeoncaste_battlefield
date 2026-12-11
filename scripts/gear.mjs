/**
 * Prints how the kinds of armour and sizes of shield compare: wins against ordinary
 * monsters of the level, in a full plain set.
 *
 *   node scripts/gear.mjs
 */
import { createServer } from 'vite';

const server = await createServer({ cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
try {
  const { gearTrial } = await server.ssrLoadModule('/tests/fixtures/roster.ts');
  console.log('| Level | Armour | Buckler | Heater | Tower |');
  console.log('| --- | --- | --- | --- | --- |');
  for (const level of [1, 10, 20]) {
    for (const kind of ['light', 'medium', 'heavy']) {
      const wins = ['small', 'medium', 'large'].map((size) => `${Math.round(gearTrial(level, kind, size, 600) * 100)}%`);
      console.log(`| ${level} | ${kind} | ${wins.join(' | ')} |`);
    }
  }
} finally {
  await server.close();
}
