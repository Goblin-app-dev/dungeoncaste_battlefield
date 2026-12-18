/**
 * Places the test character in one room per area (by editing the realm save between server starts),
 * then screenshots the room at desktop and phone width and records its text. Test tooling only.
 */
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import WebSocket from 'ws';

const ROOT = '/workspace/project/dungeoncaste_battlefield';
const SAVE = `${ROOT}/server-data/realm.json`;
const ROOMS = JSON.parse(readFileSync('/tmp/rooms.json', 'utf8'));
const SHOTS = '/tmp/shots';
mkdirSync(SHOTS, { recursive: true });

const STOPS = [
  ['blizzard-pass-pass'],
  ['blizzard-pass-snow-temple'],
  ['orc-hall'],
  ['orc-throne'],
  ['elemental-canyon-9201'],
  ['elemental-canyon-9253'],
  ['elemental-canyon-9236'],
  ['mine-camp'],
  ['mine-great'],
  ['blizzard-halls-entrance'],
  ['blizzard-halls-throne'],
  ['blizzard-halls-temple'],
  ['dwarf-gate'],
  ['dwarf-castle'],
  ['redfernes-residence-7900'],
  ['redfernes-residence-7918'],
  ['thalos-gate'],
  ['thalos-market'],
  ['thalos-tower'],
  ['sorcerer-tower-base'],
  ['sorcerer-tower-sorcerer'],
  ['drow-entrance'],
  ['drow-altar'],
  ['gothic-sanctum'],
  ['mahn-tor-2300'],
  ['mahn-tor-2399'],
].map(([id]) => id);
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function startServer() {
  const proc = spawn('node', ['server/start.mjs'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
  return proc;
}
async function stopServer(proc) {
  if (!proc || proc.exitCode !== null) return;
  const ended = new Promise((done) => proc.once('exit', done));
  proc.kill('SIGTERM');
  await Promise.race([ended, sleep(4000)]);
  if (proc.exitCode === null) proc.kill('SIGKILL');
  await sleep(400);
}
async function waitForServer() {
  for (let tries = 0; tries < 80; tries += 1) {
    try {
      await fetch('http://127.0.0.1:12001/');
      return;
    } catch {
      await sleep(250);
    }
  }
  throw new Error('server did not come up');
}

const chrome = spawn(
  '/usr/bin/chromium',
  ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--remote-debugging-port=9222', '--user-data-dir=/tmp/dc-chrome-rooms', '--window-size=1440,900', 'about:blank'],
  { stdio: 'ignore' },
);
let page;
for (let tries = 0; tries < 80 && !page; tries += 1) {
  try {
    page = (await (await fetch('http://127.0.0.1:9222/json/list')).json()).find((each) => each.type === 'page');
  } catch {}
  if (!page) await sleep(250);
}
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((done) => socket.once('open', done));
let next = 0;
const waiting = new Map();
socket.on('message', (raw) => {
  const message = JSON.parse(String(raw));
  if (message.id && waiting.has(message.id)) {
    const { resolve, reject } = waiting.get(message.id);
    waiting.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++next;
    waiting.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
};
const clickText = (text) =>
  evaluate(`(() => { const want = ${JSON.stringify(text)}.toLowerCase(); const b = [...document.querySelectorAll('button')].find((each) => each.textContent.toLowerCase().includes(want)); if (!b) return false; b.click(); return true; })()`);
const fill = (selector, value) =>
  evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, ${JSON.stringify(value)}); el.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
const body = () => evaluate('document.body.innerText');
const command = async (words) => {
  const ready = await evaluate(`Boolean(document.querySelector('input[placeholder^="What do you do"]'))`);
  if (!ready) return false;
  await evaluate(`(() => { const el = document.querySelector('input[placeholder^="What do you do"]'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, ${JSON.stringify(words)}); el.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find((each) => each.textContent.trim() === 'Do'); if (b) b.click(); })()`);
  await sleep(600);
  return true;
};
const clearPopups = async () => {
  for (let cards = 0; cards < 5; cards += 1) {
    if (!(await clickText('Keep in deck'))) break;
    await sleep(200);
  }
  await evaluate(`document.querySelectorAll('.toast__close').forEach((b) => b.click())`);
  await sleep(250);
};
const shot = async (name, width, height, mobile) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  await sleep(300);
  const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(`${SHOTS}/${name}.png`, Buffer.from(data, 'base64'));
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
};

function placeAt(id) {
  const realm = JSON.parse(readFileSync(SAVE, 'utf8'));
  for (const player of realm.players) {
    const save = player.save;
    const state = save.state;
    save.locationId = id;
    state.locationId = id;
    delete state.travel;
    state.mobs = {};
    state.ground = {};
    state.log = [];
    state.combat = false;
    state.combatTarget = undefined;
    delete state.battlefield;
    state.character.hp.current = state.character.hp.max;
    state.character.spirit = state.character.spiritMax;
  }
  writeFileSync(SAVE, JSON.stringify(realm, null, 1));
}

async function ensureInGame() {
  for (let tries = 0; tries < 40; tries += 1) {
    if (await evaluate(`Boolean(document.querySelector('input[placeholder^="What do you do"]'))`)) {
      await clickText('No more tips');
      await clearPopups();
      return;
    }
    if (await evaluate(`Boolean(document.querySelector('input[name=username]'))`)) {
      await fill('input[name=username]', 'tester');
      await fill('input[name=password]', 'testpass123');
      await sleep(200);
      await clickText('Sign in');
      await sleep(1200);
      continue;
    }
    if (await clickText('Prober')) {
      await sleep(1200);
      continue;
    }
    if (await clickText('Press any key')) {
      await sleep(600);
      continue;
    }
    await clickText('No more tips');
    await clickText('Keep in deck');
    await sleep(400);
  }
  throw new Error('could not get into the game');
}

let server = startServer();
await waitForServer();
await send('Page.navigate', { url: 'http://localhost:12000/' });
await sleep(2500);
await ensureInGame();

const notes = [];
for (const id of STOPS) {
  if (ONLY && !ONLY.includes(id)) continue;
  await stopServer(server);
  placeAt(id);
  server = startServer();
  await waitForServer();
  await sleep(3000);
  await ensureInGame();
  const expected = ROOMS[id]?.name ?? id;
  let text = '';
  for (let tries = 0; tries < 30; tries += 1) {
    text = await body();
    if (text.includes(expected)) break;
    if (text.includes('Please sign in again')) {
      await ensureInGame();
      continue;
    }
    await sleep(500);
  }
  await command('look');
  await clearPopups();
  text = await body();
  const found = text.includes(expected);
  const bad = /undefined|NaN|\[object|>null<|\bnull\b/.test(text);
  notes.push({ id, expected, found, bad, level: ROOMS[id]?.level, area: ROOMS[id]?.area, mobs: ROOMS[id]?.mobs ?? [] });
  await shot(`${id}-desktop`, 1440, 900, false);
  await shot(`${id}-phone`, 390, 844, true);
  const fighting = /FIGHTING|Combat initiated/i.test(text);
  if (fighting) {
    await sleep(7000);
    await clearPopups();
    await shot(`${id}-combat`, 1440, 900, false);
  }
  process.stdout.write(`${id}\t${found ? 'ok' : 'MISSING TITLE'}\t${bad ? 'BAD TEXT' : ''}\t${fighting ? 'IN COMBAT' : ''}\t${expected}\n`);
}

writeFileSync(`${SHOTS}/notes.json`, JSON.stringify(notes, null, 1));
socket.close();
chrome.kill();
await stopServer(server);
process.exit(0);
