import { useState } from "react";
import { ArrowUpRight, LockKeyhole, Trophy } from "lucide-react";
import { SchoolDialog } from "./SchoolUI";
const phases = [
  [
    "01",
    "Discover without labels",
    "Class 6–8 scenario discovery, six talent signals, interest zones.",
    "Interactive demo",
  ],
  [
    "02",
    "Practise with purpose",
    "Micro-diagnostics, weak-spot notebook, instant concept drills.",
    "Interactive demo",
  ],
  [
    "03",
    "Choose together",
    "Class 10 stream comparisons, Parent Reports, and consent-led family conversations.",
    "Comparison demo · reports planned",
  ],
  [
    "04",
    "Learn from people, safely",
    "Safety Consent, moderated Verified Senior AMA Rooms, identity checks, and reporting controls.",
    "Planned · not live",
  ],
  [
    "05",
    "Bridge to verified opportunity",
    "Class 12 college matching with verified criteria, explicit opt-in contact, and anti-spam safeguards.",
    "Simulated bridge · verification planned",
  ],
];
export function RoadmapContent() {
  return (
    <div className="s-roadmap">
      {phases.map(([number, title, body, state]) => (
        <article key={number}>
          <span>{number}</span>
          <div>
            <h3>{title}</h3>
            <p>{body}</p>
            <small>{state}</small>
          </div>
        </article>
      ))}
      <p className="s-small">
        <LockKeyhole size={15} /> This exhibition collects no phone numbers.
        Demo data stays in this browser. Real minor accounts, parent consent,
        moderation, and institutional verification need separate production
        implementation.
      </p>
    </div>
  );
}
export default function Roadmap() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section className="s-card">
        <span className="s-eyebrow">BUILT FOR THE WHOLE JOURNEY</span>
        <h2>Discovery today. Direction tomorrow.</h2>
        <p>
          See how school discovery grows into a safer college decision—with
          parents and trusted seniors along the way.
        </p>
        <button className="s-button" onClick={() => setOpen(true)}>
          View 5-Phase Product Roadmap <ArrowUpRight size={16} />
        </button>
      </section>
      {open && (
        <SchoolDialog
          title="The 5-Phase Product Roadmap"
          close={() => setOpen(false)}
        >
          <RoadmapContent />
        </SchoolDialog>
      )}
    </>
  );
}
export function SchoolLeaderboard() {
  return (
    <section className="s-card">
      <div className="s-between">
        <span className="s-eyebrow">SCHOOL VS. SCHOOL</span>
        <Trophy size={19} />
      </div>
      <h3>Curiosity is a team sport.</h3>
      <p className="s-small">
        Sample leaderboard · fictional schools and activity points, not marks.
      </p>
      {[
        ["01", "Orbit Public School", "2,480"],
        ["02", "Discovery High", "2,310"],
        ["03", "Your School", "2,150"],
      ].map(([rank, school, points]) => (
        <div className="s-leader-row" key={rank}>
          <span>{rank}</span>
          <b>{school}</b>
          <strong>{points}</strong>
        </div>
      ))}
    </section>
  );
}
