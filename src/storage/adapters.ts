import type { SaveFile } from './save';

/** The engine only ever talks to this, so a server adapter can replace it. */
export interface StorageAdapter {
  readonly name: string;
  load(slot: string): Promise<SaveFile | null>;
  save(slot: string, file: SaveFile): Promise<void>;
  clear(slot: string): Promise<void>;
}

const DB_NAME = 'lit-rpg';
const STORE = 'saves';
const DB_VERSION = 1;

function request<T>(input: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    input.onsuccess = () => resolve(input.result);
    input.onerror = () => reject(input.error ?? new Error('IndexedDB request failed'));
  });
}

export class IndexedDbAdapter implements StorageAdapter {
  readonly name = 'indexeddb';
  private database?: Promise<IDBDatabase>;

  /** One connection for the life of the page: reopening it per save was the slow part. */
  private open(): Promise<IDBDatabase> {
    if (this.database) return this.database;
    this.database = new Promise((resolve, reject) => {
      const openRequest = indexedDB.open(DB_NAME, DB_VERSION);
      openRequest.onupgradeneeded = () => {
        const database = openRequest.result;
        if (!database.objectStoreNames.contains(STORE)) database.createObjectStore(STORE);
      };
      openRequest.onsuccess = () => {
        const database = openRequest.result;
        // A newer copy of the page wants to upgrade: let it, and reconnect next time.
        database.onversionchange = () => {
          database.close();
          this.database = undefined;
        };
        resolve(database);
      };
      openRequest.onerror = () => reject(openRequest.error ?? new Error('Cannot open database'));
    });
    this.database.catch(() => {
      this.database = undefined;
    });
    return this.database;
  }

  private async withStore<T>(
    mode: IDBTransactionMode,
    run: (store: IDBObjectStore) => IDBRequest<T>,
  ): Promise<T> {
    const database = await this.open();
    const transaction = database.transaction(STORE, mode);
    const result = await request(run(transaction.objectStore(STORE)));
    await new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error('Transaction failed'));
      transaction.onabort = () => reject(transaction.error ?? new Error('Transaction aborted'));
    });
    return result;
  }

  load(slot: string): Promise<SaveFile | null> {
    return this.withStore<SaveFile | undefined>('readonly', (store) => store.get(slot)).then(
      (value) => value ?? null,
    );
  }

  save(slot: string, file: SaveFile): Promise<void> {
    return this.withStore('readwrite', (store) => store.put(file, slot)).then(() => undefined);
  }

  clear(slot: string): Promise<void> {
    return this.withStore('readwrite', (store) => store.delete(slot)).then(() => undefined);
  }
}

export class LocalStorageAdapter implements StorageAdapter {
  readonly name = 'localstorage';

  constructor(private readonly keyPrefix = 'lit-rpg:') {}

  async load(slot: string): Promise<SaveFile | null> {
    const raw = localStorage.getItem(this.keyPrefix + slot);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as SaveFile;
    } catch {
      return null;
    }
  }

  async save(slot: string, file: SaveFile): Promise<void> {
    localStorage.setItem(this.keyPrefix + slot, JSON.stringify(file));
  }

  async clear(slot: string): Promise<void> {
    localStorage.removeItem(this.keyPrefix + slot);
  }
}

/** In-memory adapter for tests and for browsers with storage disabled. */
export class MemoryAdapter implements StorageAdapter {
  readonly name = 'memory';
  private readonly data = new Map<string, SaveFile>();

  async load(slot: string): Promise<SaveFile | null> {
    return this.data.get(slot) ?? null;
  }

  async save(slot: string, file: SaveFile): Promise<void> {
    this.data.set(slot, file);
  }

  async clear(slot: string): Promise<void> {
    this.data.delete(slot);
  }
}

export function createStorage(): StorageAdapter {
  if (typeof indexedDB !== 'undefined') return new IndexedDbAdapter();
  if (typeof localStorage !== 'undefined') return new LocalStorageAdapter();
  return new MemoryAdapter();
}
