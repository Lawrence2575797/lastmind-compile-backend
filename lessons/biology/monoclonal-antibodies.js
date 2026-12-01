/* Lesson: Monoclonal antibodies (AQA GCSE Biology 8461, 4.3.2.1, 4.3.2.2; Higher tier). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'monoclonal-antibodies',
    subject: 'biology',
    title: 'Monoclonal antibodies',
    spec: ['4.3.2.1', '4.3.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['This whole lesson is <b>Higher tier</b> only',
        '<b>Antigens</b> are proteins on cell surfaces; <b>antibodies</b> are proteins made by white blood cells (<b>lymphocytes</b>) that bind to one specific antigen',
        'A <b>clone</b> is a group of genetically identical cells, all from one parent cell',
        'Tumour (cancer) cells divide again and again without stopping'] },

      { id: 'b-h', type: 'h', text: 'Making monoclonal antibodies' },
      { id: 'b-1', type: 'p', lines: ['<b>Monoclonal antibodies</b> are produced from a single clone of cells',
        '>so they are all identical, and all specific to one binding site on one protein antigen',
        '>so they can target a specific chemical, or specific cells, in the body'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 210, view: [0, 18, 0, 6.6],
        items: [
          { t: 'circle', c: [1.6, 4.4], r: 1.0, fill: 'navySoft', color: B }, { t: 'text', at: [1.6, 2.6], text: 'lymphocyte', color: B, small: true },
          { t: 'circle', c: [1.6, 1.0], r: 0.8, fill: 'redSoft', color: 'red' }, { t: 'text', at: [3.6, 1.0], text: 'tumour cell', color: 'red', small: true },
          { t: 'vec', a: [3.0, 3.0], b: [5.6, 3.0], color: M, label: 'fuse', pos: 'n' },
          { t: 'circle', c: [7.2, 3.0], r: 1.2, fill: 'greenSoft', color: G, w: 2.2 }, { t: 'text', at: [7.2, 1.2], text: 'hybridoma', color: G, small: true },
          { t: 'vec', a: [8.8, 3.0], b: [10.6, 3.0], color: M, label: 'clone', pos: 'n' },
          { t: 'circle', c: [11.6, 3.8], r: 0.6, fill: 'greenSoft', color: G }, { t: 'circle', c: [12.9, 3.8], r: 0.6, fill: 'greenSoft', color: G }, { t: 'circle', c: [11.6, 2.4], r: 0.6, fill: 'greenSoft', color: G }, { t: 'circle', c: [12.9, 2.4], r: 0.6, fill: 'greenSoft', color: G },
          { t: 'vec', a: [13.8, 3.0], b: [15.2, 3.0], color: M },
          { t: 'poly', pts: [[15.6, 4.0], [16.2, 3.2], [16.8, 4.0]], open: true, color: G, w: 2.8 }, { t: 'seg', a: [16.2, 3.2], b: [16.2, 2.2], color: G, w: 2.8 },
          { t: 'text', at: [16.2, 1.2], text: 'antibodies', color: G, small: true },
        ] },
        alt: 'A mouse lymphocyte is fused with a tumour cell to make a hybridoma cell; the hybridoma is cloned into many identical cells, which all make the same antibody, collected and purified.' },
      { id: 'b-2', type: 'p', lines: ['1 Mouse <b>lymphocytes</b> are stimulated to make a particular antibody (by injecting the mouse with the antigen)',
        '2 The lymphocytes are combined (fused) with a particular kind of <b>tumour cell</b>, making a cell called a <b>hybridoma</b>',
        '>a lymphocyte makes the antibody but cannot divide; a tumour cell divides but makes no antibody',
        '>>the hybridoma can do both: it divides <b>and</b> makes the antibody',
        '3 Single hybridoma cells are <b>cloned</b> to produce many identical cells that all produce the same antibody',
        '4 A large amount of the antibody is collected and purified'] },

      { id: 'c-h', type: 'h', text: 'Uses' },
      { id: 'c-1', type: 'p', lines: ['<b>Diagnosis</b>: e.g. pregnancy tests, which detect the hormone hCG in urine',
        '>antibodies on the test strip bind to the hormone, and a coloured line appears',
        '<b>In laboratories</b>: to measure the levels of hormones and other chemicals in blood, or to detect pathogens',
        '<b>In research</b>: to locate or identify specific molecules in a cell or tissue, by binding them to a <b>fluorescent dye</b>',
        '<b>To treat diseases</b>: for cancer, the antibody can be bound to',
        '>a radioactive substance, a toxic drug, or a chemical that stops cells growing and dividing',
        '>>it delivers the substance to the cancer cells, because it binds only to their antigens, without harming other cells in the body',
        'You need not recall specific tests or treatments, but must explain how one works when given information'] },
      { id: 'c-2', type: 'p', lines: ['Advantages: they bind only to specific cells, so healthy cells are not harmed; very specific, so tests are accurate',
        'Disadvantages: they have created more side effects than expected; they are expensive to develop; they are not yet as widely used as everyone hoped when they were first developed',
        '>some people object to using mice to produce them'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Monoclonal antibodies</b>: identical antibodies produced from a single clone of cells, specific to one binding site on one protein antigen',
        '<b>Hybridoma</b>: a cell made by fusing a lymphocyte with a tumour cell; it divides and makes a particular antibody'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Production in four steps: stimulate mouse lymphocytes → fuse with tumour cell (hybridoma) → clone → collect and purify',
        'Explain why the hybridoma is useful: it can divide <b>and</b> make the antibody',
        'For a treatment or test you have not met, use specificity: the antibody binds only to its antigen'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Describe how monoclonal antibodies are produced.', scheme: 'B1 for mouse lymphocytes stimulated to make a particular antibody. B1 for lymphocytes fused / combined with a tumour cell to make a hybridoma. B1 for (single) hybridoma cells cloned (to make many identical cells). B1 for antibody collected and purified.' },
      { id: 'q2', marks: 2, tex: 'Explain why a lymphocyte is fused with a tumour cell.', scheme: 'B1 for the lymphocyte makes the antibody but cannot divide. B1 for the tumour cell divides (rapidly), so the hybridoma both divides and makes the antibody.' },
      { id: 'q3', marks: 2, tex: 'Why are monoclonal antibodies all specific to the same antigen?', scheme: 'B1 for they are produced from a single clone of cells / identical cells. B1 for so all are identical / bind to the same binding site on one antigen.' },
      { id: 'q4', marks: 3, tex: 'Explain how monoclonal antibodies can be used to treat cancer without harming healthy cells.', scheme: 'B1 for the antibody is bound to a radioactive substance / toxic drug / chemical that stops cell division. B1 for the antibody binds only to (antigens on) cancer cells. B1 for so the substance is delivered only to cancer cells, not to other / healthy cells.' },
      { id: 'q5', marks: 3, tex: 'Give three uses of monoclonal antibodies other than treating cancer.', scheme: 'B1 each, any three: pregnancy tests / diagnosis; measuring levels of hormones or chemicals in blood; detecting pathogens; locating or identifying specific molecules in cells / tissues using fluorescent dye.' },
      { id: 'q6', marks: 4, tex: 'Evaluate the use of monoclonal antibodies.', scheme: 'B1 for an advantage, e.g. specific so healthy cells not harmed. B1 for another advantage, e.g. wide range of uses / accurate tests. B1 for a disadvantage, e.g. more side effects than expected / expensive / not as widely used as hoped / use of mice. B1 for a justified conclusion.' },
      { id: 'q7', marks: 2, tex: 'A pregnancy test contains monoclonal antibodies that bind to the hormone hCG. Explain why a coloured line only appears if the woman is pregnant.', scheme: 'B1 for hCG is only present in urine during pregnancy. B1 for the antibodies are specific to / bind only to hCG, producing the line.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
