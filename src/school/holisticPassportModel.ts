import type { Scores } from "./data";

export type HolisticCompetencyId =
  | "conceptual_reasoning"
  | "computational_thinking"
  | "real_world_application"
  | "multidisciplinary_curiosity";

export type HolisticCompetency = {
  id: HolisticCompetencyId;
  label: string;
  value: number; // 0..100
  evidence: string;
};

export type HolisticInputs = {
  grade: number;
  scores: Scores;
  answersCount: number;
  curiosityStars: number;
  gamesSolved: number;
  creationEarned: boolean;
  logicLabComplete: boolean;
  businessLabComplete: boolean;
  sprintAccuracy: number | null;
  journalCount: number;
  stream?: string;
};

export function buildHolisticCompetencies(input: HolisticInputs): HolisticCompetency[] {
  const curiosityBase = Math.min(100, input.answersCount * 12 + input.curiosityStars * 8 + Math.min(24, input.gamesSolved * 6));
  const conceptual = clamp(
    Math.round(
      (input.scores.Science + input.scores.Logic) / 2 * 0.55 +
        (input.sprintAccuracy ?? (input.answersCount > 0 ? 45 : 15)) * 0.25 +
        (input.creationEarned ? 12 : 0) +
        (input.answersCount >= 3 ? 8 : 0),
    ),
    0,
    100,
  );
  const computational = clamp(
    Math.round(
      input.scores.Logic * 0.55 +
        (input.logicLabComplete ? 18 : 0) +
        (input.creationEarned ? 10 : 0) +
        Math.min(18, input.gamesSolved * 4) +
        (input.answersCount > 0 ? 6 : 0),
    ),
    0,
    100,
  );
  const realWorld = clamp(
    Math.round(
      (input.scores.Finance + input.scores.Leadership) / 2 * 0.35 +
        input.scores.Science * 0.2 +
        (input.businessLabComplete ? 18 : 0) +
        (input.creationEarned ? 14 : 0) +
        (input.journalCount > 0 ? 10 : 0) +
        (input.sprintAccuracy != null ? input.sprintAccuracy * 0.15 : 0),
    ),
    0,
    100,
  );
  const multidisciplinary = clamp(
    Math.round(
      curiosityBase * 0.45 +
        (input.scores.Creativity + input.scores.Communication) / 2 * 0.35 +
        (input.curiosityStars > 0 ? 10 : 0) +
        (input.journalCount >= 2 ? 8 : 0),
    ),
    0,
    100,
  );

  return [
    {
      id: "conceptual_reasoning",
      label: "Conceptual Reasoning",
      value: conceptual,
      evidence: evidence([
        input.answersCount > 0 ? `${input.answersCount} quiz signals` : null,
        input.sprintAccuracy != null ? `${input.sprintAccuracy}% sprint accuracy` : null,
        input.creationEarned ? "creation simulation completed" : null,
      ]),
    },
    {
      id: "computational_thinking",
      label: "Computational Thinking",
      value: computational,
      evidence: evidence([
        input.logicLabComplete ? "logic lab completed" : null,
        input.gamesSolved > 0 ? `${input.gamesSolved} brain-breaker wins` : null,
        input.creationEarned ? "rule-based simulation used" : null,
      ]),
    },
    {
      id: "real_world_application",
      label: "Real-World Application",
      value: realWorld,
      evidence: evidence([
        input.businessLabComplete ? "business lab tested" : null,
        input.creationEarned ? "real-world model simulated" : null,
        input.journalCount > 0 ? `${input.journalCount} journal entries` : null,
      ]),
    },
    {
      id: "multidisciplinary_curiosity",
      label: "Multidisciplinary Curiosity",
      value: multidisciplinary,
      evidence: evidence([
        input.curiosityStars > 0 ? `${input.curiosityStars} curiosity stars` : null,
        input.answersCount > 0 ? "cross-domain quiz explored" : null,
        input.journalCount > 0 ? "project portfolio active" : null,
      ]),
    },
  ];
}

export function holisticQrPayload(input: HolisticInputs) {
  const competencies = buildHolisticCompetencies(input);
  // Compact JSON payload (no personal name, no PII).
  return {
    v: 1,
    app: "EduRoute School",
    grade: input.grade,
    stream: input.stream ?? null,
    competencies: Object.fromEntries(competencies.map((c) => [c.id, c.value])),
    signals: {
      quiz: input.answersCount,
      stars: input.curiosityStars,
      games: input.gamesSolved,
      journal: input.journalCount,
      creation: input.creationEarned,
      sprint: input.sprintAccuracy,
    },
    note: "Illustrative competency snapshot, not a certificate.",
  };
}

export function holisticQrText(input: HolisticInputs) {
  return JSON.stringify(holisticQrPayload(input));
}

function evidence(items: Array<string | null>) {
  const list = items.filter(Boolean);
  return list.length ? list.join(" · ") : "No evidence yet — try a lab or quiz.";
}
function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
