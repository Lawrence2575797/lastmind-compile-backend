/* Lesson: Blood (AQA GCSE Biology 8461, 4.2.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'blood',
    subject: 'biology',
    title: 'Blood',
    spec: ['4.2.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Blood is a tissue' },
      { id: 'a-1', type: 'p', lines: ['Blood is a <b>tissue</b>: a liquid called <b>plasma</b>, in which three kinds of cell are suspended',
        '>red blood cells, white blood cells and platelets',
        'In a sample left to stand (or spun), the cells settle and the yellow plasma sits on top: about 55% plasma'] },

      { id: 'b-h', type: 'h', text: 'The parts and their jobs' },
      { id: 'b-fig', type: 'fig', geo: {
        w: 520, h: 220, view: [0, 18, 0, 6.4],
        items: [
          { t: 'circle', c: [2.4, 3.4], r: 1.5, fill: 'redSoft', color: 'red', w: 2 }, { t: 'circle', c: [2.4, 3.4], r: 0.6, fill: 'white', color: 'redSoft', w: 1 },
          { t: 'circle', c: [8.2, 3.4], r: 2.0, fill: 'navySoft', color: B, w: 2 }, { t: 'poly', pts: [[7.2, 3.9], [7.9, 4.5], [8.6, 3.9], [9.2, 4.4], [9.4, 3.4], [8.6, 2.9], [7.6, 3.0]], fill: 'white', color: B },
          { t: 'circle', c: [13.2, 3.6], r: 0.35, fill: 'mutedSoft', color: M }, { t: 'circle', c: [14.0, 3.2], r: 0.3, fill: 'mutedSoft', color: M }, { t: 'circle', c: [13.6, 2.6], r: 0.28, fill: 'mutedSoft', color: M },
          { t: 'text', at: [2.4, 1.2], text: 'red blood cell', color: 'red', small: true }, { t: 'text', at: [8.2, 0.7], text: 'white blood cell', color: B, small: true }, { t: 'text', at: [13.6, 1.6], text: 'platelets', color: M, small: true },
        ] },
        callouts: [
          { at: [2.4, 4.9], lines: ['Biconcave disc, no nucleus, packed with haemoglobin'] },
          { at: [8.2, 5.4], lines: ['Has a nucleus; part of the immune system'] },
          { at: [14.0, 3.2], lines: ['Small fragments of cells, no nucleus'] },
        ],
        alt: 'A red blood cell shaped like a disc with a dip in the middle and no nucleus; a larger white blood cell with a lobed nucleus; and tiny platelets, which are fragments of cells.' },
      { id: 'b-1', type: 'p', lines: ['<b>Red blood cells</b> carry oxygen from the lungs to the body cells',
        '>they contain <b>haemoglobin</b>, a red pigment that combines with oxygen in the lungs (forming oxyhaemoglobin) and releases it in the tissues',
        '>biconcave shape: a large surface area for oxygen to diffuse in and out',
        '>no nucleus: more room for haemoglobin',
        '>small and flexible: they squeeze through narrow capillaries',
        '<b>White blood cells</b> defend the body against pathogens',
        '>some engulf and digest pathogens (phagocytosis); others make <b>antibodies</b> and <b>antitoxins</b>',
        '>they have a nucleus, which contains the genetic material to make antibodies',
        '<b>Platelets</b> help the blood to <b>clot</b> at a wound',
        '>the clot stops blood loss and stops pathogens getting in',
        '<b>Plasma</b> transports everything else, dissolved',
        '>carbon dioxide (from cells to lungs), urea (from the liver to the kidneys), digested food such as glucose and amino acids (from the small intestine), hormones, antibodies, and heat'] },

      { id: 'c-h', type: 'h', text: 'Looking at blood' },
      { id: 'c-1', type: 'p', lines: ['Under a light microscope, a stained blood smear shows many red cells, fewer white cells (with a dark-stained nucleus), and tiny platelets',
        '>about 1 white blood cell for every 600 red blood cells',
        'Blood products (blood for transfusions, plasma, platelets) save lives, but carry risks',
        '>a pathogen could be passed on: donations are screened for viruses such as HIV and hepatitis',
        '>the blood must be matched to the patient’s blood group, or it can be attacked by the immune system'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Plasma</b>: the liquid part of the blood, which transports dissolved substances, blood cells and heat',
        '<b>Haemoglobin</b>: the red pigment in red blood cells that combines with oxygen',
        '<b>Platelet</b>: a small fragment of a cell that helps the blood to clot'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Red blood cell adaptations: three features, each linked — biconcave (surface area), no nucleus (more haemoglobin), haemoglobin (binds oxygen)',
        'Name what plasma carries specifically: “carbon dioxide, urea, glucose, hormones”, not “waste and food”'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Explain how red blood cells are adapted to carry oxygen.', scheme: 'B1 each, feature with effect, max 3: contain haemoglobin, which combines with oxygen; biconcave shape gives a large surface area (for diffusion of oxygen); no nucleus, so more room for haemoglobin; small / flexible, to pass through capillaries.' },
      { id: 'q2', marks: 2, tex: 'Give two ways white blood cells protect the body.', scheme: 'B1 each, any two: phagocytosis / engulf and digest pathogens; produce antibodies; produce antitoxins.' },
      { id: 'q3', marks: 2, tex: 'What are platelets, and what is their function?', scheme: 'B1 for fragments of cells (no nucleus). B1 for help blood to clot (at a wound).' },
      { id: 'q4', marks: 3, tex: 'Name three substances transported in the plasma.', scheme: 'B1 each, any three: carbon dioxide; urea; glucose / digested food / amino acids; hormones; antibodies; (accept heat, water, ions).' },
      { id: 'q5', marks: 2, tex: 'Explain why a blood clot at a cut is important.', scheme: 'B1 for prevents (further) blood loss. B1 for prevents pathogens / microorganisms entering (the body).' },
      { id: 'q6', marks: 2, tex: 'Give two risks of receiving a blood transfusion, and how each is reduced.', scheme: 'B1 for passing on a pathogen / infection, reduced by screening donated blood. B1 for mismatched blood group / immune reaction, reduced by matching blood groups.' },
      { id: 'q7', marks: 2, tex: 'How can a white blood cell be told apart from a red blood cell in a photograph?', scheme: 'B1 for white blood cell has a nucleus (red does not). B1 for white blood cell is larger / fewer of them / irregular or lobed nucleus.' },
      { id: 'q8', marks: 1, tex: 'Why is blood described as a tissue?', scheme: 'B1 for it is a group of (different) cells with a common function (suspended in plasma).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
