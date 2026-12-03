import { supabaseAdmin } from './supabaseAdmin';
import { deleteOwnAccount } from './accountDeletionService';
import { isProjectOwner } from './projectAccess';
import { isAdminEmail } from './authMiddleware';

// Removes accounts nobody uses: guest accounts after 30 days, and full accounts after two years. The privacy policy states both.
// Supabase only records the last sign-in, and a student can stay signed in for months without one, so the day an account was last used is kept in
// its app_metadata (only the service role can write that). Nothing was recorded before TRACKING_START, so no account counts as idle before then.
export const GUEST_IDLE_DAYS = 30;
export const ACCOUNT_IDLE_DAYS = 730;
export const TRACKING_START = Date.parse('2026-12-04T00:00:00Z');
const DAY = 24 * 60 * 60 * 1000;
const MAX_PER_SWEEP = 200;

interface AuthUser { id: string; email?: string | null; phone?: string | null; is_anonymous?: boolean; created_at?: string; last_sign_in_at?: string | null; app_metadata?: Record<string, any> }

export function lastUsed(u: AuthUser): number {
  const at = [u.created_at, u.last_sign_in_at, u.app_metadata?.last_active].map((d) => (typeof d === 'string' ? Date.parse(d) : NaN)).filter(Number.isFinite);
  return Math.max(TRACKING_START, ...at);
}
export const isGuest = (u: AuthUser) => u.is_anonymous === true && !u.email && !u.phone;
export function isIdle(u: AuthUser, now = Date.now()): boolean {
  return now - lastUsed(u) > (isGuest(u) ? GUEST_IDLE_DAYS : ACCOUNT_IDLE_DAYS) * DAY;
}

// Called for every signed-in request: writes at most once a week for an account (and at most one try a day from this server).
const tried = new Map<string, number>();
export function noteActivity(userId: string, lastActive: unknown, now = Date.now()): void {
  const known = typeof lastActive === 'string' ? Date.parse(lastActive) : NaN;
  if (Number.isFinite(known) && now - known < 7 * DAY) return;
  if (now - (tried.get(userId) || 0) < DAY) return;
  if (tried.size > 5000) tried.clear();
  tried.set(userId, now);
  // app_metadata is merged by Supabase, not replaced
  supabaseAdmin.auth.admin.updateUserById(userId, { app_metadata: { last_active: new Date(now).toISOString() } })
    .then(({ error }) => { if (error) console.error('LastMind: last use could not be recorded.', error.message); })
    .catch((err) => console.error('LastMind: last use could not be recorded.', err));
}

// Anyone who pays, has paid, or runs the site is never removed automatically. A question that cannot be answered counts as a reason to keep.
async function mustKeep(u: AuthUser): Promise<boolean> {
  if (isAdminEmail(u.email) || (await isProjectOwner(u.id, u.email))) return true;
  for (const [table, paid] of [
    ['project_access', () => true],
    ['extra_locks_purchases', () => true],
    ['subscriptions', () => true],
    ['user_subscriptions', (r: any) => r.tier !== 'free' || !!r.stripe_subscription_id || !!r.stripe_customer_id],
  ] as [string, (r: any) => boolean][]) {
    const { data, error } = await supabaseAdmin.from(table).select('*').eq('user_id', u.id).limit(5);
    if (error) { console.error(`LastMind: ${table} could not be checked, so an idle account is kept.`, error.message); return true; }
    if ((data || []).some(paid)) return true;
  }
  return false;
}

export async function removeIdleAccounts(now = Date.now()): Promise<{ guests: number; accounts: number }> {
  const idle: AuthUser[] = [];
  for (let page = 1; ; page++) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw error;
    const users = data.users as AuthUser[];
    idle.push(...users.filter((u) => isIdle(u, now)));
    if (users.length < 1000) break;
  }
  const removed = { guests: 0, accounts: 0 };
  for (const { id } of idle) {
    if (removed.guests + removed.accounts >= MAX_PER_SWEEP) break;   // the rest go another day
    try {
      // looked at again just before: it may have been used, or turned into a full account, since the list was read
      const { data, error } = await supabaseAdmin.auth.admin.getUserById(id);
      const u = data?.user as AuthUser | null | undefined;
      if (error || !u || !isIdle(u, now) || (await mustKeep(u))) continue;
      await deleteOwnAccount(id);
      if (isGuest(u)) removed.guests++; else removed.accounts++;
    } catch (err) { console.error('LastMind: an idle account could not be removed (it will be tried again).', err); }
  }
  return removed;
}
