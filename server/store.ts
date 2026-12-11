import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { RealmFile } from './realm';

/** A file that is there but cannot be read stops the server, so it is never written over. */
export function loadRealm(path: string): RealmFile | undefined {
  return existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as RealmFile) : undefined;
}

/** Written beside the old one and swapped in, so a crash leaves one whole file. */
export function saveRealm(path: string, file: RealmFile): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(`${path}.new`, JSON.stringify(file));
  renameSync(`${path}.new`, path);
}

/** Copies kept: one an hour for a day, and one a day for two weeks. */
const HOURS = 24;
const DAYS = 14;
const HOURLY = /^realm-(\d{4}-\d\d-\d\d)T\d\d\.json$/;

const folderFor = (path: string) => join(dirname(path), 'backups');

function copyRealm(path: string, name: string): string {
  const to = join(folderFor(path), name);
  mkdirSync(folderFor(path), { recursive: true });
  copyFileSync(path, `${to}.new`);
  renameSync(`${to}.new`, to);
  return to;
}

/** One asked for by hand. Nothing here ever deletes it. */
export function backupNow(path: string, now = new Date()): string {
  return copyRealm(path, `realm-by-hand-${now.toISOString().slice(0, 19).replace(/:/g, '-')}.json`);
}

/** Copies the saved file if this hour has no copy yet, and clears out old ones. Files with other names are not touched. */
export function backupHourly(path: string, now = new Date()): void {
  const name = `realm-${now.toISOString().slice(0, 13)}.json`;
  if (!existsSync(path) || existsSync(join(folderFor(path), name))) return;
  copyRealm(path, name);
  const hourly = readdirSync(folderFor(path)).filter((each) => HOURLY.test(each)).sort().reverse();
  const days = new Set<string>();
  const daily = hourly.filter((each) => {
    const day = HOURLY.exec(each)![1]!;
    return !days.has(day) && days.size < DAYS && days.add(day);
  });
  for (const old of hourly.slice(HOURS)) {
    if (!daily.includes(old)) unlinkSync(join(folderFor(path), old));
  }
}
