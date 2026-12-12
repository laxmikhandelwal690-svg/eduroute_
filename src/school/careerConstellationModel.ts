export type ConstellationNodeType = "domain" | "career";

export type ConstellationNode = {
  id: string;
  label: string;
  type: ConstellationNodeType;
  color: string;
  /** For domains, which score axis it relates to (if any). */
  axis?: "Logic" | "Creativity" | "Finance" | "Science" | "Communication" | "Leadership";
};

export type ConstellationLink = { source: string; target: string; why: string };

export type ConstellationCareer = {
  id: string;
  label: string;
  domains: string[];
  roadmap: string;
  skills: string[];
  summary: string;
};

export const CONSTELLATION_DOMAINS: ConstellationNode[] = [
  { id: "stem", label: "STEM", type: "domain", color: "#38bdf8", axis: "Science" },
  { id: "arts", label: "Arts & Design", type: "domain", color: "#f472b6", axis: "Creativity" },
  { id: "economics", label: "Economics & Finance", type: "domain", color: "#fbbf24", axis: "Finance" },
  { id: "vocational", label: "Vocational Skills", type: "domain", color: "#34d399", axis: "Leadership" },
  { id: "computing", label: "Computing & Data", type: "domain", color: "#a78bfa", axis: "Logic" },
  { id: "communication", label: "Communication", type: "domain", color: "#fb7185", axis: "Communication" },
];

export const CONSTELLATION_CAREERS: ConstellationCareer[] = [
  {
    id: "computational-designer",
    label: "Computational Designer",
    domains: ["stem", "arts", "computing"],
    roadmap: "AI & Data Science",
    skills: ["Geometry + code", "3D thinking", "Design sense"],
    summary: "Builds useful products where design meets algorithms — from apps to smart spaces.",
  },
  {
    id: "climate-data-analyst",
    label: "Climate Data Analyst",
    domains: ["stem", "economics", "computing"],
    roadmap: "Data Science",
    skills: ["Data reading", "Systems thinking", "Communication"],
    summary: "Turns weather and climate data into decisions for cities, farms, and policy.",
  },
  {
    id: "biomedical-engineer",
    label: "Bio-Medical Engineer",
    domains: ["stem", "vocational", "computing"],
    roadmap: "Engineering Foundations",
    skills: ["Biology + mechanics", "Prototyping", "Problem solving"],
    summary: "Designs devices and tools that improve health care and accessibility.",
  },
  {
    id: "fintech-builder",
    label: "FinTech Builder",
    domains: ["economics", "computing", "communication"],
    roadmap: "FinTech / Product",
    skills: ["Logic", "Money systems", "User empathy"],
    summary: "Creates safe, useful financial products using technology and clear communication.",
  },
  {
    id: "sustainable-entrepreneur",
    label: "Sustainable Entrepreneur",
    domains: ["economics", "vocational", "arts"],
    roadmap: "Business & Entrepreneurship",
    skills: ["Budgeting", "Design", "Leadership"],
    summary: "Builds businesses that solve real problems with responsible materials and fair pricing.",
  },
  {
    id: "public-health-communicator",
    label: "Public Health Communicator",
    domains: ["stem", "communication", "arts"],
    roadmap: "Communication & Social Impact",
    skills: ["Science basics", "Storytelling", "Community trust"],
    summary: "Translates health science into clear messages people can act on.",
  },
];

export function buildConstellation() {
  const nodes: ConstellationNode[] = [
    ...CONSTELLATION_DOMAINS,
    ...CONSTELLATION_CAREERS.map((career) => ({
      id: career.id,
      label: career.label,
      type: "career" as const,
      color: "#e2e8f0",
    })),
  ];
  const links: ConstellationLink[] = CONSTELLATION_CAREERS.flatMap((career) =>
    career.domains.map((domain) => ({
      source: domain,
      target: career.id,
      why: `${career.label} uses ${CONSTELLATION_DOMAINS.find((d) => d.id === domain)?.label ?? domain}.`,
    })),
  );
  return { nodes, links, careers: CONSTELLATION_CAREERS, domains: CONSTELLATION_DOMAINS };
}

export function careerMatchScore(
  career: ConstellationCareer,
  scores: Record<string, number>,
) {
  const relatedAxes = career.domains
    .map((domain) => CONSTELLATION_DOMAINS.find((d) => d.id === domain)?.axis)
    .filter((axis): axis is NonNullable<typeof axis> => Boolean(axis));
  if (relatedAxes.length === 0) return 0;
  const total = relatedAxes.reduce((sum, axis) => sum + (scores[axis] ?? 0), 0);
  return Math.round(total / relatedAxes.length);
}
