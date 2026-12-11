import WeakSpotMastery from "./WeakSpotMastery";
import { diagnostic } from "./data";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Wrench } from "lucide-react";
import { examQuestions } from "./examData";
import { isOpenError, reviewSprintError } from "./sprintModel";
import { useSchool } from "./SchoolState";
import StreamSelector from "./StreamSelector";
export default function ErrorNotebook() {
  const { session } = useSchool();
  return session.grade === 11 ? <WeakSpotMastery /> : <LegacyErrorNotebook />;
}
function LegacyErrorNotebook() {
  const { session, setSession } = useSchool();
  const [active, setActive] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [now, setNow] = useState(Date.now());
  const started = useRef(0);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    setActive(null);
    setFeedback("");
  }, [session.stream]);
  const errors = session.sprintErrors.filter(
    (e) => e.stream === session.stream,
  );
  const open = errors.filter((e) => isOpenError(e, now));
  return (
    <section className="s-card">
      <div className="s-between">
        <span className="s-eyebrow">AUTO-ERROR NOTEBOOK</span>
        <span className="s-chip">
          {open.length} OPEN · {errors.length - open.length} PRACTISED
        </span>
      </div>
      <h3>Your weak-spot bucket.</h3>
      <StreamSelector />
      <p>
        Wrong, skipped, and above-target answers arrive automatically. Tags
        describe practice focus, not a diagnosis. A correct similar-question
        retry clears the active bucket and schedules review after 1, 3, then 7
        days. Time-trap retries must also meet the target.
      </p>
      {!errors.length && (
        <div className="s-empty">
          <CheckCircle2 />
          <p>
            No errors recorded for this stream yet. Submit a sprint to identify
            your next improvement; no errors is not evidence of mastery before
            practice.
          </p>
        </div>
      )}
      {errors.map((error) => {
        const q = examQuestions[error.stream].find(
          (q) => q.id === error.questionId,
        );
        if (!q) return null;
        const due = isOpenError(error, now);
        return (
          <article className="s-error" key={error.id}>
            <div className="s-between">
              <h4>{q.concept}</h4>
              <span className={`s-chip ${!due ? "green" : ""}`}>
                {due ? error.tag : "Practised ✓"}
              </span>
            </div>
            <p>
              {error.wrong ? "Incorrect or skipped. " : ""}
              {error.slow ? "Above the speed target. " : ""}
              {Math.round(error.elapsedMs / 1000)}s vs. {q.target}s target.
            </p>
            <div className="s-rule-card">
              <b>Formula / rule</b>
              <p>{q.rule}</p>
            </div>
            <p className="s-small">
              Review stage {error.stage}/3 ·{" "}
              {due
                ? "Due now"
                : `Next review: ${new Date(error.dueAt).toLocaleString()}`}
            </p>
            {due && active !== error.id && (
              <button
                className="s-text-button"
                onClick={() => {
                  setActive(error.id);
                  started.current = Date.now();
                  setFeedback("");
                }}
              >
                <Wrench size={14} />
                Retry Similar Question
              </button>
            )}
            {due && active === error.id && (
              <div className="s-drill">
                <b>{q.retry.prompt}</b>
                <span className="s-small">
                  Retry time:{" "}
                  {Math.max(0, Math.round((now - started.current) / 1000))}s ·
                  target {q.target}s
                </span>
                {q.retry.options.map((option, i) => (
                  <button
                    className="s-button secondary"
                    key={option}
                    onClick={() => {
                      const at = Date.now();
                      const result = reviewSprintError(
                        error,
                        i === q.retry.correct,
                        at,
                        at - started.current,
                        q.target,
                      );
                      setSession((previous) => ({
                        ...previous,
                        sprintErrors: previous.sprintErrors.map((e) =>
                          e.id === error.id ? result : e,
                        ),
                      }));
                      setActive(null);
                      setNow(at);
                      setFeedback(
                        `${result.resolvedAt !== null ? "Practised! Removed from the active bucket; a spaced review is scheduled." : "Not yet mastered. Try again using the rule card."} ${q.retry.steps.join(" ")}`,
                      );
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </article>
        );
      })}
      {session.errors.some((entry) => entry.stream === session.stream) && (
        <details className="s-signal-breakdown">
          <summary>Earlier 3-question diagnostic history</summary>
          <p className="s-small">
            Retained for reference. New timed sprints use the spaced-review
            notebook above.
          </p>
          {session.errors
            .filter((entry) => entry.stream === session.stream)
            .map((entry) => (
              <p key={entry.id}>
                {diagnostic[entry.stream][entry.question].concept}:{" "}
                {entry.fixed ? "Previously practised" : "Previously flagged"}
              </p>
            ))}
        </details>
      )}
      <p role="status" className="s-small">
        {feedback}
      </p>
    </section>
  );
}
