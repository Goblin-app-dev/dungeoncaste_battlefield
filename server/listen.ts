import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { WebSocketServer, type WebSocket } from 'ws';
import {
  CLOSED_ELSEWHERE,
  CLOSED_REFUSED,
  TICK_MS,
  type ClientMessage,
  type Entry,
  type RecordsOrder,
  type ServerMessage,
} from '../src/net/protocol';
import { isPortrait } from '../src/data/portraits';
import { areFairStats, type Stats } from '../src/models/stats';
import { BUGS_PATH } from '../src/net/bugs';
import type { Accounts } from './accounts';
import { takeBugs } from './bugs';
import { keep } from './keeper';
import { servePage } from './page';
import type { Player, Realm, Send } from './realm';

/**
 * This computer only, in both its spellings. A container has no useful loopback
 * for the platform's front end to reach, so a deployment overrides it.
 */
const HOSTS = (process.env.WATCHTOWER_HOST ?? '127.0.0.1,::1')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);
/** Commands a page may send at once, and how many more it earns each second. */
const BURST = 20;
const PER_SECOND = 5;
const JOIN_WITHIN_MS = 10_000;
/** A tunnel hangs up on a connection that stays quiet for long. */
const PING_MS = 30_000;
/** Cloudflare's quick tunnels, which run on this computer and give the game a public address. */
const TUNNEL = '.trycloudflare.com';
const ORDERS: RecordsOrder[] = ['reset', 'pause', 'resume'];
/** The operator's own hosts, as exact URL.host values (port included when given). Read once, at startup. */
const OPERATOR_HOSTS = new Set(
  (process.env.WATCHTOWER_ORIGINS ?? '')
    .split(',')
    .map((each) => each.trim())
    .filter(Boolean),
);

/** Any site can open a socket to this computer from your browser, so ask where the page came from. A tunnel's page must be this server's own. */
export function allowedOrigin(origin: string | undefined, host?: string): boolean {
  if (!origin) return true;
  try {
    const from = new URL(origin);
    if (OPERATOR_HOSTS.has(from.host)) return true;
    if (from.hostname.endsWith(TUNNEL)) return from.protocol === 'https:' && from.host === host;
    return ['localhost', '127.0.0.1', '[::1]'].includes(from.hostname);
  } catch {
    return false;
  }
}

function readMessage(data: string): ClientMessage | undefined {
  try {
    const message = JSON.parse(data) as Partial<Record<string, unknown>> | null;
    if (message?.type === 'join' && typeof message.name === 'string') {
      const { name, how, password, token } = message;
      if ((how === 'new' || how === 'password') && typeof password === 'string') {
        return { type: 'join', name, how, password };
      }
      if (how === 'token' && typeof token === 'string') return { type: 'join', name, how, token };
    }
    if (message?.type === 'enter' && typeof message.name === 'string') {
      return { type: 'enter', name: message.name };
    }
    if (message?.type === 'create' && typeof message.name === 'string') {
      const { name, portrait, stats } = message;
      // Unchecked so far: `statsTrouble` looks at them.
      if (portrait === undefined || typeof portrait === 'string') {
        return { type: 'create', name, portrait, stats: stats as Stats | undefined };
      }
    }
    if (message?.type === 'password' && typeof message.old === 'string' && typeof message.password === 'string') {
      return { type: 'password', old: message.old, password: message.password };
    }
    if (message?.type === 'erase' && typeof message.name === 'string') return { type: 'erase', name: message.name };
    if (message?.type === 'play' && typeof message.input === 'string') {
      return { type: 'play', input: message.input };
    }
    if (
      message?.type === 'move' &&
      typeof message.unitId === 'string' &&
      Number.isInteger(message.col) &&
      Number.isInteger(message.row)
    ) {
      return { type: 'move', unitId: message.unitId, col: message.col as number, row: message.row as number };
    }
    if (message?.type === 'dismiss') return { type: 'dismiss' };
    if (message?.type === 'mode') return { type: 'mode', mudCombat: Boolean(message.mudCombat) };
    const order = ORDERS.find((each) => each === message?.order);
    if (message?.type === 'records' && order) return { type: 'records', order };
  } catch {
    // Not ours.
  }
  return undefined;
}

/** A page can send anything, so only a portrait the game has will do. */
function portraitTrouble(portrait: string | undefined): string | undefined {
  return portrait === undefined || isPortrait(portrait) ? undefined : 'There is no such portrait. Choose another.';
}

function statsTrouble(stats: unknown): string | undefined {
  return stats === undefined || areFairStats(stats) ? undefined : 'Those stats do not add up. Choose them again.';
}

/** A signed-in page. */
interface Page {
  account: string;
  send: Send;
}

function closePages(pages: Set<Page>, account: string, reason: string, except?: Page): void {
  for (const page of [...pages]) {
    if (page !== except && page.account === account.toLowerCase()) page.send({ type: 'refused', reason });
  }
}

function serve(realm: Realm, accounts: Accounts, pages: Set<Page>, socket: WebSocket): void {
  let player: Player | undefined;
  let account: string | undefined;
  let page: Page | undefined;
  let token = '';
  let joining = false;
  let allowance = BURST;
  let last = Date.now();
  /** When the player was last told a command was dropped, so a burst says it once. */
  let toldDropped = 0;

  const send: Send = (message: ServerMessage) => {
    if (socket.readyState === socket.OPEN) socket.send(JSON.stringify(message));
    if (message.type === 'refused') socket.close(player ? CLOSED_ELSEWHERE : CLOSED_REFUSED);
  };
  const late = setTimeout(() => !account && socket.close(CLOSED_REFUSED), JOIN_WITHIN_MS);

  const join = async (entry: Entry): Promise<void> => {
    const pass = await accounts.signIn(entry.name, entry);
    // The page may have gone while the password was checked.
    if (socket.readyState !== socket.OPEN) return;
    if (typeof pass === 'string') return send({ type: 'refused', reason: pass });
    account = entry.name.trim();
    token = pass.token;
    page = { account: account.toLowerCase(), send };
    pages.add(page);
    welcome(account);
  };

  const welcome = (name: string, notice?: string): void =>
    send({ type: 'welcome', name, token, characters: accounts.charactersOf(name).map((each) => realm.summaryOf(each)), notice });

  const changePassword = async (owner: string, old: string, password: string): Promise<void> => {
    const pass = await accounts.changePassword(owner, old, password);
    if (typeof pass === 'string') return send({ type: 'unavailable', reason: pass });
    token = pass.token;
    closePages(pages, owner, 'The password was changed. Please sign in again.', page);
    welcome(owner, 'Your password is changed. Any other page that was signed in has been signed out.');
  };

  const erase = (owner: string, name: string): void => {
    const trouble = accounts.owns(owner, name) ? realm.erase(name) : 'You have no character of that name.';
    if (trouble) return send({ type: 'unavailable', reason: trouble });
    accounts.removeCharacter(owner, name);
    welcome(owner, `${name} is gone.`);
  };

  const enter = (owner: string, name: string, isNew: boolean, portrait?: string, stats?: Stats): void => {
    const trouble = isNew
      ? (realm.nameTrouble(name) ?? portraitTrouble(portrait) ?? statsTrouble(stats) ?? accounts.addCharacter(owner, name))
      : accounts.owns(owner, name)
        ? undefined
        : 'You have no character of that name.';
    const joined = trouble ?? realm.join(name, send, portrait, stats);
    if (typeof joined === 'string') return send({ type: 'unavailable', reason: joined });
    player = joined;
    player.keeper = accounts.isAdmin(owner);
    player.muted = accounts.isMuted(owner);
    send({ type: 'entered', name: player.name });
  };

  socket.on('message', (data) => {
    const now = Date.now();
    allowance = Math.min(BURST, allowance + ((now - last) / 1000) * PER_SECOND);
    last = now;
    if (allowance < 1) {
      // Silence here looks like a broken hotkey or drag. Say it once, not once per frame.
      if (player && now - toldDropped > 1_000) {
        toldDropped = now;
        realm.tell(player, 'You are doing that too quickly, so that command was dropped.', 'system');
        realm.flush();
      }
      return;
    }
    allowance -= 1;

    const message = readMessage(String(data));
    if (message?.type === 'join' && !joining) {
      joining = true;
      join(message).catch((error) => {
        console.error('Could not sign someone in:', error);
        socket.close();
      });
    } else if (message?.type === 'enter' || message?.type === 'create') {
      if (account && !player) {
        if (message.type === 'enter') enter(account, message.name, false);
        else enter(account, message.name, true, message.portrait, message.stats);
      }
    } else if (message?.type === 'password' || message?.type === 'erase') {
      if (account && !player) {
        if (message.type === 'erase') erase(account, message.name);
        else {
          changePassword(account, message.old, message.password).catch((error) => {
            console.error('Could not change a password:', error);
            socket.close();
          });
        }
      }
    } else if (message?.type === 'play' && player?.send === send) {
      realm.command(player, message.input);
    } else if (message?.type === 'move' && player?.send === send) {
      realm.moveUnit(player, message.unitId, message.col, message.row);
    } else if (message?.type === 'mode' && player) {
      player.mudCombat = Boolean((message as { mudCombat?: boolean }).mudCombat);
    } else if (message?.type === 'dismiss' && player?.send === send) {
      realm.dismissField(player);
    } else if (message?.type === 'records' && player?.send === send) {
      if (account && accounts.isAdmin(account)) realm.orderRecords(message.order);
      else realm.tell(player, 'Only whoever looks after this realm can change its records.', 'system');
    }
    realm.flush();
  });
  socket.on('close', () => {
    clearTimeout(late);
    if (page) pages.delete(page);
    if (player) realm.drop(player, send);
    realm.flush();
  });
  // A broken connection also closes, and that is handled above.
  socket.on('error', () => undefined);
}

export interface Listening {
  port: number;
  close: () => Promise<void>;
}

export async function listen(
  realm: Realm,
  accounts: Accounts,
  port: number,
  beatMs = TICK_MS,
  folder = 'dist',
  bugs = 'server-data/bugs.md',
  backup: () => string = () => 'nowhere',
): Promise<Listening> {
  const sockets = new WebSocketServer({ noServer: true, maxPayload: 4096 });
  const pages = new Set<Page>();
  sockets.on('connection', (socket) => serve(realm, accounts, pages, socket));
  const close = (account: string, reason: string) => closePages(pages, account, reason);
  realm.keep = (input) => keep({ realm, accounts, close, backup }, input);

  const site = servePage(folder);
  const bug = takeBugs(bugs);
  const servers: Server[] = [];
  let bound = port;
  for (const host of HOSTS) {
    const server = createServer((request, response) =>
      request.url?.split('?')[0] === BUGS_PATH ? bug(request, response) : void site(request, response),
    );
    server.on('upgrade', (request, socket, head) => {
      if (!allowedOrigin(request.headers.origin, request.headers.host)) return void socket.destroy();
      sockets.handleUpgrade(request, socket, head, (ready) => sockets.emit('connection', ready));
    });
    try {
      await new Promise<void>((resolve, reject) => {
        server.once('error', reject);
        server.listen(bound, host, resolve);
      });
    } catch (error) {
      // A computer with no IPv6 loopback still has the other spelling of itself.
      if ((error as NodeJS.ErrnoException).code === 'EADDRNOTAVAIL') continue;
      // Half open is worse than shut.
      for (const open of servers) open.close();
      throw error;
    }
    bound = (server.address() as AddressInfo).port;
    servers.push(server);
  }
  if (servers.length === 0) throw new Error(`No host to listen on for port ${port}.`);

  const timer = setInterval(() => {
    realm.worldBeat();
    realm.flush();
  }, beatMs);

  let closed = false;
  let combatTimer: ReturnType<typeof setTimeout> | undefined;
  // Real time only: tests with a fast clock want their blows at once.
  if (beatMs >= TICK_MS) realm.openingBeats = 2;
  const scheduleCombat = () => {
    if (closed) return;
    const delay = beatMs < TICK_MS ? beatMs : realm.combatBeatMs;
    realm.nextCombatAt = Date.now() + delay;
    combatTimer = setTimeout(() => {
      if (closed) return;
      realm.combatBeat();
      realm.flush();
      scheduleCombat();
    }, delay);
  };
  scheduleCombat();

  const pings = setInterval(() => {
    for (const socket of sockets.clients) socket.ping();
  }, PING_MS);

  return {
    port: bound,
    close: async () => {
      closed = true;
      clearInterval(timer);
      if (combatTimer) clearTimeout(combatTimer);
      clearInterval(pings);
      for (const socket of sockets.clients) socket.terminate();
      await Promise.all(servers.map((server) => new Promise((done) => server.close(done))));
    },
  };
}
