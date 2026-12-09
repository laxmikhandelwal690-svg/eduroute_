import { Fragment, useEffect } from 'react';
import { X } from 'lucide-react';
import { PathCardsGrid } from './PathCards';

interface PathPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Popup opened by the 9-dot "apps" button in the navbar:
 * a dark media-style panel with the KID + COLLEGE cards (image-1 style).
 */
export const PathPickerModal = ({ isOpen, onClose }: PathPickerModalProps) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <Fragment>
      {/* backdrop */}
      <div
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Choose your path"
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-black/10 bg-[#2e2e2e] p-4 shadow-2xl shadow-black/60 sm:p-6 dark:border-white/5 dark:bg-[#232323]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* panel header */}
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-violet-400">
                EduRoute
              </p>
              <h2 className="mt-1 text-xl font-black tracking-tight text-white sm:text-2xl">
                Choose your path
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Kids pick a class · College unlocks student, faculty, company &amp; staff access.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="shrink-0 rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <PathCardsGrid onCardClick={onClose} />
        </div>
      </div>
    </Fragment>
  );
};

export default PathPickerModal;
