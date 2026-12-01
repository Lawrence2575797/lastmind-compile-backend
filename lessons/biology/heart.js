/* Lesson: The heart and circulation (AQA GCSE Biology 8461, 4.2.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'heart',
    subject: 'biology',
    title: 'The heart and circulation',
    spec: ['4.2.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'A double circulation' },
      { id: 'a-1', type: 'p', lines: ['The heart is an organ that pumps blood around the body',
        'Humans have a <b>double circulatory system</b>: blood passes through the heart twice on each trip round the body',
        '>the <b>right</b> ventricle pumps blood to the <b>lungs</b>, where gas exchange takes place',
        '>the <b>left</b> ventricle pumps blood around the <b>rest of the body</b>',
        'Why two circuits? Blood loses pressure in the lungs’ capillaries',
        '>returning to the heart lets it be pumped again at high pressure, so it reaches the body quickly'] },

      { id: 'b-h', type: 'h', text: 'Inside the heart' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 360, view: [0, 16, 0, 11],
        items: [
          { t: 'rect', x0: 2, y0: 5.4, x1: 7.6, y1: 8.4, fill: 'navySoft', color: B, w: 2, round: 10 },
          { t: 'rect', x0: 2, y0: 1, x1: 7.6, y1: 5.2, fill: 'navySoft', color: B, w: 2.4, round: 10 },
          { t: 'rect', x0: 8.2, y0: 5.4, x1: 13.8, y1: 8.4, fill: 'redSoft', color: 'red', w: 2, round: 10 },
          { t: 'rect', x0: 8.2, y0: 1, x1: 13.8, y1: 5.2, fill: 'redSoft', color: 'red', w: 4.5, round: 10 },
          { t: 'text', at: [4.8, 6.9], text: 'right atrium', color: B, small: true }, { t: 'text', at: [4.8, 3.1], text: 'right ventricle', color: B, small: true },
          { t: 'text', at: [11, 6.9], text: 'left atrium', color: 'red', small: true }, { t: 'text', at: [11, 3.1], text: 'left ventricle', color: 'red', small: true },
          { t: 'vec', a: [0.1, 6.9], b: [1.9, 6.9], color: B }, { t: 'text', at: [0.1, 7.6], text: 'vena cava', color: B, pos: 'e' },
          { t: 'vec', a: [6.6, 5.0], b: [6.6, 10.4], color: B }, { t: 'text', at: [6.3, 10.4], text: 'pulmonary artery', color: B, pos: 'w' },
          { t: 'vec', a: [15.6, 8.0], b: [13.0, 7.6], color: 'red' }, { t: 'text', at: [15.8, 8.7], text: 'pulmonary vein', color: 'red', pos: 'w' },
          { t: 'vec', a: [9.4, 5.0], b: [9.4, 10.4], color: 'red' }, { t: 'text', at: [9.7, 10.4], text: 'aorta', color: 'red', pos: 'e' },
          { t: 'dot', at: [2.6, 8.0], color: G, r: 5 },
          { t: 'text', at: [8, 0.3], text: 'the heart as seen from the front: its right side is on your left', color: M, small: true },
        ] },
        callouts: [
          { at: [2.6, 8.0], lines: ['The <b>pacemaker</b>: a group of cells in the right atrium that sets the resting heart rate'] },
          { at: [13.8, 3.1], lines: ['The left ventricle has the thickest muscular wall', '>it pumps blood all round the body, at high pressure'] },
          { at: [6.6, 9.4], lines: ['Blood leaves the right ventricle for the <b>lungs</b>'] },
          { at: [9.4, 9.4], lines: ['Blood leaves the left ventricle for the <b>body</b>'] },
        ],
        alt: 'A diagram of the four chambers of the heart. The vena cava brings blood to the right atrium; the right ventricle pumps it out through the pulmonary artery to the lungs; the pulmonary vein brings blood back to the left atrium; the left ventricle, which has the thickest wall, pumps it out through the aorta. The pacemaker is in the right atrium.' },
      { id: 'b-1', type: 'p', lines: ['The path of blood',
        '>body → <b>vena cava</b> → right atrium → right ventricle → <b>pulmonary artery</b> → lungs',
        '>lungs → <b>pulmonary vein</b> → left atrium → left ventricle → <b>aorta</b> → body',
        'The atria receive blood; the ventricles pump it out',
        '<b>Valves</b> stop blood flowing backwards (you do not need their names)',
        'The heart muscle gets its own blood supply from the <b>coronary arteries</b>, which branch from the aorta'] },

      { id: 'c-h', type: 'h', text: 'Controlling the heartbeat' },
      { id: 'c-1', type: 'p', lines: ['The natural resting heart rate is controlled by a group of cells in the <b>right atrium</b> that act as a <b>pacemaker</b>',
        '>they send out electrical impulses that make the heart muscle contract',
        'If the natural pacemaker fails, an <b>artificial pacemaker</b> can be fitted',
        '>an electrical device that corrects irregularities in the heart rate'] },

      { id: 'd-h', type: 'h', text: 'Rates' },
      { id: 'd-1', type: 'p', lines: ['Heart rate is beats per minute',
        '>18 beats in 15 seconds: $18 \\times 4 = 72$ beats per minute',
        'Blood flow is a volume per unit time',
        '>$$\\text{rate of blood flow} = \\frac{\\text{volume of blood}}{\\text{time}}$$',
        '>>6000 cm³ in 80 seconds: $\\dfrac{6000}{80} = 75$ cm³ per second'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Double circulatory system</b>: blood passes through the heart twice in each complete circuit of the body; one circuit to the lungs, one to the rest of the body',
        '<b>Pacemaker</b>: a group of cells in the right atrium that controls the natural resting heart rate'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Arteries carry blood <b>away from</b> the heart; veins carry it <b>to</b> the heart',
        'The pulmonary artery carries deoxygenated blood; the pulmonary vein carries oxygenated blood',
        'The left ventricle’s wall is thicker because it pumps blood further, round the whole body, at higher pressure: say “further” or “whole body”, not “harder”'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Describe what is meant by a double circulatory system.', scheme: 'B1 for blood passes through the heart twice (in one circuit of the body). B1 for one circuit to the lungs and one to the rest of the body.' },
      { id: 'q2', marks: 4, tex: 'Describe the path of blood from the vena cava to the aorta.', scheme: 'B1 for vena cava → right atrium → right ventricle. B1 for → pulmonary artery → lungs. B1 for lungs → pulmonary vein → left atrium. B1 for → left ventricle → aorta. Correct order needed.' },
      { id: 'q3', marks: 2, tex: 'Explain why the wall of the left ventricle is thicker than the wall of the right ventricle.', scheme: 'B1 for the left ventricle pumps blood around the (whole) body / further. B1 for so needs to produce higher pressure / more force (than pumping to the lungs).' },
      { id: 'q4', marks: 2, tex: 'Where is the natural pacemaker, and what does it do?', scheme: 'B1 for in the right atrium. B1 for controls the (resting) heart rate / sends impulses that make the heart contract.' },
      { id: 'q5', marks: 1, tex: 'What is the function of the valves in the heart?', scheme: 'B1 for to prevent the backflow of blood.' },
      { id: 'q6', marks: 2, tex: 'Name the blood vessels that supply the heart muscle with blood, and say what they provide.', scheme: 'B1 for coronary arteries. B1 for oxygen (and glucose), for respiration.' },
      { id: 'q7', marks: 2, tex: 'A student counts 18 heartbeats in 15 seconds. Calculate the heart rate in beats per minute.', scheme: 'M1 for 18 × 4 (or 18 ÷ 15 × 60). A1 for 72 (beats per minute).' },
      { id: 'q8', marks: 2, tex: '6000 cm³ of blood passes through the heart in 80 seconds. Calculate the rate of blood flow.', scheme: 'M1 for 6000 ÷ 80. A1 for 75 cm³ per second (unit needed).' },
      { id: 'q9', marks: 1, tex: 'What is an artificial pacemaker?', scheme: 'B1 for an electrical device (fitted in the body) that corrects irregularities in the heart rate.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
