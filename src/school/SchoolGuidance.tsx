import { ProgressRing } from "./SchoolVisuals";
import { ArrowRight, Compass, FlaskConical } from "lucide-react";
import { Link } from "react-router-dom";
import { useSchool } from "./SchoolState";
/** Presentation-only navigation. Does not award progress or unlock gated content. */
export function focusSchoolSection(selector: string) {
  const target = document.querySelector<HTMLElement>(selector);
  if (!target) return;
  let parent: HTMLElement | null = target;
  while (parent) {
    if (parent instanceof HTMLDetailsElement) parent.open = true;
    parent = parent.parentElement;
  }
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
    block: "start",
  });
  const control = target.matches("button,input,select,textarea,a[href]")
    ? target
    : target.querySelector<HTMLElement>(
        "button:not(:disabled),input,select,a[href],summary",
      );
  if (!control && !target.hasAttribute("tabindex"))
    target.setAttribute("tabindex", "-1");
  (control || target).focus({ preventScroll: true });
}
export function YourNextStep() {
  const { session } = useSchool();
  const senior = session.grade >= 11;
  const done = session.answers.length >= 5;
  const step = senior
    ? session.sprints[session.stream]?.submittedAt
      ? 2
      : 1
    : done
      ? session.curiosityStars.length ||
        session.labCompleted.logic ||
        session.labCompleted.business
        ? 3
        : 2
      : 1;
  const action = senior
    ? step === 1
      ? "Open my sprint"
      : "Fix a weak spot"
    : done
      ? session.grade <= 8
        ? "Explore a curiosity zone"
        : "Compare two careers"
      : "Explore my scenarios";
  return (
    <section className="s-next-step" aria-label="Your Next Step">
      <span className="s-next-icon">
        <ProgressRing value={step} total={3} label="Suggested journey stage" />
      </span>
      <div>
        <span className="s-eyebrow">YOUR NEXT BEST STEP · {step}/3</span>
        <p>
          {senior
            ? step === 1
              ? "Try five questions. Find your starting point."
              : "Turn your last attempt into focused practice."
            : done
              ? "Follow your interests. Try something new."
              : "Make five choices. Discover your interest signals."}
        </p>
      </div>
      {senior && step === 2 ? (
        <Link className="s-button" to="/school/notebook">
          {action}
          <ArrowRight size={15} />
        </Link>
      ) : done && !senior ? (
        <Link
          className="s-button"
          to={session.grade <= 8 ? "/school/interests" : "/school/careers"}
        >
          {action}
          <ArrowRight size={15} />
        </Link>
      ) : (
        <button
          className="s-button"
          onClick={() =>
            focusSchoolSection(
              senior
                ? '[aria-label="10-minute daily exam sprint"]'
                : ".quiz-card",
            )
          }
        >
          {action}
          <ArrowRight size={15} />
        </button>
      )}
    </section>
  );
}
const guides: Record<
  string,
  { badge: string; title: string; action: string; target: string }
> = {
  dashboard: {
    badge: "TRY → NOTICE → GROW",
    title: "Your personal learning playground.",
    action: "Try the main activity",
    target: '.s-mini-lab, [aria-label="10-minute daily exam sprint"]',
  },
  interests: {
    badge: "FOLLOW YOUR CURIOSITY",
    title: "Six zones. A new spark in each.",
    action: "Try a curiosity task",
    target: ".s-curiosity-grid article button",
  },
  careers: {
    badge: "COMPARE THE EVERYDAY WORK",
    title: "Two paths. A clearer decision.",
    action: "Choose careers to compare",
    target: ".s-comparison-table select",
  },
  report: {
    badge: "INTERESTS, NOT LABELS",
    title: "See how your signals connect.",
    action: "Explore career options",
    target: "",
  },
  notebook: {
    badge: "MISTAKES → SMALL WINS",
    title: "Find the pattern. Fix the next gap.",
    action: "Start a focused fix",
    target: ".s-mastery-records article > button.s-button, .s-error button",
  },
  bridge: {
    badge: "PRACTISE → COMPARE → VERIFY",
    title: "Explore your next chapter safely.",
    action: "Adjust my shortlist",
    target:
      '.s-college-layout input, .s-bridge-grid input, input[type="range"]',
  },
  revision: {
    badge: "RECALL WITH CONFIDENCE",
    title: "One concept. One useful reminder.",
    action: "Choose my prep stream",
    target: 'select:not([aria-label="Switch school grade"])',
  },
  games: {
    badge: "STRETCH YOUR THINKING",
    title: "Small puzzles. Fresh perspectives.",
    action: "Try a Brain-Breaker",
    target: ".s-brain-breakers .s-choices button",
  },
  badges: {
    badge: "YOUR EFFORT, MADE VISIBLE",
    title: "A passport to keep exploring.",
    action: "View my passport",
    target: ".s-passport-section",
  },
  parallel: {
    badge: "MORE THAN ONE WAY FORWARD",
    title: "Find another path worth exploring.",
    action: "Explore a pathway",
    target: ".s-path",
  },
};
export function PagePurpose({ page }: { page: string }) {
  const { session } = useSchool();
  const guide = guides[page];
  const hasNotebookErrors =
    session.grade === 11
      ? session.mastery.records.some((e) => e.stream === session.stream)
      : session.sprintErrors.some(
          (e) =>
            e.stream === session.stream &&
            (e.resolvedAt === null || e.dueAt <= Date.now()),
        );
  if (!guide || page === "dashboard") return null;
  return (
    <div className="s-page-purpose">
      <div>
        <span className="s-eyebrow">
          <Compass size={13} />
          {guide.badge}
        </span>
        <h1>{guide.title}</h1>
      </div>
      {page === "notebook" && !hasNotebookErrors ? (
        <Link className="s-button" to="/school/dashboard">
          Start a practice sprint
          <ArrowRight size={16} />
        </Link>
      ) : page === "report" ? (
        <Link className="s-button" to="/school/careers">
          {guide.action}
          <ArrowRight size={16} />
        </Link>
      ) : (
        <button
          className="s-button"
          onClick={() => {
            const target =
              page === "notebook" && session.grade === 11
                ? ".s-mastery-records article > button.s-button"
                : guide.target;
            focusSchoolSection(target);
            if (page === "notebook")
              document.querySelector<HTMLButtonElement>(target)?.click();
          }}
        >
          {page === "notebook" && session.grade === 11
            ? "Fix my first weak spot"
            : guide.action}
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}
export function ActivityPurpose({
  title,
  action,
  selector,
}: {
  title: string;
  action: string;
  selector: string;
}) {
  return (
    <div className="s-activity-purpose">
      <span>
        <FlaskConical size={14} />
        {title}
      </span>
      <button
        type="button"
        className="s-text-button"
        onClick={() => focusSchoolSection(selector)}
      >
        {action}
        <ArrowRight size={13} />
      </button>
    </div>
  );
}
