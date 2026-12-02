/* Lesson: Black body radiation and the Earth's temperature (AQA GCSE Physics 8463, 4.6.3.1, 4.6.3.2). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'black-body',
    subject: 'physics',
    title: 'Black body radiation and the Earth’s temperature',
    spec: ['4.6.3.1', '4.6.3.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['All objects emit and absorb infrared radiation',
        'Hotter objects emit more, and at shorter wavelengths',
        'Intensity: how much energy per second per square metre'] },

      { id: 'b-h', type: 'h', text: 'Perfect black body' },
      { id: 'b-1', type: 'p', lines: ['A <b>perfect black body</b> absorbs <b>all</b> of the radiation incident on it',
        '>it does not reflect or transmit any',
        '>a good absorber is a good emitter, so it is the <b>best possible emitter</b>',
        'Any object emits radiation according to its temperature'] },
      { id: 'b-fig', type: 'fig', plot: { w: 500, h: 300, x: [0, 12], y: [0, 11], stepX: 20, stepY: 20, gridX: 1, gridY: 1, noTicks: true, xLabel: 'wavelength', yLabel: 'intensity', polylines: [{ pts: [[0.15, 0], [0.257, 0], [0.364, 0], [0.472, 0], [0.579, 0.002], [0.686, 0.019], [0.793, 0.097], [0.901, 0.312], [1.008, 0.733], [1.115, 1.389], [1.222, 2.256], [1.329, 3.271], [1.437, 4.354], [1.544, 5.427], [1.651, 6.429], [1.758, 7.314], [1.866, 8.057], [1.973, 8.649], [2.08, 9.09], [2.187, 9.391], [2.294, 9.564], [2.402, 9.627], [2.509, 9.596], [2.616, 9.487], [2.723, 9.316], [2.831, 9.096], [2.938, 8.839], [3.045, 8.554], [3.152, 8.25], [3.259, 7.935], [3.367, 7.613], [3.474, 7.29], [3.581, 6.97], [3.688, 6.654], [3.796, 6.345], [3.903, 6.045], [4.01, 5.755], [4.117, 5.476], [4.224, 5.208], [4.332, 4.952], [4.439, 4.707], [4.546, 4.474], [4.653, 4.252], [4.761, 4.041], [4.868, 3.84], [4.975, 3.65], [5.082, 3.47], [5.189, 3.3], [5.297, 3.138], [5.404, 2.986], [5.511, 2.841], [5.618, 2.704], [5.726, 2.575], [5.833, 2.452], [5.94, 2.337], [6.047, 2.227], [6.154, 2.123], [6.262, 2.025], [6.369, 1.932], [6.476, 1.844], [6.583, 1.761], [6.691, 1.682], [6.798, 1.607], [6.905, 1.536], [7.012, 1.469], [7.119, 1.406], [7.227, 1.345], [7.334, 1.288], [7.441, 1.233], [7.548, 1.182], [7.656, 1.132], [7.763, 1.086], [7.87, 1.041], [7.977, 0.999], [8.084, 0.959], [8.192, 0.921], [8.299, 0.884], [8.406, 0.85], [8.513, 0.817], [8.621, 0.785], [8.728, 0.755], [8.835, 0.727], [8.942, 0.699], [9.049, 0.673], [9.157, 0.648], [9.264, 0.624], [9.371, 0.602], [9.478, 0.58], [9.586, 0.559], [9.693, 0.539], [9.8, 0.52]], color: 'red' }, { pts: [[0.15, 0], [0.257, 0], [0.364, 0], [0.472, 0], [0.579, 0], [0.686, 0], [0.793, 0.002], [0.901, 0.011], [1.008, 0.037], [1.115, 0.094], [1.222, 0.194], [1.329, 0.342], [1.437, 0.539], [1.544, 0.777], [1.651, 1.044], [1.758, 1.327], [1.866, 1.612], [1.973, 1.887], [2.08, 2.144], [2.187, 2.375], [2.294, 2.577], [2.402, 2.747], [2.509, 2.886], [2.616, 2.993], [2.723, 3.071], [2.831, 3.122], [2.938, 3.149], [3.045, 3.154], [3.152, 3.141], [3.259, 3.113], [3.367, 3.07], [3.474, 3.017], [3.581, 2.955], [3.688, 2.885], [3.796, 2.811], [3.903, 2.732], [4.01, 2.65], [4.117, 2.566], [4.224, 2.482], [4.332, 2.397], [4.439, 2.313], [4.546, 2.23], [4.653, 2.148], [4.761, 2.067], [4.868, 1.989], [4.975, 1.912], [5.082, 1.838], [5.189, 1.766], [5.297, 1.696], [5.404, 1.629], [5.511, 1.564], [5.618, 1.502], [5.726, 1.442], [5.833, 1.385], [5.94, 1.329], [6.047, 1.276], [6.154, 1.226], [6.262, 1.177], [6.369, 1.13], [6.476, 1.086], [6.583, 1.043], [6.691, 1.002], [6.798, 0.963], [6.905, 0.925], [7.012, 0.89], [7.119, 0.855], [7.227, 0.823], [7.334, 0.791], [7.441, 0.761], [7.548, 0.733], [7.656, 0.705], [7.763, 0.679], [7.87, 0.654], [7.977, 0.63], [8.084, 0.607], [8.192, 0.585], [8.299, 0.563], [8.406, 0.543], [8.513, 0.524], [8.621, 0.505], [8.728, 0.488], [8.835, 0.47], [8.942, 0.454], [9.049, 0.438], [9.157, 0.423], [9.264, 0.409], [9.371, 0.395], [9.478, 0.382], [9.586, 0.369], [9.693, 0.357], [9.8, 0.345]], color: 'navy' }], labels: [{ at: [3.2, 9], text: 'hotter', color: 'red', pos: 'e' }, { at: [2.75, 1.6], text: 'cooler', color: 'navy', pos: 'e' }] }, alt: 'Intensity against wavelength for objects at two temperatures: the hotter curve is higher everywhere and its peak is at a shorter wavelength.' },
      { id: 'b-2', type: 'p', lines: ['As temperature increases',
        '><b>intensity</b> of every wavelength emitted increases',
        '>the <b>peak</b> shifts to shorter wavelength',
        'So a heated metal glows red, then white'] },

      { id: 'c-h', type: 'h', text: 'Balance (Higher)' },
      { id: 'c-1', type: 'p', lines: ['Constant temperature: an object absorbs radiation at the <b>same rate</b> as it emits it',
        '>absorbs more than it emits: temperature rises; emits more: falls',
        '<b>Earth’s temperature</b> depends on the rates of absorption and emission of radiation'] },
      { id: 'c-fig', type: 'fig', geo: { w: 480, h: 214, view: [-1.5, 12, 0, 5.4], items: [{ t: 'rect', x0: 0.5, y0: 0.3, x1: 11.5, y1: 1.1, fill: 'greenSoft', color: 'green' }, { t: 'text', at: [6, 0.7], text: 'Earth', color: 'green' }, { t: 'rect', x0: 0.5, y0: 2.5, x1: 11.5, y1: 3.5, fill: 'mutedSoft', color: 'muted' }, { t: 'text', at: [6, 3], text: 'greenhouse gases', color: 'ink' }, { t: 'seg', a: [1.2, 5.2], b: [3.6, 1.2], color: 'red', arrow: true, w: 2.4 }, { t: 'text', at: [1.4, 4.2], text: 'from the Sun', color: 'red', pos: 'w', dx: -12 }, { t: 'seg', a: [2.5, 3.6], b: [3.6, 5.2], color: 'muted', arrow: true, w: 1.8 }, { t: 'text', at: [3.7, 4.5], text: 'some reflected', color: 'muted', pos: 'e' }, { t: 'seg', a: [8, 1.1], b: [8, 5.1], color: 'navy', arrow: true, w: 2.4 }, { t: 'text', at: [8.2, 4.5], text: 'infrared out', color: 'navy', pos: 'e' }, { t: 'seg', a: [8.9, 1.1], b: [8.9, 2.5], color: 'navy', arrow: true, w: 1.8 }, { t: 'seg', a: [9.8, 2.5], b: [9.8, 1.2], color: 'navy', arrow: true, w: 1.8 }, { t: 'text', at: [6.2, 1.8], text: 'some sent back', color: 'navy' }] }, alt: 'Radiation from the Sun reaching the Earth: some is reflected by the atmosphere and surface, the rest is absorbed and some emitted as infrared; greenhouse gases absorb some infrared.' },
      { id: 'c-2', type: 'p', lines: ['Absorption: short-wavelength radiation from the Sun; the surface warms and emits longer-wavelength infrared',
        '<b>Greenhouse gases</b> absorb and re-emit infrared, so less energy leaves; more gas means a warmer Earth',
        'Factors affecting: the Sun’s output, reflection by clouds and ice, greenhouse gases'] },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Reasoning', lines: ['If a planet absorbs more radiation than it emits, its temperature <b>rises</b>; it then emits more, until it balances'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Perfect black body: absorbs all radiation and is the best emitter',
        'Higher temperature: greater intensity and peak at a shorter wavelength',
        '(Higher) Constant temperature: absorbed rate = emitted rate'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Say both changes: intensity up <b>and</b> peak wavelength down',
        '“Good absorber = good emitter”',
        'The Earth: compare rates, not amounts'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'What is a perfect black body?', scheme: 'B1 absorbs all the radiation incident on it. B1 it does not reflect or transmit any.' },
      { id: 'q2', marks: 2, tex: 'Describe how the emission spectrum of an object changes as it gets hotter.', scheme: 'B1 intensity increases (at all wavelengths). B1 the peak shifts to a shorter wavelength.' },
      { id: 'q3', marks: 1, tex: 'Why is a good absorber of radiation also a good emitter?', scheme: 'B1 a perfect black body, the best absorber, is the best emitter (they go together).' },
      { id: 'q4', marks: 2, tex: '(Higher) What can be said about the rates of absorption and emission of radiation for an object at constant temperature?', scheme: 'B1 they are equal. B1 so no net energy is transferred.' },
      { id: 'q5', marks: 2, tex: 'Explain why the tungsten in a lamp first glows red and then white as it gets hotter.', scheme: 'B1 as it gets hotter, the peak shifts to shorter wavelengths. B1 so more of all visible wavelengths (including blue) are emitted, giving white.' },
      { id: 'q6', marks: 3, tex: '(Higher) Explain how an increase in greenhouse gases affects the temperature of the Earth.', scheme: 'B1 greenhouse gases absorb infrared emitted by the surface. B1 and re-emit some back, so less energy leaves. B1 absorption exceeds emission until a new, higher temperature is reached.' },
      { id: 'q7', marks: 4, tex: 'Two stars have surface temperatures of 4000 K and 8000 K. Compare their emission spectra, and say which would look redder.', scheme: 'B1 the hotter star has greater intensity at every wavelength. B1 its peak is at a shorter wavelength. B1 the 4000 K star has its peak nearer red / longer wavelengths. B1 the 4000 K star looks redder.' },
      { id: 'q8', marks: 3, tex: '(Higher) A black plate in sunlight reaches a constant temperature. Explain why the temperature stops rising.', scheme: 'B1 the plate absorbs radiation from the Sun. B1 as it warms, it emits more. B1 temperature is constant when the emission rate equals the absorption rate.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
