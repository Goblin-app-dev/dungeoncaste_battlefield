/**
 * Drives the dev page in Chromium over CDP: signs in as the test character, walks to one or two rooms per
 * area, and saves desktop and phone screenshots plus the room text. Test tooling only.
 */
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import WebSocket from 'ws';

const ROOMS = JSON.parse(readFileSync('/tmp/rooms.json', 'utf8'));
const SHOTS = '/tmp/shots';
mkdirSync(SHOTS, { recursive: true });

const STOPS = [
  ['blizzard-pass-pass', 'north north west blizzard portal'],
  ['blizzard-pass-snow-temple', 'north north west blizzard portal south south south east east'],
  ['orc-hall', 'north north west orc portal south south south west'],
  ['orc-throne', 'north north west orc portal south south south west south west'],
  ['elemental-canyon-9201', 'north north west canyon portal'],
  ['elemental-canyon-9253', 'north north west canyon portal up up up up north down north west north north north north'],
  ['elemental-canyon-9236', 'north north west canyon portal up up up up north down north east north east north north east east north down'],
  ['mine-camp', 'north north west mines portal north north north northwest'],
  ['mine-great', 'north north west dwarves portal west west north'],
  ['blizzard-halls-entrance', 'north north west blizzard portal up west south east south'],
  ['blizzard-halls-throne', 'north north west blizzard portal up west south west west down down east east north down east east east north'],
  ['blizzard-halls-temple', 'north north west blizzard portal up west south west west down down east east east east east south south'],
  ['dwarf-gate', 'north north west dwarves portal'],
  ['dwarf-castle', 'north north west dwarves portal east east east south south east'],
  ['redfernes-residence-7900', 'north north west redferne portal'],
  ['redfernes-residence-7918', 'north north west redferne portal down'],
  ['thalos-gate', 'north north west desert portal east east'],
  ['thalos-market', 'north north west drow portal up north east'],
  ['thalos-tower', 'north north west drow portal up north east south up'],
  ['sorcerer-tower-base', 'north north west sorcerer portal'],
  ['sorcerer-tower-sorcerer', 'north north west sorcerer portal east north west up south up east north up east'],
  ['drow-entrance', 'north north west drow portal'],
  ['drow-altar', 'north north west drow portal south south south south south south south'],
  ['gothic-sanctum', 'north north west gothic portal east east east east south south south south'],
  ['mahn-tor-2300', 'north north west mahn-tor portal'],
  ['mahn-tor-2399', 'north north west trollmoore portal west west down south south south south south south south up up south east south east east east east east south south south south south south west'],
];

const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const chrome = spawn(
  '/usr/bin/chromium',
  [
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--remote-debugging-port=9222',
    '--user-data-dir=/tmp/dc-chrome',
    '--window-size=1440,900',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

async function target() {
  for (let tries = 0; tries < 60; tries += 1) {
    try {
      const list = await (await fetch('http://127.0.0.1:9222/json/list')).json();
      const page = list.find((each) => each.type === 'page');
      if (page) return page;
    } catch {
      // not up yet
    }
    await sleep(250);
  }
  throw new Error('chromium did not open a page');
}

const page = await target();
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

const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
};
const clickText = (text) =>
  evaluate(
    `(() => { const b = [...document.querySelectorAll('button')].find((each) => each.textContent.includes(${JSON.stringify(text)})); if (!b) return false; b.click(); return true; })()`,
  );
const fill = (selector, value) =>
  evaluate(
    `(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, ${JSON.stringify(value)}); el.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`,
  );
const body = () => evaluate('document.body.innerText');
const command = async (words) => {
  const ok = await evaluate(
    `(() => { const el = document.querySelector('input[placeholder^="What do you do"]'); if (!el) return false; const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, ${JSON.stringify(words)}); el.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`,
  );
  if (!ok) throw new Error('no command box');
  await evaluate(
    `(() => { const b = [...document.querySelectorAll('button')].find((each) => each.textContent.trim() === 'Do'); if (!b) return false; b.click(); return true; })()`,
  );
  await sleep(220);
};
const shot = async (name, width, height, mobile) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  await sleep(350);
  const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(`${SHOTS}/${name}.png`, Buffer.from(data, 'base64'));
};

await send('Page.navigate', { url: 'http://localhost:12000/' });
await sleep(2500);
if (!(await clickText('Press any key'))) throw new Error('no title');
await sleep(800);
await fill('input[name=username]', 'tester');
await fill('input[name=password]', 'testpass123');
await sleep(200);
await clickText('Sign in');
await sleep(1500);
if (!(await clickText('Prober'))) {
  writeFileSync(`${SHOTS}/signin-failed.txt`, await body());
  throw new Error('could not choose the character');
}
await sleep(1500);
await clickText('No more tips');
await sleep(300);
for (let cards = 0; cards < 8; cards += 1) {
  if (!(await clickText('Keep in deck'))) break;
  await sleep(250);
}

const notes = [];
for (const [id, route] of STOPS) {
  if (ONLY && !ONLY.includes(id)) continue;
  const before = await body();
  if (!before.includes('Temple Square') && !before.includes('temple-square')) {
    await command('recall');
    await sleep(500);
  }
  const steps = [];
  for (const word of route.split(' ')) {
    if (word === 'portal') steps[steps.length - 1] += ' portal';
    else steps.push(word);
  }
  for (const step of steps) await command(`go ${step}`);
  await sleep(500);
  await command('look');
  await sleep(400);
  const text = await body();
  const expected = ROOMS[id]?.name ?? id;
  const found = text.includes(expected);
  const bad = /undefined|NaN|\[object|>null<|\bnull\b/.test(text);
  notes.push({ id, expected, found, bad, level: ROOMS[id]?.level, area: ROOMS[id]?.area });
  for (let cards = 0; cards < 4; cards += 1) {
    if (!(await clickText('Keep in deck'))) break;
    await sleep(200);
  }
  await evaluate(`document.querySelectorAll('.toast__close').forEach((b) => b.click())`);
  await sleep(400);
  await shot(`${id}-desktop`, 1440, 900, false);
  await shot(`${id}-phone`, 390, 844, true);
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  process.stdout.write(`${id}\t${found ? 'ok' : 'MISSING TITLE'}\t${bad ? 'BAD TEXT' : ''}\t${expected}\n`);
}

writeFileSync(`${SHOTS}/notes.json`, JSON.stringify(notes, null, 1));
socket.close();
chrome.kill();
process.exit(0);
