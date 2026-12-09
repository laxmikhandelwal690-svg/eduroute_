/**
 * Kid-section age identity (Nursery → Class 12).
 * Five genuinely different experiences — each with its own accent,
 * personality and navigation density. College section is untouched.
 */

export type AgeGroupKey = 'magic' | 'junior' | 'explorer' | 'excellence' | 'senior';

export type AgeGroup = {
  key: AgeGroupKey;
  /** Display name of the experience */
  label: string;
  /** Class labels that belong to this group */
  grades: string[];
  tagline: string;
  /** Primary accent hex */
  accent: string;
  /** Soft tinted background hex */
  accentSoft: string;
  /** Deep accent for text/gradient ends */
  accentDeep: string;
  emoji: string;
  /** Navigation density: youngest get big cozy targets */
  navDensity: 'cozy' | 'standard' | 'compact';
};

export const CLASS_OPTIONS: string[] = [
  'Nursery',
  'LKG',
  'UKG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
];

export const AGE_GROUPS: AgeGroup[] = [
  {
    key: 'magic',
    label: 'Magic Kids World',
    grades: ['Nursery', 'LKG', 'UKG'],
    tagline: 'Play, sing & discover',
    accent: '#ec4899',
    accentSoft: '#fdf2f8',
    accentDeep: '#be185d',
    emoji: '🧸',
    navDensity: 'cozy',
  },
  {
    key: 'junior',
    label: 'Junior Adventure',
    grades: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'],
    tagline: 'Learn by exploring',
    accent: '#f59e0b',
    accentSoft: '#fffbeb',
    accentDeep: '#b45309',
    emoji: '🚀',
    navDensity: 'cozy',
  },
  {
    key: 'explorer',
    label: 'Modern Explorer',
    grades: ['Class 6', 'Class 7', 'Class 8'],
    tagline: 'Discover how the world works',
    accent: '#0ea5e9',
    accentSoft: '#f0f9ff',
    accentDeep: '#0369a1',
    emoji: '🧭',
    navDensity: 'standard',
  },
  {
    key: 'excellence',
    label: 'Academic Excellence',
    grades: ['Class 9', 'Class 10'],
    tagline: 'Focus · Practice · Master',
    accent: '#6366f1',
    accentSoft: '#eef2ff',
    accentDeep: '#4338ca',
    emoji: '🎯',
    navDensity: 'standard',
  },
  {
    key: 'senior',
    label: 'Advanced Career Hub',
    grades: ['Class 11', 'Class 12'],
    tagline: 'Streams, exams & future paths',
    accent: '#8b5cf6',
    accentSoft: '#f5f3ff',
    accentDeep: '#6d28d9',
    emoji: '🎓',
    navDensity: 'compact',
  },
];

const GROUP_BY_KEY = Object.fromEntries(AGE_GROUPS.map((g) => [g.key, g])) as Record<
  AgeGroupKey,
  AgeGroup
>;

/** Map a stored class label (e.g. "Class 6", "UKG") to its age group. */
export function ageGroupForClass(classLevel?: string | null): AgeGroup {
  const label = (classLevel || '').trim();
  if (!label) return GROUP_BY_KEY.junior;
  const normalized = label.toLowerCase();
  if (['nursery', 'lkg', 'ukg', 'kg', 'prep'].some((k) => normalized.includes(k))) {
    return GROUP_BY_KEY.magic;
  }
  const match = normalized.match(/(\d+)/);
  if (match) {
    const num = Number(match[1]);
    if (num >= 1 && num <= 5) return GROUP_BY_KEY.junior;
    if (num >= 6 && num <= 8) return GROUP_BY_KEY.explorer;
    if (num >= 9 && num <= 10) return GROUP_BY_KEY.excellence;
    if (num >= 11 && num <= 12) return GROUP_BY_KEY.senior;
  }
  return GROUP_BY_KEY.junior;
}

export function getAgeGroup(key: AgeGroupKey): AgeGroup {
  return GROUP_BY_KEY[key] ?? GROUP_BY_KEY.junior;
}
