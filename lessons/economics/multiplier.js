/* Lesson: Aggregate demand and the multiplier (AQA A-level Economics 7136, 3.2.2.4). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function ln(l, c, lab, pos, dash) { var o = [{ t: 'seg', a: l[0], b: l[1], color: c, w: 2.4, dash: !!dash }]; if (lab) o.push({ t: 'text', at: l[1], text: lab, color: c, pos: pos || 'e' }); return o; }
  function arrow(a, b, c) { return { t: 'seg', a: a, b: b, arrow: true, color: c || K, w: 1.8 }; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // horizontal shifts of AD with a flat (spare capacity) SRAS section, so the shifts show the output change
  var multFig = fig([axes('Price level', 'Real output'),
    { t: 'seg', a: [1, 3], b: [9.4, 3], color: R, w: 2.2 }, { t: 'text', at: [9.4, 3], text: 'AS (spare capacity)', color: R, pos: 'n', small: true },
    ln([[1.4, 6.6], [5.4, 1.4]], B), ln([[2.4, 6.6], [6.4, 1.4]], B, '', 'e', true), ln([[4.0, 6.6], [8.0, 1.4]], B), { t: 'text', at: [1.5, 6.6], text: 'AD1', color: B, pos: 'nw' }, { t: 'text', at: [2.7, 6.6], text: 'AD1 + ΔG', color: B, pos: 'n' }, { t: 'text', at: [4.3, 6.6], text: 'AD2', color: B, pos: 'n' },
    { t: 'seg', a: [4.17, 3], b: [4.17, 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [4.17, 1], text: 'Y1', pos: 's', small: true },
    { t: 'seg', a: [6.77, 3], b: [6.77, 1], color: M, w: 1.2, dash: true }, { t: 'text', at: [6.77, 1], text: 'Y2', pos: 's', small: true },
    arrow([2.63, 5.0], [3.63, 5.0], K), { t: 'text', at: [3.13, 5.0], text: 'ΔG', pos: 'n', small: true },
    arrow([3.63, 5.0], [5.23, 5.0], G), { t: 'text', at: [4.43, 5.6], text: 'multiplier effect', color: G, pos: 'n', small: true }]);

  var LESSON = {
    id: 'multiplier',
    subject: 'economics',
    title: 'Aggregate demand and the multiplier',
    spec: ['3.2.2.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The circular flow: injections (I, G, X) and withdrawals (S, T, M)',
        'Marginal propensity to consume: the share of extra income that is spent',
        'One person’s spending is another person’s income'] },

      { id: 'b-h', type: 'h', text: 'How the multiplier works' },
      { id: 'b-1', type: 'p', lines: ['The <b>multiplier</b>: an initial change in an injection (or in AD) causes a <b>larger</b> final change in national income',
        'Why: spending becomes income for someone else, who spends part of it, which becomes income for someone else, and so on',
        '>the government spends £10bn building a hospital',
        '>construction workers and suppliers receive £10bn of income',
        '>they spend part of it (say 40%) on domestic goods: £4bn becomes income for shopkeepers, etc.',
        '>those people spend 40% of that: £1.6bn, then £0.64bn …',
        '>each round is smaller because part of each income is withdrawn (saved, taxed, spent on imports)'] },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Worked example: the rounds of spending', lines: ['Initial injection £10bn; at each round 40% of income is spent on domestic output (60% withdrawn)',
        '>round 1: £10bn; round 2: £4bn; round 3: £1.6bn; round 4: £0.64bn; round 5: £0.256bn …',
        '>total = 10 + 4 + 1.6 + 0.64 + … = 10 ÷ (1 − 0.4) = <b>£16.7bn</b>',
        'Multiplier = 16.7 ÷ 10 = <b>1.67</b>'] },

      { id: 'c-h', type: 'h', text: 'Calculating the multiplier' },
      { id: 'c-1', type: 'p', lines: ['In a closed economy with no government, the only withdrawal is saving'] },
      { id: 'c-eq', type: 'eq', tex: 'k = \\dfrac{1}{1 - \\text{MPC}} = \\dfrac{1}{\\text{MPS}}' },
      { id: 'c-2', type: 'p', lines: ['In an open economy with a government, all three withdrawals leak out of each round'] },
      { id: 'c-eq2', type: 'eq', tex: 'k = \\dfrac{1}{\\text{MPS} + \\text{MPT} + \\text{MPM}} = \\dfrac{1}{\\text{MPW}}' },
      { id: 'c-3', type: 'p', lines: ['MPS: marginal propensity to save; MPT: marginal propensity to be taxed; MPM: marginal propensity to import; MPW: marginal propensity to withdraw',
        'Then the change in national income is'] },
      { id: 'c-eq3', type: 'eq', tex: '\\Delta Y = k \\times \\Delta J' },
      { id: 'c-ex', type: 'box', kind: 'example', title: 'Worked example: an open economy', lines: ['MPS = 0.1, MPT = 0.25, MPM = 0.25: MPW = 0.6',
        'k = 1 ÷ 0.6 = <b>1.67</b>',
        'Government spending rises by £12bn: ΔY = 1.67 × 12 = <b>£20bn</b>',
        'Extra tax revenue = MPT × ΔY = 0.25 × 20 = £5bn, so the net cost to the budget is 12 − 5 = <b>£7bn</b>',
        'Extra imports = MPM × ΔY = 0.25 × 20 = £5bn: the current account worsens',
        'Compare a closed economy with MPC = 0.9: k = 1 ÷ 0.1 = 10. Taxes and imports make real-world multipliers far smaller'] },

      { id: 'd-h', type: 'h', text: 'The multiplier on the AD/AS diagram' },
      { id: 'd-fig', type: 'fig', geo: multFig, alt: 'An injection ΔG shifts AD right from AD1 to AD1 + ΔG; the multiplier shifts it further, to AD2. With spare capacity (flat AS), real output rises from Y1 to Y2, by more than the initial injection.' },
      { id: 'd-1', type: 'p', lines: ['The initial injection shifts AD right; the induced rounds of extra consumption shift it further',
        'The effect on <b>real output</b> depends on spare capacity',
        '>with lots of spare capacity (flat AS), most of the multiplied rise in AD raises output and jobs',
        '>near full capacity (steep or vertical AS), it mainly raises the price level',
        'The multiplier also works in <b>reverse</b>: a fall in investment or exports reduces income by a multiple (2008–09: falling investment and exports deepened the recession)'] },

      { id: 'e-h', type: 'h', text: 'Limits and real-world size' },
      { id: 'e-1', type: 'p', lines: ['UK estimates of fiscal multipliers are often between about 0.5 and 1.5, depending on the policy and the state of the economy',
        'Why the effect may be smaller',
        '>high withdrawals: the UK has a high MPM (open economy) and significant MPT',
        '>time lags: rounds of spending take months',
        '><b>crowding out</b>: government borrowing may raise interest rates, reducing private investment',
        '>households may save a temporary windfall rather than spend it (expectations of future taxes)',
        '>the central bank may raise interest rates to offset higher demand if inflation is above target',
        '>near full capacity, the effect is on prices, not output',
        'Why it may be larger',
        '>in a deep recession with interest rates at zero, little crowding out',
        '>spending targeted at households with high MPC (low-income households)',
        '>the <b>accelerator</b>: rising output encourages investment, adding a further boost'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Multiplier</b>: the process by which a change in an injection leads to a larger change in national income',
        '<b>Multiplier ratio (k)</b>: the final change in national income divided by the initial change in injections',
        '<b>Marginal propensity to withdraw</b>: the share of an extra £1 of income that leaves the circular flow: MPS + MPT + MPM',
        '<b>Crowding out</b>: when increased government spending reduces private sector spending'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Explain the process in rounds, not just the formula',
        'Use 1 ÷ MPW in an open economy with government',
        'Evaluate: size of withdrawals, spare capacity, crowding out, time lags, expectations'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'In an economy, MPS = 0.15, MPT = 0.2 and MPM = 0.15. What is the value of the multiplier?<br>A: 0.5<br>B: 1.5<br>C: 2<br>D: 5', scheme: 'C. 1 ÷ 0.5 = 2.' },
      { id: 'q2', marks: 2, tex: 'Explain why the multiplier is smaller in an economy with a high marginal propensity to import.', scheme: 'B1 imports are a withdrawal: spending on imports becomes income abroad, not at home. B1 so less of each round of income is re-spent domestically; MPW higher, multiplier = 1/MPW smaller.' },
      { id: 'q3', marks: 2, tex: 'The multiplier is 1.25. Investment falls by £16bn. Calculate the change in national income.', scheme: 'M1 1.25 × −16. A1 a fall of £20bn.' },
      { id: 'q4', marks: 4, tex: 'MPS = 0.1, MPT = 0.3, MPM = 0.2. The government increases spending by £18bn. Calculate the change in national income and the net change in the budget balance.', scheme: 'M1 MPW = 0.6; k = 1.67. A1 ΔY = £30bn. M1 extra tax = 0.3 × 30 = £9bn. A1 net cost = 18 − 9 = £9bn (budget balance worsens by £9bn).' },
      { id: 'q5', marks: 4, tex: 'Explain why the effect of a rise in government spending on real output depends on the amount of spare capacity in the economy.', scheme: 'B1 higher G shifts AD right (with multiplier). B1 with spare capacity (flat AS), firms can raise output without higher costs: real output rises, little inflation. B1 near full capacity (steep/vertical AS), resources are scarce: costs and prices rise instead. B1 so the real output effect is smaller and inflation larger; diagram may be credited.' },
      { id: 'q6', marks: 9, tex: 'Explain the multiplier process, using a numerical example.', scheme: '9-mark levels. Indicative content: initial injection; becomes income; MPC/withdrawals; successive rounds; geometric series; formula 1/MPW; numerical example; effect on AD and national income; reverse multiplier. Level 3: clear process with accurate numerical example.' },
      { id: 'q7', marks: 15, tex: 'Explain why the size of the fiscal multiplier may vary between different economies and at different times.', scheme: '15-mark levels. Indicative content: size of withdrawals (MPM higher in open economies, MPT with tax structure, MPS with confidence); state of economy (spare capacity vs full employment); monetary policy reaction and interest rates (zero lower bound); crowding out; type of spending (infrastructure vs transfers vs tax cuts); targeting high-MPC households; expectations (Ricardian equivalence); exchange rate regime; accelerator effects; evidence. Level 5: developed analysis of several factors.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the view that, because of the multiplier, increased government spending is the best way to end a recession.', scheme: '25-mark levels. Analysis for: multiplier amplifies effect on income and jobs; large spare capacity in recession, little inflation; low interest rates limit crowding out; accelerator; automatic stabilisers; examples (2009 stimulus, 2020 furlough). Analysis against: multiplier may be small in an open economy with high MPT/MPM; time lags (infrastructure slow); crowding out; higher debt and future taxes (Ricardian effects); confidence and bond markets; monetary policy may be faster; supply-side causes of recession not addressed; government failure in choosing projects. Evaluation: depends on cause and depth of recession, fiscal space, interest rates, type of spending; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
