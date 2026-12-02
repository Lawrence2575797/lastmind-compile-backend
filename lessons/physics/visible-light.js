/* Lesson: Visible light and colour (AQA GCSE Physics 8463, 4.6.2.6). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'visible-light',
    subject: 'physics',
    title: 'Visible light and colour',
    spec: ['4.6.2.6'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Visible light is a range of wavelengths; each colour has its own narrow band of wavelength',
        'Surfaces absorb, reflect and transmit',
        'White light contains all the colours'] },

      { id: 'b-h', type: 'h', text: 'Colour of objects' },
      { id: 'b-1', type: 'p', lines: ['Opaque objects <b>reflect some wavelengths and absorb the others</b>',
        'The colour we see is the light reflected',
        '>white: reflects <b>all</b> visible wavelengths equally; black: absorbs all',
        '>a red object reflects red and absorbs the other colours'] },
      { id: 'b-fig', type: 'fig', geo: { w: 440, h: 206, view: [0, 10, 0, 4.2], items: [{ t: 'rect', x0: 0.8, y0: 0.4, x1: 9.2, y1: 1, fill: 'redSoft', color: 'red' }, { t: 'seg', a: [1.4, 3.6], b: [3.2, 1.1], color: 'red', arrow: true, w: 2 }, { t: 'seg', a: [1.9, 3.6], b: [3.7, 1.1], color: 'green', arrow: true, w: 2 }, { t: 'seg', a: [2.4, 3.6], b: [4.2, 1.1], color: 'navy', arrow: true, w: 2 }, { t: 'seg', a: [5.4, 1.1], b: [7.6, 3.4], color: 'red', arrow: true, w: 2 }, { t: 'text', at: [1.3, 4], text: 'white light', color: 'ink' }, { t: 'text', at: [7.8, 3.7], text: 'red reflected', color: 'red', pos: 'e' }, { t: 'text', at: [5, 0.7], text: 'green and blue absorbed', color: 'ink' }] }, alt: 'White light arrives at a red surface: red is reflected, other colours are absorbed.' },
      { id: 'b-2', type: 'p', lines: ['Transparent objects let light through; a <b>filter</b> transmits one colour and absorbs the rest',
        '>red filter: transmits red light only'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Seeing through filters', lines: ['A blue object seen through a red filter: blue object reflects blue; the filter absorbs blue, so it looks <b>black</b>',
        'A white object through a red filter: looks <b>red</b>',
        'A green object in red light: absorbs red, so looks <b>black</b>'] },
      { id: 'b-fig2', type: 'fig', geo: { w: 440, h: 181, view: [0, 10, 0, 3.6], items: [{ t: 'rect', x0: 4.4, y0: 0.4, x1: 4.8, y1: 2.8, fill: 'greenSoft', color: 'green' }, { t: 'seg', a: [0.8, 2.3], b: [4.2, 2.3], color: 'red', arrow: true, w: 2.4 }, { t: 'seg', a: [0.8, 1.6], b: [4.2, 1.6], color: 'green', arrow: true, w: 2.4 }, { t: 'seg', a: [0.8, 0.9], b: [4.2, 0.9], color: 'navy', arrow: true, w: 2.4 }, { t: 'seg', a: [5, 1.6], b: [8.6, 1.6], color: 'green', arrow: true, w: 2.4 }, { t: 'text', at: [2.6, 2.8], text: 'white light', color: 'ink' }, { t: 'text', at: [4.6, 3.2], text: 'filter', color: 'green' }, { t: 'text', at: [7, 2.1], text: 'green only', color: 'green' }] }, alt: 'White light passes a green filter; only green light gets through.' },

      { id: 'c-h', type: 'h', text: 'Transparent and translucent' },
      { id: 'c-1', type: 'p', lines: ['<b>Transparent</b>: light passes through in straight lines, clear',
        '<b>Translucent</b>: light passes through but is scattered, so not clear (frosted glass)',
        '<b>Opaque</b>: no light through',
        'Specular and diffuse reflection: smooth gives an image; rough scatters'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Opaque object’s colour = wavelengths reflected',
        'Filter: transmits one colour, absorbs the rest',
        'Black: absorbs all; white: reflects all'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Always say which wavelengths are absorbed and which are reflected or transmitted',
        'Black = no light reflected',
        'Colour filters never add colour; they take it away'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'Why does a black object look black?', scheme: 'B1 it absorbs all wavelengths of visible light (reflects none).' },
      { id: 'q2', marks: 2, tex: 'Explain why a green leaf looks green in white light.', scheme: 'B1 it reflects green wavelengths. B1 and absorbs the others.' },
      { id: 'q3', marks: 2, tex: 'Describe what a red filter does to white light.', scheme: 'B1 transmits red light. B1 absorbs the other colours.' },
      { id: 'q4', marks: 2, tex: 'A red book is viewed in green light only. Explain its appearance.', scheme: 'B1 it reflects red and absorbs green. B1 so it looks black (no red light to reflect).' },
      { id: 'q5', marks: 2, tex: 'What is the difference between a transparent and a translucent material?', scheme: 'B1 transparent: light passes through without scattering (image clear). B1 translucent: passes but is scattered.' },
      { id: 'q6', marks: 3, tex: 'A white shirt with blue stripes is seen through a blue filter. Describe and explain the appearance of the stripes and the shirt.', scheme: 'B1 the shirt reflects all colours; filter transmits only blue, so the shirt looks blue. B1 the stripes reflect blue, which the filter transmits, so the stripes also look blue. B1 the stripes and shirt look the same (cannot be seen).' },
      { id: 'q7', marks: 2, tex: 'Explain why a yellow filter transmits more than one wavelength of light.', scheme: 'B1 yellow light can be a mixture of red and green (and yellow) wavelengths. B1 so the filter transmits these and absorbs blue / others.' },
      { id: 'q8', marks: 4, tex: 'Explain, in terms of wavelengths, the colour seen when a red filter is placed over a blue filter and a lamp shines through both.', scheme: 'B1 blue filter transmits blue and absorbs red and green. B1 red filter transmits red and absorbs blue. B1 no wavelength passes through both. B1 so no light comes out (black).' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
