import { AnimatedNumber, VisualMeter } from "./SchoolVisuals";
import SignalBreakdown from "./SignalBreakdown";
import { useState } from "react";
import { GitCompareArrows } from "lucide-react";
import { streamFits, streams } from "./data";
import { useSchool } from "./SchoolState";
export default function StreamReport() {
  const { scores, session, update } = useSchool();
  const [reality, setReality] = useState(false);
  const fits = streamFits(scores);
  const top = fits[0];
  return (
    <section className="s-card">
      <div className="s-between">
        <span className="s-eyebrow">CLASS 10 · STREAM FIT REPORT</span>
        <GitCompareArrows size={21} />
      </div>
      <h3>Your interests deserve a voice.</h3>
      <p className="s-small">
        {session.answers.length < 5
          ? "Provisional: finish all 5 scenarios for a fuller signal."
          : "Based on your quiz choices and any completed business experiment."}{" "}
        Fit = average of paired quiz and practice-affinity signals; not a
        prediction of success.
      </p>
      <div className="s-fit-row">
        {fits.map((item) => (
          <div key={item.stream}>
            <strong>
              <AnimatedNumber value={item.fit} />
              <small>%</small>
            </strong>
            <span>{item.stream}</span>
            <VisualMeter
              value={item.fit}
              label={`${item.stream} illustrative fit`}
            />
          </div>
        ))}
      </div>
      <SignalBreakdown />
      <label className="s-toggle">
        <input
          type="checkbox"
          checked={reality}
          onChange={(e) => setReality(e.target.checked)}
        />{" "}
        Parent vs. Student Reality-Check
      </label>
      {reality && (
        <div className="s-reality">
          <label className="s-label">
            What My Parents Want
            <select
              value={session.parent}
              onChange={(e) =>
                update({ parent: e.target.value as typeof session.parent })
              }
            >
              {streams.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <div className="s-two">
            <div>
              <span className="s-small">MY CURRENT SIGNAL</span>
              <h3>
                {top.stream} · {top.fit}%
              </h3>
              <VisualMeter
                value={top.fit}
                label="Student current interest signal"
              />
            </div>
            <div>
              <span className="s-small">PARENT PREFERENCE</span>
              <h3>
                {session.parent} ·{" "}
                {fits.find((f) => f.stream === session.parent)?.fit}%
              </h3>
              <VisualMeter
                value={fits.find((f) => f.stream === session.parent)?.fit || 0}
                label="Interest signal for parent-preferred stream"
              />
            </div>
          </div>
          <p>
            {top.stream === session.parent
              ? "You share a starting point. Explore different careers within the stream together."
              : "Different starting points can meet. Discuss subjects you enjoy, costs, and the work—not prestige."}
          </p>
          <div className="s-tags">
            <span>FinTech · Commerce + Code</span>
            <span>Legal Tech · Law + AI</span>
            <span>Computational Biology · Biology + Data</span>
          </div>
        </div>
      )}
    </section>
  );
}
