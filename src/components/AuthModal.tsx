import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  GraduationCap,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"choose" | "school">("choose");
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStep("choose");
    setSelectedClass(null);
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const elements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not(:disabled), input:not(:disabled), a[href], [tabindex="0"]',
      );
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          document.activeElement === dialogRef.current)
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          document.activeElement === dialogRef.current)
      ) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="get-started-title"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className="relative my-auto max-h-[90dvh] w-full max-w-[824px] overflow-y-auto rounded-2xl border border-white/10 bg-[#232323] p-4 text-white shadow-2xl outline-none sm:p-5"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
              EDUROUTE
            </p>
            <h2
              id="get-started-title"
              className="text-2xl font-black tracking-tight sm:text-3xl"
            >
              {step === "choose"
                ? "Choose your path"
                : "Which class are you in?"}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {step === "choose"
                ? "School for Classes 6–12 · College unlocks student, faculty, company & staff access."
                : "Enter your class to personalize your school learning journey."}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Get Started"
            className="rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {step === "choose" ? (
          <div className="grid grid-cols-1 gap-5 min-[540px]:grid-cols-2 sm:gap-6">
            <button
              onClick={() => setStep("school")}
              className="relative flex min-h-[235px] flex-col items-center justify-center rounded-[36px] border-2 border-[#ff1762] bg-[linear-gradient(170deg,#49233f_0%,#1c0820_48%,#210709_100%)] px-5 py-6 text-center transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_30px_#ff176225] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400/50 motion-reduce:transform-none"
            >
              <span className="absolute left-5 top-5 rounded-full bg-black/35 px-3 py-1.5 text-xs font-black text-white/65">
                EDUROUTE JUNIOR
              </span>
              <span className="mb-3 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white/10 text-white/85">
                <BookOpen className="h-8 w-8" />
              </span>
              <span className="bg-gradient-to-r from-[#ff638c] via-[#ffa66d] to-[#ffe37c] bg-clip-text text-[48px] font-black leading-tight tracking-[0.12em] text-transparent sm:text-[56px]">
                SCHOOL
              </span>
              <span className="mt-2 max-w-[330px] text-sm font-bold uppercase leading-5 tracking-[0.13em] text-slate-300/85 sm:text-base">
                Junior - Senior Student
              </span>
            </button>
            <button
              onClick={() => {
                onClose();
                navigate("/login");
              }}
              className="relative flex min-h-[235px] flex-col items-center justify-center rounded-[36px] border-2 border-[#6857ff] bg-[linear-gradient(170deg,#242946_0%,#0b0e24_50%,#060a1a_100%)] px-5 py-6 text-center transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_30px_#6857ff25] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/50 motion-reduce:transform-none"
            >
              <span className="absolute left-5 top-5 rounded-full bg-black/35 px-3 py-1.5 text-xs font-black text-white/65">
                EDUROUTE CAMPUS
              </span>
              <span className="mb-3 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white/10 text-white/85">
                <GraduationCap className="h-8 w-8" />
              </span>
              <span className="bg-gradient-to-r from-[#71d7ff] to-[#c7adff] bg-clip-text text-[40px] font-black leading-tight tracking-[0.1em] text-transparent sm:text-[56px]">
                COLLEGE
              </span>
              <span className="mt-2 max-w-[330px] text-sm font-bold uppercase leading-5 tracking-[0.13em] text-slate-300/85 sm:text-base">
                Student · Faculty · Company · Staff
              </span>
            </button>
          </div>
        ) : (
          <>
            <button
              onClick={() => setStep("choose")}
              className="mb-5 flex items-center gap-2 text-sm text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> Back to journeys
            </button>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const grade = Number(selectedClass);
                if (!Number.isInteger(grade) || grade < 6 || grade > 12) return;
                localStorage.setItem("eduroute-school-class", String(grade));
                onClose();
                navigate(`/school/dashboard?class=${grade}`);
              }}
              className="mx-auto max-w-md rounded-3xl border border-pink-500/50 bg-gradient-to-br from-pink-950/40 to-slate-950/60 p-6 sm:p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-300">
                <BookOpen className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold">
                Your school journey starts here
              </h3>
              <p
                id="school-class-help"
                className="mb-6 mt-2 text-sm leading-relaxed text-slate-400"
              >
                For junior and senior students in Classes 6–12. Enter your
                current class below.
              </p>
              <label
                htmlFor="school-class"
                className="mb-2 block text-sm font-semibold text-slate-200"
              >
                Your class
              </label>
              <input
                id="school-class"
                name="class"
                type="number"
                inputMode="numeric"
                min={6}
                max={12}
                step={1}
                required
                aria-describedby="school-class-help"
                placeholder="Enter class (6–12)"
                value={selectedClass ?? ""}
                onChange={(event) => setSelectedClass(event.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-3.5 text-white outline-none placeholder:text-slate-500 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/25"
              />
              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-600 to-violet-600 py-4 font-bold transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
              >
                Proceed <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
