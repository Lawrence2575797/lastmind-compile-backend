import { supabaseAdmin } from './supabaseAdmin';
import { notifyNewAccount } from './newAccountNotice';

export function monthlyPeriod(now = new Date()) {
  return {
    period_start: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString().slice(0, 10),
    period_end: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1)).toISOString().slice(0, 10),
  };
}

// Makes the account's row the first time it is seen (which is what tells the owner about a new account). The row's `tier` is always 'free':
// there are no paid tiers, and nothing reads it.
const known = new Set<string>();
export async function ensureAccountRow(userId: string): Promise<void> {
  if (known.has(userId)) return;
  const { data: inserted, error } = await supabaseAdmin.from('user_subscriptions')
    .upsert({ user_id: userId, tier: 'free', ...monthlyPeriod() }, { onConflict: 'user_id', ignoreDuplicates: true }).select('user_id');
  if (error) throw error;
  known.add(userId);
  if (inserted && inserted.length) void notifyNewAccount(userId);
}
