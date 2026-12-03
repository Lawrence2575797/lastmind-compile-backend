import { resolveModelPricing, USD_PER_LOCK } from '../constants/modelPricing';
import { chargeLocksForUsage } from './lockService';
import { addTokensUsed } from './requestContext';
import { supabaseAdmin } from './supabaseAdmin';
import type { ClaudeCallUsage } from './claudeClient';

// What a reply cost, from the token counts Anthropic sent back with it.
export function costUsdForUsage(model: string, usage: ClaudeCallUsage): number {
  const pricing = resolveModelPricing(model, (usage.input_tokens || 0) + (usage.cache_creation_input_tokens || 0) + (usage.cache_read_input_tokens || 0));
  return (
    ((usage.input_tokens || 0) / 1_000_000) * pricing.input +
    ((usage.output_tokens || 0) / 1_000_000) * pricing.output +
    ((usage.cache_creation_input_tokens || 0) / 1_000_000) * pricing.cacheWrite +
    ((usage.cache_read_input_tokens || 0) / 1_000_000) * pricing.cacheRead
  );
}

// Converts one real Claude API response's actual token usage into a Locks
// charge - the whole point being that this is measured from what actually
// happened (response.usage), not a hand-estimated flat cost per route.
// Every metered call gets billed exactly what it cost, whether that's a
// single Haiku grading call or a multi-thousand-token Sonnet generation.
// Rounds UP and floors at 1 - a metering system that charges 0 locks for a
// real, non-zero API cost (which a straight Math.round could do for a
// cheap enough call) defeats the entire point of this existing at all.
export function computeLocksForUsage(model: string, usage: ClaudeCallUsage | undefined): number {
  if (!usage) return 1;
  return Math.max(1, Math.ceil(costUsdForUsage(model, usage) / USD_PER_LOCK));
}

// Anthropic's token counts for a reply, kept beside what was charged for it so the two can be checked against Anthropic's usage page
// (ai_usage, scripts/2026-12-03_create_ai_usage.sql). Never throws and never holds up a reply; until the table exists the counts go to the log.
let usageTableMissingUntil = 0;
async function recordUsage(userId: string, model: string, usage: ClaudeCallUsage | undefined, reason: string, locks: number): Promise<void> {
  if (!usage) return;
  const row = {
    user_id: userId, reason, model, input_tokens: usage.input_tokens || 0, cache_write_tokens: usage.cache_creation_input_tokens || 0,
    cache_read_tokens: usage.cache_read_input_tokens || 0, output_tokens: usage.output_tokens || 0, cost_usd: Number(costUsdForUsage(model, usage).toFixed(8)), lm_tokens: locks,
  };
  let problem = '';
  try {
    if (Date.now() >= usageTableMissingUntil) {
      const { error } = await supabaseAdmin.from('ai_usage').insert(row);
      if (!error) return;
      problem = error.message || 'insert failed';
      if (/ai_usage|relation|schema cache/i.test(problem)) usageTableMissingUntil = Date.now() + 10 * 60_000;
    }
  } catch (err) { problem = err instanceof Error ? err.message : 'insert failed'; }
  const { user_id, ...counts } = row;
  console.log('AI usage (not stored):', JSON.stringify(counts), problem);
}

// Called from claudeClient.ts right after a metered call succeeds. Never
// throws to its caller - the real Claude work already happened and cost
// LastMind real money regardless of whether the accounting write itself
// succeeds, so a student's actual answer/lesson must never be lost over a
// logging failure. Uses chargeLocksForUsage (not spendLocks), which allows
// the balance to go negative rather than reject a charge for work that's
// already been delivered - unlike the pre-flight spendLocks check the two
// /start routes use, there is no "before" moment here to refuse at; the
// cost is only known once the response is already in hand.
export async function chargeForClaudeCall(userId: string, model: string, usage: ClaudeCallUsage | undefined, reason: string): Promise<void> {
  try {
    const locks = computeLocksForUsage(model, usage);
    void recordUsage(userId, model, usage, reason, locks);
    addTokensUsed(locks);
    await chargeLocksForUsage(userId, locks, reason, model);
  } catch (err) {
    console.error('LastMind: failed to charge Locks for a Claude call (non-fatal, the call itself already succeeded).', { userId, model }, err);
  }
}
