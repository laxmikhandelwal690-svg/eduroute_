import type { AgeGroupKey } from '../../design/ageGroups';

/**
 * Kid-safe offline Buddy replies (frontend integration boundary).
 * Used only when the real Buddy API is unreachable — tone adapts to
 * the child's age group. Never claims to be a live model response.
 */

const YOUNG: Record<AgeGroupKey, boolean> = {
  magic: true,
  junior: true,
  explorer: false,
  excellence: false,
  senior: false,
};

export function kidBuddyFallback(message: string, group: AgeGroupKey): string {
  const m = message.toLowerCase().trim();
  const young = YOUNG[group];

  if (/^(hi|hello|hey|hii|hola|namaste)\b/.test(m)) {
    return young
      ? "Hi hi! I'm your learning buddy 🧸 Want to count to 20 together, or hear a little story?"
      : "Hey! I'm your learning buddy. Ask me about any subject — science, maths, English, or anything you're curious about.";
  }

  if (/(math|count|number|plus|minus|times|multiply|divide|\d+\s*[x+*]\s*\d+)/.test(m)) {
    return young
      ? "Numbers are so much fun! 🔢 Let's try: if you have 7 apples and eat 2, how many are left? Yes — 5! Want another one?"
      : "Let's solve it step by step ✏️ Write the sum here and I'll walk you through it — for example: 12 × 8 = ? (Hint: 10 × 8 = 80, then 2 × 8 = 16, so 96.)";
  }

  if (/(science|why|how|what is|explain|photosynthesis|planet|animal|plant|sky)/.test(m)) {
    return young
      ? "Great question! 🌈 The sky looks blue because sunlight bounces off the air — and plants drink water from the ground to grow big and green. What else shall we explore?"
      : "Curious mind! 🔬 Here's the short version: break the question into parts, learn the key words, then teach it back to me — that's how you really remember it. Which topic should we start with?";
  }

  if (/(story|rhyme|poem|sing|song)/.test(m)) {
    return young
      ? "🎵 Twinkle twinkle little star, how I wonder what you are! Up above the world so high, like a diamond in the sky. Want another rhyme?"
      : "Here's a mini story starter: 📖 'The last library on Earth kept one book that wrote itself…' Continue it in your notebook — first paragraph wins!";
  }

  if (/(exam|test|board|revision|study|plan)/.test(m)) {
    return "Here's a simple study plan 📅 (1) Revise one tough topic for 25 minutes, (2) take a short break, (3) solve 5 practice questions, (4) write down anything you got wrong. Repeat twice and you're done for today!";
  }

  if (/(career|job|future|stream|college|jEE|neet|engineer|doctor)/.test(m)) {
    return "Thinking ahead is awesome 🚀 Pick one small step today: explore a subject you enjoy, watch one career video, and note two careers that sound interesting. Bring that list back and we'll compare them.";
  }

  return young
    ? "Ooh, interesting! 🌟 Tell me more — or tap one of the suggestion chips so we can learn together."
    : "Interesting! Tell me a bit more about what you mean, or pick a suggestion above — I'll break it down step by step.";
}
