import { RangeBubble } from "./SchoolVisuals";
import { useEffect, useState } from "react";
import { MessageCircle, Timer, Wallet, Network } from "lucide-react";
import { useSchool } from "./SchoolState";
export default function Challenges({
  visualOnly = false,
}: {
  visualOnly?: boolean;
}) {
  const [selectedTab, setTab] = useState("debate");
  const tab = visualOnly ? "note" : selectedTab;
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning] = useState(false);
  const { session, update, askBuddy } = useSchool();
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(
      () =>
        setRemaining((value) => {
          if (value <= 1) {
            setRunning(false);
            return 0;
          }
          return value - 1;
        }),
      1000,
    );
    return () => clearInterval(id);
  }, [running]);
  const total = session.budget.reduce((a, b) => a + b, 0);
  return (
    <section className="s-card">
      <span className="s-eyebrow">SMALL CHALLENGE. REAL-WORLD THINKING.</span>
      {!visualOnly && (
        <div className="s-tabs" role="tablist" aria-label="Instant challenges">
          {[
            ["debate", "Thursday · Debate"],
            ["budget", "Wednesday · Mini CEO"],
            ["note", "Visual note"],
          ].map(([id, label]) => (
            <button
              id={`tab-${id}`}
              aria-controls={`panel-${id}`}
              role="tab"
              aria-selected={tab === id}
              key={id}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div
        role={visualOnly ? undefined : "tabpanel"}
        id={`panel-${tab}`}
        aria-labelledby={visualOnly ? undefined : `tab-${tab}`}
      >
        {tab === "debate" && (
          <>
            <div className="s-between">
              <h3>
                <MessageCircle size={21} /> Should AI do our homework?
              </h3>
              <span className="s-chip">
                <Timer size={14} /> {remaining}s
              </span>
            </div>
            <p>
              Make a claim, give evidence, and address one counterargument.
              Buddy scores your reasoning, not your opinion.
            </p>
            <textarea
              aria-label="Your debate argument"
              maxLength={2000}
              value={session.debate}
              onChange={(e) => update({ debate: e.target.value })}
              placeholder="I think… because… Some might say…"
            />
            <div className="s-actions">
              <button
                className="s-button secondary"
                onClick={() => {
                  setRemaining(60);
                  setRunning(true);
                }}
              >
                Start 60 seconds
              </button>
              <button
                className="s-button"
                disabled={!session.debate.trim()}
                onClick={() => {
                  setRunning(false);
                  askBuddy(`Score my debate argument: ${session.debate}`);
                }}
              >
                Ask Buddy to score
              </button>
            </div>
          </>
        )}
        {tab === "budget" && (
          <>
            <h3>
              <Wallet size={21} /> You are the Mini CEO.
            </h3>
            <p>
              Allocate ₹10,000 for a school-fest stall. Balance essentials,
              outreach, and a safety reserve.
            </p>
            {["Materials", "Marketing", "Emergency reserve"].map((label, i) => (
              <label className="s-range" key={label}>
                <span>
                  {label}
                  <b>₹{session.budget[i].toLocaleString("en-IN")}</b>
                </span>
                <RangeBubble
                  value={String(session.budget[i])}
                  min={0}
                  max={10000}
                >
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="500"
                    value={session.budget[i]}
                    onChange={(e) => {
                      const budget = [...session.budget];
                      budget[i] = Number(e.target.value);
                      update({ budget });
                    }}
                  />
                </RangeBubble>
              </label>
            ))}
            <p
              className={total > 10000 ? "s-warning" : "s-success"}
              aria-live="polite"
            >
              ₹{total.toLocaleString("en-IN")} / ₹10,000 ·{" "}
              {total > 10000
                ? `Over budget by ₹${total - 10000}. Try reducing one category.`
                : total < 10000
                  ? `₹${10000 - total} still unallocated.`
                  : session.budget[2] >= 1000
                    ? "Balanced! Your safety reserve gives you room for surprises."
                    : "Budget allocated, but consider a larger safety reserve."}
            </p>
          </>
        )}
        {tab === "note" && (
          <>
            <h3>
              <Network size={21} /> Where is this chapter used?
            </h3>
            <p>Sample visual note · Linear equations, beyond the textbook</p>
            <div className="s-mindmap">
              <span>
                Stall pricing
                <br />
                <small>revenue = price × tickets</small>
              </span>
              <i>↘</i>
              <strong>
                LINEAR EQUATIONS
                <br />
                <small>y = mx + c</small>
              </strong>
              <i>↗</i>
              <span>
                Taxi fares
                <br />
                <small>base fare + distance rate</small>
              </span>
              <span>
                Break-even point
                <br />
                <small>revenue = costs</small>
              </span>
              <span>
                Science lab
                <br />
                <small>calibration lines</small>
              </span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
