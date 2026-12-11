import { useId } from "react";
import { streams, type Stream } from "./data";
import { useSchool } from "./SchoolState";
export default function StreamSelector() {
  const { session, update } = useSchool();
  const id = useId();
  return (
    <div>
      <label className="s-label" htmlFor={id}>
        Prep stream
      </label>
      <select
        id={id}
        value={session.stream}
        onChange={(e) => update({ stream: e.target.value as Stream })}
      >
        {streams.map((stream) => (
          <option key={stream}>{stream}</option>
        ))}
      </select>
    </div>
  );
}
