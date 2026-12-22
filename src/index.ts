import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import syncRouter from './routes/sync';
import calendarEventsRouter from './routes/calendarEvents';
import createSimulationRouter from './routes/createSimulation';
import playtestRouter from './routes/playtest';
import createProjectsRouter from './routes/createProjects';
import chancellorRouter from './routes/chancellor';
import { screenRequestBody } from './services/contentFilter';
// Peer-to-peer student tutoring (opt-in, matching, request/response, ratings).
import locksRouter from './routes/locks';
import adminRouter from './routes/admin';
import onboardingRouter from './routes/onboarding';
import accountDeletionRouter from './routes/accountDeletion';
import tutorRouter from './routes/tutor';
import deriveRouter from './routes/derive';
import personalNotesRouter from './routes/personalNotes';
import notesSyncRouter from './routes/notesSync';
import footballMultiplayerRouter from './routes/footballMultiplayer';
import projectAccessRouter from './routes/projectAccess';
import { requireProject } from './services/projectAccess';
import { requireAuth as requireSignedIn } from './services/authMiddleware';
import notesAssistantRouter from './routes/notesAssistant';
import footballInstructionsRouter from './routes/footballInstructions';
import problemSetRouter from './routes/problemSet';
import footballOpponentRouter from './routes/footballOpponent';
import footballPicturesRouter from './routes/footballPictures';
import footballTeachingRouter from './routes/footballTeaching';
import footballAgentRouter from './routes/footballAgent';
import themeSettingsRouter from './routes/themeSettings';
import tutoringSlotsRouter from './routes/tutoringSlots';
import economicsDiagramsRouter from './routes/economicsDiagrams';
import keysRouter from './routes/keys';
import { globalRateLimiter } from './services/rateLimiters';
import errorsRouter from './routes/errors';
import { installProcessErrorLogging, logError } from './services/errorLog';
import { startRetentionScheduler } from './services/retentionService';

const PORT = process.env.PORT || 4100;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'https://your-domain.example';

const app = express();

// Render sits behind its own proxy, so every request arrives with an
// X-Forwarded-For header. Without this, express-rate-limit's validation
// rejects every single request outright — this isn't optional tuning,
// it's required for the rate limiter to work at all in this environment.
// '1' means "trust exactly one hop" (Render's own proxy) — deliberately
// not `true`, which would trust the whole header including anything a
// malicious client could forge onto it.
app.set('trust proxy', 1);

// Standard security headers (X-Content-Type-Options, no X-Powered-By,
// etc.) — this is a JSON API with no HTML views of its own, so helmet's
// CSP defaults (meant for pages that render markup) are switched off
// rather than fought against.
app.use(helmet({ contentSecurityPolicy: false }));
// A synced subject folder carries the student's whole prior-coverage list (one
// concept id per concept they marked as already covered - over 130 KB for
// Economics or Maths on its own) plus the lesson plan, so it needs a far larger
// body than the 200 KB used elsewhere. This parser must come first: once a body
// has been read, the global one below skips it.
app.use('/sync/folders', express.json({ limit: '3mb' }));
app.use('/create/projects', express.json({ limit: '6mb' }));
app.use('/football-mp', express.json({ limit: '1mb' }));   // a manager's plan for a round
app.use('/notes-sync', express.json({ limit: '9mb' }));   // a Notes page's pictures, as base64
app.use('/problem-set', express.json({ limit: '26mb' }));   // pictures and PDFs of a problem set, as base64
app.use('/playtest/session', express.json({ limit: '1mb' }));
app.use('/tutor/home', express.json({ limit: '8mb' }));   // the home chat, the lessons LastMind has made and the derivation pages, kept with the account
app.use('/tutor/mastery', express.json({ limit: '1mb' }));   // which ideas a student has shown in the lesson checks
app.use('/tutor/derive', express.json({ limit: '32mb' }));   // pen writing on a derivation page, and lesson slides (pictures and PDFs), as base64
app.use('/tutor/chat', express.json({ limit: '32mb' }));   // files shared with the home chat: pictures and PDFs, as base64
app.use('/tutor/lesson', express.json({ limit: '9mb' }));   // pictures of pen writing on the practice page, as base64
app.use('/tutor/paper/mark', express.json({ limit: '20mb' }));   // pictures of pen writing on a paper, as base64
app.use('/playtest/duel/create', express.json({ limit: '1mb' }));
app.use(express.json({ limit: '200kb' }));
app.use(cors({ origin: FRONTEND_ORIGIN, methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'] }));
app.use(globalRateLimiter);
app.use(['/create', '/playtest', '/chancellor', '/football'], screenRequestBody);   // vulgar-language block and PII redaction on everything students type into Create, the Law playtest and the Chancellor sim

// There is no AI chat on the site any more (2026-12-20). Every route that was a conversation with LastMind is shut here, before any router can run,
// whatever an older page or a hand-made request still asks for. (Marking a typed paper answer, /tutor/paper/mark, is not a chat and stays.)
const CHAT_OFF = ['/problem-set', '/tutor/chat', '/tutor/lesson', '/tutor/derive', '/notes-assistant', '/football/agent', '/football/workbench', '/football/lesson-mark'];
app.use(CHAT_OFF, (_req, res) => res.status(410).json({ error: 'LastMind no longer has an AI chat.', code: 'FEATURE_OFF' }));
app.use('/', errorsRouter);
app.use('/', syncRouter);
app.use('/', calendarEventsRouter);
app.use('/', locksRouter);
app.use('/', adminRouter);
app.use('/', onboardingRouter);
app.use('/', accountDeletionRouter);
app.use('/', tutorRouter);
app.use('/', deriveRouter);
app.use('/', personalNotesRouter);
app.use('/', notesSyncRouter);
// The football game is private to the owner's accounts (services/projectAccess.ts), its AI and multiplayer routes included.
app.use(['/football', '/football-mp'], requireSignedIn, requireProject('football'));
// The football game spends Locks on its two agent chats (the Workbook's and the guide's) and on nothing else. These routes used to call the model or charge Locks (the opposition
// manager, assessing a player's lesson, written instructions, league settings, the match review's wording, pictures); they are shut here, before any of them can run, whatever an
// older page still asks for.
const FOOTBALL_NO_LOCKS = new Set(['/opponent-plan', '/teach-assess', '/compile-instruction', '/compile-condition', '/league-skin', '/review-write', '/review-charge', '/picture']);
app.use('/football', (req, res, next) => (FOOTBALL_NO_LOCKS.has(req.path) ? res.status(410).json({ error: 'This part of the game no longer uses LastMind AI.', code: 'FEATURE_OFF' }) : next()));
app.use(['/create/criminal-trial', '/create/jobs'], requireSignedIn, requireProject('law'));
app.use('/', projectAccessRouter);
app.use('/', footballMultiplayerRouter);
app.use('/', notesAssistantRouter);
app.use('/', footballInstructionsRouter);
app.use('/', problemSetRouter);
app.use('/', footballOpponentRouter);
app.use('/', footballPicturesRouter);
app.use('/', footballTeachingRouter);
app.use('/', footballAgentRouter);
app.use('/', themeSettingsRouter);
app.use('/', tutoringSlotsRouter);
app.use('/', economicsDiagramsRouter);
app.use('/', createSimulationRouter);
app.use('/', playtestRouter);
app.use('/', createProjectsRouter);
app.use('/', chancellorRouter);
app.use('/', keysRouter);

app.get('/health', (_req, res) => res.send('ok'));

// anything a route let through: written to the error log, and the student gets a plain answer rather than a stack trace
app.use((err: any, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logError('server', `${req.method} ${req.path}`, err?.message || err, { detail: err });
  if (res.headersSent) return;
  res.status(err?.status && err.status < 600 ? err.status : 500).json({ error: 'something went wrong' });
});
installProcessErrorLogging();

startRetentionScheduler();

app.listen(PORT, () => {
  console.log(`LastMind compile backend listening on :${PORT}, commit ${process.env.RENDER_GIT_COMMIT || 'unknown'}`);
});
