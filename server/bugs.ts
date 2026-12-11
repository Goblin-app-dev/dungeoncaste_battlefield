import { appendFileSync, mkdirSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { dirname } from 'node:path';
import { BUG_STORY_LINES, BUG_TEXT_MOST, type BugReport } from '../src/net/bugs';

const MOST_BYTES = 32_000;
/** Anyone who has the address can send one, so only so many are taken. */
const MOST = 20;
const WITHIN_MS = 10 * 60_000;

function line(value: unknown, most: number): string | undefined {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, most) || undefined : undefined;
}

/** A page can send anything, so only what is expected is kept. */
export function readBug(body: string): BugReport | undefined {
  try {
    const sent = JSON.parse(body) as Partial<Record<keyof BugReport, unknown>> | null;
    const text = typeof sent?.text === 'string' ? sent.text.trim().slice(0, BUG_TEXT_MOST) : '';
    if (!sent || !text) return undefined;
    const room = sent.room as Partial<Record<'id' | 'name', unknown>> | null | undefined;
    const id = line(room?.id, 80);
    return {
      text,
      ...(id ? { room: { id, name: line(room?.name, 120) ?? id } } : {}),
      character: line(sent.character, 40) ?? 'unknown',
      level: Number.isInteger(sent.level) ? (sent.level as number) : 0,
      mode: sent.mode === 'together' ? 'together' : 'alone',
      story: (Array.isArray(sent.story) ? sent.story : [])
        .slice(-BUG_STORY_LINES)
        .flatMap((each) => line(each, 600) ?? []),
    };
  } catch {
    return undefined;
  }
}

export function writtenBug(bug: BugReport, at: Date, browser: string | undefined): string {
  const quoted = (lines: string[]) => lines.map((each) => `> ${each}`).join('\n');
  return [
    `## ${bug.room ? `${bug.room.name} (${bug.room.id})` : 'General'}, ${at.toISOString()}`,
    quoted(bug.text.split(/\r?\n/)),
    `From ${bug.character}, level ${bug.level}, playing ${bug.mode}. Browser: ${line(browser, 300) ?? 'unknown'}`,
    ...(bug.story.length ? [`The story just before:\n\n${quoted(bug.story)}`] : []),
    '',
  ].join('\n\n');
}

/** Takes reports and adds each to the end of one file. */
export function takeBugs(path: string) {
  let taken: number[] = [];
  return (request: IncomingMessage, response: ServerResponse): void => {
    const answer = (code: number) => void response.writeHead(code, { Connection: 'close' }).end();
    if (request.method !== 'POST') return answer(405);
    // Another site's page cannot send this kind without asking first, and nothing here says yes.
    if (!request.headers['content-type']?.startsWith('application/json')) return answer(415);

    const parts: Buffer[] = [];
    let size = 0;
    request.on('data', (part: Buffer) => {
      size += part.length;
      if (size <= MOST_BYTES) parts.push(part);
      else if (!response.headersSent) answer(413);
    });
    request.on('error', () => undefined);
    request.on('end', () => {
      if (response.headersSent) return;
      const bug = readBug(Buffer.concat(parts).toString('utf8'));
      if (!bug) return answer(400);
      const now = Date.now();
      taken = taken.filter((at) => now - at < WITHIN_MS);
      if (taken.length >= MOST) return answer(429);
      taken.push(now);
      try {
        mkdirSync(dirname(path), { recursive: true });
        appendFileSync(path, writtenBug(bug, new Date(now), request.headers['user-agent']));
        answer(204);
      } catch (error) {
        console.error('Could not log a bug report:', error);
        answer(500);
      }
    });
  };
}
