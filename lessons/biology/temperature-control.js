/* Lesson: Controlling body temperature (AQA GCSE Biology 8461, 4.5.2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'temperature-control',
    subject: 'biology',
    title: 'Controlling body temperature',
    spec: ['4.5.2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Body temperature is kept at about <b>37 °C</b>, the optimum for the body’s enzymes',
        '>too hot, and enzymes are denatured; too cold, and reactions are too slow',
        'Energy transfers from a warmer object to a cooler one: from the blood, to the skin, to the air',
        'Evaporation of a liquid takes energy from the surface it evaporates from'] },

      { id: 'b-h', type: 'h', text: 'The control centre' },
      { id: 'b-1', type: 'p', lines: ['Body temperature is monitored and controlled by the <b>thermoregulatory centre</b> in the brain',
        '>it contains <b>receptors</b> sensitive to the temperature of the <b>blood</b>',
        '><b>temperature receptors in the skin</b> send nerve impulses to it as well',
        'It responds by sending impulses to effectors: blood vessels in the skin, sweat glands and muscles'] },

      { id: 'c-h', type: 'h', text: 'Too hot' },
      { id: 'c-fig', type: 'fig', geos: [
        { w: 260, h: 200, view: [0, 8, 0, 6], items: [
          { t: 'rect', x0: 0.2, y0: 4.2, x1: 7.8, y1: 4.5, fill: 'mutedSoft', color: M }, { t: 'text', at: [4, 5.4], text: 'skin surface', color: M, small: true },
          { t: 'rect', x0: 1, y0: 2.8, x1: 7, y1: 3.8, fill: 'redSoft', color: 'red', w: 2, round: 20 },
          { t: 'vec', a: [2.5, 4.6], b: [2.5, 5.8], color: 'red' }, { t: 'vec', a: [4, 4.6], b: [4, 5.8], color: 'red' }, { t: 'vec', a: [5.5, 4.6], b: [5.5, 5.8], color: 'red' },
          { t: 'text', at: [4, 1.6], text: 'vasodilation', color: 'red' },
          { t: 'text', at: [4, 0.6], text: 'wide vessels near the surface', color: M, small: true } ] },
        { w: 260, h: 200, view: [0, 8, 0, 6], items: [
          { t: 'rect', x0: 0.2, y0: 4.2, x1: 7.8, y1: 4.5, fill: 'mutedSoft', color: M }, { t: 'text', at: [4, 5.4], text: 'skin surface', color: M, small: true },
          { t: 'rect', x0: 2.5, y0: 3.15, x1: 5.5, y1: 3.45, fill: 'redSoft', color: 'red', w: 1.4, round: 20 },
          { t: 'text', at: [4, 1.6], text: 'vasoconstriction', color: B },
          { t: 'text', at: [4, 0.6], text: 'narrow vessels, less blood near the surface', color: M, small: true } ] },
      ], alt: 'Left: vasodilation, with wide blood vessels near the skin surface and energy transferred out. Right: vasoconstriction, with narrowed vessels and little blood near the surface.' },
      { id: 'c-1', type: 'p', lines: ['If body temperature is too high',
        '>blood vessels supplying the skin capillaries <b>dilate</b> (widen): <b>vasodilation</b>',
        '>>more blood flows near the skin surface, so more energy is transferred from the blood to the environment',
        '>sweat glands produce more <b>sweat</b>',
        '>>the water in sweat evaporates, transferring energy from the skin'] },

      { id: 'd-h', type: 'h', text: 'Too cold' },
      { id: 'd-1', type: 'p', lines: ['If body temperature is too low',
        '>blood vessels supplying the skin capillaries <b>constrict</b> (narrow): <b>vasoconstriction</b>',
        '>>less blood flows near the surface, so less energy is transferred to the environment',
        '>sweating <b>stops</b>',
        '>skeletal muscles contract rapidly: <b>shivering</b>',
        '>>the muscles respire faster, and respiration transfers energy that warms the body'] },
      { id: 'd-2', type: 'p', lines: ['<b>Higher tier</b>: apply these to a context',
        '>a runner on a hot day: vasodilation and heavy sweating; drinking water replaces what is lost',
        '>a swimmer in cold water: vasoconstriction and shivering; skin looks pale because less blood is near the surface',
        'This is <b>negative feedback</b>: a change away from 37 °C triggers responses that bring it back'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Vasodilation</b>: the widening of blood vessels supplying the skin capillaries, so more blood flows near the skin surface',
        '<b>Vasoconstriction</b>: the narrowing of blood vessels supplying the skin capillaries, so less blood flows near the skin surface',
        '<b>Thermoregulatory centre</b>: the part of the brain that monitors and controls body temperature'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Blood vessels widen or narrow; they do not “move” closer to or further from the skin',
        'Sweat cools by <b>evaporating</b>: say so',
        'Shivering warms because muscle <b>respiration</b> transfers energy'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Where is body temperature monitored, and what does the control centre detect?', scheme: 'B1 for the thermoregulatory centre in the brain. B1 for (receptors sensitive to) the temperature of the blood (also impulses from skin temperature receptors).' },
      { id: 'q2', marks: 4, tex: 'Explain how the body responds when its temperature rises too high.', scheme: 'B1 for vasodilation / blood vessels supplying skin capillaries widen. B1 for more blood near the skin surface so more energy transferred to the environment. B1 for sweat glands produce more sweat. B1 for water in sweat evaporates, transferring energy from the skin.' },
      { id: 'q3', marks: 4, tex: 'Explain how the body responds when its temperature falls too low.', scheme: 'B1 for vasoconstriction / vessels narrow, so less blood near the surface. B1 for less energy transferred to the environment. B1 for sweating stops. B1 for shivering: muscles contract, respiration transfers energy (warming the body).' },
      { id: 'q4', marks: 2, tex: 'Explain why it is important to keep body temperature at about 37 °C.', scheme: 'B1 for it is the optimum temperature for enzymes. B1 for too high denatures enzymes / too low slows reactions.' },
      { id: 'q5', marks: 3, tex: '(Higher) A swimmer in cold water looks pale and is shivering. Explain both observations.', scheme: 'B1 for vasoconstriction / less blood flowing near the skin, so pale. B1 for (reduces) energy transferred to the water. B1 for shivering: muscle contractions increase respiration, transferring energy to warm the body.' },
      { id: 'q6', marks: 2, tex: 'Explain why a person sweats more on a humid day, but feels hotter.', scheme: 'B1 for sweat evaporates more slowly in humid air (less evaporation). B1 for so less energy is transferred from the skin / cooling is less effective (body keeps producing sweat).' },
      { id: 'q7', marks: 1, tex: 'What is vasodilation?', scheme: 'B1 for the widening of blood vessels (supplying the skin capillaries).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
