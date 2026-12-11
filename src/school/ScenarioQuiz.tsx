import { FlowStrip } from "./SchoolVisuals";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { gradeDecks, discoveryGrade } from "./gradeContent";
import { useSchool } from "./SchoolState";
export default function ScenarioQuiz() {
  const { session, update } = useSchool();
  const [review, setReview] = useState<number | null>(null);
  const index = review ?? Math.min(session.answers.length, 4);
  const deck = gradeDecks[discoveryGrade(session.grade)];
  const scenarios = deck.scenarios;
  const scenario = scenarios[index];
  const junior = session.grade <= 8;
  const hinglish = junior && session.language === "hinglish";
  const copy = hinglish
    ? scenario.hinglish
    : {
        title: scenario.title,
        story: scenario.story,
        options: scenario.options.map((option) => option.text),
      };
  const complete = session.answers.length === 5 && review === null;
  function answer(choice: number) {
    const answers = [...session.answers];
    answers[index] = choice;
    update({ answers });
    setReview(null);
  }
  return (
    <section className="s-card quiz-card">
      <FlowStrip
        steps={
          hinglish
            ? ["Choice chuno", "Signals dekho", "Naya clue paao"]
            : ["Choose a response", "See your signals", "Discover a spark"]
        }
        complete={complete}
      />
      <span className="s-chip">
        Class {session.grade} · Level {deck.level} — {deck.focus}
      </span>
      <div className="s-between">
        <span className="s-eyebrow">
          {hinglish
            ? "SOCHO AUR EXPLORE KARO"
            : "YOUR CLASS DISCOVERY CHALLENGE"}
        </span>
        <span className="s-small">
          {complete ? "5 / 5 complete" : `CARD ${index + 1} / 5`}
        </span>
      </div>
      {junior && (
        <div
          className="s-language-toggle"
          role="group"
          aria-label="Scenario language"
        >
          <button
            type="button"
            aria-pressed={!hinglish}
            onClick={() => update({ language: "en" })}
          >
            English
          </button>
          <button
            type="button"
            aria-pressed={hinglish}
            onClick={() => update({ language: "hinglish" })}
          >
            Hinglish
          </button>
        </div>
      )}
      <div className="s-progress">
        {scenarios.map((_, i) => (
          <button
            key={i}
            disabled={i > session.answers.length}
            onClick={() => setReview(i)}
            aria-label={`Review scenario ${i + 1}`}
            className={i < session.answers.length ? "filled" : ""}
          />
        ))}
      </div>
      {complete ? (
        <div className="quiz-complete">
          <span className="s-big-icon">
            <Check />
          </span>
          <h2>
            {hinglish
              ? "Tumhari talents ki story abhi shuru hui hai!"
              : "You are more than one label."}
          </h2>
          <p>
            {hinglish
              ? "Tumhara radar ready hai! Neeche apna Skill Passport dekho aur naye ideas explore karo."
              : "Your radar is ready. Your Skill Passport is unlocked below. Keep exploring—these are interests, not labels."}
          </p>
          <a className="s-button" href="#skill-passport">
            {hinglish ? "Mera Skill Passport dekho" : "View My Skill Passport"}
          </a>
          <button
            className="s-button secondary"
            onClick={() => {
              update({ answers: [] });
              setReview(null);
            }}
          >
            <RotateCcw size={16} />{" "}
            {hinglish ? "Ek naya tareeka try karo" : "Try a different approach"}
          </button>
        </div>
      ) : (
        <>
          <div className="s-quiz-number">
            CLASS {session.grade} / CASE {scenario.icon}
          </div>
          <h2>{copy.title}</h2>
          <p>{copy.story}</p>
          <div className="s-choices">
            {scenario.options.map((option, i) => (
              <button
                key={option.text}
                aria-pressed={session.answers[index] === i}
                onClick={() => answer(i)}
              >
                <span>{String.fromCharCode(65 + i)}</span>
                {copy.options[i]}
                <ArrowRight size={17} />
              </button>
            ))}
          </div>
          <div className="s-between s-small">
            <span>
              {hinglish
                ? "Koi sahi-galat nahi. Bas tumhari soch!"
                : "No right answers. Just your instincts."}
            </span>
            {index > 0 && (
              <button onClick={() => setReview(index - 1)}>
                <ArrowLeft size={14} /> {hinglish ? "Peechhe" : "Back"}
              </button>
            )}
          </div>
        </>
      )}
      <p className="s-sr" aria-live="polite">
        {session.answers.length} scenarios answered. Talent radar updated.
      </p>
    </section>
  );
}
