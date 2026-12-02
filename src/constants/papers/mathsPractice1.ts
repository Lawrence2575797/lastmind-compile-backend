// LastMind's own practice paper: GCSE Maths, Paper 1 (Non-Calculator), Higher Tier, 80 marks.
// The questions as the student sees them (diagrams described in words) and the mark scheme, which never leaves the backend.
// Each part names the lesson it belongs to, so a mistake becomes an issue on the right lesson.

export interface PaperPart { part: string; q: number; marks: number; lesson: string; text: string; scheme: string; answerBox: boolean }
export interface Paper { id: string; title: string; total: number; parts: PaperPart[] }

const P = (part: string, marks: number, lesson: string, text: string, scheme: string, answerBox = true): PaperPart =>
  ({ part, q: parseInt(part, 10), marks, lesson, text, scheme, answerBox });

export const MATHS_PRACTICE_1: Paper = {
  id: 'maths-practice-1',
  title: 'Practice Paper 1: Mathematics, Paper 1 (Non-Calculator), Higher Tier',
  total: 80,
  parts: [
    P('1', 3, 'fractions', 'Work out 23.4 × 0.65',
      'Answer 15.21. M1 complete method for 234 × 65 (grid, column or partitioning), condone one arithmetic error. M1 (dep) correct placement of the decimal point in their product. A1 15.21 cao.'),
    P('2a', 3, 'ratio', 'Amir, Bella and Chris share some money in the ratio 2 : 5 : 3. Bella gets £72 more than Amir. (a) Work out the total amount of money they share.',
      'Answer £240. P1 72 ÷ 3 (= 24). P1 24 × 10 or 48 + 120 + 72. A1 240 cao.'),
    P('2b', 1, 'ratio', '(b) What fraction of the total amount does Chris get?',
      'Answer 3/10. B1 3/10 oe (72/240, 0.3, 30%).'),
    P('3a', 1, 'standard-form', '(a) Write 0.000 42 in standard form.', 'B1 4.2 × 10^-4 cao.'),
    P('3b', 2, 'standard-form', '(b) Work out (3 × 10^5) × (4 × 10^-2). Give your answer in standard form.',
      'Answer 1.2 × 10^4. M1 12 × 10^3 or 12 000, or 3 × 4 and 10^(5 + −2). A1 1.2 × 10^4 cao (12 × 10^3 alone gets M1 A0).'),
    P('3c', 2, 'fractions', '(c) Work out 3 2/5 − 1 3/4. Give your answer as a mixed number.',
      'Answer 1 13/20. M1 both fractions over a common denominator, e.g. 68/20 − 35/20, or 3 − 1 with 8/20 − 15/20. A1 1 13/20 cao (33/20 not as a mixed number: M1 A0).'),
    P('4', 3, 'angles-polygons', 'PQR is an isosceles triangle with PQ = PR. QRS is a straight line. The diagram shows angle PRS = 112° (the exterior angle at R). Work out the size of angle QPR. Give a reason for each stage of your working.',
      'Answer 44°. M1 angle PRQ = 68 (180 − 112), may be on diagram. M1 180 − 2 × 68 or 112 − 68 (exterior angle). C1 44 with all reasons: angles on a straight line add up to 180°; base angles of an isosceles triangle are equal; angles in a triangle add up to 180° (or exterior angle of a triangle equals the sum of the two interior opposite angles).'),
    P('5a', 3, 'bounds', 'Electricity costs 31.2p per kWh. A heater uses 2.08 kilowatts. It is switched on for 6.3 hours each day for 31 days. Energy used (kWh) = power (kW) × time (hours). (a) Work out an estimate for the total cost of using the heater for the 31 days. Give your answer in pounds.',
      'Answer £108. M1 rounding at least three of the values to 1 significant figure (30, 2, 6, 30). M1 2 × 6 × 30 × 30 or 360 × 30 or 10 800. A1 108 (accept 100 to 130 from a correct method with other sensible roundings). An exact calculation gets no marks.'),
    P('5b', 1, 'bounds', '(b) Is your answer to part (a) an underestimate or an overestimate? Give a reason for your answer.',
      'C1 underestimate because every value was rounded down (ft their roundings).'),
    P('6a', 3, 'angles-polygons', 'In a regular polygon, the ratio of the size of each exterior angle to the size of each interior angle is 1 : 5. (a) Work out the number of sides of the polygon.',
      'Answer 12. M1 180 ÷ 6 (= 30) or x + 5x = 180. M1 360 ÷ their 30. A1 12 cao.'),
    P('6b', 1, 'angles-polygons', 'Kiran says, "A regular polygon can have an interior angle of 130°." (b) Is Kiran correct? You must give a reason for your answer.',
      'C1 No, with reason: the exterior angle would be 50° and 360 ÷ 50 = 7.2, not a whole number of sides.'),
    P('7', 1, 'straight-lines', 'The graph shows the cost, £C, of hiring a van for d days: a straight line from (0, 40) to (8, 200). What does the point where the graph meets the vertical axis represent?',
      'B1 the fixed charge, e.g. "a fixed charge of £40 paid however many days the van is hired", "the cost before any days are added". Not "the start" or "£40" on its own.'),
    P('8', 3, 'compound-measures', 'A solid metal block is a cuboid 5 cm by 4 cm by h cm. density = mass ÷ volume. The block has a mass of 1.2 kg. The metal has a density of 8 g/cm³. Work out the height, h, of the block.',
      'Answer 7.5. P1 1200 ÷ 8 (= 150). P1 their 150 ÷ 20. A1 7.5 cao. (Using 1.2 ÷ 8 without converting: P0 P1 possible for ÷ 20 only.)'),
    P('9a', 2, 'histograms', 'The table and histogram give the times, t minutes, that 80 people took to travel to work. Table: 0 < t ≤ 10 frequency 12; 10 < t ≤ 20 blank; 20 < t ≤ 30 blank; 30 < t ≤ 50 frequency 16; 50 < t ≤ 70 blank. The histogram shows bars for 10–20 at frequency density 2.0, 20–30 at 2.4 and 50–70 at 0.4. (a) Use the histogram to complete the table.',
      'Answers 20, 24, 8. B2 all three correct. B1 one or two correct.'),
    P('9b', 2, 'histograms', '(b) Use the table to complete the histogram (the bars for 0–10 and 30–50 are missing). The student sets the bar heights by clicking; their answer is given as the heights they set.',
      'Bars: 0–10 at frequency density 1.2; 30–50 at 0.8. B2 both correct. B1 one correct (or both frequency densities calculated).'),
    P('9c', 2, 'histograms', '(c) Work out an estimate for the number of these people who took more than 40 minutes to travel to work.',
      'Answer 16. M1 (10/20) × 16 (= 8) or 0.8 × 10, ft their 50–70 frequency. A1 16 cao.'),
    P('10a', 2, 'indices', '(a) Simplify fully (2x³y)⁴', 'Answer 16x^12 y^4. B2 cao. B1 two of the three parts (16, x^12, y^4) correct in a product.'),
    P('10b', 2, 'indices', '(b) Solve 8^x = 1/32', 'Answer x = −5/3. M1 both sides as powers of 2 (2^(3x) = 2^(−5)), or 32 = 8^(5/3). A1 −5/3 oe.'),
    P('11a', 3, 'expanding-factorising', '(a) Expand and simplify (2x − 3)(x + 4)(x − 1)',
      'Answer 2x³ + 3x² − 17x + 12. M1 expanding two brackets with at least 3 of 4 terms correct. M1 (dep) multiplying by the third bracket: at least 6 terms with at least 4 correct (ft). A1 cao.'),
    P('11b', 2, 'solving-quadratics', '(b) Solve x² − 2x − 15 = 0', 'Answer 5, −3. M1 (x ± 5)(x ± 3) or correct formula substitution. A1 both solutions.'),
    P('12', 4, 'congruence-similarity', 'Two bottles, A and B, are mathematically similar. The surface area of A is 45 cm². The surface area of B is 80 cm². The volume of B is 192 cm³. Work out the volume of bottle A.',
      'Answer 81. P1 9/16 or 16/9. P1 3/4 or 4/3. P1 192 × (3/4)³ oe. A1 81 cao.'),
    P('13', 5, 'solving-quadratics', 'A rectangle is (2x + 1) cm by (x + 3) cm. A square has side (x + 2) cm. The area of the rectangle is 39 cm² greater than the area of the square. Work out the value of x.',
      'Answer x = 5. P1 an expression for either area. P1 both expansions, at least one fully correct (2x² + 7x + 3, x² + 4x + 4). P1 correct 3-term quadratic = 0 (x² + 3x − 40 = 0). P1 correct factorisation (x + 8)(x − 5) or formula. A1 x = 5 only, rejecting −8.'),
    P('14', 3, 'trigonometry', 'Triangles ABD and BCD are right-angled: angle ABD = angle BDC = 90°. AD = 12 cm, angle BAD = 30°, angle DBC = 60°. Work out the length of DC. Give your answer in the form k√3 where k is an integer.',
      'Answer 6√3. M1 12 × sin 30 or BD = 6. M1 their 6 × tan 60 or DC/6 = √3. A1 6√3 cao.'),
    P('15', 4, 'vectors', 'OABC is a parallelogram. OA = a and OC = c (vectors). P is the midpoint of AB. Q is the point on OB such that OQ : QB = 2 : 1. Use a vector method to prove that C, Q and P lie on a straight line.',
      'Proof. P1 OQ = 2/3(a + c) oe. P1 CQ (or QP) in terms of a and c: CQ = 2/3 a − 1/3 c. P1 CP in terms of a and c: CP = a − 1/2 c (or a second vector through a common point). C1 showing one is a multiple of the other (CP = 3/2 CQ) and stating they share the point C (or Q), so the points are collinear.', false),
    P('16a', 2, 'surds', '(a) Expand and simplify (3 + √2)(5 − 2√2)', 'Answer 11 − √2. M1 4 terms with at least 3 correct (15 − 6√2 + 5√2 − 4). A1 cao.'),
    P('16b', 4, 'surds', '(b) Show that (√20 + 6)/(√5 − 1) can be written in the form a + b√5 where a and b are integers.',
      'Answer 4 + 2√5. M1 multiplying numerator and denominator by √5 + 1. M1 √20 = 2√5 at any stage. M1 correct expanded numerator (10 + 2√5 + 6√5 + 6) and denominator 4. A1 4 + 2√5 from fully correct working.', false),
    P('17', 4, 'circle-theorems', 'A, B, C and D are points on a circle, centre O, forming the cyclic quadrilateral ABCD; AC is drawn. TAS is the tangent at A, with S on the same side as D. Angle SAD = 62°. Angle ABC = 104°. Work out the size of angle CAD. Give a reason for each stage of your working.',
      'Answer 42°. M1 angle ACD = 62 (or ABD = 62). M1 angle ADC = 76. A1 42 cao. C1 both circle theorems stated correctly: alternate segment theorem; opposite angles of a cyclic quadrilateral add up to 180°.'),
    P('18', 4, 'algebraic-fractions', 'Solve 3/(x + 1) + 2/(x − 2) = 1. Give your answers in the form p ± √q where p and q are integers.',
      'Answer 3 ± √7. M1 multiplying through by (x + 1)(x − 2) oe: 3(x − 2) + 2(x + 1) = (x + 1)(x − 2). M1 a correct 3-term quadratic = 0: x² − 6x + 2 = 0. M1 correct use of the formula or completing the square on their quadratic. A1 3 + √7 and 3 − √7.'),
    P('19a', 3, 'tree-diagrams', 'There are n counters in a bag. 3 are red. Lucy takes two counters at random without replacement. The probability that both are red is 1/15. (a) Show that n² − n − 90 = 0',
      'M1 (3/n) × (2/(n − 1)). M1 setting their product equal to 1/15. A1 n² − n − 90 = 0 from correct working with no errors.', false),
    P('19b', 1, 'tree-diagrams', '(b) Work out how many counters are in the bag.', 'B1 10, rejecting −9 (or giving 10 only).'),
    P('20a', 2, 'completing-the-square', '(a) Write x² − 6x + 11 in the form (x − a)² + b', 'Answer (x − 3)² + 2. M1 (x − 3)² seen. A1 cao.'),
    P('20b', 1, 'completing-the-square', '(b) Hence, write down the coordinates of the turning point of the curve y = x² − 6x + 11', 'B1 (3, 2), ft their (a).'),
    P('20c', 1, 'completing-the-square', '(c) Write down the greatest possible value of 1/(x² − 6x + 11)', 'B1 1/2 oe, ft their b if positive.'),
  ],
};

export const PAPERS: Record<string, Paper> = { [MATHS_PRACTICE_1.id]: MATHS_PRACTICE_1 };
