/** Signs in and runs the commands in COMMANDS, printing the page text after each. Test tooling only. */
import { spawn } from 'node:child_process';
import WebSocket from 'ws';

const chrome = spawn(
  '/usr/bin/chromium',
  ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--remote-debugging-port=9222', '--user-data-dir=/tmp/dc-chrome2', 'about:blank'],
  { stdio: 'ignore' },
);
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
let page;
for (let tries = 0; tries < 60 && !page; tries += 1) {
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
const width = Number(process.env.WIDTH ?? 1440);
const height = Number(process.env.HEIGHT ?? 900);
const mobile = process.env.MOBILE === '1';
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: mobile ? 3 : 1, mobile });
const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
};
const clickText = (text) =>
  evaluate(`(() => { const b = [...document.querySelectorAll('button')].find((each) => each.textContent.includes(${JSON.stringify(text)})); if (!b) return false; b.click(); return true; })()`);
const fill = (selector, value) =>
  evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, ${JSON.stringify(value)}); el.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
const command = async (words) => {
  const ready = await evaluate(`Boolean(document.querySelector('input[placeholder^="What do you do"]'))`);
  if (!ready) { process.stdout.write(`\n=== ${words} === NO COMMAND BOX\n`); return; }
  await evaluate(`(() => { const el = document.querySelector('input[placeholder^="What do you do"]'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, ${JSON.stringify(words)}); el.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find((each) => each.textContent.trim() === 'Do'); b.click(); })()`);
  await sleep(Number(process.env.WAIT ?? 700));
};

await send('Page.navigate', { url: 'http://localhost:12000/' });
await sleep(2500);
await clickText('Press any key');
await sleep(800);
await fill('input[name=username]', 'tester');
await fill('input[name=password]', 'testpass123');
await sleep(200);
await clickText('Sign in');
await sleep(1500);
await clickText('Prober');
await sleep(1800);
await clickText('No more tips');
await sleep(300);
for (let cards = 0; cards < 6; cards += 1) {
  if (!(await clickText('Keep in deck'))) break;
  await sleep(250);
}
import { writeFileSync } from 'node:fs';
let n = 0;
for (const words of (process.env.COMMANDS ?? '').split('|').filter(Boolean)) {
  await command(words);
  const text = await evaluate('document.body.innerText');
  const grid = await evaluate(`Boolean(document.querySelector('.battlefield'))`);
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`/tmp/shots/probe-${n++}.png`, Buffer.from(data, 'base64'));
  const tail = text.split('\n').filter((line) => line.trim()).slice(-18).join('\n');
  process.stdout.write(`\n=== ${words} (grid=${grid}) ===\n${tail}\n`);
}
socket.close();
chrome.kill();
process.exit(0);
