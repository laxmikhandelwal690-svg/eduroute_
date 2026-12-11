import { KidsZoneCover } from "./KidsVisuals";
import { VisualBadge } from "./SchoolVisuals";
import { wonderSources } from "./wonderSources";
import { useState } from "react";
import { Star, Sparkles } from "lucide-react";
import { curiosityZones, curiosityTasks } from "./curiosityData";
import { useSchool } from "./SchoolState";
import { SectionHeading } from "./SchoolUI";
import TalentRadar from "./TalentRadar";
export default function JuniorCareerExplorer() {
  const { session, setSession, update, scores } = useSchool();
  const [active, setActive] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Record<number, string>>({});
  if (session.grade < 6 || session.grade > 8) return null;
  const grade = session.grade as 6 | 7 | 8;
  const hi = session.language === "hinglish";
  return (
    <>
      <SectionHeading
        eyebrow={
          hi
            ? "6 ZONES · HAR DIN EK NAYA SAWAAL"
            : "6 ZONES · SMALL QUESTIONS, BIG DISCOVERIES"
        }
        title={
          hi ? "Apni curiosity ke peeche chalo." : "Follow your curiosity."
        }
        text={
          hi
            ? "Dekho, banao, test karo. Naye Curiosity Stars kamao."
            : "Try tiny tasks. Earn stars. Discover what you enjoy."
        }
      />
      <div
        className="s-language-toggle"
        role="group"
        aria-label="Curiosity language"
      >
        <button aria-pressed={!hi} onClick={() => update({ language: "en" })}>
          English
        </button>
        <button
          aria-pressed={hi}
          onClick={() => update({ language: "hinglish" })}
        >
          Hinglish
        </button>
      </div>
      <div className="s-curiosity-grid">
        {curiosityZones.map((zone, index) => {
          const copy = hi ? zone.hi : zone.en;
          const task = curiosityTasks[grade][index];
          const taskCopy = hi ? task.hi : task.en;
          const solved = session.curiosityStars.includes(index);
          return (
            <article className="s-card" key={zone.name}>
              <KidsZoneCover index={index} />
              <div className="s-between">
                <VisualBadge
                  level={grade - 5}
                  caption={hi ? "Explore karo" : "Hands-on discovery"}
                  icon={
                    <span className="s-zone-icon" style={{ color: zone.color }}>
                      {zone.icon}
                    </span>
                  }
                />

                {solved && (
                  <span className="s-chip green">
                    <Star size={13} />
                    {hi ? "STAR MILA!" : "STAR EARNED"}
                  </span>
                )}
              </div>
              <h3>{hi ? zone.hiName : zone.name}</h3>
              <button
                className="s-button secondary"
                onClick={() => {
                  setActive(active === index ? null : index);
                  setFeedback((previous) => ({ ...previous, [index]: "" }));
                }}
                aria-expanded={active === index}
              >
                {hi
                  ? "30-Second Curiosity Task try karo"
                  : "Try a 30-Second Curiosity Task"}
              </button>
              {active === index && (
                <div className="s-curiosity-task">
                  <h4>{taskCopy.question}</h4>
                  <div className="s-choices">
                    {taskCopy.options.map((option, choice) => (
                      <button
                        key={option}
                        disabled={solved}
                        onClick={() => {
                          if (choice === task.correct) {
                            setSession((previous) => ({
                              ...previous,
                              curiosityStars: [
                                ...new Set([...previous.curiosityStars, index]),
                              ],
                            }));
                            setFeedback((previous) => ({
                              ...previous,
                              [index]: hi
                                ? "Star mil gaya! Tumhara talent radar update hua."
                                : "Star earned! Your talent radar has updated.",
                            }));
                          } else
                            setFeedback((previous) => ({
                              ...previous,
                              [index]: taskCopy.hint,
                            }));
                        }}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  <p role="status" className="s-small">
                    {feedback[index] ||
                      (solved
                        ? hi
                          ? "Ye star pehle hi mil chuka hai."
                          : "You already earned this star."
                        : taskCopy.hint)}
                  </p>
                </div>
              )}
              <details className="s-context-help s-zone-details">
                <summary>
                  {hi
                    ? "Is zone mein kya hai? Builds aur wonder fact"
                    : "Inside this zone · 3 builds + a wonder fact"}
                </summary>{" "}
                <h4>{hi ? "Is zone mein kya hai?" : "What is this zone?"}</h4>
                {copy.about.map((line) => (
                  <p className="s-curiosity-line" key={line}>
                    {line}
                  </p>
                ))}
                <h4>
                  {hi ? "Kya bana sakte ho?" : "What can you do & build?"}
                </h4>
                <ul className="s-curiosity-projects">
                  {copy.projects.map((project) => (
                    <li key={project}>{project}</li>
                  ))}
                </ul>
                <div className="s-wonder-fact">
                  <b>
                    <Sparkles size={15} />
                    {hi ? "Kya tum jaante ho?" : "Did you know?"}
                  </b>
                  <p>{copy.fact}</p>
                  <a
                    href={wonderSources[index].url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {hi ? "Aur padho" : "Read more"}:{" "}
                    {wonderSources[index].label}
                  </a>
                  <small className="s-block">
                    Content revision: 10 Dec 2026 · simplified explanation
                  </small>
                </div>
              </details>
            </article>
          );
        })}
      </div>
      <div className="s-two s-align-start">
        <section className="s-card">
          <span className="s-eyebrow">
            <Star size={17} />
            CURIOSITY STARS
          </span>
          <h3>
            {session.curiosityStars.length}/6{" "}
            {hi ? "stars ikatthe hue!" : "stars collected!"}
          </h3>
          <p>
            {hi
              ? "Har zone se ek star. Dobara click karne par extra points nahi milte. Nayi class ka apna naya adventure hai!"
              : "One star per zone. Repeating a task never stacks points. Each class has its own adventure and saved stars."}
          </p>
          <div
            className="s-curiosity-stars"
            aria-label={`${session.curiosityStars.length} of 6 stars`}
          >
            {curiosityZones.map((zone, i) => (
              <Star
                key={zone.name}
                size={28}
                fill={session.curiosityStars.includes(i) ? zone.color : "none"}
                color={zone.color}
              />
            ))}
          </div>
          <p className="s-small">
            {hi
              ? "Ye practice signals hain, marks ya pakka label nahi."
              : "These are practice signals, not marks or fixed labels."}
          </p>
        </section>
        <TalentRadar
          scores={scores}
          count={session.answers.length}
          starsCount={session.curiosityStars.length}
        />
      </div>
    </>
  );
}
