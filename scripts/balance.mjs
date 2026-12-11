/**
 * Prints how hard every monster is, from fights with random characters.
 *
 *   node scripts/balance.mjs
 *
 * Run it after changing stats, gear, cards or monsters. If the averages moved,
 * copy them into AVERAGE in src/engine/foes.ts.
 */
import { createServer } from 'vite';

const server = await createServer({ cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
try {
  const { averageOf, trial } = await server.ssrLoadModule('/tests/fixtures/roster.ts');
  const { world } = await server.ssrLoadModule('/src/data/world.ts');
  const { kindOf } = await server.ssrLoadModule('/src/engine/foes.ts');
  const kinds = Object.values(world.mobs).filter((mob) => kindOf(mob.id) === mob.id);
  const percent = (value) => `${Math.round(value * 100)}%`;

  console.log('Average character:');
  for (const level of [1, 2, 3, 4, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50]) {
    const { hp, attack, dodge, damage } = averageOf(level);
    console.log(`  { level: ${level}, hp: ${hp}, attack: ${attack}, dodge: ${dodge}, damage: ${damage} },`);
  }

  console.log('\n| Monster | Level | Rank | Mig/Pre/Agi/End/Wit/Res | Health | Spirit | Blow | Solo wins at its level | Beats | Health left | A level below | A level above |');
  console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const mob of kinds) {
    const own = trial(mob.id);
    const below = mob.level > 1 ? percent(trial(mob.id, mob.level - 1).wins) : '';
    const above = percent(trial(mob.id, mob.level + 1).wins);
    const { might, precision, agility, endurance, wits, resolve } = mob.attributes;
    console.log(
      `| ${mob.name} | ${mob.level} | ${mob.rank} | ${might}/${precision}/${agility}/${endurance}/${wits}/${resolve} | ${mob.hp} | ${mob.spirit} | ${mob.damage.join('-')} | ${percent(own.wins)} | ${own.beats.toFixed(1)} | ${percent(own.left)} | ${below} | ${above} |`,
    );
  }

  const { partyTrial } = await server.ssrLoadModule('/tests/fixtures/parties.ts');
  console.log();
  console.log('| Monster | Two players win | Three | Four |');
  console.log('| --- | --- | --- | --- |');
  for (const mob of kinds) {
    const wins = [2, 3, 4].map((size) => percent(partyTrial(mob.id, size, 400).wins));
    console.log(`| ${mob.name} | ${wins.join(' | ')} |`);
  }
} finally {
  await server.close();
}
