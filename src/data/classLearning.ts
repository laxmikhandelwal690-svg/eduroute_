import { apiGetStudentLearningProfile, apiSaveStudentLearningProfile } from '../utils/authApi';
import { getAuthToken } from '../utils/rbacAuth';
import { isAuthBypassEnabled } from '../utils/localDemoAuth';

export type StudentClass = 'Nursery' | 'LKG' | 'UKG' | `Class ${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12}`;
export type LearningBand = 'play' | 'adventure' | 'explorer' | 'board' | 'senior';
export type StudentPreferences = {
  className: StudentClass;
  board?: string;
  stream?: 'Science (PCM)' | 'Science (PCB)' | 'Commerce' | 'Arts/Humanities';
  favoriteSubjects: string[];
  pinnedFeatures: string[];
  updatedAt: string;
};

export const CLASS_GROUPS = [
  { title: 'Pre-primary', subtitle: 'A little wonder goes a long way', classes: ['Nursery', 'LKG', 'UKG'] as StudentClass[], icon: '🌈' },
  { title: 'Primary', subtitle: 'Build bright foundations', classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'] as StudentClass[], icon: '🧩' },
  { title: 'Middle school', subtitle: 'Explore how the world works', classes: ['Class 6', 'Class 7', 'Class 8'] as StudentClass[], icon: '🧭' },
  { title: 'Secondary', subtitle: 'Get ready for what comes next', classes: ['Class 9', 'Class 10'] as StudentClass[], icon: '🎓' },
  { title: 'Senior secondary', subtitle: 'Shape your academic future', classes: ['Class 11', 'Class 12'] as StudentClass[], icon: '🚀' },
];

export const getLearningBand = (value?: string): LearningBand | null => {
  if (!value) return null;
  if (['Nursery', 'LKG', 'UKG'].includes(value)) return 'play';
  const n = Number(value.replace('Class ', ''));
  if (n >= 1 && n <= 5) return 'adventure';
  if (n >= 6 && n <= 8) return 'explorer';
  if (n >= 9 && n <= 10) return 'board';
  if (n >= 11 && n <= 12) return 'senior';
  return null;
};

const STREAM_SUBJECTS: Record<NonNullable<StudentPreferences['stream']>, string[]> = {
  'Science (PCM)': ['Physics', 'Chemistry', 'Mathematics', 'JEE preparation'],
  'Science (PCB)': ['Physics', 'Chemistry', 'Biology', 'NEET preparation'],
  Commerce: ['Accountancy', 'Business Studies', 'Economics', 'Financial literacy'],
  'Arts/Humanities': ['History', 'Political Science', 'Geography', 'Psychology', 'Sociology'],
};

export const getSubjects = (profile: StudentPreferences): string[] => {
  const n = Number(profile.className.replace('Class ', ''));
  if (n >= 11 && profile.stream) return STREAM_SUBJECTS[profile.stream];
  if (n >= 9) return ['Mathematics', 'Science', 'English', 'Social Science', 'Hindi', 'Computer Science'];
  if (n >= 6) return ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science', 'Computer Science'];
  if (n >= 1) return ['Mathematics', 'English', 'Hindi', 'Environmental Studies', 'Science basics', 'Creative studio'];
  return ['Alphabets & phonics', 'Numbers', 'Colours & shapes', 'Animals & nature', 'Hindi basics', 'Rhymes & stories'];
};

const PROFILE_KEY = 'eduroute:student-learning-profile:v1';
const userKey = () => {
  try {
    const auth = JSON.parse(localStorage.getItem('eduroute:auth-user') || 'null');
    return auth?.id || auth?.email || 'guest';
  } catch { return 'guest'; }
};
const normalizeStudentPreferences = (value: unknown): StudentPreferences | null => {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Partial<StudentPreferences>;
  const validClasses = CLASS_GROUPS.flatMap((group) => group.classes) as string[];
  if (!raw.className || !validClasses.includes(raw.className)) return null;
  return {
    className: raw.className,
    board: typeof raw.board === 'string' ? raw.board : undefined,
    stream: typeof raw.stream === 'string' ? raw.stream as StudentPreferences['stream'] : undefined,
    favoriteSubjects: Array.isArray(raw.favoriteSubjects) ? raw.favoriteSubjects.filter((item): item is string => typeof item === 'string').slice(0, 20) : [],
    pinnedFeatures: Array.isArray(raw.pinnedFeatures) ? raw.pinnedFeatures.filter((item): item is string => typeof item === 'string').slice(0, 20) : [],
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date(0).toISOString(),
  };
};

const saveLocalPreferences = (profile: StudentPreferences, notify = true) => {
  try {
    const all = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}');
    all[userKey()] = profile;
    localStorage.setItem(PROFILE_KEY, JSON.stringify(all));
    if (notify && typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('eduroute:student-profile-updated'));
  } catch { /* keep the in-memory UI usable when storage is unavailable */ }
};

export const readStudentPreferences = (): StudentPreferences | null => {
  try {
    const all = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}');
    return normalizeStudentPreferences(all[userKey()]);
  } catch { return null; }
};

/** Fetch the account-backed record when available; local storage remains the offline fallback. */
export const syncStudentPreferences = async (): Promise<StudentPreferences | null> => {
  const local = readStudentPreferences();
  if (isAuthBypassEnabled() || !getAuthToken()) return local;
  try {
    const response = await apiGetStudentLearningProfile();
    const remote = normalizeStudentPreferences(response.data);
    if (remote) {
      if (local && local.updatedAt > remote.updatedAt) {
        await apiSaveStudentLearningProfile(local as unknown as Record<string, unknown>);
        return local;
      }
      saveLocalPreferences(remote);
      return remote;
    }
    if (local) {
      await apiSaveStudentLearningProfile(local as unknown as Record<string, unknown>);
    }
  } catch { /* backend unavailable: use the account-keyed local fallback */ }
  return local;
};

export const saveStudentPreferences = (profile: StudentPreferences) => {
  saveLocalPreferences(profile);
  if (!isAuthBypassEnabled() && getAuthToken()) {
    void apiSaveStudentLearningProfile(profile as unknown as Record<string, unknown>).catch(() => {
      /* locally saved copy remains available until server sync is restored */
    });
  }
};

export const needsYoungLearnerPrivacyGuard = (profile: StudentPreferences | null) => {
  const band = getLearningBand(profile?.className);
  return band === 'play' || band === 'adventure' || band === 'explorer';
};

export const isPersonalInfoPrompt = (message: string) =>
  /\b(my (?:phone|mobile|email|home address|password)|where i live|my address|share my (?:number|email|address)|secret password)\b/i.test(message) ||
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(message) ||
  /(?:\+?\d[\d\s().-]{8,}\d)/.test(message);

export const getBuddyLearningContext = (profile: StudentPreferences | null) => {
  if (!profile) return '';
  const band = getLearningBand(profile.className);
  const subjects = getSubjects(profile).join(', ');
  const details = [profile.className, profile.board, profile.stream].filter(Boolean).join(' · ');
  if (band === 'play') return `[Learning context: ${details}. The learner is a young child. Use one short, warm sentence at a time, simple vocabulary, gentle encouragement and age-appropriate learning activities. Never request personal details or direct the child outside this learning activity. Subjects: ${subjects}.]\n`;
  if (band === 'adventure') return `[Learning context: ${details}. The learner is in primary school. Explain simply and positively, offer small steps and encourage effort. Subjects: ${subjects}.]\n`;
  return `[Learning context: ${details}. Give age-appropriate, step-by-step study explanations and practice support, tailored to these subjects: ${subjects}.]\n`;
};

export const getBandCopy = (band: LearningBand) => ({
  play: { label: 'Little learners', title: 'A world of wonder awaits!', note: 'Play, listen and discover something new today.', mascot: '🦊', accent: '#f9738f' },
  adventure: { label: 'Junior explorers', title: 'Your next learning adventure', note: 'Every little step unlocks a big new idea.', mascot: '🦁', accent: '#f59e0b' },
  explorer: { label: 'Explorer mode', title: 'Curiosity looks good on you.', note: 'Connect ideas, build skills and keep your streak alive.', mascot: '🧭', accent: '#0ea5e9' },
  board: { label: 'Exam preparation', title: 'Make today count.', note: 'A focused plan turns preparation into progress.', mascot: '✦', accent: '#6366f1' },
  senior: { label: 'Advanced learning', title: 'Build the future you want.', note: 'Your subjects, goals and career journey—together.', mascot: '↗', accent: '#7c3aed' },
}[band]);
