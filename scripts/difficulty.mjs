/**
 * Writes docs/difficulty.md from the data: every rated thing and every monster, by area,
 * so the ratings can be read and changed in one look.
 *
 *   node scripts/difficulty.mjs
 */
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
try {
  const { areas } = await server.ssrLoadModule('/src/data/areas/index.ts');
  const { world } = await server.ssrLoadModule('/src/data/world.ts');
  const { DIFFICULTY, ALERTNESS } = await server.ssrLoadModule('/src/models/difficulty.ts');
  const out = [
    '# Difficulty ratings',
    '',
    'Written by `node scripts/difficulty.mjs`. Change a rating in the area file (`src/data/areas`) or in `src/data/mobs.ts`, then run it again.',
    '',
    `Difficulties, added to a rating: ${Object.entries(DIFFICULTY).map(([name, add]) => `${name} ${add >= 0 ? '+' : ''}${add}`).join(', ')}.`,
    `Alertness, the difficulty of slipping past: ${Object.entries(ALERTNESS).map(([name, task]) => `${name} is ${task}`).join(', ')}.`,
  ];
  for (const area of [...areas].sort((a, b) => a.levels[0] - b.levels[0] || a.level - b.level)) {
    const rows = [];
    for (const thing of area.objects) {
      const rated = [];
      const own = world.objects[thing.id];
      if (own.actions.includes('pick_lock')) rated.push(['lock', own.difficulty]);
      if (own.trap) rated.push(['trap', own.trap.difficulty]);
      if (own.actions.includes('climb') || own.actions.includes('descend')) rated.push(['climb', own.difficulty]);
      if (own.reveals?.push) rated.push(['push', own.difficulty]);
      if (own.actions.includes('follow')) rated.push(['trail', own.difficulty]);
      if (own.hp) rated.push(['break', own.breakDifficulty]);
      for (const [what, difficulty] of rated) rows.push(`| ${own.name} (\`${own.id}\`) | ${what} | ${difficulty ?? '**none**'} |`);
    }
    for (const room of area.rooms) {
      for (const exit of room.exits.filter((each) => each.difficulty)) rows.push(`| ${room.name}, ${exit.label} (\`${room.id}\`) | climb | ${exit.difficulty} |`);
    }
    const monsters = [...new Set(area.rooms.flatMap((room) => room.mobs ?? []).map((id) => id.split('~')[0]))].map((id) => world.mobs[id]);
    if (rows.length === 0 && monsters.length === 0) continue;
    out.push('', `## ${area.title}, level ${area.level}`);
    if (rows.length > 0) out.push('', '| Thing | Check | Difficulty |', '| --- | --- | --- |', ...rows);
    if (monsters.length > 0) {
      out.push('', '| Monster | Level | Alertness | Temper |', '| --- | --- | --- | --- |');
      out.push(...monsters.map((mob) => `| ${mob.name} (\`${mob.id}\`) | ${mob.level} | ${mob.alertness} | ${mob.hostility} |`));
    }
  }
  writeFileSync('docs/difficulty.md', `${out.join('\n')}\n`);
  console.log('Wrote docs/difficulty.md');
} finally {
  await server.close();
}
