import { useState } from "react";
import { ArrowUpRight, BookOpen, Clock3, GraduationCap } from "lucide-react";
import { careers, zones } from "./data";
import { SchoolDialog, SectionHeading } from "./SchoolUI";
export default function JuniorCareerExplorer() {
  const [zone, setZone] = useState<number | null>(null);
  const [compare, setCompare] = useState("");
  return (
    <>
      <SectionHeading
        eyebrow="06 ZONES · ENDLESS POSSIBILITIES"
        title="Follow your curiosity."
        text="A stream is a starting point, not a life sentence. Explore what the work actually looks like."
      />
      <div className="s-zone-grid">
        {zones.map((item, i) => (
          <button
            className="s-card s-zone"
            key={item.name}
            onClick={() => {
              setZone(i);
              setCompare("");
            }}
          >
            <span
              className="s-zone-icon"
              style={{ color: item.color, background: `${item.color}15` }}
            >
              {item.icon}
            </span>
            <ArrowUpRight className="s-zone-arrow" size={19} />
            <h3>{item.name}</h3>
            <p>{item.careers.join(" · ")}</p>
            <span className="s-small">Explore subjects & real careers →</span>
          </button>
        ))}
      </div>
      {zone !== null && (
        <SchoolDialog
          drawer
          title="Stream & Career Comparison"
          close={() => setZone(null)}
        >
          <p className="s-eyebrow">{zones[zone].name}</p>
          <label className="s-label">
            Compare another career
            <select
              value={compare}
              onChange={(e) => setCompare(e.target.value)}
            >
              <option value="">Add a career to compare</option>
              {Object.keys(careers)
                .filter((name) => !zones[zone].careers.includes(name))
                .map((name) => (
                  <option key={name}>{name}</option>
                ))}
            </select>
          </label>
          <div className="s-career-comparison">
            {[...zones[zone].careers, ...(compare ? [compare] : [])].map(
              (name) => (
                <article className="s-card" key={name}>
                  <h3>{name}</h3>
                  <h4>
                    <BookOpen size={15} /> Class 11–12 subjects
                  </h4>
                  <p>{careers[name].subjects}</p>
                  <h4>
                    <GraduationCap size={15} /> Entrance routes
                  </h4>
                  <p>{careers[name].exams}</p>
                  <h4>
                    <Clock3 size={15} /> A day in the life
                  </h4>
                  <p>{careers[name].day}</p>
                </article>
              ),
            )}
          </div>
          <p className="s-small">
            Illustrative guidance, not admissions advice. Eligibility and exam
            rules change; check official prospectuses before applying.
          </p>
        </SchoolDialog>
      )}
    </>
  );
}
