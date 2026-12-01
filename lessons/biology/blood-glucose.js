/* Lesson: Hormones and blood glucose (AQA GCSE Biology 8461, 4.5.3.1, 4.5.3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var box = function (x, y, w, t, col) { return [{ t: 'rect', x0: x, y0: y, x1: x + w, y1: y + 1.3, fill: col === G ? 'greenSoft' : col === B ? 'navySoft' : 'redSoft', color: col, round: 10 }, { t: 'text', at: [x + w / 2, y + 0.65], text: t, color: col, small: true }]; };
  var normal = function (t) { return t < 1 ? 5 : 5 + 2.6 * (t - 1) * Math.exp(-(t - 1) / 0.6) * 1.8; };
  var diabetic = function (t) { return t < 1 ? 7 : 7 + 6 * (1 - Math.exp(-(t - 1) / 0.8)) * Math.exp(-(t - 1) / 6); };
  var LESSON = {
    id: 'blood-glucose',
    subject: 'biology',
    title: 'Hormones and blood glucose',
    spec: ['4.5.3.1', '4.5.3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The endocrine system' },
      { id: 'a-1', type: 'p', lines: ['The <b>endocrine system</b> is made of <b>glands</b> that secrete chemicals called <b>hormones</b> directly into the <b>bloodstream</b>',
        '>the blood carries each hormone to a <b>target organ</b>, where it produces an effect',
        'Compared with the nervous system, the effects of hormones are <b>slower</b> but act for <b>longer</b>',
        'The <b>pituitary gland</b> in the brain is a “master gland”',
        '>it secretes several hormones in response to body conditions; some act on other glands, stimulating them to release their own hormones'] },
      { id: 'a-2', type: 'p', lines: ['The glands to know, and where they are',
        '><b>pituitary gland</b>: at the base of the brain',
        '><b>thyroid</b>: in the neck',
        '><b>adrenal glands</b>: on top of the kidneys',
        '><b>pancreas</b>: behind the stomach',
        '><b>ovaries</b> (female) and <b>testes</b> (male)'] },

      { id: 'b-h', type: 'h', text: 'Controlling blood glucose' },
      { id: 'b-1', type: 'p', lines: ['Blood glucose concentration is monitored and controlled by the <b>pancreas</b>',
        'If blood glucose is <b>too high</b> (e.g. after a meal)',
        '>the pancreas produces the hormone <b>insulin</b>',
        '>insulin causes glucose to move from the blood into the cells',
        '>in liver and muscle cells, excess glucose is converted to <b>glycogen</b> for storage',
        '>>so blood glucose falls back to normal'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 260, view: [0, 18, 0, 8.4],
        items: [].concat(box(6.6, 3.6, 4.8, 'normal blood glucose', G), box(12.6, 6.4, 5.0, 'glucose too high', 'red'), box(12.6, 0.8, 5.0, 'glucose too low', B), box(0.4, 6.4, 5.4, 'pancreas: insulin', 'red'), box(0.4, 0.8, 5.4, 'pancreas: glucagon', B), [
          { t: 'vec', a: [11.4, 4.6], b: [12.6, 6.6], color: M }, { t: 'vec', a: [12.6, 7.05], b: [5.9, 7.05], color: 'red' }, { t: 'vec', a: [3.1, 6.4], b: [6.8, 4.9], color: 'red' },
          { t: 'vec', a: [11.4, 3.8], b: [12.6, 1.8], color: M }, { t: 'vec', a: [12.6, 1.45], b: [5.9, 1.45], color: B }, { t: 'vec', a: [3.1, 2.1], b: [6.8, 3.6], color: B },
        ]) },
        callouts: [
          { at: [4.6, 5.6], lines: ['Insulin: glucose moves into cells; excess stored as glycogen in liver and muscles'] },
          { at: [4.6, 2.9], lines: ['Glucagon (Higher): glycogen converted to glucose, released into the blood'] },
        ],
        alt: 'A negative feedback loop. When blood glucose is too high, the pancreas releases insulin, which brings it down to normal. When it is too low, the pancreas releases glucagon, which brings it back up.' },
      { id: 'b-2', type: 'p', lines: ['<b>Higher tier</b>',
        '>if blood glucose is <b>too low</b>, the pancreas produces the hormone <b>glucagon</b>',
        '>glucagon causes glycogen to be converted into glucose and released into the blood',
        '>insulin and glucagon interact in a <b>negative feedback</b> cycle: a rise triggers insulin, which lowers it; a fall triggers glucagon, which raises it',
        'Glucagon (the hormone) and glycogen (the store) are different words: spell them carefully'] },

      { id: 'c-h', type: 'h', text: 'Diabetes' },
      { id: 'c-1', type: 'p', lines: ['<b>Type 1 diabetes</b>: the pancreas fails to produce sufficient insulin',
        '>blood glucose levels rise uncontrollably',
        '>treated with <b>insulin injections</b> (and a controlled diet)',
        '<b>Type 2 diabetes</b>: the body cells no longer respond to the insulin produced by the pancreas',
        '>treated with a <b>carbohydrate-controlled diet</b> and an <b>exercise</b> regime (and sometimes drugs)',
        '>obesity is a <b>risk factor</b> for Type 2 diabetes',
        'The rise in obesity has been matched by a rise in Type 2 diabetes',
        '>recommendations (healthier school meals, sugar taxes, food labelling) raise social and ethical issues: personal choice versus public cost'] },
      { id: 'c-fig', type: 'fig', plot: {
        x: [0, 6], y: [3, 14], w: 500, h: 290, stepX: 1, stepY: 2, gridX: 1, gridY: 1, xLabel: 'time after glucose drink (h)', yLabel: 'glucose (mmol/l)',
        curves: [{ fn: normal, color: G }, { fn: diabetic, color: 'red' }],
        labels: [{ at: [4.4, 6.2], text: 'without diabetes', color: G, pos: 'e' }, { at: [3.6, 12.6], text: 'Type 1 diabetes', color: 'red', pos: 'e' }] },
        callouts: [
          { at: [1.7, 7.3], lines: ['Insulin is released, so glucose falls back quickly'] },
          { at: [2.6, 12.0], lines: ['Little insulin: glucose stays high for hours'] },
        ],
        alt: 'Blood glucose after a glucose drink. Without diabetes it rises a little and returns to normal within about two hours. With Type 1 diabetes it starts higher, rises much more, and stays high.' },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Hormone</b>: a chemical secreted by a gland directly into the bloodstream and carried to a target organ, where it produces an effect',
        '<b>Insulin</b>: a hormone from the pancreas that causes glucose to move from the blood into cells',
        '<b>Glycogen</b>: the storage form of glucose in liver and muscle cells',
        '<b>Type 1 diabetes</b>: the pancreas fails to produce sufficient insulin',
        '<b>Type 2 diabetes</b>: the body cells no longer respond to insulin'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Insulin does not “turn glucose into glycogen” in the blood: it makes glucose move into cells, where it is stored as glycogen',
        'Compare the diabetes types on cause <b>and</b> treatment',
        'Glucagon is Higher tier only'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Compare the way hormones and nerves carry messages around the body.', scheme: 'B1 for hormones are chemicals carried in the blood, nerves carry electrical impulses. B1 for hormones are slower. B1 for hormone effects last longer.' },
      { id: 'q2', marks: 3, tex: 'Name the glands that produce: insulin; thyroxine; adrenaline.', scheme: 'B1 for pancreas. B1 for thyroid. B1 for adrenal glands.' },
      { id: 'q3', marks: 2, tex: 'Why is the pituitary gland called a “master gland”?', scheme: 'B1 for it secretes several hormones (in response to body conditions). B1 for that act on other glands to stimulate them to release hormones.' },
      { id: 'q4', marks: 4, tex: 'Explain how blood glucose concentration is lowered after a meal.', scheme: 'B1 for the pancreas detects the rise in blood glucose. B1 for releases insulin (into the blood). B1 for insulin causes glucose to move from the blood into cells. B1 for (in liver and muscle cells) excess glucose converted to glycogen for storage.' },
      { id: 'q5', marks: 3, tex: '(Higher) Explain how blood glucose concentration is raised when it falls too low.', scheme: 'B1 for the pancreas releases glucagon. B1 for glucagon causes glycogen to be converted to glucose. B1 for (glucose) released into the blood.' },
      { id: 'q6', marks: 4, tex: 'Compare Type 1 and Type 2 diabetes, including how each is treated.', scheme: 'B1 for Type 1: pancreas does not produce enough insulin. B1 for Type 1 treated with insulin injections. B1 for Type 2: cells no longer respond to insulin. B1 for Type 2 treated with a carbohydrate-controlled diet and exercise.' },
      { id: 'q7', marks: 2, tex: 'A graph shows blood glucose after a glucose drink in two people. One stays high for several hours. Explain this.', scheme: 'B1 for this person has diabetes (Type 1) / produces little insulin (or cells do not respond). B1 for so glucose is not moved into cells / not stored as glycogen.' },
      { id: 'q8', marks: 1, tex: 'Name a risk factor for Type 2 diabetes.', scheme: 'B1 for obesity (accept lack of exercise / poor diet).' },
      { id: 'q9', marks: 2, tex: '(Higher) Explain how insulin and glucagon work together in negative feedback.', scheme: 'B1 for a rise in glucose triggers insulin, which lowers it. B1 for a fall triggers glucagon, which raises it (so glucose is kept near a set level).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
