import { Atom, ChartNoAxesCombined, Scale } from "lucide-react";
import { useId } from "react";
import { streams, type Stream } from "./data";
import { useSchool } from "./SchoolState";
export default function StreamSelector() {
  const { session, update } = useSchool();
  const id = useId();
  return (
    <div className="s-stream-picker">
      <label className="s-label" htmlFor={id}>
        Prep stream
      </label>
      <select
        className="s-stream-native"
        id={id}
        value={session.stream}
        onChange={(e) => update({ stream: e.target.value as Stream })}
      >
        {streams.map((stream) => (
          <option key={stream}>{stream}</option>
        ))}
      </select>
      <div
        className="s-stream-cards"
        role="group"
        aria-label="Choose preparation stream"
      >
        {streams.map((stream, index) => {
          const Icon = [Atom, ChartNoAxesCombined, Scale][index];
          return (
            <button
              type="button"
              key={stream}
              aria-pressed={session.stream === stream}
              onClick={() => update({ stream })}
            >
              <Icon size={21} />
              <span>
                <strong>{stream}</strong>
                <small>
                  {["JEE / NEET", "CA / CUET", "CLAT / UPSC"][index]}
                </small>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
