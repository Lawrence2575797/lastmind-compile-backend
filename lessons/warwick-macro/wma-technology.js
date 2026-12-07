/* Lesson: Technology, growth and convergence (Warwick EC108 Macroeconomics 1). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'wma-technology',
    subject: 'warwick-macro',
    title: 'Technology, growth and convergence',
    spec: ['EC108'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['The Solow model with technology: output per worker grows at $g$ in the steady state (previous lesson)',
        'Growth accounting and TFP (facts of growth lesson)',
        'Public goods, externalities and monopoly (micro lessons)'] },

      { id: 'b-h', type: 'h', text: 'The gap Solow leaves' },
      { id: 'b-1', type: 'p', lines: ['In Solow, long-run growth per worker equals $g$, the growth of technology, but $g$ is simply assumed',
        'So the deepest question is left open: what makes technology improve, and why faster in some places than others?',
        '<b>Endogenous growth</b> theory tries to explain $g$ inside the model'] },

      { id: 'c-h', type: 'h', text: 'Ideas are different from machines' },
      { id: 'c-1', type: 'p', lines: ['A machine is <b>rival</b>: if one worker uses a lathe, another cannot',
        'An idea is <b>non-rival</b>: the formula for a vaccine, a piece of software or a better way to lay out a factory can be used by any number of people at once (Romer, 1990)',
        'Ideas can be partly <b>excludable</b>: patents, copyright, trade secrets (Coca-Cola’s recipe)',
        'Consequences',
        '>a large fixed cost to discover, almost zero cost to copy: <b>increasing returns</b> to scale',
        '>so inventors need some monopoly power (patents) to recover the fixed cost; perfect competition would pay nothing for invention',
        '>but research benefits others who build on it (<b>spillovers</b>), so markets do too little R&D: a case for subsidies',
        '>UK R&D tax credits, public funding of universities and research councils, the patent system: all respond to this',
        'Examples: mRNA vaccine technology built on decades of publicly funded research; the transistor (Bell Labs, 1947) became the basis of every computer'] },

      { id: 'd-h', type: 'h', text: 'A simple endogenous growth model: AK' },
      { id: 'd-1', type: 'p', lines: ['Suppose returns to broad capital (machines, skills, knowledge together) do not diminish: $Y = AK$',
        'Capital accumulation: $\\Delta K = sY - \\delta K = (sA - \\delta)K$',
        'So output grows at a constant rate $g = sA - \\delta$, for ever'] },
      { id: 'd-ex', type: 'box', kind: 'example', title: 'Saving now changes growth', lines: ['$A = 0.3$, $\\delta = 0.05$, $s = 0.2$: $g = 0.06 - 0.05 = 1\\%$ a year',
        'Raise $s$ to 0.25: $g = 0.075 - 0.05 = 2.5\\%$ a year, permanently',
        'Contrast Solow: a higher saving rate only raised the level',
        'The difference comes entirely from whether the marginal product of capital falls as $K$ rises'] },

      { id: 'e-h', type: 'h', text: 'Creative destruction' },
      { id: 'e-1', type: 'p', lines: ['Schumpeter (1942): growth comes from new firms and products displacing old ones',
        'Aghion and Howitt (1992) model it: firms invest in R&D to win a temporary monopoly, which lasts until the next innovator replaces them',
        '>Kodak invented the digital camera but lost to it; Nokia led mobile phones until the smartphone; Blockbuster lost to streaming',
        'Implications',
        '>competition and entry matter: protecting incumbents slows growth',
        '>but too much competition removes the reward for innovating: the relation between competition and innovation can be inverted-U shaped',
        'The 2025 Nobel Prize in economics went to Joel Mokyr, Philippe Aghion and Peter Howitt for work on innovation-driven growth'] },

      { id: 'f-h', type: 'h', text: 'Catching up: imitation is cheaper than invention' },
      { id: 'f-1', type: 'p', lines: ['Countries behind the frontier can adopt existing technology: the "advantage of backwardness" (Gerschenkron, 1962)',
        'A simple catch-up rule: follower growth $= g + \\lambda \\times$ (log gap to the frontier)',
        '>frontier grows at $g = 1.5\\%$; follower starts at 40% of frontier income, gap $\\ln(100/40) \\approx 0.92$; it closes $\\lambda = 3\\%$ of the gap each year',
        '>initial growth $1.5 + 3 \\times 0.92 \\approx 4.25\\%$ a year, slowing as the gap closes',
        '>after 80 years the follower is at about 92% of the frontier',
        'Japan, South Korea, Taiwan and later China grew this way: importing machines, licensing technology, learning by exporting'] },
      { id: 'f-fig', type: 'fig', plot: { w: 440, h: 300, x: [0, 80], y: [0, 350], stepX: 10, stepY: 50, xLabel: 'years', yLabel: 'income per person', curves: [{ fn: function (t) { return 100 * Math.pow(1.015, t); }, color: 'navy' }, { fn: function (t) { return 100 * Math.pow(1.015, t) * Math.exp(-0.9163 * Math.exp(-0.03 * t)); }, color: 'green' }, { fn: function (t) { return 40 * Math.pow(1.015, t); }, color: 'red', dash: true }], labels: [{ at: [4, 315], text: 'frontier, 1.5% a year', color: 'navy', pos: 'e' }, { at: [4, 280], text: 'catching up: 92% after 80 years', color: 'green', pos: 'e' }, { at: [40, 35], text: 'no catch-up: stays at 40%', color: 'red', pos: 'e' }] }, alt: 'The frontier grows at 1.5% a year from 100 to about 329 after 80 years. A follower starting at 40 that closes 3% of the log gap each year grows about 4.25% a year at first and reaches about 92% of the frontier. Without catch-up it would stay at 40% of the frontier.' },

      { id: 'g-h', type: 'h', text: 'Why doesn’t everyone catch up?' },
      { id: 'g-1', type: 'p', lines: ['Adopting technology needs things many countries lack',
        '><b>human capital</b>: engineers, literate workers, managers',
        '><b>institutions</b>: secure property rights, enforceable contracts, limits on expropriation, low corruption',
        '>infrastructure, finance, openness to trade and ideas',
        'Institutions as a deep cause',
        '>North and South Korea: same culture, language and geography in 1945; different institutions; South Korea is now many times richer',
        '>Acemoglu, Johnson and Robinson (2001): where European settlers built institutions protecting property (US, Australia), countries prospered; where colonists built extractive institutions, poverty persisted',
        'Other explanations: geography and disease burden (Sachs), culture and trust; most economists see institutions as central but not the only factor'] },

      { id: 'h-h', type: 'h', text: 'At the frontier: is growth slowing?' },
      { id: 'h-1', type: 'p', lines: ['US TFP growth was high 1948–73, slow 1973–95, revived 1995–2004 with information technology, then slowed again',
        'Pessimists (Gordon, 2016): the great inventions (electricity, the engine, running water) were one-offs; ideas are getting harder to find (Bloom et al., 2020: research effort per unit of productivity growth keeps rising)',
        'Optimists: AI and biotechnology could be general-purpose technologies like electricity; gains may arrive with a lag as firms reorganise, as electricity’s did in the 1920s'] },

      { id: 'i-box', type: 'box', kind: 'key', title: 'Summary', lines: ['Ideas are non-rival: increasing returns; need some monopoly reward; spillovers mean too little R&D',
        'AK model: $g = sA - \\delta$; saving affects growth when returns to capital do not diminish',
        'Creative destruction: growth through entry and replacement',
        'Catch-up via imitation; conditional on human capital and institutions'] },
      { id: 'i-exam', type: 'box', kind: 'exam', title: 'In the exam', lines: ['Contrast Solow (exogenous $g$, saving affects level) with endogenous growth (saving or R&D affects $g$)',
        'Use North and South Korea as the cleanest evidence on institutions'] },
    ],
    questions: [
      { id: 'q1', marks: 4, tex: 'In an AK economy, $A = 0.4$, $\\delta = 0.06$ and $s = 0.25$. Find the growth rate. Find it again if $s = 0.3$, and explain why this differs from the Solow model.', scheme: 'A1 g = 0.25 × 0.4 − 0.06 = 4%. A1 g = 0.12 − 0.06 = 6%. B1 in AK, returns to capital constant, so higher saving permanently raises growth. B1 in Solow, diminishing returns mean saving affects only the level.' },
      { id: 'q2', marks: 6, tex: 'The frontier grows at 2% a year. A follower has 25% of frontier income and closes 4% of the log gap each year. Find its initial growth rate, how long it takes to halve the log gap, and its income relative to the frontier at that point.', scheme: 'M1 log gap = ln 4 ≈ 1.386. A1 growth = 2 + 4 × 1.386 ≈ 7.5%. M1 gap halves when e^{−0.04t} = 0.5. A1 t = ln 2 / 0.04 ≈ 17.3 years. M1 remaining gap 0.693. A1 relative income e^{−0.693} = 50%.' },
      { id: 'q3', marks: 8, tex: 'Explain why ideas being non-rival leads to increasing returns, and why this means a competitive market would under-provide innovation. Discuss how patents and R&D subsidies address the problem, with examples.', scheme: 'B1 non-rival: use by one does not reduce availability to others. B1 fixed cost of discovery, near-zero marginal cost of use. B1 so doubling all inputs including ideas more than doubles output: increasing returns. B1 price = marginal cost (≈ 0) cannot recover fixed cost: no incentive to invent. B1 patents grant temporary monopoly: reward but deadweight loss (drug prices). B1 spillovers: social return exceeds private, so even with patents too little R&D. B1 subsidies, tax credits (UK R&D tax credit), public research (mRNA, internet). B1 trade-off: patent breadth/length.' },
      { id: 'q4', marks: 10, tex: 'Evaluate the view that institutions are the main reason some countries have caught up with the richest economies and others have not.', scheme: 'Up to 10, levels. Knowledge (up to 3): catch-up through imitation; conditional convergence; institutions defined. Analysis (up to 4): North vs South Korea natural experiment; colonial origins (AJR 2001); property rights encourage investment and adoption; extractive institutions block creative destruction; alternatives: geography and disease (malaria, landlocked), human capital (Korea’s education push), culture/trust, policy (export orientation), luck and commodity prices; China growing fast with weak property rights but strong state capacity. Evaluation (up to 3): institutions a deep cause but interact with human capital and policy; hard to separate causes; supported conclusion.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
