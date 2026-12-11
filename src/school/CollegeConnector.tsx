import { FlowStrip, RangeBubble } from "./SchoolVisuals";
import "./school.css";
import "./school-design.css";
import "./school-tactile.css";
import { examQuestions } from "./examData";
import { collegePrepFit, prepReadiness, sprintSummary } from "./sprintModel";
import { Link, useParams } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  ShieldCheck,
  PhoneOff,
  SlidersHorizontal,
} from "lucide-react";
import { collegeSamples, streams, type Stream } from "./data";
import { useSchool } from "./SchoolState";
import { SectionHeading } from "./SchoolUI";
export default function CollegeConnector() {
  const { session, update, scores } = useSchool();
  const sprint = sprintSummary(
    session.sprints[session.stream],
    examQuestions[session.stream],
  );
  const readiness = prepReadiness(
    sprint.submitted ? sprint.accuracy : null,
    session.sprintErrors.filter((e) => e.stream === session.stream),
    Date.now(),
  );
  const eligible = collegeSamples.filter(
    (college) =>
      college.stream === session.stream && session.target >= college.threshold,
  );
  return (
    <>
      <SectionHeading
        eyebrow="THE SCHOOL → COLLEGE BRIDGE"
        title="Your next chapter. Not another spam call."
        text="Compare sample pathways. No phone number or admission promises."
        help="Compare transparent criteria before sharing anything. No phone number. No lead sales. No admission promises."
      />
      <FlowStrip
        steps={[
          "Set your preferences",
          "Compare sample fits",
          "Verify official details",
        ]}
      />
      <div className="s-prep-stats">
        <div>
          <span>Latest sprint accuracy</span>
          <strong>
            {readiness.accuracy === null
              ? "Not measured"
              : `${readiness.accuracy}%`}
          </strong>
        </div>
        <div>
          <span>Auto-Error Mastery</span>
          <strong>
            {readiness.mastery === null
              ? "No error reviews yet"
              : `${readiness.mastery}%`}
          </strong>
        </div>
        <div>
          <span>Talent Radar</span>
          <strong>{session.answers.length}/5 quiz signals</strong>
        </div>
      </div>
      <details className="s-context-help">
        <summary>How preparation shapes these sample matches</summary>{" "}
        <p className="s-small">
          Practise → retry weak spots → compare pathways. Missing prep signals
          are excluded, not assumed to be perfect. A five-question sample is not
          a college admission forecast.
        </p>
      </details>{" "}
      <div className="s-anti-spam-seal">
        <ShieldCheck size={17} />
        <b>Anti-Spam College Match</b>
        <span>Fictional samples · no calls</span>
      </div>
      <div className="s-bridge-grid">
        <aside className="s-card">
          <span className="s-eyebrow">
            <SlidersHorizontal size={15} /> YOUR MATCH INPUTS
          </span>
          <label className="s-label">
            Target stream
            <select
              value={session.stream}
              onChange={(e) => update({ stream: e.target.value as Stream })}
            >
              {streams.map((stream) => (
                <option key={stream}>{stream}</option>
              ))}
            </select>
          </label>
          <label className="s-range">
            <span>
              Target academic score <b>{session.target}%</b>
            </span>
            <RangeBubble value={`${session.target}%`} min={0} max={100}>
              <input
                type="range"
                min="0"
                max="100"
                value={session.target}
                onChange={(e) => update({ target: Number(e.target.value) })}
              />
            </RangeBubble>
          </label>
          <p className="s-small">
            Normalised demo score, not an actual JEE/NEET/CUET cutoff. Real
            entrance scores are not interchangeable.
          </p>
          <div className="s-divider" />
          <h4>Talent signals used</h4>
          {Object.entries(scores).map(([axis, score]) => (
            <div className="s-between s-small" key={axis}>
              <span>{axis}</span>
              <b>{score}/100</b>
            </div>
          ))}
          <p className="s-small">
            Available weights: target 40%, relevant talent 20%, latest sprint
            accuracy 25%, error mastery 15%. Missing prep weights are omitted
            and the remaining weights normalised. Eligibility uses only sample
            stream/target thresholds, not real admissions criteria.
          </p>
        </aside>
        <div className="s-stack">
          <p className="s-small" aria-live="polite">
            {eligible.length} sample match{eligible.length !== 1 ? "es" : ""}{" "}
            meet your stream and target criteria.
          </p>
          {!eligible.length && (
            <section className="s-card s-empty">
              <ShieldCheck />
              <h3>No sample matches yet.</h3>
              <p>
                The {session.stream} sample requires at least{" "}
                {
                  collegeSamples.find((c) => c.stream === session.stream)
                    ?.threshold
                }
                %. Adjust the target to explore; never treat this as a real
                cutoff.
              </p>
            </section>
          )}
          {eligible.map((college) => {
            const { fit, signals } = collegePrepFit(
              session.target,
              scores[college.axis],
              readiness.accuracy,
              readiness.mastery,
            );
            return (
              <article className="s-card s-college" key={college.id}>
                <div className="s-between">
                  <span className="s-chip green">
                    <ShieldCheck size={14} /> SAMPLE CRITERIA CHECKED
                  </span>
                  <span className="s-small">FICTIONAL INSTITUTION</span>
                </div>
                <h3>{college.name}</h3>
                <p>
                  {college.city} · {college.course}
                </p>
                <strong className="s-college-fit">
                  {fit}% <small>Prep + {college.focus} Interest Fit</small>
                </strong>
                <p className="s-small">
                  {signals
                    .map(
                      (signal) =>
                        `${signal.label}: ${signal.value}/100 × ${signal.percent}%`,
                    )
                    .join(" · ")}{" "}
                  (rounded display weights)
                </p>
                <ul className="s-checks">
                  <li>
                    <Check size={15} /> {session.stream} stream aligns with this
                    programme
                  </li>
                  <li>
                    <Check size={15} /> Target {session.target}% ≥ sample
                    threshold {college.threshold}%
                  </li>
                  <li>
                    <Check size={15} /> {college.axis} radar signal:{" "}
                    {scores[college.axis]}/100
                  </li>
                  <li>
                    <Check size={15} /> No personal contact details collected or
                    shared
                  </li>
                </ul>
                <Link
                  className="s-button"
                  to={`/college-discovery/${college.id}`}
                >
                  Open Full Profile in EDUROUTE College Portal{" "}
                  <ArrowUpRight size={16} />
                </Link>
              </article>
            );
          })}
          <section className="s-card s-spam">
            <PhoneOff />
            <div>
              <h3>Unverified admission calls: blocked in this demo.</h3>
              <p>
                3 simulated requests rejected: unknown caller, unverified fees,
                and guaranteed-seat pitch. This is a visual simulation, not
                access to your phone or call history.
              </p>
            </div>
          </section>
        </div>
      </div>
      <div className="s-bridge-banner">
        <ShieldCheck size={32} />
        <div>
          <h3>Verified Criteria Match — Zero Spam Guarantee</h3>
          <p>
            Exhibition simulation: fictional colleges, sample criteria, and
            simulated blocked calls. No real verification or call-blocking
            service is active.
          </p>
        </div>
        <span className="s-chip">DEMO ONLY</span>
      </div>
    </>
  );
}
export function CollegeProfilePreview() {
  const { id } = useParams();
  const college = collegeSamples.find((item) => item.id === id);
  return (
    <div className="school-app school-focus">
      <header className="s-preview-header">
        <Link className="s-brand" to="/">
          EDUROUTE <span>College Portal</span>
        </Link>
        <Link className="s-button secondary" to="/school/bridge">
          ← Back to School Bridge
        </Link>
      </header>
      <main className="s-main">
        <span className="s-chip">
          EXHIBITION PROFILE PREVIEW · FICTIONAL INSTITUTION
        </span>
        {college ? (
          <>
            <h1>{college.name}</h1>
            <p>
              {college.city} · {college.course}
            </p>
            <div className="s-two">
              <section className="s-card">
                <h2>Programme snapshot</h2>
                <p>{college.details}</p>
                <p>Illustrative fee: {college.fee}</p>
                <p>
                  Entry route: {college.stream} stream, with a sample threshold
                  of {college.threshold}% for demonstration only.
                </p>
              </section>
              <section className="s-card">
                <ShieldCheck size={32} />
                <h2>Verify before you apply.</h2>
                <p>
                  This fictional profile demonstrates the school-to-college
                  handoff. No real accreditation, placement results, or
                  admission availability is claimed.
                </p>
                <p>
                  For real applications, check official regulator records, the
                  institution's prospectus, total fees, and written refund
                  policies. Never pay a caller for a “guaranteed seat”.
                </p>
                <Link className="s-button" to="/">
                  Explore the main College Portal <ArrowUpRight size={16} />
                </Link>
              </section>
            </div>
          </>
        ) : (
          <>
            <h1>Sample college not found</h1>
            <Link to="/school/bridge">Return to sample matches</Link>
          </>
        )}
      </main>
    </div>
  );
}
