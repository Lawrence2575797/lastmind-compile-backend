/* Lesson: Contamination, irradiation and background radiation (AQA GCSE Physics 8463, 4.4.2.4, 4.4.3.1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'radiation-hazards',
    subject: 'physics',
    title: 'Contamination, irradiation and background radiation',
    spec: ['4.4.2.4', '4.4.3.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Alpha is the most ionising; gamma is the most penetrating',
        'Ionisation removes electrons from atoms, so it can break molecules in cells',
        'Half-life decides how long a source stays active',
        '1 sievert (Sv) = 1000 mSv'] },

      { id: 'b-h', type: 'h', text: 'Irradiation and contamination' },
      { id: 'b-1', type: 'p', lines: ['<b>Irradiation</b>: an object is <b>exposed to</b> radiation from a source',
        '>it does <b>not</b> become radioactive',
        '>it stops when the source is taken away',
        '>protect: shielding, distance, short exposure time',
        '<b>Contamination</b>: <b>unwanted radioactive atoms</b> get onto or inside the object',
        '>they keep emitting radiation there until they decay or are removed',
        '>protect: gloves, protective clothing, wash it off, seal the source in a box'] },
      { id: 'b-fig', type: 'fig', geo: { w: 540, h: 238, view: [0, 12, 0, 4.8], items: [{ t: 'circle', c: [1.4, 2.4], r: 0.4, fill: 'redSoft', color: 'red' }, { t: 'text', at: [1.4, 1.7], text: 'source', color: 'red' }, { t: 'seg', a: [2, 1.6], b: [4, 1.6], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [2, 2.4], b: [4, 2.4], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [2, 3.2], b: [4, 3.2], color: 'red', arrow: true, w: 1.6 }, { t: 'circle', c: [4.9, 3.6], r: 0.45, fill: 'white', color: 'ink', w: 2 }, { t: 'poly', pts: [[4.9, 3.15], [4.9, 1.6], [4.4, 0.7]], color: 'ink', open: true, w: 2 }, { t: 'seg', a: [4.9, 1.6], b: [5.4, 0.7], color: 'ink', w: 2 }, { t: 'seg', a: [4.4, 2.5], b: [5.4, 2.5], color: 'ink', w: 2 }, { t: 'text', at: [4.6, 0.2], text: 'irradiation', color: 'ink' }, { t: 'circle', c: [9.5, 3.6], r: 0.45, fill: 'white', color: 'ink', w: 2 }, { t: 'poly', pts: [[9.5, 3.15], [9.5, 1.6], [9, 0.7]], color: 'ink', open: true, w: 2 }, { t: 'seg', a: [9.5, 1.6], b: [10, 0.7], color: 'ink', w: 2 }, { t: 'seg', a: [9, 2.5], b: [10, 2.5], color: 'ink', w: 2 }, { t: 'dot', at: [9.2, 2.5], color: 'red', r: 4 }, { t: 'dot', at: [9.5, 2], color: 'red', r: 4 }, { t: 'dot', at: [9.8, 2.5], color: 'red', r: 4 }, { t: 'dot', at: [9.35, 3.5], color: 'red', r: 4 }, { t: 'dot', at: [9.7, 3.7], color: 'red', r: 4 }, { t: 'dot', at: [9.5, 1.2], color: 'red', r: 4 }, { t: 'text', at: [9.5, 0.2], text: 'contamination', color: 'ink' }] }, alt: 'Two people. One stands in front of a source with rays reaching them, labelled irradiation. The other has dots of radioactive atoms on the skin, labelled contamination.' },

      { id: 'c-h', type: 'h', text: 'Hazards' },
      { id: 'c-1', type: 'p', lines: ['Which is more dangerous depends on the radiation',
        '><b>outside</b> the body: gamma and beta reach organs; alpha is stopped by skin, so least dangerous',
        '><b>inside</b> the body (breathed in or eaten): <b>alpha</b> is most dangerous, as it is the most ionising and all its energy is absorbed nearby; gamma mostly passes out',
        'Ionising radiation can damage <b>DNA</b> in cells → <b>mutations</b> → cancer, or kill cells (radiation sickness)'] },

      { id: 'd-h', type: 'h', text: 'Background radiation' },
      { id: 'd-1', type: 'p', lines: ['Always around us, from',
        '><b>natural</b>: rocks (e.g. granite, releasing radon gas), cosmic rays from space, food and living things',
        '><b>man-made</b>: fallout from nuclear weapons tests and accidents, and medical sources (X-rays)',
        'Level depends on <b>occupation</b> and <b>location</b>',
        '>e.g. a pilot receives more cosmic rays; places built on granite have more radon'] },

      { id: 'e-h', type: 'h', text: 'Dose' },
      { id: 'e-1', type: 'p', lines: ['<b>Radiation dose</b> measures the risk of harm from radiation, in <b>sieverts</b> (Sv) or millisieverts (mSv)',
        '>depends on the type of radiation and the part of the body',
        'Scientists <b>publish</b> results about its effects so that others can check them: <b>peer review</b>'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['A person receives 2.4 mSv in a year. 1.2 mSv comes from radon.',
        '>percentage from radon: $1.2 \\div 2.4 \\times 100 =$ <b>50%</b>'] },

      { id: 'f-h', type: 'h', text: 'Reducing the risk' },
      { id: 'f-safe', type: 'box', kind: 'practical', title: 'Working with sources', lines: ['Use tongs: keeps the source at a distance, as the dose falls with distance',
        'Keep the source in a lead-lined box, and only take it out for a short time',
        'Never point it at a person; do not eat or drink nearby',
        'Wash hands afterwards: removes any contamination',
        'Wear a film badge to measure the dose'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Irradiation</b>: exposed to radiation; the object is not made radioactive',
        '<b>Contamination</b>: radioactive atoms on or in the object',
        '<b>Background radiation</b>: radiation always around us, from natural and man-made sources'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Use the right word: irradiated objects are <b>not</b> radioactive',
        'Compare hazards: outside vs inside, and ionising vs penetrating',
        'Peer review = other scientists check the findings'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'What is the difference between contamination and irradiation?', scheme: 'B1 contamination: radioactive atoms on or in the object. B1 irradiation: the object is exposed to radiation (without becoming radioactive).' },
      { id: 'q2', marks: 2, tex: 'Name two sources of natural background radiation.', scheme: 'B1 each, any two: rocks / radon; cosmic rays; food / living things.' },
      { id: 'q3', marks: 1, tex: 'What is the unit of radiation dose?', scheme: 'B1 sievert (Sv) or millisievert (mSv).' },
      { id: 'q4', marks: 3, tex: 'Explain why an alpha source is not very dangerous outside the body but is very dangerous if it is breathed in.', scheme: 'B1 alpha is stopped by skin / a few cm of air. B1 inside the body it is close to living cells. B1 it is strongly ionising, so damages the cells.' },
      { id: 'q5', marks: 2, tex: 'Explain why a technician handles a radioactive source with tongs.', scheme: 'B1 to keep the source at a greater distance from the body. B1 so the dose received is smaller.' },
      { id: 'q6', marks: 2, tex: 'A worker’s clothes have been contaminated by a radioactive powder. Give two actions that reduce the risk.', scheme: 'B1 remove the clothes / wash the skin. B1 measure the dose, dispose of clothing safely, keep others away (any).' },
      { id: 'q7', marks: 2, tex: 'Why should the results of research into the effects of radiation be published?', scheme: 'B1 so that other scientists can check / repeat them. B1 peer review makes the conclusions more reliable.' },
      { id: 'q8', marks: 3, tex: 'A student works with a gamma source for 30 minutes at a dose rate of 0.020 mSv per hour. The yearly background is 2.4 mSv. Calculate the dose received as a percentage of the yearly background.', scheme: 'M1 0.020 × 0.50 = 0.010 mSv. M1 ÷ 2.4 × 100. A1 0.42%.' },
      { id: 'q9', marks: 4, tex: 'Discuss whether a gamma source or an alpha source is more dangerous to a person (a) standing a metre away, and (b) who has swallowed it.', scheme: 'B1 (a) gamma: penetrates the body. B1 alpha cannot reach, stopped by air / skin. B1 (b) alpha: strongly ionising, all energy absorbed by nearby cells. B1 gamma mostly passes out of the body with less ionisation.' },
      { id: 'q10', marks: 3, tex: 'A nurse works near patients treated with gamma sources. Give three ways to reduce the dose received, and say why each works.', scheme: 'B1 stand further away: the radiation spreads out so less is absorbed. B1 spend less time nearby: less radiation is absorbed in total. B1 use lead shielding: it absorbs much of the gamma.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
