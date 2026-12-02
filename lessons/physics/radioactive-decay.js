/* Lesson: Radioactive decay and nuclear radiation (AQA GCSE Physics 8463, 4.4.2.1, 4.4.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'radioactive-decay',
    subject: 'physics',
    title: 'Radioactive decay and nuclear radiation',
    spec: ['4.4.2.1', '4.4.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Nucleus: protons and neutrons; mass number $A$ on top, atomic number $Z$ below',
        'Isotopes have different numbers of neutrons; some are <b>unstable</b>',
        'Ionisation: removing electrons from atoms',
        'Frequency: how many in a given time'] },

      { id: 'b-h', type: 'h', text: 'Unstable nuclei' },
      { id: 'b-1', type: 'p', lines: ['Some nuclei are <b>unstable</b>; they give out radiation to become more stable: <b>radioactive decay</b>',
        'It is <b>random</b>: you cannot say which nucleus will decay next, or when',
        '<b>Activity</b>: the rate at which the source decays, in <b>becquerels</b> (Bq); 1 Bq = 1 decay per second',
        '<b>Count-rate</b>: decays recorded by a detector (Geiger–Müller tube) each second'] },

      { id: 'c-h', type: 'h', text: 'Types of radiation' },
      { id: 'c-1', type: 'p', lines: ['<b>Alpha</b> ($\\alpha$): 2 protons and 2 neutrons (a helium nucleus) given out of the nucleus',
        '<b>Beta</b> ($\\beta$): a fast <b>electron</b> emitted from the nucleus when a <b>neutron turns into a proton</b>',
        '<b>Gamma</b> ($\\gamma$): an electromagnetic wave from the nucleus',
        '<b>Neutron</b> (n): some nuclei emit a neutron'] },
      { id: 'c-fig', type: 'fig', geo: { w: 540, h: 229, view: [0, 12, 0, 4.6], items: [{ t: 'seg', a: [0.4, 3.7], b: [3.3, 3.7], color: 'red', arrow: true, w: 2.6 }, { t: 'seg', a: [0.4, 2.3], b: [5.9, 2.3], color: 'navy', arrow: true, w: 2.6 }, { t: 'seg', a: [0.4, 0.9], b: [11.6, 0.9], color: 'green', arrow: true, w: 2.6 }, { t: 'rect', x0: 3.4, y0: 0.3, x1: 3.7, y1: 4.3, fill: 'white', color: 'ink' }, { t: 'rect', x0: 6, y0: 0.3, x1: 6.5, y1: 4.3, fill: 'mutedSoft', color: 'muted' }, { t: 'rect', x0: 9.4, y0: 0.3, x1: 10.6, y1: 4.3, fill: 'muted', color: 'ink' }, { t: 'text', at: [0.5, 4.05], text: 'alpha', color: 'red', pos: 'e', dx: -4 }, { t: 'text', at: [0.5, 2.65], text: 'beta', color: 'navy', pos: 'e', dx: -4 }, { t: 'text', at: [0.5, 1.25], text: 'gamma', color: 'green', pos: 'e', dx: -4 }, { t: 'text', at: [3.5, 4.5], text: 'paper', color: 'ink', pos: 'n', dy: 2 }, { t: 'text', at: [6.3, 4.5], text: 'aluminium', color: 'ink', pos: 'n', dy: 2 }, { t: 'text', at: [10, 4.5], text: 'thick lead', color: 'ink', pos: 'n', dy: 2 }] }, alt: 'Penetration of radiation: alpha stopped by paper, beta passing through paper but stopped by a few millimetres of aluminium, gamma passing through both but reduced by thick lead.' },
      { id: 'c-2', type: 'p', lines: ['<b>Range in air</b>: alpha a few cm; beta a few metres; gamma very long',
        '<b>Ionising power</b>: alpha strongest, then beta, then gamma weakest',
        '<b>Stopped by</b>: alpha paper or skin; beta a few mm of aluminium; gamma several cm of lead',
        '>why alpha is stopped easily: it is the biggest and most charged, so it interacts with many atoms and loses its energy quickly',
        'Harm depends on both'] },

      { id: 'd-h', type: 'h', text: 'Nuclear equations' },
      { id: 'd-1', type: 'p', lines: ['Totals must match: <b>mass numbers</b> and <b>atomic numbers</b> balance on both sides',
        'Alpha decay: mass −4, atomic number −2'] },
      { id: 'd-eq', type: 'eq', tex: '^{219}_{86}\\text{Rn} \\rightarrow {}^{215}_{84}\\text{Po} + {}^{4}_{2}\\text{He}' },
      { id: 'd-2', type: 'p', lines: ['Beta decay: mass <b>unchanged</b>, atomic number <b>+1</b>'] },
      { id: 'd-eq2', type: 'eq', tex: '^{14}_{6}\\text{C} \\rightarrow {}^{14}_{7}\\text{N} + {}^{0}_{-1}\\text{e}' },
      { id: 'd-3', type: 'p', lines: ['Why: a neutron becomes a proton, so the total number of particles stays the same but one more proton',
        'Gamma: no change in mass number or atomic number, but the nucleus loses energy',
        'Neutron emission: mass number −1, atomic number unchanged'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['Uranium-238 ($Z$ = 92) emits an alpha particle',
        '>mass: 238 − 4 = 234; atomic number: 92 − 2 = 90',
        '>$^{238}_{92}\\text{U} \\rightarrow {}^{234}_{90}\\text{Th} + {}^{4}_{2}\\text{He}$'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Activity</b>: rate of decay, in becquerels (Bq)',
        'Alpha: 2p + 2n; beta: electron from the nucleus; gamma: electromagnetic wave',
        'Alpha: −4, −2; beta: 0, +1; gamma: 0, 0'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['A beta particle comes from the <b>nucleus</b>, not from an energy level',
        'Random means you cannot predict which or when; but you can predict how many of a large number',
        'Check that top and bottom numbers add up on both sides'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is the unit of activity?', scheme: 'B1 becquerel (Bq).' },
      { id: 'q2', marks: 2, tex: 'What is an alpha particle made of?', scheme: 'B1 two protons. B1 two neutrons.' },
      { id: 'q3', marks: 3, tex: 'Name the radiation that (a) is stopped by paper, (b) is stopped by a few millimetres of aluminium, (c) is only reduced by thick lead.', scheme: 'B1 alpha. B1 beta. B1 gamma.' },
      { id: 'q4', marks: 2, tex: 'Radium-226 ($Z$ = 88) decays by emitting an alpha particle. Give the mass number and atomic number of the new nucleus.', scheme: 'B1 222. B1 86.' },
      { id: 'q5', marks: 2, tex: 'Strontium-90 ($Z$ = 38) emits a beta particle. Give the mass number and atomic number of the new nucleus.', scheme: 'B1 90. B1 39.' },
      { id: 'q6', marks: 3, tex: 'Compare the ionising power and range in air of alpha, beta and gamma radiation.', scheme: 'B1 alpha: most ionising, shortest range. B1 beta: between. B1 gamma: least ionising, longest range.' },
      { id: 'q7', marks: 2, tex: 'Explain what is meant by saying radioactive decay is random.', scheme: 'B1 it cannot be predicted which nucleus will decay next. B1 or when a particular nucleus will decay.' },
      { id: 'q8', marks: 4, tex: 'Describe an experiment to find which types of radiation a source emits.', scheme: 'B1 measure the background count-rate and the count-rate near the source with a Geiger–Müller tube. B1 put paper between: if the count-rate falls, alpha present. B1 put a few mm of aluminium: if it falls further, beta present. B1 if counts remain above background, gamma present (accept source kept at a fixed distance / safety: tongs, shielding).' },
      { id: 'q9', marks: 3, tex: 'A nucleus emits a beta particle and then a gamma ray. Explain how its number of protons and of neutrons changes at each stage.', scheme: 'B1 beta: a neutron becomes a proton, so one fewer neutron and one more proton. B1 the mass number stays the same. B1 gamma: no change in either; only energy is lost.' },
      { id: 'q10', marks: 3, tex: 'Compare alpha, beta and gamma radiation in terms of what will stop them.', scheme: 'B1 alpha: a few cm of air or paper. B1 beta: a few mm of aluminium. B1 gamma: greatly reduced by thick lead or concrete.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
