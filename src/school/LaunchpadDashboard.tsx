import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSchool } from "./SchoolState";
import { SectionHeading } from "./SchoolUI";
import ExamSprint from "./ExamSprint";
import StreamSelector from "./StreamSelector";
import { examQuestions } from "./examData";
import { isOpenError, sprintSummary } from "./sprintModel";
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
  const { session } = useSchool();
  const result = sprintSummary(
    session.sprints[session.stream],
    examQuestions[session.stream],
  );
  const open = session.sprintErrors.filter(
    (e) => e.stream === session.stream && isOpenError(e, Date.now()),
  ).length;
  return (
    <>
      <SectionHeading
        eyebrow="CLASS 11–12 / ACADEMIC COMMAND CENTRE"
        title="Your daily prep. One focused plan."
        text="Practise, understand, revisit. Your college bridge is the final step—not the whole preparation journey."
      />
      <StreamSelector />
      <div className="s-prep-stats">
        <div>
          <span>Latest sprint accuracy</span>
          <strong>
            {result.submitted ? `${result.accuracy}%` : "Not measured"}
          </strong>
        </div>
        <div>
          <span>Weak spots due</span>
          <strong>{open}</strong>
        </div>
        <div>
          <span>Practice target</span>
          <strong>10 minutes</strong>
        </div>
      </div>
      <ExamSprint />
      <div className="s-three s-workspace-section">
        {[
          [
            "notebook",
            "Fix a weak spot",
            "Retry similar questions and schedule spaced reviews.",
          ],
          [
            "revision",
            "Open Revision Vault",
            "Formula sheets, concept rules and common traps.",
          ],
          [
            "parallel",
            "Explore parallel paths",
            "One exam is not your entire future.",
          ],
        ].map(([path, title, text]) => (
          <Link className="s-card s-entry" key={path} to={`/school/${path}`}>
            <h3>{title}</h3>
            <p>{text}</p>
            <ArrowRight size={18} />
          </Link>
        ))}
      </div>
      <Link className="s-button secondary" to="/school/bridge">
        View preparation-linked College Bridge <ArrowRight size={16} />
      </Link>
    </>
  );
}
export function ParallelCareers() {
  const { session, askBuddy } = useSchool();
  return (
    <section className="s-card">
      <StreamSelector />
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
