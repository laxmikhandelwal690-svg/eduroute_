import { useState } from "react";
import {
  Award,
  Download,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useSchool } from "./SchoolState";
import { passportSummary } from "./passportModel";
export default function SkillPassport() {
  const { session, scores } = useSchool();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  if (session.grade >= 11) return null;
  const junior = session.grade <= 8;
  const summary = passportSummary(
    scores,
    session.answers.length,
    junior ? session.labCompleted.logic : session.labCompleted.business,
    junior,
    !junior && session.labCompleted.business,
    junior && session.curiosityStars.length > 0,
  );
  const displayName = name.trim() || "Curious Explorer";
  async function saveCard() {
    if (saving || !summary.unlocked) return;
    setSaving(true);
    setStatus("");
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 800;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");
      const gradient = ctx.createLinearGradient(0, 0, 1200, 800);
      gradient.addColorStop(0, "#122c30");
      gradient.addColorStop(1, "#171b38");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 1200, 800);
      ctx.strokeStyle = "#b6ed7870";
      ctx.lineWidth = 2;
      ctx.strokeRect(28, 28, 1144, 744);
      ctx.beginPath();
      ctx.arc(1120, 85, 240, 0, Math.PI * 2);
      ctx.strokeStyle = "#b6ed7818";
      ctx.lineWidth = 50;
      ctx.stroke();
      function text(
        value: string,
        x: number,
        y: number,
        size: number,
        color: string,
        weight = 500,
        width = 1020,
      ) {
        ctx!.fillStyle = color;
        while (size > 14) {
          ctx!.font = `${weight} ${size}px system-ui, sans-serif`;
          if (ctx!.measureText(value).width <= width) break;
          size--;
        }
        ctx!.fillText(value, x, y);
      }
      text("EDUROUTE School", 75, 100, 29, "#b6ed78", 800);
      text(
        "EXHIBITION EDITION  /  SKILL PASSPORT",
        75,
        145,
        19,
        "#a5b8c2",
        600,
      );
      text(displayName, 75, 250, 58, "#f3f6f8", 800);
      text(
        `CLASS ${session.grade}  ·  CURIOUS MINDS. CLEARER FUTURES.`,
        75,
        295,
        21,
        "#a5b8c2",
        600,
      );
      text("MY TALENT TRAIT", 75, 378, 18, "#b6ed78", 700);
      text(summary.title, 75, 440, 51, "#e5f7cd", 800);
      text(summary.source, 75, 485, 21, "#a5b8c2");
      text("RECOMMENDED STREAM TO EXPLORE", 75, 570, 18, "#b6ed78", 700);
      text(summary.stream, 75, 625, 40, "#f3f6f8", 750);
      text(
        "A souvenir of curiosity—not a prediction, certificate, or stream placement.",
        75,
        700,
        19,
        "#c6d2dd",
      );
      text(
        "Keep every path open. No account or phone number needed.",
        75,
        735,
        19,
        "#a5b8c2",
      );
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob(
          (value) =>
            value ? resolve(value) : reject(new Error("Image creation failed")),
          "image/png",
        ),
      );
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `eduroute-skill-passport-class-${session.grade}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      setStatus(
        "Your PNG card is ready. If your phone opens it in a new tab, long-press the image to save it.",
      );
    } catch {
      setStatus(
        "This browser could not create the image. You can still take a screenshot of your card below.",
      );
    } finally {
      setSaving(false);
    }
  }
  return (
    <section
      id="skill-passport"
      className="s-card s-passport-section"
      aria-label="Instant Skill Passport"
    >
      <div className="s-between">
        <span className="s-eyebrow">
          <Award size={16} /> YOUR TAKE-HOME SKILL PASSPORT
        </span>
        <span className={`s-chip ${summary.unlocked ? "green" : ""}`}>
          {summary.unlocked ? "UNLOCKED" : "ONE DISCOVERY AWAY"}
        </span>
      </div>
      <h3>A little proof of a big curiosity.</h3>
      {!summary.unlocked ? (
        <div className="s-passport-locked">
          <LockKeyhole size={25} />
          <p>
            Finish all five quiz cards{" "}
            {junior
              ? "or pass your class logic-lab tests"
              : "or run your stall experiment"}{" "}
            to unlock a free Skill Passport. No account needed.
          </p>
        </div>
      ) : (
        <>
          <label className="s-label" htmlFor="passport-nickname">
            Nickname for your card (optional)
            <input
              id="passport-nickname"
              maxLength={28}
              autoComplete="off"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Curious Explorer"
              aria-describedby="passport-privacy"
            />
          </label>
          <p id="passport-privacy" className="s-small">
            <ShieldCheck size={14} /> Use a nickname, not a full name. This name
            stays on this screen and your downloaded image; it is not saved or
            sent to Buddy.
          </p>
          <div
            className="s-passport-card"
            aria-label="Digital Skill Badge Card"
          >
            <div className="s-between">
              <b>
                EDUROUTE <span>School</span>
              </b>
              <Award size={30} />
            </div>
            <span className="s-passport-kicker">
              EXHIBITION EDITION · SKILL PASSPORT
            </span>
            <h3>{displayName}</h3>
            <span className="s-passport-grade">
              CLASS {session.grade} · KEEP ASKING “WHAT IF?”
            </span>
            <div className="s-passport-trait">
              <span>MY TALENT TRAIT</span>
              <h4>
                <Sparkles size={22} /> {summary.title}
              </h4>
              <small>{summary.source}</small>
            </div>
            <div className="s-passport-stream">
              <span>RECOMMENDED STREAM TO EXPLORE</span>
              <strong>{summary.stream}</strong>
            </div>
            <p>
              A souvenir of curiosity—not a certificate or stream placement. All
              paths stay open.
            </p>
          </div>
          <p className="s-small">{summary.footnote}</p>
          <button
            className="s-button"
            onClick={() => void saveCard()}
            disabled={saving}
          >
            <Download size={17} />{" "}
            {saving ? "Creating your card…" : "Save Card Image"}
          </button>
          <p className="s-small" role="status">
            {status}
          </p>
        </>
      )}
    </section>
  );
}
