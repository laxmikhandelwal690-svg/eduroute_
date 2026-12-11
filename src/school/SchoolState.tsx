import { captureTime, logSprintErrors } from "./sprintModel";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { calculateScores, streams, type ErrorEntry, type Stream } from "./data";
import { restoreSprint, type Sprint, type SprintError } from "./sprintModel";
import { examQuestions } from "./examData";
type Session = {
  grade: number;
  sprints: Partial<Record<Stream, Sprint>>;
  sprintErrors: SprintError[];
  labBusinessSnapshot: { price: number; budget: number } | null;
  answers: number[];
  stream: Stream;
  errors: ErrorEntry[];
  attempts: Record<string, number[]>;
  target: number;
  parent: Stream;
  budget: number[];
  debate: string;
  started: boolean;
  gamesSolved: number[];
  language: "en" | "hinglish";
  labRules: boolean[];
  labPrice: number;
  labBudget: number;
  labCompleted: { logic: boolean; business: boolean };
};
const initial: Session = {
  grade: 10,
  sprints: {},
  sprintErrors: [],
  labBusinessSnapshot: null,
  answers: [],
  stream: "Science",
  errors: [],
  attempts: {},
  target: 80,
  parent: "Science",
  budget: [4000, 3000, 3000],
  debate: "",
  started: false,
  gamesSolved: [],
  language: "en",
  labRules: [false, false, false],
  labPrice: 30,
  labBudget: 3000,
  labCompleted: { logic: false, business: false },
};
function load(): Session {
  try {
    const raw = JSON.parse(
      localStorage.getItem("eduroute-school-demo-v1") || "null",
    );
    if (!raw || !Number.isInteger(raw.grade) || raw.grade < 6 || raw.grade > 12)
      return initial;
    return {
      ...initial,
      grade: raw.grade,
      sprints: Object.fromEntries(
        streams.flatMap((stream) => {
          const sprint = restoreSprint(
            raw.sprints?.[stream],
            stream,
            Date.now(),
          );
          return sprint ? [[stream, sprint]] : [];
        }),
      ),
      sprintErrors: Array.isArray(raw.sprintErrors)
        ? raw.sprintErrors
            .filter(
              (e: SprintError) =>
                e &&
                streams.includes(e.stream) &&
                examQuestions[e.stream].some((q) => q.id === e.questionId) &&
                e.id === `${e.stream}:${e.questionId}` &&
                typeof e.wrong === "boolean" &&
                typeof e.slow === "boolean" &&
                (e.wrong || e.slow) &&
                ["Conceptual Gap", "Calculation Slip", "Time Trap"].includes(
                  e.tag,
                ) &&
                Number.isFinite(e.elapsedMs) &&
                e.elapsedMs >= 0 &&
                e.elapsedMs <= 600000 &&
                Number.isInteger(e.stage) &&
                e.stage >= 0 &&
                e.stage <= 3 &&
                Number.isFinite(e.dueAt) &&
                e.dueAt >= 0 &&
                (e.resolvedAt === null ||
                  (Number.isFinite(e.resolvedAt) && e.resolvedAt >= 0)),
            )
            .filter(
              (e: SprintError, index: number, all: SprintError[]) =>
                all.findIndex((v) => v.id === e.id) === index,
            )
            .slice(0, 15)
        : [],
      labBusinessSnapshot:
        raw.labBusinessSnapshot &&
        Number.isFinite(raw.labBusinessSnapshot.price) &&
        raw.labBusinessSnapshot.price >= 10 &&
        raw.labBusinessSnapshot.price <= 100 &&
        Number.isFinite(raw.labBusinessSnapshot.budget) &&
        raw.labBusinessSnapshot.budget >= 1000 &&
        raw.labBusinessSnapshot.budget <= 10000
          ? {
              price: raw.labBusinessSnapshot.price,
              budget: raw.labBusinessSnapshot.budget,
            }
          : null,
      language: raw.language === "hinglish" ? "hinglish" : "en",
      labRules:
        Array.isArray(raw.labRules) &&
        raw.labRules.length === 3 &&
        raw.labRules.every((v: unknown) => typeof v === "boolean")
          ? raw.labRules
          : initial.labRules,
      labPrice: Number.isFinite(raw.labPrice)
        ? Math.min(100, Math.max(10, Math.round(raw.labPrice / 5) * 5))
        : initial.labPrice,
      labBudget: Number.isFinite(raw.labBudget)
        ? Math.min(10000, Math.max(1000, Math.round(raw.labBudget / 250) * 250))
        : initial.labBudget,
      labCompleted: {
        logic: raw.labCompleted?.logic === true,
        business: raw.labCompleted?.business === true,
      },
      answers: Array.isArray(raw.answers)
        ? raw.answers
            .slice(0, 5)
            .filter(
              (v: unknown) =>
                Number.isInteger(v) && Number(v) >= 0 && Number(v) <= 2,
            )
        : [],
      stream: streams.includes(raw.stream) ? raw.stream : "Science",
      target: Number.isFinite(raw.target)
        ? Math.max(0, Math.min(100, raw.target))
        : 80,
      parent: streams.includes(raw.parent) ? raw.parent : "Science",
      budget:
        Array.isArray(raw.budget) &&
        raw.budget.length === 3 &&
        raw.budget.every(
          (v: unknown) =>
            Number.isFinite(v) && Number(v) >= 0 && Number(v) <= 10000,
        )
          ? raw.budget
          : initial.budget,
      debate: typeof raw.debate === "string" ? raw.debate.slice(0, 2000) : "",
      started: raw.started === true,
      gamesSolved: Array.isArray(raw.gamesSolved)
        ? [
            ...new Set<number>(
              raw.gamesSolved.filter(
                (id: unknown) =>
                  Number.isInteger(id) && Number(id) >= 0 && Number(id) < 3,
              ),
            ),
          ]
        : [],
      attempts: Object.fromEntries(
        streams.map((stream) => [
          stream,
          Array.isArray(raw.attempts?.[stream])
            ? raw.attempts[stream]
                .slice(0, 3)
                .filter(
                  (v: unknown) =>
                    Number.isInteger(v) && Number(v) >= 0 && Number(v) <= 2,
                )
            : [],
        ]),
      ),
      errors: Array.isArray(raw.errors)
        ? raw.errors
            .filter(
              (e: ErrorEntry) =>
                e &&
                streams.includes(e.stream) &&
                Number.isInteger(e.question) &&
                e.question >= 0 &&
                e.question < 3 &&
                e.id === `${e.stream}-${e.question}` &&
                typeof e.fixed === "boolean",
            )
            .slice(0, 9)
        : [],
    };
  } catch {
    return initial;
  }
}
function useSession() {
  const [session, setSession] = useState<Session>(load);
  useEffect(() => {
    const expire = () =>
      setSession((previous) => {
        const now = Date.now();
        let changed = false;
        const sprints = { ...previous.sprints };
        let sprintErrors = previous.sprintErrors;
        for (const stream of streams) {
          const sprint = sprints[stream];
          if (!sprint || sprint.submittedAt !== null || now < sprint.deadline)
            continue;
          const submitted = {
            ...captureTime(sprint, now),
            submittedAt: sprint.deadline,
          };
          sprints[stream] = submitted;
          sprintErrors = logSprintErrors(
            submitted,
            examQuestions[stream],
            sprintErrors,
            now,
          );
          changed = true;
        }
        return changed ? { ...previous, sprints, sprintErrors } : previous;
      });
    expire();
    const timer = setInterval(expire, 1000);
    return () => clearInterval(timer);
  }, []);
  const [buddyOpen, setBuddyOpen] = useState(false);
  const [buddyPrompt, setBuddyPrompt] = useState("");
  const [storageWarning, setStorageWarning] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem("eduroute-school-demo-v1", JSON.stringify(session));
    } catch {
      setStorageWarning(true);
    }
  }, [session]);
  const scores = useMemo(
    () =>
      calculateScores(
        session.answers,
        session.grade >= 9 && session.labCompleted.business,
      ),
    [session.answers, session.grade, session.labCompleted.business],
  );
  function update(patch: Partial<Session>) {
    setSession((previous) => ({ ...previous, ...patch }));
  }
  function askBuddy(prompt = "") {
    setBuddyPrompt(prompt);
    setBuddyOpen(true);
  }
  return {
    session,
    setSession,
    update,
    scores,
    buddyOpen,
    setBuddyOpen,
    buddyPrompt,
    askBuddy,
    storageWarning,
    reset: () => {
      setSession(initial);
      setBuddyOpen(false);
    },
  };
}
const SchoolContext = createContext<ReturnType<typeof useSession> | null>(null);
export function SchoolProvider({ children }: { children: ReactNode }) {
  const value = useSession();
  return (
    <SchoolContext.Provider value={value}>{children}</SchoolContext.Provider>
  );
}
export function useSchool() {
  const context = useContext(SchoolContext);
  if (!context) throw new Error("School provider required");
  return context;
}
