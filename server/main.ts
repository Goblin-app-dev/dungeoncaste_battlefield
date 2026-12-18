import { dirname, join } from 'node:path';
import { SERVER_PORT, TICK_MS } from '../src/net/protocol';
import { Accounts } from './accounts';
import { orderOnAccounts } from './orders';
import { listen } from './listen';
import { Realm } from './realm';
import { backupHourly, backupNow, loadRealm, saveRealm } from './store';

const SAVE_EVERY_MS = 15_000;
/** Cloud Run allows 10s after SIGTERM before SIGKILL; leave a second to exit. */
const SHUTDOWN_FLUSH_MS = 9_000;

export async function start(args: string[] = []): Promise<void> {
  const path = process.env.WATCHTOWER_REALM ?? 'server-data/realm.json';
  const firestoreDb = process.env.WATCHTOWER_FIRESTORE_DB?.trim();
  const remoteStore = firestoreDb
    ? new (await import('./firestore-store')).FirestoreRealmStore(
        firestoreDb,
        process.env.WATCHTOWER_FIRESTORE_PROJECT?.trim() || undefined,
      )
    : undefined;

  let file = remoteStore ? await remoteStore.load() : loadRealm(path);
  if (remoteStore && file) {
    saveRealm(path, file);
  } else if (remoteStore && !file) {
    file = loadRealm(path);
  }

  const realm = new Realm(undefined, file);
  const accounts = new Accounts(file?.accounts);
  const write = () => {
    const snapshot = { ...realm.toFile(), accounts: accounts.toFile() };
    let localError: unknown;
    try {
      saveRealm(path, snapshot);
    } catch (error) {
      // A full or read-only disk must not stop the durable copy from being attempted.
      localError = error;
    }
    if (remoteStore) {
      void remoteStore.save(JSON.stringify(snapshot)).catch((error) => {
        console.error('Could not save the realm to Firestore:', error);
      });
    }
    if (localError) throw localError;
  };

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
    let ok = done.ok;
    if (done.ok) {
      try {
        write();
      } catch (error) {
        console.error('Could not save the realm:', error);
        ok = false;
      }
      if (remoteStore && !(await remoteStore.flush(SHUTDOWN_FLUSH_MS))) ok = false;
    }
    console.log(done.text);
    process.exit(ok ? 0 : 1);
  }

  const save = (): boolean => {
    try {
      write();
    } catch (error) {
      // Keep playing, and try again next time.
      console.error('Could not save the realm:', error);
      return false;
    }
    try {
      backupHourly(path);
    } catch (error) {
      console.error('Could not back the realm up:', error);
    }
    return true;
  };
  // As it was found, before this version of the game has written to it. A server that cannot copy it should not go on.
  backupHourly(path);
  const interval = setInterval(save, SAVE_EVERY_MS);
  realm.departed = save;
  let stopping = false;
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGBREAK'] as const) {
    process.on(signal, () => {
      if (stopping) return;
      stopping = true;
      clearInterval(interval);
      const localSaved = save();
      if (remoteStore) {
        void remoteStore
          .flush(SHUTDOWN_FLUSH_MS)
          .then((remoteSaved) => {
            if (!remoteSaved) console.error('The final Firestore save did not land.');
            process.exit(localSaved && remoteSaved ? 0 : 1);
          })
          .catch((error) => {
            console.error('The final Firestore save failed:', error);
            process.exit(1);
          });
      } else {
        process.exit(localSaved ? 0 : 1);
      }
    });
  }
  const backing = firestoreDb ? ` Saved in ${path} and Firestore (${firestoreDb}).` : ` Saved in ${path}.`;
  console.log(`The realm is open on this computer: http://localhost:${port}.${backing}`);
}
