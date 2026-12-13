import { JuniorEffectsProvider } from "./JuniorEffects";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import {
  Link,
  useOutlet,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import { Bot, ShieldCheck } from "lucide-react";
import { SchoolProvider, useSchool } from "./SchoolState";
import { getGradeTier, tierConfig } from "./gradeTiers";
import SchoolNavbar from "./SchoolNavbar";
import BuddyAIChat from "./BuddyAIChat";
import "./school.css";
import "./school-design.css";
import "./school-tactile.css";
import "./school-workbench.css";
import "./school-kids.css";
import "./school-studio.css";
import "./school-creation.css";
import "./school-dock.css";
import "./school-stationery.css";
import "./school-topics.css";
import "./school-junior-soft.css";
import "./school-storyboard.css";
import "./school-junior-playful.css";
function SchoolShell() {
  const { session, update, askBuddy, buddyOpen, storageWarning, reset } =
    useSchool();
  const location = useLocation();
  const outlet = useOutlet();
  const reduceMotion = useReducedMotion();
  const [params, setParams] = useSearchParams();
  const gradeParam = params.get("class");
  useEffect(() => {
    if (!gradeParam) return;
    const grade = Number(gradeParam);
    if (Number.isInteger(grade) && grade >= 6 && grade <= 12)
      update({ grade, started: true });
    const next = new URLSearchParams(params);
    next.delete("class");
    setParams(next, { replace: true });
    // Grade query is consumed once when entering from the main site's School card.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gradeParam]);
  useEffect(() => {
    document.title = "EDUROUTE School | Discover your next chapter";
    return () => {
      document.title = "EDUROUTE";
    };
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <div
      data-grade={session.grade}
      data-stream={session.stream}
      className={`school-app school-${getGradeTier(session.grade)} ${session.grade >= 11 ? "school-focus" : "school-play"}`}
    >
      <a className="s-skip" href="#school-main">
        Skip to school content
      </a>
      <SchoolNavbar />
      <main id="school-main" className="s-main">
        <div className="s-context-line">
          <span>
            <i /> {tierConfig[getGradeTier(session.grade)].title.toUpperCase()}{" "}
            / CLASS {session.grade}
          </span>
          <span>YOUR JOURNEY, YOUR PACE.</span>
        </div>
        {storageWarning && (
          <p role="status" className="s-warning">
            Browser storage is unavailable. Your demo works, but progress will
            reset on refresh.
          </p>
        )}
        {!gradeParam && (
          <AnimatePresence key={session.grade} mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
      <footer className="s-footer">
        <Link to="/school" className="s-brand">
          EDUROUTE <span>School</span>
        </Link>
        <p>
          <ShieldCheck size={15} /> Exhibition prototype. Guidance, not
          diagnosis. College data is fictional.
        </p>
        <button
          onClick={() => {
            if (
              window.confirm(
                "Reset all school demo progress saved in this browser?",
              )
            )
              reset();
          }}
        >
          Reset demo data
        </button>
      </footer>
      <button className="s-buddy-launch" onClick={() => askBuddy()}>
        <Bot size={22} />
        <span>
          Ask Buddy
          <small>
            {session.grade >= 11 ? "EXAM STRATEGIST" : "SOCRATIC COACH"}
          </small>
        </span>
        <span className="s-buddy-dot" />
      </button>
      {buddyOpen && <BuddyAIChat key={session.grade >= 11 ? "exam" : "lab"} />}
    </div>
  );
}
export default function SchoolLayout() {
  return (
    <SchoolProvider>
      <JuniorEffectsProvider>
        <SchoolShell />
      </JuniorEffectsProvider>
    </SchoolProvider>
  );
}
