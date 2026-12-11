import type { Scores } from "./data";
const traits: Record<keyof Scores, { title: string; stream: string }> = {
  Logic: { title: "Logic Detective", stream: "Science" },
  Creativity: { title: "Creative Story Builder", stream: "Humanities" },
  Finance: { title: "Future FinTech Builder", stream: "Commerce" },
  Science: { title: "Curious Science Explorer", stream: "Science" },
  Communication: { title: "Confident Communicator", stream: "Humanities" },
  Leadership: { title: "Team Trailblazer", stream: "Commerce" },
};
export function passportSummary(
  scores: Scores,
  answerCount: number,
  labComplete: boolean,
  junior: boolean,
  practiceBoost = false,
  curiosityBoost = false,
) {
  if (answerCount === 5) {
    const ranked = (Object.keys(scores) as (keyof Scores)[]).sort(
      (a, b) => scores[b] - scores[a],
    );
    const tied = ranked.filter((axis) => scores[axis] === scores[ranked[0]]);
    const sourceLabel = curiosityBoost
      ? "Quiz + curiosity signals"
      : practiceBoost
        ? "Quiz + lab signals"
        : "Quiz signals";
    return {
      unlocked: true,
      ...traits[ranked[0]],
      source:
        tied.length > 1
          ? `${sourceLabel} · joint top: ${tied.join(" + ")}`
          : `${sourceLabel} · ${ranked[0]}`,
      footnote:
        "Based on class discovery signals—not a validated aptitude assessment. Explore every stream.",
    };
  }
  return {
    unlocked: labComplete,
    title: junior ? "Logic Detective" : "Future FinTech Builder",
    stream: junior ? "Science" : "Commerce",
    source: junior
      ? "Earned by building and testing logic rules"
      : "Earned by running a business experiment",
    footnote:
      "Activity souvenir, not an aptitude result. Complete the quiz to discover more interest signals.",
  };
}
