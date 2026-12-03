import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../services/supabaseAdmin';
import { requireAuth, requireOwnerAccount } from '../services/authMiddleware';
import { costlyEndpointLimiter } from '../services/rateLimiters';
import { gradeAndRecordReview } from '../services/reviewService';
import { selectAllRows } from '../services/supabasePagination';

const router = Router();

// POST /review  { conceptId: string, rating: 'again'|'hard'|'good'|'easy' }
// Grades one concept through the real FSRS algorithm and persists the
// updated state. This is meant to be called with a rating already decided
// by the diagnostic tree's own verdict — not a raw student self-rating.
// Rate-limited specifically because nothing else stops a logged-in user
// from spamming this to artificially inflate their own FSRS stability.
router.post('/review', requireAuth, requireOwnerAccount, costlyEndpointLimiter, async (req: Request, res: Response) => {
  const { conceptId, rating } = req.body ?? {};
  if (typeof conceptId !== 'string' || !conceptId.trim() || typeof rating !== 'string') {
    return res.status(400).json({ error: "conceptId and rating ('again'|'hard'|'good'|'easy') are both required" });
  }

  try {
    const { newState } = await gradeAndRecordReview(req.userId as string, conceptId, rating);
    res.json({ conceptId, ...newState });
  } catch (err) {
    console.error('Review grading failed:', err);
    res.status(500).json({ error: 'could not record this review' });
  }
});

// GET /due  — concept IDs currently due for review for the verified user.
router.get('/due', requireAuth, requireOwnerAccount, costlyEndpointLimiter, async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('concept_reviews')
      .select('concept_id, due, stability, difficulty')
      .eq('user_id', req.userId as string)
      .lte('due', new Date().toISOString())
      .order('due', { ascending: true });

    if (error) throw error;

    res.json({ due: data || [] });
  } catch (err) {
    console.error('Fetching due concepts failed:', err);
    res.status(500).json({ error: 'could not fetch due concepts' });
  }
});

// GET /schedule — every tracked concept for this user with its next due
// date, sorted soonest-first, regardless of whether it's overdue yet.
// This is the sidebar calendar's data source — /due alone only returns
// what's ALREADY due, not the full upcoming picture.
//
// Deliberately NOT behind requireOwnerAccount, unlike /review and /due above —
// the free-tier verification flow reads this same endpoint to show its own
// "next session due" progress (see learn/index.html's
// verificationProgressHtml), and verification is explicitly free. It's
// still safe to leave open: this only ever returns the caller's OWN
// user_id-scoped rows, so there's nothing here a free account could see
// that isn't already theirs.
router.get('/schedule', requireAuth, costlyEndpointLimiter, async (req: Request, res: Response) => {
  try {
    // stability/difficulty/reps/lapses beyond concept_id+due specifically
    // for the "how does this work?" info panel next to a page's own due-in
    // badge (learn/index.html) — the calendar itself only ever reads
    // concept_id/due, so this is additive, not a behavior change for it.
    // spaced_success_count is additive too — the free-tier verification
    // flow reads it to show progress toward DURABLE_RELEARNING_CRITERION.
    // Paginated (selectAllRows) - a plain .select() silently caps at 1000
    // rows via PostgREST's default, the same landmine already found and
    // fixed elsewhere in this app (ingest_knowledge_map.js,
    // knowledgeMapService.ts's getKnowledgeMapForSubject). An active
    // student across a few subjects can genuinely exceed 1000
    // concept_reviews rows - beyond that cap, this route was silently
    // dropping concepts entirely from the schedule, which
    // computeNextRecommendation (learn/index.html) reads as "never
    // encoded" and re-recommends as a fresh lesson, even though it was
    // genuinely completed - a real reported bug.
    const data = await selectAllRows<{
      concept_id: string;
      due: string;
      stability: number;
      difficulty: number;
      reps: number;
      lapses: number;
      state: string;
      spaced_success_count: number;
    }>(
      'concept_reviews',
      'concept_id, due, stability, difficulty, reps, lapses, state, spaced_success_count',
      (q) => q.eq('user_id', req.userId as string).order('due', { ascending: true })
    );

    res.json({ schedule: data });
  } catch (err) {
    console.error('Fetching schedule failed:', err);
    res.status(500).json({ error: 'could not fetch schedule' });
  }
});

export default router;
