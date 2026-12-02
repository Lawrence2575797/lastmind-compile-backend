/* Lesson: Electrical power and energy (AQA GCSE Physics 8463, 4.2.4.1, 4.2.4.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'electrical-power',
    subject: 'physics',
    title: 'Electrical power and energy',
    spec: ['4.2.4.1', '4.2.4.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Power = energy ÷ time, in watts; 1 kW = 1000 W',
        '$Q = I t$ and $V = I R$',
        'Potential difference is the energy transferred for each coulomb'] },

      { id: 'b-h', type: 'h', text: 'Power in a circuit' },
      { id: 'b-1', type: 'p', lines: ['Each coulomb transfers $V$ joules; $I$ coulombs pass each second; so $V \\times I$ joules each second'] },
      { id: 'b-eq', type: 'eq', tex: 'P = V I' },
      { id: 'b-2', type: 'p', lines: ['Put $V = I R$ in: $P = (I R) \\times I$'] },
      { id: 'b-eq2', type: 'eq', tex: 'P = I^2 R' },
      { id: 'b-3', type: 'p', lines: ['$P$ in watts, $V$ in volts, $I$ in amperes, $R$ in ohms',
        '>$P = I^2 R$ is useful for the heating in a wire: double the current, <b>four</b> times the power wasted'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A 2.3 kW heater works at 230 V',
        '>$I = P \\div V = 2300 \\div 230 =$ <b>10 A</b>',
        '>fuse: 13 A (the next above 10 A)'] },
      { id: 'b-ex2', type: 'box', kind: 'example', title: 'Worked example: resistance', lines: ['A 0.50 A current flows in a 60 Ω resistor',
        '>$P = 0.50^2 \\times 60 = 0.25 \\times 60 =$ <b>15 W</b>'] },

      { id: 'c-h', type: 'h', text: 'Energy transferred' },
      { id: 'c-1', type: 'p', lines: ['Everyday appliances bring about energy transfers; how much depends on <b>how long</b> they are on and their <b>power</b>'] },
      { id: 'c-eq', type: 'eq', tex: 'E = P t \\qquad E = Q V' },
      { id: 'c-2', type: 'p', lines: ['The second: $Q$ coulombs, each transferring $V$ joules'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: charge', lines: ['A battery of p.d. 12 V moves 500 C round a circuit',
        '>$E = 500 \\times 12 =$ <b>6000 J</b>'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Worked example: several steps', lines: ['A 2.0 kW kettle on 230 V is on for 2.5 minutes',
        '>$E = 2000 \\times 150 = 300\\,000$ J',
        '>charge: $Q = E \\div V = 300\\,000 \\div 230 =$ <b>1300 C</b> (2 s.f.)'] },

      { id: 'd-h', type: 'h', text: 'What appliances transfer' },
      { id: 'd-1', type: 'p', lines: ['Motors: energy transferred electrically to the <b>kinetic</b> store of the moving part',
        'Heaters: to the <b>thermal</b> store of the water, air or food',
        'Domestic appliances use the a.c. mains or batteries',
        '>e.g. hand-held fan: chemical store of the battery → electrically → kinetic store of the blades, and thermal store of the surroundings',
        'Power ratings show how fast energy is transferred: a 60 W lamp transfers 60 J each second'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['$P = V I$, $P = I^2 R$, $E = P t$, $E = Q V$',
        'Power rating: the energy transferred each second when the appliance runs at its rated p.d.'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Choose the equation that contains what you have and what you want',
        'Square only the <b>current</b> in $I^2 R$',
        'Change kW to W and minutes to seconds before using $E = P t$'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'A lamp works at 12 V and carries 3.0 A. Calculate its power.', scheme: 'M1 12 × 3.0. A1 36 W.' },
      { id: 'q2', marks: 2, tex: 'A 1.15 kW hairdryer works on 230 V. Calculate the current.', scheme: 'M1 1150 ÷ 230. A1 5.0 A.' },
      { id: 'q3', marks: 2, tex: 'Calculate the power transferred in a 25 Ω resistor carrying 2.0 A.', scheme: 'M1 2.0² × 25. A1 100 W.' },
      { id: 'q4', marks: 1, tex: 'A heater’s normal current is 9.6 A. Which fuse should it have: 3 A, 5 A or 13 A?', scheme: 'B1 13 A.' },
      { id: 'q5', marks: 3, tex: 'A 60 W lamp is on for 2.5 hours. Calculate the energy transferred.', scheme: 'B1 t = 9000 s. M1 60 × 9000. A1 540 000 J (540 kJ).' },
      { id: 'q6', marks: 2, tex: '300 C of charge flows through a component with 9.0 V across it. Calculate the energy transferred.', scheme: 'M1 300 × 9.0. A1 2700 J.' },
      { id: 'q7', marks: 3, tex: 'A motor with p.d. 24 V transfers 3600 J in 50 s. Calculate the current.', scheme: 'M1 P = 3600 ÷ 50 = 72 W. M1 72 ÷ 24. A1 3.0 A.' },
      { id: 'q8', marks: 2, tex: 'The current in a cable is doubled. Explain what happens to the power wasted by heating the cable.', scheme: 'B1 it becomes four times bigger. B1 because P = I²R, and the current is squared.' },
      { id: 'q9', marks: 4, tex: 'An electric kettle takes 12 A from a 230 V supply. It heats 1.5 kg of water from 20 °C to 100 °C. Ignoring energy wasted, calculate the time taken. (c of water = 4200 J/kg °C)', scheme: 'M1 P = 230 × 12 = 2760 W. M1 E = 1.5 × 4200 × 80 = 504 000 J. M1 504 000 ÷ 2760. A1 183 s (accept 180 s).' },
      { id: 'q10', marks: 3, tex: 'A 2.3 kW kettle is connected to the 230 V mains. Calculate its resistance.', scheme: 'M1 current = 2300 ÷ 230 = 10 A. M1 230 ÷ 10. A1 23 Ω.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
