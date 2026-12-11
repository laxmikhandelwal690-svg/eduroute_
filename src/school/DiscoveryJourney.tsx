import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSchool } from "./SchoolState";
import { useJourney } from "./useJourney";
import { curiosityZones } from "./curiosityData";
import { axes } from "./data";
export default function DiscoveryJourney() {
  const { session, scores } = useSchool();
  const { entries, add, warning } = useJourney(session.grade);
  const [reflection, setReflection] = useState("");
  const [disagree, setDisagree] = useState("");
  const [project, setProject] = useState("");
  useEffect(() => {
    if (session.grade >= 11) return;
    const milestones = [
      ...session.answers.map((_, i) => `Scenario ${i + 1} explored`),
      ...session.gamesSolved.map((i) => `Brain-Breaker ${i + 1} solved`),
      ...session.curiosityStars.map(
        (i) => `Curiosity Star: ${curiosityZones[i]?.name || "zone"}`,
      ),
      ...(session.labCompleted.logic ? ["Class logic lab completed"] : []),
      ...(session.labCompleted.business ? ["Stall experiment tested"] : []),
    ];
    for (const title of milestones) {
      if (!entries.some((e) => e.title === title))
        add(
          {
            kind: "experiment",
            title,
            detail:
              "Activity milestone recorded when opening the dashboard. This records participation, not aptitude.",
          },
          `milestone:${title}`,
        );
    }
  }, [
    session.grade,
    session.answers.length,
    session.gamesSolved.length,
    session.curiosityStars.length,
    session.labCompleted.logic,
    session.labCompleted.business,
  ]);
  const junior = session.grade <= 8;
  const hi = junior && session.language === "hinglish";
  const least = [...axes].sort((a, b) => scores[a] - scores[b])[0];
  return (
    <section className="s-card s-journey" aria-label="My Discovery Journey">
      <span className="s-eyebrow">
        {hi ? "MERI DISCOVERY JOURNEY" : "MY DISCOVERY JOURNEY"} · CLASS{" "}
        {session.grade}
      </span>
      <h2>
        {hi
          ? "Kya try kiya? Kya seekha?"
          : "Small discoveries. A growing story."}
      </h2>
      <p>
        Private on this device. Activities show what you tried—not a validated
        aptitude score. No public sharing.
      </p>
      <div className="s-two">
        <div>
          <h3>{hi ? "Ab tak ke signals" : "Observed activity evidence"}</h3>
          {session.grade >= 11 ? (
            <ul>
              <li>
                {
                  Object.values(session.sprints).filter(
                    (s) => s?.submittedAt != null,
                  ).length
                }{" "}
                submitted sprint results (shared senior preparation).
              </li>
              <li>{session.sprintErrors.length} recorded review items.</li>
              <li>
                {entries.filter((e) => e.kind === "practice").length} practice /
                confidence records for Class {session.grade}.
              </li>
            </ul>
          ) : (
            <ul>
              <li>{session.answers.length}/5 class scenarios explored.</li>
              <li>{session.gamesSolved.length} Brain-Breakers solved.</li>
              {junior && (
                <li>
                  {session.curiosityStars.length}/6 Curiosity Stars:{" "}
                  {session.curiosityStars
                    .map((i) => curiosityZones[i]?.name)
                    .join(", ") || "none yet"}
                  .
                </li>
              )}
              <li>
                {session.labCompleted.logic
                  ? "Logic lab tests passed."
                  : session.labCompleted.business
                    ? "Stall model tested."
                    : "Your class lab is not completed yet."}
              </li>
            </ul>
          )}
          <h3>Not explored yet / try next</h3>
          <p>
            {session.grade >= 11
              ? "Use your due reviews and confidence records to choose the next concept. No quiz or radar score is needed to start."
              : junior && session.curiosityStars.length < 6
                ? `Try ${curiosityZones.find((_, i) => !session.curiosityStars.includes(i))?.[hi ? "hiName" : "name"]}: a different way to explore.`
                : `${least} is currently a lower recorded signal—not a weakness. Try a new activity before drawing conclusions.`}
          </p>
          <Link
            className="s-button secondary"
            to={
              junior
                ? "/school/interests"
                : session.grade <= 10
                  ? "/school/careers"
                  : "/school/revision"
            }
          >
            {junior
              ? "Explore another zone"
              : session.grade <= 10
                ? "Try a career task"
                : "Open revision practice"}
          </Link>
          <label className="s-field">
            This doesn’t feel like me
            <textarea
              maxLength={500}
              value={disagree}
              onChange={(e) => setDisagree(e.target.value)}
              placeholder="What would you prefer to explore?"
            />
          </label>
          <button
            className="s-button secondary"
            disabled={!disagree.trim()}
            onClick={() => {
              add({
                kind: "preference",
                title: "My preference",
                detail: disagree.trim(),
                selfReported: true,
              });
              setDisagree("");
            }}
          >
            Save my preference
          </button>
          {entries
            .filter((e) => e.kind === "preference")
            .slice(-1)
            .map((e) => (
              <p key={e.id}>
                Your latest preference: {e.detail}. This is saved alongside—not
                used to overwrite—activity evidence. Choose your next activity
                above.
              </p>
            ))}
        </div>
        <div>
          <label className="s-field">
            {hi ? "Kya surprising tha?" : "What surprised you?"}
            <textarea
              maxLength={1000}
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="What did you change, and what would you try next?"
            />
          </label>
          <button
            className="s-button"
            disabled={!reflection.trim()}
            onClick={() => {
              add({
                kind: "reflection",
                title: "What surprised me",
                detail: reflection.trim(),
                selfReported: true,
              });
              setReflection("");
            }}
          >
            Save reflection
          </button>
          <label className="s-field">
            Project / build takeaway
            <textarea
              maxLength={1000}
              value={project}
              onChange={(e) => setProject(e.target.value)}
              placeholder="Describe a build you made, what you tested, and what improved. Avoid personal information."
            />
          </label>
          <button
            className="s-button secondary"
            disabled={!project.trim()}
            onClick={() => {
              add({
                kind: "reflection",
                title: "My project / build",
                detail: project.trim(),
                selfReported: true,
              });
              setProject("");
            }}
          >
            Add to portfolio
          </button>
        </div>
      </div>
      {warning && <p role="status">{warning}</p>}
      <details>
        <summary>
          Journey timeline & printable project portfolio ({entries.length}{" "}
          entries)
        </summary>
        <p>
          Activity evidence and student self-reports are labelled separately.
          Repeated practice and experiments are not additional aptitude points.
        </p>
        <button
          className="s-button secondary s-no-print"
          onClick={() => {
            document.body.classList.add("school-print-portfolio");
            window.addEventListener(
              "afterprint",
              () => document.body.classList.remove("school-print-portfolio"),
              { once: true },
            );
            window.print();
          }}
        >
          Print portfolio / Save as PDF
        </button>
        <div className="s-portfolio">
          <h3>Class {session.grade} · My portfolio</h3>
          <p>
            {session.grade >= 11
              ? `${entries.filter((e) => e.kind === "practice").length} class practice / confidence records. Shared senior sprint results are available in the Exam Command.`
              : `Current activity evidence: ${session.answers.length} scenarios, ${session.gamesSolved.length} puzzles, ${session.curiosityStars.length} stars.`}{" "}
            This is not a qualification.
          </p>
          {!entries.length && (
            <p>No entries yet. Try an experiment or write a reflection.</p>
          )}
          {[...entries].reverse().map((e) => (
            <article className="s-rule-card" key={e.id}>
              <small>
                {new Date(e.at).toLocaleDateString()} ·{" "}
                {e.selfReported ? "STUDENT SELF-REPORT" : "RECORDED ACTIVITY"}
              </small>
              <h4>{e.title}</h4>
              <p className="s-preserve-lines">{e.detail}</p>
            </article>
          ))}
        </div>
      </details>
    </section>
  );
}
