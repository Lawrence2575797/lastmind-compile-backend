/* Lesson: Uses and dangers of electromagnetic waves (AQA GCSE Physics 8463, 4.6.2.3, 4.6.2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'em-uses',
    subject: 'physics',
    title: 'Uses and dangers of electromagnetic waves',
    spec: ['4.6.2.3', '4.6.2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Order: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma',
        'Shorter wavelength, higher frequency',
        'Materials absorb or transmit different wavelengths differently'] },

      { id: 'b-h', type: 'h', text: 'Uses, and why the wave is suitable' },
      { id: 'b-1', type: 'p', lines: ['Each use depends on how the wave is absorbed or transmitted'] },
      { id: 'b-pr', type: 'box', kind: 'practical', ordered: true, title: 'Uses and why', lines: ['<b>Radio</b>: television and radio; long wavelengths bend round hills and reflect off the atmosphere; not ionising',
        '<b>Microwave</b>: satellite communications, cooking food; pass through the atmosphere; some wavelengths absorbed by water molecules',
        '<b>Infrared</b>: electrical heaters, cooking food, infrared cameras; absorbed at surfaces and heats them; emitted by warm objects',
        '<b>Visible light</b>: fibre optic communication; reflected along the inside of a fibre; travels fast and carries a lot of data',
        '<b>Ultraviolet</b>: energy-efficient lamps, sun tanning, detecting forged bank notes; absorbed by some materials which then emit visible light (fluorescence)',
        '<b>X-rays</b>: medical imaging and treatment; pass through soft tissue, absorbed by bone',
        '<b>Gamma</b>: sterilising equipment, medical imaging and treatment (radiotherapy); very penetrating, kills cells and microbes',
        'Higher: why each is suitable',
        '>microwaves penetrate a few cm into food, so heat it inside; infrared heats only the surface and conduction carries energy inwards'] },

      { id: 'c-h', type: 'h', text: 'Optical fibres' },
      { id: 'c-1', type: 'p', lines: ['Light reflects inside from side to side along the fibre, so little energy is lost'] },
      { id: 'c-fig', type: 'fig', geo: { w: 460, h: 159, view: [0, 11, 0, 3.2], items: [{ t: 'poly', pts: [[0.8, 2.4], [10.4, 2.4]], color: 'ink', open: true, w: 2 }, { t: 'poly', pts: [[0.8, 0.8], [10.4, 0.8]], color: 'ink', open: true, w: 2 }, { t: 'poly', pts: [[0.8, 1.6], [2.2, 2.4], [4.6, 0.8], [7, 2.4], [9.4, 0.8], [10.4, 1.5]], color: 'red', open: true, w: 2 }, { t: 'seg', a: [9.9, 1.2], b: [10.4, 1.5], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [5.6, 2.9], text: 'light reflects along the fibre', color: 'ink' }] }, alt: 'Light entering an optical fibre and reflecting repeatedly from its walls.' },

      { id: 'd-h', type: 'h', text: 'Hazards in more detail' },
      { id: 'd-1', type: 'p', lines: ['Infrared: skin burns',
        'Microwaves: may heat body tissue (absorbed by water)',
        'Ultraviolet: skin ages prematurely; sunburn; skin cancer; eye damage',
        'X-rays, gamma: ionising → mutations → cancer; large dose kills cells'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Comparing dose', lines: ['A chest X-ray is about 0.1 mSv; a yearly background 2.4 mSv',
        '>that is $0.1 \\div 2.4 =$ 4% of a year’s background: a <b>small</b> risk compared with the benefit'] },

      { id: 'e-h', type: 'h', text: 'Safety in use' },
      { id: 'e-1', type: 'p', lines: ['Radiographer: stands behind a lead screen, distance, short exposure',
        'Patient: only the part needed is exposed',
        'Sun: sunscreen absorbs ultraviolet, clothing, shade'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Learn one use and reason for each group, and one hazard for ultraviolet, X-ray, gamma'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['A use is not enough: say why that wave suits it',
        '“Absorbed by water” is why a microwave cooks',
        'Do not confuse infrared and ultraviolet'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Give one use of infrared radiation.', scheme: 'B1 electrical heaters / cooking / thermal cameras.' },
      { id: 'q2', marks: 2, tex: 'Explain why X-rays are used to make images of broken bones.', scheme: 'B1 X-rays pass through soft tissue. B1 but are absorbed by bone, so bone shows up.' },
      { id: 'q3', marks: 2, tex: 'Why do microwave ovens cook food throughout, rather than only at the surface?', scheme: 'B1 microwaves penetrate a few cm into the food. B1 they are absorbed by water (or fat), which is heated.' },
      { id: 'q4', marks: 2, tex: 'Explain why visible light is used in optical fibres.', scheme: 'B1 it is reflected inside the fibre (along it). B1 carries data quickly with little energy loss.' },
      { id: 'q5', marks: 2, tex: 'Ultraviolet light can be used to find forged bank notes. Explain how.', scheme: 'B1 the genuine note contains a substance that absorbs ultraviolet. B1 and emits visible light (fluoresces), so the pattern shows.' },
      { id: 'q6', marks: 3, tex: 'Describe the dangers to the skin of ultraviolet radiation, and give one way of reducing the risk.', scheme: 'B1 sunburn / ageing. B1 skin cancer. B1 sunscreen / clothing / shade.' },
      { id: 'q7', marks: 2, tex: 'Give two ways in which a radiographer reduces their exposure to X-rays.', scheme: 'B1 lead screen / stand behind shielding. B1 distance / short exposure time.' },
      { id: 'q8', marks: 4, tex: 'Compare the use of microwaves and infrared in cooking, and explain why a metal tray must not be put in a microwave oven.', scheme: 'B1 microwaves are absorbed by water in the food to a depth of a few cm. B1 infrared is absorbed at the surface, and conduction carries energy inwards. B1 so microwaves heat more of the food at once. B1 metal reflects microwaves / large currents and sparks occur.' },
      { id: 'q9', marks: 4, tex: 'Explain why gamma rays can be used both to cause harm and to treat cancer.', scheme: 'B1 they are ionising, so damage DNA in cells and can cause cancer. B1 a high, focused dose kills cancer cells. B1 the beam is directed at the tumour (from several directions). B1 so healthy tissue gets less, and the benefit outweighs the risk.' },
      { id: 'q10', marks: 6, tex: 'A hospital uses X-rays for imaging, gamma for treating tumours and ultraviolet to kill bacteria on instruments. Discuss how each wave is suited to its use and how risks are reduced.', scheme: 'Levels marking. Indicative content: X-rays pass through soft tissue, absorbed by bone, image; ionising, small dose, lead apron, distance; gamma: very penetrating, high energy, kills cells, directed from several angles; short exposure, shielding, controlled dose; ultraviolet: high enough energy to damage DNA in microbes and kill them, but stopped easily; eye and skin protection, closed cabinet; benefits against risks; keep dose as low as possible. Level 3 (5–6): all three with suitability and risk reduction linked. Level 2 (3–4): two explained or all three in part. Level 1 (1–2): simple statements.' },
      { id: 'q11', marks: 4, tex: 'Compare X-rays and gamma rays with ultraviolet in terms of their uses in hospitals and their hazards.', scheme: 'B1 X-rays: images of bones. B1 gamma: treating tumours / sterilising equipment. B1 ultraviolet: fluorescence or killing surface microbes; damages skin and eyes. B1 X-rays and gamma are ionising and can cause mutations and cancer.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
