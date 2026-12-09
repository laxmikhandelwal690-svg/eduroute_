/**
 * 📚 Classes registry — every class, one import.
 * The Classes pages (ClassLibrary / ClassDetail) read ONLY from here.
 */
import type { ClassContent } from './types';
import { CLASS_NURSERY } from './nursery';
import { CLASS_LKG } from './lkg';
import { CLASS_UKG } from './ukg';
import { CLASS_01 } from './class-01';
import { CLASS_02 } from './class-02';
import { CLASS_03 } from './class-03';
import { CLASS_04 } from './class-04';
import { CLASS_05 } from './class-05';
import { CLASS_06 } from './class-06';
import { CLASS_07 } from './class-07';
import { CLASS_08 } from './class-08';
import { CLASS_09 } from './class-09';
import { CLASS_10 } from './class-10';
import { CLASS_11 } from './class-11';
import { CLASS_12 } from './class-12';

export const ALL_CLASSES: ClassContent[] = [
  CLASS_NURSERY,
  CLASS_LKG,
  CLASS_UKG,
  CLASS_01,
  CLASS_02,
  CLASS_03,
  CLASS_04,
  CLASS_05,
  CLASS_06,
  CLASS_07,
  CLASS_08,
  CLASS_09,
  CLASS_10,
  CLASS_11,
  CLASS_12,
];

export const getClassById = (id?: string | null): ClassContent | undefined =>
  ALL_CLASSES.find((c) => c.id === id);

/** Match a stored classLevel label ("Class 6", "UKG", …) to its content. */
export const getClassByLabel = (label?: string | null): ClassContent | undefined => {
  const needle = (label || '').trim().toLowerCase();
  if (!needle) return undefined;
  return ALL_CLASSES.find((c) => c.label.toLowerCase() === needle);
};

export type { ClassContent, ClassChapter, ClassNote, ClassVideo } from './types';
