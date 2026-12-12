import { useEffect, useMemo, useState } from "react";
import { QrCode, ShieldCheck, Award } from "lucide-react";
import QRCode from "qrcode";
import { useSchool } from "./SchoolState";
import { useJourney } from "./useJourney";
import { examQuestions } from "./examData";
import { sprintSummary } from "./sprintModel";
import { buildHolisticCompetencies, holisticQrPayload, holisticQrText } from "./holisticPassportModel";

export default function ParakhSkillPassport() {
  const { session, scores } = useSchool();
  const { entries } = useJourney(session.grade);
  const hi = session.language === "hinglish";
  const say = (en: string, h: string) => (hi ? h : en);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrError, setQrError] = useState("");

  const sprintResults = Object.entries(session.sprints)
    .map(([stream, sprint]) => ({ stream, result: sprintSummary(sprint, examQuestions[stream as keyof typeof examQuestions]) }))
    .filter((s) => s.result.submitted);
  const bestSprint = sprintResults.sort((a, b) => b.result.accuracy - a.result.accuracy)[0];
  const creationEarned = entries.some((e) => e.id === `creation-crystal:v1:${session.grade}`);

  const input = useMemo(() => ({
    grade: session.grade,
    scores,
    answersCount: session.answers.length,
    curiosityStars: session.curiosityStars.length,
    gamesSolved: session.gamesSolved.length,
    creationEarned,
    logicLabComplete: session.labCompleted.logic,
    businessLabComplete: session.labCompleted.business,
    sprintAccuracy: bestSprint?.result.accuracy ?? null,
    journalCount: entries.length,
    stream: session.grade >= 11 ? session.stream : undefined,
  }), [session, scores, creationEarned, bestSprint, entries.length]);

  const competencies = useMemo(() => buildHolisticCompetencies(input), [input]);
  const qrText = useMemo(() => holisticQrText(input), [input]);
  const payload = useMemo(() => holisticQrPayload(input), [input]);

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(qrText, { margin: 1, width: 220, errorCorrectionLevel: "M", color: { dark: "#111827", light: "#ffffff" } })
      .then((url) => { if (!cancelled) { setQrDataUrl(url); setQrError(""); } })
      .catch(() => { if (!cancelled) { setQrDataUrl(""); setQrError(say("QR could not be generated in this browser.", "Is browser mein QR generate nahi ho paya.")); } });
    return () => { cancelled = true; };
  }, [qrText, hi]);

  return (
    <section className="s-parakh s-card" aria-label={say("PARAKH Holistic Skill Passport", "PARAKH Holistic Skill Passport")}>
      <div className="s-parakh-head">
        <div>
          <span className="s-eyebrow"><Award size={14} /> {say("NEP 2020 / PARAKH-STYLE HOLISTIC COMPETENCY CARD", "NEP 2020 / PARAKH-STYLE HOLISTIC COMPETENCY CARD")}</span>
          <h2>{say("A fuller picture of how you learn.", "Tum kaise seekhte ho, uski fuller picture.")}</h2>
          <p>{say("This snapshot shows practice signals across competencies — not marks, rank, or a certificate.", "Yeh snapshot competencies ke practice signals dikhata hai — marks, rank, ya certificate nahi.")}</p>
        </div>
        <span className="s-chip green"><ShieldCheck size={14} /> {say("Offline QR jury card", "Offline QR jury card")}</span>
      </div>

      <div className="s-parakh-layout">
        <div className="s-parakh-card">
          <div className="s-parakh-card-top">
            <div>
              <strong>EDUROUTE School</strong>
              <span>{say("Holistic Skill Passport", "Holistic Skill Passport")}</span>
            </div>
            <div className="s-parakh-grade">Class {session.grade}{session.grade >= 11 ? ` · ${session.stream}` : ""}</div>
          </div>

          <div className="s-parakh-competencies">
            {competencies.map((comp) => (
              <div key={comp.id} className="s-parakh-competency">
                <div className="s-parakh-competency-row">
                  <span>{comp.label}</span>
                  <b>{comp.value}/100</b>
                </div>
                <div className="s-parakh-bar" aria-hidden="true"><div style={{ width: `${comp.value}%` }} /></div>
                <small>{comp.evidence}</small>
              </div>
            ))}
          </div>

          <p className="s-small s-parakh-footnote">{say("Evidence is based on local demo activity in this browser. It is an illustrative NEP-style competency snapshot, not an official PARAKH certificate.", "Evidence is browser ki local demo activity par based hai. Yeh illustrative NEP-style competency snapshot hai, official PARAKH certificate nahi.")}</p>
        </div>

        <div className="s-parakh-qr">
          <div className="s-parakh-qr-head">
            <QrCode size={18} />
            <div>
              <strong>{say("Scan for jury / exhibition summary", "Jury / exhibition summary scan karo")}</strong>
              <p>{say("Offline-generated compact JSON payload. No personal name or phone number is included.", "Offline-generated compact JSON payload. Personal name ya phone number include nahi hai.")}</p>
            </div>
          </div>
          {qrDataUrl ? (
            <img src={qrDataUrl} alt={say("QR code containing a compact skill summary", "Compact skill summary wala QR code")} className="s-parakh-qr-image" width={220} height={220} />
          ) : (
            <div className="s-parakh-qr-fallback" role="status">{qrError || say("Generating QR…", "QR ban raha hai…")}</div>
          )}
          <details className="s-parakh-payload">
            <summary>{say("View compact summary payload", "Compact summary payload dekho")}</summary>
            <pre>{JSON.stringify(payload, null, 2)}</pre>
          </details>
        </div>
      </div>
    </section>
  );
}
