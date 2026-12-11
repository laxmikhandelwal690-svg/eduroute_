export type DiscoveryGrade = 6 | 7 | 8 | 9 | 10;
export type DiscoveryProgress = {
  answers: number[];
  gamesSolved: number[];
  curiosityStars: number[];
  labRules: boolean[];
  trafficRules: boolean[];
  trafficPriority: "safety" | "energy";
  labPrice: number;
  labBudget: number;
  marketingBoost: boolean;
  competitorDiscount: boolean;
  labCompleted: { logic: boolean; business: boolean };
  labBusinessSnapshot: {
    price: number;
    budget: number;
    marketingBoost?: boolean;
    competitorDiscount?: boolean;
  } | null;
};
export function freshDiscovery(): DiscoveryProgress {
  return {
    answers: [],
    gamesSolved: [],
    curiosityStars: [],
    labRules: [false, false, false],
    trafficRules: [false, false, false, false],
    trafficPriority: "energy",
    labPrice: 30,
    labBudget: 3000,
    marketingBoost: false,
    competitorDiscount: false,
    labCompleted: { logic: false, business: false },
    labBusinessSnapshot: null,
  };
}
export function restoreDiscovery(raw: unknown): DiscoveryProgress {
  const base = freshDiscovery();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Partial<DiscoveryProgress>;
  const ids = (values: unknown, max: number) =>
    Array.isArray(values)
      ? [
          ...new Set<number>(
            values.filter((v) => Number.isInteger(v) && v >= 0 && v < max),
          ),
        ]
      : [];
  const bools = (values: unknown, size: number) =>
    Array.isArray(values) &&
    values.length === size &&
    values.every((v) => typeof v === "boolean")
      ? [...values]
      : Array(size).fill(false);
  const snapshot = r.labBusinessSnapshot;
  return {
    ...base,
    answers: Array.isArray(r.answers)
      ? r.answers
          .slice(0, 5)
          .filter((v) => Number.isInteger(v) && v >= 0 && v <= 2)
      : [],
    gamesSolved: ids(r.gamesSolved, 3),
    curiosityStars: ids(r.curiosityStars, 6),
    labRules: bools(r.labRules, 3),
    trafficRules: bools(r.trafficRules, 4),
    trafficPriority: r.trafficPriority === "safety" ? "safety" : "energy",
    labPrice: Number.isFinite(r.labPrice)
      ? Math.min(100, Math.max(10, Math.round(r.labPrice! / 5) * 5))
      : 30,
    labBudget: Number.isFinite(r.labBudget)
      ? Math.min(10000, Math.max(1000, Math.round(r.labBudget! / 250) * 250))
      : 3000,
    marketingBoost: r.marketingBoost === true,
    competitorDiscount: r.competitorDiscount === true,
    labCompleted: {
      logic: r.labCompleted?.logic === true,
      business: r.labCompleted?.business === true,
    },
    labBusinessSnapshot:
      snapshot &&
      Number.isFinite(snapshot.price) &&
      snapshot.price >= 10 &&
      snapshot.price <= 100 &&
      Number.isFinite(snapshot.budget) &&
      snapshot.budget >= 1000 &&
      snapshot.budget <= 10000
        ? {
            price: snapshot.price,
            budget: snapshot.budget,
            marketingBoost: snapshot.marketingBoost === true,
            competitorDiscount: snapshot.competitorDiscount === true,
          }
        : null,
  };
}
export function pickDiscovery(value: DiscoveryProgress): DiscoveryProgress {
  return restoreDiscovery(value);
}
/** Atomically stash the old class and restore the new one. No cross-class answer leakage. */
export function transitionDiscovery<
  T extends DiscoveryProgress & {
    grade: number;
    discoveryGrade: DiscoveryGrade;
    gradeProgress: Partial<Record<DiscoveryGrade, DiscoveryProgress>>;
  },
>(previous: T, next: T): T {
  const old = previous.discoveryGrade;
  const gradeProgress = {
    ...next.gradeProgress,
    [old]: pickDiscovery(previous),
  };
  if (next.grade >= 6 && next.grade <= 10) {
    const grade = next.grade as DiscoveryGrade;
    if (grade !== old)
      return {
        ...next,
        ...restoreDiscovery(gradeProgress[grade]),
        discoveryGrade: grade,
        gradeProgress,
      };
  }
  return { ...next, gradeProgress };
}
