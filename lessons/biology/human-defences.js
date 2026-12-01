/* Lesson: Human defence systems (AQA GCSE Biology 8461, 4.3.1.6). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'human-defences',
    subject: 'biology',
    title: 'Human defence systems',
    spec: ['4.3.1.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Keeping pathogens out' },
      { id: 'a-1', type: 'p', lines: ['The first line of defence is <b>non-specific</b>: it works against all pathogens',
        '<b>Skin</b>: a tough physical barrier; it also produces antimicrobial secretions, and helpful bacteria on it compete with pathogens',
        '>a cut is sealed by a blood clot (platelets), so pathogens cannot enter',
        '<b>Nose</b>: hairs and mucus trap particles that may contain pathogens',
        '<b>Trachea and bronchi</b>: cells lining them make <b>mucus</b>, which traps pathogens',
        '><b>cilia</b>, tiny hairs on the cells, beat to move the mucus up to the throat, where it is swallowed',
        '<b>Stomach</b>: produces <b>hydrochloric acid</b>, which kills pathogens in food and drink'] },

      { id: 'b-h', type: 'h', text: 'The immune system' },
      { id: 'b-1', type: 'p', lines: ['If a pathogen does enter the body, the immune system tries to destroy it',
        '>this is the job of the <b>white blood cells</b>',
        'Every cell, including a pathogen, has <b>antigens</b> on its surface: proteins with a particular shape',
        '>white blood cells recognise antigens that are foreign'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 230, view: [0, 18, 0, 7.2],
        items: [
          { t: 'circle', c: [3, 3.6], r: 2.2, fill: 'navySoft', color: B, w: 2 },
          { t: 'circle', c: [3.7, 3.2], r: 0.55, fill: 'redSoft', color: 'red' },
          { t: 'text', at: [3, 0.7], text: 'phagocytosis', color: M, small: true },
          { t: 'rect', x0: 7.6, y0: 3.0, x1: 9.6, y1: 4.2, fill: 'redSoft', color: 'red', round: 30 },
          { t: 'poly', pts: [[7.6, 3.6], [7.2, 3.6]], open: true, color: 'red', w: 2 }, { t: 'poly', pts: [[9.6, 3.6], [10.0, 3.6]], open: true, color: 'red', w: 2 },
          { t: 'poly', pts: [[6.6, 5.2], [7.2, 4.6], [7.8, 5.2]], open: true, color: G, w: 2.6 }, { t: 'seg', a: [7.2, 4.6], b: [7.2, 4.2], color: G, w: 2.6 },
          { t: 'poly', pts: [[8.0, 1.9], [8.6, 2.5], [9.2, 1.9]], open: true, color: G, w: 2.6 }, { t: 'seg', a: [8.6, 2.5], b: [8.6, 3.0], color: G, w: 2.6 },
          { t: 'text', at: [8.6, 0.7], text: 'antibodies', color: M, small: true },
          { t: 'circle', c: [14, 3.6], r: 0.35, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [14.9, 3.0], r: 0.35, fill: 'redSoft', color: 'red' },
          { t: 'poly', pts: [[13.6, 4.6], [14, 4.0], [14.4, 4.6]], open: true, color: B, w: 2.4 },
          { t: 'text', at: [14.4, 0.7], text: 'antitoxins', color: M, small: true },
        ] },
        callouts: [
          { at: [3.7, 3.2], lines: ['A white blood cell engulfs the pathogen and digests it'] },
          { at: [7.2, 4.9], lines: ['Antibodies have a shape that fits the antigens on one pathogen', '>they bind to it, so it can be destroyed'] },
          { at: [14, 4.3], lines: ['Antitoxins bind to toxins and neutralise them'] },
        ],
        alt: 'Three ways white blood cells fight pathogens: a white blood cell engulfing a bacterium; Y-shaped antibodies binding to antigens on a bacterium; and antitoxins binding to toxin molecules.' },
      { id: 'b-2', type: 'p', lines: ['White blood cells defend us in three ways',
        '>1 <b>phagocytosis</b>: engulfing pathogens and digesting them',
        '>2 producing <b>antibodies</b>',
        '>>each antibody is specific: its shape is complementary to one antigen, so it binds to that pathogen only',
        '>>antibodies make pathogens clump together, or mark them for destruction',
        '>3 producing <b>antitoxins</b>, which neutralise the toxins made by bacteria',
        'Making the right antibody takes time the first time a pathogen is met: that is why we feel ill',
        '>afterwards, memory cells stay in the blood and make the antibody quickly if the same pathogen returns'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Antigen</b>: a protein on the surface of a cell (or pathogen) that the immune system recognises',
        '<b>Antibody</b>: a protein produced by white blood cells that binds to a specific antigen',
        '<b>Antitoxin</b>: a protein produced by white blood cells that neutralises a toxin',
        '<b>Phagocytosis</b>: the engulfing and digestion of a pathogen by a white blood cell'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Antibodies are specific to an antigen; they do not “kill” pathogens on their own',
        'Non-specific defences: name the organ and how it works (“cilia move mucus up the trachea”)',
        'Antigen and antibody: one letter apart, and confused often; spell them carefully'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Describe how the trachea and bronchi help to prevent pathogens entering the lungs.', scheme: 'B1 for cells produce mucus. B1 for mucus traps pathogens / particles. B1 for cilia (beat to) move the mucus up / out to the throat (where it is swallowed).' },
      { id: 'q2', marks: 2, tex: 'Explain how the stomach helps to defend the body against pathogens.', scheme: 'B1 for produces (hydrochloric) acid. B1 for kills pathogens (in food or drink).' },
      { id: 'q3', marks: 2, tex: 'Give two ways the skin protects the body from pathogens.', scheme: 'B1 each, any two: physical barrier; antimicrobial secretions; (helpful) bacteria on skin compete with pathogens; scabs / clots seal cuts.' },
      { id: 'q4', marks: 3, tex: 'Describe three ways white blood cells defend the body against pathogens.', scheme: 'B1 for phagocytosis / engulf and digest pathogens. B1 for produce antibodies. B1 for produce antitoxins.' },
      { id: 'q5', marks: 3, tex: 'Explain how antibodies help destroy a particular pathogen.', scheme: 'B1 for antibodies are specific / complementary to the antigen (on that pathogen). B1 for bind to the antigens. B1 for causing pathogens to clump / marking them for destruction (by phagocytes).' },
      { id: 'q6', marks: 1, tex: 'What is an antitoxin?', scheme: 'B1 for a protein produced by white blood cells that neutralises a toxin.' },
      { id: 'q7', marks: 2, tex: 'Explain why a person feels ill the first time they are infected with a pathogen, but not the second time.', scheme: 'B1 for first time, white blood cells take time to make the right antibodies (pathogen multiplies). B1 for second time, (memory cells) make the antibodies quickly / in large amounts, destroying the pathogen before illness.' },
      { id: 'q8', marks: 2, tex: 'What is the difference between an antigen and an antibody?', scheme: 'B1 for antigen: protein on the surface of a cell / pathogen. B1 for antibody: protein made by white blood cells that binds to (a specific) antigen.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
