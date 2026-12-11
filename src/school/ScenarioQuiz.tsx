import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { scenarios } from "./data";
import { useSchool } from "./SchoolState";
export default function ScenarioQuiz() {
  const { session, update } = useSchool();
  const [review, setReview] = useState<number | null>(null);
  const index = review ?? Math.min(session.answers.length, 4);
  const scenario = scenarios[index];
  const complete = session.answers.length === 5 && review === null;
  function answer(choice: number) {
    const answers = [...session.answers];
    answers[index] = choice;
    update({ answers });
    setReview(null);
  }
  return (
    <section className="s-card quiz-card">
      <div className="s-between">
        <span className="s-eyebrow">THE SCHOOL FEST CHALLENGE</span>
        <span className="s-small">
          {complete ? "5 / 5 complete" : `CARD ${index + 1} / 5`}
        </span>
      </div>
      <div className="s-progress">
        {scenarios.map((_, i) => (
          <button
            key={i}
            disabled={i > session.answers.length}
            onClick={() => setReview(i)}
            aria-label={`Review scenario ${i + 1}`}
            className={i < session.answers.length ? "filled" : ""}
          />
        ))}
      </div>
      {complete ? (
        <div className="quiz-complete">
          <span className="s-big-icon">
            <Check />
          </span>
          <h2>You are more than one label.</h2>
          <p>
            Your radar is ready. Explore careers, compare streams, and keep
            discovering.
          </p>
          <button
            className="s-button secondary"
            onClick={() => {
              update({ answers: [] });
              setReview(null);
            }}
          >
            <RotateCcw size={16} /> Try a different approach
          </button>
        </div>
      ) : (
        <>
          <div className="s-quiz-number">FEST / {scenario.icon}</div>
          <h2>{scenario.title}</h2>
          <p>{scenario.story}</p>
          <div className="s-choices">
            {scenario.options.map((option, i) => (
              <button
                key={option.text}
                aria-pressed={session.answers[index] === i}
                onClick={() => answer(i)}
              >
                <span>{String.fromCharCode(65 + i)}</span>
                {option.text}
                <ArrowRight size={17} />
              </button>
            ))}
          </div>
          <div className="s-between s-small">
            <span>No right answers. Just your instincts.</span>
            {index > 0 && (
              <button onClick={() => setReview(index - 1)}>
                <ArrowLeft size={14} /> Back
              </button>
            )}
          </div>
        </>
      )}
      <p className="s-sr" aria-live="polite">
        {session.answers.length} scenarios answered. Talent radar updated.
      </p>
    </section>
  );
}
