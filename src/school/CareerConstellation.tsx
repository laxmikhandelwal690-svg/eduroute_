import { useMemo, useState } from "react";
import { Compass, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { useSchool } from "./SchoolState";
import { buildConstellation, careerMatchScore } from "./careerConstellationModel";

export default function CareerConstellation() {
  const { session, scores } = useSchool();
  const hi = session.language === "hinglish";
  const say = (en: string, h: string) => (hi ? h : en);
  const graph = useMemo(() => buildConstellation(), []);
  const [selected, setSelected] = useState(graph.careers[0].id);
  const selectedCareer = graph.careers.find((c) => c.id === selected) ?? graph.careers[0];

  const domainPositions: Record<string, { x: number; y: number }> = {
    stem: { x: 150, y: 70 },
    computing: { x: 360, y: 70 },
    arts: { x: 560, y: 95 },
    economics: { x: 120, y: 260 },
    vocational: { x: 360, y: 300 },
    communication: { x: 590, y: 260 },
  };
  const careerPositions: Record<string, { x: number; y: number }> = {
    "computational-designer": { x: 360, y: 140 },
    "climate-data-analyst": { x: 180, y: 170 },
    "biomedical-engineer": { x: 270, y: 230 },
    "fintech-builder": { x: 470, y: 190 },
    "sustainable-entrepreneur": { x: 280, y: 120 },
    "public-health-communicator": { x: 520, y: 250 },
  };

  const related = new Set(selectedCareer.domains);

  return (
    <section className="s-constellation s-card" aria-label={say("Multidisciplinary Career Constellation", "Multidisciplinary Career Constellation")}>
      <div className="s-constellation-head">
        <div>
          <span className="s-eyebrow"><Compass size={14} /> {say("NEP NO-SILO CAREER CONSTELLATION · CLASS 9–12", "NEP NO-SILO CAREER CONSTELLATION · CLASS 9–12")}</span>
          <h2>{say("No single box. Real careers mix skills.", "Koi single box nahi. Real careers skills mix karti hain.")}</h2>
          <p>{say("See how STEM, Arts/Design, Economics, and Vocational skills combine into modern careers — then connect to roadmaps and your skill gaps.", "Dekho STEM, Arts/Design, Economics aur Vocational skills modern careers kaise banati hain — phir roadmaps aur skill gaps se connect karo.")}</p>
        </div>
      </div>

      <div className="s-constellation-layout">
        <div className="s-constellation-graph">
          <svg viewBox="0 0 720 360" role="img" aria-label={say("Career constellation graph", "Career constellation graph")}>
            {graph.links.map((link) => {
              const a = domainPositions[link.source];
              const b = careerPositions[link.target];
              if (!a || !b) return null;
              const active = link.target === selectedCareer.id;
              return <line key={`${link.source}-${link.target}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={active ? "#a78bfa" : "rgba(148,163,184,0.28)"} strokeWidth={active ? 2.5 : 1.2} />;
            })}
            {graph.domains.map((domain) => {
              const pos = domainPositions[domain.id];
              const active = related.has(domain.id);
              return (
                <g key={domain.id} transform={`translate(${pos.x},${pos.y})`}>
                  <circle r={38} fill={active ? domain.color : "rgba(30,41,59,0.7)"} fillOpacity={active ? 0.22 : 0.7} stroke={domain.color} strokeWidth={active ? 2.5 : 1.2} />
                  <text textAnchor="middle" y={4} fontSize="11" fill="#e2e8f0" fontWeight="700">{domain.label}</text>
                </g>
              );
            })}
            {graph.careers.map((career) => {
              const pos = careerPositions[career.id];
              const active = career.id === selectedCareer.id;
              return (
                <g key={career.id} transform={`translate(${pos.x},${pos.y})`} onClick={() => setSelected(career.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setSelected(career.id); }} tabIndex={0} role="button" aria-pressed={active} style={{ cursor: "pointer" }}>
                  <circle r={active ? 34 : 28} fill={active ? "#1e293b" : "#111827"} stroke={active ? "#fbbf24" : "#64748b"} strokeWidth={active ? 2.5 : 1.2} />
                  <text textAnchor="middle" y={-2} fontSize="9.5" fill="#f8fafc" fontWeight="700">{career.label.split(" ").slice(0, 2).join(" ")}</text>
                  <text textAnchor="middle" y={11} fontSize="8.5" fill="#cbd5e1">{career.label.split(" ").slice(2).join(" ") || " "}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="s-constellation-detail">
          <span className="s-chip">{say("Selected career", "Selected career")}</span>
          <h3>{selectedCareer.label}</h3>
          <p>{selectedCareer.summary}</p>
          <div className="s-constellation-meta">
            <div><span>{say("Skill mix", "Skill mix")}</span><strong>{selectedCareer.domains.map((d) => graph.domains.find((x) => x.id === d)?.label).join(" + ")}</strong></div>
            <div><span>{say("Match with your signals", "Tumhare signals se match")}</span><strong>{careerMatchScore(selectedCareer, scores as unknown as Record<string, number>)}%</strong></div>
            <div><span>{say("EduRoute roadmap", "EduRoute roadmap")}</span><strong>{selectedCareer.roadmap}</strong></div>
          </div>
          <div className="s-constellation-skills">
            {selectedCareer.skills.map((skill) => <span key={skill} className="s-chip">{skill}</span>)}
          </div>
          <div className="s-constellation-links">
            <Link className="s-button secondary" to="/roadmaps">{say("Explore roadmaps", "Roadmaps dekho")} <ExternalLink size={14} /></Link>
            <Link className="s-button secondary" to="/skill-profile">{say("See skill gaps", "Skill gaps dekho")} <ExternalLink size={14} /></Link>
          </div>
          <p className="s-small">{say("This graph shows possibilities, not a fixed career label. Your path can combine multiple domains.", "Yeh graph possibilities dikhata hai, fixed label nahi. Tumhara path multiple domains mix kar sakta hai.")}</p>
        </div>
      </div>
    </section>
  );
}
