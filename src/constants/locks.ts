// LM tokens (called Locks in the code and database): usage-based billing, deducted after the real API cost is measured.
// 1 token = $0.0001 of API cost (modelPricing.ts).

// Every account has the same allowance. Since 23 December 2026 the limit a student meets is the number of papers marked (MARKS_PER_MONTH in
// routes/papers.ts); this is only a backstop on cost, set to cover those markings ($6 of AI use a month).
export const MONTHLY_LOCKS = 60_000;

// People who already subscribe to the football manager have 30,000 a month, to use anywhere on the site, as they were sold.
export const FOOTBALL_PLAN_LOCKS = 30_000;

// Held when booking a weekly calendar lesson slot (src/routes/locks.ts),
// refunded if a qualifying lesson is started inside the booked window,
// forfeited if not. Kept at its previous absolute value (was ~8.3% of the
// old flat 19,200 allotment) rather than re-derived from either new
// tier-specific figure - booking-deposit sizing isn't part of this
// per-tier recalibration.
export const LESSON_DEPOSIT_LOCK_AMOUNT = 1600;
