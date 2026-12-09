/**
 * Kid-section gamification store (local-first, clearly client-side).
 * Stars, streaks and badges are earned through real actions:
 * quizzes completed, videos watched, daily visits. When a backend for
 * kid rewards exists it can replace this boundary 1:1.
 */

export type KidRewardsState = {
  stars: number;
  streak: number;
  /** YYYY-MM-DD of last visit */
  lastVisit: string;
  quizzesCompleted: number;
  perfectQuizzes: number;
  videosWatched: number;
  badges: string[];
};

const STORAGE_KEY = 'eduroute:kid-rewards-v1';

export type BadgeDef = {
  id: string;
  emoji: string;
  label: string;
  note: string;
  earned: (s: KidRewardsState) => boolean;
};

export const KID_BADGES: BadgeDef[] = [
  { id: 'welcome', emoji: '🌟', label: 'First Day Star', note: 'Open your kid home', earned: () => true },
  { id: 'quiz-1', emoji: '🧠', label: 'Quiz Starter', note: 'Finish your first quiz', earned: (s) => s.quizzesCompleted >= 1 },
  { id: 'quiz-perfect', emoji: '🏆', label: 'Perfect Score', note: 'Get every answer right', earned: (s) => s.perfectQuizzes >= 1 },
  { id: 'star-10', emoji: '⭐', label: 'Star Collector', note: 'Earn 10 stars', earned: (s) => s.stars >= 10 },
  { id: 'video-1', emoji: '🎬', label: 'Movie Learner', note: 'Watch your first video lesson', earned: (s) => s.videosWatched >= 1 },
  { id: 'streak-3', emoji: '🔥', label: 'On Fire', note: 'Learn 3 days in a row', earned: (s) => s.streak >= 3 },
];

const hasStorage = typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function defaultState(): KidRewardsState {
  return {
    stars: 0,
    streak: 0,
    lastVisit: '',
    quizzesCompleted: 0,
    perfectQuizzes: 0,
    videosWatched: 0,
    badges: [],
  };
}

export function readKidRewards(): KidRewardsState {
  if (!hasStorage) return defaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...(JSON.parse(raw) as Partial<KidRewardsState>) };
  } catch {
    return defaultState();
  }
}

function write(state: KidRewardsState): void {
  if (!hasStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

/** Daily visit: keeps the streak alive. Returns badges newly earned. */
export function recordKidVisit(): string[] {
  const state = readKidRewards();
  const today = todayKey();
  if (state.lastVisit === today) return [];
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  state.streak = state.lastVisit === yesterday ? state.streak + 1 : 1;
  state.lastVisit = today;
  return commit(state);
}

/** Award stars + record an action; returns newly earned badge ids. */
export function awardKidAction(
  action: 'quiz' | 'perfect-quiz' | 'video',
  stars: number,
): { starsGained: number; newBadges: string[] } {
  const state = readKidRewards();
  if (action === 'quiz') state.quizzesCompleted += 1;
  if (action === 'perfect-quiz') state.perfectQuizzes += 1;
  if (action === 'video') state.videosWatched += 1;
  state.stars += stars;
  const newBadges = commit(state);
  return { starsGained: stars, newBadges };
}

function commit(state: KidRewardsState): string[] {
  const before = new Set(state.badges);
  const earned = KID_BADGES.filter((b) => b.earned(state));
  const fresh = earned.filter((b) => !before.has(b.id)).map((b) => b.id);
  state.badges = [...before, ...fresh];
  write(state);
  return fresh;
}

/** Fire confetti unless the user prefers reduced motion. */
export function celebrate(reducedMotion: boolean): void {
  if (reducedMotion) return;
  import('canvas-confetti')
    .then(({ default: confetti }) => {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#8b5cf6', '#0ea5e9', '#ec4899', '#10b981'],
      });
    })
    .catch(() => {
      /* confetti is a nice-to-have */
    });
}
