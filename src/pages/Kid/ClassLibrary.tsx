import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Layers } from 'lucide-react';

import { ALL_CLASSES, getClassByLabel } from './content/classes';
import { getStudentPrefs } from '../../utils/studentPrefs';
import {
  KidPage,
  SectionTitle,
  staggerItem,
  useKidAge,
} from './parts';

/**
 * 📚 /kid/classes — the Classes section home.
 * Its own page (NOT part of the dashboard): every class from Nursery to
 * Class 12 with its chapters, notes and videos stored in content/classes/.
 */
export const ClassLibrary = () => {
  const group = useKidAge();
  const prefs = getStudentPrefs();
  const myClass = getClassByLabel(prefs?.classLevel);

  return (
    <KidPage>
      <motion.div variants={staggerItem} className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Classes</h1>
          <p className="mt-1 text-sm font-semibold" style={{ color: group.accent }}>
            <Layers className="mr-1 inline h-4 w-4" aria-hidden />
            Every class · chapters · notes · videos — all in one place
          </p>
        </div>
        {myClass && (
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black text-white shadow-md"
            style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
          >
            {myClass.emoji} You are in {myClass.label}
          </span>
        )}
      </motion.div>

      <div className="mt-6">
        <SectionTitle accent={group.accentDeep}>Pick a class</SectionTitle>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_CLASSES.map((cls) => {
            const isMine = myClass?.id === cls.id;
            const subjects = Array.from(new Set(cls.chapters.map((c) => c.subject)));
            return (
              <motion.div key={cls.id} variants={staggerItem}>
                <Link
                  to={`/kid/classes/${cls.id}`}
                  className={`group flex h-full flex-col rounded-2xl border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:bg-slate-900 ${
                    isMine
                      ? 'border-transparent ring-2'
                      : 'border-slate-200/80 dark:border-white/10'
                  }`}
                  style={
                    isMine
                      ? ({ '--tw-ring-color': group.accent } as React.CSSProperties)
                      : undefined
                  }
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl"
                      style={{
                        background: isMine
                          ? `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})`
                          : group.accentSoft,
                      }}
                      aria-hidden
                    >
                      {cls.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-base font-black tracking-tight">
                        {cls.label}
                        {isMine && (
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-black text-white"
                            style={{ background: group.accent }}
                          >
                            YOU
                          </span>
                        )}
                      </p>
                      <p className="truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {cls.tagline}
                      </p>
                    </div>
                    <ArrowRight
                      className="ml-auto h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500"
                      aria-hidden
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {subjects.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="rounded-md px-2 py-1 text-[10px] font-black"
                        style={{ background: group.accentSoft, color: group.accentDeep }}
                      >
                        {s}
                      </span>
                    ))}
                    {subjects.length > 4 && (
                      <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-black text-slate-500 dark:bg-white/10 dark:text-slate-400">
                        +{subjects.length - 4}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-slate-400 dark:text-slate-500">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden />
                    {cls.chapters.length} chapters · notes · videos
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </KidPage>
  );
};

export default ClassLibrary;
