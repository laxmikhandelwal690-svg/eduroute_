import { examQuestions, type ExamQuestion } from "./examData";
import { streams, type Stream } from "./data";
import type { SprintError } from "./sprintModel";
import type { JournalEntry } from "./journeyModel";
import {
  masteryContent,
  rootCauses,
  sampleIds,
  type RootCause,
} from "./masteryContent";
export type MasteryRecord = {
  id: string;
  stream: Stream;
  questionId: string;
  origin: "sample" | "sprint" | "confidence";
  source: string;
  selected: number | null;
  answerKnown: boolean;
  elapsedMs: number;
  wrong: boolean;
  guessed: boolean;
  autoCause: RootCause;
  refinement: RootCause | null;
  stage: number;
  dueAt: number;
  lastAttemptAt: number | null;
  attempts: number;
  demoAccelerated: boolean;
};
export type MasteryState = { records: MasteryRecord[]; seeded: Stream[] };
export const freshMastery = (): MasteryState => ({ records: [], seeded: [] });
export function restoreMastery(raw: unknown): MasteryState {
  if (!raw || typeof raw !== "object") return freshMastery();
  const r = raw as MasteryState;
  const records = Array.isArray(r.records)
    ? r.records
        .filter(
          (e) =>
            e &&
            streams.includes(e.stream) &&
            examQuestions[e.stream].some((q) => q.id === e.questionId) &&
            e.id === `${e.stream}:${e.questionId}` &&
            ["sample", "sprint", "confidence"].includes(e.origin) &&
            typeof e.source === "string" &&
            e.source.length < 200 &&
            (e.selected === null ||
              (Number.isInteger(e.selected) &&
                e.selected >= 0 &&
                e.selected <
                  (examQuestions[e.stream].find((q) => q.id === e.questionId)
                    ?.options.length || 0))) &&
            typeof e.answerKnown === "boolean" &&
            typeof e.wrong === "boolean" &&
            typeof e.guessed === "boolean" &&
            rootCauses.includes(e.autoCause) &&
            (e.refinement === null || rootCauses.includes(e.refinement)) &&
            Number.isFinite(e.elapsedMs) &&
            e.elapsedMs >= 0 &&
            e.elapsedMs <= 600000 &&
            Number.isInteger(e.stage) &&
            e.stage >= 0 &&
            e.stage <= 3 &&
            Number.isFinite(e.dueAt) &&
            e.dueAt >= 0 &&
            (e.lastAttemptAt === null ||
              (Number.isFinite(e.lastAttemptAt) && e.lastAttemptAt >= 0)) &&
            Number.isInteger(e.attempts) &&
            e.attempts >= 0 &&
            e.attempts <= 100000 &&
            typeof e.demoAccelerated === "boolean",
        )
        .filter((e, i, all) => all.findIndex((v) => v.id === e.id) === i)
        .slice(0, 15)
    : [];
  return {
    records,
    seeded: Array.isArray(r.seeded)
      ? streams.filter((s) => r.seeded.includes(s))
      : [],
  };
}
export function diagnose(
  q: ExamQuestion,
  selected: number | null,
  elapsedMs: number,
  guessed = false,
): RootCause {
  if (guessed || elapsedMs > q.target * 1500) return "Time-Trap / Guess";
  if (selected === null) return "Conceptual Gap";
  return masteryContent[q.id]?.distractors[selected] || "Conceptual Gap";
}
export function statusOf(
  e: MasteryRecord,
  now: number,
): "Needs Fix" | "Reviewing" | "Mastered ✅" {
  if (e.stage === 0 || e.dueAt <= now) return "Needs Fix";
  return e.stage >= 3 ? "Mastered ✅" : "Reviewing";
}
export function syncMastery(
  state: MasteryState,
  stream: Stream,
  errors: SprintError[],
  journal: JournalEntry[],
  allowSamples: boolean,
  now: number,
): MasteryState {
  let records = [...state.records];
  let changed = false;
  const upsert = (
    q: ExamQuestion,
    origin: MasteryRecord["origin"],
    source: string,
    selected: number | null,
    known: boolean,
    elapsedMs: number,
    wrong: boolean,
    guessed: boolean,
  ) => {
    const id = `${stream}:${q.id}`,
      index = records.findIndex((e) => e.id === id),
      old = records[index];
    if (old?.source === source) return;
    records[index < 0 ? records.length : index] = {
      id,
      stream,
      questionId: q.id,
      origin,
      source,
      selected,
      answerKnown: known,
      elapsedMs,
      wrong,
      guessed,
      autoCause: diagnose(q, selected, elapsedMs, guessed),
      refinement: null,
      stage: 0,
      dueAt: now,
      lastAttemptAt: null,
      attempts: 0,
      demoAccelerated: false,
    };
    changed = true;
  };
  for (const error of errors.filter((e) => e.stream === stream)) {
    const q = examQuestions[stream].find((q) => q.id === error.questionId);
    if (!q || (!error.wrong && error.elapsedMs <= q.target * 1500)) continue;
    // A confidence entry for this same logged attempt must not be replaced by
    // the older underlying sprint error on each render.
    const source = `sprint:${error.loggedAt ?? 0}:${error.wrong}:${error.elapsedMs}`;
    const existing = records.find((e) => e.id === error.id);
    if (
      existing?.origin === "confidence" &&
      existing.source.includes(`|${source}`)
    )
      continue;
    const valid =
      error.selectedAnswer === null ||
      (Number.isInteger(error.selectedAnswer) &&
        error.selectedAnswer! >= 0 &&
        error.selectedAnswer! < q.options.length);
    upsert(
      q,
      "sprint",
      source,
      valid ? (error.selectedAnswer ?? null) : null,
      error.selectedAnswer !== undefined && valid,
      error.elapsedMs,
      error.wrong,
      false,
    );
    if ((!existing || existing.origin === "sample") && error.stage > 0) {
      records = records.map((e) =>
        e.id === error.id
          ? {
              ...e,
              stage: error.stage,
              dueAt: error.dueAt,
              lastAttemptAt: error.resolvedAt,
            }
          : e,
      );
    }
  }
  for (const q of examQuestions[stream]) {
    const entry = [...journal]
      .reverse()
      .find((e) => e.questionId === q.id && e.guessed);
    if (!entry) continue;
    const old = records.find(
      (e) => e.questionId === q.id && e.stream === stream,
    );
    const underlying = errors.find(
      (e) => e.stream === stream && e.questionId === q.id,
    );
    if (underlying?.loggedAt && entry.at < underlying.loggedAt) continue;
    const suffix = underlying
      ? `|sprint:${underlying.loggedAt ?? 0}:${underlying.wrong}:${underlying.elapsedMs}`
      : "";
    const hasChoice =
      entry.selectedAnswer === null ||
      (Number.isInteger(entry.selectedAnswer) &&
        entry.selectedAnswer! >= 0 &&
        entry.selectedAnswer! < q.options.length);
    const selected = hasChoice
      ? (entry.selectedAnswer ?? null)
      : (old?.selected ?? null);
    const elapsed =
      Number.isFinite(entry.elapsedMs) &&
      entry.elapsedMs! >= 0 &&
      entry.elapsedMs! <= 600000
        ? entry.elapsedMs!
        : (old?.elapsedMs ?? 0);
    upsert(
      q,
      "confidence",
      `guess:${entry.id}${suffix}`,
      selected,
      hasChoice || (old?.answerKnown ?? false),
      elapsed,
      entry.correct === false,
      true,
    );
  }
  let seeded = state.seeded;
  if (allowSamples && !seeded.includes(stream)) {
    if (!records.some((e) => e.stream === stream && e.origin !== "sample")) {
      sampleIds[stream].forEach((id, i) => {
        const q = examQuestions[stream].find((q) => q.id === id)!;
        const chosen =
          i === 1
            ? masteryContent[id].distractors.findIndex(
                (c, j) => c === "Calculation / Silly Error" && j !== q.correct,
              )
            : q.options.findIndex((_, j) => j !== q.correct);
        upsert(
          q,
          "sample",
          `sample:${id}`,
          chosen < 0 ? 0 : chosen,
          true,
          q.target * (i === 2 ? 1800 : 700),
          true,
          false,
        );
      });
    }
    seeded = [...seeded, stream];
    changed = true;
  }
  return changed ? { records, seeded } : state;
}
export function redeem(
  e: MasteryRecord,
  correct: boolean,
  elapsedMs: number,
  target: number,
  now: number,
): MasteryRecord {
  const timeTrap = (e.refinement || e.autoCause) === "Time-Trap / Guess";
  const passed = correct && (!timeTrap || elapsedMs <= target * 1500);
  if (!passed)
    return {
      ...e,
      stage: 0,
      dueAt: now,
      lastAttemptAt: now,
      attempts: e.attempts + 1,
    };
  // Early rehearsal is allowed but cannot manufacture spaced mastery.
  if (e.stage > 0 && e.dueAt > now)
    return { ...e, lastAttemptAt: now, attempts: e.attempts + 1 };
  const stage = Math.min(3, e.stage + 1);
  return {
    ...e,
    stage,
    dueAt: now + [0, 86400000, 259200000, 604800000][stage],
    lastAttemptAt: now,
    attempts: e.attempts + 1,
  };
}
export const practiceMarks = { JEE: 4, NEET: 4, CA: 2, CLAT: 1 } as const;
export function masteryAnalytics(
  records: MasteryRecord[],
  now: number,
  marks: number,
) {
  const active = records.filter((e) => statusOf(e, now) === "Needs Fix");
  const counts = rootCauses.map((c) => ({
    cause: c,
    count: records.filter((e) => (e.refinement || e.autoCause) === c).length,
    percent: records.length
      ? Math.round(
          (records.filter((e) => (e.refinement || e.autoCause) === c).length /
            records.length) *
            100,
        )
      : 0,
  }));
  const chapters = new Map<string, number>();
  for (const e of active.filter((e) => e.wrong)) {
    const concept = examQuestions[e.stream].find(
      (q) => q.id === e.questionId,
    )!.concept;
    chapters.set(concept, (chapters.get(concept) || 0) + marks);
  }
  const top = [...chapters].sort((a, b) => b[1] - a[1])[0];
  return {
    active,
    counts,
    top,
    boost: active.filter((e) => e.wrong).length * marks,
  };
}

/** Science sprint includes both pathways; retain other-path records without displaying irrelevant practice. */
export function relevantToExam(
  questionId: string,
  exam: keyof typeof practiceMarks,
) {
  if (exam === "NEET")
    return questionId.startsWith("s-") && questionId !== "s-calculus";
  if (exam === "JEE")
    return questionId.startsWith("s-") && questionId !== "s-genetics";
  return questionId.startsWith(exam === "CA" ? "c-" : "h-");
}
