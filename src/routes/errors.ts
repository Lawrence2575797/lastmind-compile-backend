import { Router, Request, Response } from 'express';
import { rateLimit } from 'express-rate-limit';
import { requireAuth, requireAdmin } from '../services/authMiddleware';
import { logError, recentErrors } from '../services/errorLog';

const router = Router();

// the pages report their own errors here (assets/errors.js). No login is needed, because an error can happen before there is one; so it is limited by address, and small.
const reportLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many reports.' } });

// POST /log-error  { where, message, detail?, page? }  ->  204
router.post('/log-error', reportLimiter, (req: Request, res: Response) => {
  const b = req.body || {};
  if (typeof b.message !== 'string' || !b.message.trim()) return res.status(400).json({ error: 'message needed' });
  logError('browser', typeof b.where === 'string' ? b.where : 'page', b.message, { detail: b.detail, page: b.page, agent: req.get('user-agent') });
  res.status(204).end();
});

// GET /admin/errors  ->  the latest errors, newest first (owner only)
router.get('/admin/errors', requireAuth, requireAdmin, (_req: Request, res: Response) => {
  const list = recentErrors();
  res.json({ count: list.length, errors: list });
});

export default router;
