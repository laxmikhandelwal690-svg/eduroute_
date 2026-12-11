import { AnimatedNumber, VisualMeter } from "./SchoolVisuals";
import { ActivityPurpose } from "./SchoolGuidance";
import { axes, type Scores } from "./data";
export default function TalentRadar({
  scores,
  count,
  starsCount = 0,
}: {
  scores: Scores;
  count: number;
  starsCount?: number;
}) {
  const point = (i: number, radius: number) => {
    const angle = ((i * 60 - 90) * Math.PI) / 180;
    return `${180 + Math.cos(angle) * radius},${160 + Math.sin(angle) * radius}`;
  };
  return (
    <section className="s-card radar-card">
      <ActivityPurpose
        title="See your interests take shape."
        action="Read my signals"
        selector=".radar-card .s-score-list"
      />
      <div className="s-between">
        <span className="s-eyebrow">YOUR HIDDEN TALENTS</span>
        <span className="s-chip">LIVE SIGNAL</span>
      </div>
      <h3>Not marks. Possibilities.</h3>
      <svg
        viewBox="0 0 360 325"
        role="img"
        aria-label={`Talent radar: ${axes.map((axis) => `${axis} ${scores[axis]}`).join(", ")}`}
      >
        {[25, 50, 75, 100].map((level) => (
          <polygon
            key={level}
            points={axes.map((_, i) => point(i, level)).join(" ")}
            fill="none"
            stroke="currentColor"
            opacity="0.14"
          />
        ))}
        {axes.map((axis, i) => (
          <g key={axis}>
            <line
              x1="180"
              y1="160"
              x2={point(i, 100).split(",")[0]}
              y2={point(i, 100).split(",")[1]}
              stroke="currentColor"
              opacity="0.12"
            />
            <text
              x={point(i, 139).split(",")[0]}
              y={point(i, 139).split(",")[1]}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="currentColor"
              fontSize="11"
            >
              {axis}
            </text>
          </g>
        ))}
        <polygon
          className="s-radar-shape"
          points={axes.map((axis, i) => point(i, scores[axis])).join(" ")}
          fill="#a3e635"
          fillOpacity="0.22"
          stroke="#a3e635"
          strokeWidth="2.5"
        />
        {axes.map((axis, i) => (
          <circle
            key={axis}
            cx={point(i, scores[axis]).split(",")[0]}
            cy={point(i, scores[axis]).split(",")[1]}
            r="4"
            fill="#bef264"
          />
        ))}
      </svg>
      <div className="s-score-list" tabIndex={-1}>
        {axes.map((axis) => (
          <span key={axis}>
            {axis}{" "}
            <b>
              <AnimatedNumber value={scores[axis]} />
            </b>
            <VisualMeter
              value={scores[axis]}
              label={`${axis} interest signal`}
            />
          </span>
        ))}
      </div>
      <p className="s-small">
        {count}/5 class scenarios explored
        {starsCount > 0 ? ` · ${starsCount} Curiosity Stars` : ""} · Interest
        signals, not an aptitude diagnosis. Start at 15; choices add affinity
        points.
      </p>
    </section>
  );
}
