import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Atom,
  Compass,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useSchool } from "./SchoolState";
import Roadmap, { SchoolLeaderboard } from "./Roadmap";
import { SectionHeading } from "./SchoolUI";
export default function SchoolLanding() {
  const { session, update } = useSchool();
  const navigate = useNavigate();
  function launch() {
    update({ started: true });
    navigate("/school/dashboard");
  }
  return (
    <>
      <section className="s-hero">
        <div className="s-hero-copy">
          <span className="s-live-label">
            <i /> THE FUTURE IS NOT ONE-SIZE-FITS-ALL
          </span>
          <h1>
            From School Discovery
            <br />
            to <em>College Success.</em>
          </h1>
          <p className="s-hero-tagline">
            Zero Peer Pressure. Zero Fake College Spam.
          </p>
          <p>
            Find what lights you up. Choose a stream with confidence. Meet your
            next chapter on your terms.
          </p>
          <div className="s-presets" aria-label="Quick demo presets">
            {[
              [7, "Class 6–8 Explorer"],
              [10, "Class 9–10 Stream Decider"],
              [12, "Class 11–12 Launchpad"],
            ].map(([grade, title]) => (
              <button
                key={grade}
                aria-pressed={
                  Number(grade) <= 8
                    ? session.grade <= 8
                    : Number(grade) === 10
                      ? session.grade >= 9 && session.grade <= 10
                      : session.grade >= 11
                }
                onClick={() => update({ grade: Number(grade) })}
              >
                {title}
              </button>
            ))}
          </div>
          <button className="s-button s-launch" onClick={launch}>
            <Zap size={19} /> Launch Live Exhibition Demo (No Login){" "}
            <ArrowRight size={18} />
          </button>
          <span className="s-hero-footnote">
            60 seconds to your first discovery · Saved on this browser ·{" "}
            {session.started
              ? "Continue your journey"
              : "No account. No phone number."}
          </span>
        </div>
        <div className="s-hero-art" aria-hidden="true">
          <div className="s-orbit orbit-one" />
          <div className="s-orbit orbit-two" />
          <div className="s-art-center">
            <Atom size={58} strokeWidth={1.3} />
            <strong>
              YOUR NEXT
              <br />
              <em>“WHAT IF?”</em>
            </strong>
            <small>STARTS HERE</small>
          </div>
          <div className="s-float float-one">
            <Compass size={22} />
            <div>
              Discover your spark<small>6 interests. Your own direction.</small>
            </div>
          </div>
          <div className="s-float float-two">
            <ShieldCheck size={22} />
            <div>
              Opportunity. Not spam.<small>Consent before connection.</small>
            </div>
          </div>
          <span className="s-art-dot dot-one" />
          <span className="s-art-dot dot-two" />
          <Sparkles className="s-art-spark" />
        </div>
      </section>
      <div className="s-trust-strip">
        <span>
          <FlaskConical size={18} /> DISCOVER THROUGH DOING
        </span>
        <span>
          <Compass size={18} /> STREAMS WITHOUT STEREOTYPES
        </span>
        <span>
          <ShieldCheck size={18} /> NO CONTACT DETAILS COLLECTED
        </span>
      </div>
      <SectionHeading
        eyebrow="ONE JOURNEY. THREE STARTING POINTS."
        title="Start where you are. Not where others expect."
      />
      <div className="s-three">
        {[
          {
            grade: 7,
            title: "The Explorer",
            subtitle: "CLASS 6–8",
            text: "Test your instincts in the School Fest Challenge. Find interests you did not know you had.",
            icon: <Compass />,
          },
          {
            grade: 10,
            title: "The Stream Decider",
            subtitle: "CLASS 9–10",
            text: "Compare subjects, careers and parent expectations—without locking your future into a label.",
            icon: <Sparkles />,
          },
          {
            grade: 12,
            title: "The Launchpad",
            subtitle: "CLASS 11–12",
            text: "Find weak spots, sharpen your strategy, and explore a transparent bridge to college.",
            icon: <Atom />,
          },
        ].map((item) => (
          <Link
            onClick={() => update({ grade: item.grade, started: true })}
            className="s-card s-entry"
            to="/school/dashboard"
            key={item.title}
          >
            <span className="s-zone-icon">{item.icon}</span>
            <span className="s-eyebrow">{item.subtitle}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span className="s-text-button">
              Step inside <ArrowRight size={16} />
            </span>
          </Link>
        ))}
      </div>
      <div className="s-two s-align-start">
        <Roadmap />
        <SchoolLeaderboard />
      </div>
    </>
  );
}
