import type { Stream } from "./data";
import type { ExamQuestion } from "./examData";
export type Sprint = {
  stream: Stream;
  startedAt: number;
  deadline: number;
  current: number;
  answers: (number | null)[];
  spentMs: number[];
  questionStartedAt: number;
  submittedAt: number | null;
};
export type SprintError = {
  id: string;
  stream: Stream;
  questionId: string;
  selectedAnswer?: number | null;
  loggedAt?: number;
  wrong: boolean;
  slow: boolean;
  elapsedMs: number;
  tag: "Conceptual Gap" | "Calculation Slip" | "Time Trap";
  stage: number;
  dueAt: number;
  resolvedAt: number | null;
};
export function createSprint(stream: Stream, now: number): Sprint {
  return {
    stream,
    startedAt: now,
    deadline: now + 600000,
    current: 0,
    answers: Array(5).fill(null),
    spentMs: Array(5).fill(0),
    questionStartedAt: now,
    submittedAt: null,
  };
}
export function captureTime(sprint: Sprint, now: number): Sprint {
  if (sprint.submittedAt !== null) return sprint;
  const end = Math.max(
    sprint.questionStartedAt,
    Math.min(now, sprint.deadline),
  );
  const spentMs = [...sprint.spentMs];
  spentMs[sprint.current] += end - sprint.questionStartedAt;
  return {
    ...sprint,
    spentMs,
    questionStartedAt: Math.min(now, sprint.deadline),
  };
}
export function sprintSummary(
  sprint: Sprint | undefined,
  questions: ExamQuestion[],
) {
  if (!sprint || sprint.submittedAt === null)
    return { submitted: false, accuracy: 0, correct: 0, slow: 0 };
  const correct = questions.filter(
    (q, i) => sprint.answers[i] === q.correct,
  ).length;
  const slow = questions.filter(
    (q, i) => sprint.spentMs[i] > q.target * 1000,
  ).length;
  return {
    submitted: true,
    correct,
    accuracy: Math.round((correct / questions.length) * 100),
    slow,
  };
}
export function logSprintErrors(
  sprint: Sprint,
  questions: ExamQuestion[],
  previous: SprintError[],
  now: number,
): SprintError[] {
  const errors = [...previous];
  questions.forEach((q, i) => {
    const wrong = sprint.answers[i] !== q.correct,
      slow = sprint.spentMs[i] > q.target * 1000;
    if (!wrong && !slow) return;
    const entry: SprintError = {
      id: `${sprint.stream}:${q.id}`,
      stream: sprint.stream,
      questionId: q.id,
      selectedAnswer: sprint.answers[i],
      loggedAt: now,
      wrong,
      slow,
      elapsedMs: sprint.spentMs[i],
      tag: wrong ? q.tag : "Time Trap",
      stage: 0,
      dueAt: now,
      resolvedAt: null,
    };
    const index = errors.findIndex((e) => e.id === entry.id);
    if (index >= 0) errors[index] = entry;
    else errors.push(entry);
  });
  return errors;
}
export function reviewSprintError(
  error: SprintError,
  correct: boolean,
  now: number,
  elapsedMs: number,
  targetSeconds: number,
): SprintError {
  if (!correct || (error.slow && elapsedMs > targetSeconds * 1000))
    return { ...error, stage: 0, dueAt: now, resolvedAt: null };
  const stage = Math.min(3, error.stage + 1);
  return {
    ...error,
    stage,
    resolvedAt: now,
    dueAt: now + [0, 86400000, 259200000, 604800000][stage],
  };
}
export function isOpenError(error: SprintError, now: number) {
  return error.resolvedAt === null || error.dueAt <= now;
}
export function prepReadiness(
  accuracy: number | null,
  errors: SprintError[],
  now: number,
) {
  const mastery = errors.length
    ? Math.round(
        (errors.filter((e) => !isOpenError(e, now)).length / errors.length) *
          100,
      )
    : null;
  return { accuracy, mastery };
}
/** Defensive migration: malformed or earlier sessions never become active timers. */
export function restoreSprint(
  raw: unknown,
  stream: Stream,
  now: number,
): Sprint | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const r = raw as Sprint;
  if (
    r.stream !== stream ||
    !Number.isFinite(r.startedAt) ||
    r.startedAt < 0 ||
    r.startedAt > now + 60000 ||
    r.deadline !== r.startedAt + 600000 ||
    !Number.isInteger(r.current) ||
    r.current < 0 ||
    r.current > 4 ||
    !Array.isArray(r.answers) ||
    r.answers.length !== 5 ||
    !r.answers.every(
      (v) => v === null || (Number.isInteger(v) && v >= 0 && v <= 3),
    ) ||
    !Array.isArray(r.spentMs) ||
    r.spentMs.length !== 5 ||
    !r.spentMs.every((v) => Number.isFinite(v) && v >= 0 && v <= 600000) ||
    !Number.isFinite(r.questionStartedAt) ||
    r.questionStartedAt < r.startedAt ||
    r.questionStartedAt > r.deadline ||
    !(
      r.submittedAt === null ||
      (Number.isFinite(r.submittedAt) &&
        r.submittedAt >= r.startedAt &&
        r.submittedAt <= r.deadline)
    )
  )
    return undefined;
  return {
    stream,
    startedAt: r.startedAt,
    deadline: r.deadline,
    current: r.current,
    answers: [...r.answers],
    spentMs: [...r.spentMs],
    questionStartedAt: r.questionStartedAt,
    submittedAt: r.submittedAt,
  };
}
export function collegePrepFit(
  target: number,
  affinity: number,
  accuracy: number | null,
  mastery: number | null,
) {
  const signals = [
    { label: "Target", value: target, weight: 0.4 },
    { label: "Talent radar", value: affinity, weight: 0.2 },
    ...(accuracy === null
      ? []
      : [{ label: "Sprint accuracy", value: accuracy, weight: 0.25 }]),
    ...(mastery === null
      ? []
      : [{ label: "Error mastery", value: mastery, weight: 0.15 }]),
  ];
  const denominator = signals.reduce((sum, s) => sum + s.weight, 0);
  return {
    fit: Math.round(
      signals.reduce((sum, s) => sum + s.value * s.weight, 0) / denominator,
    ),
    signals: signals.map((s) => ({
      ...s,
      percent: Math.round((s.weight / denominator) * 100),
    })),
  };
}
