/**
 * 📚 Classes section content model.
 * Each class (Nursery → Class 12) has its OWN file in this folder with
 * its chapters, notes and videos — nothing lives in the dashboard or in
 * general pages; the Classes pages read only from here.
 */
import type { AgeGroupKey } from '../../../../design/ageGroups';

export type ClassNote = {
  id: string;
  title: string;
  points: string[];
};

export type ClassVideo = {
  id: string;
  title: string;
  /** YouTube search topic — the real watch action */
  topic: string;
  duration: string;
};

export type ClassChapter = {
  id: string;
  subject: string;
  subjectEmoji: string;
  title: string;
  summary: string;
  notes: ClassNote[];
  videos: ClassVideo[];
};

export type ClassSubjectCard = {
  emoji: string;
  name: string;
  note: string;
};

export type ClassFeature = {
  id: string;
  emoji: string;
  title: string;
  note: string;
  /** Must point inside the kid section (/kid/…) */
  to: string;
};

/**
 * EVERY class has its own dashboard config (stored in its own folder)
 * so class dashboards are never merged or shared.
 */
export type ClassDashboard = {
  headline: string;
  focus: string;
  subjects: ClassSubjectCard[];
  features: ClassFeature[];
  tip: string;
  /** Optional countdown widget (board classes) */
  countdown?: { label: string };
};

export type ClassContent = {
  id: string;
  label: string;
  emoji: string;
  ageGroup: AgeGroupKey;
  tagline: string;
  chapters: ClassChapter[];
  dashboard: ClassDashboard;
};

/* Compact builders used by the per-class files */
export const note = (id: string, title: string, points: string[]): ClassNote => ({
  id,
  title,
  points,
});

export const vid = (id: string, title: string, topic: string, duration: string): ClassVideo => ({
  id,
  title,
  topic,
  duration,
});

export const ch = (
  id: string,
  subject: string,
  subjectEmoji: string,
  title: string,
  summary: string,
  notes: ClassNote[],
  videos: ClassVideo[],
): ClassChapter => ({ id, subject, subjectEmoji, title, summary, notes, videos });
