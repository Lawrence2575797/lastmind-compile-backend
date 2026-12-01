/* Lesson: Coronary heart disease (AQA GCSE Biology 8461, 4.2.2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'coronary-heart-disease',
    subject: 'biology',
    title: 'Coronary heart disease',
    spec: ['4.2.2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Heart muscle cells need a constant supply of oxygen and glucose for <b>aerobic respiration</b>, to release energy for contraction',
        'They get it from the <b>coronary arteries</b>, which branch off the aorta and run over the surface of the heart',
        'A <b>non-communicable disease</b> cannot be passed from one person to another'] },

      { id: 'b-h', type: 'h', text: 'What goes wrong' },
      { id: 'b-fig', type: 'fig', geos: [
        { w: 240, h: 220, view: [0, 6, 0, 5.6], items: [{ t: 'circle', c: [3, 2.8], r: 2.3, fill: 'redSoft', color: 'red', w: 2 }, { t: 'circle', c: [3, 2.8], r: 1.5, fill: 'white', color: 'red', w: 1.2 }, { t: 'text', at: [3, 0.1], text: 'healthy artery', color: M, small: true }] },
        { w: 240, h: 220, view: [0, 6, 0, 5.6], items: [{ t: 'circle', c: [3, 2.8], r: 2.3, fill: 'redSoft', color: 'red', w: 2 }, { t: 'circle', c: [3, 2.8], r: 1.5, fill: 'mutedSoft', color: M, w: 1.2 }, { t: 'circle', c: [3.6, 3.2], r: 0.55, fill: 'white', color: 'red', w: 1.2 }, { t: 'text', at: [3, 0.1], text: 'fatty material narrows it', color: M, small: true }] },
      ], alt: 'Left: a healthy coronary artery with a wide open lumen. Right: the same artery with a thick layer of fatty material leaving only a small opening.' },
      { id: 'b-1', type: 'p', lines: ['In <b>coronary heart disease</b> (CHD), layers of <b>fatty material</b> build up inside the coronary arteries, narrowing them',
        '>this reduces the flow of blood through the coronary arteries',
        '>so the heart muscle receives less oxygen',
        '>>it cannot respire aerobically enough: chest pain (angina), or a heart attack if the blood supply is cut off',
        'Risk factors: high blood cholesterol, smoking, high blood pressure, lack of exercise, a diet high in saturated fat'] },

      { id: 'c-h', type: 'h', text: 'Treatments' },
      { id: 'c-1', type: 'p', lines: ['<b>Stents</b>: a mesh tube inserted into a narrowed coronary artery to keep it open',
        '>benefits: blood flows again, lowering the risk of a heart attack; quick to fit, with a short recovery',
        '>drawbacks: surgery carries risks (infection, bleeding); a blood clot can form at the stent; the artery can narrow again',
        '<b>Statins</b>: drugs that lower blood cholesterol, slowing the rate at which fatty material is deposited',
        '>benefits: reduce the risk of CHD, heart attack and stroke; no surgery; can also raise “good” cholesterol',
        '>drawbacks: must be taken for life; possible side effects (muscle pain, liver damage); take time to work; do not clear existing blockages'] },
      { id: 'c-2', type: 'p', lines: ['<b>Faulty heart valves</b> may not open fully, or may leak',
        '>a valve that does not open fully lets less blood through, so the heart has to work harder',
        '>a leaking valve lets blood flow backwards, so less blood is pumped round the body each beat',
        '>>either way, the person may become tired and breathless, because cells get less oxygen',
        'Faulty valves can be replaced with <b>biological valves</b> (from pigs, cows or human donors) or <b>mechanical valves</b>',
        '>mechanical valves last much longer, but the patient must take anticoagulant drugs for life to stop clots',
        '>biological valves do not need lifelong anticoagulants, but wear out and may need replacing'] },
      { id: 'c-3', type: 'p', lines: ['<b>Heart failure</b>: a donor heart, or heart and lungs, can be transplanted',
        '>drawbacks: few donors; major surgery; risk of rejection, so immunosuppressant drugs are needed for life (which raise the risk of infection)',
        '<b>Artificial hearts</b> are occasionally used',
        '>to keep a patient alive while waiting for a transplant, or to let the heart rest and recover',
        '>no rejection (made of materials that do not trigger the immune system), but a risk of blood clots and infection, and the patient may need to carry a power supply'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Definitions to learn word for word', lines: ['<b>Coronary heart disease</b>: a non-communicable disease in which layers of fatty material build up inside the coronary arteries, narrowing them and reducing the flow of blood, so the heart muscle gets less oxygen',
        '<b>Stent</b>: a mesh tube inserted into an artery to keep it open',
        '<b>Statin</b>: a drug that reduces blood cholesterol, slowing the build-up of fatty material in arteries'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['The chain for CHD: fatty material → narrower coronary arteries → less blood flow → less oxygen to heart muscle → less respiration',
        'Evaluating treatments: give a benefit and a drawback of each, then a conclusion that fits the patient in the question',
        'Statins prevent; stents treat an existing narrowing'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'Explain how coronary heart disease can lead to a heart attack.', scheme: 'B1 for fatty material builds up in the coronary arteries. B1 for (arteries) narrow / reduced blood flow. B1 for less oxygen reaches the heart muscle. B1 for heart muscle cannot respire / cells die / muscle cannot contract.' },
      { id: 'q2', marks: 2, tex: 'What is a stent, and how does it help a patient with coronary heart disease?', scheme: 'B1 for a (mesh) tube inserted into an artery. B1 for keeps the (coronary) artery open so blood can flow / more oxygen reaches the heart muscle.' },
      { id: 'q3', marks: 2, tex: 'Explain how statins reduce the risk of coronary heart disease.', scheme: 'B1 for statins lower (blood) cholesterol. B1 for slowing the deposit of fatty material (in the arteries).' },
      { id: 'q4', marks: 6, tex: 'A patient has narrowed coronary arteries. Evaluate the use of stents and statins to treat them.', scheme: 'Levels marked. Level 3 (5–6): advantages and disadvantages of both, with a justified conclusion. Level 2 (3–4): points for both treatments, some evaluation. Level 1 (1–2): simple points. Indicative content: stents — keep artery open immediately; quick recovery; reduce heart attack risk; surgery risk / infection; clot risk; artery may re-narrow. Statins — lower cholesterol, slow further build-up; no surgery; must be taken for life; side effects; slow to act; do not remove existing blockage. Conclusion e.g. stent for severe narrowing, statins to prevent further build-up, or both.' },
      { id: 'q5', marks: 3, tex: 'Explain why a person with a leaking heart valve may feel tired.', scheme: 'B1 for blood flows backwards (through the valve). B1 for less blood / oxygen pumped to the body (cells). B1 for less (aerobic) respiration / less energy released.' },
      { id: 'q6', marks: 4, tex: 'Compare mechanical and biological replacement heart valves.', scheme: 'B1 for mechanical valves last longer. B1 for mechanical valves need anticoagulant drugs for life (risk of clots). B1 for biological valves come from animals / donors and do not need lifelong anticoagulants. B1 for biological valves wear out / may need replacing.' },
      { id: 'q7', marks: 2, tex: 'Give two reasons why an artificial heart might be used.', scheme: 'B1 for keep a patient alive while waiting for a (donor) transplant. B1 for allow the heart to rest / recover.' },
      { id: 'q8', marks: 2, tex: 'Give two disadvantages of a heart transplant.', scheme: 'B1 each, any two: shortage of donors / waiting time; risk of rejection; immunosuppressant drugs for life (risk of infection); major surgery risks.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
