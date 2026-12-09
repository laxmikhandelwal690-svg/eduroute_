import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PathCardsGrid } from '../../components/PathCards';

/**
 * /explore — Two big media-style cards (image-1 inspired):
 *   1. KID      → /explore/kid     (Nursery → Class 12 selection)
 *   2. COLLEGE  → /explore/college (Student · Faculty · Company · College · Staff)
 * The same cards pop up from the navbar 9-dot button via PathPickerModal.
 */

export const PortalSelect = () => {
  return (
    <div className="relative min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* soft background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_40%_at_15%_0%,rgba(244,63,94,0.14),transparent_60%),radial-gradient(55%_40%_at_85%_100%,rgba(99,102,241,0.16),transparent_60%)]"
      />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-8 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-600 backdrop-blur transition hover:border-violet-300 hover:text-violet-700 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-violet-500/50 dark:hover:text-violet-300"
          >
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-black text-white shadow-md">
              E
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              EDU<span className="text-violet-600 dark:text-violet-400">ROUTE</span>
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mt-10 text-center sm:mt-14">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-600 dark:text-violet-400">
            Choose your path
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Who is learning today?
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            Pick a card to continue — kids can pick their class, and college unlocks
            student, faculty, company, college &amp; staff access.
          </p>
        </div>

        {/* The two cards — dark media-style panel like the reference image */}
        <div className="mx-auto mt-8 w-full max-w-3xl rounded-[28px] border border-black/10 bg-[#2e2e2e] p-4 shadow-2xl shadow-black/30 sm:mt-12 sm:p-6 dark:border-white/5 dark:bg-[#232323]">
          <PathCardsGrid />
        </div>

        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
          More paths coming soon — pick one to get started.
        </p>
      </div>
    </div>
  );
};

export default PortalSelect;
