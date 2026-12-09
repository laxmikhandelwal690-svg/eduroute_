/**
 * Kid-section student preferences (class selection from /explore/kid).
 * Local-first: stored in this browser and used to route students into
 * their age-appropriate kid experience. College students never set this,
 * so their original dashboard flow stays exactly as it was.
 */
import { ageGroupForClass, type AgeGroupKey } from '../design/ageGroups';

const STORAGE_KEY = 'eduroute:student-prefs-v1';

export type StudentPrefs = {
  classLevel: string;
  ageGroup: AgeGroupKey;
  /** Class 11–12 only */
  stream?: 'PCM' | 'PCB' | 'Commerce' | 'Arts';
  updatedAt: number;
};

const hasStorage = typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

export function getStudentPrefs(): StudentPrefs | null {
  if (!hasStorage) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudentPrefs;
    if (!parsed || typeof parsed.classLevel !== 'string' || !parsed.classLevel) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveStudentPrefs(classLevel: string, stream?: StudentPrefs['stream']): StudentPrefs {
  const prefs: StudentPrefs = {
    classLevel,
    ageGroup: ageGroupForClass(classLevel).key,
    ...(stream ? { stream } : {}),
    updatedAt: Date.now(),
  };
  if (hasStorage) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* storage unavailable — prefs stay in-memory for this session */
    }
  }
  return prefs;
}

export function updateStudentPrefs(patch: Partial<Omit<StudentPrefs, 'updatedAt'>>): StudentPrefs | null {
  const current = getStudentPrefs();
  if (!current) return null;
  const next: StudentPrefs = {
    ...current,
    ...patch,
    ageGroup: patch.classLevel ? ageGroupForClass(patch.classLevel).key : current.ageGroup,
    updatedAt: Date.now(),
  };
  if (hasStorage) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }
  return next;
}

export function clearStudentPrefs(): void {
  if (!hasStorage) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/** True when this browser belongs to a kid (Nursery → Class 12) student. */
export function isKidStudent(): boolean {
  return getStudentPrefs() !== null;
}

/** Kid home route — single source of truth for redirects. */
export const KID_HOME = '/kid/dashboard';
