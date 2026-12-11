import type { Stream } from "./data";
export type ExamQuestion = {
  id: string;
  concept: string;
  exam: string;
  prompt: string;
  options: string[];
  correct: number;
  target: number;
  tag: "Conceptual Gap" | "Calculation Slip";
  rule: string;
  steps: string[];
  trap: string;
  retry: {
    prompt: string;
    options: string[];
    correct: number;
    steps: string[];
  };
};
export const examQuestions: Record<Stream, ExamQuestion[]> = {
  Science: [
    {
      id: "s-motion",
      concept: "Rotational motion",
      exam: "JEE foundation",
      prompt:
        "A solid disc (I = ½MR²) rolls without slipping at speed v. Its total kinetic energy is…",
      options: ["½Mv²", "¾Mv²", "Mv²", "¼Mv²"],
      correct: 1,
      target: 55,
      tag: "Conceptual Gap",
      rule: "K = ½Mv² + ½Iω²; pure rolling: v = ωR.",
      steps: [
        "Use I = ½MR² and ω = v/R.",
        "Rotational energy = ¼Mv².",
        "Add translation ½Mv²: total = ¾Mv².",
      ],
      trap: "Do not omit rotation or assume every rolling object has the same moment of inertia.",
      retry: {
        prompt:
          "A thin hoop (I = MR²) rolls without slipping. Total kinetic energy?",
        options: ["Mv²", "½Mv²", "¼Mv²"],
        correct: 0,
        steps: ["K = ½Mv² + ½MR²(v/R)² = Mv²."],
      },
    },
    {
      id: "s-field",
      concept: "Electrostatics",
      exam: "JEE / NEET foundation",
      prompt:
        "A point charge produces field E at distance r in vacuum. At distance 2r the field is…",
      options: ["2E", "E/2", "E/4", "4E"],
      correct: 2,
      target: 35,
      tag: "Calculation Slip",
      rule: "E = k|q|/r² for a point charge.",
      steps: [
        "Hold q and k constant.",
        "Replace r with 2r: E′ = k|q|/(4r²).",
        "Therefore E′ = E/4.",
      ],
      trap: "Electric potential scales as 1/r; electric field scales as 1/r².",
      retry: {
        prompt: "At distance 3r, the point-charge field becomes…",
        options: ["E/3", "E/9", "9E"],
        correct: 1,
        steps: ["Inverse square scaling gives E′ = E/3² = E/9."],
      },
    },
    {
      id: "s-moles",
      concept: "Mole calculation",
      exam: "JEE / NEET foundation",
      prompt:
        "How many moles are present in 9 g of water? Use molar mass 18 g mol⁻¹.",
      options: ["2 mol", "0.5 mol", "162 mol", "9 mol"],
      correct: 1,
      target: 35,
      tag: "Calculation Slip",
      rule: "n = mass / molar mass.",
      steps: [
        "Write n = 9 g / (18 g mol⁻¹).",
        "Cancel g; 9/18 = 0.5.",
        "Answer: 0.5 mol.",
      ],
      trap: "Divide mass by molar mass; do not multiply.",
      retry: {
        prompt: "Moles in 36 g of water (18 g mol⁻¹)?",
        options: ["0.5 mol", "2 mol", "18 mol"],
        correct: 1,
        steps: ["36/18 = 2 mol."],
      },
    },
    {
      id: "s-genetics",
      concept: "Mendelian genetics",
      exam: "NEET foundation",
      prompt:
        "For Aa × Aa, assuming complete dominance, what fraction of offspring is expected to show the recessive phenotype?",
      options: ["1/2", "3/4", "1/4", "All"],
      correct: 2,
      target: 45,
      tag: "Conceptual Gap",
      rule: "Aa × Aa gives AA : Aa : aa = 1 : 2 : 1.",
      steps: [
        "Each parent contributes A or a with probability ½.",
        "Recessive phenotype requires aa.",
        "P(aa) = ½ × ½ = ¼.",
      ],
      trap: "A 3:1 phenotype ratio is not the same as a 1:2:1 genotype ratio.",
      retry: {
        prompt: "For Aa × aa, the recessive phenotype is expected in…",
        options: ["1/4", "1/2", "None"],
        correct: 1,
        steps: ["Offspring are Aa or aa in equal proportions: ½ recessive."],
      },
    },
    {
      id: "s-calculus",
      concept: "Power rule",
      exam: "JEE foundation",
      prompt: "If f(x) = 3x² − 4x + 7, what is f′(2)?",
      options: ["8", "12", "7", "4"],
      correct: 0,
      target: 45,
      tag: "Calculation Slip",
      rule: "d(axⁿ)/dx = an xⁿ⁻¹; constants differentiate to zero.",
      steps: [
        "Differentiate: f′(x) = 6x − 4.",
        "Substitute x = 2.",
        "12 − 4 = 8.",
      ],
      trap: "Differentiate before substituting x; the constant 7 contributes zero.",
      retry: {
        prompt: "If g(x) = 2x² + x, what is g′(1)?",
        options: ["3", "4", "5"],
        correct: 2,
        steps: ["g′(x) = 4x + 1. At x=1, the answer is 5."],
      },
    },
  ],
  Commerce: [
    {
      id: "c-ratio",
      concept: "Partnership profit sharing",
      exam: "CA / CUET foundation",
      prompt:
        "A and B share profits 3:2. Annual profit is ₹50,000 with no other adjustments. What is B’s share?",
      options: ["₹30,000", "₹20,000", "₹25,000", "₹10,000"],
      correct: 1,
      target: 40,
      tag: "Calculation Slip",
      rule: "Partner share = divisible profit × individual ratio / total ratio.",
      steps: [
        "Total ratio = 3 + 2 = 5.",
        "B receives 2/5 of ₹50,000.",
        "B’s share = ₹20,000.",
      ],
      trap: "Use the profit-sharing ratio, not an assumed equal split.",
      retry: {
        prompt: "A:B = 2:1. Divisible profit ₹60,000. B receives…",
        options: ["₹20,000", "₹30,000", "₹40,000"],
        correct: 0,
        steps: ["B receives 1/3 × ₹60,000 = ₹20,000."],
      },
    },
    {
      id: "c-interest",
      concept: "Interest on drawings",
      exam: "CA foundation",
      prompt:
        "A partner withdraws ₹12,000 at the beginning of the year. Interest on drawings is 10% per annum. Interest for that year?",
      options: ["₹600", "₹1,200", "₹120", "₹12,000"],
      correct: 1,
      target: 40,
      tag: "Calculation Slip",
      rule: "Simple interest = principal × annual rate × time in years.",
      steps: [
        "The entire ₹12,000 is withdrawn at the beginning.",
        "Time = one full year, not an average six months.",
        "Interest = 12,000 × 0.10 × 1 = ₹1,200.",
      ],
      trap: "The six-month average does not apply to a single beginning-of-year withdrawal.",
      retry: {
        prompt:
          "₹10,000 withdrawn exactly six months before year-end at 12% p.a. Interest?",
        options: ["₹1,200", "₹600", "₹60"],
        correct: 1,
        steps: ["10,000 × 0.12 × ½ = ₹600."],
      },
    },
    {
      id: "c-equation",
      concept: "Accounting equation",
      exam: "CA / CUET foundation",
      prompt: "Assets are ₹90,000 and liabilities ₹35,000. Equity is…",
      options: ["₹1,25,000", "₹35,000", "₹55,000", "₹90,000"],
      correct: 2,
      target: 30,
      tag: "Calculation Slip",
      rule: "Assets = liabilities + equity.",
      steps: [
        "Rearrange: equity = assets − liabilities.",
        "90,000 − 35,000 = 55,000.",
        "Equity = ₹55,000.",
      ],
      trap: "Liabilities are deducted, not added, to find owners’ equity.",
      retry: {
        prompt: "Assets ₹70,000; liabilities ₹20,000. Equity?",
        options: ["₹50,000", "₹90,000", "₹20,000"],
        correct: 0,
        steps: ["70,000 − 20,000 = ₹50,000."],
      },
    },
    {
      id: "c-demand",
      concept: "Demand and opportunity cost",
      exam: "CUET economics foundation",
      prompt:
        "Other things equal, the price of a normal product rises. The usual movement along its demand curve is…",
      options: [
        "Higher quantity demanded",
        "Lower quantity demanded",
        "No change ever",
        "A supply shift",
      ],
      correct: 1,
      target: 35,
      tag: "Conceptual Gap",
      rule: "Ceteris paribus: quantity demanded generally moves inversely with price.",
      steps: [
        "Only own price changes.",
        "Move along the existing demand curve.",
        "A higher price usually reduces quantity demanded.",
      ],
      trap: "A price change causes movement along the curve; other determinants can shift it.",
      retry: {
        prompt: "Consumer income changes, with price fixed. This can cause…",
        options: [
          "Only movement along the same curve",
          "A demand-curve shift",
          "No economic effect",
        ],
        correct: 1,
        steps: ["Income is a non-price determinant; demand may shift."],
      },
    },
    {
      id: "c-percent",
      concept: "Successive percentage change",
      exam: "CA / CUET quantitative aptitude",
      prompt:
        "A price rises 10% then falls 10%. Relative to its original value, the final price is…",
      options: ["Unchanged", "1% lower", "1% higher", "10% lower"],
      correct: 1,
      target: 45,
      tag: "Conceptual Gap",
      rule: "Successive changes multiply: final = original × (1+a) × (1+b).",
      steps: [
        "Take original price as 100.",
        "After rise: 100 × 1.1 = 110.",
        "After fall: 110 × 0.9 = 99, a 1% loss.",
      ],
      trap: "Equal percentage increases/decreases do not cancel when the base changes.",
      retry: {
        prompt: "₹100 rises 20% then falls 20%. Final price?",
        options: ["₹100", "₹96", "₹104"],
        correct: 1,
        steps: ["100 × 1.2 × 0.8 = ₹96."],
      },
    },
  ],
  Humanities: [
    {
      id: "h-maxim",
      concept: "Audi alteram partem",
      exam: "CLAT legal reasoning foundation",
      prompt:
        "For this question, the rule is “hear the other side before deciding”. Which action best follows it?",
      options: [
        "Decide after hearing only the complainant",
        "Give both parties a fair chance to respond",
        "Decide by popularity",
        "Reject all documents",
      ],
      correct: 1,
      target: 45,
      tag: "Conceptual Gap",
      rule: "Audi alteram partem: hear the other side; fair opportunity to respond.",
      steps: [
        "Identify the principle supplied in the question.",
        "Look for an opportunity for both sides to be heard.",
        "A fair chance to respond fits the rule.",
      ],
      trap: "Apply the given principle; do not replace it with popular opinion.",
      retry: {
        prompt:
          "A school gives a student notice of an allegation and time to answer. This best demonstrates…",
        options: ["Fair hearing", "Automatic guilt", "No hearing"],
        correct: 0,
        steps: [
          "Notice plus an opportunity to answer supports a fair hearing.",
        ],
      },
    },
    {
      id: "h-assumption",
      concept: "Critical reasoning: assumptions",
      exam: "CLAT reasoning foundation",
      prompt:
        "“The library should extend its hours because many students need a quiet place after school.” Which assumption is most relevant?",
      options: [
        "All students dislike books",
        "Those students can use the library during extended hours",
        "Libraries never cost money",
        "Every home is noisy",
      ],
      correct: 1,
      target: 60,
      tag: "Conceptual Gap",
      rule: "An assumption is an unstated link needed for the argument to work.",
      steps: [
        "Conclusion: extend the library hours.",
        "Reason: students need a quiet place after school.",
        "The link is that they can actually use the library then.",
      ],
      trap: "Avoid extreme claims such as “all” or “every” when the argument only needs “many”.",
      retry: {
        prompt:
          "“Add buses so late students arrive on time.” A key assumption is…",
        options: [
          "The new buses serve those students’ routes",
          "Every student owns a car",
          "All buses are empty",
        ],
        correct: 0,
        steps: [
          "The intervention must reach the students whose lateness it aims to reduce.",
        ],
      },
    },
    {
      id: "h-rights",
      concept: "Constitutional foundations",
      exam: "UPSC foundation (post-degree exam)",
      prompt:
        "The fundamental right to constitutional remedies is associated with which Article of the Indian Constitution?",
      options: ["Article 14", "Article 19", "Article 32", "Article 51A"],
      correct: 2,
      target: 30,
      tag: "Conceptual Gap",
      rule: "Article 32 provides remedies for enforcement of Fundamental Rights.",
      steps: [
        "Distinguish equality (Article 14) and freedoms (Article 19).",
        "Article 32 concerns enforcement of Fundamental Rights through the Supreme Court.",
        "Choose Article 32.",
      ],
      trap: "Article 226 concerns High Court writ jurisdiction; do not confuse the two.",
      retry: {
        prompt: "Which Article gives High Courts writ jurisdiction?",
        options: ["Article 226", "Article 32", "Article 1"],
        correct: 0,
        steps: ["Article 226 gives High Courts writ jurisdiction."],
      },
    },
    {
      id: "h-data",
      concept: "Data interpretation",
      exam: "CLAT / UPSC aptitude foundation",
      prompt:
        "A survey of 200 students finds 80 prefer option A. What percentage prefer A?",
      options: ["20%", "40%", "60%", "80%"],
      correct: 1,
      target: 35,
      tag: "Calculation Slip",
      rule: "Percentage = part / whole × 100.",
      steps: ["Part = 80; whole = 200.", "80 ÷ 200 = 0.4.", "0.4 × 100 = 40%."],
      trap: "The denominator is the total surveyed, not the remainder.",
      retry: {
        prompt: "45 of 150 respondents agree. Percentage?",
        options: ["30%", "45%", "15%"],
        correct: 0,
        steps: ["45 ÷ 150 × 100 = 30%."],
      },
    },
    {
      id: "h-logic",
      concept: "Syllogisms",
      exam: "CLAT reasoning foundation",
      prompt:
        "All poets are readers. Some readers are teachers. Which conclusion must follow?",
      options: [
        "All poets are teachers",
        "Some teachers are poets",
        "All teachers are readers",
        "No definite poet–teacher relation follows",
      ],
      correct: 3,
      target: 50,
      tag: "Conceptual Gap",
      rule: "A shared broader set does not prove overlap between its subsets.",
      steps: [
        "Poets lie inside readers.",
        "Only some readers are teachers; their overlap with poets is unknown.",
        "No definite poet–teacher relationship follows.",
      ],
      trap: "“Some readers are teachers” does not mean all readers—or all poets—are teachers.",
      retry: {
        prompt: "All A are B. All B are C. What must follow?",
        options: ["All A are C", "All C are A", "No A are C"],
        correct: 0,
        steps: ["The containment chain A ⊆ B ⊆ C implies A ⊆ C."],
      },
    },
  ],
};
