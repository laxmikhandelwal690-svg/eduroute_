import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  Users,
} from 'lucide-react';
import type { UserRole } from '../../utils/rbacAuth';

/**
 * /explore/college — the classic EduRoute role picker (image-2 inspired):
 * Student · Faculty · Industry / Company · College · Staff.
 * Picking a role forwards it to /login so the form opens pre-selected.
 */

const COLLEGE_ROLES: {
  id: UserRole;
  label: string;
  icon: typeof GraduationCap;
  hint: string;
}[] = [
  { id: 'student', label: 'Student', icon: GraduationCap, hint: 'Roadmaps, internships & placements' },
  { id: 'faculty', label: 'Faculty', icon: BookOpen, hint: 'Mentor cohorts & track progress' },
  { id: 'industry', label: 'Industry / Company', icon: Briefcase, hint: 'Post roles & hire talent' },
  { id: 'college', label: 'College', icon: Building2, hint: 'Placement cell dashboard' },
  { id: 'admin', label: 'Staff', icon: Users, hint: 'EduRoute administration' },
];

export const CollegeRoles = () => {
  const navigate = useNavigate();

  const pickRole = (role: UserRole) => {
    navigate('/login', { state: { role } });
  };

  return (
    <div className="relative min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_35%_at_90%_0%,rgba(99,102,241,0.16),transparent_60%),radial-gradient(50%_35%_at_10%_100%,rgba(139,92,246,0.12),transparent_60%)]"
      />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 pt-8 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-600 backdrop-blur transition hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-sm font-black text-white shadow-md">
              E
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              EDU<span className="text-indigo-500">ROUTE</span>{' '}
              <span className="text-sm font-bold text-slate-400 dark:text-slate-500">CAMPUS</span>
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mt-10 text-center sm:mt-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-500">
            College · Choose your role
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            How do you use EduRoute?
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            Pick your role to continue — student, faculty, company, college or staff.
          </p>
        </div>

        {/* Role list — dark panel styled like the reference dropdown */}
        <div className="mx-auto mt-8 w-full max-w-md sm:mt-10">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#171631] shadow-2xl shadow-black/40">
            {COLLEGE_ROLES.map((role, index) => (
              <button
                key={role.id}
                type="button"
                onClick={() => pickRole(role.id)}
                className={`group flex w-full items-center gap-3.5 px-5 py-4 text-left transition-colors duration-150 focus:outline-none focus-visible:bg-violet-600/40 ${
                  index === 0
                    ? 'bg-violet-700/70 hover:bg-violet-600'
                    : 'hover:bg-violet-600/30'
                } ${index > 0 ? 'border-t border-white/5' : ''}`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
                    index === 0
                      ? 'bg-white/15 text-white'
                      : 'bg-white/5 text-slate-300 group-hover:bg-white/15 group-hover:text-white'
                  }`}
                >
                  <role.icon className="h-4.5 w-4.5" strokeWidth={2.2} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold text-white">{role.label}</span>
                  <span className="block truncate text-xs text-slate-400">{role.hint}</span>
                </span>
                <span className="text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-white">
                  <ArrowLeft className="h-4 w-4 rotate-180" />
                </span>
              </button>
            ))}
          </div>

          <p className="mt-5 text-center text-xs text-slate-400 dark:text-slate-500">
            New here?{' '}
            <Link
              to="/signup"
              className="font-bold text-indigo-500 transition hover:text-indigo-400"
            >
              Create an account
            </Link>{' '}
            instead.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CollegeRoles;
