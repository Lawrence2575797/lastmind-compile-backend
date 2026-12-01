/* Lesson: Adrenaline, thyroxine and negative feedback (AQA GCSE Biology 8461, 4.5.3.7; Higher tier). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var box = function (x, y, w, t, col) { return [{ t: 'rect', x0: x, y0: y, x1: x + w, y1: y + 1.3, fill: col === G ? 'greenSoft' : col === B ? 'navySoft' : 'redSoft', color: col, round: 10 }, { t: 'text', at: [x + w / 2, y + 0.65], text: t, color: col, small: true }]; };
  var LESSON = {
    id: 'negative-feedback',
    subject: 'biology',
    title: 'Adrenaline, thyroxine and negative feedback',
    spec: ['4.5.3.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['This lesson is <b>Higher tier</b> only',
        'Hormones are secreted by glands into the blood and carried to target organs',
        'The <b>pituitary gland</b> is the “master gland”: some of its hormones stimulate other glands',
        '<b>Metabolic rate</b>: the rate at which the chemical reactions in the body happen, including respiration'] },

      { id: 'b-h', type: 'h', text: 'Adrenaline' },
      { id: 'b-1', type: 'p', lines: ['<b>Adrenaline</b> is produced by the <b>adrenal glands</b> in times of fear or stress',
        'It increases the <b>heart rate</b>',
        '>and boosts the delivery of <b>oxygen and glucose</b> to the <b>brain and muscles</b>',
        '>>preparing the body for “<b>flight or fight</b>”',
        'Adrenaline is not controlled by negative feedback: it is a response to a threat'] },

      { id: 'c-h', type: 'h', text: 'Thyroxine' },
      { id: 'c-1', type: 'p', lines: ['<b>Thyroxine</b> is produced by the <b>thyroid gland</b>',
        'It stimulates the <b>basal metabolic rate</b>: the speed of chemical reactions in the body at rest',
        'It plays an important role in <b>growth and development</b>',
        'Thyroxine levels are controlled by <b>negative feedback</b>'] },

      { id: 'd-h', type: 'h', text: 'Negative feedback' },
      { id: 'd-1', type: 'p', lines: ['<b>Negative feedback</b>: when a level changes from normal, the response brings it back to normal',
        '>a rise causes a response that lowers it; a fall causes a response that raises it'] },
      { id: 'd-fig', type: 'fig', geo: {
        w: 520, h: 280, view: [0, 18, 0, 9],
        items: [].concat(box(6.4, 3.9, 5.2, 'normal thyroxine level', G), box(12.6, 7.0, 5.2, 'thyroxine too high', 'red'), box(12.6, 0.6, 5.2, 'thyroxine too low', B), box(0.2, 7.0, 5.8, 'pituitary releases less TSH', 'red'), box(0.2, 0.6, 5.8, 'pituitary releases more TSH', B), [
          { t: 'vec', a: [11.6, 4.9], b: [12.6, 7.2], color: M }, { t: 'vec', a: [12.6, 7.65], b: [6.1, 7.65], color: 'red' }, { t: 'vec', a: [3.1, 7.0], b: [6.6, 5.2], color: 'red' },
          { t: 'vec', a: [11.6, 4.1], b: [12.6, 1.8], color: M }, { t: 'vec', a: [12.6, 1.25], b: [6.1, 1.25], color: B }, { t: 'vec', a: [3.1, 1.9], b: [6.6, 3.9], color: B },
        ]) },
        callouts: [
          { at: [4.9, 6.1], lines: ['Less TSH: the thyroid makes less thyroxine, so the level falls'] },
          { at: [4.9, 2.9], lines: ['More TSH: the thyroid makes more thyroxine, so the level rises'] },
        ],
        alt: 'A negative feedback loop for thyroxine. When thyroxine is too high, the pituitary releases less TSH, so the thyroid makes less thyroxine. When it is too low, the pituitary releases more TSH, so more thyroxine is made.' },
      { id: 'd-2', type: 'p', lines: ['The pituitary gland releases <b>TSH</b> (thyroid stimulating hormone), which stimulates the thyroid to make thyroxine',
        '>when thyroxine is too high, it inhibits the release of TSH, so less thyroxine is made',
        '>when thyroxine is too low, more TSH is released, so more thyroxine is made',
        'Other negative feedback systems: blood glucose (insulin and glucagon), water (ADH), body temperature'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Negative feedback</b>: a control mechanism in which a change from the normal level brings about responses that return it to normal',
        '<b>Adrenaline</b>: a hormone from the adrenal glands, released in fear or stress, that prepares the body for flight or fight',
        '<b>Thyroxine</b>: a hormone from the thyroid gland that stimulates the basal metabolic rate'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Adrenaline: name the gland, the trigger, and the effects (heart rate; oxygen and glucose to brain and muscles)',
        'In a feedback diagram, follow the arrows and say what happens at each step, then that the level returns to normal'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Describe the effects of adrenaline on the body and explain why they are useful.', scheme: 'B1 for increases heart rate. B1 for boosts delivery of oxygen and glucose to the brain and muscles. B1 for prepares the body for flight or fight (more respiration / energy for muscles).' },
      { id: 'q2', marks: 2, tex: 'Name the gland that produces adrenaline, and when it is released.', scheme: 'B1 for adrenal gland(s). B1 for in times of fear or stress.' },
      { id: 'q3', marks: 2, tex: 'Give two roles of thyroxine.', scheme: 'B1 for stimulates the basal metabolic rate. B1 for important in growth and development.' },
      { id: 'q4', marks: 4, tex: 'Explain how the level of thyroxine in the blood is controlled by negative feedback.', scheme: 'B1 for the pituitary releases TSH, which stimulates the thyroid to release thyroxine. B1 for when thyroxine is too high, (it inhibits) less TSH is released. B1 for so less thyroxine is made (level falls). B1 for when thyroxine is too low, more TSH, more thyroxine (level rises / returns to normal).' },
      { id: 'q5', marks: 1, tex: 'What is meant by negative feedback?', scheme: 'B1 for a change from the normal level triggers a response that returns it to normal.' },
      { id: 'q6', marks: 2, tex: 'Give two other examples of negative feedback in the human body.', scheme: 'B1 each, any two: blood glucose (insulin and glucagon); water balance (ADH); body temperature; menstrual cycle hormones (oestrogen / progesterone inhibiting FSH).' },
      { id: 'q7', marks: 2, tex: 'A person has an underactive thyroid. Suggest two symptoms and explain one of them.', scheme: 'B1 for two symptoms: tiredness / weight gain / feeling cold / slow growth (in children). B1 for explanation: less thyroxine, so lower metabolic rate / less respiration.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
