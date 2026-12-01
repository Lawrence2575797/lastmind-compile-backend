/* Lesson: Antibiotics, painkillers and developing drugs (AQA GCSE Biology 8461, 4.3.1.8, 4.3.1.9). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var step = function (x, text, col) { return [{ t: 'rect', x0: x, y0: 1.2, x1: x + 3.2, y1: 3.4, fill: col === G ? 'greenSoft' : 'navySoft', color: col, round: 10 }, { t: 'text', at: [x + 1.6, 2.3], text: text, color: col, small: true }]; };
  var LESSON = {
    id: 'drugs',
    subject: 'biology',
    title: 'Antibiotics, painkillers and developing drugs',
    spec: ['4.3.1.8', '4.3.1.9'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Antibiotics' },
      { id: 'a-1', type: 'p', lines: ['<b>Antibiotics</b>, such as penicillin, are medicines that help to cure bacterial disease by <b>killing infective bacteria inside the body</b>',
        '>specific bacteria must be treated with specific antibiotics: one antibiotic does not kill every kind',
        'Antibiotics have greatly reduced deaths from bacterial infectious disease',
        '>but the emergence of <b>antibiotic-resistant strains</b> of bacteria is a major concern',
        '>>that is why doctors avoid prescribing them for minor infections, and patients must finish the course',
        'Antibiotics <b>cannot kill viruses</b>',
        '>viruses live and reproduce inside the body’s own cells',
        '>>so it is difficult to develop drugs that kill viruses without also damaging the body’s tissues'] },
      { id: 'a-2', type: 'p', lines: ['<b>Painkillers</b> (such as aspirin and paracetamol) and other medicines treat the <b>symptoms</b> of disease',
        '>they do not kill pathogens; the immune system still has to do that'] },

      { id: 'b-h', type: 'h', text: 'Where drugs come from' },
      { id: 'b-1', type: 'p', lines: ['Traditionally, drugs were extracted from plants and microorganisms',
        '><b>digitalis</b>, a heart drug, from <b>foxgloves</b>',
        '><b>aspirin</b>, a painkiller, from <b>willow</b>',
        '><b>penicillin</b>, discovered by <b>Alexander Fleming</b> from the <i>Penicillium</i> mould',
        'Most new drugs are now <b>synthesised</b> by chemists in the pharmaceutical industry',
        '>but the starting point may still be a chemical extracted from a plant'] },

      { id: 'c-h', type: 'h', text: 'Testing new drugs' },
      { id: 'c-1', type: 'p', lines: ['New drugs must be tested and trialled to check they are safe and effective',
        '>they are tested for <b>toxicity</b> (is it harmful?), <b>efficacy</b> (does it work?) and <b>dose</b> (how much should be given?)'] },
      { id: 'c-fig', type: 'fig', geo: {
        w: 520, h: 160, view: [0, 18, 0, 4.4],
        items: [].concat(step(0.2, 'discovery', B), step(4.8, 'preclinical', B), step(9.4, 'clinical trials', G), step(14.0, 'peer review', G), [
          { t: 'vec', a: [3.5, 2.3], b: [4.7, 2.3], color: M }, { t: 'vec', a: [8.1, 2.3], b: [9.3, 2.3], color: M }, { t: 'vec', a: [12.7, 2.3], b: [13.9, 2.3], color: M },
        ]) },
        alt: 'Four stages in a row: discovery, then preclinical testing, then clinical trials, then peer review and publication.' },
      { id: 'c-2', type: 'p', lines: ['<b>Preclinical testing</b> is done in a laboratory, using <b>cells, tissues and live animals</b>',
        '>to find out whether the drug is toxic, and whether it seems to work',
        '<b>Clinical trials</b> use <b>healthy volunteers</b> and <b>patients</b>',
        '>very low doses are given at the start, to healthy volunteers, to check it is safe',
        '>if it is safe, further trials on patients find the <b>optimum dose</b>',
        '>in <b>double-blind</b> trials, some patients are given a <b>placebo</b> (a dummy treatment that looks the same but has no drug)',
        '>>neither the patients nor the doctors know who has the drug and who has the placebo, so expectations cannot affect the results',
        'Results are published only after <b>peer review</b>: other scientists check the work, so false or exaggerated claims are less likely'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Antibiotic</b>: a medicine that kills bacteria inside the body',
        '<b>Placebo</b>: a substance that looks like the drug being tested but has no effect',
        '<b>Double-blind trial</b>: a trial in which neither the patients nor the doctors know who is receiving the drug and who the placebo',
        '<b>Efficacy</b>: how well a drug works'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Antibiotics kill bacteria, not viruses; painkillers treat symptoms, not the cause',
        'Know the order: preclinical (cells, tissues, animals) → clinical (healthy volunteers, low dose → patients, optimum dose) → peer review',
        'Explain why each step exists: toxicity, efficacy, dose, bias'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Explain why antibiotics cannot be used to treat viral diseases such as measles.', scheme: 'B1 for antibiotics kill bacteria (only) / do not affect viruses. B1 for viruses live / reproduce inside the body’s cells.' },
      { id: 'q2', marks: 2, tex: 'Why is it difficult to develop drugs that kill viruses?', scheme: 'B1 for viruses reproduce inside the body’s cells. B1 for so the drug would damage the body’s cells / tissues too.' },
      { id: 'q3', marks: 2, tex: 'What is the difference between an antibiotic and a painkiller?', scheme: 'B1 for an antibiotic kills (infective) bacteria / cures bacterial disease. B1 for a painkiller treats symptoms only / does not kill pathogens.' },
      { id: 'q4', marks: 3, tex: 'Give the plant or microorganism that each of these drugs originally came from: aspirin, digitalis, penicillin.', scheme: 'B1 for aspirin — willow. B1 for digitalis — foxgloves. B1 for penicillin — Penicillium mould.' },
      { id: 'q5', marks: 3, tex: 'New drugs are tested for toxicity, efficacy and dose. Explain what each of these means.', scheme: 'B1 for toxicity: whether it is harmful / has side effects. B1 for efficacy: whether it works. B1 for dose: the amount that should be given / optimum amount.' },
      { id: 'q6', marks: 6, tex: 'Describe how a new drug is tested before it can be prescribed to patients.', scheme: 'Levels marked. Level 3 (5–6): preclinical and clinical stages described in order, with reasons. Level 2 (3–4): both stages with some detail. Level 1 (1–2): simple points. Indicative content: preclinical testing in the lab on cells, tissues and live animals; tests for toxicity and efficacy; clinical trials on healthy volunteers with very low doses to check safety; then on patients to find the optimum dose; double-blind trials with a placebo; to avoid bias; results peer reviewed before publication.' },
      { id: 'q7', marks: 3, tex: 'What is a double-blind trial, and why are they used?', scheme: 'B1 for some patients given the drug and some a placebo. B1 for neither the patients nor the doctors know who has which. B1 for to prevent bias / expectations affecting the results.' },
      { id: 'q8', marks: 1, tex: 'Why are results of drug trials peer reviewed before they are published?', scheme: 'B1 for other scientists check the work is valid / to prevent false or exaggerated claims.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
