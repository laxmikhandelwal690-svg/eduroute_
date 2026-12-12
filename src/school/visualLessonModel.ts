export type LocalText = { en: string; hi: string };
export type VisualKind =
  | "plant"
  | "circuit"
  | "gravity"
  | "water"
  | "balance"
  | "timeline"
  | "network";
export type VisualLesson = {
  title: LocalText;
  kind: VisualKind;
  labels: [LocalText, LocalText, LocalText];
  steps: [
    { title: LocalText; explanation: LocalText; analogy: LocalText },
    { title: LocalText; explanation: LocalText; analogy: LocalText },
    { title: LocalText; explanation: LocalText; analogy: LocalText },
  ];
  quiz: {
    question: LocalText;
    options: [LocalText, LocalText, LocalText];
    correct: number;
    explanation: LocalText;
  };
};
const kinds: VisualKind[] = [
  "plant",
  "circuit",
  "gravity",
  "water",
  "balance",
  "timeline",
  "network",
];
/** Strict bounded content; never accepts executable SVG, HTML, URLs or styles. */
export function validateVisualLesson(raw: unknown): raw is VisualLesson {
  if (!raw || typeof raw !== "object") return false;
  const r = raw as Record<string, unknown>;
  const text = (v: unknown) =>
    !!v &&
    typeof v === "object" &&
    ["en", "hi"].every(
      (k) =>
        typeof (v as Record<string, unknown>)[k] === "string" &&
        (v as Record<string, string>)[k].trim().length > 0 &&
        (v as Record<string, string>)[k].length <= 750,
    );
  const triple = (v: unknown, check: (x: unknown) => boolean) =>
    Array.isArray(v) && v.length === 3 && v.every(check);
  if (
    !text(r.title) ||
    !kinds.includes(r.kind as VisualKind) ||
    !triple(r.labels, text) ||
    !triple(r.steps, (step) => {
      if (!step || typeof step !== "object") return false;
      const s = step as Record<string, unknown>;
      return text(s.title) && text(s.explanation) && text(s.analogy);
    })
  )
    return false;
  const q = r.quiz as Record<string, unknown> | undefined;
  return (
    !!q &&
    text(q.question) &&
    triple(q.options, text) &&
    Number.isInteger(q.correct) &&
    Number(q.correct) >= 0 &&
    Number(q.correct) < 3 &&
    text(q.explanation)
  );
}
export function topicKey(topic: string) {
  if (/black\s*hole|gravity|gravitation|bend.*light/i.test(topic))
    return "gravity";
  if (/photo.?synth|plant.*food|nutrition.*plant/i.test(topic)) return "plant";
  if (/circuit|electric|bulb|current/i.test(topic)) return "circuit";
  if (/water|evapor|rain|condens/i.test(topic)) return "water";
  if (/profit|loss|percent|discount|ratio|fraction/i.test(topic))
    return "balance";
  if (/algorithm|comput|code|AI\b|data|internet|network/i.test(topic))
    return "network";
  if (/history|timeline|source|past|civic|democra|government/i.test(topic))
    return "timeline";
  return null;
}
