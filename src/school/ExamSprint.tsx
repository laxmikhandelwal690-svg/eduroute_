import { useJourney } from "./useJourney";
import { useEffect, useState } from "react";
import { Clock3, Play, RotateCcw } from "lucide-react";
import { useSchool } from "./SchoolState";
import { examQuestions } from "./examData";
import {
  captureTime,
  createSprint,
  logSprintErrors,
  sprintSummary,
} from "./sprintModel";
export default function ExamSprint() {
  const { session, setSession } = useSchool();
  const { entries, add } = useJourney(session.grade);
  const stream = session.stream;
  const sprint = session.sprints[stream];
  const questions = examQuestions[stream];
  const [now, setNow] = useState(Date.now());
  const active = !!sprint && sprint.submittedAt === null;
  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [active, stream]);
  function finish(at: number) {
    setSession((previous) => {
      const current = previous.sprints[stream];
      if (!current || current.submittedAt !== null) return previous;
      const timed = captureTime(current, at);
      const submitted = {
        ...timed,
        submittedAt: Math.min(at, current.deadline),
      };
      return {
        ...previous,
        sprints: { ...previous.sprints, [stream]: submitted },
        sprintErrors: logSprintErrors(
          submitted,
          examQuestions[stream],
          previous.sprintErrors,
          at,
        ),
      };
    });
  }
  useEffect(() => {
    if (active && now >= sprint.deadline) finish(now);
  }, [active, now, sprint?.deadline]);
  function start() {
    const time = Date.now();
    setNow(time);
    setSession((p) => ({
      ...p,
      sprints: { ...p.sprints, [stream]: createSprint(stream, time) },
    }));
  }
  function move(index: number) {
    const time = Date.now();
    if (sprint && time >= sprint.deadline) {
      finish(time);
      return;
    }
    setSession((p) => {
      const current = p.sprints[stream];
      if (!current || current.submittedAt !== null) return p;
      return {
        ...p,
        sprints: {
          ...p.sprints,
          [stream]: { ...captureTime(current, time), current: index },
        },
      };
    });
  }
  const result = sprintSummary(sprint, questions);
  const remaining = sprint
    ? Math.max(
        0,
        Math.ceil((sprint.deadline - (sprint.submittedAt ?? now)) / 1000),
      )
    : 600;
  return (
    <section className="s-card" aria-label="10-minute daily exam sprint">
      <div className="s-between">
        <span className="s-eyebrow">10-MINUTE DAILY EXAM SPRINT</span>
        <span className="s-chip">
          <Clock3 size={14} />
          {result.submitted ? "LEFT AT SUBMISSION · " : ""}
          {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
        </span>
      </div>
      {!sprint && (
        <>
          {" "}
          <button className="s-button" onClick={start}>
            <Play size={16} />
            Start 10-Minute Sprint
          </button>
        </>
      )}
      <p className="s-sprint-subtitle">
        Five foundation questions. A practice snapshot, not a prediction.
      </p>
      <details className="s-context-help">
        <summary>Timing & question guidance</summary>{" "}
        <p className="s-small">
          5 original exam-style foundation questions, not official PYQs. Science
          mixes JEE/NEET foundations. UPSC is a post-graduation route. Speed
          targets are illustrative practice goals—not measured topper averages.
        </p>
      </details>
      {!sprint ? (
        <>
          <span className="s-eyebrow">LIVE DIAGNOSTIC / QUESTION 01</span>
          <h3>{questions[0].prompt}</h3>
          <p className="s-small">
            Choose an answer to start your timed sprint. No time is charged
            before your first interaction.
          </p>
          <div className="s-choices s-live-options">
            {questions[0].options.map((option, index) => (
              <button
                key={option}
                onClick={() => {
                  const time = Date.now();
                  setNow(time);
                  setSession((p) => {
                    const next = createSprint(stream, time);
                    next.answers[0] = index;
                    return { ...p, sprints: { ...p.sprints, [stream]: next } };
                  });
                }}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {option}
              </button>
            ))}
          </div>
          <details className="s-context-help">
            <summary>Your timer keeps running across tabs</summary>{" "}
            <p>
              Your clock starts on click and continues across tabs, navigation,
              and reloads. Questions can be skipped and revisited before
              submission.
            </p>
          </details>
        </>
      ) : result.submitted ? (
        <>
          <h3>
            {result.correct}/5 correct · {result.accuracy}% accuracy
          </h3>
          <p>
            {result.slow} answer{result.slow === 1 ? "" : "s"} exceeded the
            practice target. Wrong, skipped, and slow answers are in your
            notebook.
          </p>
          <button
            className="s-button secondary"
            onClick={() => {
              if (
                window.confirm(
                  "Start a fresh sprint? Your latest result will be replaced; error-review history stays.",
                )
              )
                start();
            }}
          >
            <RotateCcw size={16} />
            New Practice Sprint
          </button>
          <div className="s-stack s-workspace-section">
            {questions.map((q, i) => (
              <details className="s-solution s-card" key={q.id}>
                <summary>
                  Q{i + 1} ·{" "}
                  {sprint.answers[i] === q.correct ? "Correct" : "Review"} ·{" "}
                  {Math.round(sprint.spentMs[i] / 1000)}s vs. {q.target}s target
                </summary>
                <p>{q.prompt}</p>
                <p>
                  Your answer:{" "}
                  {sprint.answers[i] === null
                    ? "Skipped"
                    : q.options[sprint.answers[i]!]}
                  . Correct: {q.options[q.correct]}.
                </p>
                <button
                  className="s-button secondary"
                  disabled={entries.some(
                    (e) =>
                      e.questionId === q.id &&
                      e.guessed &&
                      e.at >= sprint.startedAt,
                  )}
                  onClick={() =>
                    add({
                      kind: "practice",
                      questionId: q.id,
                      selectedAnswer: sprint.answers[i],
                      elapsedMs: sprint.spentMs[i],
                      correct: sprint.answers[i] === q.correct,
                      guessed: true,
                      title: `Sprint confidence: ${q.concept}`,
                      detail:
                        "Student marked this answer as guessed / not confident. Revisit in the adaptive revision queue.",
                      selfReported: true,
                    })
                  }
                >
                  Guessed / review this again
                </button>
                <b>{q.rule}</b>
                <ol>
                  {q.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="s-exam-trap">Common trap: {q.trap}</p>
              </details>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="s-tabs" aria-label="Sprint questions">
            {questions.map((q, i) => (
              <button
                key={q.id}
                aria-pressed={sprint.current === i}
                onClick={() => move(i)}
              >
                Q{i + 1}
                {sprint.answers[i] !== null ? " ✓" : ""}
              </button>
            ))}
          </div>
          <span className="s-chip">
            {questions[sprint.current].exam} · target{" "}
            {questions[sprint.current].target}s
          </span>
          <h3>{questions[sprint.current].prompt}</h3>
          <p className="s-small">
            Time on question:{" "}
            {Math.round(
              (sprint.spentMs[sprint.current] +
                Math.max(
                  0,
                  Math.min(now, sprint.deadline) - sprint.questionStartedAt,
                )) /
                1000,
            )}
            s
          </p>
          <div className="s-choices">
            {questions[sprint.current].options.map((option, index) => (
              <button
                key={option}
                aria-pressed={sprint.answers[sprint.current] === index}
                onClick={() => {
                  if (Date.now() >= sprint.deadline) {
                    finish(Date.now());
                    return;
                  }
                  setSession((p) => {
                    const current = p.sprints[stream];
                    if (!current || current.submittedAt !== null) return p;
                    const answers = [...current.answers];
                    answers[current.current] = index;
                    return {
                      ...p,
                      sprints: {
                        ...p.sprints,
                        [stream]: { ...current, answers },
                      },
                    };
                  });
                }}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {option}
              </button>
            ))}
          </div>
          <div className="s-actions">
            <button
              className="s-button secondary"
              disabled={sprint.current === 0}
              onClick={() => move(sprint.current - 1)}
            >
              Previous question
            </button>
            {sprint.current < 4 && (
              <button
                className="s-button secondary"
                onClick={() => move(sprint.current + 1)}
              >
                Next question
              </button>
            )}
            <button className="s-button" onClick={() => finish(Date.now())}>
              Submit Sprint
            </button>
          </div>
          <p className="s-small">
            Unanswered questions count as incorrect. Results and explanations
            appear after submission.
          </p>
        </>
      )}
    </section>
  );
}
