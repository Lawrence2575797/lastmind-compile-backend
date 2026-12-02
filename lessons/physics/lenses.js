/* Lesson: Lenses (AQA GCSE Physics 8463, 4.6.2.5). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'lenses',
    subject: 'physics',
    title: 'Lenses',
    spec: ['4.6.2.5'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Refraction: light bends when it slows down or speeds up',
        'Focus: where rays meet',
        'Magnification: how many times bigger the image is'] },

      { id: 'b-h', type: 'h', text: 'What a lens does' },
      { id: 'b-1', type: 'p', lines: ['A <b>lens</b> forms an image by refracting light',
        '><b>Convex</b> (converging): thicker in the middle; parallel rays meet at the <b>principal focus</b>',
        '><b>Concave</b> (diverging): thinner in the middle; parallel rays spread out, as if from the principal focus',
        '<b>Focal length</b>: distance from the lens to the principal focus'] },
      { id: 'b-fig', type: 'fig', geo: { w: 540, h: 204, view: [0, 12, 0, 4], items: [{ t: 'seg', a: [0.3, 2], b: [5.8, 2], color: 'muted', w: 1.2 }, { t: 'poly', pts: [[2.5, 0.5], [2.8, 2], [2.5, 3.5], [2.2, 2]], color: 'ink', fill: 'greenSoft' }, { t: 'seg', a: [0.4, 2.9], b: [2.5, 2.9], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [2.5, 2.9], b: [5.6, 1.572], color: 'red', w: 1.6 }, { t: 'seg', a: [0.4, 2], b: [2.5, 2], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [2.5, 2], b: [5.6, 2], color: 'red', w: 1.6 }, { t: 'seg', a: [0.4, 1.1], b: [2.5, 1.1], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [2.5, 1.1], b: [5.6, 2.428], color: 'red', w: 1.6 }, { t: 'dot', at: [4.6, 2], color: 'ink' }, { t: 'text', at: [4.6, 2.4], text: 'F', color: 'ink' }, { t: 'text', at: [2.4, 0.1], text: 'convex', color: 'ink' }, { t: 'seg', a: [6.4, 2], b: [11.8, 2], color: 'muted', w: 1.2 }, { t: 'seg', a: [7.6, 2], b: [9, 2.9], color: 'muted', dash: true, w: 1.6 }, { t: 'seg', a: [7.6, 2], b: [9, 1.1], color: 'muted', dash: true, w: 1.6 }, { t: 'poly', pts: [[8.6, 0.5], [8.87, 2], [8.6, 3.5], [9.4, 3.5], [9.13, 2], [9.4, 0.5]], color: 'ink', fill: 'greenSoft' }, { t: 'seg', a: [6.6, 2.9], b: [9, 2.9], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [9, 2.9], b: [11.4, 4.34], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [6.6, 1.1], b: [9, 1.1], color: 'red', arrow: true, w: 1.6 }, { t: 'seg', a: [9, 1.1], b: [11.4, -0.34], color: 'red', arrow: true, w: 1.6 }, { t: 'text', at: [9.2, 0.1], text: 'concave', color: 'ink' }, { t: 'dot', at: [7.6, 2], color: 'muted' }, { t: 'text', at: [7.6, 2.4], text: 'F', color: 'muted' }] }, alt: 'Left: convex lens bringing parallel rays to the principal focus. Right: concave lens spreading parallel rays out as if from a focus on the left.' },

      { id: 'c-h', type: 'h', text: 'Ray diagrams for a convex lens' },
      { id: 'c-1', type: 'p', lines: ['Draw <b>two</b> rays from the top of the object'] },
      { id: 'c-pr', type: 'box', kind: 'practical', ordered: true, title: 'Rays', lines: ['Ray 1: parallel to the principal axis, then refracted through the principal focus on the other side',
        'Ray 2: through the centre of the lens, straight on',
        'Where they cross, the top of the image',
        'Draw the image arrow from the axis to this point, at right angles to the axis',
        'Use a ruler, draw arrows on rays, dotted lines for virtual images'] },
      { id: 'c-fig', type: 'fig', geo: { w: 560, h: 261, view: [0, 14, 0, 6], items: [{ t: 'seg', a: [0.5, 3], b: [13.5, 3], color: 'muted' }, { t: 'poly', pts: [[7, 1], [7.35, 3], [7, 5], [6.65, 3]], color: 'ink', fill: 'greenSoft' }, { t: 'dot', at: [5, 3], color: 'ink' }, { t: 'dot', at: [9, 3], color: 'ink' }, { t: 'dot', at: [3, 3], color: 'muted' }, { t: 'dot', at: [11, 3], color: 'muted' }, { t: 'text', at: [5, 2.6], text: 'F', color: 'ink' }, { t: 'text', at: [9, 2.6], text: 'F', color: 'ink' }, { t: 'text', at: [3, 2.6], text: '2F', color: 'muted' }, { t: 'text', at: [11, 2.6], text: '2F', color: 'muted' }, { t: 'seg', a: [1.5, 3], b: [1.5, 5], color: 'green', arrow: true, w: 3 }, { t: 'text', at: [1.5, 5.4], text: 'object', color: 'green' }, { t: 'seg', a: [1.5, 5], b: [4.2, 5], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [4.1, 5], b: [7, 5], color: 'red', w: 2 }, { t: 'seg', a: [7, 5], b: [11.8, 0.2], color: 'red', w: 2 }, { t: 'seg', a: [9, 3], b: [11, 1], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [1.5, 5], b: [7, 3], color: 'navy', arrow: true, w: 2 }, { t: 'seg', a: [7, 3], b: [11.8, 1.25], color: 'navy', w: 2 }, { t: 'seg', a: [10.14, 3], b: [10.14, 1.86], color: 'green', arrow: true, w: 3 }, { t: 'text', at: [9.2, 1.5], text: 'image', color: 'green' }] }, alt: 'Ray diagram for an object beyond twice the focal length: a real, inverted, smaller image between F and 2F.' },
      { id: 'c-2', type: 'p', lines: ['Real image: rays actually meet; can be shown on a screen',
        '<b>Virtual</b> image: rays appear to come from it; cannot be shown on a screen'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Object inside the focal length (magnifying glass)', lines: ['Image is <b>virtual, upright, magnified</b>, on the same side as the object',
        'Concave lenses always give a virtual, upright, smaller image'] },

      { id: 'd-h', type: 'h', text: 'Magnification' },
      { id: 'd-eq', type: 'eq', tex: '\\text{magnification} = \\frac{\\text{image height}}{\\text{object height}}' },
      { id: 'd-1', type: 'p', lines: ['No unit, because both heights have the same unit'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Worked example', lines: ['Object 2.0 cm tall, image 5.0 cm tall: magnification = $5.0 \\div 2.0 =$ <b>2.5</b>'] },
      { id: 'd-2', type: 'p', lines: ['Ray diagrams in exams use a symbol for each lens: a line with arrowheads at both ends pointing outwards for convex, and inwards for concave'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Convex: converging; concave: diverging',
        'Real image: rays meet; virtual: rays appear to come from it',
        'Magnification = image height ÷ object height'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Draw the rays precisely with a ruler; put arrows on',
        'State three properties: real or virtual, upright or inverted, magnified or diminished'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'What is the focal length of a lens?', scheme: 'B1 the distance from the lens to the principal focus.' },
      { id: 'q2', marks: 2, tex: 'Describe what happens to parallel rays passing through (a) a convex lens and (b) a concave lens.', scheme: 'B1 (a) converge to the principal focus. B1 (b) diverge as if from the principal focus.' },
      { id: 'q3', marks: 2, tex: 'An object is 4.0 cm tall and its image is 10.0 cm tall. Calculate the magnification.', scheme: 'M1 10.0 ÷ 4.0. A1 2.5.' },
      { id: 'q4', marks: 2, tex: 'What is the difference between a real and a virtual image?', scheme: 'B1 real: rays meet, can be shown on a screen. B1 virtual: rays appear to come from it, cannot be shown on a screen.' },
      { id: 'q5', marks: 3, tex: 'Describe the image formed by a convex lens when the object is between the lens and the principal focus.', scheme: 'B1 virtual. B1 upright. B1 magnified.' },
      { id: 'q6', marks: 2, tex: 'A concave lens always gives the same type of image. Describe it.', scheme: 'B1 virtual and upright. B1 smaller (diminished).' },
      { id: 'q7', marks: 4, tex: 'Describe how to draw a ray diagram to find the image of an object placed more than twice the focal length from a convex lens.', scheme: 'B1 ray parallel to the axis, refracted through the principal focus. B1 ray through the centre of the lens, undeviated. B1 where they cross is the top of the image. B1 the image is real, inverted and smaller, between F and 2F.' },
      { id: 'q8', marks: 2, tex: 'An image has magnification 0.25 and is 1.5 cm tall. Calculate the height of the object.', scheme: 'M1 1.5 ÷ 0.25. A1 6.0 cm.' },
      { id: 'q9', marks: 3, tex: 'Explain why a magnifying glass produces an image that cannot be shown on a screen.', scheme: 'B1 the object is closer than the focal length. B1 the refracted rays diverge. B1 so they do not meet; the image is virtual.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
