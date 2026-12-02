/* Lesson: Efficiency (AQA GCSE Physics 8463, 4.1.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'efficiency',
    subject: 'physics',
    title: 'Efficiency',
    spec: ['4.1.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Energy is conserved: total energy in = useful energy out + wasted energy out',
        'A decimal as a percentage: multiply by 100 (0.35 = 35%)',
        'Power is energy per second'] },

      { id: 'b-h', type: 'h', text: 'What efficiency means' },
      { id: 'b-1', type: 'p', lines: ['No device transfers all of its energy usefully: some is always dissipated',
        '<b>Efficiency</b> is the fraction of the input that ends up useful'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{efficiency} = \\frac{\\text{useful output energy transfer}}{\\text{total input energy transfer}}' },
      { id: 'b-eq2', type: 'eq', tex: '\\text{efficiency} = \\frac{\\text{useful power output}}{\\text{total power input}}' },
      { id: 'b-2', type: 'p', lines: ['It is a <b>decimal</b> from 0 to 1, or a <b>percentage</b> from 0 to 100%',
        '>it has <b>no unit</b>',
        '>it can never be more than 1, because energy cannot be created'] },
      { id: 'b-fig', type: 'fig', geo: { w: 520, h: 278, view: [0, 12, 0, 6], items: [{ t: 'poly', pts: [[0.8, 5], [6, 5], [10, 5], [10, 5.25], [10.7, 4.75], [10, 4.25], [10, 4.5], [6.6, 4.5], [6.6, 1.6], [7, 1.6], [5.4, 0.6], [3.8, 1.6], [4.2, 1.6], [4.2, 2.5], [0.8, 2.5]], color: 'green', fill: 'greenSoft' }, { t: 'text', at: [2.5, 3.75], text: 'input 100 J', color: 'ink' }, { t: 'text', at: [8.5, 5.4], text: 'useful: light 20 J', color: 'green' }, { t: 'text', at: [8.8, 1.4], text: 'wasted: heating 80 J', color: 'red' }] }, alt: 'A Sankey diagram for a lamp: 100 joules of input from the left splits into a thin arrow of 20 joules useful light going straight on and a thick arrow of 80 joules wasted by heating turning down.' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: energy', lines: ['A lamp takes in 100 J and transfers 20 J usefully as light',
        '>efficiency = $20 \\div 100 =$ <b>0.20</b>, or 20%'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: finding the useful energy', lines: ['A motor is 65% efficient and takes in 4000 J',
        '>65% = 0.65',
        '>useful energy = $0.65 \\times 4000 =$ <b>2600 J</b>',
        '>wasted = $4000 - 2600 = 1400$ J'] },
      { id: 'b-ex3', type: 'box', kind: 'example', title: 'Worked example: finding the input', lines: ['A heater’s useful power output is 1.2 kW and it is 80% efficient',
        '>input power = $1.2 \\div 0.80 =$ <b>1.5 kW</b>'] },

      { id: 'c-h', type: 'h', text: 'Increasing efficiency (Higher)' },
      { id: 'c-1', type: 'p', lines: ['Reduce the energy wasted, so more of the input is useful',
        '>friction: lubricate, use ball bearings, smooth surfaces',
        '>air resistance: a streamlined shape',
        '>heating the surroundings: thermal insulation',
        '>resistance in wires: use thicker wires or a lower current',
        'Electric heaters are unusual: the “waste” is heating, which is what is wanted, so they are nearly 100% efficient'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Efficiency = useful output energy ÷ total input energy (or with power)',
        'No unit; between 0 and 1 (0% and 100%)'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Use a decimal in calculations, not the percentage',
        'If your answer is more than 1, you have divided the wrong way up',
        '“Increase efficiency” answers need the mechanism: “oil reduces friction, so less energy is dissipated”'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Why does efficiency have no unit?', scheme: 'B1 it is a ratio of two quantities with the same unit.' },
      { id: 'q2', marks: 2, tex: 'A motor takes in 500 J and does 350 J of useful work. Calculate its efficiency.', scheme: 'M1 350 ÷ 500. A1 0.70 or 70%.' },
      { id: 'q3', marks: 2, tex: 'A kettle is 90% efficient and takes in 200 kJ. Calculate the useful energy transferred to the water.', scheme: 'M1 0.90 × 200. A1 180 kJ.' },
      { id: 'q4', marks: 2, tex: 'A television has a power input of 120 W and wastes 48 W. Calculate its efficiency.', scheme: 'M1 useful = 72 W. A1 72 ÷ 120 = 0.60 or 60%.' },
      { id: 'q5', marks: 3, tex: 'A petrol engine is 28% efficient. It transfers 42 kJ usefully. Calculate the energy supplied by the petrol, and the energy wasted.', scheme: 'M1 42 ÷ 0.28. A1 150 kJ. B1 108 kJ wasted.' },
      { id: 'q6', marks: 2, tex: 'A student calculates the efficiency of a pulley as 1.15. Explain why this must be wrong.', scheme: 'B1 it would mean more useful energy out than energy in. B1 energy cannot be created.' },
      { id: 'q7', marks: 2, tex: '(Higher) Suggest two ways to increase the efficiency of a bicycle.', scheme: 'B1 oil the chain or bearings to reduce friction. B1 a more streamlined position or frame to reduce air resistance (accept smoother tyres / pumped-up tyres).' },
      { id: 'q8', marks: 4, tex: 'A motor of input power 400 W lifts a 20 kg load by 15 m in 12 s. Calculate the efficiency. (g = 9.8 N/kg)', scheme: 'M1 useful work = 20 × 9.8 × 15 = 2940 J. M1 total input = 400 × 12 = 4800 J. M1 2940 ÷ 4800. A1 0.61 or 61%.' },
      { id: 'q9', marks: 3, tex: 'A 2.0 kW kettle is 85% efficient. How long does it take to transfer 340 kJ to the water?', scheme: 'M1 useful power = 0.85 × 2000 = 1700 W. M1 340 000 ÷ 1700. A1 200 s.' },
      { id: 'q10', marks: 3, tex: 'A lamp has an efficiency of 0.40 and is supplied with 60 J each second. Calculate the energy wasted in 10 s.', scheme: 'M1 useful 0.40 × 60 = 24 J each second. M1 wasted 36 J each second. A1 360 J.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
