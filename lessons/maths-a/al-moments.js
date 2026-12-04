/* Lesson: Moments (Edexcel A level 9MA0, M9). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted', R = 'red';
  var LESSON = {
    id: 'al-moments',
    subject: 'maths-a',
    title: 'Moments',
    spec: ['M9'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Turning effect' },
      { id: 'a-1', type: 'p', lines: ['The <b>moment</b> of a force about a point is force $\\times$ perpendicular distance from the point to the line of the force',
        '>units N m; state the sense, clockwise or anticlockwise',
        '>a force through the point has zero moment',
        '>a force at an angle: use its perpendicular component, $F\\sin\\theta \\times d$'] },

      { id: 'b-h', type: 'h', text: 'Rigid bodies in equilibrium' },
      { id: 'b-1', type: 'p', lines: ['A rigid body (rod, beam, plank) is in equilibrium when',
        '>the resultant force is zero (resolve), <b>and</b>',
        '>the total moment about <b>any</b> point is zero: clockwise moments = anticlockwise moments',
        'A uniform rod’s weight acts at its midpoint',
        'Take moments about a point where an unknown force acts: that force disappears from the equation'] },
      { id: 'b-fig', type: 'fig', geo: { w: 400, h: 200, view: [-0.6, 4.6, -1.8, 1.8], items: [
        { t: 'rect', x0: 0, x1: 4, y0: -0.12, y1: 0.12, color: B, fill: 'navySoft' },
        { t: 'poly', pts: [[0, -0.12], [-0.25, -0.6], [0.25, -0.6]], color: M },
        { t: 'poly', pts: [[4, -0.12], [3.75, -0.6], [4.25, -0.6]], color: M },
        { t: 'vec', a: [0, 0.12], b: [0, 1.4], color: G, label: 'R at A', pos: 'e' }, { t: 'vec', a: [4, 0.12], b: [4, 1.4], color: G, label: 'R at B', pos: 'w' },
        { t: 'vec', a: [2, -0.12], b: [2, -1.3], color: R, label: '20g', pos: 'e' }, { t: 'vec', a: [1, -0.12], b: [1, -1.5], color: R, label: '30g', pos: 'e' },
        { t: 'text', at: [0, -0.6], text: 'A', pos: 's' }, { t: 'text', at: [4, -0.6], text: 'B', pos: 's' }] },
        alt: 'A uniform 4 m beam of mass 20 kg on supports at A and B, with a 30 kg child 1 m from A; reactions R_A and R_B act upwards.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Beam on two supports', lines: ['Uniform $4$ m beam, $20$ kg, supports at the ends $A$ and $B$; child of $30$ kg at $1$ m from $A$',
        '>moments about $A$: $R_B \\times 4 = 20g \\times 2 + 30g \\times 1$, $R_B = 17.5g = 171.5$ N',
        '>vertically: $R_A + R_B = 50g$, $R_A = 32.5g = 318.5$ N'] },

      { id: 'c-h', type: 'h', text: 'Tilting and non-uniform rods' },
      { id: 'c-1', type: 'p', lines: ['On the point of tilting about one support, the reaction at the other support is zero',
        '>uniform $6$ m plank, $40$ kg, supports at $C$ ($1$ m from $A$) and $D$ ($2$ m from $B$); a $80$ kg person walks towards $B$',
        '>about to tilt about $D$: $R_C = 0$; moments about $D$: $40g \\times 1 = 80g \\times (x - 4)$',
        '>$x = 4.5$ m from $A$',
        'Non-uniform rod: the centre of mass is unknown; let it be $d$ from one end and take moments',
        '>$2$ m rod of $5$ kg resting on supports at its ends with reactions $30$ N at $A$ and $19$ N at $B$: $5g \\times d = 19 \\times 2$, $d = 0.776$ m from $A$'] },
      { id: 'c-2', type: 'p', lines: ['Ladders: uniform ladder against a smooth wall on rough ground',
        '>wall reaction $S$ is horizontal (smooth); ground gives $R$ up and friction $F$ towards the wall',
        '>$5$ m, $20$ kg, at $60°$ to the ground: moments about the foot $S \\times 5\\sin 60° = 20g \\times 2.5\\cos 60°$, $S = 56.6$ N',
        '>$F = S$, $R = 20g$, so it does not slip if $\\mu \\geq \\dfrac{56.6}{196} = 0.289$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Perpendicular distance, not distance along the rod, for angled forces',
        'Choose the moment point to remove unknowns',
        'Tilting: set the far reaction to zero'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'A uniform beam $AB$ of length $4$ m and mass $20$ kg rests horizontally on supports at $A$ and $B$. A child of mass $30$ kg stands $1$ m from $A$. Find the reactions at the supports.', scheme: 'M1 moments about A. A1 R_B × 4 = 40g + 30g, R_B = 171.5 N. M1 resolves vertically. A1 R_A = 318.5 N.' },
      { id: 'q2', marks: 4, tex: 'A uniform plank $AB$, $6$ m long and of mass $40$ kg, rests on supports at $C$ and $D$, where $AC = 1$ m and $DB = 2$ m. A person of mass $80$ kg walks from $D$ towards $B$. Find how far from $A$ the person is when the plank is about to tilt.', scheme: 'B1 R_C = 0 on the point of tilting. M1 moments about D. A1 40g × 1 = 80g(x − 4). A1 x = 4.5 m.' },
      { id: 'q3', marks: 3, tex: 'A non-uniform rod $AB$ of length $2$ m and mass $5$ kg rests horizontally on supports at $A$ and $B$. The reaction at $B$ is $19$ N. Find the distance of the centre of mass from $A$.', scheme: 'M1 moments about A: 5g × d = 19 × 2. A1 49d = 38. A1 d = 0.776 m.' },
      { id: 'q4', marks: 6, tex: 'A uniform ladder of length $5$ m and mass $20$ kg rests against a smooth vertical wall, with its foot on rough horizontal ground, at $60°$ to the ground. Find the least coefficient of friction needed for equilibrium.', scheme: 'B1 forces: S horizontal at wall, R and F at ground. M1 moments about the foot. A1 S × 5 sin 60 = 20g × 2.5 cos 60, S = 56.6. M1 F = S and R = 20g. M1 F ≤ μR. A1 μ ≥ 0.289.' },
      { id: 'q5', marks: 2, tex: 'Find the moment about $O$ of a force of $12$ N acting at the end of a $0.5$ m spanner, at $60°$ to the spanner.', scheme: 'M1 12 sin 60 × 0.5. A1 5.20 N m.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
