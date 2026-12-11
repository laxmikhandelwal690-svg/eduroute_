export type JournalEntry = {
  id: string;
  at: number;
  kind:
    | "reflection"
    | "experiment"
    | "career"
    | "practice"
    | "preference"
    | "report";
  title: string;
  detail: string;
  selfReported?: boolean;
  questionId?: string;
  selectedAnswer?: number | null;
  elapsedMs?: number;
  correct?: boolean;
  guessed?: boolean;
};
export function restoreJournal(raw: unknown): JournalEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (e): e is JournalEntry =>
        !!e &&
        typeof e.id === "string" &&
        Number.isFinite(e.at) &&
        [
          "reflection",
          "experiment",
          "career",
          "practice",
          "preference",
          "report",
        ].includes(e.kind) &&
        typeof e.title === "string" &&
        typeof e.detail === "string",
    )
    .slice(-200)
    .map((e) => ({
      ...e,
      title: e.title.slice(0, 160),
      detail: e.detail.slice(0, 2000),
    }));
}
export function marketRound(
  price: number,
  inventory: number,
  round: number,
  marketing: boolean,
) {
  const event = [
    "Normal lunch break",
    "Rain: fewer visitors",
    "Nearby stall discounts",
  ][round % 3];
  const demand = Math.max(
    0,
    Math.round(
      (110 - price * 2 + (marketing ? 25 : 0)) * [1, 0.7, 0.8][round % 3],
    ),
  );
  const sold = Math.min(inventory, demand),
    waste = inventory - sold,
    cost = inventory * 8 + (marketing ? 120 : 0),
    revenue = sold * price;
  return { event, demand, sold, waste, cost, revenue, profit: revenue - cost };
}
export function revisionQueue<T extends { id: string }>(
  questions: T[],
  errors: { questionId: string; dueAt: number; resolvedAt: number | null }[],
  entries: JournalEntry[],
  now: number,
): T[] {
  const due = new Set(
    errors
      .filter((e) => e.resolvedAt === null || e.dueAt <= now)
      .map((e) => e.questionId),
  );
  for (const q of questions) {
    const attempts = entries.filter(
      (e) => e.kind === "practice" && e.questionId === q.id,
    );
    const last = attempts.at(-1);
    if (last && (!last.correct || last.guessed)) due.add(q.id);
  }
  const reviews = questions.filter((q) => due.has(q.id)).slice(0, 3);
  const fresh = questions.find(
    (q) => !due.has(q.id) && !entries.some((e) => e.questionId === q.id),
  );
  return [...reviews, ...(fresh ? [fresh] : [])];
}
export const PROFILE_INDEX = "eduroute-personal-school-profiles";
export const ACTIVE_PROFILE = "eduroute-personal-school-active";
export function activeProfile(): string {
  try {
    const id = localStorage.getItem(ACTIVE_PROFILE) || "";
    return /^[a-z0-9-]{1,80}$/.test(id) ? id : "";
  } catch {
    return "";
  }
}
export function schoolStorageKey() {
  const id = activeProfile();
  return id
    ? `eduroute-personal-school-${id}-session`
    : "eduroute-school-demo-v1";
}
export function journalKey(grade: number) {
  return activeProfile()
    ? `eduroute-personal-school-${activeProfile()}-journey-${grade}`
    : `eduroute-school-journey-${grade}`;
}
export function validateBackup(raw: unknown): raw is {
  version: 1;
  session: Record<string, unknown>;
  journals: Record<string, JournalEntry[]>;
} {
  if (!raw || typeof raw !== "object") return false;
  const b = raw as Record<string, any>;
  return (
    b.version === 1 &&
    b.session &&
    typeof b.session === "object" &&
    Number.isInteger(b.session.grade) &&
    b.session.grade >= 6 &&
    b.session.grade <= 12 &&
    b.journals &&
    typeof b.journals === "object" &&
    !Array.isArray(b.journals) &&
    Object.keys(b.journals).every(
      (k) => /^(6|7|8|9|10|11|12)$/.test(k) && Array.isArray(b.journals[k]),
    )
  );
}
