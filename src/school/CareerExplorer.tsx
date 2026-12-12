import { VisualBadge, VisualMeter, AnimatedNumber } from "./SchoolVisuals";
import { useState } from "react";
import { Pin, X } from "lucide-react";
import { zones } from "./data";
import { careerBlueprints } from "./careerBlueprints";
import { useSchool } from "./SchoolState";
import JuniorCareerExplorer from "./JuniorCareerExplorer";
import CareerConstellation from "./CareerConstellation";
import { SectionHeading } from "./SchoolUI";
export default function CareerExplorer() {
  const { session, scores } = useSchool();
  const [pinned, setPinned] = useState<string[]>(["AI Engineer", "CA"]);
  const [filter, setFilter] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  if (session.grade <= 8) return <JuniorCareerExplorer />;
  if (session.grade >= 11) return <CareerConstellation />;
  const names = Object.keys(careerBlueprints);
  function pin(name: string) {
    if (pinned.includes(name)) {
      setPinned(pinned.filter((v) => v !== name));
      setMessage("");
    } else if (pinned.length < 2) {
      setPinned([...pinned, name]);
      setMessage("");
    } else
      setMessage(
        "Two careers are pinned. Remove one or use the column dropdown to replace it.",
      );
  }
  const rows = [
    {
      label: "Stream & mandatory subjects",
      render: (name: string) => (
        <>
          <b>{careerBlueprints[name].stream}</b>
          <p>{careerBlueprints[name].mandatory}</p>
          <small>
            Helpful, not universally mandatory: {careerBlueprints[name].helpful}
          </small>
        </>
      ),
    },
    {
      label: "Entrance exams & timeline",
      render: (name: string) => <p>{careerBlueprints[name].timeline}</p>,
    },
    {
      label: "A real day: 3 tasks",
      render: (name: string) => (
        <ol>
          {careerBlueprints[name].tasks.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ol>
      ),
    },
    {
      label: "Skills vs. my live radar",
      render: (name: string) => (
        <>
          {careerBlueprints[name].skills.map((skill) => (
            <div className="s-skill-match" key={skill}>
              <span>
                {skill} · {scores[skill]}/100
              </span>
              <b className={scores[skill] >= 45 ? "s-success" : ""}>
                {scores[skill] >= 45 ? "Emerging signal" : "Room to explore"}
              </b>
            </div>
          ))}
          <small>
            45/100 is a demo signal marker, not a career eligibility threshold.
          </small>
        </>
      ),
    },
    {
      label: "Future scope",
      render: (name: string) => <p>{careerBlueprints[name].future}</p>,
    },
    {
      label: "Emerging hybrid roles",
      render: (name: string) => <p>{careerBlueprints[name].hybrid}</p>,
    },
  ];
  return (
    <>
      <SectionHeading
        eyebrow="CLASS 9–10 / DECISION & COMPARISON ENGINE"
        title="Compare the work. Not just the job title."
        text="Compare two careers. Keep your possibilities open."
        help="Pin any two of twelve career blueprints. No stream closes every door; check each programme’s current official eligibility before choosing subjects."
      />
      <details className="s-context-help s-career-filter-tools">
        <summary>Browse all 12 careers by interest</summary>{" "}
        <div className="s-tabs" aria-label="Filter career interest zones">
          <button
            aria-pressed={filter === null}
            onClick={() => setFilter(null)}
          >
            All 12 careers
          </button>
          {zones.map((zone, index) => (
            <button
              key={zone.name}
              aria-pressed={filter === index}
              onClick={() => setFilter(index)}
            >
              {zone.name}
            </button>
          ))}
        </div>
        <div className="s-career-pins">
          {names
            .filter(
              (name) => filter === null || zones[filter].careers.includes(name),
            )
            .map((name) => (
              <button
                className="s-button secondary"
                key={name}
                aria-pressed={pinned.includes(name)}
                onClick={() => pin(name)}
              >
                <Pin size={14} />
                {careerBlueprints[name].label}
                {pinned.includes(name) && " ✓"}
              </button>
            ))}
        </div>
        <p role="status" className="s-small">
          {message ||
            `${pinned.length}/2 careers pinned. Use the dropdowns below to replace either career.`}
        </p>
      </details>
      <p className="s-comparison-hint">
        Compare columns. Scroll for the complete blueprint.
      </p>
      <div
        className="s-comparison-scroll"
        tabIndex={0}
        role="region"
        aria-label="Side-by-side career comparison matrix"
      >
        <table className="s-comparison-table">
          <caption>
            Career blueprint comparison · original guidance, not guaranteed
            admission or employment
          </caption>
          <thead>
            <tr>
              <th scope="col">Your decision checklist</th>
              {[0, 1].map((index) => (
                <th scope="col" key={index}>
                  <label>
                    Career {index + 1}
                    <select
                      aria-label={`Career ${index + 1}`}
                      value={pinned[index] || ""}
                      onChange={(e) => {
                        const next = [...pinned];
                        if (e.target.value) next[index] = e.target.value;
                        else next.splice(index, 1);
                        setPinned(next.filter(Boolean));
                        setMessage("");
                      }}
                    >
                      <option value="">Choose a career</option>
                      {names
                        .filter(
                          (name) =>
                            !pinned.includes(name) || pinned[index] === name,
                        )
                        .map((name) => (
                          <option value={name} key={name}>
                            {careerBlueprints[name].label}
                          </option>
                        ))}
                    </select>
                  </label>
                  <VisualBadge
                    level={session.grade - 5}
                    caption="Explore the everyday work"
                    icon={
                      <span>
                        {pinned[index]?.slice(0, 2).toUpperCase() || "+"}
                      </span>
                    }
                  />
                  {pinned[index] && (
                    <div
                      className="s-career-signal-mini"
                      aria-label="Your current interest signals"
                    >
                      {careerBlueprints[pinned[index]].skills
                        .slice(0, 2)
                        .map((skill) => (
                          <div key={skill}>
                            <span>
                              {skill}
                              <b>
                                <AnimatedNumber value={scores[skill]} />
                                /100
                              </b>
                            </span>
                            <VisualMeter
                              value={scores[skill]}
                              label={`${careerBlueprints[pinned[index]].label}: your ${skill} interest signal`}
                            />
                          </div>
                        ))}
                    </div>
                  )}
                  {pinned[index] && (
                    <button
                      className="s-text-button"
                      onClick={() => {
                        setPinned(pinned.filter((_, i) => i !== index));
                        setMessage("");
                      }}
                    >
                      <X size={12} />
                      Unpin
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {[0, 1].map((index) => (
                  <td key={index}>
                    {pinned[index] ? (
                      row.render(pinned[index])
                    ) : (
                      <p>Pin a career to see its blueprint.</p>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="s-small">
        Exact exam dates, eligibility, regulator rules and subject combinations
        vary. Timelines are route sequences, not announced application dates.
        Scientist includes biotechnology pathways; Designer includes UI/UX
        pathways.
      </p>
      <CareerConstellation />
    </>
  );
}
