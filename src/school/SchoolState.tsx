import {
  freshMastery,
  restoreMastery,
  type MasteryState,
} from "./masteryModel";
import {
  schoolStorageKey,
  activeProfile,
  ACTIVE_PROFILE,
} from "./journeyModel";
import {
  freshDiscovery,
  restoreDiscovery,
  transitionDiscovery,
  type DiscoveryGrade,
  type DiscoveryProgress,
} from "./discoveryProgress";
import { captureTime, logSprintErrors } from "./sprintModel";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type SetStateAction,
} from "react";
import { calculateScores, streams, type ErrorEntry, type Stream } from "./data";
import { restoreSprint, type Sprint, type SprintError } from "./sprintModel";
import { examQuestions } from "./examData";
type Session = DiscoveryProgress & {
  grade: number;
  mastery: MasteryState;
  sprints: Partial<Record<Stream, Sprint>>;
  sprintErrors: SprintError[];
  discoveryVersion: 2;
  discoveryGrade: DiscoveryGrade;
  gradeProgress: Partial<Record<DiscoveryGrade, DiscoveryProgress>>;
  stream: Stream;
  errors: ErrorEntry[];
  attempts: Record<string, number[]>;
  target: number;
  parent: Stream;
  budget: number[];
  debate: string;
  started: boolean;
  language: "en" | "hinglish";
};
const initial: Session = {
  grade: 10,
  mastery: freshMastery(),
  discoveryVersion: 2,
  discoveryGrade: 10,
  gradeProgress: {},
  ...freshDiscovery(),
  sprints: {},
  sprintErrors: [],
  stream: "Science",
  errors: [],
  attempts: {},
  target: 80,
  parent: "Science",
  budget: [4000, 3000, 3000],
  debate: "",
  started: false,
  language: "en",
};
function load(): Session {
  try {
    const raw = JSON.parse(localStorage.getItem(schoolStorageKey()) || "null");
    if (!raw || !Number.isInteger(raw.grade) || raw.grade < 6 || raw.grade > 12)
      return initial;
    const discoveryGrade =
      raw.grade <= 10
        ? (raw.grade as DiscoveryGrade)
        : [6, 7, 8, 9, 10].includes(raw.discoveryGrade)
          ? (raw.discoveryGrade as DiscoveryGrade)
          : 10;
    const gradeProgress =
      raw.discoveryVersion === 2
        ? Object.fromEntries(
            [6, 7, 8, 9, 10].flatMap((grade) =>
              raw.gradeProgress?.[grade]
                ? [[grade, restoreDiscovery(raw.gradeProgress[grade])]]
                : [],
            ),
          )
        : {};
    const active =
      raw.discoveryVersion === 2 ? restoreDiscovery(raw) : freshDiscovery();
    return {
      ...initial,
      grade: raw.grade,
      mastery: restoreMastery(raw.mastery),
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
      language: raw.language === "hinglish" ? "hinglish" : "en",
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
      ...active,
      discoveryVersion: 2,
      discoveryGrade,
      gradeProgress,
    };
  } catch {
    return initial;
  }
}
function useSession() {
  const [session, setRawSession] = useState<Session>(load);
  function setSession(action: SetStateAction<Session>) {
    setRawSession((previous) => {
      const next = typeof action === "function" ? action(previous) : action;
      if (next === previous || next.grade === previous.grade) return next;
      return transitionDiscovery(previous, next);
    });
  }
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
      localStorage.setItem(schoolStorageKey(), JSON.stringify(session));
    } catch {
      setStorageWarning(true);
    }
  }, [session]);
  const scores = useMemo(
    () =>
      calculateScores(
        session.answers,
        session.discoveryGrade >= 9 && session.labCompleted.business,
        session.discoveryGrade,
        session.curiosityStars,
      ),
    [
      session.answers,
      session.discoveryGrade,
      session.labCompleted.business,
      session.curiosityStars,
    ],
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
      try {
        Object.keys(localStorage)
          .filter((key) => key.startsWith("eduroute-school-"))
          .forEach((key) => localStorage.removeItem(key));
        if (activeProfile()) {
          localStorage.removeItem(ACTIVE_PROFILE);
          window.location.assign("/school");
          return;
        }
      } catch {
        /* In-memory demo reset still works without storage. */
      }
      window.dispatchEvent(new Event("school-journey"));
      // Keep the selected grade while clearing progress. Changing tiers during
      // reset can race a restricted route's redirect back to the landing page.
      setRawSession((previous) => ({
        ...initial,
        ...freshDiscovery(),
        grade: previous.grade,
        discoveryGrade:
          previous.grade <= 10 ? (previous.grade as DiscoveryGrade) : 10,
        gradeProgress: {},
      }));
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
