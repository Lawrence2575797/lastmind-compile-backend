import { Request, Response, NextFunction } from 'express';
import { supabaseAdmin } from './supabaseAdmin';

// Private projects: the football manager, the law projects and Be the Chancellor open only for the owner's own accounts, listed below, and for people who already
// subscribe to them. They are no longer sold to anyone new.
// The check is made here with the service role: the browser's claim is never trusted.
export type Project = 'football' | 'law' | 'chancellor';

export const PROJECTS: Project[] = ['football', 'law', 'chancellor'];

const ALL_PROJECT_IDS = new Set(['1554f85d-95a0-49de-b48a-aa9c8363f7cd']);
const ALL_PROJECT_EMAILS = new Set(['jamesmwood@btinternet.com', 'austinjwood095@gmail.com']);

const emailCache = new Map<string, string>();
async function emailOf(userId: string, known?: string | null): Promise<string> {
  if (known) return known.toLowerCase();
  const cached = emailCache.get(userId);
  if (cached !== undefined) return cached;
  try {
    const { data } = await supabaseAdmin.auth.admin.getUserById(userId);
    const e = (data?.user?.email || '').toLowerCase();
    emailCache.set(userId, e);
    return e;
  } catch {
    return '';
  }
}

// An address on the owner list only counts once Supabase has confirmed it, so nobody can sign up with an owner's address before the owner does and be given every project.
const confirmedCache = new Map<string, { ok: boolean; at: number }>();
async function emailIsConfirmed(userId: string): Promise<boolean> {
  const hit = confirmedCache.get(userId);
  if (hit && Date.now() - hit.at < 5 * 60_000) return hit.ok;
  let ok = false;
  try { const { data } = await supabaseAdmin.auth.admin.getUserById(userId); ok = !!data?.user?.email_confirmed_at; } catch { ok = false; }
  confirmedCache.set(userId, { ok, at: Date.now() });
  return ok;
}

// Whether the account has an active football subscription (the row the billing backend writes), nothing else: used to size the monthly Locks. Remembered for a minute.
const footballSubCache = new Map<string, { ok: boolean; at: number }>();
export async function hasFootballSubscription(userId: string): Promise<boolean> {
  const hit = footballSubCache.get(userId);
  if (hit && Date.now() - hit.at < 60_000) return hit.ok;
  let ok = false;
  try {
    // The owner's own accounts have the football plan (and so its monthly Locks) without a subscription, as they have the game itself.
    if (ALL_PROJECT_IDS.has(userId)) ok = true;
    else {
      const e = await emailOf(userId);
      if (e && ALL_PROJECT_EMAILS.has(e) && (await emailIsConfirmed(userId))) ok = true;
    }
    if (!ok) {
      const { data } = await supabaseAdmin.from('project_access').select('status,current_period_end').eq('user_id', userId).eq('project', 'football').maybeSingle();
      ok = !!data && ['active', 'trialing'].includes(String(data.status)) && (!data.current_period_end || Date.parse(data.current_period_end) > Date.now());
    }
  } catch { ok = false; }
  footballSubCache.set(userId, { ok, at: Date.now() });
  return ok;
}

export async function isProjectOwner(userId: string, email?: string | null): Promise<boolean> {
  if (ALL_PROJECT_IDS.has(userId)) return true;
  const e = await emailOf(userId, email);
  return !!e && ALL_PROJECT_EMAILS.has(e) && (await emailIsConfirmed(userId));
}

// Notes (the sidebar tree and the Notes pages) are kept to these accounts only, with the address confirmed.
const NOTES_EMAILS = new Set(['austinjwood095@gmail.com', 'jamesmwood@btinternet.com']);
export async function hasNotesAccess(userId: string, email?: string | null): Promise<boolean> {
  const e = await emailOf(userId, email);
  return !!e && NOTES_EMAILS.has(e) && (await emailIsConfirmed(userId));
}

// Whether the person may have the project: one of the owner's accounts, or someone with a subscription to it that is still running.
export async function hasPaidProjectAccess(userId: string, project: Project, email?: string | null): Promise<boolean> {
  if (await isProjectOwner(userId, email)) return true;
  const { data, error } = await supabaseAdmin.from('project_access').select('status,current_period_end')
    .eq('user_id', userId).eq('project', project).maybeSingle();
  if (error) throw error;
  if (!data) return false;
  if (!['active', 'trialing'].includes(String(data.status))) return false;
  return !data.current_period_end || Date.parse(data.current_period_end) > Date.now();
}

export async function hasProjectAccess(userId: string, project: Project, email?: string | null): Promise<boolean> {
  return hasPaidProjectAccess(userId, project, email);
}

// Whether the site needs the subscription. Switched on 2026-12-22 once the Stripe price, webhook and site_subscriptions table were in place; while it is off,
// everyone who is signed in has the site, as before.
export const PAYWALL_ON = true;

// The LastMind subscription (sold by the billing backend, which writes `site_subscriptions`): it opens the site, the course map, the lessons and the practice
// papers. The owner's own accounts have it without paying. Remembered for a minute.
// accounts that never pay for the site (the owner's own and family accounts), with the address confirmed
const SITE_FREE_EMAILS = new Set(['lawrencewood821@gmail.com', 'austinjwood095@gmail.com', 'jamesmwood@btinternet.com']);
async function isSiteFree(userId: string, email?: string | null): Promise<boolean> {
  const e = await emailOf(userId, email);
  return !!e && SITE_FREE_EMAILS.has(e) && (await emailIsConfirmed(userId));
}
const siteCache = new Map<string, { ok: boolean; at: number }>();
export async function hasSiteAccess(userId: string, email?: string | null): Promise<boolean> {
  const hit = siteCache.get(userId);
  if (hit && Date.now() - hit.at < 60_000) return hit.ok;
  let ok = !PAYWALL_ON || (await isProjectOwner(userId, email)) || (await isSiteFree(userId, email));
  if (!ok) {
    const { data, error } = await supabaseAdmin.from('site_subscriptions').select('status,current_period_end').eq('user_id', userId).maybeSingle();
    if (error) { console.error('site_subscriptions lookup failed:', error.message); return false; }
    ok = !!data && ['active', 'trialing', 'past_due'].includes(String(data.status)) && (!data.current_period_end || Date.parse(data.current_period_end) > Date.now() - 3 * 86_400_000);
  }
  siteCache.set(userId, { ok, at: Date.now() });
  return ok;
}
export function forgetSiteAccess(userId: string) { siteCache.delete(userId); }

// Must run after requireAuth (it needs req.userId). The site itself: 402 with code SUBSCRIBE when the account has no subscription.
export async function requireSite(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.userId) return res.status(401).json({ error: 'Please sign in.' });
    if (!(await hasSiteAccess(req.userId, req.userEmail))) return res.status(402).json({ error: 'This needs a LastMind subscription.', code: 'SUBSCRIBE' });
    next();
  } catch (err) {
    console.error('Site access check failed:', err);
    res.status(500).json({ error: 'could not check your subscription' });
  }
}

// Must run after requireAuth (it needs req.userId).
export function requireProject(project: Project) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.userId) return res.status(401).json({ error: 'Please sign in.' });
      if (!(await hasProjectAccess(req.userId, project, req.userEmail))) {
        return res.status(403).json({ error: 'This project is not available.', code: 'PROJECT_PRIVATE', project });
      }
      next();
    } catch (err) {
      console.error('Project access check failed:', err);
      res.status(500).json({ error: 'could not check your access' });
    }
  };
}
