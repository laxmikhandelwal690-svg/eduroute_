import type { Scores } from "./data";
export type Blueprint = {
  label: string;
  stream: string;
  mandatory: string;
  helpful: string;
  timeline: string;
  tasks: string[];
  skills: (keyof Scores)[];
  future: string;
  hybrid: string;
};
export const careerBlueprints: Record<string, Blueprint> = {
  Doctor: {
    label: "Doctor",
    stream: "Science · PCB",
    mandatory:
      "Physics, Chemistry, Biology/Biotechnology and English for the usual Indian MBBS route; verify current eligibility.",
    helpful:
      "Statistics, empathy, clear writing; computer science is not a universal mandatory subject.",
    timeline:
      "Classes 11–12 PCB → NEET-UG after/with Class 12 → counselling → MBBS → required internship/licensing steps.",
    tasks: [
      "Take a patient history and perform an examination.",
      "Interpret investigations with the care team.",
      "Explain a treatment plan and document follow-up.",
    ],
    skills: ["Science", "Logic", "Communication"],
    future:
      "Clinical care, public health, and research; training and registration are essential.",
    hybrid:
      "Doctor + AI → computational diagnostics and clinical AI evaluation.",
  },
  Scientist: {
    label: "Scientist / Biotechnologist",
    stream: "Science · PCM or PCB by programme",
    mandatory:
      "Relevant science subjects; mathematics requirements vary by research degree.",
    helpful: "Computing, statistics, lab technique and scientific writing.",
    timeline:
      "Classes 11–12 → IAT/NEST/CUET or institute route as applicable → science degree → research training; biotechnology eligibility varies.",
    tasks: [
      "Design an experiment and define a control.",
      "Collect observations and analyse uncertainty.",
      "Write methods and discuss results with collaborators.",
    ],
    skills: ["Science", "Logic", "Creativity"],
    future:
      "Research, biotechnology, climate and industry labs; advanced roles often need postgraduate study.",
    hybrid: "Biology + computing → computational biology and bioinformatics.",
  },
  Engineer: {
    label: "Engineer",
    stream: "Science · PCM",
    mandatory:
      "Mathematics and Physics for the usual engineering route; other subject rules vary by institute.",
    helpful:
      "Chemistry, computing and hands-on projects; CS is helpful, not universally compulsory.",
    timeline:
      "Classes 11–12 → JEE Main/state/institute exams → JEE Advanced for eligible IIT candidates → counselling and degree.",
    tasks: [
      "Translate a need into design requirements.",
      "Simulate or prototype a system.",
      "Test performance, safety and cost with a team.",
    ],
    skills: ["Logic", "Science", "Creativity"],
    future:
      "Infrastructure, electronics, clean energy and manufacturing; skills and specialisation matter.",
    hybrid:
      "Engineering + sustainability → smart grids and climate technology.",
  },
  Architect: {
    label: "Architect",
    stream: "Science / eligible mathematics route",
    mandatory:
      "Physics and Mathematics plus the additional subjects required by current B.Arch eligibility rules; verify regulator/institute criteria.",
    helpful: "Drawing, spatial reasoning, design and environmental studies.",
    timeline:
      "Classes 11–12 → NATA/JEE Main Paper 2A where applicable → B.Arch → professional registration requirements.",
    tasks: [
      "Interview clients and study site constraints.",
      "Create drawings and digital spatial models.",
      "Coordinate structural, services and site reviews.",
    ],
    skills: ["Creativity", "Logic", "Communication"],
    future:
      "Building design, urban systems and adaptive reuse; professional requirements apply.",
    hybrid:
      "Architecture + computation → parametric and low-carbon building design.",
  },
  Entrepreneur: {
    label: "Entrepreneur",
    stream: "Any stream",
    mandatory:
      "No universal school-subject or entrance-exam requirement to start a venture.",
    helpful:
      "Economics, accounts, maths, communication, computing or subject-domain expertise.",
    timeline:
      "Start with a small safe project in school; degree routes may use CUET/IPMAT/institute selection, but founding a business has no mandatory entrance exam.",
    tasks: [
      "Interview customers and test a useful idea.",
      "Track cash flow and unit economics.",
      "Recruit collaborators and improve delivery.",
    ],
    skills: ["Leadership", "Finance", "Communication"],
    future:
      "New ventures and social enterprises; outcomes are uncertain and financial risk is real.",
    hybrid: "Entrepreneurship + climate science → climate-tech ventures.",
  },
  CA: {
    label: "Chartered Accountant (CA)",
    stream: "Any stream · Commerce often useful",
    mandatory:
      "No universal Class 11–12 Commerce/Applied Maths mandate for the CA route; check ICAI eligibility.",
    helpful:
      "Accountancy, economics, mathematics and careful analytical reading.",
    timeline:
      "Class 12 + current ICAI registration/study-period conditions → CA Foundation → Intermediate → practical training/Final under current scheme.",
    tasks: [
      "Review financial records and audit evidence.",
      "Apply accounting and tax rules to a case.",
      "Explain controls and financial findings to clients.",
    ],
    skills: ["Finance", "Logic", "Communication"],
    future:
      "Audit, tax, financial reporting and advisory; qualifications and current standards matter.",
    hybrid:
      "CA + technology → forensic analytics, FinTech controls and ESG assurance.",
  },
  Lawyer: {
    label: "Lawyer",
    stream: "Any stream",
    mandatory:
      "No single mandatory Class 11–12 stream for most integrated law routes.",
    helpful: "Languages, civics, critical reading and structured argument.",
    timeline:
      "Class 12 → CLAT/AILET/other institution route → integrated law degree, or graduate entry to a 3-year law degree; professional requirements follow.",
    tasks: [
      "Research applicable law and case facts.",
      "Draft a brief, agreement or legal opinion.",
      "Interview clients and prepare oral arguments.",
    ],
    skills: ["Communication", "Logic", "Leadership"],
    future:
      "Litigation, corporate work and public-interest law; professional eligibility applies.",
    hybrid:
      "Law + technology → cyber law, privacy governance and legal technology.",
  },
  "Civil Servant": {
    label: "Civil Servant",
    stream: "Any stream, then an eligible degree",
    mandatory:
      "UPSC Civil Services Examination requires an eligible degree and other current conditions; it is not a Class 12 entrance.",
    helpful:
      "History, economics, polity, science literacy, writing and quantitative reasoning.",
    timeline:
      "Classes 11–12 → eligible graduation → UPSC CSE Prelims/Main/Interview under current rules; state-service routes differ.",
    tasks: [
      "Analyse a public-service problem and its evidence.",
      "Coordinate departments and resources.",
      "Monitor implementation and communicate with citizens.",
    ],
    skills: ["Leadership", "Communication", "Logic"],
    future:
      "Public administration and policy implementation; competitive selection is not guaranteed.",
    hybrid:
      "Public policy + data → evidence-led governance and civic technology.",
  },
  Designer: {
    label: "Designer / UI/UX Designer",
    stream: "Any eligible stream; programme-specific rules",
    mandatory:
      "Many design programmes accept any stream; B.Des/B.Tech and institute-specific subject rules vary.",
    helpful:
      "Visual thinking, user research, writing, mathematics and prototyping.",
    timeline:
      "Class 12 → UCEED/NID DAT/NIFT or institution route as applicable → design education and portfolio; eligibility differs by programme.",
    tasks: [
      "Interview users and map their needs.",
      "Prototype an interface, service or product.",
      "Test accessibility and revise after feedback.",
    ],
    skills: ["Creativity", "Communication", "Logic"],
    future:
      "Digital products, services and accessible design; a strong portfolio and research skills matter.",
    hybrid: "Design + health → accessible health-tech experiences.",
  },
  Journalist: {
    label: "Journalist",
    stream: "Any stream",
    mandatory: "No universal school subject requirement; admission rules vary.",
    helpful:
      "Languages, research, media literacy, statistics and subject expertise.",
    timeline:
      "Class 12 → CUET/institution route or relevant degree → reporting practice/portfolio and editorial training.",
    tasks: [
      "Verify claims against multiple reliable sources.",
      "Interview people and keep accurate notes.",
      "Write, edit and correct a story transparently.",
    ],
    skills: ["Communication", "Creativity", "Logic"],
    future:
      "Investigative, digital and specialist reporting; verification and editorial independence remain central.",
    hybrid:
      "Journalism + statistics → data journalism and visual investigations.",
  },
  "AI Engineer": {
    label: "AI Engineer",
    stream: "Science · PCM for typical B.Tech route",
    mandatory:
      "Physics/Mathematics and institute-required subjects for usual engineering admission; CS is not universally compulsory in school.",
    helpful: "Computer science, probability, statistics and ethical reasoning.",
    timeline:
      "Class 12 → JEE/state/institute or eligible alternative computing degree → maths/programming → ML projects and evaluation.",
    tasks: [
      "Prepare data and define evaluation criteria.",
      "Train, test and debug a model.",
      "Deploy it with monitoring, privacy and bias checks.",
    ],
    skills: ["Logic", "Science", "Creativity"],
    future:
      "Applied machine learning and AI infrastructure; fundamentals and responsible evaluation matter more than hype.",
    hybrid:
      "AI + medicine → clinical model validation; AI + law → responsible compliance tools.",
  },
  "Data Scientist": {
    label: "Data Scientist",
    stream: "Mathematics-focused route; eligibility varies",
    mandatory:
      "Mathematics is required by many statistics/data programmes, but there is no single universal route.",
    helpful: "Statistics, computing, economics or other domain expertise.",
    timeline:
      "Class 12 → CUET/JEE/institute route as relevant → quantitative degree → data projects and statistical modelling.",
    tasks: [
      "Clean data and check its limitations.",
      "Test a hypothesis or build a forecast.",
      "Explain uncertainty and results to decision-makers.",
    ],
    skills: ["Logic", "Science", "Communication"],
    future:
      "Analytics and modelling across industries; data quality and statistical judgement are essential.",
    hybrid:
      "Data + finance → risk analytics; data + climate → adaptation modelling.",
  },
};
