/* Lesson: Money, financial markets and bond yields (AQA A-level Economics 7136, 3.2.4.1). Built by scripts/build-lessons.js. */
(function (root) {
  var G = 'green', B = 'navy', R = 'red', M = 'muted', K = 'ink';
  function axes(y, x) { return [{ t: 'seg', a: [1, 1], b: [1, 7.8], arrow: true, color: K, w: 1.6 }, { t: 'seg', a: [1, 1], b: [9.8, 1], arrow: true, color: K, w: 1.6 }, { t: 'text', at: [1, 7.8], text: y, pos: 'e', small: true }, { t: 'text', at: [9.8, 1], text: x, pos: 'sw', small: true }]; }
  function tx(at, s, c, pos, small) { return { t: 'text', at: at, text: s, color: c || K, pos: pos || 'e', small: !!small }; }
  function fig(items, w, h) { return { w: w || 460, h: h || 360, view: [0, 10, 0, 8], items: [].concat.apply([], items) }; }
  // price £50..£160 on x = 1 + (P - 40) * 0.07; yield % on y = 1 + Y * 0.6
  function px(P) { return 1 + (P - 40) * 0.07; } function py(Y) { return 1 + Y * 0.6; }
  var curve = []; for (var P = 50; P <= 160; P += 5) curve.push([px(P), py(500 / P)]);
  function mark(P, lab) { var p = [px(P), py(500 / P)]; return [{ t: 'seg', a: [1, p[1]], b: p, color: M, w: 1.1, dash: true }, { t: 'seg', a: [p[0], 1], b: p, color: M, w: 1.1, dash: true }, { t: 'dot', at: p, color: K }, tx([p[0], 1], '£' + P, K, 's', true), tx([1, p[1]], lab, K, 'w', true)]; }
  var bondFig = fig([axes('Yield (%)', 'Bond price'),
    { t: 'poly', pts: curve, open: true, color: B, w: 2.6 }, tx(curve[0], 'yield = £5 ÷ price', B, 'e', true),
    mark(80, '6.25'), mark(100, '5'), mark(125, '4')]);

  var LESSON = {
    id: 'money-financial-markets',
    subject: 'economics',
    title: 'Money, financial markets and bond yields',
    spec: ['3.2.4.1'],
    blocks: [
      { id: 'a-h', type: 'h', text: 'What you need first' },
      { id: 'a-1', type: 'p', lines: ['Saving is a withdrawal and investment an injection in the circular flow',
        'Interest is the price of borrowing money (and the reward for lending it)',
        'Percentages and percentage changes'] },

      { id: 'b-h', type: 'h', text: 'What money is' },
      { id: 'b-1', type: 'p', lines: ['<b>Money</b>: anything generally accepted as payment for goods and services and settlement of debts',
        'Four functions',
        '><b>medium of exchange</b>: avoids barter and the need for a ‘double coincidence of wants’',
        '><b>store of value</b>: wealth can be held and spent later (weakened by inflation)',
        '><b>unit of account</b>: a common measure for prices, so values can be compared',
        '><b>standard of deferred payment</b>: debts can be agreed now and paid later in money',
        'Characteristics of good money: acceptable, durable, portable, divisible, scarce (limited in supply), hard to forge',
        'Modern money is <b>fiat money</b>: its value rests on trust and legal status, not on gold',
        '>in the UK most money is not notes and coins but <b>bank deposits</b>: entries in banks’ records'] },
      { id: 'b-2', type: 'p', lines: ['<b>Narrow money</b>: notes and coins plus banks’ balances (reserves) at the central bank',
        '>money that can be used immediately for payments',
        '<b>Broad money</b>: narrow money plus bank and building-society deposits, including savings deposits (in the UK, M4 or its newer form M4ex)',
        '>broad money is far larger than narrow money because most money is created by banks when they lend (next lesson)'] },

      { id: 'c-h', type: 'h', text: 'The financial markets' },
      { id: 'c-1', type: 'p', lines: ['Financial markets bring together those with spare funds (savers, lenders) and those who need funds (borrowers, firms, governments)',
        '<b>Money markets</b>: <b>short-term</b> lending and borrowing, usually under a year',
        '>e.g. interbank loans, Treasury bills, commercial paper, overdrafts',
        '>helps banks and firms manage day-to-day cash',
        '<b>Capital markets</b>: <b>medium- and long-term</b> finance through shares (equities) and bonds',
        '><b>primary market</b>: new shares or bonds are sold to raise fresh funds (e.g. a company’s flotation, the government selling new gilts)',
        '><b>secondary market</b>: existing shares and bonds are bought and sold between investors (e.g. the London Stock Exchange)',
        '>the secondary market matters because it makes assets <b>liquid</b>: buyers will pay more for a new bond if they know they can sell it later',
        '<b>Foreign exchange (forex) markets</b>: currencies are traded for trade, investment and speculation',
        '>also <b>forward</b> markets: agreeing an exchange rate now for a future date, which reduces risk for traders'] },
      { id: 'c-2', type: 'p', lines: ['Functions of financial markets',
        '>to facilitate <b>saving</b>: safe places to hold wealth and earn a return',
        '>to <b>lend</b> to businesses and individuals: channelling saving into investment and consumption',
        '>to facilitate the <b>exchange</b> of goods and services: payment systems',
        '>to provide <b>forward</b> markets in currencies and commodities: managing risk',
        '>to provide a market for <b>equities</b>: firms raise capital and owners can sell their stakes'] },

      { id: 'd-h', type: 'h', text: 'Debt and equity' },
      { id: 'd-1', type: 'p', lines: ['<b>Debt</b> (loans, bonds): the borrower must repay the principal and pay interest, whatever happens to profits',
        '>lenders are creditors and are paid before shareholders if the firm fails',
        '<b>Equity</b> (shares): part-ownership of a company',
        '>shareholders receive dividends only if the firm chooses to pay them, and gain or lose as the share price changes',
        '>no obligation to repay, but the owners’ control is shared',
        'For a firm: debt is cheaper (interest is tax-deductible) but riskier (fixed payments); equity is safer but dilutes ownership'] },

      { id: 'e-h', type: 'h', text: 'Bonds and the inverse link between price and yield' },
      { id: 'e-1', type: 'p', lines: ['A <b>bond</b> is an IOU: the issuer borrows a fixed sum (the nominal or face value) and pays a fixed annual <b>coupon</b> until the bond matures',
        '>UK government bonds are called <b>gilts</b>',
        'After issue, the bond trades on the secondary market at a price that can differ from its face value',
        'The <b>yield</b> is the return the buyer gets on the price they pay'] },
      { id: 'e-eq', type: 'eq', tex: '\\text{yield} = \\dfrac{\\text{annual coupon}}{\\text{market price of bond}} \\times 100' },
      { id: 'e-fig', type: 'fig', geo: bondFig, alt: 'Curve showing the inverse relationship between a bond’s market price and its yield, for a bond paying a £5 annual coupon. At a price of £80 the yield is 6.25%; at £100 it is 5%; at £125 it is 4%.' },
      { id: 'e-ex', type: 'box', kind: 'example', title: 'Worked example: bond prices and yields', lines: ['A gilt with a face value of £100 pays a coupon of £5 a year',
        '>bought at £100: yield = 5 ÷ 100 × 100 = <b>5%</b>',
        'Market interest rates rise to 6.25%: nobody will pay £100 for a 5% return',
        '>the price falls until the yield matches: 5 ÷ P = 0.0625, so P = <b>£80</b>',
        'Market interest rates fall to 4%',
        '>price rises: 5 ÷ P = 0.04, so P = <b>£125</b>',
        'So bond prices and yields move in <b>opposite directions</b>; the coupon is fixed, so only the price can adjust',
        'Holder’s gain or loss: someone who bought at £100 and sells at £80 makes a capital loss of £20 (20%), wiping out four years of coupons'] },
      { id: 'e-2', type: 'p', lines: ['Why it matters',
        '>when the Bank of England buys gilts (quantitative easing), it pushes gilt prices up and yields down, lowering long-term interest rates across the economy',
        '>government borrowing costs: if investors fear high inflation or unsustainable debt, gilt prices fall and yields rise (e.g. September–October 2022 after the ‘mini-budget’)',
        '>banks, pension funds and insurers hold large amounts of bonds: falling bond prices can damage their balance sheets',
        'Beyond the spec: the <b>yield to maturity</b> also includes the gain or loss at maturity, when the bond repays £100',
        '>a bond bought at £80 with one year left pays £5 + £100 = £105: return = 25 ÷ 80 = 31.25% for that year'] },

      { id: 'k-def', type: 'box', kind: 'definition', title: 'Key terms', lines: ['<b>Money</b>: anything generally acceptable in payment; medium of exchange, store of value, unit of account, standard of deferred payment',
        '<b>Narrow money</b>: notes, coins and banks’ reserves at the central bank; <b>broad money</b>: narrow money plus bank deposits',
        '<b>Money market</b>: short-term borrowing and lending; <b>capital market</b>: long-term finance through shares and bonds',
        '<b>Primary / secondary market</b>: sale of new securities / trading of existing ones',
        '<b>Bond</b>: a tradeable IOU paying a fixed coupon; <b>yield</b>: coupon ÷ market price',
        '<b>Equity</b>: a share in the ownership of a company'] },
      { id: 'k-exam', type: 'box', kind: 'exam', title: 'Exam technique', lines: ['Bond questions: write the yield formula, then rearrange for the price; state the inverse relationship clearly',
        'Distinguish money markets (short-term) from capital markets (long-term), and primary from secondary',
        'Link to monetary policy: QE works through bond prices and yields'] },
    ],
    questions: [
      { id: 'q1', marks: 1, tex: 'A bond pays a fixed coupon of £4 a year. If its market price rises from £100 to £125, its yield:<br>A: rises from 4% to 5%<br>B: falls from 4% to 3.2%<br>C: falls from 4% to 3%<br>D: is unchanged at 4%', scheme: 'B. 4 ÷ 125 = 3.2%.' },
      { id: 'q2', marks: 2, tex: 'Explain the difference between the money market and the capital market.', scheme: 'B1 money market: short-term lending and borrowing (under a year), e.g. interbank loans, Treasury bills. B1 capital market: medium- to long-term finance through shares and bonds, e.g. a firm issuing shares.' },
      { id: 'q3', marks: 2, tex: 'A government bond has a face value of £100 and pays a coupon of £3 a year. Market interest rates on similar bonds rise to 4%. Calculate the new market price of the bond.', scheme: 'B1 3 ÷ P = 0.04. B1 P = £75.' },
      { id: 'q4', marks: 4, tex: 'Explain two functions of money.', scheme: 'For each function (max 2): B1 identifies (medium of exchange / store of value / unit of account / standard of deferred payment). B1 explains, e.g. medium of exchange removes the need for a double coincidence of wants, reducing transaction costs.' },
      { id: 'q5', marks: 4, tex: 'Explain why the prices of existing bonds fall when market interest rates rise.', scheme: 'B1 the coupon on an existing bond is fixed. B1 new bonds offer the higher interest rate, so the old bond is less attractive at its old price. B1 investors sell the old bond / demand falls, so its price falls. B1 until its yield (coupon ÷ price) equals the market rate; e.g. numerical illustration.' },
      { id: 'q6', marks: 9, tex: 'Explain the main functions of financial markets in an economy.', scheme: '9-mark levels. Indicative content: link savers and borrowers; facilitate saving; lending to firms and households, financing investment and consumption; payment systems for exchange; forward markets reduce currency and commodity risk; equity markets allow firms to raise capital and owners to sell; secondary markets provide liquidity; price discovery for risk; examples. Level 3: well-developed explanation of several functions with links to the real economy.' },
      { id: 'q7', marks: 15, tex: 'Discuss the advantages and disadvantages for a large company of raising finance by issuing shares rather than borrowing.', scheme: '15-mark levels. Indicative content: shares: no obligation to repay or pay dividends, lower risk of insolvency, large sums via capital markets; but dilutes ownership and control, takeover risk, costly flotation, shareholders expect returns, short-termism; borrowing (loans, bonds): keeps control, interest tax-deductible, cheaper when rates low; but fixed payments, insolvency risk, interest-rate risk, covenants. Evaluation: depends on interest rates, existing gearing, stock market conditions, size and stability of profits. Level 5: balanced analysis with a supported judgement.' },
      { id: 'q8', marks: 25, tex: 'Evaluate the importance of well-functioning financial markets for economic growth.', scheme: '25-mark levels. Analysis: channel saving into investment (capital stock, LRAS); allocate funds to most productive uses; liquidity via secondary markets lowers cost of capital; risk-sharing and forward markets encourage trade and investment; payment systems; equity finance for innovation; bond markets fund government infrastructure. Counter-arguments: market failures in finance: asymmetric information, speculation and bubbles, short-termism, misallocation (e.g. 2008 housing credit), excessive risk and crises causing recessions and hysteresis; finance can draw talent from productive sectors; growth also depends on education, technology, institutions. Evaluation: necessary but not sufficient; quality of regulation decisive; supported conclusion needed for Level 5.' },
    ],
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LESSON;
  else { root.LM_LESSONS = root.LM_LESSONS || {}; root.LM_LESSONS[LESSON.id] = LESSON; }
})(this);
