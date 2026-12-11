import { useState } from "react";
import { CheckCircle2, Wrench } from "lucide-react";
import { diagnostic } from "./data";
import { useSchool } from "./SchoolState";
export default function ErrorNotebook() {
  const { session, setSession } = useSchool();
  const [active, setActive] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const errors = session.errors.filter((e) => e.stream === session.stream);
  return (
    <section className="s-card">
      <div className="s-between">
        <span className="s-eyebrow">AUTO-ERROR NOTEBOOK</span>
        <span className="s-chip">
          {errors.filter((e) => !e.fixed).length} OPEN
        </span>
      </div>
      <h3>Your weak-spot bucket.</h3>
      <p className="s-small">
        Wrong answers are logged automatically. Tags describe the question's
        practice focus—not a diagnosis of why you missed it.
      </p>
      {!errors.length && (
        <div className="s-empty">
          <CheckCircle2 />
          <p>
            No weak spots logged yet. Try the diagnostic to find your next
            improvement.
          </p>
        </div>
      )}
      {errors.map((error) => {
        const item = diagnostic[error.stream][error.question];
        return (
          <article className="s-error" key={error.id}>
            <div className="s-between">
              <h4>{item.concept}</h4>
              <span className={`s-chip ${error.fixed ? "green" : ""}`}>
                {error.fixed ? "Practised ✓" : item.tag}
              </span>
            </div>
            <p>{item.hint}</p>
            {!error.fixed && (
              <button
                className="s-text-button"
                onClick={() => {
                  setActive(error.id);
                  setFeedback("");
                }}
              >
                <Wrench size={14} /> Fix This Concept
              </button>
            )}
            {active === error.id && !error.fixed && (
              <div className="s-drill">
                <b>{item.drill}</b>
                {item.drillOptions.map((answer, i) => (
                  <button
                    key={answer}
                    className="s-button secondary"
                    onClick={() => {
                      if (i === item.drillCorrect) {
                        setSession((previous) => ({
                          ...previous,
                          errors: previous.errors.map((entry) =>
                            entry.id === error.id
                              ? { ...entry, fixed: true }
                              : entry,
                          ),
                        }));
                        setActive(null);
                        setFeedback(
                          "Concept practised. Revisit it tomorrow to strengthen recall.",
                        );
                      } else
                        setFeedback(
                          "Not yet. Use the explanation above and try again.",
                        );
                    }}
                  >
                    {answer}
                  </button>
                ))}
              </div>
            )}
          </article>
        );
      })}
      <p aria-live="polite" className="s-small">
        {feedback}
      </p>
    </section>
  );
}
