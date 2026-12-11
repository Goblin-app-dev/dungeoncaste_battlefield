import { dirname, join } from 'node:path';
import { SERVER_PORT, TICK_MS } from '../src/net/protocol';
import { Accounts } from './accounts';
import { orderOnAccounts } from './orders';
import { listen } from './listen';
import { Realm } from './realm';
import { backupHourly, backupNow, loadRealm, saveRealm } from './store';

const SAVE_EVERY_MS = 15_000;

export async function start(args: string[] = []): Promise<void> {
  const path = process.env.WATCHTOWER_REALM ?? 'server-data/realm.json';
  const file = loadRealm(path);
  const realm = new Realm(undefined, file);
  const accounts = new Accounts(file?.accounts);
  const write = () => saveRealm(path, { ...realm.toFile(), accounts: accounts.toFile() });

  // Holding the port proves no other server is running to write over this.
  const bugs = join(dirname(path), 'bugs.md');
  const wanted = Number(process.env.WATCHTOWER_PORT ?? SERVER_PORT);
  const distDir = process.env.WATCHTOWER_DIST ?? 'dist';
  const { port } = await listen(realm, accounts, wanted, TICK_MS, distDir, bugs, () => {
    write();
    return backupNow(path);
  });

  const done = orderOnAccounts(accounts, args);
  if (done) {
    if (done.ok) write();
    console.log(done.text);
    process.exit(done.ok ? 0 : 1);
  }

  const save = () => {
    try {
      write();
      backupHourly(path);
    } catch (error) {
      // Keep playing, and try again next time.
      console.error('Could not save the realm:', error);
    }
  };
  // As it was found, before this version of the game has written to it. A server that cannot copy it should not go on.
  backupHourly(path);
  setInterval(save, SAVE_EVERY_MS);
  realm.departed = save;
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGBREAK'] as const) {
    process.on(signal, () => {
      save();
      process.exit(0);
    });
  }
  console.log(`The realm is open on this computer: http://localhost:${port}. Saved in ${path}.`);
}
