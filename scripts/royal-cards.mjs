/**
 * Turns docs/deck-of-fate into the game's royal cards and their help file.
 *
 *   node scripts/royal-cards.mjs
 *
 * Writes src/data/royals.json and docs/royal-combinations.md.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const root = 'docs/deck-of-fate';
const files = (dir) => readdirSync(`${root}/${dir}`).filter((name) => name.endsWith('.yaml'));
const read = (dir, name) => readFileSync(`${root}/${dir}/${name}`, 'utf8').replace(/\r/g, '');
const bare = (value) => value?.trim().replace(/^(["'])(.*)\1$/, '$2');
/** The value of a key at any depth, which is all these small files need. */
const field = (text, key) => {
  const value = bare(new RegExp(`^[ -]*${key}: (.+)$`, 'm').exec(text)?.[1]);
  return value === 'null' ? undefined : value;
};
const words = (id) => id.replaceAll('_', ' ');
const percent = (value) => `${Math.round(Number(value) * 100)}%`;

function skillOf(text) {
  const cost = Number(field(text, 'spirit_cost') ?? 0);
  const wait = Number(field(text, 'cooldown_ticks') ?? 0);
  const primitive = field(text, 'primitive');
  const stat = field(text, 'stat');
  const tags = [...(field(text, 'tags_applied') ?? '').matchAll(/\[([A-Z][^\]"']*)\]/g)].map((match) => match[1]);
  const effect = stat
    ? `${words(stat)} ${percent(field(text, 'value') ?? field(text, 'coefficient'))}`
    : `${words(primitive)}, ${percent(field(text, 'coefficient') ?? 0)} power`;
  const evolution = field(text, 'sovereign_evolution_name');
  return {
    name: field(text, 'name'),
    level: Number(field(text, 'unlock_level')),
    text: [
      `${effect[0].toUpperCase()}${effect.slice(1)}.`,
      tags.length ? `Applies ${tags.join(' and ')}.` : '',
      cost ? `Costs ${cost} spirit.` : '',
      wait ? `Ready every ${wait} beats.` : '',
    ].filter(Boolean).join(' '),
    upgrades: [
      field(text, 'aspect_a_mod'),
      field(text, 'aspect_b_mod'),
      evolution && `${evolution}: ${field(text, 'sovereign_evolution_mod')}`,
    ].filter(Boolean),
  };
}

const cards = files('court_cards').map((name) => {
  const [head, ...skills] = read('court_cards', name).split(/^  - skill_id:/m);
  return {
    id: field(head, 'title').toLowerCase(),
    title: field(head, 'title'),
    skills: skills.map(skillOf),
  };
});
const arcana = files('arcana').map((name) => {
  const text = read('arcana', name);
  const [aura, catalyst, finisher] = [...text.matchAll(/^ +description: (.+)$/gm)].map((match) => bare(match[1]));
  return { id: field(text, 'arcana_id'), title: field(text, 'title'), aura, catalyst, finisher: { name: field(text, 'name'), text: finisher } };
});
writeFileSync('src/data/royals.json', `${JSON.stringify({ cards, arcana }, null, 1)}\n`);

const server = await createServer({
  // Its own cache, or a running dev server loses its files.
  cacheDir: 'node_modules/.vite-scripts', optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error',
});
try {
  const { GLOSSARY } = await server.ssrLoadModule('/src/models/glossary.ts');
  const { COMBINATIONS, ROYALS } = await server.ssrLoadModule('/src/models/royals.ts');
  const line = (skill) => `- **${skill.name}** (level ${skill.level}${skill.later ? ', not working yet' : ''}): ${skill.text}${skill.upgrades.map((text) => `\n  - ${text}`).join('')}${skill.evolution ? `\n  - Level 42 and up, not working yet. ${skill.evolution}` : ''}`;
  writeFileSync('docs/royal-combinations.md', [
    '# Royal cards and every combination',
    'Made by `node scripts/royal-cards.mjs`. Do not edit by hand. In the game, type `royals` to search this. From level 5 each card takes one of its two Aspects, the indented lines. The Arcana do not work yet.',
    '## The twelve cards',
    ...ROYALS.map((card) => `### ${card.title}\n\nMostly ${card.role}.\n\n${card.skills.map(line).join('\n')}`),
    '## What the words mean',
    GLOSSARY.map((term) => `- **${term.name}**: ${term.text}${term.later ? ' Not in the game yet.' : ''}`).join('\n'),
    '## The sixteen Arcana',
    ...arcana.map((each) => `### ${each.title}\n\n- **Aura** (level 25): ${each.aura}\n- **Catalyst** (level 25): ${each.catalyst}\n- **${each.finisher.name}** (level 40): ${each.finisher.text}`),
    `## All ${COMBINATIONS.length} combinations`,
    ['| Cards | Arcana | Skills |', '| --- | --- | --- |', ...COMBINATIONS.map((each) =>
      `| ${each.cards.map((card) => card.title).join(', ')} | ${each.arcana.title} | ${[...each.cards.flatMap((card) => card.skills.map((skill) => skill.name)), each.arcana.finisher.name].join(', ')} |`)].join('\n'),
  ].join('\n\n') + '\n');
  console.log(`${cards.length} cards, ${arcana.length} arcana, ${COMBINATIONS.length} combinations`);
} finally {
  await server.close();
}
