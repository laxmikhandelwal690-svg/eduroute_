import { RangeBubble } from "./SchoolVisuals";
import { useState } from "react";
import { useSchool } from "./SchoolState";
import { useJourney } from "./useJourney";
import { marketRound } from "./journeyModel";
export default function ExperimentStudio() {
  const { session } = useSchool();
  const { entries, add, warning } = useJourney(session.grade);
  const [level, setLevel] = useState(50);
  const [rain, setRain] = useState(20);
  const [pump, setPump] = useState(false);
  const [people, setPeople] = useState(false);
  const [alarm, setAlarm] = useState(false);
  const [daylight, setDaylight] = useState(true);
  const [price, setPrice] = useState(15);
  const [stock, setStock] = useState(60);
  const [marketing, setMarketing] = useState(false);
  const [round, setRound] = useState(0);
  const [prediction, setPrediction] = useState("");
  const [result, setResult] = useState("");
  const hi = session.grade <= 8 && session.language === "hinglish";
  function run() {
    let detail = "";
    if (session.grade <= 7) {
      const next = Math.max(0, Math.min(100, level + rain - (pump ? 35 : 0)));
      detail = `Water: ${level}% → ${next}%. Rain +${rain}; pump ${pump ? "−35" : "off"}. ${next >= 85 ? "Overflow risk: try pumping or reducing inflow." : next <= 15 ? "Low water: switch the pump off." : "Within the observation band."}`;
      setLevel(next);
    } else if (session.grade === 8) {
      const on = alarm || (!daylight && people);
      detail = `Custom case: people ${people ? "present" : "absent"}, daylight ${daylight ? "yes" : "no"}, alarm ${alarm ? "on" : "off"}. Safety-priority output: lights ${on ? "ON" : "OFF"}. ${alarm ? "Alarm wins even if daylight or empty-room rules request OFF." : "Without an alarm, light occupied dark rooms only."}`;
    } else {
      const r = marketRound(
        price,
        stock,
        round,
        session.grade === 10 && marketing,
      );
      detail = `Round ${round + 1}: ${r.event}. Price ₹${price}; stock ${stock}; demand ${r.demand}; sold ${r.sold}; waste ${r.waste}; cost ₹${r.cost}; revenue ₹${r.revenue}; profit ₹${r.profit}. ${r.waste > 10 ? "Customer feedback: prepare fewer items before increasing spending." : r.sold < r.demand ? "Customer feedback: some visitors found no stock." : "Customer feedback: stock matched demand."}`;
      setRound(round + 1);
    }
    add({
      kind: "experiment",
      title: `Build → test → improve · attempt ${entries.filter((e) => e.title.startsWith("Build → test → improve")).length + 1}`,
      detail: `Prediction (student self-report): ${prediction.trim()}\nModel observation: ${detail}`,
    });
    setResult(detail);
    setPrediction("");
  }
  return (
    <details className="s-card">
      <summary>
        {hi
          ? "Aur gehra experiment: banao → test karo → sudhaaro"
          : "Experiment Studio · Build → Test → Improve"}
      </summary>
      <p>
        Sandbox extension: no extra radar points. Compare attempts and explain
        what changed. All numbers are simplified educational models; never use
        this to control real water or electrical equipment.
      </p>
      {session.grade <= 7 ? (
        <>
          <label className="s-field">
            Rain per step: +{rain}%
            <RangeBubble value={String(rain)} min={0} max={40}>
              <input
                aria-label="Rain per step"
                type="range"
                min="0"
                max="40"
                value={rain}
                onChange={(e) => setRain(+e.target.value)}
              />
            </RangeBubble>
          </label>
          <div
            className="s-water-tank"
            role="img"
            aria-label={`Water level ${level} percent`}
          >
            <div style={{ height: `${level}%` }} />
          </div>
          <p>Water level: {level}%</p>
          <label>
            <input
              type="checkbox"
              checked={pump}
              onChange={(e) => setPump(e.target.checked)}
            />{" "}
            Pump drains 35% per step
          </label>
        </>
      ) : session.grade === 8 ? (
        <fieldset>
          <legend>Create your own energy test case</legend>
          {[
            [people, setPeople, "People present"],
            [daylight, setDaylight, "Daylight"],
            [alarm, setAlarm, "Fire alarm"],
          ].map(([v, set, label]) => (
            <label className="s-block" key={label as string}>
              <input
                type="checkbox"
                checked={v as boolean}
                onChange={(e) =>
                  (set as (b: boolean) => void)(e.target.checked)
                }
              />
              {label as string}
            </label>
          ))}
          <p>
            Reference policy: alarm first, then save energy. Predict which rule
            wins.
          </p>
        </fieldset>
      ) : (
        <>
          <p>
            Market round {round + 1} · Each item costs ₹8 to prepare; unsold
            stock is waste. Next event:{" "}
            {
              [
                "Normal lunch break",
                "Rain: fewer visitors",
                "Nearby stall discounts",
              ][round % 3]
            }
            . Compare strategy across changing conditions.
          </p>
          <label className="s-field">
            Price ₹{price}
            <RangeBubble value={String(price)} min={8} max={40}>
              <input
                aria-label="Experiment price"
                type="range"
                min="8"
                max="40"
                value={price}
                onChange={(e) => setPrice(+e.target.value)}
              />
            </RangeBubble>
          </label>
          <label className="s-field">
            Inventory {stock}
            <RangeBubble value={String(stock)} min={10} max={120}>
              <input
                aria-label="Experiment inventory"
                type="range"
                min="10"
                max="120"
                value={stock}
                onChange={(e) => setStock(+e.target.value)}
              />
            </RangeBubble>
          </label>
          {session.grade === 10 && (
            <label>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
              />{" "}
              Marketing: +25 demand, ₹120 per round
            </label>
          )}
        </>
      )}
      <label className="s-field">
        Predict before testing
        <input
          maxLength={300}
          value={prediction}
          onChange={(e) => setPrediction(e.target.value)}
          placeholder="What will happen, and why?"
        />
      </label>
      <button className="s-button" disabled={!prediction.trim()} onClick={run}>
        Test my prediction
      </button>
      <p role="status">{result}</p>
      {warning && <p>{warning}</p>}
      <p>
        Improvement challenge: change just one variable, predict again, and
        compare your attempts in My Discovery Journey. A thoughtful explanation
        matters more than the highest profit.
      </p>
    </details>
  );
}
