import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, GraduationCap, Sparkles, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'choose' | 'kids'>('choose');
  const [selectedClass, setSelectedClass] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStep('choose');
    setSelectedClass(null);
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const elements = dialogRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex="0"]');
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialogRef.current)) {
        event.preventDefault(); first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-md" onClick={onClose}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="get-started-title" tabIndex={-1} onClick={(event) => event.stopPropagation()} className="relative my-auto max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900 to-indigo-950 p-6 text-white shadow-2xl outline-none sm:p-9">
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-400">EDUROUTE · GET STARTED</p>
            <h2 id="get-started-title" className="text-2xl font-bold sm:text-3xl">{step === 'choose' ? 'Choose your learning journey' : 'Which class are you in?'}</h2>
            <p className="mt-2 text-sm text-slate-400">{step === 'choose' ? 'A world of possibilities, at every stage.' : 'Select your class to personalize your learning journey.'}</p>
          </div>
          <button onClick={onClose} aria-label="Close Get Started" className="rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-violet-400"><X className="h-5 w-5" /></button>
        </div>

        {step === 'choose' ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <button onClick={() => setStep('kids')} className="group flex min-h-56 flex-col items-center justify-center rounded-2xl border-2 border-violet-500/50 bg-gradient-to-br from-violet-600/20 to-fuchsia-500/5 p-4 text-center transition hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-500/20 focus-visible:ring-2 focus-visible:ring-violet-300 sm:min-h-64">
              <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300"><Sparkles className="h-9 w-9" /></span>
              <span className="text-2xl font-bold">Kids</span>
              <span className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">Class 1–12<br />Little steps. Big dreams.</span>
              <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-violet-300">Choose class <ArrowRight className="h-4 w-4" /></span>
            </button>
            <button onClick={() => { onClose(); navigate('/login'); }} className="group flex min-h-56 flex-col items-center justify-center rounded-2xl border-2 border-indigo-500/50 bg-gradient-to-br from-indigo-600/20 to-sky-500/5 p-4 text-center transition hover:-translate-y-1 hover:border-indigo-400 hover:bg-indigo-500/20 focus-visible:ring-2 focus-visible:ring-indigo-300 sm:min-h-64">
              <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300"><GraduationCap className="h-9 w-9" /></span>
              <span className="text-2xl font-bold">College</span>
              <span className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">Students, faculty & partners<br />Build your future, together.</span>
              <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-indigo-300">Continue <ArrowRight className="h-4 w-4" /></span>
            </button>
          </div>
        ) : (
          <>
            <button onClick={() => setStep('choose')} className="mb-5 flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft className="h-4 w-4" /> Back to journeys</button>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4" role="group" aria-label="Select your class">
              {Array.from({ length: 12 }, (_, index) => index + 1).map((grade) => (
                <button key={grade} aria-pressed={selectedClass === grade} onClick={() => setSelectedClass(grade)} className={`relative flex flex-col items-center gap-2 rounded-2xl border py-5 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-violet-400 ${selectedClass === grade ? 'border-violet-400 bg-violet-600/30 text-white' : 'border-white/10 bg-slate-800/70 text-slate-300 hover:border-violet-500/60'}`}>
                  {selectedClass === grade ? <Check className="h-5 w-5 text-violet-300" /> : <BookOpen className="h-5 w-5 text-slate-500" />}
                  Class {grade}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-5 text-center text-sm text-slate-400">{selectedClass ? `Class ${selectedClass} selected. You're ready to create your account.` : 'Choose a class to continue.'}</p>
            <button disabled={!selectedClass} onClick={() => {
              if (!selectedClass) return;
              localStorage.setItem('eduroute-kids-class', String(selectedClass));
              onClose();
              navigate(`/signup?journey=kids&class=${selectedClass}`);
            }} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 py-4 font-bold transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">Continue <ArrowRight className="h-4 w-4" /></button>
          </>
        )}
      </div>
    </div>
  );
};
