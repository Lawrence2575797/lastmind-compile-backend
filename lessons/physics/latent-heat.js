/* Lesson: Specific latent heat (AQA GCSE Physics 8463, 4.3.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'latent-heat',
    subject: 'physics',
    title: 'Specific latent heat',
    spec: ['4.3.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Changing state needs energy though the temperature does not change',
        'Internal energy = kinetic + potential energy of the particles',
        'Standard form: $334\\,000 = 3.34 \\times 10^5$'] },

      { id: 'b-h', type: 'h', text: 'Latent heat' },
      { id: 'b-1', type: 'p', lines: ['<b>Latent</b> means hidden: the energy does not show as a temperature rise',
        '<b>Specific latent heat</b> $L$: the energy needed to change the state of <b>1 kg</b> of a substance with <b>no change in temperature</b>',
        '>unit: J/kg'] },
      { id: 'b-eq', type: 'eq', tex: 'E = m L' },
      { id: 'b-2', type: 'p', lines: ['Two values for each substance',
        '><b>specific latent heat of fusion</b>: solid ⇌ liquid',
        '><b>specific latent heat of vaporisation</b>: liquid ⇌ gas',
        'For water: fusion 334 000 J/kg; vaporisation 2 260 000 J/kg',
        'Vaporisation needs much more: the particles must be <b>completely separated</b>, not just loosened',
        'The same energy is <b>released</b> in the reverse direction',
        '>steam condensing on skin gives out its latent heat too, so it burns more than boiling water'] },
      { id: 'b-fig', type: 'fig', plot: { w: 480, h: 270, x: [0, 9], y: [0, 2500], stepX: 20, stepY: 500, gridX: 9, gridY: 500, xLabel: ' ', yLabel: 'energy (kJ)', rects: [{ x0: 0.8, x1: 2.6, y0: 0, y1: 334, label: 'melting: 334', fill: 'navySoft', color: 'navy' }, { x0: 3.6, x1: 5.4, y0: 0, y1: 420, label: 'warming: 420', fill: 'greenSoft', color: 'green' }, { x0: 6.4, x1: 8.2, y0: 0, y1: 2260, label: 'boiling: 2260', fill: 'redSoft', color: 'red' }] }, alt: 'Energy needed for 1 kilogram of ice at 0 degrees to become steam at 100 degrees: melting 334 kilojoules, warming the water 420 kilojoules, boiling 2260 kilojoules, drawn as bars.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: one step', lines: ['Energy to boil away 0.20 kg of water already at 100 °C',
        '>$E = 0.20 \\times 2\\,260\\,000 =$ <b>452 000 J</b>'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: several steps', lines: ['0.10 kg of ice at 0 °C becomes water at 30 °C',
        '>melt: $0.10 \\times 334\\,000 = 33\\,400$ J',
        '>warm: $0.10 \\times 4200 \\times 30 = 12\\,600$ J',
        '>total: <b>46 000 J</b>'] },

      { id: 'c-h', type: 'h', text: 'Measuring the latent heat of fusion of ice' },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Method', lines: ['Put an immersion heater in a funnel of crushed ice, above a beaker on a balance; have a second funnel of ice without a heater',
        'Wait for the ice to reach 0 °C and drip steadily',
        'Switch on the heater with a joulemeter, for a measured time, e.g. 5 minutes; record the mass of water collected from each funnel',
        'Subtract: the extra mass melted by the heater = mass with heater − mass without heater',
        '$L$ = joulemeter energy ÷ extra mass; repeat and take a mean'] },
      { id: 'c-why', type: 'box', kind: 'practical', title: 'Why each step is done', lines: ['The second funnel is a <b>control</b>: some ice melts because the room is warm, and this must not be counted as melted by the heater'] },
      { id: 'c-safe', type: 'box', kind: 'practical', title: 'Hazards and safety', lines: ['Electricity near water → keep mains leads dry, low voltage heater, dry hands',
        'Heater gets hot → do not switch on outside the ice; wipe up spills'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Specific latent heat</b>: the energy needed to change the state of 1 kg of a substance with no change in temperature',
        '$E = m L$; fusion = melting/freezing, vaporisation = boiling/condensing'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Flat part of the graph → use $mL$; sloping part → use $mc\\Delta\\theta$',
        'Definition: 1 kg, change of state, <b>no change in temperature</b>'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Define specific latent heat of vaporisation.', scheme: 'B1 the energy needed to change 1 kg of a substance from liquid to gas. B1 with no change in temperature.' },
      { id: 'q2', marks: 2, tex: 'Calculate the energy needed to melt 0.40 kg of ice at 0 °C. (L = 334 000 J/kg)', scheme: 'M1 0.40 × 334 000. A1 133 600 J.' },
      { id: 'q3', marks: 3, tex: '180 800 J boils away a mass of water at 100 °C. Calculate the mass. (L = 2 260 000 J/kg)', scheme: 'M1 180 800 ÷ 2 260 000. A1 0.080 kg. B1 80 g.' },
      { id: 'q4', marks: 2, tex: 'Explain why steam at 100 °C causes a worse burn than water at 100 °C.', scheme: 'B1 steam condenses on the skin. B1 releasing its latent heat as well as the energy from cooling.' },
      { id: 'q5', marks: 2, tex: 'Explain why the specific latent heat of vaporisation is much greater than that of fusion.', scheme: 'B1 in vaporisation the particles are completely separated / all forces overcome. B1 in fusion the forces are only weakened, so less energy is needed.' },
      { id: 'q6', marks: 1, tex: 'What is the unit of specific latent heat?', scheme: 'B1 J/kg.' },
      { id: 'q7', marks: 4, tex: 'How much energy is needed to change 0.50 kg of ice at 0 °C into water at 20 °C? (L = 334 000 J/kg, c = 4200 J/kg °C)', scheme: 'M1 0.50 × 334 000 = 167 000 J. M1 0.50 × 4200 × 20 = 42 000 J. M1 add. A1 209 000 J.' },
      { id: 'q8', marks: 3, tex: 'A 100 W heater melts 0.090 kg of ice in 5 minutes. Calculate the specific latent heat of fusion found.', scheme: 'M1 E = 100 × 300 = 30 000 J. M1 ÷ 0.090. A1 333 000 J/kg.' },
      { id: 'q9', marks: 3, tex: 'A heater melts ice in a funnel. A second funnel of ice is used without a heater. Explain the purpose of the second funnel and how it changes the calculation.', scheme: 'B1 some ice melts because of the warmer room. B1 the second funnel measures this mass. B1 it is subtracted from the mass melted in the first funnel.' },
      { id: 'q10', marks: 3, tex: 'A 2000 W kettle boils water for 113 s. Calculate the mass of water turned to steam, assuming no losses. Specific latent heat of vaporisation = 2 260 000 J/kg.', scheme: 'M1 2000 × 113 = 226 000 J. M1 226 000 ÷ 2 260 000. A1 0.10 kg.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
