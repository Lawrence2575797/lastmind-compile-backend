/* Lesson: Uses of nuclear radiation (AQA GCSE Physics 8463, 4.4.3.3). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'radiation-uses',
    subject: 'physics',
    title: 'Uses of nuclear radiation',
    spec: ['4.4.3.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Half-life: how long the activity takes to halve',
        'Alpha: stopped by paper; beta: by aluminium; gamma: very penetrating',
        'Ionising radiation damages cells, especially dividing cells'] },

      { id: 'b-h', type: 'h', text: 'Medical uses' },
      { id: 'b-1', type: 'p', lines: ['<b>Exploring internal organs</b> (tracers)',
        '>a radioactive isotope is given by injection or swallowed',
        '>it collects in an organ; a detector outside the body picks up the <b>gamma</b> rays',
        'Choose an isotope that',
        '>emits <b>gamma</b>: it can pass out of the body and is weakly ionising, so less harm',
        '>has a <b>short half-life</b> (a few hours): long enough for the scan, then it falls quickly',
        '>is taken up by the organ and is not poisonous'] },
      { id: 'b-2', type: 'p', lines: ['<b>Destroying unwanted tissue</b> (radiotherapy)',
        '>high doses of radiation kill cancer cells',
        '>gamma beam from outside, or a source put inside the tumour (beta or alpha, short range, so it damages less healthy tissue)',
        '>the beam is turned round the body so that the tumour gets the full dose but healthy tissue gets little'] },
      { id: 'b-fig', type: 'fig', geo: { w: 420, h: 216, view: [-1.4, 11.4, 0, 6], items: [{ t: 'circle', c: [5, 3], r: 2.6, fill: 'greenSoft', color: 'green' }, { t: 'circle', c: [5, 3], r: 0.45, fill: 'redSoft', color: 'red' }, { t: 'seg', a: [0.5, 3], b: [4.45, 3], color: 'red', arrow: true, w: 2.6 }, { t: 'seg', a: [8.5, 5.8], b: [5.3, 3.35], color: 'red', arrow: true, w: 2.6 }, { t: 'seg', a: [8.5, 0.2], b: [5.3, 2.65], color: 'red', arrow: true, w: 2.6 }, { t: 'text', at: [5, 0.55], text: 'body', color: 'green' }, { t: 'text', at: [6.1, 3], text: 'tumour', color: 'red', pos: 'e', dx: -8 }, { t: 'text', at: [1, 3.5], text: 'gamma beam', color: 'red' }] }, alt: 'Cross-section of a patient. Three gamma beams from different directions meet at the tumour in the middle.' },

      { id: 'c-h', type: 'h', text: 'Choosing an isotope' },
      { id: 'c-1', type: 'p', lines: ['Match radiation and half-life to the job',
        '><b>smoke alarm</b>: alpha (ionises air easily, short range so safe), long half-life',
        '><b>sterilising equipment</b>: gamma (kills bacteria, penetrates packaging), irradiates but does not contaminate',
        '><b>measuring the thickness of paper or foil</b>: beta (partly absorbed, alpha all stopped, gamma almost none), long half-life so that the reading does not change',
        '><b>checking pipes for leaks</b>: gamma tracer, half-life of hours or days'] },
      { id: 'c-fig', type: 'fig', geo: { w: 540, h: 229, view: [0, 12, 0, 4.6], items: [{ t: 'rect', x0: 0.6, y0: 2, x1: 11.4, y1: 2.4, fill: 'mutedSoft', color: 'muted' }, { t: 'seg', a: [8.2, 2.9], b: [10.6, 2.9], color: 'ink', arrow: true, w: 1.6 }, { t: 'text', at: [9.4, 3.3], text: 'paper moving', color: 'ink' }, { t: 'rect', x0: 3.2, y0: 3.05, x1: 5.2, y1: 3.95, fill: 'white', color: 'ink', round: 6 }, { t: 'text', at: [4.2, 3.5], text: 'detector', color: 'ink' }, { t: 'rect', x0: 3.1, y0: 0.45, x1: 5.3, y1: 1.35, fill: 'redSoft', color: 'red', round: 6 }, { t: 'text', at: [4.2, 0.9], text: 'beta source', color: 'ink' }, { t: 'seg', a: [4.2, 1.4], b: [4.2, 3], color: 'red', arrow: true, w: 2.2 }, { t: 'text', at: [5.4, 0.9], text: 'less beta detected = too thick', color: 'ink', pos: 'e' }] }, alt: 'Thickness gauge: a beta source below moving paper, a detector above linked to rollers that adjust the gap.' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Choosing', lines: ['A leak in a pipe under a road: gamma (passes through soil), half-life of a few days (long enough to find the leak, then falls quickly)'] },

      { id: 'd-h', type: 'h', text: 'Risk and benefit' },
      { id: 'd-1', type: 'p', lines: ['Doses are kept as low as reasonably achievable',
        'Benefit (diagnosis, treatment) must outweigh the risk (damage to healthy cells)',
        'Hospital staff: shielding, distance, remote control, film badges'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Tracer</b>: a radioactive isotope followed through the body (gamma, short half-life)',
        '<b>Radiotherapy</b>: high doses used to kill cancer cells'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Every choice needs radiation <b>and</b> half-life, and the reason for each',
        '“Gamma can be detected outside the body” and “less ionising” are two different points'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Which type of radiation is used in a medical tracer?', scheme: 'B1 gamma.' },
      { id: 'q2', marks: 3, tex: 'Give three properties of a suitable isotope for a medical tracer and one reason for any of them.', scheme: 'B1 gamma emitter (can be detected outside the body). B1 short half-life (a few hours), so that it does not expose the patient for long. B1 absorbed by the organ / not toxic. (any reason credited within these.)' },
      { id: 'q3', marks: 2, tex: 'Explain why an alpha emitter would not be used as a tracer.', scheme: 'B1 alpha is stopped by tissue, so it cannot be detected outside. B1 it is strongly ionising and would damage cells.' },
      { id: 'q4', marks: 2, tex: 'Explain why the gamma beam is directed at a tumour from several directions.', scheme: 'B1 the tumour gets a high total dose. B1 healthy tissue gets a lower dose.' },
      { id: 'q5', marks: 2, tex: 'A smoke alarm contains an alpha source with a long half-life. Give a reason for each choice.', scheme: 'B1 alpha ionises the air strongly and is stopped in a few cm, so it is safe. B1 long half-life, so the source does not need to be replaced.' },
      { id: 'q6', marks: 3, tex: 'Explain why beta, rather than alpha or gamma, is used to check the thickness of cardboard.', scheme: 'B1 alpha is stopped completely, so thickness makes no difference. B1 gamma passes through with almost no change. B1 beta is partly absorbed, so the amount that gets through depends on the thickness.' },
      { id: 'q7', marks: 2, tex: 'Why is a source with a short half-life unsuitable for a thickness gauge?', scheme: 'B1 the activity would fall noticeably while it was being used. B1 so the reading would change even if the thickness were the same.' },
      { id: 'q8', marks: 4, tex: 'Compare the use of a gamma beam outside the body with a small beta source inside the tumour to treat cancer.', scheme: 'B1 gamma is penetrating so can be directed from outside. B1 but it passes through healthy tissue too. B1 beta has a short range so most energy is absorbed in the tumour. B1 but a source inside needs an operation / must be removed or allowed to decay.' },
      { id: 'q9', marks: 6, tex: 'A hospital has isotopes A (gamma, half-life 6 hours), B (alpha, half-life 3 days) and C (beta, half-life 8 years). Discuss which one is best as a tracer in a kidney scan and why the others are less suitable.', scheme: 'Levels marking. Indicative content: tracer must be detected outside the body: gamma passes out, alpha and beta mostly stopped by tissue; weakly ionising is less harmful: gamma least, alpha most; half-life: 6 hours is long enough for the scan and short enough that the dose is small; 3 days longer than needed; 8 years would expose the patient for years; must be non-toxic and absorbed by the kidney; conclusion A. Level 3 (5–6): all three isotopes considered with both radiation and half-life and a justified choice. Level 2 (3–4): some properties linked to the choice. Level 1 (1–2): simple statements.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
