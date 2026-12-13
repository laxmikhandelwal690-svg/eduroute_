import { useJuniorEffects } from "./JuniorEffects";
import { StationeryPortal, useDeskEntrance } from "./JuniorStationery";
import { activityStreak } from "./dashboardModel";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  FlaskConical,
  Compass,
  Award,
  Gamepad2,
  NotebookPen,
  BookOpen,
  GraduationCap,
  Orbit,
  Flame,
  Sparkles,
} from "lucide-react";
import { useSchool } from "./SchoolState";
import { useJourney } from "./useJourney";
import { axes } from "./data";
import { examQuestions } from "./examData";
import { sprintSummary } from "./sprintModel";
import { AnimatedNumber, ProgressRing } from "./SchoolVisuals";
import ClassLivingWorld from "./ClassLivingWorld";
import { StudioArtwork } from "./StudioVisuals";

export default function SchoolDashboardHome() {
  const { session, scores } = useSchool();
  const { entries } = useJourney(session.grade);
  const reduced = useReducedMotion();
  const { enabled: effectsEnabled } = useJuniorEffects();
  const junior = session.grade <= 8,
    senior = session.grade >= 11;
  const hi = junior && session.language === "hinglish";
  const [pulse, setPulse] = useState(0);
  const desk = useRef<HTMLDivElement>(null);
  useDeskEntrance(desk, junior, reduced, session.grade);
  const say = (en: string, h: string) => (hi ? h : en);
  const sprintResults = Object.entries(session.sprints)
    .map(([stream, sprint]) => ({
      stream,
      result: sprintSummary(
        sprint,
        examQuestions[stream as keyof typeof examQuestions],
      ),
    }))
    .filter((s) => s.result.submitted);
  const done = senior
    ? sprintResults.length
    : session.answers.length +
      session.gamesSolved.length +
      session.curiosityStars.length +
      Number(session.labCompleted.logic) +
      Number(session.labCompleted.business) +
      Number(
        entries.some((e) => e.id === `creation-crystal:v1:${session.grade}`),
      );
  const evidence = done > 0;
  const top = senior
    ? sprintResults.sort((a, b) => b.result.accuracy - a.result.accuracy)[0]
        ?.stream
    : axes.reduce((a, b) => (scores[a] >= scores[b] ? a : b));
  const streak = activityStreak(
    entries.filter((e) => !e.selfReported).map((e) => e.at),
  );
  const portals = senior
    ? [
        {
          path: "lab",
          title: "Exam Command",
          text: "Five questions. One sharper next step.",
          Icon: FlaskConical,
        },
        {
          path: "notebook",
          title: "Weak-Spot Notebook",
          text: "Catch the pattern. Practise the fix.",
          Icon: NotebookPen,
        },
        {
          path: "revision",
          title: "Revision Vault",
          text: "Your concepts, distilled and ready.",
          Icon: BookOpen,
        },
        {
          path: "bridge",
          title: "College Bridge",
          text: "Explore fictional college matches, without calls.",
          Icon: GraduationCap,
        },
      ]
    : junior
      ? [
          {
            path: "lab",
            title: say("Concept-to-Creation", "Concept-to-Creation"),
            text: say(
              "Predict it. Build it. Make it work.",
              "Socho. Banao. Test karke dekho.",
            ),
            Icon: FlaskConical,
          },
          {
            path: "interests",
            title: say("Curiosity Zones", "Curiosity Zones"),
            text: say(
              "Six little doors to your next big idea.",
              "Chhe zones mein apna agla idea dhoondo.",
            ),
            Icon: Compass,
          },
          {
            path: "badges",
            title: say("Skill Passport", "Skill Passport"),
            text: say(
              "Collect the story of what you tried.",
              "Jo try kiya, uski story saath rakho.",
            ),
            Icon: Award,
          },
          {
            path: "games",
            title: say("Brain-Breaker Games", "Brain-Breaker Games"),
            text: say(
              "Tiny puzzles. Delightfully big thinking.",
              "Chhoti puzzles. Badi soch.",
            ),
            Icon: Gamepad2,
          },
        ]
      : [
          {
            path: "lab",
            title: "Skill Studio",
            text: "Test decisions in a live mini experiment.",
            Icon: FlaskConical,
          },
          {
            path: "report",
            title: "Stream Fit Report",
            text: "Bring your interests into the conversation.",
            Icon: Orbit,
          },
          {
            path: "careers",
            title: "Career Explorer",
            text: "Compare real work, not just job titles.",
            Icon: Compass,
          },
          {
            path: "games",
            title: "Brain-Breaker Games",
            text: "Stretch your thinking with a quick challenge.",
            Icon: Gamepad2,
          },
        ];
  return (
    <div ref={desk} className="s-dashboard-home">
      <div className="s-home-heading">
        <div>
          <span className="s-eyebrow">
            YOUR SPACE TO GROW / CLASS {session.grade}
          </span>
          <h1>
            {junior ? (
              <>
                {hi ? "Thodi " : "A little "}
                <mark className="s-marker">curiosity.</mark>
                {hi
                  ? " Dher saari possibilities."
                  : " A world of possibilities."}
              </>
            ) : (
              "A little curiosity. A world of possibilities."
            )}
          </h1>
        </div>
        <span className="s-home-class-label">
          CLASS {session.grade}
          <Sparkles size={16} />
        </span>
      </div>
      <motion.section
        className="s-companion-hero"
        aria-label="Your class companion stage"
        onHoverStart={() => setPulse(4)}
        onHoverEnd={() => setPulse(0)}
      >
        <div className="s-home-hero-copy">
          <span className="s-home-live-label">
            <i />
            {junior
              ? ["WONDER ECO-ISLAND", "KINETIC FOUNDRY", "FUTURE CITY COMMAND"][
                  session.grade - 6
                ]
              : senior
                ? "YOUR EXAM LAUNCHPAD"
                : "YOUR CAREER STUDIO"}
          </span>
          <h2>
            {junior ? (
              <>
                {hi ? "" : "Hey explorer, "}
                <mark className="s-marker s-marker-mint">
                  {["Sprout", "Spark", "Nova"][session.grade - 6]}
                </mark>
                {hi ? " ready hai. Tum bhi?" : " is ready."}
              </>
            ) : senior ? (
              "Small steps. Sharper thinking."
            ) : (
              "Your future has more than one direction."
            )}
          </h2>
          <p>
            {say(
              "Pick one adventure. Everything else can wait.",
              "Ek adventure chuno. Baaki baad mein.",
            )}
          </p>
          <div className="s-home-hero-progress">
            <ProgressRing
              value={done}
              total={Math.max(senior ? 3 : 16, done)}
              label="Recorded activities"
            />
            <span>
              <b>
                {done} {say("activities recorded", "activities recorded")}
              </b>
              <small>
                {say(
                  "Your pace. Your path. No rankings.",
                  "Tumhari speed. Tumhara raasta. Koi ranking nahi.",
                )}
              </small>
            </span>
          </div>
        </div>
        <div className="s-home-world">
          {junior && (
            <aside className="s-desk-pink-slip">
              <span>
                {["Sprout", "Spark", "Nova"][session.grade - 6]} says…
              </span>
              {say(
                "Try. Wonder. Try again. That’s how good ideas grow!",
                "Try karo. Socho. Phir try karo. Aise hi ideas badhte hain!",
              )}
            </aside>
          )}
          {junior ? (
            <ClassLivingWorld grade={session.grade} activityPulse={pulse} />
          ) : (
            <StudioArtwork senior={senior} />
          )}
          <span className="s-world-caption">
            {junior
              ? effectsEnabled && !reduced
                ? "FLOATING IDEAS · MOVE YOUR CURSOR"
                : "CALM VIEW · YOUR WORLD, AT YOUR PACE"
              : "FOCUS ON WHAT COMES NEXT"}
          </span>
        </div>
      </motion.section>
      <section className="s-home-stats" aria-label="Your activity overview">
        {[
          { label: "Activities Done", value: done, text: null, Icon: Award },
          {
            label: "Top Strength",
            value: 0,
            text: evidence && top ? top : "Still exploring",
            Icon: Sparkles,
          },
          { label: "Current Streak", value: streak, text: null, Icon: Flame },
        ].map(({ label, value, text, Icon }) => (
          <div className="s-home-stat" key={label}>
            <span className="s-home-stat-icon">
              <Icon size={19} />
            </span>
            <div>
              <small>{label}</small>
              <strong>
                {text || (
                  <>
                    <AnimatedNumber value={value} />
                    {label === "Current Streak" && <em> days</em>}
                  </>
                )}
              </strong>
              <span className="s-home-stat-note">
                {label === "Top Strength"
                  ? senior
                    ? "Highest submitted stream accuracy"
                    : "Illustrative interest signal"
                  : label === "Current Streak"
                    ? "Consecutive recorded activity days"
                    : "Saved scenarios, games and practice"}
              </span>
            </div>
            <ProgressRing
              value={text ? (evidence ? 1 : 0) : value}
              total={
                text ? 1 : Math.max(label === "Current Streak" ? 7 : 16, value)
              }
              label={label}
            />
          </div>
        ))}
      </section>
      <div className="s-home-section-title">
        <h2>{say("Where will you go today?", "Aaj kahan explore karoge?")}</h2>
        <span>4 {say("ways to explore", "explore karne ke raaste")}</span>
      </div>
      <div className="s-feature-portals">
        {portals.map(({ path, title, text, Icon }, i) => (
          <StationeryPortal key={path} junior={junior} reduced={reduced}>
            <motion.article
              className={`s-feature-portal s-portal-tone-${i}`}
              whileHover={reduced ? {} : { y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <span className="s-feature-portal-number">0{i + 1}</span>
              <div className="s-portal-squircle">
                <Icon size={32} strokeWidth={1.6} />
              </div>
              {junior && (
                <span className="s-desk-margin-tag">
                  {say(
                    [
                      "Build & test",
                      "No exams!",
                      "Made by you",
                      "A little brain stretch",
                    ][i],
                    [
                      "Banao aur test karo",
                      "Koi exam nahi!",
                      "Tumhari apni story",
                      "Thodi dimaagi kasrat",
                    ][i],
                  )}
                </span>
              )}
              <h3>
                {junior
                  ? path === "lab"
                    ? "Skill Lab"
                    : path === "games"
                      ? "Daily Brain-Breaker"
                      : title
                  : title}
              </h3>
              <p>{text}</p>
              <motion.div
                whileHover={reduced ? {} : { scale: 1.02 }}
                whileTap={reduced ? {} : { scale: 0.98 }}
              >
                <Link
                  to={`/school/${path}`}
                  className="s-portal-explore"
                  aria-label={`Explore ${title}`}
                >
                  {junior ? say("Open", "Kholo") : "Explore"}
                  <ArrowUpRight size={17} />
                </Link>
              </motion.div>
            </motion.article>
          </StationeryPortal>
        ))}
      </div>
      <div className="s-home-bottom-links">
        <Link to={junior ? "/school/badges" : "/school/portfolio"}>
          {junior
            ? say("Open Skill Passport", "Skill Passport kholo")
            : say("Open Project Portfolio", "Project Portfolio kholo")}{" "}
          <ArrowUpRight size={14} />
        </Link>
        {session.grade <= 10 ? (
          <Link to="/school/practice">
            {say(
              "More practice & original activities",
              "Aur practice aur original activities",
            )}{" "}
            <ArrowUpRight size={14} />
          </Link>
        ) : (
          <Link to="/school/parallel">
            Explore parallel paths <ArrowUpRight size={14} />
          </Link>
        )}
      </div>
    </div>
  );
}
