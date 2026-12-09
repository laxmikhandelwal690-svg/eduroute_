import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronDown,
  Clock,
  ExternalLink,
  NotebookPen,
  PlayCircle,
  Search,
  Video,
} from 'lucide-react';

import { cn } from '../../utils/cn';
import { getClassById } from './content/classes';
import {
  KidPage,
  staggerItem,
  useKidAge,
} from './parts';

/**
 * 📚 /kid/classes/:classId — ONE class, its chapters, notes & videos.
 * Reads only from content/classes/<class>. Nothing from the dashboard
 * or college pages lives here.
 */
export const ClassDetail = () => {
  const { classId } = useParams();
  const group = useKidAge();
  const cls = getClassById(classId);

  const [openChapter, setOpenChapter] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const chapters = useMemo(() => {
    if (!cls) return [];
    const q = query.trim().toLowerCase();
    if (!q) return cls.chapters;
    return cls.chapters.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.notes.some((n) => n.title.toLowerCase().includes(q)),
    );
  }, [cls, query]);

  if (!cls) {
    return (
      <KidPage>
        <motion.div variants={staggerItem} className="rounded-3xl border border-dashed border-slate-300 p-10 text-center dark:border-white/20">
          <p className="text-4xl" aria-hidden>🔍</p>
          <h1 className="mt-3 text-xl font-black">Class not found</h1>
          <p className="mt-1 text-sm font-semibold text-slate-500">
            That class doesn&apos;t exist in our library yet.
          </p>
          <Link
            to="/kid/classes"
            className="mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-black text-white shadow-md"
            style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to Classes
          </Link>
        </motion.div>
      </KidPage>
    );
  }

  const subjects = Array.from(new Set(cls.chapters.map((c) => c.subject)));

  return (
    <KidPage>
      {/* Header */}
      <motion.div variants={staggerItem}>
        <Link
          to="/kid/classes"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 transition hover:text-slate-700 dark:text-slate-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> All classes
        </Link>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-3xl text-3xl text-white shadow-lg"
            style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
            aria-hidden
          >
            {cls.emoji}
          </span>
          <div>
            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{cls.label}</h1>
            <p className="mt-0.5 text-sm font-semibold" style={{ color: group.accent }}>
              {cls.tagline} · {cls.chapters.length} chapters · {subjects.length} subjects
            </p>
          </div>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div variants={staggerItem} className="relative mt-5 max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search chapters or notes…"
          aria-label="Search chapters"
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm font-semibold outline-none ring-[var(--kid-accent)]/40 focus:ring-2 dark:border-white/10 dark:bg-slate-900"
        />
      </motion.div>

      {/* Subject chips */}
      <motion.div variants={staggerItem} className="mt-4 flex flex-wrap gap-2">
        {subjects.map((s) => (
          <span
            key={s}
            className="rounded-full px-3 py-1.5 text-xs font-black"
            style={{ background: group.accentSoft, color: group.accentDeep }}
          >
            {s}
          </span>
        ))}
      </motion.div>

      {/* Chapters */}
      <div className="mt-6 space-y-3">
        {chapters.length === 0 && (
          <motion.p
            variants={staggerItem}
            className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm font-semibold text-slate-500 dark:border-white/20"
          >
            No chapters match your search.
          </motion.p>
        )}
        {chapters.map((chapter) => {
          const open = openChapter === chapter.id;
          return (
            <motion.div
              key={chapter.id}
              variants={staggerItem}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setOpenChapter(open ? null : chapter.id)}
                aria-expanded={open}
                className="flex w-full items-center gap-3 p-4 text-left"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl"
                  style={{ background: group.accentSoft }}
                  aria-hidden
                >
                  {chapter.subjectEmoji}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-wider"
                      style={{ background: group.accentSoft, color: group.accentDeep }}
                    >
                      {chapter.subject}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">
                      {chapter.notes.length} note{chapter.notes.length === 1 ? '' : 's'} ·{' '}
                      {chapter.videos.length} video{chapter.videos.length === 1 ? '' : 's'}
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate text-base font-black">{chapter.title}</span>
                  <span className="block truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {chapter.summary}
                  </span>
                </span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-slate-400 transition-transform',
                    open && 'rotate-180',
                  )}
                  aria-hidden
                />
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden border-t border-slate-100 dark:border-white/5"
                  >
                    <div className="grid gap-4 p-4 lg:grid-cols-2">
                      {/* Notes */}
                      <div>
                        <p className="mb-2 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          <NotebookPen className="h-3.5 w-3.5" aria-hidden /> Notes
                        </p>
                        <div className="space-y-3">
                          {chapter.notes.map((n) => (
                            <div
                              key={n.id}
                              className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-white/5 dark:bg-white/5"
                            >
                              <p className="text-sm font-black">{n.title}</p>
                              <ul className="mt-1.5 space-y-1.5">
                                {n.points.map((p) => (
                                  <li
                                    key={p}
                                    className="flex gap-2 text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-300"
                                  >
                                    <span
                                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                      style={{ background: group.accent }}
                                      aria-hidden
                                    />
                                    {p}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Videos */}
                      <div>
                        <p className="mb-2 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          <Video className="h-3.5 w-3.5" aria-hidden /> Videos
                        </p>
                        <div className="space-y-3">
                          {chapter.videos.map((v) => (
                            <div
                              key={v.id}
                              className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-white/5 dark:bg-white/5"
                            >
                              <span
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                                style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
                                aria-hidden
                              >
                                <PlayCircle className="h-5 w-5" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-black">{v.title}</span>
                                <span className="flex items-center gap-1 text-[11px] font-bold text-slate-400">
                                  <Clock className="h-3 w-3" aria-hidden /> {v.duration}
                                </span>
                              </span>
                              <a
                                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(v.topic)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-2 text-xs font-black text-white"
                                style={{ background: group.accent }}
                                aria-label={`Find "${v.title}" on YouTube`}
                              >
                                Watch <ExternalLink className="h-3 w-3" aria-hidden />
                              </a>
                            </div>
                          ))}
                          {chapter.videos.length === 0 && (
                            <p className="rounded-xl bg-slate-50 p-3.5 text-xs font-semibold text-slate-500 dark:bg-white/5">
                              Videos for this chapter are coming soon.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </KidPage>
  );
};

export default ClassDetail;
