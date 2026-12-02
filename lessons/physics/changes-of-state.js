/* Lesson: Internal energy and changes of state (AQA GCSE Physics 8463, 4.3.1.2, 4.3.2.1, 4.3.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'changes-of-state',
    subject: 'physics',
    title: 'Internal energy and changes of state',
    spec: ['4.3.1.2', '4.3.2.1', '4.3.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Solid, liquid and gas: how the particles are arranged and move',
        'Kinetic energy: moving particles have it; faster means more',
        'Potential energy of particles: to do with the forces and spacing between them',
        'Specific heat capacity: $\\Delta E = m c \\Delta\\theta$'] },

      { id: 'b-h', type: 'h', text: 'Internal energy' },
      { id: 'b-1', type: 'p', lines: ['Energy is stored inside a system by its particles: <b>internal energy</b>'] },
      { id: 'b-eq', type: 'eq', tex: '\\text{internal energy} = \\text{total kinetic energy} + \\text{total potential energy of all the particles}' },
      { id: 'b-2', type: 'p', lines: ['Heating changes the internal energy by increasing the energy of the particles. It does <b>one</b> of two things',
        '><b>raises the temperature</b>: the particles move faster (kinetic energy up)',
        '><b>changes the state</b>: the particles move further apart or break free (potential energy up, temperature constant)',
        'How much the temperature rises depends on the <b>mass</b>, the <b>type of material</b> and the <b>energy</b> put in'] },

      { id: 'c-h', type: 'h', text: 'Changes of state' },
      { id: 'c-fig', type: 'fig', geo: { w: 540, h: 288, view: [0, 12, 0, 6], items: [{ t: 'rect', x0: 0.6, y0: 2.3, x1: 3, y1: 3.7, fill: 'greenSoft', color: 'green', round: 6 }, { t: 'text', at: [1.8, 3], text: 'solid', color: 'ink' }, { t: 'rect', x0: 4.8, y0: 2.3, x1: 7.2, y1: 3.7, fill: 'navySoft', color: 'navy', round: 6 }, { t: 'text', at: [6, 3], text: 'liquid', color: 'ink' }, { t: 'rect', x0: 9, y0: 2.3, x1: 11.4, y1: 3.7, fill: 'redSoft', color: 'red', round: 6 }, { t: 'text', at: [10.2, 3], text: 'gas', color: 'ink' }, { t: 'seg', a: [3.05, 3.3], b: [4.75, 3.3], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [4.75, 2.7], b: [3.05, 2.7], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [7.25, 3.3], b: [8.95, 3.3], color: 'ink', arrow: true, w: 2.4 }, { t: 'seg', a: [8.95, 2.7], b: [7.25, 2.7], color: 'ink', arrow: true, w: 2.4 }, { t: 'text', at: [3.9, 3.7], text: 'melting', color: 'ink' }, { t: 'text', at: [3.9, 2.3], text: 'freezing', color: 'ink' }, { t: 'text', at: [8.1, 3.7], text: 'boiling', color: 'ink' }, { t: 'text', at: [8.1, 2.3], text: 'condensing', color: 'ink' }, { t: 'poly', pts: [[1.8, 3.75], [1.8, 5.1], [10.2, 5.1]], color: 'ink', open: true, w: 2.4 }, { t: 'seg', a: [10.2, 5.1], b: [10.2, 3.78], color: 'ink', arrow: true, w: 2.4 }, { t: 'text', at: [6, 5.5], text: 'sublimating (solid straight to gas)', color: 'ink' }, { t: 'seg', a: [1.8, 0.8], b: [10.2, 0.8], color: 'red', dash: true, w: 1.6, arrow: true }, { t: 'text', at: [6, 0.4], text: 'energy put in: particles gain energy', color: 'red' }] }, alt: 'Solid, liquid and gas boxes joined by arrows: melting and freezing between solid and liquid; boiling or evaporating and condensing between liquid and gas; sublimating between solid and gas.' },
      { id: 'c-1', type: 'p', lines: ['Changes of state are <b>physical</b>, not chemical',
        '>the substance <b>recovers its original properties</b> if the change is reversed',
        '>no new substance is made',
        '><b>mass is conserved</b>: the number of particles does not change'] },
      { id: 'c-2', type: 'p', lines: ['Melting: energy weakens the forces holding the particles in fixed positions',
        'Boiling: energy separates the particles completely',
        'Evaporation happens at any temperature: the fastest particles escape from the surface, so what is left is cooler'] },

      { id: 'd-h', type: 'h', text: 'Heating graphs' },
      { id: 'd-fig', type: 'fig', plot: { w: 500, h: 300, x: [0, 20], y: [-30, 140], stepX: 5, stepY: 20, gridX: 5, gridY: 20, xLabel: 'time (min)', yLabel: 'temperature (°C)', polylines: [{ pts: [[0, -20], [2, 0], [5, 0], [10, 100], [16, 100], [18, 130]], color: 'red' }], labels: [{ at: [3.4, 8], text: 'melting', color: 'navy', pos: 'n' }, { at: [13, 104], text: 'boiling', color: 'navy', pos: 'n' }, { at: [7.8, 48], text: 'water', color: 'ink', pos: 'e' }, { at: [1.2, -16], text: 'ice', color: 'ink', pos: 'e' }] }, alt: 'Temperature against time for heating ice: rising, flat at 0 degrees while melting, rising as water, flat at 100 degrees while boiling, rising as steam.' },
      { id: 'd-1', type: 'p', lines: ['<b>Sloping</b> parts: temperature rising, particles’ kinetic energy increasing',
        '<b>Flat</b> parts: changing state, energy breaks forces, potential energy increasing, temperature constant',
        'The slope is steeper when the specific heat capacity is smaller (ice and steam warm faster than water)'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['2.0 kg of water is heated with 210 000 J (c = 4200 J/kg °C)',
        '>$\\Delta\\theta = 210\\,000 \\div (2.0 \\times 4200) =$ <b>25 °C</b>'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Internal energy</b>: the total kinetic and potential energy of all the particles in a system',
        '<b>Physical change</b>: no new substance; reversible'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Temperature stays constant” needs the reason: energy changes the state, increasing potential energy, not kinetic',
        'Mass is conserved in a change of state, but volume and density change',
        'Particles do not get bigger or hotter: say they move faster or further apart'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is internal energy?', scheme: 'B1 the total kinetic and potential energy of the particles in a system.' },
      { id: 'q2', marks: 2, tex: 'Why is a change of state a physical change and not a chemical change?', scheme: 'B1 no new substance is made. B1 the substance regains its original properties when the change is reversed.' },
      { id: 'q3', marks: 2, tex: 'Name the change from (a) solid to liquid, (b) gas to liquid.', scheme: 'B1 melting. B1 condensing.' },
      { id: 'q4', marks: 3, tex: 'Explain why the temperature of a pure substance stays constant while it is melting, even though it is being heated.', scheme: 'B1 energy supplied breaks / weakens the forces between particles. B1 the particles’ potential energy increases. B1 their kinetic energy, and so the temperature, stays the same.' },
      { id: 'q5', marks: 2, tex: 'A sealed bottle holds 0.50 kg of ice. The ice melts. What is the mass of the water, and why?', scheme: 'B1 0.50 kg. B1 the number of particles does not change / mass is conserved.' },
      { id: 'q6', marks: 2, tex: 'Describe what happens to the particles of a solid as its temperature rises.', scheme: 'B1 they vibrate faster / with greater amplitude. B1 so their kinetic energy increases.' },
      { id: 'q7', marks: 3, tex: '63 000 J is supplied to 3.0 kg of water at 20 °C. Calculate its final temperature. (c = 4200 J/kg °C)', scheme: 'M1 Δθ = 63 000 ÷ (3.0 × 4200). A1 5.0 °C. B1 25 °C.' },
      { id: 'q8', marks: 3, tex: 'Explain why sweating cools the skin.', scheme: 'B1 the particles with the most energy evaporate / escape from the surface. B1 the average kinetic energy of those left falls. B1 so the temperature falls / energy is transferred from the skin.' },
      { id: 'q9', marks: 4, tex: 'A substance is heated from a solid at 20 °C to a gas. Describe the shape of a graph of temperature against time and explain it in terms of particles.', scheme: 'B1 rises, then flat (melting), rises, then flat (boiling), rises. B1 rising: particles gain kinetic energy. B1 flat: energy breaks / overcomes forces between particles, potential energy increases. B1 so temperature does not change while the state changes.' },
      { id: 'q10', marks: 3, tex: 'A beaker of water is heated from 20 °C to 80 °C and then boiled at 100 °C. Describe how the kinetic and potential energy of the particles change in each stage.', scheme: 'B1 from 20 °C to 80 °C the kinetic energy increases (temperature rises). B1 while boiling the kinetic energy stays constant. B1 while boiling the potential energy increases.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
