#!/usr/bin/env node
/**
 * Draws the game's pictures on this computer, with no account or network.
 *
 *   npm run art -- chapel zombie       draw these and put them in the game
 *   npm run art -- --all               draw everything
 *   npm run art -- chapel --try 4      draw seeds 1 to 4 as candidates only
 *   npm run art -- chapel --seed 3     draw one seed and put it in the game
 *   npm run art -- chapel --seed 3 --draft   draw one seed as a candidate only
 *   npm run art -- --missing           draw what art/missing.json lists and the game lacks; stop and start it freely
 *   npm run art -- --missing gothic    the same, only names with "gothic" in them
 *   npm run art -- --finish            finish the kept raw drawings again
 *   npm run art -- chapel --print      show the full prompt, for use elsewhere
 *   npm run art -- --verify            check the engine files against the pins
 *
 * The look is in art/style-v1.mjs and art/finish.mjs, the subjects in art/subjects.mjs.
 */
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { finish } from '../art/finish.mjs';
import { ENGINE, FRAMES, VERSION, buildPrompt } from '../art/style-v1.mjs';
import { SUBJECTS as KNOWN } from '../art/subjects.mjs';

const HOME = process.env.ART_ENGINE ?? join(homedir(), 'Documents', 'watchtower-art-engine');
const RAW = join(HOME, 'raw', VERSION);
const MANIFEST = 'art/manifest.json';

const args = process.argv.slice(2);
/** Written by art-list.mjs. Named with their folder, as in `rooms/gothic-nave`. */
const MISSING = existsSync('art/missing.json') ? JSON.parse(await readFile('art/missing.json', 'utf8')) : {};
const SUBJECTS = { ...KNOWN, ...MISSING };
const option = (name) => {
  const at = args.indexOf(name);
  return at < 0 ? undefined : Number(args[at + 1]);
};
const only = args[args.indexOf('--missing') + 1];
const ids = args.includes('--missing')
  ? Object.keys(MISSING).filter((id) => (!only || only.startsWith('--') || id.includes(only)) && !existsSync(join('public/images', `${id}.jpg`)))
  : args.includes('--all') || (args.includes('--finish') && !args.some((arg) => arg in SUBJECTS))
  ? Object.keys(KNOWN)
  : args.filter((arg) => arg in SUBJECTS);

const rawPath = (id, seed) => join(RAW, `${id.replace('/', '-')}-${seed}.png`);
const gamePath = (id) =>
  join('public/images', SUBJECTS[id].folder ?? (SUBJECTS[id].kind === 'mob' ? 'mobs' : 'rooms'), `${id.split('/').at(-1)}.jpg`);

function draw(id, seed) {
  const frame = FRAMES[SUBJECTS[id].kind];
  const flags = [
    ...Object.entries(ENGINE.files).flatMap(([flag, file]) => [flag, join(HOME, file)]),
    ...Object.entries(ENGINE.settings).flatMap(([flag, value]) => [flag, String(value)]),
    '--mmap',
    '-W', String(frame.width), '-H', String(frame.height),
    '-s', String(seed),
    // A guide for a shape the model cannot draw from words alone.
    ...(SUBJECTS[id].ref ? ['-r', join('art/refs', SUBJECTS[id].ref)] : []),
    '-p', buildPrompt(SUBJECTS[id]),
    '-o', rawPath(id, seed),
  ];
  return new Promise((resolve, reject) => {
    const child = spawn(join(HOME, ENGINE.program.file), flags, { stdio: ['ignore', 'pipe', 'pipe'] });
    let tail = '';
    const keep = (chunk) => {
      tail = (tail + chunk).slice(-3000);
    };
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    child.on('error', reject);
    child.on('close', (code) =>
      code === 0 && existsSync(rawPath(id, seed)) ? resolve() : reject(new Error(`${id}: exit ${code}\n${tail}`)),
    );
  });
}

async function readManifest() {
  return existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, 'utf8')) : {};
}

/** Finish a raw drawing into the game and record exactly what made it. */
async function publish(id, seed) {
  await finish(rawPath(id, seed), gamePath(id), SUBJECTS[id].kind);
  const manifest = await readManifest();
  manifest[id] = {
    style: VERSION,
    seed,
    prompt: createHash('sha256').update(buildPrompt(SUBJECTS[id])).digest('hex').slice(0, 16),
  };
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(MANIFEST, `${JSON.stringify(sorted, null, 2)}\n`);
}

function sha256(path) {
  return new Promise((resolve, reject) => {
    const hash = createHash('sha256');
    createReadStream(path).on('data', (part) => hash.update(part)).on('error', reject)
      .on('end', () => resolve(hash.digest('hex')));
  });
}

async function verify() {
  let good = true;
  for (const [file, pinned] of Object.entries(ENGINE.sha256)) {
    const path = join(HOME, file);
    const ok = existsSync(path) && (await sha256(path)) === pinned;
    good &&= ok;
    console.log(`${ok ? 'ok     ' : 'WRONG  '} ${file}`);
  }
  if (!good) process.exitCode = 1;
}

if (args.includes('--verify')) {
  await verify();
} else if (ids.length === 0) {
  console.error(`Name something to draw, or use --all. Known: ${Object.keys(SUBJECTS).join(', ')}`);
  process.exitCode = 1;
} else if (args.includes('--print')) {
  for (const id of ids) console.log(`${id}\n${buildPrompt(SUBJECTS[id])}\n`);
} else {
  await mkdir(RAW, { recursive: true });
  const tries = option('--try');
  for (const id of ids) {
    const seeds = tries
      ? Array.from({ length: tries }, (_, index) => index + 1)
      : [option('--seed') ?? SUBJECTS[id].seed];
    for (const seed of seeds) {
      const started = Date.now();
      try {
        if (!args.includes('--finish')) await draw(id, seed);
        if (tries || args.includes('--draft')) await finish(rawPath(id, seed), rawPath(id, seed).replace('.png', '.jpg'), SUBJECTS[id].kind);
        else await publish(id, seed);
        console.log(`${id} seed ${seed}: ${Math.round((Date.now() - started) / 1000)} s`);
      } catch (error) {
        console.error(String(error.message ?? error));
        process.exitCode = 1;
      }
    }
  }
}
