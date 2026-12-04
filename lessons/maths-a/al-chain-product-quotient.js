/* Lesson: The chain, product and quotient rules (Edexcel A level 9MA0, P7.4). Built by scripts/build-lessons.js. */
(function (root) {
  var LESSON = {
    id: 'al-chain-product-quotient',
    subject: 'maths-a',
    title: 'The chain, product and quotient rules',
    spec: ['P7.4'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'The chain rule: a function of a function' },
      { id: 'a-1', type: 'p', lines: ['$y = (2x + 1)^5$: an outer function (power $5$) applied to an inner one ($2x + 1$)',
        '>let $u = 2x + 1$, so $y = u^5$',
        '>rates multiply: if $u$ changes $2$ times as fast as $x$, and $y$ changes $5u^4$ times as fast as $u$, then $y$ changes $5u^4 \\times 2$ times as fast as $x$'] },
      { id: 'a-eq', type: 'eq', tex: '\\frac{dy}{dx} = \\frac{dy}{du} \\times \\frac{du}{dx}' },
      { id: 'a-2', type: 'p', lines: ['Shortcut: differentiate the outside (leave the inside alone), then multiply by the derivative of the inside',
        '>$(2x + 1)^5 \\to 10(2x + 1)^4$',
        '>$e^{\\sin x} \\to \\cos x\\, e^{\\sin x}$',
        '>$\\ln(x^2 + 1) \\to \\dfrac{2x}{x^2 + 1}$; in general $\\dfrac{d}{dx}\\ln f(x) = \\dfrac{f\'(x)}{f(x)}$',
        '>$\\sin^2 x = (\\sin x)^2 \\to 2\\sin x\\cos x$',
        'Inverse form: $\\dfrac{dy}{dx} = \\dfrac{1}{dx/dy}$; for $x = y^2 + 3y$, $\\dfrac{dy}{dx} = \\dfrac{1}{2y + 3}$'] },

      { id: 'b-h', type: 'h', text: 'The product rule' },
      { id: 'b-1', type: 'p', lines: ['For $y = uv$, both factors change',
        '>think of a rectangle with sides $u$ and $v$: a small change adds a strip $u\\,\\delta v$ and a strip $v\\,\\delta u$ (the tiny corner $\\delta u\\,\\delta v$ vanishes in the limit)'] },
      { id: 'b-eq', type: 'eq', tex: '\\frac{d}{dx}(uv) = u\\frac{dv}{dx} + v\\frac{du}{dx}' },
      { id: 'b-ex', type: 'box', kind: 'example', title: 'Product and chain together', lines: ['$y = x^2\\sqrt{4x + 1}$',
        '>$u = x^2$, $u\' = 2x$; $v = (4x + 1)^{1/2}$, $v\' = 2(4x + 1)^{-1/2}$',
        '>$\\dfrac{dy}{dx} = \\dfrac{2x^2}{\\sqrt{4x + 1}} + 2x\\sqrt{4x + 1}$',
        '>common denominator: $\\dfrac{2x^2 + 2x(4x + 1)}{\\sqrt{4x + 1}} = \\dfrac{2x(5x + 1)}{\\sqrt{4x + 1}}$'] },

      { id: 'c-h', type: 'h', text: 'The quotient rule' },
      { id: 'c-eq', type: 'eq', tex: '\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{v\\dfrac{du}{dx} - u\\dfrac{dv}{dx}}{v^2}' },
      { id: 'c-1', type: 'p', lines: ['It is the product rule applied to $u \\times v^{-1}$',
        '>the order on top matters because of the minus: “bottom times derivative of top, minus top times derivative of bottom”',
        '>$\\dfrac{3x - 2}{x + 1}$: $\\dfrac{3(x + 1) - (3x - 2)}{(x + 1)^2} = \\dfrac{5}{(x + 1)^2}$',
        '>$\\tan x = \\dfrac{\\sin x}{\\cos x}$: $\\dfrac{\\cos^2 x + \\sin^2 x}{\\cos^2 x} = \\sec^2 x$',
        'Similarly $\\dfrac{d}{dx}\\sec x = \\sec x\\tan x$, $\\dfrac{d}{dx}\\operatorname{cosec} x = -\\operatorname{cosec} x\\cot x$, $\\dfrac{d}{dx}\\cot x = -\\operatorname{cosec}^2 x$'] },
      { id: 'k-box', type: 'box', kind: 'key', title: 'Watch for', lines: ['Decide the structure first: product, quotient, or function of a function',
        'Factorise the answer when asked for a given form',
        'Stationary points of a product: the exponential factor is never zero, so set the rest to zero'] },
    ],
    questions: [
      { id: 'q1', marks: 2, tex: 'Differentiate $(2x + 1)^5$.', scheme: 'M1 k(2x + 1)⁴. A1 10(2x + 1)⁴.' },
      { id: 'q2', marks: 3, tex: 'Given $y = x^2e^{3x}$, show that $\\dfrac{dy}{dx} = x(3x + 2)e^{3x}$.', scheme: 'M1 product rule form. A1 2xe^(3x) + 3x²e^(3x). A1 factorised x(3x + 2)e^(3x).' },
      { id: 'q3', marks: 4, tex: 'Given $y = x^2\\sqrt{4x + 1}$, show that $\\dfrac{dy}{dx} = \\dfrac{2x(5x + 1)}{\\sqrt{4x + 1}}$ and find the gradient when $x = 2$.', scheme: 'M1 product rule with chain rule on √(4x + 1). A1 2x√(4x + 1) + 2x²/√(4x + 1). A1 combines to the given form. B1 44/3.' },
      { id: 'q4', marks: 3, tex: 'Show that the derivative of $\\dfrac{3x - 2}{x + 1}$ is $\\dfrac{5}{(x + 1)^2}$, and hence explain why the curve has no stationary points.', scheme: 'M1 quotient rule. A1 5/(x + 1)². B1 numerator 5 is never zero.' },
      { id: 'q5', marks: 4, tex: 'Find the exact coordinates of the stationary point of $y = x^2\\ln x$, $x > 0$.', scheme: 'M1 product rule: 2x ln x + x. M1 x(2 ln x + 1) = 0, ln x = −½. A1 x = e^(−1/2). A1 y = −1/(2e).' },
      { id: 'q6', marks: 3, tex: 'Use the quotient rule to show that $\\dfrac{d}{dx}(\\sec x) = \\sec x\\tan x$.', scheme: 'M1 sec x = 1/cos x and quotient rule. A1 sin x/cos²x. A1 = (1/cos x)(sin x/cos x) = sec x tan x.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
