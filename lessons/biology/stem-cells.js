/* Lesson: Stem cells (AQA GCSE Biology 8461, 4.1.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'stem-cells',
    subject: 'biology',
    title: 'Stem cells',
    spec: ['4.1.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Most cells in your body are <b>specialised</b>: they have differentiated to do one job',
        '>a specialised animal cell cannot usually become a different type of cell',
        'New cells are made by <b>mitosis</b>, which gives genetically identical cells'] },

      { id: 'b-h', type: 'h', text: 'What a stem cell is' },
      { id: 'b-1', type: 'p', lines: ['A <b>stem cell</b> is an <b>undifferentiated</b> cell',
        '>it can divide to make many more cells of the same type',
        '>and certain other cells can arise from it by <b>differentiation</b>'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 480, h: 260, view: [0, 16, 0, 8.6],
        items: [
          { t: 'circle', c: [2.4, 4.3], r: 1.3, fill: 'greenSoft', color: G, w: 2.2 }, { t: 'text', at: [2.4, 2.4], text: 'stem cell', color: G, small: true },
          { t: 'vec', a: [3.8, 4.8], b: [7.4, 7.2], color: M }, { t: 'vec', a: [3.9, 4.3], b: [7.4, 4.3], color: M }, { t: 'vec', a: [3.8, 3.8], b: [7.4, 1.4], color: M },
          { t: 'rect', x0: 7.8, y0: 6.6, x1: 10.4, y1: 7.8, fill: 'redSoft', color: 'red', round: 30 }, { t: 'text', at: [12.6, 7.2], text: 'muscle cell', color: 'ink', small: true },
          { t: 'circle', c: [8.6, 4.3], r: 0.6, fill: 'redSoft', color: 'red' }, { t: 'text', at: [12.6, 4.3], text: 'red blood cell', color: 'ink', small: true },
          { t: 'poly', pts: [[7.8, 1.4], [8.6, 1.4], [9.2, 2.0], [9.4, 1.4], [10.6, 1.4], [9.4, 1.2], [9.2, 0.7], [8.6, 1.2]], fill: 'navySoft', color: B }, { t: 'text', at: [12.6, 1.3], text: 'nerve cell', color: 'ink', small: true },
        ] },
        callouts: [
          { at: [2.4, 4.3], lines: ['Undifferentiated: not yet specialised'] },
          { at: [5.6, 4.3], lines: ['<b>Differentiation</b>: it becomes a specialised cell, gaining the structures for its job'] },
        ],
        alt: 'A stem cell with arrows to three specialised cells it can become: a muscle cell, a red blood cell and a nerve cell.' },

      { id: 'c-h', type: 'h', text: 'Where stem cells are found' },
      { id: 'c-1', type: 'p', lines: ['<b>Embryos</b>',
        '>embryonic stem cells can be made to differentiate into <b>most types</b> of human cell',
        '>they can be cloned (copied) in the lab',
        '<b>Adult bone marrow</b>',
        '>can form many types of cell, including blood cells, but not every type',
        '<b>Plant meristems</b> (at the tips of roots and shoots)',
        '>can differentiate into <b>any type</b> of plant cell, throughout the life of the plant'] },

      { id: 'd-h', type: 'h', text: 'Using stem cells in medicine' },
      { id: 'd-1', type: 'p', lines: ['Stem cells may be able to treat conditions where cells are damaged or missing',
        '><b>diabetes</b> (cells that make insulin), <b>paralysis</b> (nerve cells)',
        'Bone marrow transplants already treat some blood cancers (leukaemia)',
        '<b>Therapeutic cloning</b>: an embryo is produced with the <b>same genes as the patient</b>',
        '>stem cells from it are not rejected by the patient’s body, because they are genetically identical',
        'You do not need to know the techniques, only the uses, risks and issues'] },
      { id: 'd-2', type: 'p', lines: ['Benefits',
        '>could cure conditions with no other treatment; could replace damaged tissue',
        '>embryos left over from fertility treatment might otherwise be destroyed',
        'Risks',
        '>a viral infection could be passed on from the stem cells',
        '>stem cells could keep dividing uncontrollably (a tumour)',
        'Ethical and religious objections',
        '>an embryo is destroyed to obtain the cells; some believe an embryo has a right to life',
        '>some object to embryos being created for medical use'] },

      { id: 'e-h', type: 'h', text: 'Stem cells in plants' },
      { id: 'e-1', type: 'p', lines: ['Meristem cells can be used to <b>clone</b> plants quickly and cheaply',
        '>to grow rare species and protect them from extinction',
        '>to produce large numbers of identical crop plants with useful features, such as disease resistance'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Stem cell</b>: an undifferentiated cell of an organism which is capable of giving rise to many more cells of the same type, and from which certain other cells can arise from differentiation',
        '<b>Meristem</b>: tissue in plants, found at the tips of roots and shoots, that can differentiate into any type of plant cell',
        '<b>Therapeutic cloning</b>: producing an embryo with the same genes as the patient, so that stem cells from it are not rejected'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['“Evaluate” the use of stem cells: give benefits <b>and</b> risks or objections, then a reasoned conclusion',
        'Compare sources precisely: embryonic cells → <b>most</b> human cell types; adult bone marrow → <b>some</b>, such as blood cells; meristems → <b>any</b> plant cell'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'What is a stem cell?', scheme: 'B1 for an undifferentiated cell. B1 for can divide to produce more cells of the same type / can differentiate into other (specialised) cells.' },
      { id: 'q2', marks: 3, tex: 'Compare stem cells from human embryos, adult bone marrow and plant meristems.', scheme: 'B1 for embryonic stem cells can differentiate into most types of human cell. B1 for adult bone marrow stem cells can form only some / many types, e.g. blood cells. B1 for meristem cells can differentiate into any type of plant cell, throughout the plant’s life.' },
      { id: 'q3', marks: 2, tex: 'Give two conditions that might be treated with stem cells.', scheme: 'B1 each, any two: diabetes; paralysis; leukaemia / blood cancers; other reasonable conditions involving damaged cells (e.g. Parkinson’s).' },
      { id: 'q4', marks: 3, tex: 'Explain how therapeutic cloning could prevent a transplant from being rejected.', scheme: 'B1 for an embryo is produced with the same genes as the patient. B1 for stem cells from it are genetically identical to the patient’s cells. B1 for so the immune system does not recognise them as foreign / they are not attacked / rejected.' },
      { id: 'q5', marks: 6, tex: 'Evaluate the use of embryonic stem cells in medical research and treatment.', scheme: 'Levels marked. Level 3 (5–6): benefits and risks/issues both explained, with a justified conclusion. Level 2 (3–4): benefits and issues given, some explanation, conclusion may be missing. Level 1 (1–2): simple points, one side only. Indicative content: benefits — can differentiate into most cell types; could treat diabetes, paralysis; therapeutic cloning avoids rejection; spare embryos from IVF would be destroyed anyway. Risks/issues — transfer of viral infection; could form tumours / uncontrolled division; embryo destroyed; ethical or religious objections (right to life); research may not lead to cures; cost. Conclusion based on the points given.' },
      { id: 'q6', marks: 2, tex: 'Give two reasons why growers clone plants using meristem tissue.', scheme: 'B1 each, any two: quick; cheap; large numbers of identical plants; keep useful features such as disease resistance; preserve rare species / prevent extinction.' },
      { id: 'q7', marks: 1, tex: 'Where in a plant is meristem tissue found?', scheme: 'B1 for at the tips of the roots and shoots.' },
      { id: 'q8', marks: 2, tex: 'Give one risk and one ethical objection to using embryonic stem cells.', scheme: 'B1 for risk: transfer of viral infection / tumour formation. B1 for objection: embryo is destroyed / embryo has a right to life / religious objections.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
