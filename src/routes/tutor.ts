import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { costlyEndpointLimiter } from '../services/rateLimiters';
import { InsufficientLocksError } from '../services/lockService';
import { callClaudeTutor, MODELS } from '../services/claudeClient';
import { tutorSystemBlocks } from '../constants/tutorPrompt';

const router = Router();

const MAX_TURNS = 16;
const MAX_CHARS = 2000;

// What is different about the home chat, as opposed to a lesson. Sent after the cached block.
const HOME_CHAT = `This is the first chat on the home page, not yet a lesson. You have already introduced yourself, explained how you will help, and asked the student what level they are studying and which subjects they take, so do not introduce yourself again. If either is missing or unclear, ask for it. Maths is the only subject taught so far, and your specification is GCSE Higher: say so honestly if their level or subjects go beyond that. Once you know the level and subjects, tell them their subjects are under Learn at the top of the page, then, if they take maths, ask how it is going and what grade they are getting. Ask one thing at a time. Lessons are still being built, so do not promise what is inside one. Plain text only, with no markdown or LaTeX.`;

// POST /tutor/chat  { messages: [{ role: 'user' | 'assistant', content }] }  ->  { reply }
// The server keeps nothing: the page holds the conversation and sends the recent part of it each time.
router.post('/tutor/chat', requireAuth, costlyEndpointLimiter, async (req: Request, res: Response) => {
  // a guest session has no email address, and every guest would otherwise get a fresh free allowance
  if (!req.userEmail) return res.status(401).json({ error: 'sign up to talk to LastMind' });
  const given: unknown[] = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages = given
    .slice(-MAX_TURNS)
    .map((m: any) => ({ role: m?.role === 'assistant' ? ('assistant' as const) : ('user' as const), content: typeof m?.content === 'string' ? m.content.slice(0, MAX_CHARS) : '' }))
    .filter((m) => m.content.trim());
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'a message is required' });
  }

  try {
    const reply = await callClaudeTutor({
      model: MODELS.chat,
      system: [...tutorSystemBlocks(), { type: 'text', text: HOME_CHAT }],
      messages,
      maxTokens: 400,
      userId: req.userId as string,
      meteredReason: 'tutor-chat',
    });
    res.json({ reply });
  } catch (err) {
    if (err instanceof InsufficientLocksError) {
      return res.status(402).json({ error: 'Lock limit reached', code: 'LOCK_LIMIT_REACHED' });
    }
    console.error('Tutor chat failed:', err);
    res.status(500).json({ error: 'tutor chat failed' });
  }
});

export default router;
