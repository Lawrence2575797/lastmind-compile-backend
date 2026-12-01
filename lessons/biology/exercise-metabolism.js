/* Lesson: Exercise and metabolism (AQA GCSE Biology 8461, 4.4.2.2, 4.4.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var hr = function (t) { return t < 4 ? 70 : t < 6 ? 70 + 55 * (t - 4) / 2 : t < 16 ? 125 : t < 26 ? 70 + 55 * Math.exp(-(t - 16) / 3) : 70 + 55 * Math.exp(-10 / 3); };
  var LESSON = {
    id: 'exercise-metabolism',
    subject: 'biology',
    title: 'Exercise and metabolism',
    spec: ['4.4.2.2', '4.4.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Aerobic respiration: glucose + oxygen → carbon dioxide + water, transferring a lot of energy',
        'Anaerobic respiration in muscles: glucose → lactic acid, transferring much less energy',
        'Muscles need energy to contract'] },

      { id: 'b-h', type: 'h', text: 'The response to exercise' },
      { id: 'b-1', type: 'p', lines: ['During exercise the muscles need more energy, so they respire faster',
        '>they need more oxygen and glucose, and produce more carbon dioxide',
        'The body responds',
        '><b>heart rate</b> increases',
        '><b>breathing rate</b> and <b>breath volume</b> increase',
        '>>so more oxygenated blood reaches the muscles, and carbon dioxide is removed faster'] },
      { id: 'b-fig', type: 'fig', plot: {
        x: [0, 30], y: [50, 140], w: 500, h: 300, stepX: 5, stepY: 20, gridX: 5, gridY: 10, xLabel: 'time (min)', yLabel: 'heart rate (bpm)',
        curves: [{ fn: hr, color: G }],
        rects: [{ x0: 4, x1: 16, y0: 50, y1: 52, fill: 'navySoft', color: B }] },
        callouts: [
          { at: [10, 125], lines: ['During exercise: heart rate rises, so more oxygenated blood reaches the muscles'] },
          { at: [20, 95], lines: ['After exercise: heart rate stays high for a while', '>repaying the oxygen debt'] },
        ],
        alt: 'Heart rate against time: steady at 70 beats per minute, rising to 125 during exercise from 4 to 16 minutes, then falling gradually back towards 70.' },

      { id: 'c-h', type: 'h', text: 'Anaerobic respiration and oxygen debt' },
      { id: 'c-1', type: 'p', lines: ['If not enough oxygen reaches the muscles, they also respire <b>anaerobically</b>',
        '>glucose is incompletely oxidised, so <b>lactic acid</b> builds up',
        '>this creates an <b>oxygen debt</b>',
        'During long periods of vigorous activity, muscles become <b>fatigued</b> and stop contracting efficiently',
        '<b>Higher tier</b>',
        '>blood flowing through the muscles carries the lactic acid to the <b>liver</b>, where it is converted back into glucose',
        '><b>oxygen debt</b> is the amount of extra oxygen the body needs after exercise to react with the accumulated lactic acid and remove it from the cells',
        '>>that is why you keep breathing hard after you stop'] },

      { id: 'd-h', type: 'h', text: 'Metabolism' },
      { id: 'd-1', type: 'p', lines: ['<b>Metabolism</b> is the sum of all the reactions in a cell or in the body',
        'The energy transferred by respiration is used by cells for enzyme-controlled reactions that make new molecules',
        'Metabolism includes',
        '>converting <b>glucose</b> into <b>starch</b> (plants), <b>glycogen</b> (animals) and <b>cellulose</b> (plant cell walls)',
        '>forming <b>lipid</b> molecules from one molecule of <b>glycerol</b> and three molecules of <b>fatty acids</b>',
        '>using glucose and <b>nitrate ions</b> to form <b>amino acids</b>, which are used to make <b>proteins</b> (plants)',
        '><b>respiration</b>',
        '>breaking down excess proteins to form <b>urea</b>, for excretion'] },
      { id: 'd-2', type: 'p', lines: ['The small building blocks and the large molecules',
        '>sugars ↔ carbohydrates (starch, glycogen, cellulose)',
        '>amino acids ↔ proteins',
        '>fatty acids and glycerol ↔ lipids',
        'Digestion breaks the large molecules down; metabolism builds new ones up from the pieces'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Metabolism</b>: the sum of all the reactions in a cell or the body',
        '<b>Oxygen debt</b>: the amount of extra oxygen the body needs after exercise to react with the accumulated lactic acid and remove it from the cells',
        '<b>Muscle fatigue</b>: when muscles stop contracting efficiently, during long periods of vigorous activity'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Exercise questions: link the change to the purpose — heart rate up, so more oxygen to muscles for aerobic respiration',
        'Lactic acid is taken to the <b>liver</b> (Higher), not the kidneys',
        'A lipid is one glycerol plus <b>three</b> fatty acids'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Explain why heart rate and breathing rate increase during exercise.', scheme: 'B1 for muscles respire more / need more energy. B1 for need more oxygen (and glucose) / more carbon dioxide to remove. B1 for more (oxygenated) blood delivered to muscles / carbon dioxide removed faster.' },
      { id: 'q2', marks: 3, tex: 'Explain why muscles may respire anaerobically during vigorous exercise, and what this causes.', scheme: 'B1 for not enough oxygen reaches the muscles. B1 for lactic acid builds up (incomplete oxidation of glucose). B1 for oxygen debt / muscle fatigue / muscles stop contracting efficiently.' },
      { id: 'q3', marks: 2, tex: '(Higher) What is oxygen debt?', scheme: 'B1 for the extra oxygen needed after exercise. B1 for to react with (accumulated) lactic acid and remove it from cells.' },
      { id: 'q4', marks: 2, tex: '(Higher) Describe what happens to lactic acid after exercise.', scheme: 'B1 for carried in the blood to the liver. B1 for converted back into glucose.' },
      { id: 'q5', marks: 1, tex: 'What is meant by metabolism?', scheme: 'B1 for the sum of all the reactions in a cell or the body.' },
      { id: 'q6', marks: 4, tex: 'Give four examples of reactions that are part of metabolism.', scheme: 'B1 each, any four: glucose to starch / glycogen / cellulose; glycerol and fatty acids to lipids; glucose and nitrate ions to amino acids / proteins; respiration; breakdown of excess proteins to urea.' },
      { id: 'q7', marks: 2, tex: 'Which molecules are joined to make a lipid, and how many of each?', scheme: 'B1 for one glycerol. B1 for three fatty acids.' },
      { id: 'q8', marks: 2, tex: 'A student’s heart rate stays high for several minutes after exercise. Explain why.', scheme: 'B1 for (to repay the) oxygen debt. B1 for to supply oxygen to react with / remove lactic acid (or to carry lactic acid to the liver).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
