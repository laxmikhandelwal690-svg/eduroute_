import { useState } from "react";
import { useSchool } from "./SchoolState";
import { useJourney } from "./useJourney";
const tasks = [
  {
    role: "Architect",
    question:
      "A 3 m × 2 m reading corner needs a 1 m² doorway kept clear. What is the maximum remaining floor area?",
    options: ["6 m²", "5 m²", "4 m²"],
    correct: 1,
    explain:
      "Area is 6 m². Reserve 1 m²: 5 m² remains. A real design also needs accessible circulation and furniture clearances.",
  },
  {
    role: "Data analyst",
    question:
      "A graph starts its vertical axis at 95 and shows sales rising from 100 to 105. What should your report say?",
    options: [
      "Sales doubled",
      "Sales rose 5%; the cropped axis exaggerates the visual jump",
      "The graph proves the cause of the increase",
    ],
    correct: 1,
    explain:
      "The increase is 5/100 = 5%. Check axis scales and distinguish correlation from causation.",
  },
  {
    role: "Entrepreneur",
    question:
      "You have ₹400. Each item costs ₹10; expected demand is 25. Which plan limits waste without borrowing?",
    options: [
      "Prepare 40 because that uses the budget",
      "Prepare 25, keep ₹150 as a buffer, and test demand",
      "Prepare 50 and hope",
    ],
    correct: 1,
    explain:
      "25 items cost ₹250. Holding ₹150 keeps options open. Demand is an estimate, not guaranteed sales.",
  },
  {
    role: "Journalist",
    question:
      "An anonymous post says the town library will close. Which line is ready to publish as a verified fact?",
    options: [
      "The library will close tomorrow",
      "The council is hiding the closure",
      "A post claims closure; the claim is unverified until checked with responsible sources",
    ],
    correct: 2,
    explain:
      "Attribute claims, verify with primary sources, and give the organisation a chance to respond before reporting a closure as fact.",
  },
];
export default function CareerReality() {
  const { session } = useSchool();
  const { add, warning } = useJourney(session.grade);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [enjoy, setEnjoy] = useState("");
  const [saved, setSaved] = useState(false);
  const task = tasks[index];
  return (
    <section className="s-card">
      <span className="s-eyebrow">CAREER REALITY CHALLENGES</span>
      <h3>Try the task, not just the title.</h3>
      <p>
        Short fictional previews—not professional training or a career
        suitability test.
      </p>
      <label className="s-field">
        Choose a role
        <select
          value={index}
          onChange={(e) => {
            setIndex(+e.target.value);
            setAnswer(null);
            setEnjoy("");
            setSaved(false);
          }}
        >
          {tasks.map((t, i) => (
            <option key={t.role} value={i}>
              {t.role}
            </option>
          ))}
        </select>
      </label>
      <h4>{task.question}</h4>
      <div className="s-choices">
        {task.options.map((o, i) => (
          <button
            className="s-button secondary"
            disabled={answer !== null}
            key={o}
            onClick={() => setAnswer(i)}
          >
            {o}
          </button>
        ))}
      </div>
      {answer !== null && (
        <>
          <p role="status">
            {answer === task.correct
              ? "Good reasoning."
              : "A useful learning moment."}{" "}
            {task.explain}
          </p>
          <label className="s-field">
            Did you enjoy the task?
            <select value={enjoy} onChange={(e) => setEnjoy(e.target.value)}>
              <option value="">Choose your honest reaction</option>
              <option>Yes, I want a deeper challenge</option>
              <option>Maybe, with a different example</option>
              <option>Not for me right now</option>
            </select>
          </label>
          <button
            className="s-button"
            disabled={!enjoy || saved}
            onClick={() => {
              add({
                kind: "career",
                title: `Career preview: ${task.role}`,
                detail: `Task reasoning: ${answer === task.correct ? "correct" : "reviewed explanation"}. Enjoyment (self-report): ${enjoy}.`,
                selfReported: true,
              });
              setSaved(true);
            }}
          >
            {saved ? "Saved to journey" : "Save experience"}
          </button>
        </>
      )}
      {warning && <p>{warning}</p>}
    </section>
  );
}
