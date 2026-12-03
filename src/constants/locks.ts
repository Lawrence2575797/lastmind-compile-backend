// LM tokens (called Locks in the code and database) — usage-based billing, deducted AFTER actual API cost is measured
// Exchange rate: 1 Lock = $0.0001 (1/100th of a cent)
// So: $0.25/month = 2,500 locks, $1.50/month = 15,000 locks, $3.00/month = 30,000 locks
// Extra locks (Max tier only): $1 = 4,500 locks

export type SubscriptionTier = 'free' | 'premium' | 'light' | 'max';

export const MONTHLY_LOCK_ALLOTMENTS: Record<SubscriptionTier, number> = {
  free: 13_000,   // £1 of AI use a month at $1.30 to the pound (3 December 2026); more can be bought
  premium: 50_000,
  // Legacy rows retain full access while Stripe migrations settle.
  light: 50_000,
  max: 50_000,
};

// The football manager plan (£8.99 a month) gives 30,000 Locks a month, to use anywhere on the site. An account on a bigger tier keeps the bigger allotment.
export const FOOTBALL_PLAN_LOCKS = 30_000;

export const EXTRA_LOCKS_PER_DOLLAR = 4_500; // $1 = 4,500 locks for Max tier

export function getMonthlyAllotment(tier: SubscriptionTier): number {
  return MONTHLY_LOCK_ALLOTMENTS[tier];
}

// Held when booking a weekly calendar lesson slot (src/routes/locks.ts),
// refunded if a qualifying lesson is started inside the booked window,
// forfeited if not. Kept at its previous absolute value (was ~8.3% of the
// old flat 19,200 allotment) rather than re-derived from either new
// tier-specific figure - booking-deposit sizing isn't part of this
// per-tier recalibration.
export const LESSON_DEPOSIT_LOCK_AMOUNT = 1600;
