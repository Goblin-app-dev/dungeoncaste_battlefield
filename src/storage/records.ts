import { emptyRecords, type RecordBook } from '../engine/records';

const KEY = 'watchtower-records';

export interface StoredRecords {
  /** While paused, kills set no records. For testing. */
  paused: boolean;
  book: RecordBook;
}

/** Kept apart from the save, so a new game does not wipe what others have done. */
export function loadRecords(): StoredRecords {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<StoredRecords> | null;
    return {
      paused: stored?.paused ?? false,
      book: stored?.book?.firsts ? stored.book : emptyRecords(),
    };
  } catch {
    return { paused: false, book: emptyRecords() };
  }
}

export function saveRecords(records: StoredRecords): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(records));
  } catch {
    // Records then last until the page is closed.
  }
}
