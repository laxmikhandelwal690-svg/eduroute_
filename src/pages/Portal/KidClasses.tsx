import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Baby, BookOpen, Check, School } from 'lucide-react';

/**
 * /explore/kid — Nursery → Class 12 class picker.
 * Selecting a class and continuing hands the choice to /signup via router state.
 */

type Stage = 'Pre-Primary' | 'Primary' | 'Middle School' | 'High School' | 'Senior Secondary';

type ClassOption = {
  id: string;
  label: string;
  stage: Stage;
  icon: typeof Baby;
};

const PRE_PRIMARY: ClassOption[] = [
  { id: 'nursery', label: 'Nursery', stage: 'Pre-Primary', icon: Baby },
  { id: 'lkg', label: 'LKG', stage: 'Pre-Primary', icon: Baby },
  { id: 'ukg', label: 'UKG', stage: 'Pre-Primary', icon: Baby },
];

const GRADES: ClassOption[] = Array.from({ length: 12 }, (_, i) => {
  const n = i + 1;
  const stage: Stage =
    n <= 5 ? 'Primary' : n <= 8 ? 'Middle School' : n <= 10 ? 'High School' : 'Senior Secondary';
  const icon = n <= 5 ? School : n <= 10 ? BookOpen : BookOpen;
  return { id: `class-${n}`, label: `Class ${n}`, stage, icon };
});

const CLASS_OPTIONS: ClassOption[] = [...PRE_PRIMARY, ...GRADES];

const STAGE_TINT: Record<Stage, string> = {
  'Pre-Primary': 'bg-pink-500/15 text-pink-600 dark:text-pink-300',
  Primary: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  'Middle School': 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
  'High School': 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  'Senior Secondary': 'bg-violet-500/15 text-violet-600 dark:text-violet-300',
};

export const KidClasses = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);

  const selectedOption = CLASS_OPTIONS.find((c) => c.id === selected) || null;

  const handleContinue = () => {
    if (!selectedOption) return;
    navigate('/signup', { state: { role: 'student', classLevel: selectedOption.label } });
  };

  return (
    <div className="relative min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_35%_at_10%_0%,rgba(244,63,94,0.12),transparent_60%),radial-gradient(50%_35%_at_90%_100%,rgba(249,115,22,0.10),transparent_60%)]"
      />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 pb-28 pt-8 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-600 backdrop-blur transition hover:border-rose-300 hover:text-rose-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-rose-500/50 dark:hover:text-rose-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-sm font-black text-white shadow-md">
              K
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              EDU<span className="text-rose-500">ROUTE</span>{' '}
              <span className="text-sm font-bold text-slate-400 dark:text-slate-500">JUNIOR</span>
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mt-10 text-center sm:mt-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-rose-500">
            Kid · Nursery to Class 12
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Select your class
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            Tap the class you study in — we&apos;ll tailor lessons, quizzes and roadmaps to it.
          </p>
        </div>

        {/* Class grid */}
        <div className="mx-auto mt-8 grid w-full max-w-3xl grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {CLASS_OPTIONS.map((option) => {
            const active = selected === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelected(option.id)}
                aria-pressed={active}
                className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                  active
                    ? 'border-rose-500 bg-white shadow-lg shadow-rose-500/20 dark:bg-slate-900'
                    : 'border-slate-200 bg-white/80 hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-md dark:border-white/10 dark:bg-slate-900/70 dark:hover:border-rose-500/50'
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                    active
                      ? 'bg-rose-500 text-white'
                      : 'bg-rose-500/10 text-rose-500 group-hover:bg-rose-500/20'
                  }`}
                >
                  <option.icon className="h-4.5 w-4.5" strokeWidth={2.2} />
                </span>
                <span className="mt-3 text-sm font-black tracking-tight sm:text-base">
                  {option.label}
                </span>
                <span
                  className={`mt-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${STAGE_TINT[option.stage]}`}
                >
                  {option.stage}
                </span>

                {active && (
                  <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticky continue bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Selected class
            </p>
            <p className="truncate text-sm font-black sm:text-base">
              {selectedOption ? (
                <>
                  {selectedOption.label}{' '}
                  <span className="font-semibold text-slate-400 dark:text-slate-500">
                    · {selectedOption.stage}
                  </span>
                </>
              ) : (
                <span className="text-slate-400 dark:text-slate-500">Nothing selected yet</span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={handleContinue}
            disabled={!selectedOption}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/30 transition hover:from-rose-400 hover:to-orange-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default KidClasses;
