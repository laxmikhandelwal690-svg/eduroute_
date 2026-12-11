import { useEffect, useState } from "react";
import { ArrowRight, FileText, RotateCcw } from "lucide-react";
import { diagnostic, streams, type Stream } from "./data";
import { useSchool } from "./SchoolState";
import { SectionHeading } from "./SchoolUI";
import ErrorNotebook from "./ErrorNotebook";
const revision = {
  Science: [
    "Motion: s = vt at constant speed; F = ma.",
    "Calculus: d(xⁿ)/dx = nxⁿ⁻¹.",
    "Biology: mitochondria → aerobic ATP production.",
    "Chemistry: moles n = mass / molar mass.",
  ],
  Commerce: [
    "Profit = revenue − expenses.",
    "Assets = liabilities + equity.",
    "Percentage = part / whole × 100.",
    "Simple interest = principal × rate × time / 100.",
  ],
  Humanities: [
    "Separate a claim, evidence, and assumption.",
    "Read the legal principle before the facts.",
    "Percentage = part / whole × 100.",
    "UPSC CSE requires graduation; build foundations now.",
  ],
};
const parallel = {
  Science: [
    "Computational biology",
    "Industrial design",
    "Climate data science",
  ],
  Commerce: [
    "FinTech product design",
    "Business analytics",
    "Social entrepreneurship",
  ],
  Humanities: ["Legal technology", "Public policy research", "Data journalism"],
};
export default function LaunchpadDashboard() {
  const { session, setSession, update, askBuddy } = useSchool();
  const questions = diagnostic[session.stream];
  const answers = session.attempts[session.stream] || [];
  const index = answers.length;
  const [remaining, setRemaining] = useState(20);
  useEffect(() => {
    setRemaining(20);
  }, [session.stream, index]);
  useEffect(() => {
    if (index !== 2) return;
    const timer = window.setInterval(
      () => setRemaining((value) => Math.max(0, value - 1)),
      1000,
    );
    return () => clearInterval(timer);
  }, [index, session.stream]);
  function answer(choice: number) {
    setSession((previous) => {
      const old = previous.attempts[previous.stream] || [];
      if (old.length >= 3) return previous;
      const q = diagnostic[previous.stream][old.length],
        id = `${previous.stream}-${old.length}`;
      return {
        ...previous,
        attempts: { ...previous.attempts, [previous.stream]: [...old, choice] },
        errors:
          choice === q.correct
            ? previous.errors
            : previous.errors.some((entry) => entry.id === id)
              ? previous.errors.map((entry) =>
                  entry.id === id ? { ...entry, fixed: false } : entry,
                )
              : [
                  ...previous.errors,
                  {
                    id,
                    stream: previous.stream,
                    question: old.length,
                    fixed: false,
                  },
                ],
      };
    });
  }
  return (
    <>
      <SectionHeading
        eyebrow="CLASS 11–12 / THE EXAM LAUNCHPAD"
        title="Less noise. More next steps."
        text="A focused command centre for your stream. One small diagnostic, one clear improvement."
      />
      <div className="s-tabs" role="group" aria-label="Choose academic stream">
        {streams.map((stream) => (
          <button
            key={stream}
            aria-pressed={session.stream === stream}
            onClick={() => update({ stream: stream as Stream })}
          >
            {stream}
            <small>
              {stream === "Science"
                ? "JEE / NEET"
                : stream === "Commerce"
                  ? "CA / CUET"
                  : "CLAT / UPSC foundations"}
            </small>
          </button>
        ))}
      </div>
      <div className="s-two s-align-start">
        <div className="s-stack">
          <section className="s-card">
            <div className="s-between">
              <span className="s-eyebrow">
                3-QUESTION DIAGNOSTIC · {session.stream}
              </span>
              <span className="s-chip">{Math.min(index + 1, 3)} / 3</span>
            </div>
            {index < 3 ? (
              <>
                <h3>{questions[index].q}</h3>
                {index === 2 && (
                  <p className="s-small" aria-live="off">
                    Practice timer: {remaining}s{" "}
                    {remaining === 0
                      ? "· Time is up; you may still answer."
                      : ""}
                  </p>
                )}
                <div className="s-choices">
                  {questions[index].options.map((option, i) => (
                    <button key={option} onClick={() => answer(i)}>
                      <span>{String.fromCharCode(65 + i)}</span>
                      {option}
                      <ArrowRight size={16} />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3>
                  {answers.filter((a, i) => a === questions[i].correct).length}
                  /3 · Your next move is clear.
                </h3>
                <p>
                  Review explanations in your notebook. A three-question sample
                  is not an exam-score prediction.
                </p>
                <button
                  className="s-button secondary"
                  onClick={() =>
                    update({
                      attempts: { ...session.attempts, [session.stream]: [] },
                    })
                  }
                >
                  <RotateCcw size={16} /> Retry diagnostic
                </button>
              </>
            )}
          </section>
          <section className="s-card s-revision">
            <span className="s-eyebrow">
              <FileText size={14} /> 1-PAGE RAPID REVISION · SAMPLE
            </span>
            <h3>{session.stream} essentials</h3>
            {revision[session.stream].map((line, i) => (
              <p key={line}>
                <b>0{i + 1}</b> {line}
              </p>
            ))}
            <button
              className="s-text-button"
              onClick={() =>
                askBuddy(
                  `Explain a ${session.stream} exam shortcut and a common error.`,
                )
              }
            >
              Explain with Buddy →
            </button>
          </section>
        </div>
        <div className="s-stack">
          <ErrorNotebook />
        </div>
      </div>
    </>
  );
}

export function ParallelCareers() {
  const { session, askBuddy } = useSchool();
  return (
    <section className="s-card">
      <span className="s-eyebrow">BEYOND THE EXAM</span>
      <h3>One exam is not your whole future.</h3>
      {parallel[session.stream].map((path) => (
        <button
          className="s-path"
          key={path}
          onClick={() => askBuddy(`How can I explore ${path} after Class 12?`)}
        >
          {path}
          <ArrowRight size={16} />
        </button>
      ))}
    </section>
  );
}
