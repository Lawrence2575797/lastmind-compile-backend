// Check: Solving quadratics by factorising. Ported from the approved diagnostic (diagnostic-spec, 2026-12-18).
// Built with scratchpad port-sq.js; the written question QF11-a is the heart of it.
module.exports = {
 "lesson": "solving-quadratics",
 "plan": [
  "ex.double",
  "sq.kind",
  "sq.test",
  "sq.graph",
  "sq.zero",
  {
   "work": "QF11-a",
   "again": "QF10-h",
   "parts": [
    "sq.fact",
    "sq.split",
    "sq.line"
   ],
   "part": {
    "M50": "sq.fact",
    "M51": "sq.fact",
    "M52": "sq.fact",
    "M60": "sq.fact",
    "M61": "sq.fact",
    "M62": "sq.fact",
    "M01": "sq.fact",
    "M80": "sq.split",
    "M81": "sq.split",
    "M82": "sq.line",
    "M90": "sq.line",
    "M91": "sq.line",
    "MB1": "sq.line"
   },
   "stuck": {
    "QF9": "sq.line",
    "QF8": "sq.split"
   },
   "def": "sq.fact",
   "guard": [
    "\\)\\(|^x\\(",
    "Write the brackets first."
   ],
   "partial": [
    "MB1",
    "sq.split"
   ],
   "shape": [
    [
     "^x\\(x[+-]\\d+\\)[+-]\\d",
     "M50"
    ]
   ],
   "reveal": {
    "sq.split": "set both factors = 0"
   }
  }
 ],
 "C": {
  "sq.kind": {
   "t": "Why two linear factors make a quadratic",
   "main": "QF4-k",
   "spare": "QF4-g",
   "mis": "M41"
  },
  "sq.test": {
   "t": "What a solution is",
   "main": "QF10-e",
   "spare": "QF9-f",
   "mis": "MA1"
  },
  "sq.graph": {
   "t": "Solutions on the graph",
   "main": "QF3-i",
   "spare": "QF3-f",
   "mis": "M30"
  },
  "sq.zero": {
   "t": "Why one bracket has to be `0`",
   "main": "QF8-k",
   "spare": "QF8-h",
   "mis": "M80"
  },
  "sq.fact": {
   "t": "Factorising it",
   "probes": [
    "QF6-a",
    "QF5-i"
   ],
   "teach": {
    "clash": "Multiply out `(x+2)(x+3)`. Which two numbers made the `6` on the end, and which made the `5x`?",
    "teach": [
     "The number on the end is the two bracket numbers multiplied",
     "The number of `x`s is the same two numbers added",
     "So look for two numbers that multiply to the end number and add to the middle one"
    ],
    "g": [
     "`x^2+9x+14=(x+2)(x+?)`. What is the missing number?",
     "7",
     "`2` × `7` = `14` and `2` + `7` = `9`."
    ]
   }
  },
  "sq.split": {
   "t": "Splitting it into two equations",
   "probes": [
    "QF8-a"
   ],
   "teach": {
    "clash": "If `A` × `B` = `0`, can both `A` and `B` be numbers other than `0`?",
    "teach": [
     "A product is `0` only when one of its factors is `0`",
     "So one bracket is `0`, or the other one is",
     "That gives two short equations, one for each bracket"
    ],
    "g": [
     "`(x-1)(x-6)=0`. Type both values `x` could be.",
     "1, 6",
     "The first bracket is `0` when `x=1`, the second when `x=6`."
    ]
   }
  },
  "sq.line": {
   "t": "Solving each bracket",
   "probes": [
    "QF9-g"
   ],
   "teach": {
    "o": "QF8",
    "t": "Reads the solutions off the brackets without the reason",
    "check": "QF8-j",
    "from": "p",
    "clash": "Put `x=2` into `x+2`. Is it `0`?",
    "teach": [
     "Ask which `x` makes each bracket `0`",
     "`x+2` is `0` when `x=-2`",
     "The sign changes because you are cancelling the number, not because of a rule about brackets"
    ],
    "g": [
     "Which value of `x` makes `x+9` equal to `0`?",
     "-9",
     "`-9` + `9` = `0`."
    ]
   }
  }
 },
 "Q": {
  "QF4-k": {
   "k": "pick",
   "d": 1,
   "q": "What kind of expression is `(x+2)(x+3)`?",
   "o": [
    [
     "Quadratic, because `x` × `x` makes an `x^2`",
     true
    ],
    [
     "Linear, because each bracket is linear",
     "M41",
     "Thinks the type is passed on from the factors, or adds them"
    ],
    [
     "Quadratic, because it has two brackets",
     null,
     "Right answer for a surface reason"
    ],
    [
     "None yet: it has to be multiplied out first",
     "M20",
     "Thinks the type depends on how it is written"
    ]
   ],
   "a": "Quadratic, because `x` × `x` makes an `x^2`",
   "s": [
    "`(x+2)(x+3)=x^2+5x+6`"
   ],
   "y": "The link between linear factors and a quadratic, with the reason built into each option so a right answer for a wrong reason shows.",
   "id": "QF4-k",
   "out": "QF4"
  },
  "QF4-h": {
   "k": "num",
   "d": 1,
   "q": "When `x=3`, `x-1` is `2` and `x+2` is `5`. What is `(x-1)(x+2)` when `x=3`?",
   "a": [
    10
   ],
   "s": [
    "`2` × `5`"
   ],
   "w": {
    "7": [
     "M41",
     "Added the two factors"
    ],
    "25": [
     null,
     "Wrote the values side by side"
    ]
   },
   "y": "Separates adding the factors from an arithmetic slip.",
   "id": "QF4-h",
   "out": "QF4"
  },
  "QF2-f": {
   "k": "pick",
   "d": 2,
   "q": "Which of these is linear?",
   "o": [
    [
     "`4(x-3)`",
     true
    ],
    [
     "`(x+2)(x-1)`",
     "M20",
     "Sees no `x^2`, so calls it linear"
    ],
    [
     "`x`×`x+1`",
     "M20",
     "Sees no `x^2`, so calls it linear"
    ],
    [
     "`x^2-1`",
     "M21",
     "May read `x^2` as `2x`"
    ]
   ],
   "a": "`4(x-3)`",
   "s": [
    "`4x-12`"
   ],
   "y": "No `x^2` is showing in three of them. Only expanding separates them.",
   "id": "QF2-f",
   "out": "QF2"
  },
  "QF2-e": {
   "k": "num",
   "d": 1,
   "ord": 1,
   "q": "When `x=5`, what are `2x` and `x^2`? Type them in that order.",
   "a": [
    10,
    25
   ],
   "s": [
    "`2` × `5` = `10`",
    "`5` × `5` = `25`"
   ],
   "w": {
    "10,10": [
     "M21",
     "`x^2` read as `2x`"
    ],
    "25,25": [
     "M21",
     "`2x` read as `x^2`"
    ],
    "25,10": [
     "M21",
     "The two are swapped"
    ]
   },
   "y": "Numbers make the difference between doubling and squaring plain.",
   "id": "QF2-e",
   "out": "QF2"
  },
  "QF4-g": {
   "k": "pick",
   "d": 2,
   "q": "Which of these is <b>not</b> quadratic when multiplied out?",
   "o": [
    [
     "`3(x+4)`",
     true
    ],
    [
     "`x(x-1)`",
     "M20",
     "Does not see `x` alone as a linear factor"
    ],
    [
     "`(x+1)(x+1)`",
     null,
     "Thinks equal factors behave differently"
    ],
    [
     "`2x(x+5)`",
     "M20",
     "Does not see `2x` as a linear factor"
    ]
   ],
   "a": "`3(x+4)`, because `3` has no `x`",
   "s": [
    "`3x+12`"
   ],
   "y": "Both factors have to contain `x`.",
   "id": "QF4-g",
   "out": "QF4"
  },
  "QF10-e": {
   "k": "pick",
   "d": 1,
   "q": "You are told that `x=-3` might solve `x^2+5x+6=0`. How can you find out without solving it?",
   "o": [
    [
     "Work out `x^2+5x+6` with `x=-3` and see if it is `0`",
     true
    ],
    [
     "See whether `3` divides into `6`",
     "MA1",
     "Looks at the numbers, not at what a solution is"
    ],
    [
     "You have to solve it to know",
     "MA1",
     "A solution is seen as the end of a method, not as a value that fits"
    ]
   ],
   "a": "Substitute it: `9-15+6=0`, so it works",
   "s": [
    "A solution is a value that makes the equation true"
   ],
   "y": "Whether a solution is understood as a value that fits.",
   "id": "QF10-e",
   "out": "QF10"
  },
  "QF9-f": {
   "k": "pick",
   "d": 1,
   "q": "What is the quickest way to check that `x=-5` solves `x+5=0`?",
   "o": [
    [
     "Put `-5` in place of `x` and see if it gives `0`",
     true
    ],
    [
     "Solve it again the same way",
     "MA1",
     "Repeats the method, and would repeat the error"
    ],
    [
     "See if the sign is the opposite",
     "M82",
     "Trusts a rule about signs"
    ]
   ],
   "a": "Substitute it",
   "s": [
    "`-5` + `5` = `0`"
   ],
   "y": "Checking by meaning, not by repeating.",
   "id": "QF9-f",
   "out": "QF9"
  },
  "QF8-j": {
   "k": "pick",
   "d": 2,
   "q": "The solutions of `(x+2)(x+3)=0` are `-2` and `-3`. Why are they negative?",
   "o": [
    [
     "`x+2` is `0` only when `x` is `-2`, and `x+3` only when `x` is `-3`",
     true
    ],
    [
     "You always change the sign at the end",
     "M82",
     "A rule with no reason"
    ],
    [
     "The `6` on the end is positive",
     null,
     "Linked to the wrong feature"
    ],
    [
     "The brackets have plus signs, so the solutions are `2` and `3`",
     "M82",
     "Reads the numbers off the brackets"
    ]
   ],
   "a": "Each one makes a bracket equal `0`",
   "s": [
    "`-2` + `2` = `0`"
   ],
   "y": "Separates a rule that works from knowing why it works.",
   "id": "QF8-j",
   "out": "QF8"
  },
  "QF3-i": {
   "k": "num",
   "d": 1,
   "g": [
    1,
    5,
    6,
    3
   ],
   "q": "This is the graph of `y=x^2+5x+6`. Use it to solve `x^2+5x+6=0`.",
   "a": [
    -2,
    -3
   ],
   "s": [
    "The curve meets the `x`-axis at `-3` and `-2`"
   ],
   "w": {
    "0": [
     "M30",
     "Gave the output, not the input"
    ],
    "6": [
     "M30",
     "Read the `y`-intercept"
    ],
    "-2.5": [
     "M30",
     "Read the turning point"
    ],
    "2,3": [
     null,
     "Right points, signs dropped"
    ],
    "-2": [
     null,
     "One root only"
    ],
    "-3": [
     null,
     "One root only"
    ]
   },
   "y": "What a solution is, on the graph of the quadratic just built, before any algebra is used to find one.",
   "id": "QF3-i",
   "out": "QF3"
  },
  "QF3-f": {
   "k": "pick",
   "d": 1,
   "g": [
    1,
    -6,
    5
   ],
   "lab": [
    [
     "P",
     0,
     5
    ],
    [
     "Q",
     1,
     0
    ],
    [
     "R",
     3,
     -4
    ]
   ],
   "q": "Which labelled point shows a solution of “expression = `0`”?",
   "o": [
    [
     "Q",
     true
    ],
    [
     "P",
     "M30",
     "The `y`-intercept"
    ],
    [
     "R",
     "M30",
     "The turning point"
    ]
   ],
   "a": "Q, because it is on the `x`-axis",
   "s": [
    "The output is `0` only at points on the `x`-axis"
   ],
   "y": "No calculation and no reading of scales, so a wrong answer is about meaning.",
   "id": "QF3-f",
   "out": "QF3"
  },
  "QF8-k": {
   "k": "pick",
   "d": 1,
   "q": "`(x+2)(x+3)=0`. What must be true?",
   "o": [
    [
     "`x+2=0` or `x+3=0`",
     true
    ],
    [
     "`x+2=0` and `x+3=0`",
     "M80",
     "Thinks both brackets are `0` at once"
    ],
    [
     "`x+2=0` or `x+3=0`, and the same split would work if it equalled `6`",
     "M81",
     "Splits the product for any number"
    ],
    [
     "`x=2` or `x=3`",
     "M82",
     "Reads the solutions off the brackets"
    ]
   ],
   "a": "`x+2=0` or `x+3=0`",
   "s": [
    "A product is `0` only when one of its factors is `0`"
   ],
   "y": "Three wrong options for three different beliefs about the step that turns one equation into two.",
   "id": "QF8-k",
   "out": "QF8"
  },
  "QF8-g": {
   "k": "num",
   "d": 1,
   "ord": 1,
   "q": "Put `x=7` into `(x-7)(x+2)`. Type the value of the first bracket, then the second.",
   "a": [
    0,
    9
   ],
   "s": [
    "`0` × `9` = `0`"
   ],
   "w": {
    "0,0": [
     "M80",
     "Both brackets taken as `0`"
    ],
    "7,-2": [
     "M80",
     "Gave the two solutions"
    ]
   },
   "y": "Asks for both values at one `x`. A student with two values in mind writes `0, 0`.",
   "id": "QF8-g",
   "out": "QF8"
  },
  "QF8-h": {
   "k": "pick",
   "d": 1,
   "q": "Which equation lets you say something about `x-2` straight away?",
   "o": [
    [
     "`(x-2)(x+5)=0`",
     true
    ],
    [
     "`(x-2)(x+5)=10`",
     "M81",
     "Splits for any number"
    ],
    [
     "`(x-2)(x+5)=1`",
     "M81",
     "Thinks `1` works like `0`"
    ],
    [
     "All of them",
     "M81",
     "Splits for any number"
    ]
   ],
   "a": "`(x-2)(x+5)=0`",
   "s": [
    "Only `0` forces a factor to be `0`"
   ],
   "y": "Only the number on the right changes.",
   "id": "QF8-h",
   "out": "QF8"
  },
  "QF6-a": {
   "k": "num",
   "d": 1,
   "pair": [
    5,
    6
   ],
   "q": "Find two numbers that multiply to `6` and add to `5`.",
   "a": [
    2,
    3
   ],
   "s": [
    "`1` and `6` add to `7`",
    "`2` and `3` add to `5`"
   ],
   "y": "The exact search needed for `x^2+5x+6`, with no algebra.",
   "id": "QF6-a",
   "out": "QF6"
  },
  "QF5-i": {
   "k": "pick",
   "d": 1,
   "q": "`(x+3)(x+8)` multiplied out ends in which number?",
   "o": [
    [
     "`24`",
     true
    ],
    [
     "`11`",
     "M51",
     "Used the sum"
    ],
    [
     "`8`",
     "M52",
     "Copied a number across"
    ],
    [
     "`38`",
     null,
     "Wrote the digits side by side"
    ]
   ],
   "a": "`24`",
   "s": [
    "`3` × `8`"
   ],
   "y": "One number only, so sum, product and copying give three different answers.",
   "id": "QF5-i",
   "out": "QF5"
  },
  "QF8-a": {
   "k": "pick",
   "d": 1,
   "q": "`A` × `B` = `0`. What do you know for certain?",
   "o": [
    [
     "At least one of them is `0`",
     true
    ],
    [
     "Both of them are `0`",
     "M80",
     "One zero is enough"
    ],
    [
     "Nothing: they could be anything",
     "M81",
     "Does not see that `0` is special"
    ],
    [
     "One is the negative of the other",
     null,
     "Confused with adding to `0`"
    ]
   ],
   "a": "At least one of them is `0`",
   "s": [
    "If neither were `0`, the product could not be `0`"
   ],
   "y": "The property with no algebra.",
   "id": "QF8-a",
   "out": "QF8"
  },
  "QF9-g": {
   "k": "num",
   "d": 1,
   "q": "Which value of `x` makes `x+9` equal to `0`?",
   "a": [
    -9
   ],
   "s": [
    "`-9` + `9` = `0`"
   ],
   "w": {
    "0": [
     null,
     "Gave the value of the expression"
    ],
    "9": [
     "M90",
     "The sign is left unchanged"
    ]
   },
   "y": "The same equation in words. Right here but wrong in a quadratic means the link is missing, not the solving.",
   "id": "QF9-g",
   "out": "QF9"
  },
  "QF11-a": {
   "k": "step",
   "d": 2,
   "st": "x^2-x-12=0",
   "tri": [
    -1,
    -12
   ],
   "q": "Solve",
   "a": "`x=4` or `x=-3`",
   "s": [
    "`(x-4)(x+3)=0`",
    "x=4 or x=-3"
   ],
   "y": "Mixed signs and a hidden `1` in the middle term.",
   "id": "QF11-a",
   "out": "QF11",
   "bad": "(x-6)(x+2)=0"
  },
  "QF10-h": {
   "k": "step",
   "d": 2,
   "st": "x^2-6x+8=0",
   "tri": [
    -6,
    8
   ],
   "q": "Solve by factorising",
   "a": "`x=2` or `x=4`",
   "s": [
    "`(x-2)(x-4)=0`",
    "x=2 or x=4"
   ],
   "y": "A fresh example with negatives.",
   "id": "QF10-h",
   "out": "QF10",
   "bad": "(x+2)(x+4)=0"
  },
  "QF5-h": {
   "k": "pick",
   "d": 1,
   "q": "Which of these is written as a product?",
   "o": [
    [
     "`x(x-4)`",
     true
    ],
    [
     "`x(x+3)+2`",
     "M50",
     "The last step is an addition"
    ],
    [
     "`(x+1)+(x+6)`",
     "M50",
     "Two brackets, but added"
    ],
    [
     "`x^2+9x`",
     null,
     "A sum of two terms"
    ]
   ],
   "a": "`x(x-4)`",
   "s": [
    "The last thing you do is multiply"
   ],
   "y": "“Has brackets” and “is a product” are pulled apart.",
   "id": "QF5-h",
   "out": "QF5"
  },
  "QF6-j": {
   "k": "num",
   "d": 1,
   "pair": [
    11,
    18
   ],
   "q": "Find two numbers that multiply to `18` and add to `11`.",
   "a": [
    2,
    9
   ],
   "s": [
    "`1`+`18`=`19`, `2`+`9`=`11`, `3`+`6`=`9`"
   ],
   "y": "Both conditions matter. `3`, `6` and `1`, `18` show the product only; `5`, `6` shows the sum only.",
   "id": "QF6-j",
   "out": "QF6"
  },
  "QF6-k": {
   "k": "num",
   "d": 2,
   "pair": [
    -2,
    -15
   ],
   "q": "Find two numbers that multiply to `-15` and add to `-2`.",
   "a": [
    3,
    -5
   ],
   "s": [
    "One of each sign",
    "The sum is negative, so the bigger one is negative"
   ],
   "y": "Reversed signs give `5` and `-3`, which adds to `2`. That answer confirms a sign problem.",
   "id": "QF6-k",
   "out": "QF6"
  },
  "QF11-l": {
   "k": "num",
   "d": 1,
   "q": "Type every number whose square is `81`.",
   "a": [
    9,
    -9
   ],
   "s": [
    "`9` × `9` and `-9` × `-9`"
   ],
   "w": {
    "9": [
     "MB1",
     "The negative solution is missed"
    ],
    "-9": [
     null,
     "Only the negative given"
    ]
   },
   "y": "Two solutions with no equation to solve.",
   "id": "QF11-l",
   "out": "QF11"
  }
 },
 "MIS": {
  "M41": {
   "o": "QF4",
   "t": "Adds the factors when they should be multiplied",
   "check": "QF4-h",
   "from": "p",
   "clash": "`(x+2)(x+3)` has no sign between the brackets. What does that mean?",
   "teach": [
    "Two brackets side by side are multiplied",
    "At each `x`, work out each bracket, then multiply the two values"
   ],
   "g": [
    "When `x=2`, `x+1` is `3` and `x+4` is `6`. What is `(x+1)(x+4)`?",
    "18",
    "`3` × `6`."
   ]
  },
  "M20": {
   "o": "QF2",
   "t": "Judges by how it looks, without simplifying",
   "check": "QF2-f",
   "from": "r",
   "ref": "cfg",
   "clash": "`x^2+3x-x^2` has an `x^2` in it. What is left when you collect like terms?",
   "teach": [
    "Expand brackets and collect like terms first",
    "Then look at the highest power of `x` that is left",
    "`x(x+2)` is quadratic with no `x^2` showing; `x^2+3x-x^2` is linear with two"
   ],
   "g": [
    "Simplify `x^2+3x-x^2`. How many `x`s are left?",
    "3",
    "The `x^2` terms cancel, leaving `3x`."
   ]
  },
  "M21": {
   "o": "QF2",
   "t": "Treats `2x` and `x^2` as the same thing",
   "check": "QF2-e",
   "from": "p",
   "clash": "When `x=5`, is `2x` the same as `x^2`?",
   "teach": [
    "`2x` means `2` × `x`",
    "`x^2` means `x` × `x`",
    "They match only when `x` is `0` or `2`"
   ],
   "g": [
    "What is `x^2` when `x=10`?",
    "100",
    "`10` × `10`, while `2x` would be `20`."
   ]
  },
  "MA1": {
   "o": "QF10",
   "t": "Does not use substitution to test a solution",
   "check": "QF10-e",
   "from": "r",
   "ref": "vc",
   "clash": "Without solving again, how could you find out whether `x=2` works?",
   "teach": [
    "Put the value in everywhere `x` appears",
    "If the two sides match, it is a solution",
    "Use one value at a time"
   ],
   "g": [
    "What is `x^2+5x+6` when `x=-2`?",
    "0",
    "`4-10+6=0`, so `-2` is a solution."
   ]
  },
  "M82": {
   "o": "QF8",
   "t": "Reads the solutions off the brackets without the reason",
   "check": "QF8-j",
   "from": "p",
   "clash": "Put `x=2` into `x+2`. Is it `0`?",
   "teach": [
    "Ask which `x` makes each bracket `0`",
    "`x+2` is `0` when `x=-2`",
    "The sign changes because you are cancelling the number, not because of a rule about brackets"
   ],
   "g": [
    "Which value of `x` makes `x+9` equal to `0`?",
    "-9",
    "`-9` + `9` = `0`."
   ]
  },
  "M30": {
   "o": "QF3",
   "t": "Confuses the roots with the y-intercept or turning point",
   "check": "QF3-f",
   "from": "p",
   "clash": "At the point where the curve crosses the `y`-axis, is the output `0`?",
   "teach": [
    "Solving “expression = `0`” asks for the inputs whose output is `0`",
    "An output of `0` is a point on the `x`-axis",
    "The `y`-intercept answers a different question: the output when `x` is `0`"
   ],
   "g": [
    "A curve passes through `(0, 8)`, `(2, 0)` and `(4, 0)`. Type the two roots.",
    "2, 4",
    "Those are the points whose output is `0`."
   ]
  },
  "M80": {
   "o": "QF8",
   "t": "Thinks both factors are `0` at once, so `x` has two values at once",
   "check": "QF8-g",
   "from": "r",
   "ref": "vc",
   "clash": "Put `x=4` in both brackets of `(x-4)(x+1)`. What is the second bracket?",
   "teach": [
    "`x` stands for one number, the same number everywhere it appears",
    "When `x=4`, `(x-4)(x+1)` is `0` × `5`",
    "Only one bracket has to be `0`; the other can be anything"
   ],
   "g": [
    "In `(x-2)(x+6)`, put `x=2`. What is the second bracket?",
    "8",
    "So the product is `0` × `8`, which is `0`."
   ]
  },
  "M81": {
   "o": "QF8",
   "t": "Splits the product when the other side is not `0`",
   "check": "QF8-h",
   "from": "r",
   "ref": "gust",
   "clash": "If `A` × `B` = `12`, could `A` be `24`?",
   "teach": [
    "A product of `12` could be `3` × `4`, `24` × `0.5`, or many others",
    "So it says nothing about either factor alone",
    "A product of `0` is different: some factor must be `0`"
   ],
   "g": [
    "`A` × `B` = `12` and `A` is `24`. What is `B`? Use a decimal.",
    "0.5",
    "Neither factor had to be `12`."
   ]
  },
  "M51": {
   "o": "QF5",
   "t": "Swaps the jobs of the sum and the product",
   "check": "QF5-i",
   "from": "p",
   "clash": "Expand `(x+1)(x+1)`. Is the number on the end `2`?",
   "teach": [
    "The last piece is number × number, so the end number is the product",
    "The two `x` pieces are collected, so the number of `x`s is the sum"
   ],
   "g": [
    "In `(x+3)(x+10)`, how many `x`s are there after collecting?",
    "13",
    "`10x+3x`."
   ]
  },
  "M52": {
   "o": "QF5",
   "t": "Copies the coefficients straight into the brackets",
   "check": "QF5-i",
   "from": "p",
   "clash": "Expand `(x+7)(x+10)`. What number is on the end?",
   "teach": [
    "The numbers in the brackets are not `b` and `c`",
    "They are the two numbers that multiply to `c` and add to `b`"
   ],
   "g": [
    "`(x+7)(x+10)` ends in what number?",
    "70",
    "Not `10`, so it is not `x^2+7x+10`."
   ]
  },
  "M50": {
   "o": "QF5",
   "t": "Thinks any expression with a bracket is factorised",
   "check": "QF5-h",
   "from": "p",
   "clash": "In `x(x+7)+10`, what is the last thing you do: multiply or add?",
   "teach": [
    "Factorised means written as a multiplication and nothing else",
    "If a `+` or `-` is left outside the brackets, it is still a sum"
   ],
   "g": [
    "`x^2+6x` factorises to `x(x+?)`. What is the missing number?",
    "6",
    "`x(x+6)` is one multiplication."
   ]
  },
  "M60": {
   "o": "QF6",
   "t": "Checks the product but not the sum",
   "check": "QF6-j",
   "from": "p",
   "clash": "`1` and `6` multiply to `6`. Do they add to `5`?",
   "teach": [
    "Two conditions, and the pair must pass both",
    "List every pair for the product, then write each sum beside it"
   ],
   "g": [
    "For the product `20`, which pair adds to `12`? Type both numbers.",
    "2, 10",
    "`1` and `20` give `21`; `4` and `5` give `9`; `2` and `10` give `12`."
   ]
  },
  "M61": {
   "o": "QF6",
   "t": "Checks the sum but not the product",
   "check": "QF6-j",
   "from": "p",
   "clash": "Lots of pairs add to `7`. Which of them multiply to `12`?",
   "teach": [
    "Start from the product, because it has only a few pairs",
    "Then use the sum to choose between them"
   ],
   "g": [
    "Two numbers multiply to `18` and add to `9`. Type them.",
    "3, 6",
    "`4` and `5` also add to `9`, but they multiply to `20`."
   ]
  },
  "M62": {
   "o": "QF6",
   "t": "Finds the right sizes with the wrong signs",
   "check": "QF6-k",
   "from": "p",
   "clash": "Add your two numbers again, with their signs. Which side of zero are you?",
   "teach": [
    "Product positive: both signs the same, and the sum says which",
    "Product negative: one of each, and the bigger size takes the sign of the sum"
   ],
   "g": [
    "Multiply to `-8`, add to `2`. Type both numbers.",
    "4, -2",
    "One of each sign, with the bigger one positive."
   ]
  },
  "MB1": {
   "o": "QF11",
   "t": "Gives only one solution when there are two",
   "check": "QF11-l",
   "from": "r",
   "ref": "de",
   "clash": "Is `(-7)^2` also `49`?",
   "teach": [
    "`x^2=49` is true for `7` and for `-7`",
    "The factors show both: `(x+7)(x-7)=0`"
   ],
   "g": [
    "Solve `x^2=25`. Type both solutions.",
    "5, -5",
    "Both squares are `25`."
   ]
  }
 }
};
