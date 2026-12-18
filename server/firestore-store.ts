import { Firestore } from '@google-cloud/firestore';
import type { RealmFile } from './realm';

const STATE_COLLECTION = 'realm_state';
const STATE_DOC = 'current';
const CHUNKS_COLLECTION = 'realm_chunks';
/**
 * Maximum UTF-16 code units per chunk. Every UTF-16 code unit encodes to at most
 * 3 UTF-8 bytes (surrogate pairs encode 2 code units -> 4 UTF-8 bytes), so 250k
 * code units is at most 750 KB — safely below Firestore's 1 MiB document limit.
 */
const CHUNK_CHARS = 250_000;

interface RealmStateMeta {
  version: 1;
  updatedAt: number;
  chunkCount: number;
  byteLength: number;
}

function splitChunks(text: string): string[] {
  if (text.length === 0) return [''];
  const chunks: string[] = [];
  let offset = 0;
  while (offset < text.length) {
    let end = Math.min(offset + CHUNK_CHARS, text.length);
    // Avoid splitting a UTF-16 surrogate pair across two chunks.
    if (end < text.length) {
      const code = text.charCodeAt(end - 1);
      if (code >= 0xd800 && code <= 0xdbff) end -= 1;
    }
    chunks.push(text.slice(offset, end));
    offset = end;
  }
  return chunks;
}

/**
 * Persists the serialized realm JSON (including accounts) to a named Firestore
 * database so Cloud Run restarts and scale-to-zero do not lose player progress.
 *
 * Uses chunked JSON strings rather than native Firestore maps because RealmFile
 * contains nested arrays (such as `[accountName, [characters]]`) that Firestore
 * forbids inside array fields.
 */
export class FirestoreRealmStore {
  private readonly db: Firestore;
  private lastSavedJson?: string;
  private lastChunkCount = 0;
  private inflight?: Promise<void>;
  private pendingJson?: string;

  constructor(databaseId: string, projectId?: string) {
    this.db = new Firestore({
      databaseId,
      ...(projectId ? { projectId } : {}),
    });
  }

  /** Marks already-loaded JSON as persisted so the first tick does not rewrite it. */
  seed(json: string): void {
    this.lastSavedJson = json;
  }

  async load(): Promise<RealmFile | undefined> {
    const metaSnap = await this.db.collection(STATE_COLLECTION).doc(STATE_DOC).get();
    if (!metaSnap.exists) return undefined;
    const meta = metaSnap.data() as Partial<RealmStateMeta> | undefined;
    const chunkCount = meta?.chunkCount ?? 0;
    if (!Number.isInteger(chunkCount) || chunkCount < 0) {
      throw new Error(`Invalid Firestore realm metadata chunkCount: ${String(meta?.chunkCount)}`);
    }
    if (chunkCount === 0) return undefined;
    const refs = Array.from({ length: chunkCount }, (_, i) =>
      this.db.collection(CHUNKS_COLLECTION).doc(String(i)),
    );
    const snaps = await this.db.getAll(...refs);
    const parts: string[] = [];
    for (let i = 0; i < snaps.length; i += 1) {
      const snap = snaps[i]!;
      const data = snap.exists ? (snap.data() as { data?: unknown } | undefined)?.data : undefined;
      if (typeof data !== 'string') {
        throw new Error(`Missing or invalid Firestore realm chunk ${i} of ${chunkCount}`);
      }
      parts.push(data);
    }
    const json = parts.join('');
    this.lastSavedJson = json;
    this.lastChunkCount = chunkCount;
    return JSON.parse(json) as RealmFile;
  }

  /** Queues a save, skipping unchanged payloads and coalescing overlapping writes. */
  save(json: string): Promise<void> {
    if (json === this.lastSavedJson && this.pendingJson === undefined) {
      return this.inflight ?? Promise.resolve();
    }
    this.pendingJson = json;
    if (!this.inflight) {
      this.inflight = this.drain().finally(() => {
        this.inflight = undefined;
      });
    }
    return this.inflight;
  }

  /**
   * Waits for the queue to drain. Resolves `true` only when nothing is left to
   * write; a failed commit or a timeout resolves `false` so the caller can exit
   * non-zero instead of reporting a clean stop.
   */
  async flush(timeoutMs = 5_000): Promise<boolean> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timedOut = new Promise<'timeout'>((resolve) => {
      timer = setTimeout(() => resolve('timeout'), timeoutMs);
    });
    try {
      while (this.pendingJson !== undefined || this.inflight) {
        if (!this.inflight && this.pendingJson !== undefined) {
          this.inflight = this.drain().finally(() => {
            this.inflight = undefined;
          });
        }
        const outcome = await Promise.race([
          this.inflight!.then(
            () => 'done' as const,
            () => 'failed' as const,
          ),
          timedOut,
        ]);
        if (outcome !== 'done') return false;
      }
      return true;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  private async drain(): Promise<void> {
    while (this.pendingJson !== undefined) {
      const next = this.pendingJson;
      this.pendingJson = undefined;
      if (next === this.lastSavedJson) continue;
      try {
        await this.writeSnapshot(next);
      } catch (error) {
        // Keep the snapshot queued so the next tick or the shutdown flush retries it.
        if (this.pendingJson === undefined) this.pendingJson = next;
        throw error;
      }
      this.lastSavedJson = next;
    }
  }

  private async writeSnapshot(json: string): Promise<void> {
    const chunks = splitChunks(json);
    const batch = this.db.batch();
    for (let i = 0; i < chunks.length; i += 1) {
      batch.set(this.db.collection(CHUNKS_COLLECTION).doc(String(i)), {
        index: i,
        data: chunks[i]!,
      });
    }
    for (let i = chunks.length; i < this.lastChunkCount; i += 1) {
      batch.delete(this.db.collection(CHUNKS_COLLECTION).doc(String(i)));
    }
    const meta: RealmStateMeta = {
      version: 1,
      updatedAt: Date.now(),
      chunkCount: chunks.length,
      byteLength: Buffer.byteLength(json, 'utf8'),
    };
    batch.set(this.db.collection(STATE_COLLECTION).doc(STATE_DOC), meta);
    await batch.commit();
    this.lastChunkCount = chunks.length;
  }
}
