import { axes, signalEvidence, streamFits } from "./data";
import { useSchool } from "./SchoolState";
import { simulateStall } from "./miniLabModel";
export default function SignalBreakdown() {
  const { session, scores } = useSchool();
  const { evidence } = signalEvidence(
    session.answers,
    session.labCompleted.business,
    session.discoveryGrade,
    session.curiosityStars,
  );
  const snapshot = session.labBusinessSnapshot;
  const experiment = snapshot
    ? simulateStall(snapshot.price, snapshot.budget, snapshot)
    : null;
  return (
    <details className="s-signal-breakdown">
      <summary>Why Did EDUROUTE Recommend This?</summary>
      <p>
        Every trait starts at 15. Quiz choices add the points below, capped at
        100; the listed points are the actual applied gains. Completing the
        business experiment adds a one-time participation signal, not an
        aptitude judgement or a reward for profit.
      </p>
      {axes.map((axis) => (
        <section key={axis}>
          <h4>
            {axis}: 15 baseline → {scores[axis]}/100
          </h4>
          {evidence.filter((e) => e.trait === axis).length ? (
            <ul>
              {evidence
                .filter((e) => e.trait === axis)
                .map((entry, i) => (
                  <li key={`${entry.source}-${i}`}>
                    <b>+{entry.points}</b> {entry.source}
                  </li>
                ))}
            </ul>
          ) : (
            <p className="s-small">No extra evidence yet; baseline only.</p>
          )}
        </section>
      ))}
      {experiment && (
        <p className="s-small">
          Last tested mini-lab: ticket ₹{snapshot!.price}, budget ₹
          {snapshot!.budget}; estimated crowd {experiment.crowd}, simulated
          profit ₹{experiment.profit}. Marketing boost:{" "}
          {snapshot!.marketingBoost ? "on" : "off"}; competitor discount:{" "}
          {snapshot!.competitorDiscount ? "on" : "off"}. Finance +8, Logic +4,
          Leadership +3 are awarded once for testing, regardless of profit/loss.
        </p>
      )}
      {session.labCompleted.business && !experiment && (
        <p className="s-small">
          Business completion was saved by an earlier version; exact slider
          settings were not recorded.
        </p>
      )}
      <div className="s-rule-card">
        <b>How the stream fit is calculated</b>
        <p>
          Science = mean of Logic + Science. Commerce = mean of Finance +
          Leadership. Humanities = mean of Creativity + Communication.
        </p>
        {streamFits(scores).map((fit) => (
          <p key={fit.stream}>
            {fit.stream}: {fit.fit}% illustrative fit
          </p>
        ))}
      </div>
      <p className="s-small">
        These are explainable demo signals, not validated psychometric scores or
        mandatory stream placements.
      </p>
    </details>
  );
}
