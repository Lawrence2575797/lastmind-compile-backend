/* Lesson: Blood vessels and the lungs (AQA GCSE Biology 8461, 4.2.2.2). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var ring = function (cx, R, r, col, fill) { return [{ t: 'circle', c: [cx, 3], r: R, fill: fill, color: col, w: 2 }, { t: 'circle', c: [cx, 3], r: r, fill: 'white', color: col, w: 1.4 }]; };
  var LESSON = {
    id: 'blood-vessels-lungs',
    subject: 'biology',
    title: 'Blood vessels and the lungs',
    spec: ['4.2.2.2'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'Three kinds of blood vessel' },
      { id: 'a-fig', type: 'fig', geo: {
        w: 520, h: 200, view: [0, 16, 0, 6],
        items: [].concat(ring(2.8, 2.2, 0.75, 'red', 'redSoft'), ring(8.2, 2.2, 1.6, B, 'navySoft'), [{ t: 'circle', c: [13.4, 3], r: 0.55, fill: 'redSoft', color: 'red', w: 1.2 }, { t: 'circle', c: [13.4, 3], r: 0.4, fill: 'white', color: 'red', w: 1 }],
          [{ t: 'text', at: [2.8, 0.25], text: 'artery', color: 'red' }, { t: 'text', at: [8.2, 0.25], text: 'vein', color: B }, { t: 'text', at: [13.4, 0.25], text: 'capillary', color: 'red' }]) },
        callouts: [
          { at: [2.8, 4.8], lines: ['Thick walls of muscle and elastic fibres; a narrow lumen', '>they withstand and keep the high pressure from the heart'] },
          { at: [8.2, 4.3], lines: ['Thin walls; a large lumen; <b>valves</b>', '>blood is at low pressure, and the valves stop it flowing backwards'] },
          { at: [13.4, 3.4], lines: ['Walls only <b>one cell thick</b>', '>a short distance for diffusion of substances in and out'] },
        ],
        alt: 'Cross-sections of an artery with a thick wall and narrow lumen, a vein with a thin wall and wide lumen, and a tiny capillary with a wall one cell thick.' },
      { id: 'a-1', type: 'p', lines: ['<b>Arteries</b> carry blood <b>away from</b> the heart, at high pressure',
        '>thick muscular and elastic walls stretch with each heartbeat and spring back, keeping the blood moving',
        '<b>Veins</b> carry blood <b>back to</b> the heart, at low pressure',
        '>a large lumen lets blood flow easily; valves prevent backflow',
        '<b>Capillaries</b> link arteries and veins, running between the cells of every tissue',
        '>thin walls (one cell thick) and narrow, so substances such as oxygen, glucose and carbon dioxide diffuse quickly between blood and cells',
        'The <b>lumen</b> is the space inside a vessel where the blood flows'] },
      { id: 'a-2', type: 'p', lines: ['Rate of blood flow is a volume (or distance) per unit time',
        '>2.4 cm³ in 8 s: $\\dfrac{2.4}{8} = 0.3$ cm³ per second',
        '>in an artery, blood moves 30 cm in 0.6 s: $\\dfrac{30}{0.6} = 50$ cm/s'] },

      { id: 'b-h', type: 'h', text: 'The lungs' },
      { id: 'b-1', type: 'p', lines: ['Air passes in through the <b>trachea</b>, which divides into two <b>bronchi</b>, one to each lung',
        '>the bronchi divide into smaller and smaller tubes (bronchioles), ending in millions of tiny air sacs: the <b>alveoli</b>',
        'Each alveolus is surrounded by a network of <b>capillaries</b>, where gas exchange happens'] },
      { id: 'b-fig', type: 'fig', geo: {
        w: 460, h: 280, view: [0, 12, 0, 7.4],
        items: [
          { t: 'circle', c: [4, 3.7], r: 2.6, fill: 'white', color: G, w: 2.4 },
          { t: 'rect', x0: 3.4, y0: 6.0, x1: 4.6, y1: 7.4, fill: 'white', color: G, w: 2.4 },
          { t: 'poly', pts: [[6.9, 1.0], [7.6, 2.4], [7.3, 3.8], [7.6, 5.2], [6.9, 6.4]], open: true, color: 'red', w: 6 },
          { t: 'vec', a: [5.2, 4.4], b: [7.0, 4.4], color: B, label: 'O₂', pos: 'n' },
          { t: 'vec', a: [7.0, 2.9], b: [5.2, 2.9], color: M, label: 'CO₂', pos: 's' },
        ] },
        callouts: [
          { at: [4, 6.8], lines: ['Air in and out: <b>ventilation</b> keeps the oxygen concentration high in the alveolus'] },
          { at: [6.6, 4.4], lines: ['Oxygen diffuses from the air in the alveolus into the blood'] },
          { at: [6.6, 2.9], lines: ['Carbon dioxide diffuses from the blood into the alveolus, to be breathed out'] },
          { at: [7.6, 5.2], lines: ['A capillary: blood flow carries oxygen away, keeping the concentration gradient steep'] },
        ],
        alt: 'An alveolus with a capillary running beside it. Oxygen diffuses from the alveolus into the blood; carbon dioxide diffuses from the blood into the alveolus.' },
      { id: 'b-2', type: 'p', lines: ['How the lungs are adapted for gas exchange',
        '>millions of alveoli: a very large surface area',
        '>alveolus and capillary walls one cell thick: a short diffusion distance',
        '>a rich network of capillaries: a good blood supply keeps the concentration gradient steep',
        '>breathing (ventilation) brings in fresh air, also keeping the gradient steep',
        '>moist lining: gases dissolve before diffusing'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Artery</b>: a blood vessel that carries blood away from the heart',
        '<b>Vein</b>: a blood vessel that carries blood towards the heart',
        '<b>Capillary</b>: a narrow blood vessel with walls one cell thick, where substances are exchanged between the blood and the cells',
        '<b>Alveoli</b>: tiny air sacs in the lungs where gas exchange takes place'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Link structure to function every time: “thick muscular walls, to withstand high pressure”',
        'Valves are in veins (and the heart), not arteries',
        'For gas exchange, use the four ideas: surface area, short distance, blood supply, ventilation'] },
    ],
    questions: [
      { id: 'q1', marks: 3, tex: 'Explain how the structure of an artery is related to its function.', scheme: 'B1 for (arteries carry blood) away from the heart at high pressure. B1 for thick (muscular) walls, to withstand the high pressure. B1 for elastic fibres stretch and recoil, to keep blood flowing / maintain pressure. Accept narrow lumen to maintain pressure.' },
      { id: 'q2', marks: 3, tex: 'Explain how veins are adapted to return blood to the heart.', scheme: 'B1 for blood in veins is at low pressure. B1 for valves prevent backflow (of blood). B1 for large lumen, so blood flows easily / less resistance.' },
      { id: 'q3', marks: 2, tex: 'Explain why capillaries have walls only one cell thick.', scheme: 'B1 for a short diffusion distance. B1 for so substances (e.g. oxygen, glucose) diffuse quickly between the blood and the cells / tissues.' },
      { id: 'q4', marks: 4, tex: 'Explain how the lungs are adapted for efficient gas exchange.', scheme: 'B1 each, feature linked to effect, max 4: many alveoli give a large surface area; thin walls / one cell thick give a short diffusion distance; good blood supply / capillary network keeps a steep concentration gradient; ventilation keeps a steep concentration gradient; moist lining for gases to dissolve.' },
      { id: 'q5', marks: 3, tex: 'Describe the route taken by air from the trachea to the alveoli.', scheme: 'B1 for trachea → bronchi. B1 for bronchi → bronchioles. B1 for bronchioles → alveoli.' },
      { id: 'q6', marks: 2, tex: '2.4 cm³ of blood flows through a vessel in 8 seconds. Calculate the rate of blood flow.', scheme: 'M1 for 2.4 ÷ 8. A1 for 0.3 cm³/s (unit needed).' },
      { id: 'q7', marks: 2, tex: 'Describe the direction in which oxygen and carbon dioxide diffuse in the alveoli.', scheme: 'B1 for oxygen diffuses from the alveoli (air) into the blood. B1 for carbon dioxide diffuses from the blood into the alveoli.' },
      { id: 'q8', marks: 2, tex: 'Explain why a good blood supply around the alveoli increases the rate of gas exchange.', scheme: 'B1 for blood flow carries oxygen away / brings carbon dioxide. B1 for maintaining a steep concentration gradient.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
