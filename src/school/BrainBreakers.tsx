import { useState } from "react";
import { CheckCircle2, Puzzle, Award } from "lucide-react";
import { useSchool } from "./SchoolState";
import { SectionHeading } from "./SchoolUI";
const puzzles = [
  {
    title: "Pattern detective",
    question: "2, 6, 12, 20… What comes next?",
    options: ["28", "30", "40"],
    correct: 1,
    hint: "Look at the gaps: +4, +6, +8. What is the next gap?",
  },
  {
    title: "The fair-share challenge",
    question:
      "Three teams share 24 tokens equally. How many does each team get?",
    options: ["6", "12", "8"],
    correct: 2,
    hint: "Divide the total into three equal groups.",
  },
  {
    title: "Test like a scientist",
    question:
      "To test whether light affects plant growth, what should change between two otherwise similar groups?",
    options: [
      "Only the light",
      "Light, water and soil",
      "Only the plant names",
    ],
    correct: 0,
    hint: "A fair experiment changes one variable and keeps the others the same.",
  },
];
export default function BrainBreakers({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { session, setSession } = useSchool();
  const [feedback, setFeedback] = useState<Record<number, string>>({});
  return (
    <section>
      <SectionHeading
        eyebrow="BRAIN-BREAKER GAMES"
        title={
          compact
            ? "A quick win for your curious brain."
            : "Think. Try. Try differently."
        }
        text="Bite-sized challenges. No timer pressure, no lost points—just another way to think."
      />
      <div className={compact ? "s-three" : "s-stack"}>
        {puzzles.map((puzzle, id) => {
          const solved = session.gamesSolved.includes(id);
          return (
            <article className="s-card" key={puzzle.title}>
              <span className="s-chip">
                {solved ? <CheckCircle2 size={15} /> : <Puzzle size={15} />}{" "}
                {solved ? "SOLVED" : `CHALLENGE 0${id + 1}`}
              </span>
              <h3>{puzzle.title}</h3>
              <p>{puzzle.question}</p>
              <div className="s-choices">
                {puzzle.options.map((option, choice) => (
                  <button
                    key={option}
                    disabled={solved}
                    onClick={() => {
                      if (choice === puzzle.correct) {
                        setSession((previous) => ({
                          ...previous,
                          gamesSolved: [
                            ...new Set([...previous.gamesSolved, id]),
                          ],
                        }));
                        setFeedback((previous) => ({
                          ...previous,
                          [id]: "Solved! Your brain-breaker progress has been saved.",
                        }));
                      } else
                        setFeedback((previous) => ({
                          ...previous,
                          [id]: `Keep exploring. ${puzzle.hint}`,
                        }));
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <p className="s-small" aria-live="polite">
                {feedback[id] ||
                  (solved
                    ? `Nice work! ${puzzle.hint}`
                    : "Choose an answer to test your reasoning.")}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export function SkillBadges() {
  const { session } = useSchool();
  const badges = [
    {
      name: "First Spark",
      earned: session.answers.length > 0,
      description: "Answer your first School Fest scenario.",
    },
    {
      name: "Talent Explorer",
      earned: session.answers.length === 5,
      description: "Complete all five School Fest scenarios.",
    },
    {
      name: "Brain Breaker",
      earned: session.gamesSolved.length > 0,
      description: "Solve one brain-breaker challenge.",
    },
    {
      name: "Curiosity Champion",
      earned: session.gamesSolved.length === 3,
      description: "Solve all three mini-games.",
    },
  ];
  return (
    <>
      <SectionHeading
        eyebrow="YOUR SKILL BADGES"
        title="Celebrate the effort. Keep the curiosity."
        text="Badges reflect your real activity in this demo—not your marks or a ranking."
      />
      <div className="s-zone-grid">
        {badges.map((badge) => (
          <article className="s-card" key={badge.name}>
            <span className={`s-chip ${badge.earned ? "green" : ""}`}>
              <Award size={17} /> {badge.earned ? "EARNED" : "KEEP EXPLORING"}
            </span>
            <h3>{badge.name}</h3>
            <p>{badge.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
