import { Router, Request, Response } from 'express';
import { requireAuth } from '../services/authMiddleware';
import { syncEndpointLimiter } from '../services/rateLimiters';
import { listUserFolders, upsertUserFolder, deleteUserFolder } from '../services/folderSyncService';
import { listUserChatSessions, upsertUserChatSession, deleteUserChatSession } from '../services/chatSyncService';
import { resetConceptProgress, resetSubjectProgress } from '../services/progressResetService';

const router = Router();

router.use('/sync', requireAuth, syncEndpointLimiter);

// POST and GET only — the global CORS config only allows those two methods
// (see index.ts), so upsert/delete are both POST rather than PUT/DELETE
// rather than widening CORS just for this.

// GET /sync/folders -> { folders: [{ folderId, data, updatedAt }] }
// The full per-account folder set, for the boot-time reconcile pass.
router.get('/sync/folders', async (req: Request, res: Response) => {
  try {
    const folders = await listUserFolders(req.userId as string);
    res.json({ folders });
  } catch (err) {
    console.error('Folder sync list failed:', err);
    res.status(500).json({ error: 'could not load synced folders' });
  }
});

// POST /sync/folders  { folderId, data, updatedAt }
// Upserts one folder's full blob. Called after every local IndexedDB write
// (see learn/index.html's putFolder) — best-effort from the client's side;
// a failure here just means this folder gets re-pushed on the next
// reconcile pass (its local updatedAt will still be newer than whatever's
// stored here, or entirely absent), not silently dropped.
router.post('/sync/folders', async (req: Request, res: Response) => {
  const { folderId, data, updatedAt } = req.body ?? {};
  if (typeof folderId !== 'string' || !folderId || !data || typeof updatedAt !== 'string') {
    return res.status(400).json({ error: 'folderId, data, and updatedAt are all required' });
  }
  try {
    await upsertUserFolder(req.userId as string, folderId, data, updatedAt);
    res.json({ ok: true });
  } catch (err) {
    console.error('Folder sync upsert failed:', err);
    res.status(500).json({ error: 'could not sync this folder' });
  }
});

// POST /sync/folders/delete  { folderId }
router.post('/sync/folders/delete', async (req: Request, res: Response) => {
  const { folderId } = req.body ?? {};
  if (typeof folderId !== 'string' || !folderId) {
    return res.status(400).json({ error: 'folderId is required' });
  }
  try {
    await deleteUserFolder(req.userId as string, folderId);
    res.json({ ok: true });
  } catch (err) {
    console.error('Folder sync delete failed:', err);
    res.status(500).json({ error: 'could not delete this synced folder' });
  }
});

// GET /sync/chats -> { chats: [{ chatId, data, updatedAt, deletedAt }] }
// The full per-account chat-session set, for Cortex's boot-time reconcile pass.
router.get('/sync/chats', async (req: Request, res: Response) => {
  try {
    // the home chat with LastMind is kept in the same table under the account's own id (routes/tutor.ts): it is not one of Cortex's chats
    const chats = (await listUserChatSessions(req.userId as string)).filter((c) => c.chatId !== req.userId && c.chatId !== 'mastery' && c.chatId !== 'plan');
    res.json({ chats });
  } catch (err) {
    console.error('Chat sync list failed:', err);
    res.status(500).json({ error: 'could not load synced chats' });
  }
});

// POST /sync/chats  { chatId, data, updatedAt }
// Upserts one chat session's full blob (id/title/createdAt/updatedAt/messages) - called after every local IndexedDB write.
router.post('/sync/chats', async (req: Request, res: Response) => {
  const { chatId, data, updatedAt } = req.body ?? {};
  if (typeof chatId !== 'string' || !chatId || !data || typeof updatedAt !== 'string') {
    return res.status(400).json({ error: 'chatId, data, and updatedAt are all required' });
  }
  try {
    await upsertUserChatSession(req.userId as string, chatId, data, updatedAt);
    res.json({ ok: true });
  } catch (err) {
    console.error('Chat sync upsert failed:', err);
    res.status(500).json({ error: 'could not sync this chat' });
  }
});

// POST /sync/chats/delete  { chatId }
router.post('/sync/chats/delete', async (req: Request, res: Response) => {
  const { chatId } = req.body ?? {};
  if (typeof chatId !== 'string' || !chatId) {
    return res.status(400).json({ error: 'chatId is required' });
  }
  try {
    await deleteUserChatSession(req.userId as string, chatId);
    res.json({ ok: true });
  } catch (err) {
    console.error('Chat sync delete failed:', err);
    res.status(500).json({ error: 'could not delete this synced chat' });
  }
});

// POST /sync/reset-progress  { conceptKeys: string[] }
// Called when a page/subfolder/folder is deleted, so this concept's FSRS
// review schedule and lesson-repetition count are wiped along with it,
// instead of silently surviving under the hood (see resetConceptProgress).
// conceptKeys should include every candidate key format the client can
// derive for the concept(s) being deleted (the normalized
// subject:topic:concept key AND the raw lowercased label) — concept_id's
// format is a known mix of both, so deleting only one format can silently
// leave the other behind.
router.post('/sync/reset-progress', async (req: Request, res: Response) => {
  const { conceptKeys } = req.body ?? {};
  if (!Array.isArray(conceptKeys) || !conceptKeys.length) {
    return res.status(400).json({ error: 'conceptKeys is required' });
  }
  try {
    await resetConceptProgress(req.userId as string, conceptKeys);
    res.json({ ok: true });
  } catch (err) {
    console.error('Progress reset failed:', err);
    res.status(500).json({ error: 'could not reset progress for these concepts' });
  }
});

// POST /sync/reset-subject-progress  { subject, qualification?, examBoard? }
// Called when a whole subject is deleted: clears this user's progress for every concept of that subject's knowledge map.
router.post('/sync/reset-subject-progress', async (req: Request, res: Response) => {
  const { subject, qualification, examBoard } = req.body ?? {};
  if (typeof subject !== 'string' || !subject.trim()) return res.status(400).json({ error: 'subject is required' });
  try {
    const concepts = await resetSubjectProgress(req.userId as string, subject.trim(), typeof qualification === 'string' ? qualification.trim() : '', typeof examBoard === 'string' ? examBoard.trim() : '');
    res.json({ ok: true, concepts });
  } catch (err) {
    console.error('Subject progress reset failed:', err);
    res.status(500).json({ error: 'could not reset progress for this subject' });
  }
});

export default router;
