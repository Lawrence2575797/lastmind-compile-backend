/* Lesson: Speed, density and pressure (Edexcel GCSE Higher, R11). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'compound-measures',
    subject: 'maths',
    title: 'Speed, density and pressure',
    spec: ['R11'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Compound measures' },
      { id: 'a-1', type: 'p', lines: ['A <b>compound measure</b> combines two quantities, and its units show how',
        '>speed in km/h is kilometres <b>per</b> hour: distance ÷ time',
        '>density in g/cm³ is grams per cm³: mass ÷ volume',
        '>pressure in N/m² is newtons per m²: force ÷ area',
        '>>read the units and you have the formula'] },
      { id: 'a-fig', type: 'fig', geos: [{ w: 240, h: 200, view: [0, 6, 0, 5], items: [{ t: 'poly', pts: [[0.5, 0.5], [5.5, 0.5], [3, 4.6]], fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [1.6, 2.2], b: [4.4, 2.2], color: 'green' }, { t: 'seg', a: [3, 0.5], b: [3, 2.2], color: 'green' }, { t: 'text', at: [3, 3], text: 'D', big: true }, { t: 'text', at: [2, 1.25], text: 'S', big: true }, { t: 'text', at: [4, 1.25], text: 'T', big: true }] }, { w: 240, h: 200, view: [0, 6, 0, 5], items: [{ t: 'poly', pts: [[0.5, 0.5], [5.5, 0.5], [3, 4.6]], fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [1.6, 2.2], b: [4.4, 2.2], color: 'green' }, { t: 'seg', a: [3, 0.5], b: [3, 2.2], color: 'green' }, { t: 'text', at: [3, 3], text: 'M', big: true }, { t: 'text', at: [2, 1.25], text: 'D', big: true }, { t: 'text', at: [4, 1.25], text: 'V', big: true }] }, { w: 240, h: 200, view: [0, 6, 0, 5], items: [{ t: 'poly', pts: [[0.5, 0.5], [5.5, 0.5], [3, 4.6]], fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [1.6, 2.2], b: [4.4, 2.2], color: 'green' }, { t: 'seg', a: [3, 0.5], b: [3, 2.2], color: 'green' }, { t: 'text', at: [3, 3], text: 'F', big: true }, { t: 'text', at: [2, 1.25], text: 'P', big: true }, { t: 'text', at: [4, 1.25], text: 'A', big: true }] }], alt: 'Three formula triangles: distance over speed times time; mass over density times volume; force over pressure times area.' },
      { id: 'a-2', type: 'p', lines: ['$$\\text{speed} = \\frac{\\text{distance}}{\\text{time}}, \\quad \\text{density} = \\frac{\\text{mass}}{\\text{volume}}, \\quad \\text{pressure} = \\frac{\\text{force}}{\\text{area}}$$',
        'Rearrange the formula to find either of the other two',
        '>distance $=$ speed $\\times$ time, and time $=$ distance $\\div$ speed',
        '>mass $=$ density $\\times$ volume, and volume $=$ mass $\\div$ density',
        '>force $=$ pressure $\\times$ area, and area $=$ force $\\div$ pressure'] },

      { id: 'b-h', type: 'h', text: 'Units and time' },
      { id: 'b-1', type: 'p', lines: ['Keep units consistent',
        '>a speed in km/h needs distance in km and time in hours',
        'Minutes to hours: divide by $60$',
        '>$45$ minutes $= 0.75$ hours; $1$ h $20$ min $= 1\\tfrac{1}{3}$ h, not $1.2$ h'] },
      { id: 'b-2', type: 'p', lines: ['Converting a speed: $72$ km/h to m/s',
        '>$72$ km in $1$ hour $= 72\\,000$ m in $3600$ s',
        '>>$$72\\,000 \\div 3600 = 20 \\text{ m/s}$$'] },

      { id: 'c-h', type: 'h', text: 'Worked examples' },
      { id: 'c-ex1', type: 'box', kind: 'example', title: 'Average speed over a journey', lines: ['A car goes $60$ km at $40$ km/h, then $60$ km at $60$ km/h. Find its average speed.',
        '>times: $60 \\div 40 = 1.5$ h and $60 \\div 60 = 1$ h',
        '>average speed $= \\dfrac{\\text{total distance}}{\\text{total time}} = \\dfrac{120}{2.5} = 48$ km/h',
        'Not $50$ km/h: you cannot average the two speeds, because more time is spent at the slower one'] },
      { id: 'c-ex2', type: 'box', kind: 'example', title: 'Mixing densities', lines: ['$200$ cm³ of liquid A (density $0.8$ g/cm³) is mixed with $300$ cm³ of liquid B (density $1.2$ g/cm³). Find the density of the mixture.',
        '>masses: $200 \\times 0.8 = 160$ g and $300 \\times 1.2 = 360$ g',
        '>>density $= \\dfrac{520}{500} = 1.04$ g/cm³'] },
      { id: 'c-ex3', type: 'box', kind: 'example', title: 'Pressure', lines: ['A box weighing $600$ N rests on a face $0.4$ m by $0.5$ m. Find the pressure.',
        '>area $= 0.2$ m²',
        '>>pressure $= \\dfrac{600}{0.2} = 3000$ N/m²'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'The method', ordered: true, lines: ['Read the units to get the formula',
        'Make units consistent (minutes to hours, cm to m)',
        'Average speed $=$ total distance $\\div$ total time',
        'Mixtures: find each mass, then total mass $\\div$ total volume'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'A train travels $210$ km in $1$ hour $45$ minutes. Find its average speed in km/h.', scheme: 'Answer 120 km/h. M1 for 210 ÷ 1.75. A1 for 120.' },
      { id: 'q2', marks: 2, tex: 'Convert $15$ m/s into km/h.', scheme: 'Answer 54 km/h. M1 for 15 × 3600 ÷ 1000. A1 for 54.' },
      { id: 'q3', marks: 2, tex: 'A metal block has a mass of $1.35$ kg and a volume of $500$ cm³. Find its density in g/cm³.', scheme: 'Answer 2.7 g/cm³. M1 for 1350 ÷ 500. A1 for 2.7.' },
      { id: 'q4', marks: 3, tex: 'A force of $45$ N acts on a circle of radius $0.3$ m. Find the pressure, to $3$ significant figures.', scheme: 'Answer 159 N/m². M1 for area π × 0.3² = 0.2827… M1 for 45 ÷ 0.2827. A1 for 159.' },
      { id: 'q5', marks: 4, tex: 'Sam cycles $12$ km at $16$ km/h and then walks $3$ km at $5$ km/h. Find his average speed for the whole journey.', scheme: 'Answer 11.1 km/h (to 3 s.f., exactly 15/1.35). M1 for 12 ÷ 16 = 0.75 h. M1 for 3 ÷ 5 = 0.6 h. M1 for 15 ÷ 1.35. A1 for 11.1 km/h.' },
      { id: 'q6', marks: 4, tex: 'Alloy X is made from $40$ cm³ of metal A (density $8.9$ g/cm³) and $60$ cm³ of metal B (density $2.7$ g/cm³). Find the density of the alloy.', scheme: 'Answer 5.18 g/cm³. M1 for 40 × 8.9 = 356. M1 for 60 × 2.7 = 162. M1 for 518 ÷ 100. A1 for 5.18.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
