export const axes = [
  "Logic",
  "Creativity",
  "Finance",
  "Science",
  "Communication",
  "Leadership",
] as const;
export type Scores = Record<(typeof axes)[number], number>;
export type Stream = "Science" | "Commerce" | "Humanities";
export const streams: Stream[] = ["Science", "Commerce", "Humanities"];
export const baseline: Scores = {
  Logic: 15,
  Creativity: 15,
  Finance: 15,
  Science: 15,
  Communication: 15,
  Leadership: 15,
};
export const scenarios = [
  {
    title: "The fest is losing money.",
    story:
      "Ticket sales are great, but your school fest budget is in the red. What is your first move?",
    icon: "01",
    options: [
      {
        text: "Audit the costs and rebuild the budget.",
        gains: [12, 0, 18, 0, 0, 5],
      },
      {
        text: "Pitch a creative sponsorship package.",
        gains: [0, 10, 8, 0, 12, 5],
      },
      {
        text: "Rally the team to test a smaller event.",
        gains: [5, 5, 0, 7, 5, 13],
      },
    ],
  },
  {
    title: "Your robot stops moving.",
    story:
      "The robotics showcase starts in ten minutes. The robot has power, but its wheels will not turn.",
    icon: "02",
    options: [
      {
        text: "Test the motor circuit, one variable at a time.",
        gains: [15, 0, 0, 18, 0, 2],
      },
      {
        text: "Redesign the demo around what still works.",
        gains: [5, 18, 0, 5, 0, 7],
      },
      {
        text: "Assign checks and explain the problem to visitors.",
        gains: [5, 0, 0, 5, 12, 13],
      },
    ],
  },
  {
    title: "Win over a local sponsor.",
    story:
      "A neighbourhood business can support one school project. You have a minute to convince them.",
    icon: "03",
    options: [
      {
        text: "Show the numbers: reach, costs, and value.",
        gains: [8, 0, 17, 0, 10, 0],
      },
      {
        text: "Tell a memorable story with a bold visual.",
        gains: [0, 17, 0, 0, 18, 0],
      },
      {
        text: "Demonstrate our useful science prototype.",
        gains: [7, 5, 0, 18, 5, 0],
      },
    ],
  },
  {
    title: "The team cannot agree.",
    story:
      "Two teammates want opposite ideas for your exhibition. Everyone has stopped working.",
    icon: "04",
    options: [
      {
        text: "Listen to both and agree on a shared goal.",
        gains: [0, 0, 0, 0, 18, 17],
      },
      {
        text: "Run a fair experiment to compare the ideas.",
        gains: [17, 0, 0, 18, 0, 0],
      },
      {
        text: "Combine both ideas within our budget.",
        gains: [0, 15, 13, 0, 0, 7],
      },
    ],
  },
  {
    title: "Make the poster impossible to ignore.",
    story:
      "Your school fest needs a poster that gets people curious, not just another announcement.",
    icon: "05",
    options: [
      {
        text: "Design a visual story people will share.",
        gains: [0, 22, 0, 0, 13, 0],
      },
      {
        text: "Test two versions and measure responses.",
        gains: [18, 5, 0, 12, 0, 0],
      },
      {
        text: "Lead a student campaign with a clear offer.",
        gains: [0, 0, 10, 0, 10, 15],
      },
    ],
  },
];
export function signalEvidence(answers: number[], businessComplete = false) {
  const running = { ...baseline };
  const evidence: { trait: keyof Scores; source: string; points: number }[] =
    [];
  function add(trait: keyof Scores, points: number, source: string) {
    const applied = Math.min(points, 100 - running[trait]);
    running[trait] += applied;
    if (applied > 0) evidence.push({ trait, source, points: applied });
  }
  answers.forEach((choice, index) => {
    const option = scenarios[index]?.options[choice];
    option?.gains.forEach((gain, axis) =>
      add(axes[axis], gain, `Card ${index + 1}: ${option.text}`),
    );
  });
  if (businessComplete) {
    add("Finance", 8, "Completed a stall pricing and budget experiment");
    add("Logic", 4, "Compared simulated revenue against total stall cost");
    add("Leadership", 3, "Made and tested a stall business decision");
  }
  return { scores: running, evidence };
}
export function calculateScores(
  answers: number[],
  businessComplete = false,
): Scores {
  return signalEvidence(answers, businessComplete).scores;
}
export function streamFits(scores: Scores) {
  const fit = (keys: (keyof Scores)[]) =>
    Math.round(
      keys.reduce((total, key) => total + scores[key], 0) / keys.length,
    );
  return [
    { stream: "Science" as Stream, fit: fit(["Logic", "Science"]) },
    { stream: "Commerce" as Stream, fit: fit(["Finance", "Leadership"]) },
    {
      stream: "Humanities" as Stream,
      fit: fit(["Creativity", "Communication"]),
    },
  ].sort((a, b) => b.fit - a.fit);
}
export const zones = [
  {
    name: "Money, Markets & Leaders",
    icon: "₹",
    color: "#fbbf24",
    careers: ["Entrepreneur", "CA"],
  },
  {
    name: "Creators, Storytellers & Designers",
    icon: "✦",
    color: "#f9a8d4",
    careers: ["Designer", "Journalist"],
  },
  {
    name: "Life, Health & Earth",
    icon: "◉",
    color: "#6ee7b7",
    careers: ["Doctor", "Scientist"],
  },
  {
    name: "Society, Law & Policy",
    icon: "§",
    color: "#c4b5fd",
    careers: ["Lawyer", "Civil Servant"],
  },
  {
    name: "Makers, Machines & Space",
    icon: "↗",
    color: "#7dd3fc",
    careers: ["Engineer", "Architect"],
  },
  {
    name: "Code, Data & AI",
    icon: "</>",
    color: "#a5b4fc",
    careers: ["AI Engineer", "Data Scientist"],
  },
];
export const careers: Record<
  string,
  { subjects: string; exams: string; day: string }
> = {
  Doctor: {
    subjects: "Physics, Chemistry, Biology + English",
    exams: "NEET-UG for MBBS in India",
    day: "Listen to patients, interpret tests, and plan treatment with a healthcare team.",
  },
  Scientist: {
    subjects: "PCM or PCB, depending on the research field",
    exams: "IAT / NEST / CUET where applicable",
    day: "Ask a question, design experiments, analyse evidence, and share research.",
  },
  Engineer: {
    subjects: "Physics, Chemistry, Mathematics",
    exams: "JEE Main / Advanced; state and institute tests",
    day: "Model a problem, build a prototype, test constraints, and improve a system.",
  },
  Architect: {
    subjects: "Mathematics and Physics; check current eligibility",
    exams: "NATA / JEE Main Paper 2A as applicable",
    day: "Sketch spaces, work with clients, build models, and review sites.",
  },
  Entrepreneur: {
    subjects: "Any stream; business, maths and economics are useful",
    exams: "No mandatory founder exam; CUET / IPMAT for some degrees",
    day: "Interview customers, test an idea, manage cash flow, and build a team.",
  },
  CA: {
    subjects: "Any stream; Accountancy, Economics and Maths are useful",
    exams: "ICAI CA Foundation route; check eligibility",
    day: "Review accounts, audit evidence, assess tax rules, and advise businesses.",
  },
  Lawyer: {
    subjects: "Any stream; reading, civics and writing are useful",
    exams: "CLAT / AILET / other law entrances",
    day: "Research cases, draft arguments, advise clients, and prepare for hearings.",
  },
  "Civil Servant": {
    subjects: "Any stream, followed by an eligible degree",
    exams: "UPSC CSE after graduation, not directly after Class 12",
    day: "Implement public policy, coordinate teams, and solve community problems.",
  },
  Designer: {
    subjects: "Any stream for many programmes; some have specific requirements",
    exams: "UCEED / NID DAT / NIFT as applicable",
    day: "Research people, sketch ideas, prototype, and test usability.",
  },
  Journalist: {
    subjects: "Any stream; languages, humanities and research are useful",
    exams: "CUET / institution-specific admission",
    day: "Verify sources, interview people, and turn evidence into clear reporting.",
  },
  "AI Engineer": {
    subjects: "PCM; mathematics and computing foundations",
    exams: "JEE / state or institute engineering admissions",
    day: "Prepare data, build models, evaluate errors, and deploy responsible AI.",
  },
  "Data Scientist": {
    subjects: "Mathematics, Statistics and computing; eligibility varies",
    exams: "CUET / JEE / institute-specific admissions",
    day: "Clean data, test hypotheses, build forecasts, and explain uncertainty.",
  },
};
export const diagnostic = {
  Science: [
    {
      q: "A car travels at a constant 10 m/s for 5 s. Distance?",
      options: ["2 m", "50 m", "15 m"],
      correct: 1,
      tag: "Calculation Slip",
      concept: "Uniform motion",
      hint: "Distance = speed × time. 10 × 5 = 50 m.",
      drill: "At 4 m/s for 3 s, distance is…",
      drillOptions: ["12 m", "7 m"],
      drillCorrect: 0,
    },
    {
      q: "Which organelle is the primary site of aerobic ATP production?",
      options: ["Ribosome", "Nucleus", "Mitochondrion"],
      correct: 2,
      tag: "Conceptual Gap",
      concept: "Cellular respiration",
      hint: "Mitochondria release energy through aerobic respiration.",
      drill: "Aerobic respiration uses…",
      drillOptions: ["Oxygen", "Only nitrogen"],
      drillCorrect: 0,
    },
    {
      q: "In 20 seconds: derivative of x²?",
      options: ["x", "2x", "x³"],
      correct: 1,
      tag: "Time Pressure",
      concept: "Power rule",
      hint: "d(xⁿ)/dx = n xⁿ⁻¹. For n = 2, that is 2x.",
      drill: "Derivative of x³?",
      drillOptions: ["3x²", "x²"],
      drillCorrect: 0,
    },
  ],
  Commerce: [
    {
      q: "Revenue ₹1,000, expenses ₹700. Profit?",
      options: ["₹300", "₹1,700", "₹700"],
      correct: 0,
      tag: "Calculation Slip",
      concept: "Profit",
      hint: "Profit = revenue − expenses = ₹300.",
      drill: "₹500 revenue − ₹200 expenses?",
      drillOptions: ["₹300", "₹700"],
      drillCorrect: 0,
    },
    {
      q: "The accounting equation is…",
      options: [
        "Assets = liabilities + equity",
        "Assets = expenses",
        "Profit = assets",
      ],
      correct: 0,
      tag: "Conceptual Gap",
      concept: "Accounting equation",
      hint: "Everything owned is financed by creditors or owners.",
      drill: "Assets ₹100, liabilities ₹40. Equity?",
      drillOptions: ["₹60", "₹140"],
      drillCorrect: 0,
    },
    {
      q: "In 20 seconds: 10% of ₹2,500?",
      options: ["₹25", "₹250", "₹2,500"],
      correct: 1,
      tag: "Time Pressure",
      concept: "Percentages",
      hint: "10% means divide by 10: ₹250.",
      drill: "10% of ₹800?",
      drillOptions: ["₹80", "₹8"],
      drillCorrect: 0,
    },
  ],
  Humanities: [
    {
      q: "A fair legal conclusion should primarily follow…",
      options: ["Popularity", "Evidence and applicable law", "Rumour"],
      correct: 1,
      tag: "Conceptual Gap",
      concept: "Evidence-based reasoning",
      hint: "Evaluate relevant evidence against the applicable rule, not popular opinion.",
      drill: "Which is stronger evidence?",
      drillOptions: ["A verified record", "An anonymous rumour"],
      drillCorrect: 0,
    },
    {
      q: "30 of 120 respondents agree. What percentage is that?",
      options: ["25%", "40%", "30%"],
      correct: 0,
      tag: "Calculation Slip",
      concept: "Survey percentages",
      hint: "30 ÷ 120 × 100 = 25%.",
      drill: "20 out of 100 is…",
      drillOptions: ["20%", "5%"],
      drillCorrect: 0,
    },
    {
      q: "In 20 seconds: all A are B; all B are C. Therefore…",
      options: ["All C are A", "No A are C", "All A are C"],
      correct: 2,
      tag: "Time Pressure",
      concept: "Syllogisms",
      hint: "If A is inside B and B inside C, A is inside C.",
      drill: "All roses are flowers. A rose is…",
      drillOptions: ["A flower", "Not a flower"],
      drillCorrect: 0,
    },
  ],
};
export type ErrorEntry = {
  id: string;
  stream: Stream;
  question: number;
  fixed: boolean;
};
export const collegeSamples = [
  {
    id: "riverdale",
    name: "Riverdale Institute of Technology",
    stream: "Science" as Stream,
    threshold: 75,
    focus: "Code, Data & AI",
    axis: "Logic" as const,
    course: "B.Tech · Computing & AI",
    city: "Sample campus · Jaipur",
    fee: "₹1.2 lakh/year (illustrative)",
    details:
      "Project studios, responsible AI lab, and peer-led coding circles.",
  },
  {
    id: "horizon",
    name: "Horizon School of Business",
    stream: "Commerce" as Stream,
    threshold: 65,
    focus: "FinTech",
    axis: "Finance" as const,
    course: "B.Com · Finance & Analytics",
    city: "Sample campus · Kota",
    fee: "₹65,000/year (illustrative)",
    details:
      "Student ventures, accounting practice labs, and a finance analytics studio.",
  },
  {
    id: "civic",
    name: "Civic Arts & Policy College",
    stream: "Humanities" as Stream,
    threshold: 60,
    focus: "Legal Tech",
    axis: "Communication" as const,
    course: "B.A. · Policy & Society",
    city: "Sample campus · Delhi",
    fee: "₹80,000/year (illustrative)",
    details:
      "Debate societies, public policy simulations, and community research projects.",
  },
];
