import { Printer } from "lucide-react";
import { revisionSheets } from "./revisionData";
import { useSchool } from "./SchoolState";
import StreamSelector from "./StreamSelector";
import { SectionHeading } from "./SchoolUI";
export default function RevisionVault() {
  const { session } = useSchool();
  return (
    <section className="s-revision-vault">
      <div className="s-no-print">
        <SectionHeading
          eyebrow="REVISION VAULT"
          title="One page. Clear rules. Fewer traps."
          text="Original concept sheets. Clear rules. Fewer exam traps."
          help="Original concise concept sheets and common exam-pattern traps—not reproduced or authenticated past-year questions."
        />
        <StreamSelector />
        <button className="s-button" onClick={() => window.print()}>
          <Printer size={16} />
          Print / Save as PDF
        </button>
        <p className="s-small">
          Your browser's print dialog can export a PDF. Each selected-stream
          sheet is designed as one page; use A4 and check print preview.
        </p>
      </div>
      {revisionSheets[session.stream].map((sheet) => (
        <article className="s-card s-print-sheet" key={sheet.title}>
          <span className="s-eyebrow">
            EDUROUTE SCHOOL · {session.stream} · RAPID REVISION
          </span>
          <h2>{sheet.title}</h2>
          <div className="s-formula-grid">
            {sheet.rules.map((rule, i) => (
              <div className="s-rule-card" key={rule}>
                <small>RULE 0{i + 1}</small>
                <p>{rule}</p>
              </div>
            ))}
          </div>
          <h3>Common Exam Traps</h3>
          {sheet.traps.map((trap) => (
            <p className="s-exam-trap" key={trap}>
              {trap}
            </p>
          ))}
          <div className="s-rule-card">
            <b>Quick self-check</b>
            <p>{sheet.check}</p>
          </div>
          <p className="s-small">
            Foundation revision only. Check the current official syllabus; this
            does not replace complete course material.
          </p>
        </article>
      ))}
    </section>
  );
}
