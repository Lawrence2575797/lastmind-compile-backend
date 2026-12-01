/* Lesson: Water and nitrogen balance: the kidneys (AQA GCSE Biology 8461, 4.5.3.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'kidneys',
    subject: 'biology',
    title: 'Water and nitrogen balance: the kidneys',
    spec: ['4.5.3.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Why water balance matters' },
      { id: 'a-1', type: 'p', lines: ['Body cells are surrounded by tissue fluid; water moves into and out of them by <b>osmosis</b>',
        '>if the fluid is too dilute, cells gain too much water and swell (and may burst)',
        '>if it is too concentrated, cells lose too much water and shrink',
        '>either way, cells do not function efficiently'] },
      { id: 'a-2', type: 'p', lines: ['How water and other substances leave the body',
        '><b>Lungs</b>: water is lost in exhaled air',
        '><b>Skin</b>: water, ions and urea are lost in sweat',
        '>>the body has <b>no control</b> over losses through the lungs or the skin',
        '><b>Kidneys</b>: excess water, ions and urea are removed in <b>urine</b>',
        '>>this is the loss the body <b>does</b> control'] },

      { id: 'b-h', type: 'h', text: 'Urea (Higher)' },
      { id: 'b-1', type: 'p', lines: ['Digesting protein gives amino acids; any that are not needed must be excreted safely',
        '>in the <b>liver</b>, excess amino acids are <b>deaminated</b> (the nitrogen-containing part removed) to form <b>ammonia</b>',
        '>ammonia is toxic, so it is immediately converted to <b>urea</b> for safe excretion',
        '>urea travels in the blood plasma to the kidneys'] },

      { id: 'c-h', type: 'h', text: 'How the kidneys make urine' },
      { id: 'c-1', type: 'p', lines: ['The kidneys produce urine in two steps',
        '>1 <b>filtration</b>: small molecules are filtered out of the blood: water, glucose, ions and urea',
        '>>large molecules (proteins) and blood cells stay in the blood',
        '>2 <b>selective reabsorption</b>: useful substances are taken back into the blood',
        '>><b>all</b> the glucose, as many ions as the body needs, and as much water as the body needs',
        'What is left (urea, excess ions, excess water) is urine, which goes to the bladder'] },
      { id: 'c-fig', type: 'fig', plot: {
        x: [0, 10], y: [0, 10], w: 480, h: 260, noTicks: true, xLabel: '', yLabel: 'amount',
        rects: [
          { x0: 0.6, x1: 1.6, y0: 0, y1: 8, fill: 'greenSoft', color: G, label: 'filtered' }, { x0: 1.6, x1: 2.6, y0: 0, y1: 0.05, fill: 'redSoft', color: 'red' },
          { x0: 3.8, x1: 4.8, y0: 0, y1: 8, fill: 'greenSoft', color: G }, { x0: 4.8, x1: 5.8, y0: 0, y1: 2.4, fill: 'redSoft', color: 'red' },
          { x0: 7.0, x1: 8.0, y0: 0, y1: 5, fill: 'greenSoft', color: G }, { x0: 8.0, x1: 9.0, y0: 0, y1: 4.6, fill: 'redSoft', color: 'red', label: 'in urine' },
        ],
        labels: [{ at: [1.6, 0.2], text: 'glucose', color: 'ink', pos: 's' }, { at: [4.8, 0.2], text: 'ions', color: 'ink', pos: 's' }, { at: [8.0, 0.2], text: 'urea', color: 'ink', pos: 's' }] },
        callouts: [
          { at: [2.1, 0.1], lines: ['All glucose is reabsorbed: none in urine'] },
          { at: [5.3, 2.4], lines: ['Some ions are reabsorbed, as many as the body needs'] },
          { at: [8.5, 4.6], lines: ['Urea is not reabsorbed (most of it is excreted)'] },
        ],
        alt: 'A bar chart comparing the amount filtered with the amount in urine. Glucose: a lot filtered, none in urine. Ions: a lot filtered, some in urine. Urea: filtered, and most of it in urine.' },

      { id: 'd-h', type: 'h', text: 'ADH (Higher)' },
      { id: 'd-1', type: 'p', lines: ['The water level in the body is controlled by the hormone <b>ADH</b> (antidiuretic hormone)',
        '>when the blood is too concentrated (too little water), the <b>pituitary gland</b> releases more ADH',
        '>ADH acts on the kidney tubules, making them more permeable to water',
        '>>more water is reabsorbed into the blood, so a small volume of concentrated urine is made',
        '>when the blood is too dilute, less ADH is released: less water is reabsorbed, and a large volume of dilute urine is made',
        'This is controlled by <b>negative feedback</b>'] },

      { id: 'e-h', type: 'h', text: 'Kidney failure' },
      { id: 'e-1', type: 'p', lines: ['People with kidney failure can be treated by <b>kidney dialysis</b> or an organ <b>transplant</b>',
        '<b>Dialysis</b>: the patient’s blood flows through a machine, separated from <b>dialysis fluid</b> by a <b>partially permeable membrane</b>',
        '>the fluid contains the same concentration of glucose and useful ions as normal blood, but <b>no urea</b>',
        '>>urea and excess ions diffuse out of the blood into the fluid, down their concentration gradients',
        '>>glucose is not lost, because there is no concentration gradient for it',
        '>sessions of 3–4 hours, several times a week; the diet must be controlled between them',
        '<b>Transplant</b>: a healthy donor kidney',
        '>benefits: a normal life without dialysis; cheaper in the long run',
        '>drawbacks: a shortage of donors; the risk of rejection, so immunosuppressant drugs are needed for life (raising the risk of infection); major surgery'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Selective reabsorption</b>: taking useful substances (all the glucose, some ions, some water) back into the blood after filtration',
        '<b>Deamination</b>: the removal of the nitrogen-containing part of an amino acid, forming ammonia, in the liver',
        '<b>ADH</b>: a hormone released by the pituitary gland that makes the kidney tubules more permeable to water'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Kidneys: “filter the blood, then selectively reabsorb useful substances”',
        'Dialysis fluid has <b>no urea</b> but the <b>normal</b> glucose and ion concentrations: explain with diffusion and concentration gradients',
        'Ureter, urethra and urea are different: spell them clearly'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Name three ways the body loses water, and say which one the body controls.', scheme: 'B1 for (exhaled air from) the lungs. B1 for sweat from the skin. B1 for urine from the kidneys, which is the one controlled.' },
      { id: 'q2', marks: 2, tex: 'Explain why it is important to control the water content of the body.', scheme: 'B1 for (otherwise) cells gain or lose too much water by osmosis. B1 for so they do not function efficiently / swell and burst or shrink.' },
      { id: 'q3', marks: 3, tex: 'Describe how the kidneys produce urine.', scheme: 'B1 for (the blood is) filtered. B1 for useful substances are selectively reabsorbed. B1 for named: all glucose, some ions, some / as much water as needed (urea, excess ions and water remain as urine).' },
      { id: 'q4', marks: 3, tex: '(Higher) Explain how urea is formed in the body.', scheme: 'B1 for excess amino acids (from protein digestion). B1 for deaminated in the liver to form ammonia. B1 for ammonia (is toxic and) is converted to urea.' },
      { id: 'q5', marks: 4, tex: '(Higher) Explain how ADH reduces water loss when the blood is too concentrated.', scheme: 'B1 for the pituitary gland releases (more) ADH. B1 for ADH makes the kidney tubules more permeable to water. B1 for more water reabsorbed into the blood. B1 for (smaller volume of) more concentrated urine / negative feedback returns concentration to normal.' },
      { id: 'q6', marks: 4, tex: 'Explain how dialysis removes urea from the blood without removing glucose.', scheme: 'B1 for blood separated from dialysis fluid by a partially permeable membrane. B1 for the fluid contains no urea, so urea diffuses out (down its concentration gradient). B1 for the fluid has the same glucose concentration as normal blood. B1 for so there is no concentration gradient / no net diffusion of glucose.' },
      { id: 'q7', marks: 6, tex: 'Evaluate the treatment of kidney failure by dialysis and by kidney transplant.', scheme: 'Levels marked. Level 3 (5–6): advantages and disadvantages of both, with a justified conclusion. Level 2 (3–4): points on both, some evaluation. Level 1 (1–2): simple points. Indicative content: dialysis — available without a donor; no rejection; but several sessions a week of several hours; restricted diet; expensive over time; risk of infection / blood clots. Transplant — normal life, no machine, cheaper long term; but donor shortage, waiting list; rejection risk; immunosuppressants for life and infection risk; surgery risk; kidney may only last a number of years.' },
      { id: 'q8', marks: 2, tex: 'A table shows that glucose is filtered from the blood but none is found in urine. Explain this.', scheme: 'B1 for (all) glucose is reabsorbed. B1 for (selective reabsorption) because it is useful / needed for respiration.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
