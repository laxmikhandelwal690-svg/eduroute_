import { useEffect, useState } from "react";
import { useSchool } from "./SchoolState";
import { useJourney } from "./useJourney";
import { revisionQueue } from "./journeyModel";
import { examQuestions } from "./examData";
export default function AdaptiveRevision() {
  const { session } = useSchool();
  const { entries, add, warning } = useJourney(session.grade);
  const questions = examQuestions[session.stream];
  const [queue, setQueue] = useState<string[]>([]);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [guessed, setGuessed] = useState(false);
  const [started, setStarted] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    setQueue([]);
    setCurrent(0);
    setStarted(0);
    setFeedback("");
  }, [session.stream]);
  const q = questions.find((q) => q.id === queue[current]);
  const done = started > 0 && (!q || now - started >= 600000);
  function begin() {
    setQueue(
      revisionQueue(
        questions,
        session.sprintErrors.filter((e) => e.stream === session.stream),
        entries,
        Date.now(),
      ).map((q) => q.id),
    );
    setCurrent(0);
    setAnswer(null);
    setFeedback("");
    setStarted(Date.now());
    setNow(Date.now());
  }
  return (
    <section className="s-card">
      <span className="s-eyebrow">ADAPTIVE REVISION · 10 MINUTES</span>
      <h3>A small queue for today.</h3>
      <p>
        Up to three due weak spots or wrong/guessed answers, plus one unseen
        question. Uses your current stream. This small original question bank is
        not a full syllabus. Queue practice is separate from scheduled Notebook
        retries.
      </p>
      {!started && (
        <button className="s-button" onClick={begin}>
          Build my practice queue
        </button>
      )}
      {started > 0 && (
        <p role="timer">
          Time remaining:{" "}
          {Math.max(0, Math.ceil((600000 - (now - started)) / 1000))} seconds
        </p>
      )}
      {q && !done && (
        <>
          <p>
            Question {current + 1}/{queue.length} · {q.concept}
          </p>
          <h4>{q.prompt}</h4>
          <fieldset disabled={!!feedback}>
            <legend>Choose an answer</legend>
            {q.options.map((o, i) => (
              <label className="s-block" key={o}>
                <input
                  type="radio"
                  name="daily-answer"
                  checked={answer === i}
                  onChange={() => setAnswer(i)}
                />
                {o}
              </label>
            ))}
            <label className="s-block">
              <input
                type="checkbox"
                checked={guessed}
                onChange={(e) => setGuessed(e.target.checked)}
              />{" "}
              Guessed / not confident—even if correct
            </label>
          </fieldset>
          {!feedback ? (
            <button
              className="s-button"
              disabled={answer === null}
              onClick={() => {
                if (Date.now() - started >= 600000) {
                  setNow(Date.now());
                  return;
                }
                add({
                  kind: "practice",
                  questionId: q.id,
                  correct: answer === q.correct,
                  guessed,
                  title: `Practice: ${q.concept}`,
                  detail: `${answer === q.correct ? "Correct" : "Needs review"}${guessed ? " · guessed: review again" : ""}. ${q.rule}`,
                });
                setFeedback(
                  `${answer === q.correct ? "Correct." : "Review this concept."} ${q.steps.join(" ")} Trap: ${q.trap}`,
                );
              }}
            >
              Check reasoning
            </button>
          ) : (
            <>
              <p role="status">{feedback}</p>
              <button
                className="s-button secondary"
                onClick={() => {
                  setCurrent(current + 1);
                  setAnswer(null);
                  setGuessed(false);
                  setFeedback("");
                }}
              >
                Next practice item
              </button>
            </>
          )}
        </>
      )}
      {done && (
        <>
          <p role="status">
            {queue.length
              ? "Session finished. Review your topic history below."
              : "No due or unseen items in this small bank. Use the Revision Vault or a scheduled Notebook retry."}
          </p>
          <button className="s-button secondary" onClick={begin}>
            Build another queue
          </button>
        </>
      )}
      <details>
        <summary>Topic improvement & recurring misconceptions</summary>
        {questions.map((q) => {
          const attempts = entries.filter(
            (e) => e.kind === "practice" && e.questionId === q.id,
          );
          const first = attempts[0],
            last = attempts.at(-1);
          return (
            <article key={q.id} className="s-rule-card">
              <b>{q.concept}</b>
              <p>
                {attempts.length
                  ? `${attempts.length} recorded attempts · first: ${first.correct ? "correct" : "review needed"} · latest: ${last?.correct ? "correct" : "review needed"}${last?.guessed ? " (guessed)" : ""}`
                  : "Not practised in this queue yet."}
              </p>
              {attempts.filter((e) => !e.correct || e.guessed).length > 1 && (
                <p>Recurring review focus: {q.trap}</p>
              )}
            </article>
          );
        })}
      </details>
      {warning && <p role="status">{warning}</p>}
    </section>
  );
}
