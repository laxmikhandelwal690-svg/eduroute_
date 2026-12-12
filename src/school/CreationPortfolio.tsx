import { Diamond } from "lucide-react";
import { useSchool } from "./SchoolState";
import { useJourney } from "./useJourney";
import { creationIdentity } from "./creationModel";
import { axes } from "./data";
export default function CreationPortfolio() {
  const { session, scores } = useSchool();
  const grade = session.grade;
  const { entries, warning } = useJourney(grade);
  const earned = entries.some((e) => e.id === creationIdentity(grade));
  const say = (en: string, hi: string) =>
    session.language === "hinglish" ? hi : en;
  return (
    <section
      className="s-creation-glass"
      id={`creation-${grade}-stage-3`}
      tabIndex={-1}
    >
      <h3>{say("Your Project Portfolio", "Tumhara Project Portfolio")}</h3>
      <p>
        <Diamond size={17} />{" "}
        {earned
          ? say(
              "30 XP · 1 Mastery Crystal saved",
              "30 XP · 1 Mastery Crystal saved",
            )
          : say(
              "Complete a successful test to earn 30 XP and one Mastery Crystal.",
              "Successful test complete karke 30 XP aur ek Mastery Crystal kamao.",
            )}
      </p>
      <small>
        {say(
          "Practice reward, not certified mastery. One reward per class; repeats never farm XP.",
          "Practice reward hai, certified mastery nahi. Har class mein ek reward; repeat se extra XP nahi.",
        )}
      </small>
      <svg
        className="s-creation-radar"
        viewBox="0 0 260 220"
        role="img"
        aria-label={say(
          "Six-axis creation practice radar",
          "Six-axis creation practice radar",
        )}
      >
        {[0.5, 1].map((scale) => (
          <polygon
            key={scale}
            points={axes
              .map((_, i) => {
                const a = (i * Math.PI) / 3 - Math.PI / 2;
                return `${130 + Math.cos(a) * 75 * scale},${110 + Math.sin(a) * 75 * scale}`;
              })
              .join(" ")}
            fill="none"
            stroke="#b9d5d1"
          />
        ))}
        <polygon
          points={axes
            .map((axis, i) => {
              const gain =
                earned && [0, grade === 7 ? 2 : 3].includes(i) ? 4 : 0;
              const radius = Math.min(100, scores[axis] + gain) * 0.75;
              const a = (i * Math.PI) / 3 - Math.PI / 2;
              return `${130 + Math.cos(a) * radius},${110 + Math.sin(a) * radius}`;
            })
            .join(" ")}
          fill="var(--s-accent)"
          fillOpacity=".2"
          stroke="var(--s-accent)"
          strokeWidth="2"
        />
        {axes.map((axis, i) => {
          const a = (i * Math.PI) / 3 - Math.PI / 2;
          return (
            <text
              key={axis}
              x={130 + Math.cos(a) * 105}
              y={114 + Math.sin(a) * 95}
              textAnchor="middle"
              fontSize="9"
              fill="#426069"
            >
              {axis}
            </text>
          );
        })}
      </svg>
      <div
        className="s-creation-axis"
        aria-label="Six-axis creation practice signals"
      >
        {axes.map((axis, i) => {
          const gain = earned
            ? [6, 7, 8].includes(grade) && [0, grade === 7 ? 2 : 3].includes(i)
              ? 4
              : 0
            : 0;
          return (
            <label key={axis}>
              {axis}
              <meter
                min="0"
                max="100"
                value={Math.min(100, scores[axis] + gain)}
              />
              <small>+{gain}</small>
            </label>
          );
        })}
      </div>
      <small>
        {say(
          "Existing interest signals + 4 illustrative practice points on Logic and Science (Finance in Class 7). Not an aptitude score.",
          "Existing interest signals + Logic aur Science par 4 illustrative practice points (Class 7 mein Finance). Aptitude score nahi.",
        )}
      </small>
      {warning && <p role="alert">{warning}</p>}
    </section>
  );
}
