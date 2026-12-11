/** A bug report, sent by itself rather than through the game, so that one can be made while the game is stuck. */
export interface BugReport {
  text: string;
  /** Left out when the bug is not about a room. */
  room?: { id: string; name: string };
  character: string;
  level: number;
  mode: 'alone' | 'together';
  /** The last things the game said, oldest first. Never what players said to each other. */
  story: string[];
}

export const BUGS_PATH = '/bugs';
export const BUG_TEXT_MOST = 2000;
export const BUG_STORY_LINES = 10;

/** Nothing once it is logged, or why it was not. */
export async function sendBug(report: BugReport): Promise<string | undefined> {
  try {
    const response = await fetch(BUGS_PATH, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(report),
    });
    if (response.ok) return undefined;
    if (response.status === 429) return 'Too many reports at once. Try again in a few minutes.';
  } catch {
    // The server is not there.
  }
  return 'That could not be sent, because the game server did not take it. Your words are still here, so try again.';
}
