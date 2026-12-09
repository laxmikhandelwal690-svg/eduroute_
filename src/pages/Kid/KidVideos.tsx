import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, ExternalLink, PlayCircle, Search, X } from 'lucide-react';

import { KID_VIDEOS, type KidVideo } from './content/kidVideos';
import {
  KidPage,
  SectionTitle,
  staggerItem,
  useKidAge,
} from './parts';
import { awardKidAction } from '../../utils/kidRewards';

/**
 * Kid section — Video lesson library.
 * Reads ONLY from the kid content folder (content/kidVideos.ts) — the
 * college catalogue is never touched. Age-filtered to this student's
 * group. Player boundary: lessons don't ship with hosted media URLs, so
 * the modal offers a real "find this lesson on YouTube" action (same
 * pattern the app already uses for DSA topic videos).
 */

type VideoEntry = KidVideo;

export const KidVideos = () => {
  const group = useKidAge();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<VideoEntry | null>(null);

  // Kid-only library, filtered to this age group — never college content.
  const all = useMemo(() => KID_VIDEOS.filter((v) => v.ageGroups.includes(group.key)), [group.key]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.track.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q),
    );
  }, [all, query]);

  // Close modal on Escape + award a star for watching (once per lesson session)
  const watchedRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (!active) return;
    if (!watchedRef.current.has(active.id)) {
      watchedRef.current.add(active.id);
      awardKidAction('video', 1);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const youtubeUrl = (entry: VideoEntry) =>
    `https://www.youtube.com/results?search_query=${encodeURIComponent(entry.topic)}`;

  return (
    <KidPage>
      {/* Header */}
      <motion.div variants={staggerItem} className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Video Lessons</h1>
          <p className="mt-1 text-sm font-semibold" style={{ color: group.accent }}>
            🎬 {filtered.length} lesson{filtered.length === 1 ? '' : 's'} ready to watch
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search videos…"
            aria-label="Search video lessons"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm font-semibold outline-none ring-[var(--kid-accent)]/40 focus:ring-2 dark:border-white/10 dark:bg-slate-900"
          />
        </div>
      </motion.div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <motion.p
          variants={staggerItem}
          className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm font-semibold text-slate-500 dark:border-white/20"
        >
          No videos match your search — try another word.
        </motion.p>
      ) : (
        <div className="mt-6">
          <SectionTitle accent={group.accentDeep}>Pick a lesson</SectionTitle>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((entry) => (
              <motion.button
                key={entry.id}
                type="button"
                variants={staggerItem}
                whileHover={{ y: -4 }}
                onClick={() => setActive(entry)}
                className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-slate-900"
              >
                <div className="relative h-36 w-full overflow-hidden">
                  <img
                    src={entry.thumbnail}
                    alt=""
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span
                    className="absolute inset-0 flex items-center justify-center bg-slate-900/35 opacity-90 transition group-hover:opacity-100"
                    aria-hidden
                  >
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg"
                      style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
                    >
                      <PlayCircle className="h-7 w-7" />
                    </span>
                  </span>
                  <span className="absolute bottom-2 right-2 rounded-md bg-slate-900/80 px-2 py-0.5 text-[11px] font-black text-white">
                    {entry.duration}
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="line-clamp-2 text-sm font-black leading-snug">{entry.title}</p>
                  <p className="mt-1 truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {entry.track} · {entry.category}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Player modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Frame */}
              <div className="relative h-48 w-full overflow-hidden">
                <img src={active.thumbnail} alt="" className="h-full w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-slate-900/45">
                  <motion.span
                    className="flex h-16 w-16 items-center justify-center rounded-full text-white shadow-xl"
                    style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                  >
                    <PlayCircle className="h-9 w-9" />
                  </motion.span>
                </span>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow"
                  aria-label="Close video"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5">
                <p className="text-lg font-black leading-snug">{active.title}</p>
                <p className="mt-1 flex items-center gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden /> {active.duration}
                  </span>
                  <span className="truncate">{active.track}</span>
                </p>

                <a
                  href={youtubeUrl(active)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black text-white shadow-md transition hover:opacity-90"
                  style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
                >
                  Watch this lesson on YouTube
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
                <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2.5 text-[11px] font-semibold leading-relaxed text-slate-500 dark:bg-white/5 dark:text-slate-400">
                  📎 Hosted lesson streaming unlocks when your course provider is connected — until
                  then we find the best matching videos for you.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </KidPage>
  );
};

export default KidVideos;
