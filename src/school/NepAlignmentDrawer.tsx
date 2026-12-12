import { useState } from "react";
import { X, Sparkles } from "lucide-react";
import { NEP_PILLARS, nepActivitiesForGrade } from "./nepAlignment";

export default function NepAlignmentDrawer({ grade, language }: { grade: number; language: "en" | "hi" }) {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    try { return localStorage.getItem("eduroute-nep-pill-dismissed") === "1"; } catch { return false; }
  });
  const activities = nepActivitiesForGrade(grade);
  const hi = language === "hi";
  const say = (en: string, h: string) => (hi ? h : en);

  if (dismissed && !open) {
    return (
      <div className="s-nep-pill-wrap">
        <button className="s-nep-pill s-nep-pill-quiet" onClick={() => { setDismissed(false); setOpen(true); try { localStorage.removeItem("eduroute-nep-pill-dismissed"); } catch {} }}>
          <Sparkles size={14} /> {say("NEP 2020", "NEP 2020")}
        </button>
      </div>
    );
  }

  return (
    <div className="s-nep-pill-wrap">
      <div className="s-nep-pill-row">
        <button className="s-nep-pill" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="nep-alignment-drawer">
          <Sparkles size={14} /> {say("NEP 2020 Alignment", "NEP 2020 Alignment")}
        </button>
        <button className="s-nep-dismiss" aria-label={say("Dismiss NEP alignment pill", "NEP pill hatao")} onClick={() => { setOpen(false); setDismissed(true); try { localStorage.setItem("eduroute-nep-pill-dismissed", "1"); } catch {} }}>
          <X size={14} />
        </button>
      </div>
      {open && (
        <div id="nep-alignment-drawer" className="s-nep-drawer" role="region" aria-label={say("NEP 2020 alignment", "NEP 2020 alignment")}>
          <div className="s-nep-drawer-head">
            <div>
              <strong>{say("Why this lab matters", "Yeh lab kyun important hai")}</strong>
              <p>{say("Mapped to NEP 2020 pillars — shown for transparency, not as certification.", "NEP 2020 pillars se mapped — transparency ke liye, certification ke liye nahi.")}</p>
            </div>
            <button className="s-nep-dismiss" aria-label={say("Close", "Band karo")} onClick={() => setOpen(false)}><X size={16} /></button>
          </div>
          <div className="s-nep-pillars">
            {NEP_PILLARS.map((pillar) => (
              <span key={pillar.id} className="s-nep-pillar-tag">{pillar.short}</span>
            ))}
          </div>
          <div className="s-nep-activity-list">
            {activities.map((activity) => (
              <div key={activity.id} className="s-nep-activity">
                <div className="s-nep-activity-top">
                  <strong>{say(activity.title.en, activity.title.hi)}</strong>
                  <span className="s-chip">Class {activity.grades}</span>
                </div>
                <p>{say(activity.note.en, activity.note.hi)}</p>
                <div className="s-nep-activity-pills">
                  {activity.pillars.map((pillarId) => {
                    const pillar = NEP_PILLARS.find((p) => p.id === pillarId);
                    return <span key={pillarId} className="s-nep-mini">{pillar?.short ?? pillarId}</span>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
