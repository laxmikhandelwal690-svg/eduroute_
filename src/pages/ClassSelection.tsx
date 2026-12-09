import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, GraduationCap, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { CLASS_GROUPS, type StudentClass, type StudentPreferences, readStudentPreferences, saveStudentPreferences } from '../data/classLearning';

const BOARDS = ['CBSE', 'ICSE', 'State Board', 'Other / International'];
const STREAMS: NonNullable<StudentPreferences['stream']>[] = ['Science (PCM)', 'Science (PCB)', 'Commerce', 'Arts/Humanities'];
const emoji: Record<string, string> = { Nursery: '🪁', LKG: '🧸', UKG: '🎈', 'Class 1': '🌱', 'Class 2': '🐝', 'Class 3': '🦋', 'Class 4': '🦕', 'Class 5': '🚲', 'Class 6': '🧭', 'Class 7': '🔭', 'Class 8': '🪐', 'Class 9': '📚', 'Class 10': '🏆', 'Class 11': '🧪', 'Class 12': '🚀' };

export function ClassSelection() {
  const navigate = useNavigate();
  const existing = readStudentPreferences();
  const [selected, setSelected] = useState<StudentClass | null>(existing?.className || null);
  const [board, setBoard] = useState(existing?.board || 'CBSE');
  const [stream, setStream] = useState<StudentPreferences['stream']>(existing?.stream);
  const [error, setError] = useState('');

  const number = selected ? Number(selected.replace('Class ', '')) : 0;
  const needsBoard = number >= 9;
  const needsStream = number >= 11;
  const save = () => {
    if (!selected) return setError('Choose a class to continue.');
    if (needsStream && !stream) return setError('Choose your stream to personalize your subjects.');
    const profile: StudentPreferences = { className: selected, board: needsBoard ? board : undefined, stream: needsStream ? stream : undefined, favoriteSubjects: existing?.favoriteSubjects || [], pinnedFeatures: existing?.pinnedFeatures || [], updatedAt: new Date().toISOString() };
    saveStudentPreferences(profile);
    navigate('/dashboard', { replace: true });
  };

  return <main className="class-setup min-h-screen px-4 py-8 sm:px-8 sm:py-12">
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex items-center justify-between">
        <Link to={existing ? '/dashboard' : '/'} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"><ArrowLeft size={17}/> {existing ? 'Back to dashboard' : 'Back to EduRoute'}</Link>
        <div className="flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-sm font-bold text-indigo-700 shadow-sm"><GraduationCap size={18}/> EduRoute</div>
      </div>
      <motion.header initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mb-9 max-w-3xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-indigo-600"><Sparkles size={15}/> Your learning journey starts here</div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">Which class are you in?</h1>
        <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">We’ll shape your learning space, subjects and study plan around you.</p>
      </motion.header>
      <div className="space-y-6">
        {CLASS_GROUPS.map((group, groupIndex) => <motion.section key={group.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: groupIndex * .06 }} className="rounded-[28px] border border-white/70 bg-white/70 p-5 shadow-sm backdrop-blur sm:p-6">
          <div className="mb-4 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-50 text-2xl">{group.icon}</span><div><h2 className="font-extrabold text-slate-900">{group.title}</h2><p className="text-sm text-slate-500">{group.subtitle}</p></div></div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {group.classes.map((item) => <button type="button" key={item} onClick={() => { setSelected(item); setError(''); }} aria-pressed={selected === item} className={`class-tile relative min-h-[112px] rounded-2xl border p-4 text-left ${selected === item ? 'selected border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200' : 'border-slate-100 bg-white hover:border-indigo-200 hover:bg-indigo-50/50'}`}>
              {selected === item && <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-indigo-600 text-white"><Check size={13}/></span>}
              <span className="block text-3xl">{emoji[item]}</span><span className="mt-3 block font-extrabold text-slate-800">{item}</span>
            </button>)}
          </div>
        </motion.section>)}
      </div>
      {needsBoard && <motion.section initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-6 rounded-3xl border border-indigo-100 bg-white p-5 sm:p-6"><h2 className="font-extrabold text-slate-900">Choose your education board</h2><p className="mt-1 text-sm text-slate-500">We’ll use this to tailor your syllabus and exam resources.</p><div className="mt-4 flex flex-wrap gap-2">{BOARDS.map((item) => <button key={item} onClick={() => setBoard(item)} className={`rounded-full border px-4 py-2 text-sm font-bold ${board === item ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 text-slate-600 hover:border-indigo-300'}`}>{item}</button>)}</div></motion.section>}
      {needsStream && <motion.section initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 rounded-3xl border border-indigo-100 bg-white p-5 sm:p-6"><h2 className="font-extrabold text-slate-900">Select your stream</h2><p className="mt-1 text-sm text-slate-500">Your dashboard and recommended subjects will follow your choice.</p><div className="mt-4 grid gap-3 sm:grid-cols-2">{STREAMS.map((item) => <button key={item} onClick={() => setStream(item)} className={`rounded-2xl border p-4 text-left font-bold ${stream === item ? 'border-indigo-500 bg-indigo-50 text-indigo-800 ring-2 ring-indigo-100' : 'border-slate-200 text-slate-700 hover:border-indigo-300'}`}><span className="mr-2">{item.includes('Science') ? '⚗️' : item === 'Commerce' ? '📈' : '🌍'}</span>{item}</button>)}</div></motion.section>}
      <div className="sticky bottom-3 z-10 mt-7 flex items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/90 p-3 shadow-xl backdrop-blur sm:px-5"><div className="min-w-0">{error ? <p className="text-sm font-semibold text-rose-600">{error}</p> : <p className="truncate text-sm text-slate-500">{selected ? `Selected: ${selected}${needsStream && stream ? ` · ${stream}` : ''}` : 'Your choice can be changed later in your profile.'}</p>}</div><button onClick={save} disabled={!selected} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">{existing ? 'Save preferences' : 'Build my dashboard'}<ArrowRight size={16}/></button></div>
    </div>
  </main>;
}
