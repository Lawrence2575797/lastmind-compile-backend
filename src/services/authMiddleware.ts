import { runWithUser } from './requestContext';
import { Request, Response, NextFunction } from 'express';
import { verifyUser, supabaseAdmin } from './supabaseAdmin';
import { isProjectOwner } from './projectAccess';
import { noteActivity } from './inactiveAccountService';

// Extends Express's Request type so authenticated routes can read
// req.userId/req.userEmail without casting.
declare global {
  namespace Express {
    interface Request {
      userId?: string;
      userEmail?: string | null;
      userCreatedAt?: string | null;
      userEmailConfirmed?: boolean;
    }
  }
}

/**
 * Requires a valid Bearer token, verified cryptographically against
 * Supabase itself — never trusts a claimed user ID, same principle used
 * throughout the rest of the backend. Rejects with 401 if missing or
 * invalid. On success, attaches the real verified user ID (and email, for
 * requireAdmin below) to the request for the route handler to use.
 */
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization || '';
  const accessToken = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!accessToken) {
    return res.status(401).json({ error: 'missing bearer token' });
  }

  const user = await verifyUser(accessToken);
  if (!user) {
    return res.status(401).json({ error: 'invalid or expired session' });
  }

  req.userId = user.id;
  req.userEmail = user.email;
  req.userCreatedAt = user.createdAt;
  req.userEmailConfirmed = user.emailConfirmed;
  noteActivity(user.id, user.lastActive);
  // Everything this request goes on to do (AI calls included) runs inside the
  // student's own context - see requestContext.ts.
  runWithUser(user.id, () => next());
}

// No role/permissions table exists anywhere in this codebase, so this is
// a deliberately simple hardcoded allowlist (Render env var, comma-
// separated) — originally scoped to just the overdue-help-request queue
// (see routes/admin.ts), now also reused by generationCapService.ts to
// exempt the founder's own account from the fresh-generation rate limit
// (the caps exist to bound real-user cost, not to throttle the person
// building and testing the product on their own account). Exported so
// other services can check the same allowlist rather than each defining
// their own copy of the same one or two emails. Must run AFTER
// requireAuth — depends on req.userEmail already being set.
export const ADMIN_EMAILS = new Set(
  (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
);

export function isAdminEmail(email: string | null | undefined, confirmed: boolean = true): boolean {
  return !!email && confirmed && ADMIN_EMAILS.has(email.toLowerCase());
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const email = (req.userEmail || '').toLowerCase();
  if (!email || !req.userEmailConfirmed || !ADMIN_EMAILS.has(email)) {   // an address nobody has confirmed is never an admin
    return res.status(403).json({ error: 'not authorized' });
  }
  next();
}

// There are no paid tiers. Older features that are not open to everyone are kept to the owner's own accounts (projectAccess.ts).
export async function isOwnerAccount(userId: string): Promise<boolean> {
  return isProjectOwner(userId);
}

// Must run after requireAuth (it needs req.userId).
export async function requireOwnerAccount(req: Request, res: Response, next: NextFunction) {
  try {
    if (!(await isOwnerAccount(req.userId as string))) return res.status(403).json({ error: 'this feature is not available' });
    next();
  } catch (err) {
    console.error('Owner check failed:', err);
    res.status(500).json({ error: 'could not check your access' });
  }
}
