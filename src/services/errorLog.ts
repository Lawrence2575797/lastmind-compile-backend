import { takeOutPersonal } from '../safety/personalInfo';

// Errors, kept two ways: as one line of JSON on the server's log (Render's Logs page, where they can be searched and alerted on), and in a short list in memory that the
// owner can read at /admin/errors. Nothing a student wrote goes in: messages are cut short and have personal details taken out first, and the browser reports no page contents.
export interface ErrorEntry { at: string; source: 'server' | 'browser'; where: string; message: string; detail?: string; page?: string; agent?: string; count: number }

const KEEP = 300;
const entries: ErrorEntry[] = [];

const tidy = (v: unknown, n: number) => takeOutPersonal(String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n)).text;

export function logError(source: ErrorEntry['source'], where: string, message: unknown, extra: { detail?: unknown; page?: unknown; agent?: unknown } = {}): void {
  const e: ErrorEntry = {
    at: new Date().toISOString(), source, where: tidy(where, 80) || 'unknown', message: tidy(message instanceof Error ? message.message : message, 300) || 'no message', count: 1,
    ...(extra.detail ? { detail: tidy(extra.detail instanceof Error ? extra.detail.stack || extra.detail.message : extra.detail, 1200) } : {}),
    ...(extra.page ? { page: tidy(extra.page, 120).replace(/[?#].*$/, '') } : {}),
    ...(extra.agent ? { agent: tidy(extra.agent, 120) } : {}),
  };
  // the same error again and again is one line with a count, so a loop in someone's browser cannot fill the list
  const same = entries.find((x) => x.source === e.source && x.where === e.where && x.message === e.message && Date.now() - Date.parse(x.at) < 3_600_000);
  if (same) { same.count++; same.at = e.at; if (same.count === 2 || same.count % 50 === 0) console.error(JSON.stringify({ level: 'error', ...same })); return; }
  entries.push(e); if (entries.length > KEEP) entries.shift();
  console.error(JSON.stringify({ level: 'error', ...e }));
}

export const recentErrors = () => entries.slice().reverse();

// whatever nothing else caught
export function installProcessErrorLogging(): void {
  process.on('unhandledRejection', (reason) => logError('server', 'unhandledRejection', reason instanceof Error ? reason.message : reason, { detail: reason }));
  process.on('uncaughtException', (err) => { logError('server', 'uncaughtException', err.message, { detail: err }); });
}
