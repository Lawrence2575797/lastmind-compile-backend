/* Lesson: Static electricity and electric fields (AQA GCSE Physics 8463, 4.2.5.1, 4.2.5.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'static-electricity',
    subject: 'physics',
    title: 'Static electricity and electric fields',
    spec: ['4.2.5.1', '4.2.5.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Electrons are negative, protons positive; in a neutral object the numbers are equal',
        'Only <b>electrons</b> can move from one object to another by rubbing',
        'Insulators do not let charge flow; conductors do',
        'Non-contact force: acts without touching'] },

      { id: 'b-h', type: 'h', text: 'Charging by friction' },
      { id: 'b-1', type: 'p', lines: ['Rub two <b>insulators</b> together',
        '>electrons are rubbed off one and move onto the other',
        '>the one that <b>gains</b> electrons becomes <b>negative</b>',
        '>the one that <b>loses</b> electrons becomes <b>positive</b>, by an <b>equal</b> amount'] },
      { id: 'b-fig', type: 'fig', geo: { w: 480, h: 231, view: [0, 10, 0, 4.4], items: [{ t: 'rect', x0: 0.5, y0: 2.75, x1: 3.9, y1: 3.65, fill: 'white', color: 'ink', round: 6 }, { t: 'text', at: [2.2, 3.2], text: '+ − + − + −', color: 'ink' }, { t: 'rect', x0: 0.5, y0: 0.95, x1: 3.9, y1: 1.85, fill: 'white', color: 'ink', round: 6 }, { t: 'text', at: [2.2, 1.4], text: '+ − + − + −', color: 'ink' }, { t: 'text', at: [2.2, 4], text: 'rod: neutral', color: 'muted' }, { t: 'text', at: [2.2, 0.6], text: 'cloth: neutral', color: 'muted' }, { t: 'seg', a: [4.3, 2.3], b: [5.6, 2.3], color: 'muted', arrow: true, w: 2.4 }, { t: 'text', at: [4.95, 2.7], text: 'rub', color: 'muted' }, { t: 'rect', x0: 5.9, y0: 2.75, x1: 9.3, y1: 3.65, fill: 'navySoft', color: 'ink', round: 6 }, { t: 'text', at: [7.6, 3.2], text: '− − + − − −', color: 'ink' }, { t: 'rect', x0: 5.9, y0: 0.95, x1: 9.3, y1: 1.85, fill: 'redSoft', color: 'ink', round: 6 }, { t: 'text', at: [7.6, 1.4], text: '+ − + + + +', color: 'ink' }, { t: 'text', at: [7.6, 4], text: 'rod: negative', color: 'navy' }, { t: 'text', at: [7.6, 0.6], text: 'cloth: positive', color: 'red' }, { t: 'seg', a: [7.6, 1.95], b: [7.6, 2.65], color: 'navy', arrow: true, w: 2.4 }] }, alt: 'A cloth and a plastic rod before and after rubbing. Before, both have equal numbers of plus and minus signs. After, electrons have moved from the cloth to the rod, so the rod is negative and the cloth is positive.' },
      { id: 'b-2', type: 'p', lines: ['Protons never move: they are fixed in the nucleus',
        'Conductors do not hold charge unless insulated, because charge flows away through your hand to earth'] },

      { id: 'c-h', type: 'h', text: 'Forces between charges' },
      { id: 'c-1', type: 'p', lines: ['Two charged objects exert a <b>non-contact force</b> on each other',
        '><b>like</b> charges <b>repel</b>',
        '><b>opposite</b> charges <b>attract</b>',
        'The force gets <b>stronger</b> as they come closer'] },

      { id: 'd-h', type: 'h', text: 'Electric fields' },
      { id: 'd-1', type: 'p', lines: ['A charged object creates an <b>electric field</b> around it: the region where another charged object feels a force',
        '>strongest close to the object; gets weaker further away',
        '>the arrow on a field line shows the direction of the force on a <b>positive</b> charge'] },
      { id: 'd-fig', type: 'fig', geo: { w: 460, h: 231, view: [0, 10, 0, 4.6], items: [{ t: 'seg', a: [3.15, 2.3], b: [4.4, 2.3], color: 'red', arrow: true, w: 1.8 }, { t: 'seg', a: [2.96, 2.76], b: [3.844, 3.644], color: 'red', arrow: true, w: 1.8 }, { t: 'seg', a: [2.5, 2.95], b: [2.5, 4.2], color: 'red', arrow: true, w: 1.8 }, { t: 'seg', a: [2.04, 2.76], b: [1.156, 3.644], color: 'red', arrow: true, w: 1.8 }, { t: 'seg', a: [1.85, 2.3], b: [0.6, 2.3], color: 'red', arrow: true, w: 1.8 }, { t: 'seg', a: [2.04, 1.84], b: [1.156, 0.956], color: 'red', arrow: true, w: 1.8 }, { t: 'seg', a: [2.5, 1.65], b: [2.5, 0.4], color: 'red', arrow: true, w: 1.8 }, { t: 'seg', a: [2.96, 1.84], b: [3.844, 0.956], color: 'red', arrow: true, w: 1.8 }, { t: 'seg', a: [9.4, 2.3], b: [8.15, 2.3], color: 'navy', arrow: true, w: 1.8 }, { t: 'seg', a: [8.844, 3.644], b: [7.96, 2.76], color: 'navy', arrow: true, w: 1.8 }, { t: 'seg', a: [7.5, 4.2], b: [7.5, 2.95], color: 'navy', arrow: true, w: 1.8 }, { t: 'seg', a: [6.156, 3.644], b: [7.04, 2.76], color: 'navy', arrow: true, w: 1.8 }, { t: 'seg', a: [5.6, 2.3], b: [6.85, 2.3], color: 'navy', arrow: true, w: 1.8 }, { t: 'seg', a: [6.156, 0.956], b: [7.04, 1.84], color: 'navy', arrow: true, w: 1.8 }, { t: 'seg', a: [7.5, 0.4], b: [7.5, 1.65], color: 'navy', arrow: true, w: 1.8 }, { t: 'seg', a: [8.844, 0.956], b: [7.96, 1.84], color: 'navy', arrow: true, w: 1.8 }, { t: 'circle', c: [2.5, 2.3], r: 0.6, fill: 'redSoft', color: 'red' }, { t: 'circle', c: [7.5, 2.3], r: 0.6, fill: 'navySoft', color: 'navy' }, { t: 'text', at: [2.5, 2.3], text: '+', color: 'red', big: true }, { t: 'text', at: [7.5, 2.3], text: '−', color: 'navy', big: true }] }, alt: 'Field lines of an isolated positive sphere pointing straight outwards and of an isolated negative sphere pointing straight inwards. Lines are closer together near the surface.' },
      { id: 'd-2', type: 'p', lines: ['Field lines: more lines close together = <b>stronger field</b>'] },

      { id: 'e-h', type: 'h', text: 'Sparks' },
      { id: 'e-pr', type: 'box', kind: 'practical', ordered: true, title: 'How a spark happens', lines: ['Charge builds up on an insulated object, so the p.d. between it and earth rises',
        'A strong electric field forms in the air between it and an earthed conductor',
        'The field pulls on the electrons in air molecules; some are removed (the air is ionised)',
        'The ions and electrons let charge flow through the air: this is the <b>spark</b>',
        'Examples: lightning, touching a metal door handle after walking on a carpet',
        'Hazards: sparks can ignite fuel vapour or flammable dust',
        '>so aircraft and tankers are <b>earthed</b> when refuelling: a wire lets charge flow away safely'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['<b>Charging by friction</b>: electrons are transferred from one insulator to another',
        'Like charges repel; opposite charges attract',
        '<b>Electric field</b>: region around a charge where another charge feels a force'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Always say “electrons move”, and from where to where; never “positive charge moves”',
        'Same amount, opposite sign',
        'Field arrows go from positive to negative; draw lines touching the surface at right angles'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is an electric field?', scheme: 'B1 a region in which a charged object experiences a force.' },
      { id: 'q2', marks: 3, tex: 'Explain how rubbing a polythene rod with a cloth gives the rod a negative charge.', scheme: 'B1 friction transfers electrons. B1 from the cloth to the rod. B1 the rod has more electrons than protons, so is negative.' },
      { id: 'q3', marks: 2, tex: 'Two charged balloons hang close together and move apart. What does this tell you about their charges? Explain.', scheme: 'B1 they have the same type of charge. B1 like charges repel.' },
      { id: 'q4', marks: 2, tex: 'Describe how the strength of an electric field changes with distance from a charged sphere.', scheme: 'B1 strongest close to the sphere. B1 becomes weaker as distance increases.' },
      { id: 'q5', marks: 2, tex: 'Describe the electric field pattern around an isolated negative sphere.', scheme: 'B1 straight lines at right angles to the surface all round (radial). B1 arrows pointing towards the sphere.' },
      { id: 'q6', marks: 2, tex: 'Why is an aircraft earthed while it is being refuelled?', scheme: 'B1 so that charge flows away to earth rather than building up. B1 preventing a spark that could ignite the fuel vapour.' },
      { id: 'q7', marks: 4, tex: 'Explain how a spark jumps from a charged metal dome to an earthed metal rod held close to it.', scheme: 'B1 there is a large p.d. between the dome and the rod. B1 so there is a strong electric field in the air. B1 electrons are pulled from air molecules / the air is ionised. B1 charge flows through the air as a spark.' },
      { id: 'q8', marks: 2, tex: 'A student rubs a metal rod held in a bare hand, but it does not become charged. Explain why.', scheme: 'B1 metal is a conductor. B1 so charge flows through the rod and the student to earth.' },
      { id: 'q9', marks: 3, tex: 'Two charged plates attract. A thin sheet of paper between them starts to move towards one plate. Explain, in terms of charge and force, why the force on it changes as it moves.', scheme: 'B1 the paper is charged (or has charges separated in it) and so is in an electric field. B1 it feels a non-contact force towards the opposite charge. B1 the force is larger closer to the plate.' },
      { id: 'q10', marks: 3, tex: 'Two charged balls hang side by side on threads and move apart. State what this shows about their charges, and explain what happens as they are moved further from each other.', scheme: 'B1 they have the same type of charge (like charges repel). B1 the force of repulsion is a non-contact force between them. B1 the force gets smaller as the distance increases.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
