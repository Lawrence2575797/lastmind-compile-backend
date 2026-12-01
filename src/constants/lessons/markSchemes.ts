// What a full-mark answer to each practice question contains. The tutor checks against these and never reveals them.
export const MARK_SCHEMES: Record<string, Record<string, string>> = {
  'completing-the-square': {
    q1: 'Answer (x + 4)² − 11. M1 for (x + 4)² seen (half of 8). A1 for −11 (from −16 + 5).',
    q2: 'Answer (x − 3)² − 8, so a = −3, b = −8. M1 for (x − 3)². A1 for −8 (from −9 + 1). The values of a and b should be stated if asked in that form.',
    q3: 'Answer (x + 3/2)² − 13/4. M1 for (x + 3/2)² or (x + 1.5)². A1 for −13/4 or −3.25 (from −9/4 − 1). Exact fractions preferred.',
    q4: 'Answer 2(x + 2)² − 11. M1 for 2(x² + 4x) − 3 (factor of 2 taken out of the first two terms). M1 for 2[(x + 2)² − 4] − 3 or 2(x + 2)² − 8 − 3. A1 for 2(x + 2)² − 11. Common error: −4 − 3 = −7 (forgetting to multiply the −4 by 2).',
    q5: 'Answer x = −2 ± √11. M1 for (x + 2)² − 11 = 0 (or (x + 2)² − 4 − 7). M1 for x + 2 = ±√11. A1 for −2 ± √11. Both signs (±) are required for full marks.',
    q6: 'Answer (5, 5). M1 for (x − 5)². M1 for (x − 5)² + 5 (from −25 + 30). A1 for (5, 5). It is a minimum because the coefficient of x² is positive (worth stating).',
    q7: 'Complete the square: x² − 6x + 11 = (x − 3)² + 2 (M1). Then a reasoned conclusion (A1): (x − 3)² ≥ 0 for all x, so (x − 3)² + 2 ≥ 2 > 0. Both the form and the explicit reason that a square cannot be negative are needed.',
    q8: '(a) Answer 3(x − 2)² − 5. M1 for 3(x² − 4x) + 7. M1 for 3[(x − 2)² − 4] + 7. A1 for 3(x − 2)² − 5, so a = 3, b = 2, c = −5. (b) B1 for (2, −5), follow-through from their (a).',
    q9: 'Answer −(x − 3)² + 5, maximum (3, 5). M1 for −(x² − 6x) − 4. M1 for −[(x − 3)² − 9] − 4. A1 for −(x − 3)² + 5 and (3, 5). Common error: sign of the +9 when the bracket is multiplied by −1.',
    q10: 'Answer x = 3.58 or x = 0.419 (3 s.f.). M1 for 2[(x − 2)² − 4] + 3 = 0 or 2(x − 2)² − 5 = 0. M1 for (x − 2)² = 5/2. M1 for x = 2 ± √(5/2). A1 for 3.58 and 0.419. Exact form 2 ± √(5/2) = 2 ± √10/2 is also correct before rounding.',
  },
};
