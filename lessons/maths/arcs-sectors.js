/* Lesson: Arcs and sectors (Edexcel GCSE Higher, G9, G17, G18). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'arcs-sectors',
    subject: 'maths',
    title: 'Arcs and sectors',
    spec: ['G9', 'G17', 'G18'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The whole circle' },
      { id: 'a-1', type: 'p', lines: ['The <b>radius</b> $r$ goes from the centre to the edge; the <b>diameter</b> $d = 2r$ goes right across',
        'Every circle’s circumference divided by its diameter gives the same number, $\\pi = 3.14159\\dots$',
        '>$$C = \\pi d = 2\\pi r$$',
        'Area',
        '>$$A = \\pi r^2$$',
        '>>square the radius first, then multiply by $\\pi$'] },
      { id: 'a-ex1', type: 'box', kind: 'example', title: 'Diameter given', lines: ['A circle has diameter $10$ cm',
        '>$r = 5$',
        '>$C = \\pi \\times 10 = 31.4$ cm',
        '>$A = \\pi \\times 5^2 = 25\\pi = 78.5$ cm²',
        '“Leave your answer in terms of $\\pi$” means stop at $25\\pi$'] },

      { id: 'b-h', type: 'h', text: 'A fraction of the circle' },
      { id: 'b-1', type: 'p', lines: ['A <b>sector</b> is a slice cut by two radii, with angle $\\theta$ at the centre',
        '>a full turn is $360°$, so the sector is $\\dfrac{\\theta}{360}$ of the whole circle',
        '>>so its arc is that fraction of the circumference, and its area that fraction of the area'] },
      { id: 'b-fig', type: 'fig', geo: { w: 420, h: 330, view: [-4, 4.4, -2.2, 4.2], items: [{ t: 'circle', c: [0, 0], r: 3, color: 'muted', dash: true }, { t: 'poly', pts: [[0, 0], [2.8190778623577253, 1.0260604299770062], [2.761514560357321, 1.1721933854678213], [2.6963821388975013, 1.3151134403672322], [2.623859121418187, 1.4544288607390112], [2.544144288469278, 1.5897577926996147], [2.4574561328669753, 1.7207293090531381], [2.364032260820166, 1.846984425976975], [2.264128740668316, 1.9681770869715218], [2.1580194010159537, 2.0839751113769918], [2.0459950801874953, 2.1940611048575116], [1.9283628290596182, 2.298133329356934], [1.8054450694561448, 2.3959065301418785], [1.6775787104122404, 2.4871127176651253], [1.5451142247301624, 2.571501902106337], [1.4084146883576727, 2.6488427785767805], [1.2678547852220983, 2.7189233611099497], [1.1238197802477359, 2.7815515637003623], [0.9767044633714703, 2.8365557267979504], [0.8269120674509975, 2.8837850878149567], [0.6748531630315948, 2.9231101943557056], [0.5209445330007912, 2.954423259036624], [0.36560803021544247, 2.977638454923966], [0.20926942123237569, 2.9926921507794724], [0.05235721931185079, 2.999543085469174], [-0.10469849010750287, 2.998172481057287], [-0.2614672282429747, 2.988584094275237], [-0.41751930288019606, 2.9708042062247113], [-0.5724269861296344, 2.944881550342992], [-0.7257656867990033, 2.9108871788279895], [-0.87711511416821, 2.8689142678891066], [-1.0260604299770062, 2.8190778623577253], [-1.1721933854678213, 2.7615145603573206], [-1.3151134403672327, 2.696382138897501], [-1.454428860739011, 2.6238591214181874], [-1.5897577926996145, 2.544144288469278], [-1.7207293090531386, 2.457456132866975], [-1.846984425976975, 2.3640322608201663], [-1.9681770869715214, 2.2641287406683164], [-2.083975111376992, 2.1580194010159532], [-2.1940611048575116, 2.0459950801874958], [-2.2981333293569337, 1.9283628290596184]], fill: 'greenSoft', color: 'none' }, { t: 'seg', a: [0, 0], b: [2.8190778623577253, 1.0260604299770062], color: 'navy' }, { t: 'seg', a: [0, 0], b: [-2.2981333293569337, 1.9283628290596184], color: 'navy' }, { t: 'arc', c: [0, 0], r: 3, from: 20, to: 140, color: 'green', w: 3.4 }, { t: 'angle', at: [0, 0], a: [2.8190778623577253, 1.0260604299770062], b: [-2.2981333293569337, 1.9283628290596184], r: 24, label: 'θ', color: 'navy' }, { t: 'text', at: [1.6, 0.25], text: 'r', color: 'navy' }, { t: 'dot', at: [0, 0], color: 'navy' }] }, callouts: [{ at: [1.0260604299770064, 2.819077862357725], lines: ['Arc length $= \\dfrac{\\theta}{360} \\times 2\\pi r$'] }, { at: [-0.4, 1.6], lines: ['Sector area $= \\dfrac{\\theta}{360} \\times \\pi r^2$'] }], alt: 'A circle with a shaded sector between two radii with angle θ at the centre; the curved edge of the sector, the arc, is drawn thick.' },
      { id: 'b-ex1', type: 'box', kind: 'example', title: 'Radius 5 cm, angle 120°', lines: ['$\\dfrac{120}{360} = \\dfrac{1}{3}$ of the circle',
        '>arc $= \\tfrac{1}{3} \\times 2\\pi \\times 5 = \\dfrac{10\\pi}{3} = 10.5$ cm',
        '>area $= \\tfrac{1}{3} \\times \\pi \\times 25 = \\dfrac{25\\pi}{3} = 26.2$ cm²',
        'Perimeter of the sector: the arc plus the two radii',
        '>$10.47\\dots + 5 + 5 = 20.5$ cm'] },
      { id: 'b-2', type: 'p', lines: ['Working backwards: given the area or arc, put it equal to the formula, then rearrange to find $\\theta$ or $r$',
        '>sector area $40$, radius $8$: $\\dfrac{\\theta}{360} \\times 64\\pi = 40$',
        '>>$\\theta = \\dfrac{40 \\times 360}{64\\pi} = 71.6°$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The formulae', lines: ['$C = \\pi d = 2\\pi r$ and $A = \\pi r^2$',
        'Fraction of the circle: $\\dfrac{\\theta}{360}$',
        'Arc $= \\dfrac{\\theta}{360} \\times 2\\pi r$ and sector area $= \\dfrac{\\theta}{360} \\times \\pi r^2$',
        'Perimeter of a sector: arc $+ 2r$',
        'Exact answers stay in terms of $\\pi$'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Find the length of the arc of a sector with radius $8$ cm and angle $135°$. Give your answer in terms of $\\pi$.', scheme: 'Answer 6π cm. M1 for 135/360 × 2 × π × 8. A1 for 6π.' },
      { id: 'q2', marks: 2, tex: 'Find the area of a sector with radius $6$ cm and angle $70°$, to 3 significant figures.', scheme: 'Answer 22.0 cm² (7π). M1 for 70/360 × π × 36. A1 for 22.0.' },
      { id: 'q3', marks: 3, tex: 'A sector has radius $10$ cm and angle $72°$. Find its perimeter.', scheme: 'Answer 32.6 cm. M1 for arc = 72/360 × 2π × 10 (= 4π = 12.57). M1 for adding 20. A1 for 32.6.' },
      { id: 'q4', marks: 3, tex: 'A sector of radius $7$ cm has area $30$ cm². Find its angle.', scheme: 'Answer 70.2°. M1 for θ/360 × π × 49 = 30. M1 for θ = 30 × 360 ÷ (49π). A1 for 70.2.' },
      { id: 'q5', marks: 4, tex: 'A chord cuts off a segment of a circle of radius $8$ cm. The chord makes an angle of $60°$ at the centre. Find the area of the segment.', scheme: 'Answer 5.80 cm². M1 for sector 60/360 × π × 64 (= 33.51). M1 for triangle 1/2 × 8 × 8 × sin 60 (= 27.71). M1 for subtracting. A1 for 5.80 (accept 5.79–5.81).' },
      { id: 'q6', marks: 3, tex: 'A circle has area $50\\pi$ cm². Find its exact circumference.', scheme: 'Answer 10√2 π cm. M1 for r² = 50. A1 for r = √50 = 5√2. A1 for 10√2π.' },
      { id: 'q7', marks: 3, tex: 'A semicircle has diameter $12$ cm. Find its perimeter, to 1 decimal place.', scheme: 'Answer 30.8 cm. M1 for half circumference π × 12 ÷ 2 (= 18.85). M1 for adding the diameter 12. A1 for 30.8.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
