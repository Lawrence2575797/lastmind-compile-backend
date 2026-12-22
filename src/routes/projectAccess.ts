import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { syncEndpointLimiter } from '../services/rateLimiters';
import { hasProjectAccess, hasSiteAccess, forgetSiteAccess, PROJECTS, Project } from '../services/projectAccess';

// POST /projects/access { project } -> { allowed }
// What the project cards and the football page ask before they open a project (the checkout is shown when the answer is no). The answer is only
// for the signed-in account.
const router = Router();
router.post('/projects/access', syncEndpointLimiter, requireAuth, async (req: Request, res: Response) => {
  const project = String((req.body || {}).project || '') as Project;
  if (PROJECTS.indexOf(project) < 0) return res.status(400).json({ error: 'unknown project' });
  try {
    res.json({ project, allowed: await hasProjectAccess(req.userId as string, project, req.userEmail) });
  } catch (err) {
    console.error('Project access lookup failed:', err);
    res.status(500).json({ error: 'could not check your subscription' });
  }
});
// GET /site/access -> { allowed }: whether the signed-in account has the LastMind subscription (or is one of the owner's accounts). ?fresh=1 after a
// checkout, so a payment that has just gone through is seen at once.
router.get('/site/access', syncEndpointLimiter, requireAuth, async (req: Request, res: Response) => {
  try {
    if (req.query.fresh) forgetSiteAccess(req.userId as string);
    res.json({ allowed: await hasSiteAccess(req.userId as string, req.userEmail) });
  } catch (err) {
    console.error('Site access lookup failed:', err);
    res.status(500).json({ error: 'could not check your subscription' });
  }
});
export default router;
