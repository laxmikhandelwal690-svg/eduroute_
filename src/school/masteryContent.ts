import type { Stream } from "./data";
export const rootCauses = [
  "Conceptual Gap",
  "Formula / Recall Slip",
  "Calculation / Silly Error",
  "Time-Trap / Guess",
] as const;
export type RootCause = (typeof rootCauses)[number];
export type Twin = {
  prompt: string;
  options: string[];
  correct: number;
  explanation: string;
};
export type ConceptFix = {
  micro: string;
  choices: string[];
  correct: number;
  distractors: RootCause[];
  twins: Twin[];
};
const C = rootCauses[0],
  F = rootCauses[1],
  A = rootCauses[2];
const twin = (
  prompt: string,
  options: string[],
  correct: number,
  explanation: string,
): Twin => ({ prompt, options, correct, explanation });
export const masteryContent: Record<string, ConceptFix> = {
  "s-motion": {
    micro: "What must be included for a body rolling without slipping?",
    choices: [
      "Translation only",
      "Translation + rotation, with ω = v/R",
      "Rotation only",
    ],
    correct: 1,
    distractors: [C, F, F, A],
    twins: [
      twin(
        "A rolling solid disc has mass 2 kg and speed 2 m/s. Using I = ½MR², total kinetic energy is…",
        ["4 J", "6 J", "8 J"],
        1,
        "K = ¾Mv² = ¾ × 2 × 4 = 6 J.",
      ),
      twin(
        "A rolling solid disc of mass 4 kg travels at 3 m/s. Total kinetic energy?",
        ["27 J", "18 J", "36 J"],
        0,
        "K = ¾ × 4 × 9 = 27 J.",
      ),
      twin(
        "A rolling solid disc has mass 2 kg and total kinetic energy 24 J. Its speed is…",
        ["2 m/s", "8 m/s", "4 m/s"],
        2,
        "24 = ¾ × 2 × v², so v² = 16 and v = 4 m/s.",
      ),
    ],
  },
  "s-field": {
    micro: "For a fixed point charge, electric field magnitude varies as…",
    choices: ["1/r", "1/r²", "r²"],
    correct: 1,
    distractors: [C, F, F, C],
    twins: [
      twin(
        "A point charge produces 80 N/C at distance r. At 4r, its field is…",
        ["20 N/C", "5 N/C", "320 N/C"],
        1,
        "80/4² = 5 N/C; square the distance factor.",
      ),
      twin(
        "A point-charge field is 18 N/C at 2 m. At 6 m, it is…",
        ["2 N/C", "6 N/C", "162 N/C"],
        0,
        "Distance triples, so field is divided by 9: 18/9 = 2 N/C.",
      ),
      twin(
        "A point-charge field is 3 N/C at 10 m. At 5 m, it is…",
        ["1.5 N/C", "6 N/C", "12 N/C"],
        2,
        "Halving distance multiplies field by four: 12 N/C.",
      ),
    ],
  },
  "s-moles": {
    micro: "Which expression gives the amount in moles?",
    choices: ["mass × molar mass", "molar mass / mass", "mass / molar mass"],
    correct: 2,
    distractors: [F, A, C, A],
    twins: [
      twin(
        "How many moles are in 27 g of water (18 g mol⁻¹)?",
        ["1.5 mol", "486 mol", "0.67 mol"],
        0,
        "n = 27/18 = 1.5 mol.",
      ),
      twin(
        "A CO₂ sample has mass 22 g and molar mass 44 g mol⁻¹. Amount?",
        ["2 mol", "0.5 mol", "968 mol"],
        1,
        "n = 22/44 = 0.5 mol.",
      ),
      twin(
        "A sample contains 0.25 mol of a gas with molar mass 32 g mol⁻¹. Its mass is…",
        ["128 g", "32.25 g", "8 g"],
        2,
        "Rearrange n = m/M to m = nM = 0.25 × 32 = 8 g.",
      ),
    ],
  },
  "s-genetics": {
    micro:
      "Under complete dominance, which genotype shows the recessive phenotype?",
    choices: ["AA only", "aa only", "AA and Aa"],
    correct: 1,
    distractors: [A, F, C, C],
    twins: [
      twin(
        "For Bb × bb under complete dominance, the expected dominant phenotype fraction is…",
        ["1/4", "1/2", "3/4"],
        1,
        "Bb and bb are equally likely; only Bb is dominant, so 1/2.",
      ),
      twin(
        "For Tt × Tt, what fraction is expected to be homozygous (TT or tt)?",
        ["1/2", "1/4", "3/4"],
        0,
        "TT:Tt:tt = 1:2:1. Homozygous = (1+1)/4 = 1/2.",
      ),
      twin(
        "For Rr × rr, how many of 80 offspring are expected to be rr?",
        ["20", "60", "40"],
        2,
        "Half are expected to be rr: 80 × 1/2 = 40. This is an expectation, not a guarantee.",
      ),
    ],
  },
  "s-calculus": {
    micro: "What is d(axⁿ)/dx?",
    choices: ["axⁿ⁻¹", "anxⁿ⁻¹", "anxⁿ"],
    correct: 1,
    distractors: [A, F, F, C],
    twins: [
      twin(
        "If f(x) = 4x² − 3x + 2, find f′(2).",
        ["16", "13", "15"],
        1,
        "f′(x) = 8x − 3; f′(2) = 16 − 3 = 13.",
      ),
      twin(
        "If g(x) = 2x³ + 5, find g′(2).",
        ["24", "12", "29"],
        0,
        "g′(x) = 6x²; g′(2) = 24. The constant differentiates to zero.",
      ),
      twin(
        "If h(x) = 5x² + 2x − 1, find h′(1).",
        ["6", "10", "12"],
        2,
        "h′(x) = 10x + 2, so h′(1) = 12.",
      ),
    ],
  },
  "c-ratio": {
    micro: "A partner’s fraction of divisible profit equals…",
    choices: [
      "Their ratio / sum of all ratios",
      "Their ratio / the other partner’s ratio",
      "Always one half",
    ],
    correct: 0,
    distractors: [C, A, F, A],
    twins: [
      twin(
        "P:Q = 5:3. Divisible profit is ₹64,000. Q receives…",
        ["₹40,000", "₹24,000", "₹32,000"],
        1,
        "Q gets 3/(5+3) × 64,000 = ₹24,000.",
      ),
      twin(
        "R:S = 3:1. Divisible profit ₹72,000. S receives…",
        ["₹18,000", "₹24,000", "₹54,000"],
        0,
        "S gets 1/4 × 72,000 = ₹18,000.",
      ),
      twin(
        "A:B:C = 2:3:5. Divisible profit ₹90,000. B receives…",
        ["₹18,000", "₹45,000", "₹27,000"],
        2,
        "B gets 3/10 × 90,000 = ₹27,000.",
      ),
    ],
  },
  "c-interest": {
    micro: "For annual simple interest, time must be expressed in…",
    choices: ["Days without conversion", "Years", "Always six months"],
    correct: 1,
    distractors: [F, A, F, C],
    twins: [
      twin(
        "₹8,000 is withdrawn for 9 months at 10% p.a. Simple interest on drawings?",
        ["₹800", "₹600", "₹80"],
        1,
        "8,000 × .10 × 9/12 = ₹600.",
      ),
      twin(
        "₹15,000 withdrawn for 4 months at 12% p.a. Interest?",
        ["₹600", "₹1,800", "₹450"],
        0,
        "15,000 × .12 × 4/12 = ₹600.",
      ),
      twin(
        "₹20,000 withdrawn for 3 months at 8% p.a. Interest?",
        ["₹1,600", "₹4,800", "₹400"],
        2,
        "20,000 × .08 × 3/12 = ₹400.",
      ),
    ],
  },
  "c-equation": {
    micro: "Which is the correct accounting equation?",
    choices: [
      "Equity = assets + liabilities",
      "Equity = assets − liabilities",
      "Equity = liabilities − assets",
    ],
    correct: 1,
    distractors: [F, A, A, C],
    twins: [
      twin(
        "Assets ₹1,20,000; liabilities ₹45,000. Equity?",
        ["₹1,65,000", "₹75,000", "₹45,000"],
        1,
        "Equity = 1,20,000 − 45,000 = ₹75,000.",
      ),
      twin(
        "Equity ₹65,000 and liabilities ₹25,000. Assets?",
        ["₹90,000", "₹40,000", "₹65,000"],
        0,
        "Assets = equity + liabilities = ₹90,000.",
      ),
      twin(
        "Assets ₹84,000 and equity ₹54,000. Liabilities?",
        ["₹1,38,000", "₹54,000", "₹30,000"],
        2,
        "Liabilities = assets − equity = ₹30,000.",
      ),
    ],
  },
  "c-demand": {
    micro: "A change in own price, other things equal, causes…",
    choices: [
      "A shift of the entire demand curve",
      "Movement along the demand curve",
      "Always no change",
    ],
    correct: 1,
    distractors: [C, F, C, F],
    twins: [
      twin(
        "The price of notebooks falls while other factors stay fixed. Usually, quantity demanded…",
        ["Falls", "Rises", "Becomes zero"],
        1,
        "Own price falls: move down along the same curve to a higher quantity demanded.",
      ),
      twin(
        "A product’s price rises, with all other determinants fixed. This is…",
        [
          "A contraction along demand",
          "A shift right of demand",
          "A supply shift by definition",
        ],
        0,
        "Higher own price causes contraction of quantity demanded along the demand curve.",
      ),
      twin(
        "At the same price, more buyers want a product after an advertising campaign. This is…",
        [
          "Only movement along demand",
          "A mandatory price decrease",
          "A shift in demand",
        ],
        2,
        "A non-price determinant changed; this can shift demand rather than move along the old curve.",
      ),
    ],
  },
  "c-percent": {
    micro: "Successive percentage changes should be…",
    choices: [
      "Added even when bases differ",
      "Multiplied as growth factors",
      "Cancelled whenever signs differ",
    ],
    correct: 1,
    distractors: [C, A, F, F],
    twins: [
      twin(
        "₹200 increases 25%, then decreases 20%. Final value?",
        ["₹210", "₹200", "₹190"],
        1,
        "200 × 1.25 × .80 = ₹200. These unequal changes cancel multiplicatively.",
      ),
      twin(
        "₹500 rises 10%, then rises 20%. Final value?",
        ["₹660", "₹650", "₹600"],
        0,
        "500 × 1.1 × 1.2 = ₹660.",
      ),
      twin(
        "₹1,000 falls 10%, then rises 10%. Final value?",
        ["₹1,000", "₹1,010", "₹990"],
        2,
        "1,000 × .9 × 1.1 = ₹990, a 1% decrease.",
      ),
    ],
  },
  "h-maxim": {
    micro: "The principle “audi alteram partem” requires…",
    choices: [
      "A fair chance for the other side to respond",
      "The popular side to win",
      "An automatic acquittal",
    ],
    correct: 0,
    distractors: [C, A, C, F],
    twins: [
      twin(
        "Rule: hear both sides before deciding. A club proposes expulsion. Which procedure fits?",
        [
          "Expel after a rumour",
          "Give notice and a fair chance to respond",
          "Let only the president speak",
        ],
        1,
        "Notice and a meaningful opportunity to answer follow the supplied fair-hearing principle.",
      ),
      twin(
        "A disciplinary panel lets both parties examine allegations and respond. Under the supplied fair-hearing rule, this…",
        [
          "Supports procedural fairness",
          "Guarantees one party wins",
          "Makes evidence unnecessary",
        ],
        0,
        "Fair hearing concerns procedure, not a guaranteed outcome.",
      ),
      twin(
        "A college hears a complaint but refuses any reply from the accused student. The missing safeguard is…",
        ["A popularity vote", "A larger room", "Opportunity to be heard"],
        2,
        "Refusing a reply conflicts with the supplied hear-the-other-side principle.",
      ),
    ],
  },
  "h-assumption": {
    micro: "A necessary assumption is…",
    choices: [
      "Any extreme claim",
      "An unstated link needed by the argument",
      "The conclusion repeated",
    ],
    correct: 1,
    distractors: [C, F, C, C],
    twins: [
      twin(
        "“Add evening study rooms because commuters cannot study before the last bus.” Which assumption matters?",
        [
          "All commuters dislike books",
          "Commuters can use the rooms and still get home",
          "No study room has costs",
        ],
        1,
        "The proposal must be usable by the people it is intended to help.",
      ),
      twin(
        "“Provide online notes to help absent students catch up.” Which link is required?",
        [
          "Those students can access the online notes",
          "All teachers oppose notes",
          "Every student is absent",
        ],
        0,
        "The intended users need access for this intervention to work.",
      ),
      twin(
        "“Install water stations to reduce disposable bottles.” Which assumption supports this?",
        [
          "Water stations never need cleaning",
          "All bottles are illegal",
          "People will use stations instead of buying some bottles",
        ],
        2,
        "The proposal relies on substitution of refill stations for disposable bottle purchases.",
      ),
    ],
  },
  "h-rights": {
    micro: "Article 32 chiefly concerns…",
    choices: [
      "Enforcement of Fundamental Rights in the Supreme Court",
      "Every private contract",
      "Only state elections",
    ],
    correct: 0,
    distractors: [F, F, A, F],
    twins: [
      twin(
        "A question asks for the Supreme Court remedy to enforce Fundamental Rights. Which Article fits?",
        ["Article 19", "Article 32", "Article 51A"],
        1,
        "Article 32 concerns constitutional remedies to enforce Fundamental Rights.",
      ),
      twin(
        "Distinguish the two: High Court writ jurisdiction is Article…",
        ["226", "32", "14"],
        0,
        "Article 226 concerns High Courts; Article 32 concerns the Supreme Court remedy.",
      ),
      twin(
        "Which pairing is correct?",
        [
          "Article 32—fundamental duties",
          "Article 51A—Supreme Court writ remedy",
          "Article 32—constitutional remedies",
        ],
        2,
        "Article 32 protects access to remedies for enforcement of Fundamental Rights; Article 51A lists duties.",
      ),
    ],
  },
  "h-data": {
    micro: "A part as a percentage of a whole is…",
    choices: ["whole / part × 100", "part / whole × 100", "part × whole"],
    correct: 1,
    distractors: [A, A, F, F],
    twins: [
      twin(
        "Of 240 respondents, 72 choose option B. What percentage is this?",
        ["25%", "30%", "72%"],
        1,
        "72/240 × 100 = 30%.",
      ),
      twin(
        "A survey has 350 responses; 140 agree. Percentage agreeing?",
        ["40%", "60%", "14%"],
        0,
        "140/350 × 100 = 40%.",
      ),
      twin(
        "In a sample of 160, 25% choose C. How many choose C?",
        ["25", "64", "40"],
        2,
        "160 × .25 = 40 respondents.",
      ),
    ],
  },
  "h-logic": {
    micro: "All A are B; some B are C. Must any A be C?",
    choices: [
      "Yes, all A are C",
      "No definite A–C overlap follows",
      "No A can be C",
    ],
    correct: 1,
    distractors: [C, C, F, A],
    twins: [
      twin(
        "All painters are artists. Some artists are musicians. Which must follow?",
        [
          "All painters are musicians",
          "No definite painter–musician relation follows",
          "No painter is a musician",
        ],
        1,
        "The musician subset of artists need not overlap the painter subset.",
      ),
      twin(
        "All roses are plants. All plants are living things. Therefore…",
        [
          "All roses are living things",
          "All living things are roses",
          "No roses are plants",
        ],
        0,
        "Containment is transitive: roses ⊆ plants ⊆ living things.",
      ),
      twin(
        "All editors are readers. Some readers are athletes. Which is justified?",
        [
          "Every editor is an athlete",
          "No editor is an athlete",
          "Editor–athlete overlap is undetermined",
        ],
        2,
        "Sharing the readers set does not establish overlap between editors and athletes.",
      ),
    ],
  },
};
export const sampleIds: Record<Stream, string[]> = {
  Science: ["s-motion", "s-moles", "s-field"],
  Commerce: ["c-demand", "c-ratio", "c-percent"],
  Humanities: ["h-maxim", "h-data", "h-assumption"],
};
