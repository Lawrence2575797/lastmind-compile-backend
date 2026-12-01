/* Lesson: The brain and the eye (AQA GCSE Biology 8461, 4.5.2.2, 4.5.2.3). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var d = Math.PI / 180;
  var arcPts = function (cx, cy, r, a0, a1) { var p = []; for (var a = a0; a <= a1 + 0.01; a += 6) p.push([cx + r * Math.cos(a * d), cy + r * Math.sin(a * d)]); return p; };
  // a ray-diagram eye: an outline, a lens, and two rays meeting at a point
  var rayEye = function (focusX, label, col) {
    return { w: 260, h: 190, view: [0, 10, 0, 7], items: [
      { t: 'poly', pts: arcPts(6, 3.5, 2.6, -150, 150), open: true, color: M, w: 2 },
      { t: 'poly', pts: [[3.9, 3.5], [4.1, 4.6], [4.3, 3.5], [4.1, 2.4]], fill: 'navySoft', color: B },
      { t: 'seg', a: [0.3, 4.4], b: [4.1, 4.4], color: col, w: 1.6 }, { t: 'seg', a: [0.3, 2.6], b: [4.1, 2.6], color: col, w: 1.6 },
      { t: 'seg', a: [4.1, 4.4], b: [focusX, 3.5], color: col, w: 1.6 }, { t: 'seg', a: [4.1, 2.6], b: [focusX, 3.5], color: col, w: 1.6 },
      { t: 'dot', at: [focusX, 3.5], r: 3.5, color: col },
      { t: 'text', at: [5, 0.4], text: label, color: col, small: true },
    ] };
  };
  var LESSON = {
    id: 'brain-eye',
    subject: 'biology',
    title: 'The brain and the eye',
    spec: ['4.5.2.2', '4.5.2.3'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The brain' },
      { id: 'a-1', type: 'p', lines: ['The brain controls complex behaviour',
        '>it is made of billions of interconnected neurones, with different regions carrying out different functions'] },
      { id: 'a-fig', type: 'fig', geo: {
        w: 460, h: 280, view: [0, 12, 0, 8],
        items: [
          { t: 'poly', pts: arcPts(5.6, 3.0, 3.8, 0, 180), fill: 'greenSoft', color: G, w: 2.4 },
          { t: 'poly', pts: arcPts(7.6, 2.4, 1.3, 180, 360).concat([[8.9, 2.4]]), fill: 'navySoft', color: B, w: 2 },
          { t: 'rect', x0: 5.4, y0: 0.2, x1: 6.4, y1: 2.6, fill: 'redSoft', color: 'red', round: 20 },
        ] },
        callouts: [
          { at: [5.0, 5.6], lines: ['<b>Cerebral cortex</b>: consciousness, intelligence, memory and language'] },
          { at: [8.4, 1.6], lines: ['<b>Cerebellum</b>: coordinates muscular activity, such as balance'] },
          { at: [5.9, 0.8], lines: ['<b>Medulla</b>: controls unconscious activities, such as heartbeat and breathing'] },
        ],
        alt: 'A side view of the brain: the large wrinkled cerebral cortex on top, the cerebellum at the back underneath, and the medulla at the base joining the spinal cord.' },
      { id: 'a-2', type: 'p', lines: ['<b>Higher tier</b>: investigating the brain',
        '>neuroscientists have mapped regions to functions by studying patients with brain damage, by electrically stimulating different parts of the brain, and by <b>MRI scanning</b>',
        '>the brain is complex and delicate, so brain disorders are very difficult to investigate and treat',
        '>>treatments (surgery, drugs) risk damaging other regions; many functions involve several regions; it is hard to reach without harm; consent can be an issue'] },

      { id: 'b-h', type: 'h', text: 'The eye' },
      { id: 'b-1', type: 'p', lines: ['The eye is a sense organ: its receptors are sensitive to light intensity and colour'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 480, h: 300, view: [0, 13, 0, 8.2],
        items: [
          { t: 'circle', c: [7, 4.1], r: 3.6, fill: 'white', color: M, w: 3 },
          { t: 'poly', pts: arcPts(3.2, 4.1, 1.2, 100, 260), open: true, color: B, w: 2.4 },
          { t: 'poly', pts: [[3.9, 4.1], [4.3, 5.3], [4.7, 4.1], [4.3, 2.9]], fill: 'navySoft', color: B, w: 1.8 },
          { t: 'seg', a: [4.0, 5.4], b: [4.0, 6.2], color: 'red', w: 3 }, { t: 'seg', a: [4.0, 2.8], b: [4.0, 2.0], color: 'red', w: 3 },
          { t: 'seg', a: [4.3, 5.3], b: [4.4, 6.4], color: M, w: 1 }, { t: 'seg', a: [4.3, 2.9], b: [4.4, 1.8], color: M, w: 1 },
          { t: 'poly', pts: arcPts(7, 4.1, 3.4, -60, 60), open: true, color: G, w: 3 },
          { t: 'rect', x0: 10.4, y0: 3.7, x1: 12.6, y1: 4.5, fill: 'greenSoft', color: G },
        ] },
        callouts: [
          { at: [2.4, 4.8], lines: ['<b>Cornea</b>: transparent; refracts light into the eye'] },
          { at: [4.0, 5.9], lines: ['<b>Iris</b>: muscles control the size of the pupil, and so how much light enters'] },
          { at: [4.3, 4.1], lines: ['<b>Lens</b>: focuses light onto the retina'] },
          { at: [4.4, 1.9], lines: ['<b>Ciliary muscles</b> and <b>suspensory ligaments</b>: change the shape of the lens'] },
          { at: [9.6, 6.0], lines: ['<b>Retina</b>: contains the receptor cells sensitive to light intensity and colour'] },
          { at: [12.6, 4.1], lines: ['<b>Optic nerve</b>: carries impulses from the retina to the brain'] },
          { at: [7, 0.5], lines: ['<b>Sclera</b>: the tough white outer layer that protects the eye'] },
        ],
        alt: 'A cross-section of the eye: the cornea at the front, the iris around the pupil, the lens held by suspensory ligaments and ciliary muscles, the retina lining the back, the optic nerve leaving at the back, and the tough sclera around the outside.' },
      { id: 'b-2', type: 'p', lines: ['<b>Adapting to dim light</b>: the iris muscles make the pupil wider, letting more light in',
        '>in bright light the pupil gets smaller, protecting the retina'] },

      { id: 'c-h', type: 'h', text: 'Accommodation: focusing near and far' },
      { id: 'c-1', type: 'p', lines: ['<b>Accommodation</b> is the process of changing the shape of the lens to focus on near or distant objects',
        'To focus on a <b>near</b> object',
        '>the ciliary muscles <b>contract</b>',
        '>the suspensory ligaments <b>loosen</b>',
        '>the lens becomes <b>thicker</b> and refracts light rays <b>strongly</b>',
        'To focus on a <b>distant</b> object',
        '>the ciliary muscles <b>relax</b>',
        '>the suspensory ligaments are <b>pulled tight</b>',
        '>the lens is pulled <b>thin</b> and refracts light rays only <b>slightly</b>'] },

      { id: 'd-h', type: 'h', text: 'Defects of vision' },
      { id: 'd-fig', type: 'fig', geos: [rayEye(7.4, 'myopia: focuses in front of the retina', 'red'), rayEye(9.6, 'hyperopia: would focus behind it', 'red')],
        alt: 'Two eyes with parallel rays entering. In myopia the rays meet in front of the retina; in hyperopia they would meet behind it.' },
      { id: 'd-1', type: 'p', lines: ['In both, light rays do not focus on the retina, so the image is blurred',
        '<b>Myopia</b> (short-sightedness): distant objects are blurred',
        '>the lens is too thick or the eyeball too long, so light focuses in front of the retina',
        '>corrected with a <b>concave</b> (diverging) lens, which spreads the rays out a little first',
        '<b>Hyperopia</b> (long-sightedness): near objects are blurred',
        '>the lens is too thin or the eyeball too short, so light would focus behind the retina',
        '>corrected with a <b>convex</b> (converging) lens, which bends the rays inwards first',
        'Treatments: spectacle lenses; hard and soft <b>contact lenses</b>; <b>laser surgery</b> to change the shape of the cornea; a <b>replacement lens</b> in the eye'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Accommodation</b>: the process of changing the shape of the lens to focus on near or distant objects',
        '<b>Myopia</b>: short-sightedness, in which light focuses in front of the retina',
        '<b>Hyperopia</b>: long-sightedness, in which light focuses behind the retina'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Accommodation: three steps in order — ciliary muscles, suspensory ligaments, lens shape and refraction',
        'Near → contract, loosen, thick, strongly; far → relax, tight, thin, slightly',
        'Brain regions: name the region <b>and</b> its function'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Give the function of the cerebral cortex, the cerebellum and the medulla.', scheme: 'B1 for cerebral cortex: consciousness / intelligence / memory / language. B1 for cerebellum: coordination of muscular activity / balance. B1 for medulla: unconscious activities, e.g. heartbeat / breathing.' },
      { id: 'q2', marks: 3, tex: '(Higher) Describe three methods neuroscientists have used to map the regions of the brain.', scheme: 'B1 for studying patients with brain damage. B1 for electrically stimulating parts of the brain. B1 for MRI scanning.' },
      { id: 'q3', marks: 2, tex: '(Higher) Explain why brain disorders are difficult to treat.', scheme: 'B1 for the brain is complex / many regions involved in one function. B1 for it is delicate / easily damaged / hard to reach without damaging other tissue.' },
      { id: 'q4', marks: 4, tex: 'Describe how the eye focuses on a near object.', scheme: 'B1 for ciliary muscles contract. B1 for suspensory ligaments loosen / slacken. B1 for lens becomes thicker / more rounded. B1 for refracts light more strongly (onto the retina).' },
      { id: 'q5', marks: 3, tex: 'Describe how the eye focuses on a distant object.', scheme: 'B1 for ciliary muscles relax. B1 for suspensory ligaments pulled tight. B1 for lens pulled thin, refracting light only slightly.' },
      { id: 'q6', marks: 3, tex: 'Explain what causes myopia and how it is corrected.', scheme: 'B1 for light is focused in front of the retina (lens too thick / eyeball too long). B1 for distant objects appear blurred. B1 for corrected with a concave / diverging lens (or contact lens / laser surgery).' },
      { id: 'q7', marks: 2, tex: 'Give the function of the retina and of the optic nerve.', scheme: 'B1 for retina: contains receptors / light-sensitive cells (for light intensity and colour). B1 for optic nerve: carries impulses to the brain.' },
      { id: 'q8', marks: 2, tex: 'Explain how the eye adjusts to dim light.', scheme: 'B1 for the iris (muscles) make the pupil larger / dilate. B1 for so more light enters the eye.' },
      { id: 'q9', marks: 2, tex: 'Give two treatments for defects of vision other than spectacles.', scheme: 'B1 each, any two: contact lenses (hard or soft); laser surgery to reshape the cornea; replacement lens.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
