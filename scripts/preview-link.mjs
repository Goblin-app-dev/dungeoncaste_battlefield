/**
 * Puts the game behind a workspace preview host: `npm run link`.
 *
 * The realm binds to localhost on purpose, so a preview proxy that reaches the
 * container from outside loopback cannot see it. This runs the realm on an inner
 * port and forwards the preview port to it over a raw socket, which leaves the
 * server's binding and origin rules exactly as they are and still carries the
 * WebSocket upgrade.
 *
 *   node scripts/preview-link.mjs --public 12001 --realm 12002 \
 *     --origins work-2-abc.prod-runtime.all-hands.dev
 */
import { spawn } from 'node:child_process';
import { createServer, connect } from 'node:net';
import { get } from 'node:http';

const arg = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`);
  return at === -1 ? fallback : process.argv[at + 1];
};

const PUBLIC_PORT = Number(arg('public', process.env.PORT ?? 12001));
const REALM_PORT = Number(arg('realm', 12002));
const ORIGINS = arg('origins', process.env.WATCHTOWER_ORIGINS ?? '');

const realm = spawn('node', ['server/start.mjs'], {
  stdio: ['ignore', 'inherit', 'inherit'],
  env: { ...process.env, WATCHTOWER_PORT: String(REALM_PORT), WATCHTOWER_ORIGINS: ORIGINS },
});

let stopping = false;
const stop = () => {
  if (stopping) return;
  stopping = true;
  realm.kill('SIGTERM');
  const timer = setTimeout(() => process.exit(0), 7_000);
  timer.unref();
};
process.on('SIGINT', stop).on('SIGTERM', stop);
realm.on('exit', (code) => {
  if (!stopping) console.error(`the realm stopped (${code})`);
  process.exit(stopping ? 0 : (code ?? 1));
});

/** The realm is up once it answers on its own port. */
async function waitForRealm(tries = 40) {
  for (let i = 0; i < tries; i += 1) {
    const up = await new Promise((resolve) => {
      const request = get(`http://127.0.0.1:${REALM_PORT}/`, (response) => {
        response.resume();
        resolve(response.statusCode === 200);
      });
      request.on('error', () => resolve(false));
      request.setTimeout(1000, () => {
        request.destroy();
        resolve(false);
      });
    });
    if (up) return true;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  return false;
}

if (!(await waitForRealm())) {
  console.error(`the realm never answered on ${REALM_PORT}`);
  realm.kill();
  process.exit(1);
}

createServer((from) => {
  const to = connect(REALM_PORT, '127.0.0.1');
  const close = () => {
    from.destroy();
    to.destroy();
  };
  from.on('error', close).on('close', close);
  to.on('error', close).on('close', close);
  from.pipe(to).pipe(from);
}).listen(PUBLIC_PORT, '0.0.0.0', () => {
  console.log(`\n  game on 0.0.0.0:${PUBLIC_PORT} -> realm 127.0.0.1:${REALM_PORT}`);
  if (ORIGINS) console.log(`  accepting sockets from ${ORIGINS}\n`);
  else console.log('  no --origins given: only localhost pages may open a socket\n');
});
