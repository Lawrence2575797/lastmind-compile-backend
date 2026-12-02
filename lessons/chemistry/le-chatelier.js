/* Lesson: Changing the position of equilibrium (AQA GCSE Chemistry 8462, 4.6.2.4 to 4.6.2.7, Higher). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', M = 'muted';
  var LESSON = {
    id: 'le-chatelier',
    subject: 'chemistry',
    title: 'Changing the position of equilibrium (Higher)',
    spec: ['4.6.2.4', '4.6.2.5', '4.6.2.6', '4.6.2.7'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['At equilibrium the forward and reverse rates are equal and the amounts stay constant',
        'If the forward reaction is exothermic, the reverse is endothermic',
        'The balancing numbers in front of gas formulae tell you the number of gas molecules (moles)',
        'More gas molecules in the same space means a higher pressure'] },

      { id: 'b-h', type: 'h', text: 'Le Chatelier’s principle' },
      { id: 'b-1', type: 'p', lines: ['If a system at equilibrium has its conditions changed, the system responds to <b>counteract the change</b>',
        'The amounts of reactants and products shift until a new equilibrium is reached',
        '>“the position of equilibrium moves to the right” means more products',
        '>“moves to the left” means more reactants'] },

      { id: 'c-h', type: 'h', text: 'Concentration' },
      { id: 'c-1', type: 'p', lines: ['Add more of a <b>reactant</b>: the system uses some of it up',
        '>more products form until equilibrium is reached again (moves right)',
        'Remove a <b>product</b>: more reactants react to replace it (moves right)',
        'Why: more reactant particles → faster forward reaction for a while'] },

      { id: 'd-h', type: 'h', text: 'Temperature' },
      { id: 'd-1', type: 'p', lines: ['<b>Raise</b> the temperature: the equilibrium shifts in the <b>endothermic</b> direction, which takes in energy and so counteracts the rise',
        '<b>Lower</b> the temperature: it shifts in the <b>exothermic</b> direction',
        'N₂ + 3H₂ ⇌ 2NH₃ (forward exothermic)',
        '>higher temperature → shifts left → <b>less ammonia</b>',
        '>lower temperature → more ammonia'] },

      { id: 'e-h', type: 'h', text: 'Pressure (gases only)' },
      { id: 'e-1', type: 'p', lines: ['<b>Increase</b> the pressure: the equilibrium shifts to the side with <b>fewer molecules</b> of gas, which lowers the pressure',
        '<b>Decrease</b> the pressure: shifts to the side with more molecules',
        'N₂ + 3H₂ ⇌ 2NH₃: 4 molecules on the left, 2 on the right',
        '>higher pressure → shifts right → <b>more ammonia</b>',
        'If both sides have the same number of gas molecules, pressure has no effect on the position',
        '>H₂ + I₂ ⇌ 2HI: 2 and 2'] },
      { id: 'e-ex', type: 'box', kind: 'example', title: '2NO₂ (brown) ⇌ N₂O₄ (colourless); forward exothermic', lines: ['Heat it: shifts to the endothermic side, left → <b>darker brown</b>',
        'Squash it (higher pressure): 2 molecules → 1, shifts right → <b>paler</b>'] },
      { id: 'e-2', type: 'p', lines: ['A catalyst does <b>not</b> change the position of equilibrium: it speeds up the forward and reverse reactions equally, so equilibrium is reached sooner'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key ideas to learn', lines: ['Le Chatelier: a system at equilibrium responds to oppose any change',
        'Temperature up → endothermic direction. Pressure up → fewer gas molecules. Reactant added → more products'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['State the direction and the effect on yield, then give the reason: “fewer molecules on the right”, “forward reaction is endothermic”',
        'Count only gas molecules for pressure',
        'Never say a catalyst increases the yield'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'N₂ + 3H₂ ⇌ 2NH₃. Explain the effect on the yield of ammonia of increasing the pressure.', scheme: 'B1 yield increases / equilibrium shifts right. B1 fewer (gas) molecules on the right (2 v 4).' },
      { id: 'q2', marks: 2, tex: 'N₂ + 3H₂ ⇌ 2NH₃; the forward reaction is exothermic. Explain the effect of increasing the temperature.', scheme: 'B1 yield of ammonia decreases / equilibrium shifts left. B1 the reverse reaction is endothermic / system opposes the rise by taking in energy.' },
      { id: 'q3', marks: 2, tex: 'H₂ + I₂ ⇌ 2HI. What is the effect of increasing the pressure on the position of equilibrium? Explain.', scheme: 'B1 no effect. B1 same number of (gas) molecules on each side.' },
      { id: 'q4', marks: 2, tex: 'CO + 2H₂ ⇌ CH₃OH (all gases). What happens to the amount of methanol if more hydrogen is added? Explain.', scheme: 'B1 increases / equilibrium shifts right. B1 the system uses up some of the added hydrogen (opposes the change).' },
      { id: 'q5', marks: 2, tex: '2NO₂ (brown) ⇌ N₂O₄ (colourless), forward exothermic. The mixture is cooled. What colour change is seen? Explain.', scheme: 'B1 becomes paler / less brown. B1 equilibrium shifts in the exothermic (forward) direction, making more N₂O₄.' },
      { id: 'q6', marks: 2, tex: 'Explain why adding a catalyst does not change the yield at equilibrium.', scheme: 'B1 it increases the rates of the forward and reverse reactions equally. B1 so the position of equilibrium is unchanged; it is just reached faster.' },
      { id: 'q7', marks: 4, tex: '(Higher) 2SO₂ + O₂ ⇌ 2SO₃; the forward reaction is exothermic. Explain the effect on the yield of SO₃ of (a) raising the temperature and (b) raising the pressure.', scheme: 'B1 (a) the equilibrium moves in the endothermic (reverse) direction. B1 so the yield of SO₃ falls. B1 (b) the equilibrium moves to the side with fewer molecules of gas (3 → 2). B1 so the yield of SO₃ rises.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
